import {sign} from './research.js'
import {facade as buildingFinish} from './architecture.js'
import * as T from './three.module.js'
export function glassCourt(root){
 const group=new T.Group(); root.add(group)
 group.position.set(11,-.59,-41)
 group.scale.x=-1
 const boxes=[]
 let seed=342
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 function box(x,y,z,w,h,d,c,angle=0){
  const m=new T.Matrix4().makeRotationX(angle).scale(new T.Vector3(w,h,d)).setPosition(x,y,z)
  boxes.push([m,new T.Color(c)])
 }
 const white=0xf3eee0,frame=0x153c52,gold=0xe9b768
 // Counter the mirrored courtyard so lettering reads from the road.
 const signs=new T.Group();signs.scale.x=-1;group.add(signs)
 box(-2.39,3.96,-4.9,.12,.72,.89,white)
 sign(signs,'6',.86,.69,2.32,3.96,-4.9,'#fffaf2','#8b1f29',-Math.PI/2)
 box(.06,3.51,0,.14,.68,3,white)
 sign(signs,'Vel Tech',2.95,.66,-.15,3.51,0,'#701c29','#fff3d9',-Math.PI/2)

 // Long rear academic wing with recessed ribbon windows
 box(-4.1,1.77,-1.35,3,3.54,18,0xb2614a)
 for(let j=0;j<5;j++){
  const y=.34+j*.68
  box(-2.55,y,-1.35,.12,.38,17.94,0x263e4a)
  box(-2.47,y-.24,-1.35,.22,.064,18,white)
  for(let k=-22;k<=22;k++)box(-2.47,y,k*.39-1.35,.04,.4,.024,0x92abb0)
 }
 for(let i=-7;i<=7;i++)box(-2.36,1.78,i*1.24-1.35,.25,3.64,.16,0xd68c6e)
 for(const end of [-10.38,7.68]){
  for(let i=0;i<5;i++){
   const y=.34+.68*i
   box(-4.1,y,end,2.59,.36,.053,0x274352)
   box(-4.1,y-.23,end,2.88,.069,.19,white)
   for(let j=0;j<8;j++)box(-5.33+j*.35,y,end,.021,.37,.083,frame)
  }
 }
 // Blue curtain wall and raised gold roof edges
 box(-1.3,1.85,0,2.63,2.22,5.74,frame)
 box(-1.34,.38,0,1.72,.76,5.6,0x244453)
 for(let i=0;i<22;i++){
  const z=(i-10.5)*.26
  for(let j=0;j<9;j++){
   const y=.88+j*.244
   const palette=[0x165476,0x236187,0x397b9e,0x5796b6,0x75aec8]
   box(.028,y,z,.042,.233,.251,palette[Math.min(4,Math.floor(j*.42+rnd()*1.7))])
  }
  box(.062,1.85,z-.129,.032,2.23,.012,0x263945)
  box(.054,2.02,z,.026,.155,.257,0xd3eff8)
  for(const s of [-1,1])if(i<10)box(-.12-i*.26,1.91,s*2.89,.244,2.24,.04,i%2?0x205777:0x194867)
 }
 for(const s of [-1,1]){
  box(.083,3.09,s*1.06,.24,.21,2.14,gold)
  box(.083,3.18,s*2.5,.24,.21,.8,gold,-s*.24)
  box(-1.23,3.27,s*2.9,2.81,.21,.16,gold)
  box(.075,1.91,s*2.72,.072,2.52,.042,white,-s*.17)
 }
 for(let j=0;j<=9;j++)box(.06,.758+j*.244,0,.026,.01,5.72,frame)
 for(let i=0;i<16;i++){
  const z=-2.625+i*.35
  box(-.456,.388,z,.055,.726,.337,0x22485a)
  box(-.405,.388,z-.168,.05,.75,.015,white)
 }
 for(let j=0;j<4;j++)box(1.31+j*.135,.113-j*.028,0,.138,.048,2.68,0xb5b5ac)
 for(let j=0;j<12;j++)box(.46,.786,-1.65+j*.3,1.23,.03,.02,white)
 box(-1.31,3.015,0,2.64,.09,5.72,0xb9b6a7)
 for(let j=0;j<8;j++){
  const z=-8.6+j*2.07
  box(-4.1,3.56,z,2.86,.057,1.99,0xbab1a1)
  box(-4.1,3.61,z,2.73,.043,.037,0xe1d8c7)
 }
 box(.46,.91,0,1.36,.2,3.6,white)
 box(.51,.805,0,1.35,.044,3.68,frame)
 for(let i=-3;i<=3;i++)box(.94,.4,i*.54,.086,.8,.086,white)
 box(1.72,.018,0,3.52,.045,2.5,0xc6caba)
 const m=new T.InstancedMesh(new T.BoxGeometry(),buildingFinish(),boxes.length)
 boxes.forEach(([mat,c],i)=>{m.setMatrixAt(i,mat);m.setColorAt(i,c)})
 group.add(m)
 return group
}
export function particleRoads(root){
 const xyz=[],rgb=[]
 let seed=73
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 const tones=[0x354653,0x53636b,0x2a3941,0x728187,0x465057,0xfff4d4].map(c=>new T.Color(c).toArray())
 for(const branch of [false,true]){
  const length=branch?13:29
  for(let i=0;i<length*9600;i++){
   const u=rnd()*length,v=(rnd()-.5)*(branch?2.48:2.15)
   const stripe=Math.abs(v)<.021&&u%.55<.29
   xyz.push(branch?1.07+u:v,-.59+rnd()*.006,branch?-24.98+v:-19-u)
   rgb.push(...tones[stripe?5:i%5])
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 const m=new T.Points(g,new T.PointsMaterial({size:.009,vertexColors:true,transparent:true,opacity:.9}))
 root.add(m)
 return m
}
