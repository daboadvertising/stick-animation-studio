# engine/lamp_rethumb.py: re-grade old classic thumbnails and redraw their text on a lamp-lit white panel. Edit SPECS per thumbnail.
# Re-grade classic StickSense thumbnails into the lamp-lit look and redraw the text the lamp-lit way (white panel, black + red word, white outline).
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
sys.argv=['x','none']; exec(open(__import__('os').path.join(__import__('os').path.dirname(__file__), 'lamp_regrade.py')).read().split('mode=sys.argv')[0])
FONT='/home/user/stick-animation-studio/engine/runtime/fonts/nunito-900.woff2'
T='/mnt/project-files/thumbnails/'
SPECS={
 'wars-A-this-meant-war':      dict(lamp=0.24, panel=(660,80,590,540), lines=[('THIS',120,'k'),('MEANT',120,'k'),('WAR',190,'r')]),
 'wars-B-blame-the-pig':       dict(lamp=0.30, panel=(730,90,520,500), lines=[('BLAME',118,'k'),('THE',118,'k'),('PIG',190,'r')]),
 'famous-corpses-A-not-in-the-grave': dict(lamp=0.18, panel=(640,70,600,560), lines=[('NOT',165,'r'),('IN THE',120,'k'),('GRAVE',140,'k')]),
 'famous-corpses-B-he-kept-it':dict(lamp=0.30, panel=(615,110,640,470), lines=[('HE',170,'k'),('KEPT IT',140,'r')]),
 'beer-flood-A-drowned-in-beer':dict(lamp=0.26, panel=(650,140,620,410), lines=[('DROWNED IN',92,'k'),('BEER',190,'r')]),
 'beer-flood-B-killed-by-molasses':dict(lamp=0.36, panel=(640,50,600,330), lines=[('KILLED BY',96,'k'),('MOLASSES',118,'r')]),
}
def build(name, s):
  im=np.array(Image.open(T+name+'.png').convert('RGB').resize((1280,720)))
  _cache.clear(); _cache[(1280,720)]=light(1280,720,x=s['lamp'])
  out=Image.fromarray(grade(im)).convert('RGBA')
  x,y,w,h=s['panel']; sc=2
  # soft shadow + panel
  sh=Image.new('RGBA',out.size,(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle((x,y+8,x+w,y+h+8),30,fill=(40,20,0,110)); out=Image.alpha_composite(out,sh.filter(ImageFilter.GaussianBlur(18)))
  pan=Image.new('RGBA',(w,h)); gr=np.linspace(0,1,h)[:,None]; top=np.array([253,253,245]); bot=np.array([248,238,226])
  arr=(top*(1-gr)[...,None]+bot*gr[...,None]).repeat(w,1).astype(np.uint8); pan=Image.fromarray(arr).convert('RGBA')
  m=Image.new('L',(w*4,h*4)); ImageDraw.Draw(m).rounded_rectangle((0,0,w*4-1,h*4-1),30*4,fill=255); pan.putalpha(m.resize((w,h),Image.LANCZOS)); out.alpha_composite(pan,(x,y))
  # words, auto-fit and centred in the panel
  L=[]
  for t,size,c in s['lines']:
    while True:
      f=ImageFont.truetype(FONT,size); bb=f.getbbox(t,stroke_width=int(size*0.1))
      if bb[2]-bb[0]<=w-50 or size<40: break
      size-=4
    L.append((t,f,size,c))
  lead=1.08; tot=sum(z*lead for _,_,z,_ in L)-L[-1][2]*(lead-1); yy=y+(h-tot)/2
  big=Image.new('RGBA',out.size,(0,0,0,0)); d=ImageDraw.Draw(big)
  for t,f,size,c in L:
    col=(228,19,11) if c=='r' else (1,1,1)
    d.text((x+w/2,yy+size/2),t,font=f,anchor='mm',fill=col,stroke_width=max(4,int(size*0.09)),stroke_fill=(255,255,255)); yy+=size*lead
  shadow=Image.new('RGBA',out.size,(0,0,0,0)); shadow.putalpha(big.getchannel('A').filter(ImageFilter.GaussianBlur(5)).point(lambda v:v*0.35))
  out.alpha_composite(shadow,(0,3)); out.alpha_composite(big)
  out.convert('RGB').save(name.replace('-A-','-lamplit-A-').replace('-B-','-lamplit-B-')+'.png')
for n,s in SPECS.items(): build(n,s)
