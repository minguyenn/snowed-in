// Snowed In — camera effect engine. Draw a camera frame in, get the glass-and-snow frame out.
import * as THREE from 'three';
import { FilesetResolver, HandLandmarker, FaceLandmarker } from '@mediapipe/tasks-vision';

export function createEngine({ base, width, height, log }){
/* ================= config ================= */
const CFG = {
  sitMinutesToChin: 27,   // pile reaches ~chin height after this long, while you sit
  awayMinutesToFull: 3,   // pile buries the whole frame this fast when you leave
  chin: .4,               // "chin height" as fraction of screen from the bottom
};


/* ================= renderer ================= */
const reduce = false;
const toast = (msg)=>{ try{ log && log(msg); }catch(e){} };
const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
const renderer = new THREE.WebGLRenderer({canvas, antialias:false, powerPreference:'high-performance', preserveDrawingBuffer:true});
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setClearColor(0x000000, 0);
const DPR = 1;
renderer.setPixelRatio(1);
let W = width, H = height;

/* ================= scene behind the glass ================= */
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, W/H, .1, 100);
const TAN = Math.tan(THREE.MathUtils.degToRad(25));
const bgMat = new THREE.ShaderMaterial({
  uniforms:{uTime:{value:0}, uAspect:{value:1}, uWarm:{value:0}},
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`
  varying vec2 vUv;uniform float uTime,uAspect,uWarm;
  vec3 lamp(vec2 uv,vec2 p,float r,vec3 c){vec2 d=uv-p;d.x*=uAspect;float l=length(d);return c*(smoothstep(r,r*.55,l)*.55+exp(-l*l/(r*r*9.))*.35);}
  void main(){
    vec2 uv=vUv;
    vec3 col=mix(vec3(.012,.02,.045),vec3(.05,.075,.12),smoothstep(.15,.75,uv.y));
    col+=vec3(.16,.11,.08)*exp(-pow((uv.y-.3)*5.,2.))*(.5+uWarm*.6);
    float k=1.+uWarm*.7, f=.92+.08*sin(uTime*1.3);
    vec3 warm=mix(vec3(1.,.62,.3),vec3(1.,.5,.22),uWarm);
    col+=lamp(uv,vec2(.12,.44),.035,warm)*f*k;
    col+=lamp(uv,vec2(.24,.36),.022,vec3(1.,.72,.4))*k;
    col+=lamp(uv,vec2(.7,.42),.03,warm)*k*(.95+.05*sin(uTime*2.1));
    col+=lamp(uv,vec2(.82,.33),.018,vec3(.9,.8,.6))*k;
    col+=lamp(uv,vec2(.93,.47),.04,warm)*k;
    col+=lamp(uv,vec2(.42,.30),.014,vec3(.6,.75,1.));
    col*=1.-smoothstep(.0,.28,.28-uv.y)*.6;
    gl_FragColor=vec4(col,1.);
  }`, depthWrite:false});
const bg = new THREE.Mesh(new THREE.PlaneGeometry(1,1), bgMat); bg.position.z=-40; scene.add(bg);

const COUNT = 9000, FOCUS_Z = -9;
const seeds = new Float32Array(COUNT*4); for (let i=0;i<seeds.length;i++) seeds[i]=Math.random();
const sGeo = new THREE.BufferGeometry();
sGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(COUNT*3),3));
sGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds,4));
const snowMat = new THREE.ShaderMaterial({
  uniforms:{uTime:{value:0},uAspect:{value:1},uWind:{value:0},uH:{value:1},uDense:{value:.12},uSize:{value:1}},
  vertexShader:`
  attribute vec4 aSeed;uniform float uTime,uAspect,uWind,uH,uDense,uSize;
  varying float vBlur,vFade,vOn,vType,vRot,vTumble,vSeed;
  void main(){
    vOn=step(fract(aSeed.x*37.13+aSeed.y*91.7),uDense);       // density: show more flakes when it snows harder
    float z=-mix(1.6,32.,pow(aSeed.z,.8));
    float hh=-z*${TAN.toFixed(5)}*1.15, hw=hh*uAspect*1.1;
    float t=uTime*mix(.55,1.25,aSeed.w);
    float y=hh-mod(aSeed.y*2.*hh+t*.9,2.*hh);
    float x=aSeed.x*2.*hw+uWind*(.6+.4*aSeed.w)+sin(t*.9+aSeed.x*40.)*.35*(.5+aSeed.y);
    x=mod(x,2.*hw)-hw;
    vec4 mv=modelViewMatrix*vec4(x,y,z,1.);
    gl_Position=projectionMatrix*mv;
    vBlur=clamp(abs(z-(${FOCUS_Z}.))/11.,0.,1.); vFade=smoothstep(34.,10.,-z);
    vSeed=fract(aSeed.w*53.7+aSeed.z*11.3);
    // 0 = soft round, 1 = six-armed crystal, 2 = clump of flakes stuck together
    vType = vBlur>.55 ? 0. : (vSeed<.45 ? 0. : (vSeed<.8 ? 1. : 2.));
    float spin=(fract(aSeed.x*7.3)-.5)*3.;
    vRot=aSeed.y*6.283+uTime*spin;
    vTumble=.55+.45*abs(cos(uTime*(.6+aSeed.w)+aSeed.x*20.));   // flakes flip as they fall
    float big = vType==1. ? 1.9 : (vType==2. ? 1.5 : 1.);
    gl_PointSize=mix(.03,.09,aSeed.y*aSeed.w)*big*uSize*(1.+vBlur*1.6)*uH*.95/-mv.z*vOn;
  }`,
  fragmentShader:`
  varying float vBlur,vFade,vOn,vType,vRot,vTumble,vSeed;
  float crystal(vec2 p,float s){
    float r=length(p)*2.;
    float a=atan(p.y,p.x); a=mod(a+.5236,1.0472)-.5236;
    vec2 q=r*vec2(cos(a),abs(sin(a)));
    float w=mix(.045,.08,s);
    float arm=smoothstep(w,w*.4,q.y)*smoothstep(.98,.88,q.x);
    float br=0.;
    for(int k=0;k<3;k++){
      float x0=.25+float(k)*(.18+s*.06), len=.28-float(k)*.07+s*.05;
      br+=smoothstep(w*.9,w*.3,abs(q.y-(q.x-x0)*.95))*step(x0,q.x)*step(q.x,x0+len);
    }
    float plate=smoothstep(.22+s*.12,.14+s*.1,r)*(.65+.35*step(fract(s*7.),.5));
    return clamp(arm+br+plate,0.,1.);
  }
  void main(){
    if(vOn<.5)discard;
    vec2 p=gl_PointCoord-.5;
    float c=cos(vRot),s=sin(vRot); p=mat2(c,-s,s,c)*p; p.x/=vTumble;
    float a;
    if(vType<.5){
      float d=length(p)*(1.+.12*sin(atan(p.y,p.x)*3.+vSeed*20.));   // slightly irregular, not a perfect disc
      a=1.-smoothstep(.5-mix(.12,.48,vBlur),.5,d);
    } else if(vType<1.5){
      a=crystal(p,vSeed);
    } else {
      a=0.;
      for(int k=0;k<4;k++){ float fk=float(k);
        vec2 o=vec2(cos(fk*2.4+vSeed*9.),sin(fk*2.4+vSeed*9.))*.17*step(.5,fk);
        a=max(a,1.-smoothstep(.13,.2+fk*.01,length(p-o)));
      }
      a*=.9;
    }
    a*=mix(.95,.4,vBlur)*mix(.35,1.,vFade);
    if(a<.01)discard;
    gl_FragColor=vec4(vec3(.9,.94,1.),a);
  }`, transparent:true, depthWrite:false});
