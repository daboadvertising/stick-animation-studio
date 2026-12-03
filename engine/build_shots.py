#!/usr/bin/env python3
"""build_shots.py: turn hand-designed shot specs with `cue`s into shot times (MIT).

  python3 build_shots.py <project dir>

Reads <project>/scenes/shots/all.js, where every shot spec sits on ONE line inside `const S = [ ... ];` and starts with
`{ cue: 'first words of the shot', ...`. Each cue is matched, in order, against timeline/words.json. Writes
story/shots.json: shot start = cue's first word - 0.08 s (the first shot starts at 0), end = next shot's start.
Optional per-spec fields copied to shots.json (all on the same line):
  sfx: [[at, 'name', gain], ...]   at = seconds into the shot or 'w:word'
  amb: ['name', gain]
  mood: 'tension'                  starts a music segment at this shot (until the next mood)
  inT: 'dip' | 'dipWhite' | 'fade' | 'flash'   shot transition (0.4 s)
"""
import json, os, re, sys

def norm(s): return re.sub(r"[^a-z0-9]", '', s.lower().replace('’', "'"))
def grab(line, key):
    """Return the bracketed/quoted value after `key:` on a one-line spec, or None."""
    m = re.search(r'\b' + key + r'\s*:\s*', line)
    if not m: return None
    i = m.end(); ch = line[i]
    if ch in "'\"":
        j = line.index(ch, i + 1); return line[i + 1:j]
    if ch == '[':
        d = 0
        for j in range(i, len(line)):
            d += line[j] == '['; d -= line[j] == ']'
            if d == 0: return line[i:j + 1]
    return None
def jsarr(s): return json.loads(re.sub(r"'", '"', s))

def main(proj):
    js = open(os.path.join(proj, 'scenes', 'shots', 'all.js')).read()
    body = js[js.index('const S = ['):]
    specs = [l for l in body.splitlines() if re.match(r'\s*\{\s*cue\s*:', l)]
    W = json.load(open(os.path.join(proj, 'timeline', 'words.json'))); W = W['words'] if isinstance(W, dict) else W
    toks = [norm(w['word']) for w in W]; cfg = json.load(open(os.path.join(proj, 'config.json'))); dur = cfg['duration']
    pos, starts, bad = 0, [], []
    for n, l in enumerate(specs):
        cue = [norm(x) for x in grab(l, 'cue').split() if norm(x)]; hit = None
        for i in range(pos, len(toks) - len(cue) + 1):
            if toks[i:i + len(cue)] == cue: hit = i; break
        if hit is None: bad.append((n + 1, ' '.join(cue))); starts.append(None); continue
        starts.append(hit); pos = hit + 1
    if bad:
        for n, c in bad: print(f'✖ cue {n} not found after the previous cue: "{c}"')
        sys.exit(1)
    shots, music, cur = [], [], None
    def wt(v, st, en):
        if isinstance(v, (int, float)): return v
        m = norm(v[2:]) if v.startswith('w:') else norm(v)
        for i, w in enumerate(W):
            if w['start'] >= st - 0.05 and toks[i].startswith(m) and w['start'] < en + 0.2: return round(w['start'] - st, 2)
        return 0.2
    for k, (l, wi) in enumerate(zip(specs, starts)):
        st = 0.0 if k == 0 else round(W[wi]['start'] - 0.08, 2); en = round(W[starts[k + 1]]['start'] - 0.08, 2) if k + 1 < len(specs) else dur
        line = ' '.join(w['word'] for w in W[wi:(starts[k + 1] if k + 1 < len(specs) else len(W))])
        s = {'id': f's{k + 1:03d}', 'start': st, 'end': en, 'line': line, 'scene': '', 'bars': None, 'in': {'type': 'cut'}, 'sfx': [], 'notes': ''}
        it = grab(l, 'inT')
        if it: s['in'] = {'type': it, 'dur': 0.4}
        sf = grab(l, 'sfx')
        if sf: s['sfx'] = [{'at': wt(a, st, en), 'name': nm, 'gain': gn} for a, nm, gn in jsarr(sf)]
        am = grab(l, 'amb')
        if am: a = jsarr(am); s['amb'] = {'name': a[0], 'gain': a[1]}
        md = grab(l, 'mood')
        if md:
            if cur: cur['end'] = st
            cur = {'start': st, 'end': dur, 'mood': md, 'intensity': 0.45}; music.append(cur)
        shots.append(s)
    d = {'title': cfg.get('title', ''), 'duration': dur, 'shots': shots, 'music': music}
    json.dump(d, open(os.path.join(proj, 'story', 'shots.json'), 'w'), indent=1)
    lens = [s['end'] - s['start'] for s in shots]
    print(f'✔ {len(shots)} shots, {len(music)} music segments; shortest {min(lens):.1f}s, longest {max(lens):.1f}s')
    for s, L in zip(shots, lens):
        if L > 9: print(f'  long shot {s["id"]} {L:.1f}s: {s["line"][:70]}')

if __name__ == '__main__': main(sys.argv[1])
