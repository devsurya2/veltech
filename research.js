import * as T from './three.module.js'
import {facade} from './architecture.js'
import {greenery} from './greenery.js'

export function sign(parent,text,width,height,x,y,z,background,letters,yaw=0){
 const c=document.createElement('canvas');c.width=1536;c.height=Math.round(1536*height/width)
 const ctx=c.getContext('2d');ctx.fillStyle=background;ctx.fillRect(0,0,c.width,c.height)
 ctx.font='bold '+Math.floor(c.height*.72)+'px Georgia';ctx.fillStyle=letters;ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillText(text,c.width/2,c.height*.53,c.width*.93)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 const board=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map:tex}))
 board.position.set(x,y,z);board.rotation.y=yaw;parent.add(board)
}
export function stadiumGate(parent){
 const group=new T.Group();parent.add(group)
 group.position.set(-2.12,-.59,-40.1);group.rotation.y=Math.PI/2
 function box(x,y,z,w,h,d,c){
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:c}))
  m.position.set(x,y,z);group.add(m)
 }
 for(const s of [-1,1]){
  box(s*1.34,.81,0,.235,1.64,.29,0xa14b34)
  box(s*1.34,.12,0,.3,.24,.36,0x363d3c)
  box(s*1.34,1.64,0,.32,.095,.37,0xffefd4)
  for(let j=0;j<13;j++)box(s*1.19,.54,-.09*j,.024,1.06,.023,0x192729)
  for(const y of [.08,.87,1.02])box(s*1.19,y,-.54,.042,.035,1.14,0x1e3031)
 }
 box(0,.006,.54,2.42,.025,1.18,0xc5b69e)
 box(0,1.49,0,2.74,.39,.18,0xf7dfb1)
 sign(group,'C K Naidu Stadium',2.58,.33,0,1.49,.096,'#701c29','#fff3d9')
}
export function researchPark(root){
 const g=new T.Group();root.add(g);g.position.set(0,-.59,-68.1)
 const pieces=[],brick=0xb9643b,trim=0xfff7e7,frame=0xe5e3dc,glass=0x30495b
 function box(x,y,z,w,h,d,c,a=0){
  pieces.push([new T.Matrix4().makeRotationY(a).scale(new T.Vector3(w,h,d)).setPosition(x,y,z),new T.Color(c)])
 }
 // Tangent bays follow a shallow circular arc on both sides of the portico.
 for(let i=-6;i<=6;i++){
  const a=i*.147,R=7.32
  const bay=(x,y,z,w,h,d,c)=>box((R+z)*Math.sin(a)+x*Math.cos(a),y,(R+z)*Math.cos(a)-R-x*Math.sin(a),w,h,d,c,a)
  const open=Math.abs(i)<3
  bay(0,open?2.055:1.68,-.64,1.13,open?2.61:3.36,1.27,brick)
  if(open)bay(0,.38,-1.2,1.15,.76,.06,0x201f20)
  for(let j=0;j<4;j++){
   if(j===0&&open)continue
   const y=.4+j*.82
   bay(0,y+.394,.018,1.104,.069,.082,trim)
   const wide=j===2&&open
   const w=wide?1.07:.625,h=wide?.67:.415
   bay(0,y,.026,w+.064,h+.055,.05,frame)
   for(let k=0;k<3;k++)bay((k-1)*w/3,y,.067,w/3-.021,h,.042,glass)
   bay(0,y+.09,.094,w,.021,.018,frame)
   bay(0,y-h*.5-.024,.087,w+.083,.036,.136,trim)
   if(!open&&j<2&&i%2===0){
    bay(.39,y-.17,.128,.208,.156,.186,0xe6dec9)
    for(let k=0;k<5;k++)bay(.39,y-.214+k*.02,.226,.17,.009,.012,0x434947)
   }
  }
  bay(-.536,open?2.06:1.7,.06,.042,open?2.57:3.38,.07,trim)
  bay(0,3.37,0,1.12,.09,.22,trim)
 }
 box(0,2.97,.465,5.22,.76,.99,trim)
 for(let i=-8;i<=8;i++){
  box(i*.294,2.98,.976,.276,.536,.038,0x66839a)
  box(i*.294,2.91,1.002,.292,.022,.021,frame)
 }
 box(0,3.418,.476,5.6,.1,1.43,trim)
 box(0,3.49,.48,5.59,.038,1.44,0x97533d)
 box(0,2.565,.42,5.36,.105,1.29,trim)
 for(const x of [-2.42,0,2.42]){
  const pillar=new T.Mesh(new T.CylinderGeometry(.085,.115,2.59,24),facade({color:trim}))
  pillar.position.set(x,1.29,.82);g.add(pillar)
  box(x,.086,.82,.25,.17,.25,trim)
  box(x,2.5,.82,.25,.09,.25,trim)
 }
 box(0,2.98,1.025,.135,.74,.092,trim)
 box(0,3.651,1.14,.49,.32,.14,trim)
 sign(g,'29',.467,.30,0,3.655,1.216,'#fffaf2','#8b1f29')
 sign(g,'Research Park',2.18,.248,0,2.55,1.12,'#f7eee0','#682724')
 box(0,.764,.02,5.47,.087,.32,brick)
 box(0,.36,-.69,5.4,.72,.2,0x251f20)
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),facade(),pieces.length)
 pieces.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)});g.add(mesh)
 const plants=greenery(g,29),r=plants.rand
 for(let i=0;i<94000;i++)plants.point((r()-.5)*14,.007*r(),r()*8-2.1,0xb7a28b)
 plants.flush(.031)
 for(const side of [-1,1])for(let i=0;i<12;i++)plants.bush(side*(3.1+i*.23),.138,-.26-i*.15,.22,.24,.25,0x487335)
 plants.flush(.024)
 return g
}