const snow = new THREE.Points(sGeo, snowMat); snow.frustumCulled=false; scene.add(snow);

/* ================= passes ================= */
const rtO = {minFilter:THREE.LinearFilter, magFilter:THREE.LinearFilter};
const rtScene = new THREE.WebGLRenderTarget(1,1,rtO);
const rtComp = new THREE.WebGLRenderTarget(1,1,{...rtO,depthBuffer:false});
let rtA = new THREE.WebGLRenderTarget(1,1,{...rtO,depthBuffer:false}), rtB = new THREE.WebGLRenderTarget(1,1,{...rtO,depthBuffer:false});
const fogO = {...rtO, depthBuffer:false, type:THREE.HalfFloatType};
let fog0 = new THREE.WebGLRenderTarget(1,1,fogO), fog1 = new THREE.WebGLRenderTarget(1,1,fogO);
const quadCam = new THREE.OrthographicCamera(-1,1,1,-1,0,1), quadGeo = new THREE.PlaneGeometry(2,2);
const VS = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
function pass(frag, uniforms){ const m=new THREE.ShaderMaterial({uniforms,vertexShader:VS,fragmentShader:frag,depthTest:false,depthWrite:false}); const s=new THREE.Scene(); s.add(new THREE.Mesh(quadGeo,m)); return {m,s}; }


const NOISE = `
  float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}`;

// webcam + person mask
const video = document.createElement('canvas'); video.width = width; video.height = height;
const vctx = video.getContext('2d');
const vidTex = new THREE.CanvasTexture(video); vidTex.minFilter = THREE.LinearFilter; vidTex.generateMipmaps=false;
const SEG_W = 256, SEG_H = 192;
const maskData = new Uint8Array(SEG_W*SEG_H);   // 8-bit so linear filtering works on every GPU
const maskTex = new THREE.DataTexture(maskData, SEG_W, SEG_H, THREE.RedFormat, THREE.UnsignedByteType);
maskTex.minFilter = maskTex.magFilter = THREE.LinearFilter; maskTex.needsUpdate = true;

// snow resting on head and shoulders, one value pair per screen column
const HN = 160;
const headData = new Float32Array(HN*2).fill(-1);
const headTex = new THREE.DataTexture(headData, HN, 1, THREE.RGFormat, THREE.FloatType);
headTex.minFilter = headTex.magFilter = THREE.NearestFilter;
const headTop = new Float32Array(HN).fill(-1), headTh = new Float32Array(HN), headSlide = new Float32Array(HN);
const headVar = Float32Array.from({length:HN},()=>.6+Math.random()*.8);

// cover-fit mapping between screen uv and video uv (shared by shader and landmarks)
const map = {sx:1, sy:1, mirror:false};
const compPass = pass(`
  varying vec2 vUv;uniform sampler2D tScene,tVid,tMask,tHead;uniform vec2 uScale,uRes;uniform float uMirror,uCam,uWarm,uHasMask,uHN,uTime,uReplace;
  ${NOISE}
  void main(){
    vec4 scA=texture2D(tScene,vUv); vec3 sc=scA.rgb;
    vec2 v=(vUv-.5)*uScale+.5; if(uMirror>.5)v.x=1.-v.x;
    float m=texture2D(tMask,vec2(v.x,1.-v.y)).r;
    float inFrame=uCam*step(0.,v.x)*step(v.x,1.)*step(0.,v.y)*step(v.y,1.);
    m=mix(1.,smoothstep(.35,.75,m),uHasMask)*uCam*step(0.,v.x)*step(v.x,1.)*step(0.,v.y)*step(v.y,1.);
    vec3 p=texture2D(tVid,v).rgb;
    float l=dot(p,vec3(.299,.587,.114));
    vec3 graded=mix(vec3(l),p,.85)*vec3(.9,.95,1.06)*.92; // cool night grade
    p=mix(mix(p,graded,.45),graded,uReplace);              // real room: only a light winter grade
    p+=vec3(.08,.045,.02)*uWarm*l;                        // warmer when you smile
    // replace mode: snowy night behind you. real room: keep the camera whole, snow drawn in front of it
    vec3 col=uReplace>.5||inFrame<.5 ? mix(sc,p,m) : p*(1.-scA.a)+sc;
    // snow cap sitting on the silhouette
    float fx=vUv.x*uHN-.5, i=floor(fx), f=smoothstep(0.,1.,fx-i);
    vec2 a=texture2D(tHead,vec2((clamp(i,0.,uHN-1.)+.5)/uHN,.5)).rg, b=texture2D(tHead,vec2((clamp(i+1.,0.,uHN-1.)+.5)/uHN,.5)).rg;
    if(min(a.x,b.x)>=0.){
      vec2 hd=mix(a,b,f);
      float th=hd.y*(.85+.3*vnoise(vec2(vUv.x*uRes.x/14.,1.)));
      if(th>.0015){
        float base=hd.x-th*.45, top=hd.x+th*.55, px=1.2/uRes.y;
        float inCap=smoothstep(base-px*2.,base+px*2.,vUv.y)*smoothstep(top+px,top-px,vUv.y);
        float k=clamp((vUv.y-base)/max(top-base,1e-4),0.,1.);
        vec3 sn=vec3(.82,.88,.97)*mix(.72,1.04,k)+(vnoise(vUv*uRes/5.)-.5)*.05;
        vec2 cell=floor(vUv*uRes/3.);float ph=floor(uTime*1.3+hash(cell*.71)*7.);
        sn+=pow(hash(cell*1.37+vec2(ph*3.17,ph*7.71)),400.)*.5;
        col=mix(col,sn,inCap);
      }
    }
    gl_FragColor=vec4(col,1.);
  }`, {tHead:{value:headTex},uRes:{value:new THREE.Vector2(1,1)},uHN:{value:HN},uTime:{value:0},uReplace:{value:0},tScene:{value:rtScene.texture},tVid:{value:vidTex},tMask:{value:maskTex},uScale:{value:new THREE.Vector2(1,1)},uMirror:{value:0},uCam:{value:1},uWarm:{value:0},uHasMask:{value:0}});

const blurPass = pass(`
  varying vec2 vUv;uniform sampler2D tSrc;uniform vec2 uDir;
  void main(){vec3 c=texture2D(tSrc,vUv).rgb*.227;
    c+=(texture2D(tSrc,vUv+uDir*1.38).rgb+texture2D(tSrc,vUv-uDir*1.38).rgb)*.316;
    c+=(texture2D(tSrc,vUv+uDir*3.23).rgb+texture2D(tSrc,vUv-uDir*3.23).rgb)*.07;
    gl_FragColor=vec4(c,1.);}`, {tSrc:{value:null},uDir:{value:new THREE.Vector2()}});

