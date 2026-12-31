history.scrollRestoration='manual'
angular.module('tour',[]).controller('Guide',function($scope){
 const s=$scope,L=new Lenis({autoRaf:true,lerp:.09}),panel=document.querySelector('dialog'),intro=document.querySelector('#intro'),world=document.querySelector('#world')
 s.points=['13 52','70 52','110 31','173 72','214 35','264 65','301 59','338 52'];s.gold='#f6d68b';s.dark='#0b2321'
 s.names=['Welcome','Main entrance','Fountain garden','Block 32','C K Naidu Stadium','Circular garden','CSE block','Research Park']
 s.photo=i=>['gate.png','gate.png','images (4).jpeg',null,null,'images (6).jpeg','cse.jpeg','research.jpeg'][i]
 s.close=()=>{panel.close();L.start()}
 panel.onclose=()=>L.start()
 s.show=m=>{s.mode=m;L.stop();panel.showModal()}
 s.go=i=>{s.close();L.scrollTo([0,1,10,13.22,16.65,21.32,26.42,30.32][i]*L.limit/30.32,{duration:i===1&&s.i===0?2.8:i===2&&s.i===1?4:1.45,easing:t=>t*t*(3-2*t),force:true})}
 let render,p=0

 function update(){
 const u=30.32*scrollY/(document.documentElement.scrollHeight-innerHeight)
 p=u<=1?u:u<=10?1+(u-1)/6:u<17?2.5+(u-10)/14:3+(u-17)/6
 world.parentNode.classList.toggle("passing",p>4.63&&p<5.14||p>3.81&&p<4.48||p>1.09&&p<3.58&&!(p>2.41&&p<2.57)&&!(p>2.705&&p<2.8)&&!(p>2.955&&p<3.03))
 const i=p<.91?0:p<2.29?1:p<2.61?2:p<2.85?3:p<3.29?4:p<4.18?5:p<4.91?6:7
 if(i!==s.i){s.i=i;world.classList.toggle('cse',i===6);s.$evalAsync();world.style.backgroundImage=!s.photo(i)?'none':'url("'+s.photo(i)+'")'}
 intro.style.visibility=p>=.96?'hidden':'visible'
 intro.querySelector('article').style.translate=(-145*Math.min(1,p/.31)**2)+'% 0'
 intro.style.pointerEvents=p>.15?'none':'auto'
 render?.(p)
 }
 s.i=0;update();addEventListener('scroll',update);addEventListener('resize',update)
 anime({targets:'article>*',opacity:[0,1],translateY:[18,0],delay:anime.stagger(85),duration:740,easing:'easeOutQuad'})
 import('./world.js').then(m=>{render=m.build(world);update()}).catch(console.warn)
})
