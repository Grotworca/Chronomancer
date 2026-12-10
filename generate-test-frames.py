import cv2,numpy as np,json,pathlib
base=pathlib.Path('.'); d=json.loads((base/'ar-data.json').read_text()); im=cv2.imread(str(base/'assets/mapa.png')); out=pathlib.Path('/tmp/chrono123frames');out.mkdir(exist_ok=True)
rng=np.random.default_rng(42)
# width of map visible; rotation; perspective; blur; brightness
cases=[(520,0,0,0,1),(340,12,.06,.65,.82),(760,-8,.10,.7,.85),(1050,25,.07,.55,.72),(400,90,.07,.6,.88),(600,-36,.13,1.15,.70)]
rows=[]
for id,(x,y) in d['targets'].items():
 for n,(span,angle,pers,blur,bright) in enumerate(cases):
  w,h=768,576; a=np.deg2rad(angle);sw=span/2;sh=sw*h/w;quad=np.array([[-sw,-sh],[sw,-sh],[sw,sh],[-sw,sh]],np.float32);quad=quad@np.array([[np.cos(a),np.sin(a)],[-np.sin(a),np.cos(a)]]).T+np.array([x,y]);quad=quad.astype(np.float32);dst=np.array([[w*pers,h*pers*.5],[w-1,0],[w-1-w*pers,h-1],[0,h-1-h*pers*.5]],np.float32); H=cv2.getPerspectiveTransform(quad,dst);f=cv2.warpPerspective(im,H,(w,h),borderValue=(255,255,255));
  if blur:f=cv2.GaussianBlur(f,(5,5),blur)
  f=np.clip(f.astype(np.float32)*bright+8+(rng.normal(0,1.8,f.shape) if blur else 0),0,255).astype('uint8');f=cv2.cvtColor(f,cv2.COLOR_BGR2RGBA);fn=f'{id}-{n}.rgba';(out/fn).write_bytes(f.tobytes());pt=cv2.perspectiveTransform(np.array([[[x,y]]],np.float32),H)[0,0];rows.append({'id':id,'case':n,'file':fn,'aim':[float(pt[0]/w),float(pt[1]/h)]})
(out/'cases.json').write_text(json.dumps(rows))