// drops canvas: R = water height, G = white snow bits (landing flakes, falling chunks)
const dCan = document.createElement('canvas'), dCtx = dCan.getContext('2d');
const dTex = new THREE.CanvasTexture(dCan); dTex.minFilter=THREE.LinearFilter; dTex.generateMipmaps=false;
// cling canvas: persistent snow stuck on the glass
const cCan = document.createElement('canvas'), cCtx = cCan.getContext('2d');
const cTmp = document.createElement('canvas'), cTmpCtx = cTmp.getContext('2d');
const cTex = new THREE.CanvasTexture(cCan); cTex.minFilter=THREE.LinearFilter; cTex.generateMipmaps=false;
// snow pile heightfield
// ghost canvas: oil from your finger stays on the glass, invisible until you breathe on it
const gCan = document.createElement('canvas'), gCtx = gCan.getContext('2d');
const gTex = new THREE.CanvasTexture(gCan); gTex.minFilter=THREE.LinearFilter; gTex.generateMipmaps=false;
const NCOL = 180;
const pile = new Float32Array(NCOL), pileRate = new Float32Array(NCOL);
const pileTex = new THREE.DataTexture(pile, NCOL, 1, THREE.RedFormat, THREE.FloatType);
pileTex.minFilter = pileTex.magFilter = THREE.NearestFilter;

const MAXW = 4;
const fogPass = pass(`
  varying vec2 vUv;uniform sampler2D tPrev,tDrops;uniform vec2 uA[${MAXW}],uB[${MAXW}];uniform float uR[${MAXW}],uOn[${MAXW}];
  uniform float uDt,uAspect,uInit,uRefog,uMax,uBreath,uBreathR;uniform vec2 uBreathP;uniform sampler2D tGhost;
  float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);return length(pa-ba*h);}
  void main(){
    float f=uInit>.5?uMax:texture2D(tPrev,vUv).r;
    // ambient condensation creeps back up to uMax; breath fog above that settles back slowly
    f = f<uMax ? min(f+uDt*uRefog*(uMax+.15-f),uMax) : max(f-uDt*.05,uMax);
    // breath: a warm humid puff in front of the mouth
    vec2 bd=vec2((vUv.x-uBreathP.x)*uAspect,vUv.y-uBreathP.y);
    float g=exp(-dot(bd,bd)/(uBreathR*uBreathR))*uBreath;
    float ghost=texture2D(tGhost,vUv).r;
    f+=uDt*2.2*g*(1.-ghost)*(1.03-f);                 // clean glass fogs up densely
    f=mix(f,min(f,.18),clamp(uDt*6.*g*ghost,0.,1.));  // oily strokes refuse to fog: old writing shows
    vec2 p=vec2(vUv.x*uAspect,vUv.y);
    for(int i=0;i<${MAXW};i++){
      if(uOn[i]<.5)continue;
      float d=seg(p,vec2(uA[i].x*uAspect,uA[i].y),vec2(uB[i].x*uAspect,uB[i].y));
      f=min(f,smoothstep(uR[i]*.45,uR[i],d)*uMax);
    }
    f*=1.-clamp(texture2D(tDrops,vUv).r*3.,0.,1.)*min(uDt*14.,1.);
    gl_FragColor=vec4(f,0.,0.,1.);
  }`, {tPrev:{value:null},tDrops:{value:dTex},uA:{value:[...Array(MAXW)].map(()=>new THREE.Vector2())},uB:{value:[...Array(MAXW)].map(()=>new THREE.Vector2())},
       uR:{value:new Array(MAXW).fill(.08)},uOn:{value:new Array(MAXW).fill(0)},uDt:{value:0},uAspect:{value:1},uInit:{value:1},uRefog:{value:.06},uMax:{value:.8},uBreath:{value:0},uBreathR:{value:.1},uBreathP:{value:new THREE.Vector2(.5,.5)},tGhost:{value:gTex}});

const glassPass = pass(`
  varying vec2 vUv;uniform sampler2D tScene,tBlur,tFog,tDrops,tCling,tPile;uniform vec2 uDropTexel,uRes;uniform float uTime,uNCol;
  ${NOISE}
  float pileAt(float x){float fx=x*uNCol-.5;float i=floor(fx);
    float a=texture2D(tPile,vec2((clamp(i,0.,uNCol-1.)+.5)/uNCol,.5)).r, b=texture2D(tPile,vec2((clamp(i+1.,0.,uNCol-1.)+.5)/uNCol,.5)).r;
    return mix(a,b,smoothstep(0.,1.,fx-i));}
  vec3 snowShade(vec2 uv,float depth,float t){
    vec3 c=vec3(.80,.86,.95);
    c+=(vnoise(uv*uRes/9.)-.5)*.06;
    c+=sin((uv.y+vnoise(vec2(uv.x*5.,0.))*.04)*90.)*.01;           // compacted layers
    c*=1.-smoothstep(0.,.45,depth)*.28;                                   // deeper = denser, bluer
    c=mix(c,c*vec3(.85,.92,1.06),smoothstep(.5,.95,vnoise(uv*uRes/60.)*.6+vnoise(uv*uRes/17.)*.4)*.3); // icy pockets pressed to the glass
    vec2 cell=floor(uv*uRes/3.);float ph=floor(t*1.3+hash(cell*.71)*7.);
    c+=pow(hash(cell*1.37+vec2(ph*3.17,ph*7.71)),400.)*.5;                 // glints
    return c;}
  void main(){
    vec4 dr=texture2D(tDrops,vUv);float h=dr.r;
    float hx=texture2D(tDrops,vUv+vec2(uDropTexel.x,0.)).r-texture2D(tDrops,vUv-vec2(uDropTexel.x,0.)).r;
    float hy=texture2D(tDrops,vUv+vec2(0.,uDropTexel.y)).r-texture2D(tDrops,vUv-vec2(0.,uDropTexel.y)).r;
    vec2 n=vec2(hx,hy);float drop=smoothstep(.03,.18,h);
    vec2 uvR=vUv-n*.09-drop*n*.04;
    vec3 sharp=texture2D(tScene,uvR).rgb, blur=texture2D(tBlur,uvR).rgb;
    float fog=texture2D(tFog,vUv).r;
    vec2 g=vUv*uRes/3.5;
    float beads=smoothstep(.72,.95,vnoise(g))*.6+vnoise(g*.15+uTime*.01)*.4;
    fog=clamp(fog*(.9+.2*vnoise(vUv*6.)),0.,1.)*(1.-drop);
    float dense=smoothstep(.86,1.,texture2D(tFog,vUv).r);
    vec3 col=mix(sharp,blur*.92+vec3(.1,.11,.13)+beads*.035+dense*vec3(.07,.075,.08),smoothstep(0.,1.,fog)*.96);
    float rim=smoothstep(.02,.07,h)*(1.-smoothstep(.07,.25,h)); col*=1.-rim*.35;
    vec3 N=normalize(vec3(-n*7.,1.));
    col+=pow(max(dot(N,normalize(vec3(-.35,.55,1.))),0.),60.)*drop*.55;
    // snow clinging to the glass
    float cl=texture2D(tCling,vUv).r;
    float cm=smoothstep(.3,.5,cl+(vnoise(vUv*uRes/9.)-.5)*.45+(vnoise(vUv*uRes/35.)-.5)*.25);
    col=mix(col,snowShade(vUv,cl*.15,uTime)*.95+blur*.12,cm*.96);
    // fresh flakes + falling chunks
    col=mix(col,vec3(.93,.96,1.),clamp(dr.g,0.,1.)*.92);
    // the pile, banked against the glass from below
    float top=pileAt(vUv.x)+(vnoise(vec2(vUv.x*uRes.x/22.,3.))-.5)*.012+(vnoise(vec2(vUv.x*uRes.x/5.,7.))-.5)*.003;
    float px=1.5/uRes.y;
    float inP=smoothstep(top+px,top-px,vUv.y)*smoothstep(.0,.006,top);
    float depth=top-vUv.y;
    vec3 sn=snowShade(vUv,depth,uTime)+blur*.1;
    sn+=smoothstep(.014,0.,depth)*.12;                                    // lit crest
    col=mix(col,sn,inP);
    // shadow just above the crest (snow blocks light from below)
    col*=1.-smoothstep(.05,0.,vUv.y-top)*step(0.,vUv.y-top)*.18*smoothstep(.01,.04,top);
    vec2 q=vUv-.5;col*=1.-dot(q,q)*.55;
    col+=(hash(vUv*uRes+fract(uTime)*91.)-.5)*.035;
    gl_FragColor=vec4(col,1.);
  }`, {tScene:{value:rtComp.texture},tBlur:{value:null},tFog:{value:null},tDrops:{value:dTex},tCling:{value:cTex},tPile:{value:pileTex},
       uDropTexel:{value:new THREE.Vector2()},uRes:{value:new THREE.Vector2()},uTime:{value:0},uNCol:{value:NCOL}});

