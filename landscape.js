import {greenery} from './greenery.js'
import * as T from './three.module.js'
export function landscape(root){
 const scene=new T.Group();root.add(scene)
 scene.position.set(5.4,-.59,-41)
 const lawn=0x78a53e,ivory=0xeeede1,road=0xc8c9c5
 const batch=new Map(),cube=new T.BoxGeometry(),plants=greenery(scene)
 let seed=61
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 function item(geo,x,y,z,w,h,d,c){
  if(!batch.has(geo))batch.set(geo,[])
  batch.get(geo).push([new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z),new T.Color(c)])
 }
 function box(x,y,z,w,h,d,c){
  if(c===0x396e27){
   for(let i=0;i<2200;i++)plants.point(x+(plants.rand()-.5)*w,y+(plants.rand()-.5)*h,z+(plants.rand()-.5)*d,c)
  }else item(cube,x,y,z,w,h,d,c)
 }
 function ring(x,z,a,b,y,c,start=0,arc=Math.PI*2){
  if(c!==ivory&&c!==road){
   for(let i=0;i<(b*b-a*a)*arc*1550;i++){
    const r=Math.sqrt(a*a+plants.rand()*(b*b-a*a)),t=start+arc*plants.rand()
    plants.point(x+r*Math.cos(t),y+plants.rand()*.012,z-r*Math.sin(t),c)
   }
   return
  }
  const m=new T.Mesh(new T.RingGeometry(a,b,128,1,start,arc),new T.MeshLambertMaterial({color:c,side:T.DoubleSide}))
  m.rotation.x=-Math.PI/2;m.position.set(x,y,z);scene.add(m)
 }
 function plant(x,z,h){
  plants.trunk(x,0,z,.028,h*.84)
  for(let i=0;i<11;i++){
   const a=i*2.4,r=h*(.1+.19*random())
   plants.bush(x+Math.sin(a)*r,h*(.7+random()*.38),z+Math.cos(a)*r,h*.24,h*.32,h*.23,[0x1c6137,0x408039,0x75a746][i%3])
  }
 }
 plants.lawn(2,-.086,-1.5,12,17,0x477e32,540)
 plants.flush(.068)
 plants.lawn(2,-.024,0,11.8,15.7,lawn,1250)
 plants.flush(.046)
 // Entrance spur, circular drive, low stone kerbs and inner hedge
 box(4,.016,0,4.6,.028,1.54,road)
 box(-3.36,.016,0,1.96,.028,1.54,road)
 for(const [a,b,y,c] of [[2.08,3.05,.035,road],[2.05,2.1,.049,ivory],[0,2.05,.051,0x8ab342],[1.35,1.42,.06,ivory],[0,.57,.07,0x507d2e]])ring(0,0,a,b,y,c)
 for(let i=0;i<150;i++){
  const a=i*Math.PI/75
  plants.bush(Math.cos(a)*1.33,.12,Math.sin(a)*1.33,.09,.095,.09,i%3?0x39742a:0x649630)
  if(i%15===0)plant(1.78*Math.cos(a),1.78*Math.sin(a),.36)
 }
 for(let j=0;j<9;j++)plant(.42*Math.sin(j*2.4),.42*Math.cos(j*2.4),.4+random()*.3)
 plant(0,0,1)
 // Geometric lawn and light paving strips on the near side
 box(-1.99,.022,-5.31,3.55,.03,4.35,ivory)
 for(let i=0;i<10;i++)box(-1.99,.045,-7.33+i*.45,3.55,.012,.054,0x898e87)
 plants.lawn(2.24,.024,-5.54,4.64,4.1,0x6f9936,2600)
 for(const s of [-1,1]){
  box(2.24+s*2.28,.085,-5.54,.095,.12,4.1,0x396e27)
  box(2.24,.085,-5.54+s*2,4.62,.12,.09,0x396e27)
 }
 ring(2.24,-5.54,0,.42,.062,0x436e26)
 // Curved beds, white edging and stepping stones
 for(const [x,z,r] of [[2.38,3.99,1.38],[-1.83,5.83,1.47],[5,4.34,.88]]){
  ring(x,z,0,.45,.04,0x456f30)
  ring(x,z,.46,.55,.05,ivory)
  for(let k=0;k<4;k++){
   ring(x,z,r-.21,r,.035,ivory,k*1.571+.12,1.31)
   ring(x,z,r+.02,r+.1,.045,0x356828,k*1.571+.12,1.31)
  }
  plant(x,z,.65)
 }
 for(let j=0;j<26;j++)box(-3.4,.04,1+j*.24,.52,.045,.18,ivory)
 for(let j=0;j<26;j++){
  plant(-3.66,.98+j*.26,.32+random()*.26)
  if(j%3===0)plant(-3.61,-1.37-j*.25,.75+random()*.5)
 }
 // In local coordinates the fountain building starts at x=-.14, z=5.52.
 for(let j=0;j<6;j++)plant(-3.5+random()*1.92,6.6+random()*.9,.78+random()*.58)
 for(let j=0;j<14;j++)plant(1.6+random()*4,-7.86-random(),1.3+random())
 plants.flush(.032)
 const particles=[],colors=[]
 for(let i=0;i<58000;i++){
  const angle=random()*6.283,r=Math.sqrt(random())*3.02
  const inside=r<2.05
  particles.push(r*Math.cos(angle),inside?.062:.042,r*Math.sin(angle))
  colors.push(...new T.Color(inside?(i%2?0x376e2b:0xb4ce48):0x858e87).toArray())
 }
 for(let i=0;i<44000;i++){
  const x=random()*10-3,z=random()*15-7.5
  if(Math.hypot(x,z)<3.1||Math.abs(z)<.8)continue
  particles.push(x,.058,z);colors.push(...new T.Color(i%2?0x458027:0xa3bd53).toArray())
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(particles,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 scene.add(new T.Points(g,new T.PointsMaterial({size:.016,vertexColors:true})))
 for(const [geo,parts] of batch){
  const mesh=new T.InstancedMesh(geo,new T.MeshLambertMaterial(),parts.length)
  parts.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
  scene.add(mesh)
 }
 return scene
}
