import * as T from './vendor/three.module.js';

export { T };
export const half = Math.PI / 2;
export const clamp = (value, low=0, high=1) => Math.min(high, Math.max(low, value));

export function group(parent,x=0,y=0,z=0) {
  const object = new T.Group();
  object.position.set(x,y,z);
  parent.add(object);
  return object;
}
let stockTone,stockHeight;

export function material(color, options={}) {
  const {fibre=.032,...finish}=options;
  const isStock=fibre>0&&!finish.transparent&&!finish.emissive&&!finish.metalness;
  const surface = isStock ? paperSurface(fibre, !finish.map) : {};
  return new T.MeshStandardMaterial({color,roughness:.96,...surface,...finish});
}
export function mesh(parent,geo,mat,x=0,y=0,z=0) {
  const object = new T.Mesh(geo,mat);
  object.position.set(x,y,z);
  object.castShadow = !mat.transparent;
  object.receiveShadow = !mat.transparent;
  parent.add(object);
  return object;
}
export function box(parent,w,h,d,mat,x=0,y=0,z=0) {
  return mesh(parent,new T.BoxGeometry(w,h,d),mat,x,y,z);
}
export function disk(parent,r,h,mat,x=0,y=0,z=0,segments=72) {
  return mesh(parent,new T.CylinderGeometry(r,r,h,segments),mat,x,y,z);
}
export function tube(parent, r, radius, mat,x=0,y=0,z=0) {
  const m=mesh(parent,new T.TorusGeometry(r,radius,8,72),mat,x,y,z);
  m.rotation.x=-half;
  return m;
}
export function polygon(parent,points,depth,mat,x=0,y=0,z=0,bevel=0) {
  const shape = new T.Shape();
  points.forEach(([a,b],i)=>i?shape.lineTo(a,b):shape.moveTo(a,b));
  shape.closePath();
  const profile = {depth,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1};
  const object = mesh(parent,new T.ExtrudeGeometry(shape,profile),mat,x,y,z);
  if(Array.isArray(mat)) {
    object.castShadow=mat.every(layer=>!layer.transparent);
    object.receiveShadow=object.castShadow;
  }
  return object;
}
export function texture(w,h,draw) {
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  draw(c.getContext('2d'),w,h);
  const result=new T.CanvasTexture(c);
  result.colorSpace=T.SRGBColorSpace;
  result.anisotropy=8;
  return result;
}

function paperSurface(height, tint) {
  if(!stockHeight){
    stockTone=texture(512,512,(ctx,w,h)=>{
      ctx.fillStyle='#f5f0e7';ctx.fillRect(0,0,w,h);
      paperFibre(ctx,w,h,604,1);
    });
    stockHeight=texture(512,512,(ctx,w,h)=>{
      ctx.fillStyle='#868686';ctx.fillRect(0,0,w,h);
      paperFibre(ctx,w,h,604,1.8);
    });
    stockHeight.colorSpace=T.NoColorSpace;
    for(const map of [stockTone,stockHeight]){
      map.wrapS=T.RepeatWrapping;
      map.wrapT=T.RepeatWrapping;
    }
  }
  return {bumpMap:stockHeight,bumpScale:height,...(tint?{map:stockTone}:{})};
}

export function paperFibre(ctx,w,h,seed=31,strength=1){
  const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  ctx.save();
  // Broad density variation underneath fine, curled fibres.
  for(let i=0;i<155;i++){
    const x=rand()*w,y=rand()*h,r=(.012+rand()*.104)*Math.min(w,h);
    const gradient=ctx.createRadialGradient(x,y,0,x,y,r);
    gradient.addColorStop(0,i%3===0?'rgba(42,26,52,'+(.068*strength)+')':'rgba(255,249,230,'+(.088*strength)+')');
    gradient.addColorStop(1,'rgba(142,126,129,0)');
    ctx.fillStyle=gradient;
    ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  for(let i=0;i<5400;i++){
    const x=rand()*w,y=rand()*h,length=.8+rand()**2*11.9;
    const angle=(rand()-.5)*2.0+(i%9===0?Math.PI*.5:0);
    ctx.strokeStyle=i%3===0?'rgba(49,34,56,'+(.27*strength)+')':'rgba(255,248,229,'+(.44*strength)+')';
    ctx.lineWidth=.23+rand()*.7;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x+Math.cos(angle)*length*.55,y+Math.sin(angle)*length*.55+(rand()-.5)*2.0,x+Math.cos(angle)*length,y+Math.sin(angle)*length);
    ctx.stroke();
  }
  ctx.restore();
}