/* ================= sprites ================= */
function sprite(draw){const c=document.createElement('canvas');c.width=c.height=64;draw(c.getContext('2d'));return c;}
const dropSpr = sprite(c=>{const g=c.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'rgba(255,0,0,1)');g.addColorStop(.55,'rgba(255,0,0,.72)');g.addColorStop(.82,'rgba(255,0,0,.38)');g.addColorStop(1,'rgba(255,0,0,0)');c.fillStyle=g;c.fillRect(0,0,64,64);});
const flakeSprs = [...Array(8)].map(()=>sprite(c=>{c.translate(32,32);c.strokeStyle='rgb(0,255,0)';c.fillStyle='rgb(0,255,0)';c.lineCap='round';
  const L=20+Math.random()*8, nb=1+Math.floor(Math.random()*3), bl=4+Math.random()*6, w=1.6+Math.random()*1.8, plate=Math.random()<.4;
  for(let i=0;i<6;i++){c.rotate(Math.PI/3);c.lineWidth=w;c.beginPath();c.moveTo(0,0);c.lineTo(0,-L);c.stroke();
    c.lineWidth=w*.7;for(let k=0;k<nb;k++){const y=-L*(.35+k*.22), b=bl*(1-k*.25);c.beginPath();c.moveTo(0,y);c.lineTo(-b,y-b);c.moveTo(0,y);c.lineTo(b,y-b);c.stroke();}}
  if(plate){c.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;c.lineTo(Math.cos(a)*7,Math.sin(a)*7);}c.closePath();c.fill();} else {c.beginPath();c.arc(0,0,3,0,7);c.fill();}}));
const chunkSpr = sprite(c=>{c.fillStyle='rgb(0,255,0)';c.beginPath();
  for(let i=0;i<9;i++){const a=i/9*6.283, r=18+Math.random()*12;c.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r);} c.closePath();c.fill();});
const clingSpr = sprite(c=>{const g=c.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.5,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64);});

/* ================= state ================= */
const S = {
  sitTime:0,       // seconds of continuous presence
  present:true, lastFace:-1e9, camOK:false,
  cold:0,          // 0..1, how readily flakes stick to the glass
  smile:0, warm:0,
  frozen:false, fast:false, replaceBg:false,
  pileOn:true, blowRaw:0, breath:0, breathT:0, mouthX:0, mouthY:0, keyBreath:false,
  shakeT:0, gust:0,
};
let drops=[], chunks=[], recentCling=[];
const DS=.5;
function addDrop(x,y,r,flake){
  if(!flake) return;                       // water drops removed
  drops.push({x,y,r,age:flake?0:9,dur:1.2+Math.random()*1.6,flake,rot:Math.random()*6.28,fs:6+Math.random()*7,spr:Math.floor(Math.random()*8),vy:0,wob:Math.random()*100,trail:0});
  if(drops.length>520){const i=drops.findIndex(d=>d.r<3&&!d.flake);drops.splice(i<0?0:i,1);}
}
function stampCling(x,y,r,a=1){
  cCtx.globalCompositeOperation='source-over'; cCtx.globalAlpha=a;
  // a few overlapping blobs make an irregular clump instead of a disc
  const n=3+Math.floor(Math.random()*4);
  for(let k=0;k<n;k++){ const rr=r*(.45+Math.random()*.6), a2=Math.random()*6.28, off=r*.6*Math.random();
    const s=rr*2*DS; cCtx.drawImage(clingSpr,(x+Math.cos(a2)*off)*DS-s/2,(y+Math.sin(a2)*off*.7)*DS-s/2,s,s); }
  cCtx.globalAlpha=1;
  recentCling.push([x,y]); if(recentCling.length>60) recentCling.shift();
}
function reset(){
  pile.fill(0); for(let i=0;i<NCOL;i++) pileRate[i]=.55+Math.random()*.9;
  smoothRates();
  cCtx.clearRect(0,0,cCan.width,cCan.height); gCtx.clearRect(0,0,gCan.width,gCan.height); recentCling=[]; chunks=[];
  drops=[]; const n=Math.round(W*H/6000); for(let i=0;i<n;i++) addDrop(Math.random()*W,Math.random()*H,1.2+Math.random()**3*7,false);
  S.sitTime=0; S.cold=0; fogPass.m.uniforms.uInit.value=1;
}
function smoothRates(){ for(let k=0;k<14;k++) for(let i=1;i<NCOL-1;i++) pileRate[i]=(pileRate[i-1]+pileRate[i]*2+pileRate[i+1])/4; }

/* ================= pile physics ================= */
const REPOSE = .0065;      // max height step between neighbour columns (fraction of H)
function addToPile(xPx, amount){ const i=Math.max(0,Math.min(NCOL-1,Math.floor(xPx/W*NCOL))); pile[i]+=amount; }
function relaxPile(){
  for(let pass=0;pass<2;pass++){
    for(let i=0;i<NCOL-1;i++){
      const d=pile[i]-pile[i+1];
      if(d>REPOSE){const m=(d-REPOSE)*.5;pile[i]-=m;pile[i+1]+=m;}
      else if(d<-REPOSE){const m=(-d-REPOSE)*.5;pile[i]+=m;pile[i+1]-=m;}
    }
  }
}
function stepPile(dt, rate){
  for(let i=0;i<NCOL;i++) pile[i]=Math.min(pile[i]+rate*pileRate[i]*dt, 1.08);
  relaxPile();
  // gentle diffusion so the crest rolls instead of zig-zagging
  const k=Math.min(dt*1.2,.3);
  for(let i=1;i<NCOL-1;i++) pile[i]+=k*((pile[i-1]+pile[i+1])*.5-pile[i]);
}
// a wipe circle pushes the pile down where it overlaps and breaks off chunks
function wipePile(x,y,r,vx,vy){
  const colW=W/NCOL;
  const i0=Math.max(0,Math.floor((x-r)/colW)), i1=Math.min(NCOL-1,Math.floor((x+r)/colW));
  for(let i=i0;i<=i1;i++){
    const cx=(i+.5)*colW, dx=cx-x; if(Math.abs(dx)>=r) continue;
    const bottomY=y+Math.sqrt(r*r-dx*dx);           // lowest point of the hand circle (px, y down)
    const topY=H*(1-pile[i]);
    if(bottomY>topY){
      const nh=Math.max(0,1-bottomY/H), removed=pile[i]-nh;
      if(removed>0){pile[i]=nh;
        let px=removed*H*colW;                          // px² of snow removed
        while(px>90 && chunks.length<260){ px-=90+Math.random()*120;
          chunks.push({x:cx+(Math.random()-.5)*colW*2,y:bottomY-Math.random()*removed*H,vx:vx*.35+(Math.random()-.5)*120,vy:Math.min(vy*.3,0)-Math.random()*120,r:3+Math.random()*6,rot:Math.random()*6});}
      }
    }
  }
}
function stepChunks(dt){
  for(const c of chunks){
    c.vy+=900*dt; c.vx*=1-dt*1.5; c.x+=c.vx*dt; c.y+=c.vy*dt; c.rot+=dt*3;
    const i=Math.max(0,Math.min(NCOL-1,Math.floor(c.x/W*NCOL)));
    if(c.y>=H*(1-pile[i])-c.r*.5 && c.vy>0){ pile[i]+=(Math.PI*c.r*c.r*.6*.35)/(H*W/NCOL); /* most shatters to powder, so digging out works */ c.dead=true; }
    if(c.x<-20||c.x>W+20) c.dead=true;
  }
  chunks=chunks.filter(c=>!c.dead);
}

