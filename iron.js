import * as T from './three.module.js'

export function ironGate(root){
 const width=1.12,arch=x=>.52-.34*Math.cos(Math.PI*x/width)
 const black=0x101216,edge=0x24272c,trim=0x383b40,brass=0xbc9252
 const parts=[],cube=new T.BoxGeometry()
 function box(x,y,z,w,h,d,color=black,angle=0){
  parts.push([new T.Matrix4().makeRotationZ(angle).scale(new T.Vector3(w,h,d)).setPosition(x,y,z),new T.Color(color)])
 }
 function rail(fn,n,w,d){
  let [x,y]=fn(0)
  for(let i=1;i<=n;i++){
   const [u,v]=fn(i/n)
   box((x+u)/2,(y+v)/2,0,Math.hypot(u-x,v-y)+.001,w,d,black,Math.atan2(v-y,u-x))
   x=u;y=v
  }
 }
 function assemble(){
  const mesh=new T.InstancedMesh(cube,new T.MeshStandardMaterial({roughness:.51,metalness:.2}),parts.length)
  parts.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
  parts.length=0;root.add(mesh);return mesh
 }
 for(const offset of [0,-.128])rail(t=>[width*t,arch(width*t)+offset],64,.024,.037)
 for(const y of [-.552,-.345,-.185])box(width/2,y,0,width,.027,.04)
 const step=width/18
 for(let i=0;i<18;i++){
  const x=(i+.5)*step,h=arch(x)
  box(x,(h-.55)/2,0,.009,h+.55,.016)
  box(x,h+.024,0,.025,.025,.019,black,Math.PI/4)
  for(const y of [-.446,h-.064])rail(t=>[x+.024*Math.cos(t*Math.PI*2),y+.048*Math.sin(t*Math.PI*2)],16,.006,.012)
  box(x,-.446,.012,.017,.017,.011,brass,Math.PI/4)
  box(x,-.264,0,.055,.055,.014,edge,Math.PI/4)
 }
 for(let i=0;i<5;i++){
  const x=width*(i+.5)/5
  for(const side of [-1,1])rail(t=>{
   const u=x+side*(.107-.091*t)*Math.cos(t*7.8)
   return [u,arch(u)+.056+(.077-.058*t)*Math.sin(t*7.8)]
  },32,.008,.013)
 }
 for(const x of [.01,width-.014])box(x,(arch(x)-.55)/2,0,.026,arch(x)+.59,.046)
 box(width-.066,-.046,.031,.018,.108,.024,brass)
 const left=assemble(),right=left.clone()
 left.position.x=-width;right.position.x=width;right.scale.x=-1;root.add(right)
 for(const side of [-1,1]){
  const x=side*(width+.167)
  box(x,.025,0,.296,1.25,.33)
  box(x,.023,.17,.226,.95,.012,edge)
  box(x,.023,.18,.19,.91,.01,black)
  for(const [y,w,h,c] of [[-.54,.362,.132,black],[-.46,.338,.033,edge],[.546,.32,.03,trim],[.61,.368,.073,black],[.66,.322,.034,edge],[.698,.254,.045,black]]){
   box(x,y,0,w,h,w,c)
  }
  for(const y of [-.39,.102])box(side*width,y,0,.065,.064,.066,edge)
  box(x,.759,0,.063,.08,.063)
  const lamp=new T.Mesh(new T.SphereGeometry(.083,32,20),new T.MeshStandardMaterial({color:0xfff1cc,emissive:0xffdb91,emissiveIntensity:.32}))
  lamp.position.set(x,.858,0);root.add(lamp)
 }
 assemble()
 return {left,right}
}