export function printedPaper(parent,w,h,map,gutterEdge) {
  const sections=24;
  const geo=new T.PlaneGeometry(w,h,sections,sections);
  const pos=geo.attributes.position;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i)/(w*.5),y=pos.getY(i)/(h*.5);
    const lip=.034*Math.abs(y)**10*(.49+.51*Math.sin(x*9.3+y*2.21));
    const gutter=.031*Math.exp(-(((x-gutterEdge)*9)**2));
    const emboss=.009*Math.sin(y*10.1+x*2)*Math.sin(x*8.2);
    pos.setZ(i,.018+lip+gutter+emboss);
  }
  geo.computeVertexNormals();
  const m=mesh(parent,geo,material(0xffffff,{map,fibre:.054}),0,.005,0);
  m.rotation.x=-half;
  m.castShadow=false;
  return m;
}
export function print(parent,w,h,map,x=0,y=0,z=0,flat=false,unlit=false) {
  const config={map,side:T.DoubleSide,transparent:true,alphaTest:.13};
  const m=mesh(parent,new T.PlaneGeometry(w,h),unlit?new T.MeshBasicMaterial(config):material(0xffffff,config),x,y,z);
  m.receiveShadow=!unlit;
  if(flat)m.rotation.x=-half;
  return m;
}
export function grain(ctx,w,h,seed=31,count=18000,alpha=.18) {
  const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  for(let i=0;i<count;i++){
    const x=rand()*w,y=rand()*h,r=rand(),s=rand()*1.45+.25;
    ctx.fillStyle=r<.5?'rgba(240,220,195,'+alpha*r+')':'rgba(23,11,30,'+alpha*(r-.42)+')';
    ctx.fillRect(x,y,s,s);
  }
}
export function word(ctx,text,x,y,size=24,color='#211f25',face='Arial',weight=700){
  ctx.fillStyle=color;ctx.font=weight+' '+size+'px '+face;
  ctx.fillText(text,x,y);
}
export function ease(a,b,t){const x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
export function hinge(parent,x,z,start=0,end=.72,rest=half){
  const pivot=group(parent,x,.035,z);
  return {pivot, pose(t){pivot.rotation.x=rest*(1-ease(start,end,t))}};
}
export function join(...actions){return t=>actions.forEach(a=>a(t))}
export function paperBeam(parent,top,bottom,width,color,alpha,waist=null){
  const geo=new T.BufferGeometry();
  const edge=(p,spread)=>[p.x-width*spread,p.y,p.z,p.x+width*spread,p.y,p.z];
  const points=[...edge(top,waist?.76:.14),...edge(bottom,1)];
  if(waist)points.push(...edge(waist,.225));
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(waist?[0,1,1,1,0,0,1,0,0,.46,1,.46]:[0,1,1,1,0,0,1,0],2));
  geo.setIndex(waist?[0,4,1,1,4,5,4,2,5,5,2,3]:[0,2,1,1,2,3]);
  const mat=new T.ShaderMaterial({
    uniforms:{tint:{value:new T.Color(color)},power:{value:alpha}},
    transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:'uniform vec3 tint; uniform float power; varying vec2 vUv; void main(){float edge=sin(3.14159*vUv.x);gl_FragColor=vec4(tint,power*edge*(0.24+.76*vUv.y));}'
  });
  const beam=mesh(parent,geo,mat);
  beam.renderOrder=4;
  return mat.uniforms.power;
}
export function star(parent,r,mat,x,y,z){
  const pts=Array.from({length:10},(_,i)=>{const a=half+i*Math.PI/5,s=i%2?r*.39:r;return [Math.cos(a)*s,Math.sin(a)*s]});
  return polygon(parent,pts,.025,mat,x,y,z);
}
export function dispose(parent,retained){
  const freed=new Set();
  parent.traverse(o=>{
    const mats=Array.isArray(o.material)?o.material:[o.material];
    for(const asset of [o.geometry,...mats.flatMap(m=>[m?.map,m])]){
      if(asset && asset!==stockTone && !retained.has(asset) && !freed.has(asset)){asset.dispose();freed.add(asset)}
    }
  });
  parent.removeFromParent();
}