/* ================= snow on head & shoulders ================= */
const HEAD_SNOW = false;
const HEAD_MAX = .03;                 // thickest cap, fraction of screen height
function shedHead(c, frac){
  const amt=headTh[c]*frac; if(amt<=0||headTop[c]<0) return;
  headTh[c]-=amt;
  let px=amt*H*(W/HN);
  const x=(c+.5)/HN*W, y=(1-headTop[c])*H-amt*H*.5;
  while(px>40 && chunks.length<300){ px-=40+Math.random()*80;
    chunks.push({x:x+(Math.random()-.5)*W/HN*2,y:y-Math.random()*6,vx:(Math.random()-.5)*90,vy:-30-Math.random()*60,r:2.5+Math.random()*4.5,rot:Math.random()*6}); }
}
function updateHead(dt, rate){
  const has = compPass.m.uniforms.uHasMask.value>0 && S.camOK;
  for(let c=0;c<HN;c++){
    let raw=-1;
    if(has){
      // screen column → video column (cover crop + mirror) → first person pixel from the top
      let vx=((c+.5)/HN-.5)*map.sx+.5; if(map.mirror) vx=1-vx;
      if(vx>=0&&vx<=1){
        const mx=Math.min(SEG_W-1,Math.floor(vx*SEG_W));
        for(let r=0;r<SEG_H;r++){ if(maskData[r*SEG_W+mx]>140){ const vy=1-r/SEG_H; raw=(vy-.5)/map.sy+.5; break; } }
        if(raw>.995) raw=-1;            // touching the top edge: no surface to rest on
      }
    }
    if(raw<0){ if(headTh[c]>0) shedHead(c,1); headTop[c]=-1; headTh[c]=0; continue; }
    if(headTop[c]<0){ headTop[c]=raw; continue; }
    const jump=raw-headTop[c];
    headTop[c]+=jump*Math.min(dt*14,1);
    if(Math.abs(jump)>.035) shedHead(c,.85);           // sudden movement knocks it off
  }
  for(let c=0;c<HN;c++){
    if(headTop[c]<0) continue;
    const l=headTop[Math.max(0,c-1)], r=headTop[Math.min(HN-1,c+1)];
    let slope=1e3; if(l>=0&&r>=0) slope=Math.abs(r-l)*H/(2*W/HN);
    const cap=HEAD_MAX*Math.max(0,1-slope*.85);
    headTh[c]+=rate*headVar[c]*dt;
    if(headTh[c]>cap){ headSlide[c]+=headTh[c]-cap; headTh[c]=cap; if(headSlide[c]*H>5){ const save=headTh[c]; headTh[c]=headSlide[c]; shedHead(c,1); headTh[c]=save; headSlide[c]=0; } }
  }
  for(let c=1;c<HN-1;c++) if(headTop[c]>=0&&headTop[c-1]>=0&&headTop[c+1]>=0) headTh[c]+=Math.min(dt*2,.3)*((headTh[c-1]+headTh[c+1])*.5-headTh[c]);
  for(let c=0;c<HN;c++){ headData[2*c]=headTop[c]; headData[2*c+1]=Math.max(0,headTh[c]); }
  headTex.needsUpdate=true;
}
// a hand brushing over the head clears it
function brushHead(x,y,r){
  for(let c=0;c<HN;c++){ if(headTop[c]<0||headTh[c]<=0) continue;
    const cx=(c+.5)/HN*W, cy=(1-headTop[c])*H; if(Math.hypot(cx-x,cy-y)<r*1.1) shedHead(c,1); }
}

/* ================= drops + flakes ================= */
let flakeClock=0;
function stepDrops(dt, flakeRate){
  flakeClock+=dt*flakeRate;
  while(flakeClock>1){flakeClock-=1;
    const stick = Math.random()<S.cold*.8;
    if(stick){
      // clumping: often land next to snow that is already there
      let x,y;
      if(recentCling.length && Math.random()<.55){const p=recentCling[Math.floor(Math.random()*recentCling.length)];x=p[0]+(Math.random()-.5)*36;y=p[1]+(Math.random()-.5)*36;}
      else{const e=Math.random(); // favour the frame edges
        if(e<.35){x=Math.random()*W;y=Math.random()*H*.25;} else if(e<.6){x=Math.random()<.5?Math.random()*W*.15:W-Math.random()*W*.15;y=Math.random()*H;} else {x=Math.random()*W;y=Math.random()*H*.85;}}
      stampCling(x,y,6+Math.random()*10,.5+Math.random()*.4);
    } else addDrop(Math.random()*W,Math.random()*H*.9,2.5+Math.random()*3.5,true);
  }
  for(const d of drops){
    d.age+=dt;
    if(d.r>6.5&&d.vy===0&&Math.random()<dt*.25) d.vy=10;
    if(d.vy>0){
      d.vy=Math.min(d.vy+dt*d.r*14,d.r*32); d.y+=d.vy*dt; d.x+=Math.sin(d.y*.05+d.wob)*dt*14;
      d.r-=dt*.35; d.trail+=d.vy*dt;
      if(d.trail>9+Math.random()*16){d.trail=0;if(Math.random()<.6)addDrop(d.x+(Math.random()-.5)*2,d.y-d.r,d.r*(.22+Math.random()*.15),false);}
      if(d.r<4.5&&S.shakeT<=0) d.vy=0;
      if(Math.random()<dt*.6) d.vy*=.5;
    }
    // water reaching the pile soaks in
    const i=Math.max(0,Math.min(NCOL-1,Math.floor(d.x/W*NCOL)));
    if(d.y>H*(1-pile[i])) d.dead=true;
  }
  for(let i=0;i<drops.length;i++){const a=drops[i];if(a.dead)continue;
    for(let j=i+1;j<drops.length;j++){const b=drops[j];if(b.dead)continue;
      const dx=a.x-b.x,dy=a.y-b.y,rr=(a.r+b.r)*.75;
      if(dx*dx+dy*dy<rr*rr&&(a.age>a.dur||!a.flake)&&(b.age>b.dur||!b.flake)){
        const big=a.r>=b.r?a:b,sm=big===a?b:a; big.r=Math.min(Math.sqrt(a.r*a.r+b.r*b.r),16); big.vy=Math.max(big.vy,sm.vy); sm.dead=true;}}}
  drops=drops.filter(d=>!d.dead&&d.y<H+30&&d.r>.6&&!(d.flake&&d.age>d.dur));
}
function drawDrops(){
  dCtx.globalCompositeOperation='source-over'; dCtx.fillStyle='#000'; dCtx.fillRect(0,0,dCan.width,dCan.height);
  dCtx.globalCompositeOperation='lighter';
  for(const d of drops){
    const m=d.flake?Math.min(d.age/d.dur,1):1, r=d.r*(d.flake?THREE.MathUtils.smoothstep(m,.25,1):1);
    if(d.flake&&m<1){dCtx.globalAlpha=1-m*m;const s=d.fs*DS*2*(1-m*.4);dCtx.save();dCtx.translate(d.x*DS,d.y*DS);dCtx.rotate(d.rot);dCtx.drawImage(flakeSprs[d.spr],-s/2,-s/2,s,s);dCtx.restore();dCtx.globalAlpha=1;}
  }
  for(const c of chunks){const s=c.r*2*DS;dCtx.save();dCtx.translate(c.x*DS,c.y*DS);dCtx.rotate(c.rot);dCtx.drawImage(chunkSpr,-s/2,-s/2,s,s);dCtx.restore();}
  dTex.needsUpdate=true;
}

