import {bakeDaylight} from './daylight.js'
import {portraitGate} from './scatter.js'
import * as T from './three.module.js'
import {entrance} from './entrance.js'
export function build(el){
 const renderer=new T.WebGLRenderer({antialias:false})
 renderer.setClearColor(0xf7f8f4)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(50,1,.06,45)
 scene.fog=new T.Fog(0xb3d8b2,5,22)
 const moveGate=entrance(scene)
 bakeDaylight(renderer,scene)
 const morph=portraitGate(renderer,scene,camera,moveGate)
 let progress=0,angle=0,drag=null
 function draw(){
  morph(progress)
  if(progress<.78)return
  moveGate(Math.max(1,progress),camera,angle)
  renderer.render(scene,camera)
 }
 function resize(){
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);draw()
 }
 resize();addEventListener('resize',resize)
 el.append(renderer.domElement)
 el.onpointerdown=e=>{drag=e.clientX;el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(drag!==null){angle=T.MathUtils.clamp(angle+(e.clientX-drag)*.003,-.37,.37);drag=e.clientX;draw()}}
 el.onlostpointercapture=()=>drag=null
 return p=>{progress=p;angle=0;draw()}
}
