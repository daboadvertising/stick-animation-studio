# engine/lamp_regrade.py: turn an already-rendered classic video or thumbnail into the lamp-lit look (used 2026-12-04 for Wars, Famous Corpses, Beer Flood).
# Post-grade a finished classic-style StickSense video (or PNG) with the same maths as engine/kit/lib/lamplit.js lampGrade.
# usage: grade.py video IN.mp4 VOICE.mp3 OUT.mp4   |   grade.py png IN.png OUT.png   |   grade.py frames IN.mp4 OUTDIR t1,t2,...
import sys, subprocess, json, numpy as np
WARM = dict(r=[[0,14],[20,14],[90,40],[150,100],[207,165],[239,226],[246,248],[255,255]],
            g=[[0,12],[20,12],[90,22],[150,60],[174,88],[212,140],[226,170],[236,212],[244,236],[255,255]],
            b=[[0,13],[20,13],[90,6],[132,22],[170,45],[198,70],[220,115],[228,170],[238,205],[246,236],[255,255]])
COOL = dict(r=[[0,14],[20,14],[128,120],[207,213],[255,255]], g=[[0,12],[20,12],[128,140],[230,246],[255,255]], b=[[0,13],[20,13],[128,150],[234,253],[255,255]])
def lut(p): p=np.array(p,float); return np.round(np.interp(np.arange(256),p[:,0],p[:,1])).astype(np.float32)
W=[lut(WARM[c]) for c in 'rgb']; C=[lut(COOL[c]) for c in 'rgb']
def light(w,h,x=0.24,y=0.5,glow=0.42,falloff=0.85):
  X,Y=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32)); d=np.hypot((X-x*w)/w,((Y-y*h)/w)*1.25)
  t=np.clip((d-0.1)/0.75,0,1); sp=t*t*(3-2*t); mul=1.12-(0.12+0.7*falloff)*sp; add=glow*np.exp(-((d/0.3)**2)); return mul.astype(np.float32),add.astype(np.float32)
_cache={}
def grade(img):
  h,w,_=img.shape
  if (w,h) not in _cache: _cache[(w,h)]=light(w,h)
  mul,add=_cache[(w,h)]; r,g,b=img[...,0],img[...,1],img[...,2]
  rf,gf,bf=r.astype(np.float32),g.astype(np.float32),b.astype(np.float32)
  k=np.clip((bf-rf)/40+0.35,0,1); lum=(rf+gf+bf)/765; hi=np.where(lum>0.975,(lum-0.975)/0.025,0)
  mx=np.maximum(np.maximum(rf,gf),bf); mn=np.minimum(np.minimum(rf,gf),bf); sat=np.where(mx>0,(mx-mn)/np.maximum(mx,1),0); lit=np.clip((lum-0.18)/0.35,0,1)
  L=mul+(1-mul)*hi*0.85; A=add*(1-hi)*lit*lit*(1-sat*0.8)
  Lg=np.where(L<1,L**1.15,L); Lb=np.where(L<1,L**1.5,L)
  R=(W[0][r]*(1-k)+C[0][r]*k)*L; G=(W[1][g]*(1-k)+C[1][g]*k)*Lg; B=(W[2][b]*(1-k)+C[2][b]*k)*Lb
  dn=(((np.arange(h*w,dtype=np.int64)*7919)%17)/8-1).astype(np.float32).reshape(h,w)
  R+=(255-R)*A*0.95; G+=(210-G)*A*0.75; B+=(90-B)*A*0.35
  return np.clip(np.stack([R+dn,G+dn,B+dn],-1)+0.5,0,255).astype(np.uint8)
mode=sys.argv[1]
if mode=='png':
  from PIL import Image; Image.fromarray(grade(np.array(Image.open(sys.argv[2]).convert('RGB')))).save(sys.argv[3])
elif mode=='frames':
  from PIL import Image; import os; os.makedirs(sys.argv[3],exist_ok=True)
  for t in sys.argv[4].split(','):
    raw=subprocess.run(['ffmpeg','-v','error','-ss',t,'-i',sys.argv[2],'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.uint8).reshape(1080,1920,3); Image.fromarray(np.concatenate([a,grade(a)],1)).resize((1920,540)).save(f'{sys.argv[3]}/t{t}.png')
else:
  src,voice,out=sys.argv[2:5]
  pr=json.loads(subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height,r_frame_rate:format=duration','-of','json',src],capture_output=True,text=True).stdout)
  w,h=pr['streams'][0]['width'],pr['streams'][0]['height']; fps=pr['streams'][0]['r_frame_rate']; dur=pr['format']['duration']
  dec=subprocess.Popen(['ffmpeg','-v','error','-i',src,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
  enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r',fps,'-i','-','-i',voice,
    '-map','0:v','-map','1:a','-af','loudnorm=I=-14:TP=-1.5:LRA=11,apad','-t',dur,'-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',
    '-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',out],stdin=subprocess.PIPE)
  n=w*h*3; i=0
  while True:
    buf=dec.stdout.read(n)
    if len(buf)<n: break
    enc.stdin.write(grade(np.frombuffer(buf,np.uint8).reshape(h,w,3)).tobytes()); i+=1
    if i%1000==0: print(out,i,flush=True)
  enc.stdin.close(); enc.wait(); dec.wait(); print('done',out,i,enc.returncode)
