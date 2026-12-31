import {stadiumGate} from './research.js'
import * as T from './three.module.js'
import {facade} from './architecture.js'
import {greenery} from './greenery.js'

export function westCampus(root){
 const campus=new T.Group();root.add(campus)
 const pivot=new T.Group(),building=new T.Group()
 campus.add(pivot);pivot.add(building)
 pivot.position.set(-7.05,0,-29.26)
 pivot.rotation.y=-Math.PI/2
 building.position.set(7.05,0,29.26)
 const unit=new T.BoxGeometry(),parts=[]
 const box=(x,y,z,w,h,d,c)=>parts.push([new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z),new T.Color(c)])
 function finish(material){
  const m=new T.InstancedMesh(unit,material,parts.length)
  parts.forEach(([matrix,c],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,c)})
  building.add(m);parts.length=0
 }
 const cream=0xffe4b7,brick=0xa8442e,steel=0x223849,glazing=0x42758c
 // The facade faces back toward the main gate.
 const z=-29.26
 box(-7.05,1.1,z,3.6,3.4,8.9,brick)
 for(let level=0;level<5;level++){
  const y=-.57+level*.67
  box(-5.16,y,z,.31,.074,9.04,cream)
  for(let i=-3;i<=3;i++){
   if(!i)continue
   const bay=z+i*1.26
   box(-5.22,y+.37,bay,.09,.463,1.05,steel)
   for(let j=-2;j<=2;j++)box(-5.16,y+.37,bay+j*.199,.038,.413,.186,glazing)
   box(-5.1,y+.51,bay,.035,.016,1.05,steel)
   box(-5.07,y+.625,bay,.39,.046,1.12,cream)
  }
  for(const sign of [-1,1]){
   box(-7.05,y,z+sign*4.46,3.67,.054,.11,cream)
   for(let j=0;j<4;j++){
    const x=-8.28+j*.81
    box(x,y+.37,z+sign*4.47,.59,.4,.06,glazing)
    box(x,y+.37,z+sign*4.51,.022,.41,.031,cream)
    box(x,y+.6,z+sign*4.56,.72,.05,.27,cream)
   }
  }
 }
 for(let j=0;j<=7;j++)box(-5.05,1.15,z+(j-3.5)*1.26,.36,3.55,.118,brick)
 box(-7.02,2.85,z,3.98,.108,9.2,cream)
 box(-4.98,1.22,z,.68,3.62,1.52,cream)
 for(let i=0;i<8;i++)for(let j=0;j<5;j++)box(-4.62,-.32+i*.354,z+(j-2)*.245,.07,.336,.233,0x254f66)
 box(-4.575,1.36,z,.115,.57,1.42,0x702323)
 const c=document.createElement('canvas');c.width=768;c.height=260
 const ctx=c.getContext('2d');ctx.fillStyle='#fff4d5';ctx.font='bold 128px Georgia';ctx.textAlign='center';ctx.fillText('BLOCK 32',384,176)
 const plaque=new T.Mesh(new T.PlaneGeometry(1.39,.48),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true}))
 plaque.position.set(-4.508,1.36,z);plaque.rotation.y=Math.PI/2;building.add(plaque)
 box(-4.43,.39,z,1.85,.105,2.52,cream)
 for(const s of [-1,1])box(-3.68,-.07,z+1.12*s,.12,.96,.12,cream)
 for(let i=0;i<4;i++)box(-3.45-i*.22,-.573+i*.026,z,.23,.045+i*.052,2.18,0xb8aca0)
 box(-2.44,-.57,z,1.94,.046,1.95,0xd2c4b2)
 finish(facade())
 const border=greenery(building,32)
 for(const s of [-1,1])for(let i=0;i<32;i++)border.bush(-1.83,-.448,z+s*(1.25+i*.109),.16,.17,.135,0x44752d)
 border.flush(.035)
 const plants=greenery(campus,431),rand=plants.rand
 plants.lawn(-30,-.74,-40,19,38,0x95895c,110)
 plants.lawn(-11,-.74,-54,19,13,0x95895c,140)
 plants.lawn(-17,-.74,-27,9,13,0x95895c,160)
 plants.flush(.136)
 plants.lawn(-9.05,-.635,-27.2,14.5,10.4,0x77793e,480)
 plants.flush(.068)
 // A continuous worn surface with broad dusty patches and sparse tufts.
 const tones=[0xb2916c,0xbfa17d,0xcaa883,0x9c925f,0x93874e,0x818049]
 for(let i=0;i<345000;i++){
  const x=-21.4+rand()*19.35,t=-47.9+rand()*15.54
  const patch=Math.sin(.89*x+.26*t)+.75*Math.cos(1.21*t-.4*x)+.44*Math.sin(2.7*x+1.7*t)
  const dry=patch+rand()*1.3<1.45
  plants.point(x,-.59+rand()*.019,t,tones[(dry?0:3)+Math.floor(rand()*3)])
 }
 plants.flush(.054)
 // Leave three edges open. Keep only the tree line beside the road.
 stadiumGate(campus)
 for(const t of [-34.8,-37.55,-42.65,-45.4]){
  const x=-1.91-rand()*.35,h=1.45+rand()*.62
  plants.trunk(x,-.59,t,.062,h)
  for(let j=0;j<6;j++){
   const a=j*2.4
   plants.bush(x+.39*Math.cos(a),h-.33+rand()*.48,t+.39*Math.sin(a),.55,.65,.56,[0x225931,0x477c32,0x71933f][j%3])
  }
 }
 plants.flush(.036)
 return campus
}