/* ================= wipes (mouse + hands) ================= */
const wipes = []; // {ax,ay,bx,by,r} in px, rebuilt every frame
function ghostStroke(ax,ay,bx,by,r,a){
  gCtx.globalCompositeOperation='lighter'; gCtx.globalAlpha=a; gCtx.strokeStyle='#fff'; gCtx.lineCap='round'; gCtx.lineWidth=r*2*DS*.75;
  gCtx.beginPath(); gCtx.moveTo(ax*DS,ay*DS); gCtx.lineTo(bx*DS+.01,by*DS); gCtx.stroke(); gCtx.globalAlpha=1;
}
function applyWipe(ax,ay,bx,by,r,dt,erasePile=true){
  wipes.push({ax,ay,bx,by,r});
  // a fingertip leaves a clear oily line; a palm only smears faintly
  if(Math.hypot(bx-ax,by-ay)>.5) ghostStroke(ax,ay,bx,by,r, erasePile ? .02 : .9);
  brushHead(bx,by,r);
  cCtx.globalCompositeOperation='destination-out'; cCtx.lineCap='round'; cCtx.lineWidth=r*2*DS*.9; cCtx.strokeStyle='#000';
  cCtx.beginPath(); cCtx.moveTo(ax*DS,ay*DS); cCtx.lineTo(bx*DS+.01,by*DS); cCtx.stroke(); cCtx.globalCompositeOperation='source-over';
  if(erasePile){ const vx=(bx-ax)/Math.max(dt,1e-3), vy=(by-ay)/Math.max(dt,1e-3);
    const steps=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/(r*.5)));
    for(let s=1;s<=steps;s++) wipePile(ax+(bx-ax)*s/steps, ay+(by-ay)*s/steps, r, vx, vy); }
  // beads of water left at the edge of the stroke
  const dist=Math.hypot(bx-ax,by-ay);
  if(dist>2&&Math.random()<Math.min(dist/40,.9)){const a=Math.random()*6.28,rr=r*(.85+Math.random()*.2);addDrop(bx+Math.cos(a)*rr,by+Math.sin(a)*rr,1.5+Math.random()*3.5,false);}
}
const mouse={x:0,y:0,px:0,py:0,down:false,moved:0,has:false};


/* ================= vision: webcam + MediaPipe ================= */
const hands=[{x:0,y:0,px:0,py:0,on:false,mode:'',r:0,hold:0,seen:false},{x:0,y:0,px:0,py:0,on:false,mode:'',r:0,hold:0,seen:false}];
const yawHist=[];
const modelState={}; let face=null, handLm=null, seg=null, lastVideoTime=-1, frameNo=0;
const segCan=document.createElement('canvas'); segCan.width=SEG_W; segCan.height=SEG_H; const segCtx=segCan.getContext('2d',{willReadFrequently:false});

