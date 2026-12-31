import {researchPark} from './research.js'
import {westCampus} from './block32.js'
import {boundary} from './boundary.js'
import {ironGate} from './iron.js'
import {cse} from './cse.js'
import {greenery} from './greenery.js'
import {landscape} from './landscape.js'
import {glassCourt,particleRoads} from './glass.js'
import {garden} from './garden.js'
import {eastBlock} from './east.js'
import {addArch} from './arch.js'
import * as T from './three.module.js'

// Local +X runs from a hinge to the latch. Mirror the same ironwork
// across the driveway so both leaves meet exactly in the middle.
export function entrance(scene){
 const root=new T.Group()
 const research=researchPark(root)
 const west=westCampus(root)
 scene.add(root)
 let seed=77
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const vertices=[],colors=[]
 const gold=new T.Color('#922b31'),teal=new T.Color('#164944'),white=new T.Color('#152f40')
 function dot(x,y,z,c,b=1){
  vertices.push(x,y,z)
  const k=b*(.35+random()*.85)
  colors.push(c.r*k,c.g*k,c.b*k)
 }
 function line(fn,n,c=gold,thick=.005,b=1){
  for(let j=0;j<n;j++){
   const [x,y,z=0]=fn(random())
   dot(x+(random()-.5)*thick,y+(random()-.5)*thick,z+random()*thick,c,b)
  }
 }
 function cloud(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  vertices.length=colors.length=0
  const m=new T.Points(g,new T.PointsMaterial({size:.0042,vertexColors:true,transparent:true,depthWrite:false,blending:T.NormalBlending}))
  root.add(m);return m
 }
 const gate=new T.Group();root.add(gate)
 const {left,right}=ironGate(gate)
 gate.traverse(o=>o.layers.enable(1))
 boundary(root)
 const road=new T.Group()
 root.add(road)
 const ink=new T.Color('#39434b'),sand=new T.Color('#bf9362'),leaf=new T.Color('#246648'),lime=new T.Color('#749539')
 const finish=size=>{const m=cloud();m.material.size=size;road.add(m)}
 for(let j=0;j<210000;j++){
  const x=random()*3-1.5,z=2-random()*21
  if(Math.abs(x)<.022&&Math.sin(z*11)>0)continue
  dot(x,-.59,z,Math.abs(x)>1.07?sand:ink,1.4)
 }
 finish(.008)
 for(let j=0;j<67000;j++){const z=2+random()*8;dot((random()-.5)*(3+z),-.59,z,ink,1.4)}
 finish(.016)
 for(const side of [-1,1]){
  for(let j=0;j<27000;j++){
   const z=random()*19
   dot(side*(1.04+random()*.065),-.59+random()*.068,-z,Math.sin(z*15)>0?sand:ink)
   dot(side*(1.52+random()*.24),-.58+random()*.23,-z,lime)
  }
  for(let i=0;i<11;i++){
   const z=-.9-i*1.72,x=side*(1.72+random()*.34),height=1.22+random()*.5
   if(side>0&&z< -10.5&&z> -19.2&&x<5.3)continue
   if(i===3&&side===1)continue
   const palm=i%4===0
   line(t=>[x,height*t*1.45-.58,z],1550,ink,palm?.065:.145)
   const y=height*1.45-.58
   if(palm){
    for(let j=0;j<18;j++){
     const a=j*2.4,r=.62+random()*.63
     line(t=>[x+Math.sin(a)*r*t,y+1.55*t-1.98*t*t,z+Math.cos(a)*r*t],490,leaf,.103)
    }
   }else for(let j=0;j<13;j++){
    const a=j*2.4,r=random()*1.18,dx=Math.cos(a)*r,dz=Math.sin(a)*r
    line(t=>[x+dx*t,y-.74+t*.78,z+dz*t],260,ink,.045)
    for(let k=0;k<610;k++){
     const u=random()*6.28,v=Math.acos(2*random()-1),b=Math.cbrt(random())*.72
     dot(x+dx+b*Math.sin(v)*Math.cos(u),y+b*Math.cos(v),z+dz+b*Math.sin(v)*Math.sin(u),k%4?leaf:lime)
    }
   }
  }
 }
 finish(.022)
 // Globe and circular plinth on the right verge
 for(let j=0;j<12;j++){
  const a=j*Math.PI/12
  line(t=>[1.96+.48*Math.sin(t*6.28)*Math.cos(a),.27+.48*Math.cos(t*6.28),-5.4+.48*Math.sin(t*6.28)*Math.sin(a)],900,ink,.012)
  const y=(j-6)/6,r=.48*Math.sqrt(1-y*y)
  line(t=>[1.96+r*Math.cos(t*6.28),.27+.48*y,-5.4+r*Math.sin(t*6.28)],730,sand,.012)
 }
 for(let j=0;j<9500;j++){
  const t=random(),r=t>.7?.51:.26
  dot(1.96+r*Math.cos(j),-.59+.38*t,-5.4+r*Math.sin(j),teal)
 }
 finish(.009)
 addArch(road)
 const block=eastBlock(road),next=garden(root)
 const verge=greenery(road)
 verge.lawn(3.1,-.62,-17.1,3.18,13.2,0x578532,1800)
 verge.flush(.035)
 // Preserve the existing canopy seed after replacing the stippled masonry.
 for(let j=0;j<33000;j++){
  const x=(random()-.5)*2.67,y=.34+random()*.51
  if(!(y>.63&&Math.abs(x)<.34)&&y>.6-.56*(Math.abs(x)-.67)**2)random()
 }
 for(let j=0;j<30000;j++){
  const x=(random()-.5)*1.12,y=random()*1.12-.58
  if(Math.abs(x)>.32||Math.abs(y+.07)>.25)random()
 }
 // Overlapping crowns and shaded understory outside the walkway
 const greens=['#103e29','#18603b','#308344','#649d38','#98bb49'].map(v=>new T.Color(v))
 for(const side of [-1,1]){
  for(let j=0;j<180;j++){
   const z=-1.5-random()*(side<0?17.5:19.5),x=side*(2.45+random()*2.1),y=random()*3.1-.28
   if(side>0&&z< -10.5&&z> -19.2&&x<5.3)continue
   const shade=Math.floor(random()*3)
   for(let k=0;k<540;k++){
    const a=random()*6.283,v=random()*2-1,r=Math.sqrt(1-v*v)*(.5+.62*random())
    dot(x+r*Math.cos(a),y+v*.85,z+r*Math.sin(a),greens[shade+(v>.42?2:0)],1.4)
   }
  }
 }
 finish(.059)
 for(let i=0;i<82000;i++){
  const x=(random()-.5)*9,z=1-random()*21
  if(Math.abs(x)>1.5)dot(x,-.61,z,greens[i%4])
 }
 finish(.037)
 const lastBlock=cse(root),park=landscape(root),glass=glassCourt(root),lanes=particleRoads(root)
 const sky=new T.Color(0xd3ebf6),paper=new T.Color(0xf7f8f4)
 scene.background=sky.clone()
 const ease=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
 return (p,camera,angle)=>{
  root.visible=p>0
  block.userData.facade.material.opacity=1-ease(p,2.28,2.38)
  block.visible=p<2.38
  const open=ease(p,1,1.25)*Math.PI*.49,travel=ease(p,1.07,1.42)
  left.rotation.y=open;right.rotation.y=-open
  camera.position.x=-.61*ease(p,1.48,1.63)*(1-ease(p,1.69,1.84))
  const look=ease(p,1.634,1.728)*(1-ease(p,1.775,1.89))
  camera.rotation.order="YXZ"
  camera.rotation.x=.18*look+.115*ease(p,1.27,1.47)*(1-ease(p,1.52,1.64))
  camera.rotation.y=-(.81+.36*ease(p,1.71,1.79))*look+angle*(1-ease(p,1.83,2))*(1-ease(p,2,2.01))
  const junction=ease(p,1.96,2.24)*(1-ease(p,2.24,2.43))
  const view=ease(p,2.27,2.49)*(1-ease(p,2.56,2.81))
  camera.rotation.y-=1.29* junction+(.85+.8*ease(p,2.39,2.61))*view
  camera.rotation.x+=.025*view
  camera.position.y=.39*view
  next.visible=p>1.45
  glass.visible=park.visible=p>2.15
  lanes.material.opacity=.91
  const turn=ease(p,2.71,3.28),lift=ease(p,3.04,3.72)
  camera.rotation.y-=turn*(1.21+.8*lift)
  camera.rotation.y+=angle*turn
  camera.rotation.x+=turn*(.042-.73*lift)
  camera.position.y+=turn*.65+lift*6.6
  scene.fog.near=5+lift*15
  scene.fog.far=22+lift*28
  road.children.forEach(m=>{if(m.material)m.material.opacity=1})
  const start=Math.max(3.24,7.15/camera.aspect)
  const extraDistance=Math.max(0,start-5)*(1-travel)
  scene.fog.near+=extraDistance;scene.fog.far+=extraDistance
  camera.position.x+=.62*(1-ease(p,1.01,1.29))
  camera.position.z=T.MathUtils.lerp(start,-1.5,travel)+.5*(1-ease(p,0,1))-15.5*ease(p,1.27,2)-17*ease(p,1.78,3)-12.2*ease(p,2.78,3.72)
  camera.position.x-=lift*2.6
  camera.fov=50+lift*Math.max(10,Math.min(42,(1.24-camera.aspect)*52))
  lastBlock.visible=p>2.55
  if(p>3.72){
   const t=ease(p,3.72,4.57),pan=ease(p,3.72,4.45)
   const mix=T.MathUtils.lerp
   camera.position.x=mix(-2.6,.08,t)
   camera.position.y=mix(7.25,.46,t)
   camera.position.z=mix(-46.2,-57.42,t)
   camera.rotation.y=mix(-2.01,-1.33,pan)+angle
   camera.rotation.x=mix(-.688,.106,t)
   camera.fov=mix(camera.fov,58,t)
   camera.zoom=1-t*Math.max(0,1-camera.aspect/1.37)
  }else camera.zoom=1
  west.visible=p>1.44
  // Turn across the avenue, then rise for a view of the open ground.
  const visit=ease(p,2.54,2.72)*(1-ease(p,3.08,3.28))
  if(visit>0){
   const field=ease(p,2.78,2.96)
   const mix=T.MathUtils.lerp
   const rise=ease(p,2.99,3.08)
   camera.position.z=mix(camera.position.z,mix(-21.6,-40.1,ease(p,2.81,2.96))+rise*1.3,visit)
   camera.position.y=mix(camera.position.y,mix(.52,.26,field)+7.94*rise,visit)
   camera.position.x=mix(camera.position.x,mix(-3.9,1.08,ease(p,2.76,2.85))-.5*rise,visit)
   camera.rotation.y=mix(camera.rotation.y,mix(.50,Math.PI/2,ease(p,2.77,2.96))-.14*rise+angle,visit)
   camera.rotation.x=mix(camera.rotation.x,mix(.104,-.036,field)-.7*rise,visit)
   camera.fov=mix(camera.fov,mix(67,73,field)+rise,visit)
   camera.zoom=1-visit*Math.max(0,1-camera.aspect/1.48)
   scene.fog.near+=visit*field*9;scene.fog.far+=visit*field*9
  }
  research.visible=p>3.55
  if(p>4.57){
   const t=ease(p,4.57,5.22)
   camera.position.x=.08*(1-t)
   camera.position.z=-57.42-2.06*t
   camera.position.y=.46-.16*t
   camera.rotation.y=-1.33*(1-t)+angle
   camera.rotation.x=.106+.018*t
   camera.fov=58-4*t
   camera.zoom=1-Math.max(0,1-camera.aspect/(1.37+.15*t))
  }
  camera.updateProjectionMatrix()
 }
}
