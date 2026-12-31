import * as T from './three.module.js'

// The campus geometry is static. Render the architecture alone from the
// sun and two sky directions once, independent of tour visibility and camera.
export function bakeDaylight(renderer,scene){
 const groups=new Map()
 scene.updateMatrixWorld(true)
 scene.traverse(obj=>{
  if(!obj.material?.userData.building)return
  if(!groups.has(obj.parent))groups.set(obj.parent,[])
  groups.get(obj.parent).push(obj)
 })
 const depth=new T.MeshDepthMaterial({side:T.DoubleSide})
 const previous=renderer.getRenderTarget()
 const small=innerWidth<720
 const sunSize=small?1024:1536,skySize=small?256:512
 for(const objects of groups.values()){
  const stage=new T.Scene()
  const bounds=new T.Box3()
  for(const obj of objects){
   const proxy=obj.isInstancedMesh?new T.InstancedMesh(obj.geometry,depth,obj.count):new T.Mesh(obj.geometry,depth)
   if(obj.isInstancedMesh)proxy.instanceMatrix=obj.instanceMatrix
   proxy.matrixAutoUpdate=false
   proxy.matrix.copy(obj.matrixWorld)
   stage.add(proxy)
   bounds.expandByObject(proxy)
  }
  const center=bounds.getCenter(new T.Vector3())
  const span=bounds.getSize(new T.Vector3()).length()*.52
  const maps=[]
  for(const [x,y,z,res] of [[-6,7,4,sunSize],[-2,7,-5,skySize],[4,6,5,skySize]]){
   const cam=new T.OrthographicCamera(-span,span,span,-span,.1,span*4)
   cam.position.copy(center).addScaledVector(new T.Vector3(x,y,z).normalize(),span*2)
   cam.lookAt(center);cam.updateMatrixWorld()
   const target=new T.WebGLRenderTarget(res,res,{depthTexture:new T.DepthTexture(res,res),generateMipmaps:false,format:T.RedFormat})
   renderer.setRenderTarget(target);renderer.render(stage,cam)
   maps.push({target,matrix:new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)})
  }
  for(const obj of objects)obj.material.userData.daylight={maps,span}
 }
 renderer.setRenderTarget(previous)
 depth.dispose()
}

export function surfaceDetail(){
 const w=512,data=new Uint8Array(w*w*4)
 let seed=17
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const layers=[4,8,16,32,64,128,256].map(n=>({n,values:Float32Array.from({length:n*n},rand)}))
 function noise(x,y,{n,values}){
  x=x*n/w;y=y*n/w
  const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b
  const sample=(i,j)=>values[((b+j)%n)*n+(a+i)%n]
  return (1-v)*((1-u)*sample(0,0)+u*sample(1,0))+v*((1-u)*sample(0,1)+u*sample(1,1))
 }
 for(let y=0;y<w;y++)for(let x=0;x<w;x++){
  const i=4*(x+y*w)
  data[i]=255*(.4*noise(x,y,layers[0])+.3*noise(x,y,layers[1])+.2*noise(x,y,layers[3])+.1*noise(x,y,layers[5]))
  data[i+1]=255*(.35*rand()+.3*noise(x,y,layers[6])+.35*noise(x,y,layers[4]))
  data[i+2]=255*(.6*noise(x,y*.125,layers[5])+.4*noise(x,y*.25,layers[3]))
  data[i+3]=255
 }
 const t=new T.DataTexture(data,w,w)
 t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter
 t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true
 return t
}
