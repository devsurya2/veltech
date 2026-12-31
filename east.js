import {sign} from './research.js'
import {facade as buildingFinish} from './architecture.js'
import * as T from './three.module.js'

export function eastBlock(road){
 const building=new T.Group()
 building.position.set(4.65,-.59,-12.4)
 road.add(building)
 const stone=0xd7c4a2,steel=0x333540,shadow=0x15181d,brick=0x854e39
 const bay=1.2,length=9*bay,depth=4*bay,height=3.6
 const parts=[],unit=new T.BoxGeometry()
 function box(x,y,z,w,h,d,c){
  parts.push([new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z),new T.Color(c)])
 }
 box(depth/2,height/2,-length/2,depth,height,length,stone)
 box(depth/2,height,-length/2,depth+.14,.09,length+.14,steel)
 let seed=71
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(const street of [true,false]){
  const span=street?length:depth
  const b=(x,y,z,w,h,d,c)=>street?box(-z,y,-x,d,h,w,c):box(x,y,z,w,h,d,c)
  b(span/2,1.8,.012,span-.16,3.42,.03,brick)
  for(let floor=0;floor<5;floor++){
   const base=.72*floor
   b(span/2,base+.061,.047,span,.068,.095,stone)
   for(let i=0;i<Math.round(span/bay);i++){
    const x=i*bay
    for(let j=0;j<6;j++){
     const pane=x+.15+j*.18
     const glass=[0x33566d,0x6388a5,0x779bb4,0x547c98,0x496c83]
     b(pane,base+.4,.048,.171,.434,.035,glass[floor===0?0:1+Math.floor(rand()*4)])
     b(pane-.087,base+.4,.075,.01,.448,.019,shadow)
     b(pane,base+.527,.074,.18,.009,.013,steel)
     b(pane,base+.617,.089,.185,.016,.077,stone)
     b(pane,base+.21,.069,.17,.023,.01,shadow)
     b(pane,base+.66,.041,.013,.082,.019,shadow)
    }
   }
  }
  for(let i=0;i<Math.round(span/bay);i++){
   const x=i*bay+.15
   b(x,2.19,.18,.119,3.07,.4,steel)
   b(x,2.19,.385,.086,3.07,.012,0x545866)
   b(x+.24,.69,.18,.59,.083,.4,shadow)
   b(x+.24,3.72,.18,.59,.084,.4,steel)
  }
  b(.036,1.8,.05,.1,3.6,.1,stone)

 }
 for(let floor=0;floor<5;floor++){
  const y=.4+.72*floor
  box(depth/2,y,-length-.018,depth-.25,.44,.045,0x355572)
  box(depth/2,y-.27,-length-.05,depth,.052,.146,stone)
  for(let j=0;j<24;j++)box(.16+j*.195,y,-length-.06,.016,.452,.064,steel)
 }
 // Recessed entrance, canopy and approach from the avenue
 box(-.53,.68,-4.8,1.2,.09,2.55,steel)
 for(const z of [-3.68,-5.92])box(-1,.34,z,.085,.68,.085,stone)
 box(-1.57,.006,-4.8,3.16,.025,2.55,0xbeb6a6)
 for(let j=0;j<10;j++){
  const z=-3.68-j*.25
  box(-.55,.632,z,1.06,.022,.025,shadow)
 }
 for(const s of [-1,1]){
  box(-.108,.307,-4.8+s*.235,.042,.562,.45,0x284962)
  box(-.14,.32,-4.8+s*.055,.03,.16,.015,stone)
  box(-.49,.032,-4.8+s*.89,.97,.065,.044,steel)
 }
 for(let k=0;k<4;k++)box(-.24-k*.21,.025, -4.8,.022,.022,1.76,steel)
 const mesh=new T.InstancedMesh(unit,buildingFinish({transparent:true}),parts.length)
 parts.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
 building.add(mesh)
 sign(building,'24 Block',1.7,.34,-1.145,.845,-4.8,'#701c29','#fff3d9',-Math.PI/2)
 building.userData.facade=mesh
 return building
}
