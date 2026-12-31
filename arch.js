import {facade as buildingFinish} from './architecture.js'
import * as T from './three.module.js'
export function addArch(road){
 const group=new T.Group()
 group.position.z=-9.5
 road.add(group)
 const ivory=0xeef5fe,blue=0xc0d2d4,red=0x984430
 function mesh(geometry,color,x,y,z){
  const m=new T.Mesh(geometry,buildingFinish({color}))
  m.position.set(x,y,z);group.add(m);return m
 }
 function block(x,y,z,w,h,d,c){return mesh(new T.BoxGeometry(w,h,d),c,x,y,z)}
 const sun=new T.DirectionalLight(0xfff6df,1.9)
 sun.position.set(-5,8,5)
 group.add(sun,new T.HemisphereLight(0xf5fbff,0xe0f0ff,3.1))
 const facade=new T.Shape()
 facade.moveTo(-1.34,.34)
 facade.quadraticCurveTo(-.68,.85,0,.34)
 facade.quadraticCurveTo(.68,.85,1.34,.34)
 facade.lineTo(1.34,.96);facade.lineTo(-1.34,.96);facade.closePath()
 mesh(new T.ExtrudeGeometry(facade,{depth:.25,bevelEnabled:false}),ivory,0,0,-.12)
 for(const x of [-1.31,0,1.31]){
  block(x,-.095,0,.127,1,.2,ivory)
  for(let i=0;i<3;i++)block(x,-.568+i*.035,0,.24-i*.04,.04,.29-i*.035,red)
  block(x,.34,0,.175,.052,.25,blue)
 }
 for(const [y,w,h,c] of [[.88,2.85,.045,blue],[.93,2.94,.065,ivory],[1,2.78,.08,ivory],[1.13,1.19,.17,ivory],[1.22,1.34,.052,blue],[1.27,1.4,.06,ivory],[1.35,1.16,.13,ivory],[1.53,.42,.39,ivory],[1.74,.48,.06,blue]])block(0,y,0,w,h,.42,c)
 block(0,1.53,.216,.265,.32,.02,0xaa803e)
 for(const x of [-1.12,-.48,-.3,0,.3,.48,1.12]){
  const y=x===0?1.77:Math.abs(x)>1?1.05:1.42,r=x===0?.2:.076
  block(x,y,0,2*r,.12,2*r,ivory)
  mesh(new T.SphereGeometry(r,24,12),ivory,x,y+.06,0)
  mesh(new T.ConeGeometry(.017,.092),0xb38743,x,y+r+.095,0)
 }
 for(const s of [-1,1]){
  block(1.89*s,-.025,0,1.13,1.13,1.12,red)
  block(1.89*s,-.07,.57,.62,.44,.025,0x263d39)
  for(let i=-2;i<=2;i++)block(1.89*s+i*.126,-.07,.591,.012,.44,.021,0x252d2e)
  block(1.89*s,.035,.592,.64,.018,.023,ivory)
  block(1.89*s,.207,.66,.77,.043,.32,ivory)
  for(let j=0;j<4;j++)block(1.89*s,-.405+j*.236,.567,1.14,.009,.013,0xd99376)
  for(const y of [-.31,.17,.54])block(1.89*s,y,.58,y>.5?1.2:.71,.04,.08,ivory)
 }
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=96
 const ctx=canvas.getContext('2d');ctx.font='bold 72px Georgia';ctx.fillStyle='#8c652d';ctx.textAlign='center';ctx.fillText('VEL TECH',256,75)
 const sign=new T.Mesh(new T.PlaneGeometry(.66,.124),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true}))
 sign.position.set(0,.736,.135);group.add(sign)
}
