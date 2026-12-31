import * as T from './three.module.js'
import {greenery} from './greenery.js'
export function boundary(root){
 const hedge=greenery(root,823)
 const stone=new T.BoxGeometry()
 function block(x,y,z,w,h,d,c){
  const mesh=new T.Mesh(stone,new T.MeshLambertMaterial({color:c}))
  mesh.position.set(x,y,z);mesh.scale.set(w,h,d);root.add(mesh)
 }
 for(const side of [-1,1]){
  const center=side*5.45
  block(center,-.221,-.13,8,.762,.24,0xb06247)
  block(center,-.513,-.1,8,.188,.34,0x303337)
  block(center,.175,-.13,8,.06,.32,0xf1ddbd)
  for(let i=0;i<5;i++){
   const x=side*(3.83+i*1.35)
   block(x,-.19,-.11,.15,.89,.32,0x853929)
   block(x,.263,-.11,.21,.045,.38,0xe6d4ba)
  }
  for(let j=0;j<140;j++)hedge.bush(side*(1.56+j*.055),-.367,.103,.066,.086,.078,j%3?0x387226:0x7b992f)
  for(let j=0;j<34;j++)hedge.bush(side*(1.96+j*.22),.33+Math.sin(j)*.1,-.7,.48,.52,.47,j%3?0x246634:0x517e32)
 }
 hedge.flush(.019)
 block(2.628,-.052,.025,2.194,.513,.1,0x383c41)
 const c=document.createElement('canvas');c.width=2200;c.height=500
 const ctx=c.getContext('2d'),texture=new T.CanvasTexture(c)
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8
 ctx.fillStyle='#fffdf6';ctx.fillRect(0,0,c.width,c.height)
 ctx.fillStyle='#182839';ctx.font='bold 143px Georgia';ctx.fillText('Vel Tech',502,159)
 ctx.font='86px Georgia';ctx.fillText('Rangarajan Dr.Sagunthala',510,271,1640)
 ctx.font='bold 85px Georgia';ctx.fillText('R&D Institute of Science and Technology',510,388,1640)
 const logo=new Image()
 logo.onload=()=>{ctx.drawImage(logo,0,0,491,455,6,42,467,427);texture.needsUpdate=true;window.dispatchEvent(new Event('resize'))}
 logo.src='logo.png'
 const plaque=new T.Mesh(new T.PlaneGeometry(2.16,.49),new T.MeshBasicMaterial({map:texture}))
 plaque.position.set(2.628,-.052,.079);root.add(plaque)
}