let camErr='', visionDone=false;
const auto={wait:2,t:0,dur:0,x0:0,y0:0,x1:0,y1:0,ph:0,px:0,py:0};
function autoWipe(dt){
  if(auto.dur===0){ auto.wait-=dt; if(auto.wait>0) return;
    auto.dur=2.2+Math.random()*1.8; auto.t=0; auto.ph=Math.random()*6.28;
    const cx = Math.random()<.5 ? W*(.08+Math.random()*.22) : W*(.7+Math.random()*.22);
    auto.x0=cx; auto.y0=H*(.15+Math.random()*.25); auto.x1=cx+(Math.random()-.5)*W*.12; auto.y1=H*(.6+Math.random()*.25);
    auto.px=auto.x0; auto.py=auto.y0; return; }
  auto.t+=dt; const k=Math.min(auto.t/auto.dur,1), e=k*k*(3-2*k);
  const x=auto.x0+(auto.x1-auto.x0)*e+Math.sin(e*12+auto.ph)*W*.035, y=auto.y0+(auto.y1-auto.y0)*e;
  applyWipe(auto.px,auto.py,x,y,Math.min(W,H)*.085,dt); auto.px=x; auto.py=y;
  if(k>=1){ auto.dur=0; auto.wait=5+Math.random()*6; }
}
async function startVision(){
  S.camOK=true;
  try{
    // Meet blocks MediaPipe from injecting its loader <script> (Trusted Types), so the loader is preloaded
    // by the extension and handed over here; an empty loader path tells MediaPipe not to inject anything.
    const pre = self.__snowVuiMF;
    const fs = pre ? { wasmLoaderPath:'', wasmBinaryPath: base+'mediapipe/wasm/vision_wasm_internal.wasm' }
                   : await FilesetResolver.forVisionTasks(base+'mediapipe/wasm');
    const make=async(name,cls,file,remote,extra)=>{
      for(const path of [base+'models/'+file, remote]){
        for(const d of ['GPU','CPU']){
          if(pre) self.ModuleFactory=pre;   // MediaPipe clears it after each model
          try{ const m=await cls.createFromOptions(fs,{baseOptions:{modelAssetPath:path,delegate:d},runningMode:'VIDEO',...extra}); modelState[name]=d; return m; }
          catch(e){ modelState[name]='error: '+(e&&e.message||e); }
        }
      }
      console.warn('[snowed-in]', name, modelState[name]); return null;
    };
    handLm = await make('hands', HandLandmarker, 'hand_landmarker.task', 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task', {numHands:2,minHandDetectionConfidence:.6,minTrackingConfidence:.5});
    face = await make('face', FaceLandmarker, 'face_landmarker.task', 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task', {numFaces:1,outputFaceBlendshapes:true,outputFacialTransformationMatrixes:true});
    toast('models: '+JSON.stringify(modelState)); visionDone=true;
  }catch(e){ console.error('[snowed-in] mediapipe', e); toast('Could not load the models: '+(e&&e.message||e)); visionDone=true; }
}

// video-normalised landmark → screen px (honours cover crop + mirror)
function lmToScreen(lx,ly){
  let vx=map.mirror?1-lx:lx, vy=1-ly;
  const sx=(vx-.5)/map.sx+.5, sy=(vy-.5)/map.sy+.5;
  return [sx*W,(1-sy)*H];
}
const d2=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function fingerOut(lm,tip,pip){ return d2(lm[tip],lm[0])>d2(lm[pip],lm[0])*1.12; }

function runVision(now, dt){
  frameNo++;
  const ts=now;
  if(seg && (S.replaceBg || HEAD_SNOW)){
    segCtx.drawImage(video,0,0,SEG_W,SEG_H);
    const r=seg.segmentForVideo(segCan,ts);
    const ms=r.confidenceMasks; if(ms&&ms.length){ const f=ms[ms.length-1].getAsFloat32Array(); for(let i=0;i<maskData.length;i++) maskData[i]=f[i]*255; maskTex.needsUpdate=true; compPass.m.uniforms.uHasMask.value=1; ms.forEach(m=>m.close()); }
  }
  if(handLm){
    const r=handLm.detectForVideo(video,ts+.1);
    hands.forEach(h=>h.seen=false);
    (r.landmarks||[]).slice(0,2).forEach((lm,k)=>{
      const h=hands[k]; h.seen=true;
      const idx=fingerOut(lm,8,6), mid=fingerOut(lm,12,10), ring=fingerOut(lm,16,14), pink=fingerOut(lm,20,18);
      const palm=[0,5,9,13,17].reduce((a,i)=>[a[0]+lm[i].x/5,a[1]+lm[i].y/5],[0,0]);
      const mode = (idx&&mid&&ring&&pink)?'wipe':(idx&&!mid&&!ring&&!pink)?'draw':'';
      const [x,y] = mode==='draw'? lmToScreen(lm[8].x,lm[8].y) : lmToScreen(palm[0],palm[1]);
      const [wx,wy]=lmToScreen(lm[0].x,lm[0].y), [mx,my]=lmToScreen(lm[9].x,lm[9].y);
      const size=Math.hypot(mx-wx,my-wy);
      if(!h.on||h.mode!==mode){h.px=x;h.py=y;h.x=x;h.y=y;}
      h.px=h.x; h.py=h.y; h.x+=(x-h.x)*.6; h.y+=(y-h.y)*.6;
      h.mode=mode; h.r = mode==='draw'? Math.min(W,H)*.022 : Math.max(size*1.25, Math.min(W,H)*.06);
      const speed=Math.hypot(h.x-h.px,h.y-h.py)/Math.max(dt,1e-3);
      if(mode==='draw') h.hold=.25; else if(mode==='wipe' && speed>H*.25) h.hold=.35;
      h.on=!!mode;
    });
    hands.forEach(h=>{ if(!h.seen) h.on=false; });
  }
  if(face && frameNo%2===0){
    const r=face.detectForVideo(video,ts+.2);
    if(r.faceLandmarks && r.faceLandmarks.length){
      S.lastFace=now;
      const cats=r.faceBlendshapes?.[0]?.categories||[];
      const get=n=>cats.find(c=>c.categoryName===n)?.score||0;
      const smile=(get('mouthSmileLeft')+get('mouthSmileRight'))/2;
      // blowing = lips pushed forward (pucker / funnel), not just an open mouth while talking
      const blow=Math.max(get('mouthPucker'),get('mouthFunnel'));
      S.blowRaw = blow>.5 ? Math.min((blow-.5)/.3,1) : 0;
      const lm=r.faceLandmarks[0]; const [mx,my]=lmToScreen((lm[13].x+lm[14].x)/2,(lm[13].y+lm[14].y)/2);
      S.mouthX=mx; S.mouthY=my;
      S.smile += (smile-S.smile)*.3;
      const m=r.facialTransformationMatrixes?.[0]?.data;
      if(m){ const yaw=Math.atan2(m[8],m[10]); yawHist.push([now,yaw]); }
    }
  }
  // head shake: three or more left/right reversals with real amplitude inside ~1.3s
  while(yawHist.length && now-yawHist[0][0]>1300) yawHist.shift();
  if(yawHist.length>6 && S.shakeT<=0){
    let rev=0, dir=0, ext=yawHist[0][1];
    for(const [,y] of yawHist){ const d=y-ext;
      if(dir>=0 && d< -.12){ if(dir>0) rev++; dir=-1; ext=y; }
      else if(dir<=0 && d>.12){ if(dir<0) rev++; dir=1; ext=y; }
      else if((dir>0&&y>ext)||(dir<0&&y<ext)) ext=y; }
    if(rev>=2) triggerShake();
  }
}
function triggerShake(){
  if(S.frozen) return;
  S.shakeT=1.4; yawHist.length=0; for(let c=0;c<HN;c++) shedHead(c,1); S.gust=(Math.random()<.5?-1:1)*2.2;
  for(const d of drops) if(d.r>2) d.vy=Math.max(d.vy,20+d.r*6);
  toast('shake!');
}
// cling slides down and off the glass while shaking
function slideCling(dt){
  cTmpCtx.clearRect(0,0,cTmp.width,cTmp.height); cTmpCtx.drawImage(cCan,0,0);
  cCtx.clearRect(0,0,cCan.width,cCan.height); cCtx.globalAlpha=Math.pow(.25,dt);
  cCtx.drawImage(cTmp,(Math.random()-.5)*2,dt*260*DS); cCtx.globalAlpha=1;
  // some of it lands in the pile as chunks
  if(Math.random()<dt*25 && chunks.length<260) chunks.push({x:Math.random()*W,y:H*.2+Math.random()*H*.4,vx:(Math.random()-.5)*60,vy:0,r:3+Math.random()*5,rot:0});
}



/* ================= resize ================= */
function resizeMap(){
  map.sx=1; map.sy=1;
  compPass.m.uniforms.uScale.value.set(map.sx,map.sy);
}
function resize(){
  renderer.setSize(W,H,false); camera.aspect=W/H; camera.updateProjectionMatrix();
  const pw=Math.floor(W*DPR), ph=Math.floor(H*DPR);
  rtScene.setSize(pw,ph); rtComp.setSize(pw,ph);
  const bw=Math.max(2,Math.floor(pw/6)), bh=Math.max(2,Math.floor(ph/6)); rtA.setSize(bw,bh); rtB.setSize(bw,bh);
  fog0.setSize(Math.ceil(W/4),Math.ceil(H/4)); fog1.setSize(Math.ceil(W/4),Math.ceil(H/4)); fogPass.m.uniforms.uInit.value=1;
  // keep the clinging snow across resizes
  const old=document.createElement('canvas'); old.width=cCan.width; old.height=cCan.height; if(old.width) old.getContext('2d').drawImage(cCan,0,0);
  const oldG=document.createElement('canvas'); oldG.width=gCan.width; oldG.height=gCan.height; if(oldG.width) oldG.getContext('2d').drawImage(gCan,0,0);
  dCan.width=cCan.width=cTmp.width=gCan.width=Math.ceil(W*DS); dCan.height=cCan.height=cTmp.height=gCan.height=Math.ceil(H*DS);
  if(old.width) cCtx.drawImage(old,0,0,cCan.width,cCan.height);
  if(oldG.width) gCtx.drawImage(oldG,0,0,gCan.width,gCan.height);
  dTex.dispose(); cTex.dispose(); gTex.dispose();
  glassPass.m.uniforms.uDropTexel.value.set(1.5/dCan.width,1.5/dCan.height); glassPass.m.uniforms.uRes.value.set(pw,ph); compPass.m.uniforms.uRes.value.set(pw,ph);
  const bgH=2*40*TAN*1.1; bg.scale.set(bgH*W/H,bgH,1);
  bgMat.uniforms.uAspect.value=W/H; snowMat.uniforms.uAspect.value=W/H; snowMat.uniforms.uH.value=ph; fogPass.m.uniforms.uAspect.value=W/H;
  resizeMap();
}
resize(); reset();

/* ================= loop ================= */
let visionErr='';
let lastTs=-1;
let t=0, snowT=0, wind=0, camX=0, camY=0;
const SIT_RATE = CFG.chin/(CFG.sitMinutesToChin*60);
const AWAY_RATE = 1.08/(CFG.awayMinutesToFull*60);
function step(now){
  const dt = lastTs<0 ? 1/30 : Math.min(Math.max((now-lastTs)/1000,0),1/10); lastTs=now; t+=dt;
  try{ runVision(now, dt); }catch(e){ visionErr=String(e&&e.message||e).slice(0,80); }

  // presence: no camera → assume you are here
  S.present = !S.camOK || !face || (now-S.lastFace<2500);
  const speedK = (S.fast?10:1) * (S.frozen?0:1);
  if(!S.pileOn && pile[NCOL>>1]) pile.fill(0);
  if(S.present) S.sitTime+=dt*speedK; else S.sitTime=Math.max(0,S.sitTime-dt*30);
  // the glass gets colder the longer you sit, and very cold when nobody is there
  const coldTarget = S.present ? Math.min(S.sitTime/(CFG.sitMinutesToChin*60),1)*.55 : .95;
  S.cold += (coldTarget-S.cold)*Math.min(dt*.3*Math.max(speedK,0.0001),1);
  S.warm += (Math.min(S.smile*1.6,1)-S.warm)*Math.min(dt*.6,1);   // slow: a mood, not a button
  const warmK = 1-S.warm*.6;

  // snowfall intensity outside follows the pile rate
  const rate = (S.present?SIT_RATE:AWAY_RATE)*warmK*speedK;
  const dense = S.present ? .12+.13*Math.min(S.sitTime/(CFG.sitMinutesToChin*60),1) : .6;
  snowMat.uniforms.uDense.value += (dense-snowMat.uniforms.uDense.value)*dt*.5;
  snowT += dt*(reduce?.35:1)*(1-S.warm*.35)*(S.frozen?0:1);

  // wind: mouse/hands push, shake gusts, decays
  S.gust*=Math.pow(.3,dt);
  wind += (.18+S.gust)*dt*(S.frozen?0:1);
  const nx = mouse.has?mouse.x/W-.5:0, ny=mouse.has?mouse.y/H-.5:0;
  camX+=(nx*.4-camX)*dt*2; camY+=(-ny*.25-camY)*dt*2;
  camera.position.set(camX,camY,0); camera.lookAt(0,0,FOCUS_Z);

  if(!S.frozen){
    if(S.pileOn) stepPile(dt, rate);
    // snow on head & shoulders: switched off (set HEAD_SNOW = true to bring it back)
    if(HEAD_SNOW) updateHead(dt, HEAD_MAX/(150)*warmK*speedK);
    stepChunks(dt);
    stepDrops(dt, (reduce?.6:1.2)*(S.present?1:2.2)*Math.min(speedK,3));
    if(S.shakeT>0){ S.shakeT-=dt; slideCling(dt); }
  }

  // wipes
  wipes.length=0;
  if(mouse.has && mouse.down && mouse.alt){ applyWipe(mouse.px,mouse.py,mouse.x,mouse.y,Math.min(W,H)*.022,dt,false); }
  else if(mouse.has && mouse.down){   /* mouse wipes only while dragging */ applyWipe(mouse.px,mouse.py,mouse.x,mouse.y,Math.min(W,H)*.085,dt); }
  mouse.px=mouse.x; mouse.py=mouse.y;
  if(!S.frozen) for(const h of hands){
    h.hold-=dt;
    if(h.on && h.hold>0) applyWipe(h.px,h.py,h.x,h.y,h.r,dt,h.mode==='wipe');
  }
  if(visionDone && !handLm && !S.frozen) autoWipe(dt);
  drawDrops(); cTex.needsUpdate=true; pileTex.needsUpdate=true;

  bgMat.uniforms.uTime.value=t; compPass.m.uniforms.uTime.value=t; bgMat.uniforms.uWarm.value=S.warm; compPass.m.uniforms.uWarm.value=S.warm;
  snowMat.uniforms.uTime.value=snowT; snowMat.uniforms.uWind.value=wind;

  // render
  const replaceBg = !S.camOK || S.replaceBg; bg.visible = replaceBg; compPass.m.uniforms.uReplace.value = replaceBg?1:0;
  renderer.setRenderTarget(rtScene); renderer.clear(); renderer.render(scene,camera);
  renderer.setRenderTarget(rtComp); renderer.render(compPass.s,quadCam);
  const bu=blurPass.m.uniforms;
  bu.tSrc.value=rtComp.texture; bu.uDir.value.set(1/rtA.width,0); renderer.setRenderTarget(rtA); renderer.render(blurPass.s,quadCam);
  for(let k=0;k<2;k++){
    bu.tSrc.value=rtA.texture; bu.uDir.value.set(0,(1+k)/rtA.height); renderer.setRenderTarget(rtB); renderer.render(blurPass.s,quadCam);
    bu.tSrc.value=rtB.texture; bu.uDir.value.set((1+k)/rtA.width,0); renderer.setRenderTarget(rtA); renderer.render(blurPass.s,quadCam);
  }
  const fu=fogPass.m.uniforms;
  fu.tPrev.value=fog0.texture; fu.uDt.value=dt*(S.frozen?0:1);
  fu.uRefog.value=(S.present?.05:.14)*warmK; fu.uMax.value=Math.min(.98,.9+S.cold*.08);   // ~10% denser than before
  const faceFresh = now-S.lastFace<400;
  const want = S.frozen ? 0 : Math.max(S.keyBreath?1:0, faceFresh?S.blowRaw:0);
  S.breath += (want-S.breath)*Math.min(dt*(want>S.breath?6:3),1);
  S.breathT = want>.1 ? Math.min(S.breathT+dt,2.5) : Math.max(S.breathT-dt*2,0);
  if(S.keyBreath && mouse.has){ S.mouthX=mouse.x; S.mouthY=mouse.y; }
  fu.uBreath.value=S.breath; fu.uBreathR.value=.05+.07*Math.min(S.breathT/1.5,1);
  fu.uBreathP.value.set(S.mouthX/W,1-S.mouthY/H);
  gTex.needsUpdate=true;
  for(let i=0;i<MAXW;i++){
    const w=wipes[i]; fu.uOn.value[i]=w?1:0;
    if(w){ fu.uA.value[i].set(w.ax/W,1-w.ay/H); fu.uB.value[i].set(w.bx/W,1-w.by/H); fu.uR.value[i]=w.r/H; }
  }
  renderer.setRenderTarget(fog1); renderer.render(fogPass.s,quadCam); fu.uInit.value=0; [fog0,fog1]=[fog1,fog0];
  const gu=glassPass.m.uniforms; gu.tBlur.value=rtA.texture; gu.tFog.value=fog0.texture; gu.uTime.value=t;
  renderer.setRenderTarget(null); renderer.render(glassPass.s,quadCam);

}
startVision();

return {
  get width(){ return W; }, get height(){ return H; },
  // draw one camera frame, advance the simulation, return the canvas holding the result
  process(frame, timestampMs){
    const fw=frame.displayWidth||frame.width, fh=frame.displayHeight||frame.height;
    if(fw && (fw!==W || fh!==H)) this.resize(fw, fh);
    vctx.drawImage(frame, 0, 0, W, H); vidTex.needsUpdate = true;
    step(timestampMs);
    return canvas;
  },
  resize(w, h){ W=w; H=h; video.width=w; video.height=h; resize(); },
  set(o){
    if('frozen' in o) S.frozen=!!o.frozen;
    if('pile' in o) S.pileOn=!!o.pile;
    if(o.reset) reset();
  },
  status(){ return { models: {...modelState}, present: S.present, sitMin: +(S.sitTime/60).toFixed(1), hands: hands.map(h=>h.on?h.mode:'-'), blow:+S.blowRaw.toFixed(2) }; },
};
}
