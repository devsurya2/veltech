import * as T from './three.module.js'

// Deterministic point sampling keeps the same leaves in place on reverse scroll.
export function greenery(parent,seed=19){
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const color=new T.Color(),positions=[],colors=[]
 function point(x,y,z,c){
  const light=.52+rand()*.96
  color.setHex(c)
  positions.push(x,y,z)
  colors.push(color.r*light,color.g*light,color.b*light)
 }
 function lawn(x,y,z,w,d,c,density=1300){
  for(let i=0;i<w*d*density;i++){
   const a=x+(rand()-.5)*w,b=z+(rand()-.5)*d
   point(a,y+.025*rand(),b,c)
  }
 }
 function bush(x,y,z,w,h,d,c){
  const n=Math.max(65,Math.round(2450*(w*h+d*h+w*d)))
  for(let i=0;i<n;i++){
   const a=rand()*6.283,v=rand()*2-1,r=Math.sqrt(1-v*v)*Math.cbrt(rand())
   point(x+w*r*Math.cos(a),y+h*v,z+d*r*Math.sin(a),c)
  }
 }
 function trunk(x,y,z,r,h){
  for(let i=0;i<h*r*18000;i++){
   const a=rand()*6.283
   point(x+r*Math.cos(a),y+h*rand(),z+r*Math.sin(a),0x594532)
  }
 }
 function flush(size=.033){
  if(!positions.length)return
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  parent.add(new T.Points(geo,new T.PointsMaterial({size,vertexColors:true})))
  positions.length=colors.length=0
 }
 return {point,lawn,bush,trunk,flush,rand}
}
