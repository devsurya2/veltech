import {facade as buildingFinish} from './architecture.js'
import {greenery} from './greenery.js'
import * as T from './three.module.js'
export function garden(root){
 const group=new T.Group();root.add(group)
 const pieces=[],cube=new T.BoxGeometry()
 function box(x,y,z,w,h,d,c){
  pieces.push([new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z),new T.Color(c)])
 }
 const cream=0xffe2b5,red=0xb64c36,rose=0xcb7856,ink=0x273849,blue=0x228dd1
 const plants=greenery(group)
 plants.lawn(-3.65,-.62,-25.7,4.35,13.4,0x528837)
 plants.lawn(3.4,-.62,-30.55,3.8,8.5,0x619435,2300)
 plants.flush(.041)
 for(const side of [-1,1]){
  for(let i=0;i<116;i++){
   const z=-19.1-i*.25
   if(side<0&&Math.abs(z+40.1)<1.25)continue
   if(side>0&&(z< -23.65&&z> -26.3||z< -40.18&&z> -41.82))continue
   box(side*1.3,-.585,z,.43,.044,.25,0xbca890)
   box(side*1.09,-.547,z,.067,.075,.25,i%2?ink:0xeac15f)
  }
  for(let i=0;i<51;i++)box(1.22+i*.25,-.55,-24.98+side*1.27,.25,.07,.078,i%2?ink:0xeac15f)
 }
 const buildingStart=pieces.length
 // Street-facing open galleries with terracotta piers and cream railings.
 const front=5.55,mid=-30.92
 box(7.8,.96,mid,3.56,3.12,9.2,0x783529)
 for(let level=0;level<4;level++){
  const y=-.57+level*.81
  box(5.83,y,mid,.85,.09,9.28,rose)
  for(let j=0;j<12;j++)box(5.99,y+.36,mid+4.16-j*.76,.065,.65,.5,0x392e2f)
  for(let j=0;j<12;j++){
   const z=mid+4.16-j*.76
   box(5.946,y+.432,z,.025,.37,.394,0x274456)
   box(5.921,y+.428,z,.024,.395,.016,ink)
   box(5.921,y+.533,z,.024,.016,.404,cream)
  }
  box(5.58,y+.748,mid,.38,.034,9.17,0x592e22)
  box(5.4,y+.037,mid,.043,.028,9.2,cream)
  if(level){
   box(front-.11,y+.24,mid,.05,.033,9.18,cream)
   box(front-.11,y+.064,mid,.06,.042,9.18,cream)
   for(let j=0;j<140;j++)box(front-.11,y+.15,mid+4.55-j*.065,.018,.18,.014,cream)
  }
 }
 for(let i=0;i<=6;i++){
  const z=mid+4.56-i*1.52
  box(front-.1,1.06,z,.27,3.33,.15,red)
  box(front-.24,1.67,z,.035,2.08,.115,rose)
  if(i<6){
   box(5.78,2.68,z-.76,.98,.115,1.53,rose)
   box(5.29,2.69,z-.76,.04,.044,1.53,cream)
  }
 }
 for(let i=0;i<4;i++){
  box(7.53,-.51+i*.81,-26.3,4.15,.08,.08,rose)
  for(let j=0;j<5;j++)box(6.27+j*.67,-.2+i*.81,-26.29,.42,.43,.06,ink)
 }
 for(let j=0;j<4;j++){
  for(let i=0;i<5;i++){
   const x=6.27+.67*i,y=-.2+j*.81
   box(x,y,-26.246,.019,.45,.019,cream)
   box(x,y-.24,-26.23,.52,.038,.17,cream)
   box(x,y+.25,-26.17,.57,.033,.28,rose)
  }
 }
 for(let i=0;i<6;i++){
  const z=mid-3.8+i*1.52
  box(7.52,2.64,z,3.96,.112,1.47,0xb89779)
  box(7.52,2.705,z,3.84,.03,1.36,0x938579)
 }
 for(const side of [-1,1]){
  const z=mid+side*4.62
  for(let floor=0;floor<4;floor++){
   const y=-.2+.81*floor
   for(let i=0;i<5;i++){
    const x=6.27+i*.67
    box(x,y,z,.42,.43,.034,0x28475b)
    box(x,y,z+side*.026,.017,.43,.026,cream)
    box(x,y+.25,z+side*.065,.53,.04,.17,rose)
    box(x,y-.23,z+side*.045,.48,.027,.12,cream)
   }
   box(7.79,y-.34,z,3.59,.048,.055,rose)
  }
 }
 const structure=pieces.splice(buildingStart)
 const galleries=new T.InstancedMesh(cube,buildingFinish(),structure.length)
 structure.forEach(([m,c],i)=>{galleries.setMatrixAt(i,m);galleries.setColorAt(i,c)})
 group.add(galleries)
 function label(value,x,y,z,w,h){
  const c=document.createElement('canvas');c.width=512;c.height=256
  const ctx=c.getContext('2d');ctx.fillStyle='#163455';ctx.fillRect(0,0,512,256)
  ctx.fillStyle='white';ctx.font='bold 120px Georgia';ctx.textAlign='center';ctx.fillText(value,256,174,470)
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}))
  m.rotation.y=-Math.PI/2;m.position.set(x,y,z);group.add(m)
 }
 label('9',5.26,2.63,mid,.27,.21)
 box(2.65,-.03,-31.22,.07,1.1,.57,ink)
 label('Vel Tech',2.61,.37,-31.22,.55,.22)
 for(let i=0;i<10;i++)box(2.608,.17-i*.056,-31.22,.009,.009,.4,cream)
 const pool=-29.26
 box(3.3,-.425,pool,1.95,.245,3.56,0x328bab)
 box(3.3,-.288,pool,1.87,.03,3.49,0x63c9df)
 for(const side of [-1,1]){
  box(3.3+side*.95,-.28,pool,.096,.11,3.56,blue)
  box(3.3,-.28,pool+side*1.75,1.98,.11,.093,blue)
 }
 function tier(x,y,z,r1,r2,h,c){
  const m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,32),new T.MeshLambertMaterial({color:c}))
  m.position.set(x,y,z);group.add(m)
 }
 const dots=[],colors=[]
 let seed=42
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function point(x,y,z,c){dots.push(x,y,z);colors.push(...new T.Color(c).toArray())}
 for(const z of [pool+.83,pool-.83]){
  const x=3.3
  tier(x,-.15,z,.114,.24,.29,0xfffafa)
  tier(x,.18,z,.084,.09,.52,0xfffafa)
  for(let i=0;i<3;i++){
   const r=.39-i*.115,y=.064+i*.228
   tier(x,y,z,r,.065,.122,0xf6faff)
   tier(x,y+.066,z,r,r,.022,0x68beef)
   tier(x,y+.139,z,.039,.069,.15,0xfff5e3)
   for(let j=0;j<1400;j++){
    const a=Math.floor(rand()*26)*Math.PI/13,t=rand(),d=r+t*.084
    point(x+d*Math.cos(a),y+.07-t*t*(i?.24:.35),z+d*Math.sin(a),j%2?0xa0eaff:0xffffff)
   }
  }
  tier(x,.72,z,.001,.065,.146,0xfffaf0)
 }
 for(let j=0;j<17000;j++){
  const t=rand()
  point(1.68+rand()*.27,-.59+rand()*.32,-27.32-t*4.13,j%3?0x487922:0x8eae3c)
  point(2+rand()*2.6,-.59+rand()*.26,-27.2+t*.2,0x558331)
 }
 for(const side of [-1,1])for(let i=0;i<12;i++){
  const z=-20-i*1.48
  if(side<0&&z< -19.9)continue
  if(side>0&&(z> -31.9||z< -33.5))continue
  const x=side*(2+rand()*.8)
  plants.trunk(x,-.59,z,.07,2)
  for(let k=0;k<11500;k++){
   const a=rand()*6.28,b=rand()*2-1,r=Math.sqrt(1-b*b)*rand()*1.72
   point(x+r*Math.cos(a),1.45+b*1.32,z+r*Math.sin(a),k%3?0x246538:0x668e39)
  }
 }
 for(let k=0;k<3400;k++)rand() // Keep the original tree positions.
 plants.flush(.021)
 const canopy=[]
 for(let i=0;i<45;i++){
  const z=-19-rand()*20,x=z< -31.8&&i%2?3+rand()*2:-3-rand()*3
  // Keep each 1.9-unit crown clear of the gallery front at x=5.26.
  if(x<0&&z< -19.9)continue
  if(x>0&&(z< -33.5||x+1.9>5.05))continue
  for(let j=0;j<2400;j++){
   const a=rand()*6.28,r=rand()*1.9
   canopy.push(x+r*Math.cos(a),.65+rand()*2.5-r*.34,z+Math.sin(a)*r)
  }
 }
 const leaves=new T.BufferGeometry()
 leaves.setAttribute('position',new T.Float32BufferAttribute(canopy,3))
 group.add(new T.Points(leaves,new T.PointsMaterial({size:.047,color:0x38733d})))
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(dots,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 group.add(new T.Points(g,new T.PointsMaterial({vertexColors:true,size:.022})))
 const mesh=new T.InstancedMesh(cube,new T.MeshLambertMaterial(),pieces.length)
 pieces.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
 group.add(mesh)
 return group
}
