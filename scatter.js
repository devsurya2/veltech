import * as T from './three.module.js'

// Project only the ironwork into a sampling buffer at the closed-gate pose.
export function portraitGate(renderer,scene,camera,moveGate){
 const intro=document.querySelector('#intro'),photo=intro.querySelector('.portrait')
 const overlay=document.getElementById('scatter')
 const fx=new T.WebGLRenderer({canvas:overlay,alpha:true})
 const cloud=new T.Scene(),view=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const image=new Image()
 image.src='executive.png'
 let points,width,height,last=0
 image.onload=()=>{if(last>0&&last<1)window.dispatchEvent(new Event('resize'))}
 function build(w,h){
  width=w;height=h
  fx.setSize(w,h,false)
  const buffer=document.createElement('canvas');buffer.width=w;buffer.height=h
  const ctx=buffer.getContext('2d',{willReadFrequently:true})
  moveGate(1,camera,0)
  const bg=scene.background
  scene.background=new T.Color(0xffffff)
  camera.layers.set(1)
  renderer.render(scene,camera)
  ctx.drawImage(renderer.domElement,0,0,w,h)
  camera.layers.set(0);scene.background=bg
  const stencil=ctx.getImageData(0,0,w,h).data,targets=[]
  for(let k=0;k<w*h;k++)if(stencil[k*4]<210)targets.push(k)
  if(!targets.length)return
  const mobile=w<=h,ph=mobile?h*.59:w*.61*image.height/image.width
  const pw=ph*image.width/image.height,left=mobile?(w-pw)/2:w*.42
  ctx.fillStyle='#faf9f5';ctx.fillRect(0,0,w,h)
  ctx.drawImage(image,left,0,pw,ph)
  const grad=ctx.createLinearGradient(0,0,0,h)
  if(mobile){grad.addColorStop(.21,'transparent');grad.addColorStop(.45,'#faf9f5')}
  else{
   grad.addColorStop(0,'#faf9f5');grad.addColorStop(.07,'transparent');grad.addColorStop(.79,'transparent');grad.addColorStop(1,'#faf9f5')
  }
  ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
  if(!mobile){
   const fade=ctx.createLinearGradient(w*.42,0,w*.65,0)
   fade.addColorStop(0,'#faf9f5');fade.addColorStop(1,'transparent')
   ctx.fillStyle=fade;ctx.fillRect(0,0,w,h)
  }
  const pixels=ctx.getImageData(0,0,w,h).data
  const starts=[],ends=[],colors=[],seeds=[]
  const step=Math.max(1.5,Math.sqrt(w*h/280000))
  let seed=139
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let y=0;y<h;y+=step)for(let x=Math.max(0,left);x<w;x+=step){
   const i=4*(Math.floor(y)*w+Math.floor(x))
   if(pixels[i]>246&&pixels[i+1]>245&&pixels[i+2]>241)continue
   // Preserve vertical ordering with a narrow overlap between rows.
   const row=y/(mobile?h*.45:h)
   const rank=Math.max(0,Math.min(.99999,row*.98+.01+(rand()-.5)*.09))
   const k=targets[Math.floor(rank*targets.length)]
   starts.push(x/w,y/h,0);ends.push((k%w)/w,Math.floor(k/w)/h)
   colors.push(pixels[i]/255,pixels[i+1]/255,pixels[i+2]/255)
   seeds.push(rand(),rand())
  }
  const geo=new T.BufferGeometry()
  for(const [name,a,n] of [['position',starts,3],['destination',ends,2],['rgb',colors,3],['seed',seeds,2]])geo.setAttribute(name,new T.Float32BufferAttribute(a,n))
  const mat=new T.ShaderMaterial({uniforms:{progress:{value:0},size:{value:step}},depthTest:false,
   vertexShader:`
    attribute vec2 destination,seed;
    attribute vec3 rgb;
    uniform float progress,size;
    varying vec3 tint;
    void main(){
     float delay=.13*seed.x+.15*(1.-position.y);
     float t=smoothstep(.035+delay,.55+delay,progress);
     vec2 pos=mix(position.xy,destination,t);
     pos.y+=sin(t*3.14159)*(.17*(seed.y-.5)-.09);
     pos.x+=sin(t*3.14159)*.10*(seed.x-.5);
     tint=mix(rgb,vec3(.045,.055,.066)+seed.y*.095,smoothstep(.32,.98,t));
     gl_Position=vec4(pos.x*2.-1.,1.-2.*pos.y,0.,1.);
     gl_PointSize=mix(size*1.36,1.55,smoothstep(.02,.46,progress));
    }`,
   fragmentShader:`varying vec3 tint;void main(){if(distance(gl_PointCoord,vec2(.5))>.5)discard;gl_FragColor=vec4(tint,1.);}`})
  if(points){cloud.remove(points);points.geometry.dispose();points.material.dispose()}
  points=new T.Points(geo,mat);points.frustumCulled=false;cloud.add(points)
 }
 return p=>{
  last=p
  const active=p>.002&&p<.96&&image.naturalWidth>0
  overlay.hidden=!active
  if(active&&(!points||width!==innerWidth||height!==innerHeight))build(innerWidth,innerHeight)
  photo.style.visibility=active&&points||p>=.96?'hidden':''
  intro.style.backgroundColor='#faf9f5'
  const reveal=Math.max(0,Math.min(1,(p-.79)/.17))
  intro.style.maskImage=reveal?'radial-gradient(circle at 40% 50%,transparent '+reveal*81+'vmax,#000 '+(reveal*81+3)+'vmax)':'none'
  if(!active||!points)return
  points.material.uniforms.progress.value=p
  fx.render(cloud,view)
 }
}
