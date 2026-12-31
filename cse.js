import {facade as buildingFinish} from './architecture.js'
import * as T from './three.module.js'
import {greenery} from './greenery.js'

export function cse(root){
 const g=new T.Group();root.add(g)
 g.position.set(8,-.59,-59)
 g.rotation.y=-Math.PI/2
 const parts=[],cream=0xffefcf,bronze=0x955e3e,slate=0x243942,white=0xfff6e4
 function box(x,y,z,w,h,d,c,rotation=0){
  const m=new T.Matrix4().makeRotationZ(rotation).scale(new T.Vector3(w,h,d)).setPosition(x,y,z)
  parts.push([m,new T.Color(c)])
 }
 // Recessed entrance and wraparound porch
 box(-1.5,1.91,-2.22,7.8,3.82,3.16,cream)
 box(-1.5,2.57,-.3,7.8,2.5,.86,cream)
 box(-1.5,1.33,-.03,7.8,.16,1.72,white)
 for(const x of [-5.18,-2.41,.38,2.24])box(x,.68,.56,.21,1.36,.26,cream)
 for(let i=0;i<16;i++){
  box(-5.1+i*.48,.68,-.585,.455,1.17,.05,i%3?0x34525a:0x49646b)
  box(-5.1+i*.48,1.24,.08,.44,.038,1.24,bronze)
 }
 for(let i=0;i<6;i++)box(-1.45,.025+i*.034,1.87-i*.195,7.64,.05+i*.068,.21,0xc5bcae)
 box(-1.45,.1,.14,7.64,.2,2,0xd0cabe)
 for(const [x,y,w] of [[-3.84,1.97,2.34],[-1.03,2.94,2.39],[1.28,1.98,1.94]]){
  box(x,y,.21,w,.72,.24,bronze)
  for(let i=0;i<8;i++)box(x+(i-3.5)*(w-.16)/8,y,.339,(w-.16)/8-.009,.52,.022,i%3?0x7099ae:0x86abbe)
  for(const side of [-1,1])box(x,y+side*.337,.35,w,.082,.26,0xb4835f)
 }
 for(const x of [-4.94,-4.45,-3.96,-3.47,-2.72,-.1,.51,1.06,1.61])box(x,3.13,.14,.074,.83,.025,0x89aabe)
 box(-1.49,3.82,-1.75,7.93,.087,3.91,white)
 // Tall glazed lobby with forked columns
 box(3.93,1.6,-1,3.21,3.2,2.67,slate)
 for(let j=0;j<6;j++)for(let i=0;i<9;i++)box(2.5+i*.355,.28+j*.52,.361,.343,.505,.049,[0x506a68,0x344947,0x405757][(i+j)%3])
 box(3.87,3.23,-.4,3.65,.13,3.65,slate)
 box(3.87,3.15,1.38,3.65,.064,.1,0xd5ba87)
 for(const x of [2.92,4.79]){
  box(x,.74,1.15,.092,1.48,.101,0xe2bc79)
  for(const s of [-1,1])box(x+s*.388,2.26,1.15,.083,1.86,.095,0xe2bc79,-s*.431)
 }
 for(let i=0;i<16;i++){
  const x=-5.1+i*.48
  box(x-.23,.715,-.54,.024,1.04,.04,slate)
  box(x,1.01,-.54,.472,.025,.048,slate)
  box(x,.254,-.528,.469,.034,.069,bronze)
 }
 for(const x of [-5.18,-2.41,.38,2.24]){
  box(x,.279,.56,.262,.158,.312,0xd4c7a9)
  box(x,1.205,.56,.264,.087,.308,white)
 }
 for(const x of [-4.78,1.83]){
  for(let i=0;i<4;i++)box(x,.403-i*.065,.95+i*.29,.022,.414,.022,slate)
  const rail=new T.Matrix4().makeRotationX(.22).scale(new T.Vector3(.028,.028,1.04)).setPosition(x,.511,1.4)
  parts.push([rail,new T.Color(bronze)])
 }
 for(let i=0;i<=9;i++)box(2.323+i*.355,1.59,.4,.018,3.14,.047,0x927952)
 for(let i=0;i<7;i++)box(3.93,.025+i*.52,.402,3.2,.022,.055,0x675638)
 for(let j=0;j<6;j++)box(-1.49,.047+.068*j,1.97-j*.195,7.64,.015,.031,0xe3d9c7)
 for(let i=0;i<7;i++)box(3.86,3.085,.42+i*.145,3.54,.038,.046,0x775b3f)
 const logo=new T.TextureLoader().load('logo.png',()=>window.dispatchEvent(new Event('resize')))
 logo.colorSpace=T.SRGBColorSpace
 const panel=new T.Mesh(new T.PlaneGeometry(1.43,.55),new T.MeshBasicMaterial({map:logo,transparent:true}))
 panel.position.set(3.84,3.57,1.24);g.add(panel)
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=128
 const ctx=canvas.getContext('2d');ctx.font='bold 80px Georgia';ctx.fillStyle='#723825';ctx.textAlign='center';ctx.fillText('C S E   B L O C K',512,93)
 const sign=new T.Mesh(new T.PlaneGeometry(2.29,.286),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true}))
 sign.position.set(-1,1.67,.155);g.add(sign)
 const plants=greenery(g,133),r=plants.rand
 // In local coordinates the main avenue runs along X at Z=8.
 for(let i=0;i<160000;i++){
  const x=r()*20-9,z=r()*9.1
  if((z>2&&z<5.2&&Math.abs(x)<6)||(z>=5.2&&z<6.91&&Math.abs(x)<1.36)||z>=6.91)
   plants.point(x,.003+r()*.009,z,i%3?0x717b80:0xb6afa3)
 }
 plants.flush(.019)
 for(const s of [-1,1])plants.lawn(s*7.5,-.103,3.5,3,7,0x6f8742,420)
 plants.flush(.075)
 for(const side of [-1,1])plants.lawn(side*4.5,-.032,6.04,6.1,1.65,0x587d32)
 plants.flush(.041)
 for(const [x,z,h] of [[4.32,1.98,2.94],[5.92,2.34,3.56],[-5.64,2.07,3.21]]){
  plants.trunk(x,0,z,.064,h)
  for(let j=0;j<21;j++){
   const a=j*2.4,L=.65+r()*.83
   for(let k=0;k<620;k++){
    const t=r(),d=t*L,w=(r()-.5)*.24*Math.sin(t*3.14)
    plants.point(x+Math.cos(a)*d-w*Math.sin(a),h+t*(1.34-L*.25)-t*t*L*1.4-Math.abs(w),z+Math.sin(a)*d+w*Math.cos(a),k%3?0x295d33:0x82a041)
   }
  }
 }
 for(const side of [-1,1])for(let i=0;i<8;i++){
  const x=side*(6.42+r()),z=r()*(side<0?1.4:6)
  plants.trunk(x,0,z,.08,1.94)
  for(let k=0;k<6;k++)plants.bush(x+r()-.5,1.75+r(),z+r()-.5,.81,.84,.75,k%2?0x376e2c:0x638839)
 }
 for(let i=0;i<18;i++)plants.bush((i<9?-1:1)*(1.6+i%9*.4),.18,6.29,.32,.24,.28,0x48742a)
 plants.flush(.024)
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),buildingFinish(),parts.length)
 parts.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
 g.add(mesh)
 return g
}
