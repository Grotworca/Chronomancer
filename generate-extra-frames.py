import cv2,numpy as np,json,pathlib
D=json.load(open('ar-data.json'));im=cv2.imread('assets/mapa.png');out=pathlib.Path('/tmp/chrono123extra');out.mkdir(exist_ok=True);rng=np.random.default_rng(20261210);rows=[]
for id,(x,y) in D['targets'].items():
 for n in range(8):
  w,h=1024,576;span=rng.uniform(420,1100);angle=rng.uniform(-180,180);pers=rng.uniform(0,.1);blur=rng.uniform(.25,1.15);bright=rng.uniform(.65,1.05);a=np.deg2rad(angle);sw=span/2;sh=sw*h/w;quad=np.array([[-sw,-sh],[sw,-sh],[sw,sh],[-sw,sh]],np.float32);quad=quad@np.array([[np.cos(a),np.sin(a)],[-np.sin(a),np.cos(a)]]).T+np.array([x,y]);quad=quad.astype(np.float32);dst=np.array([[w*pers,h*pers*.5],[w-1,0],[w-1-w*pers,h-1],[0,h-1-h*pers*.5]],np.float32);H=cv2.getPerspectiveTransform(quad,dst);f=cv2.warpPerspective(im,H,(w,h),borderValue=(255,255,255));f=cv2.GaussianBlur(f,(5,5),blur);f=np.clip(f.astype(np.float32)*bright+8+rng.normal(0,2,f.shape),0,255).astype('uint8');f=cv2.cvtColor(f,cv2.COLOR_BGR2RGBA);fn=f'{id}-{n}.rgba';(out/fn).write_bytes(f.tobytes());pt=cv2.perspectiveTransform(np.array([[[x,y]]],np.float32),H)[0,0];rows.append({'id':id,'case':n,'file':fn,'aim':[float(pt[0]/w),float(pt[1]/h)]})
(out/'cases.json').write_text(json.dumps(rows))
# token on the paper next to the badge, not over it
out=pathlib.Path('/tmp/chrono123tokens');out.mkdir(exist_ok=True)
for target,token,dx,dy in [('02',44,115,0),('24',33,-115,0)]:
 x,y=D['targets'][target];f0=im.copy();cx=x+dx;cy=y+dy;ww,hh=162,152;f0[cy-hh//2:cy+hh//2,cx-ww//2:cx+ww//2]=255
 bits=D['patterns'][str(token)];side=96;px=cx-side//2;py=cy-side//2
 for j,v in enumerate(bits):f0[py+j//6*16:py+(j//6+1)*16,px+j%6*16:px+(j%6+1)*16]=255 if v=='1' else 0
 for angle in [0,20,90,180]:
  H=cv2.getRotationMatrix2D((x,y),angle,1.3);H[:,2]+=np.array([384-x,288-y]);f=cv2.warpAffine(f0,H,(768,576),borderValue=(255,255,255));f=cv2.GaussianBlur(f,(3,3),.55);(out/f'{target}-{angle}.rgba').write_bytes(cv2.cvtColor(f,cv2.COLOR_BGR2RGBA).tobytes())
