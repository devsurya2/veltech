import {surfaceDetail} from './daylight.js'
import * as T from './three.module.js'

const plaster=surfaceDetail()
const trees=new T.TextureLoader().load('images (2).jpeg',()=>window.dispatchEvent(new Event('resize')))
trees.colorSpace=T.SRGBColorSpace
trees.wrapS=T.MirroredRepeatWrapping
export function facade(options={}){
 const mat=new T.MeshLambertMaterial(options)
 mat.userData.building=true
 mat.onBeforeCompile=shader=>{
  const {maps,span}=mat.userData.daylight
  shader.uniforms.skyline={value:trees}
  shader.uniforms.detailMap={value:plaster}
  shader.uniforms.extent={value:span}
  shader.uniforms.resolutionPair={value:new T.Vector2(maps[0].target.width,maps[1].target.width)}
  maps.forEach(({target,matrix},i)=>{
   shader.uniforms['depthMap'+i]={value:target.depthTexture}
   shader.uniforms['lightSpace'+i]={value:matrix}
  })
  shader.vertexShader='varying vec3 surfacePos; varying vec2 faceUV;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   vec4 localSurface=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    localSurface=instanceMatrix*localSurface;
   #endif
   surfacePos=(modelMatrix*localSurface).xyz;
   faceUV=uv;
   #include <project_vertex>`)
  shader.fragmentShader=`
   varying vec3 surfacePos;
   varying vec2 faceUV;
   uniform sampler2D skyline;
   uniform sampler2D depthMap0,depthMap1,depthMap2,detailMap;
   uniform mat4 lightSpace0,lightSpace1,lightSpace2;
   uniform float extent;
   uniform vec2 resolutionPair;
   float visibility(sampler2D depths,mat4 proj,vec3 point,vec3 n,float res){
    vec3 q=(proj*vec4(point+n*(extent*2.1/res),1.)).xyz*.5+.5;
    float acc=0.;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
     vec2 d=vec2(float(i),float(j))*.85/res;
     acc+=smoothstep(-.00035,.00035,texture2D(depths,q.xy+d).r-q.z+.55/res);
    }
    return acc/9.;
   }
   float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
  `+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 n=inverseTransformDirection(normal,viewMatrix);
   vec3 v=normalize(surfacePos-cameraPosition);
   vec3 base=diffuseColor.rgb;
   vec2 wall=vec2(abs(n.x)>.6?surfacePos.z:surfacePos.x,surfacePos.y);
   if(abs(n.y)>.5)wall=surfacePos.xz;
   vec3 relief=texture2D(detailMap,wall*.71).rgb;
   float noiseA=relief.g;
   float sunlight=visibility(depthMap0,lightSpace0,surfacePos,n,resolutionPair.x);
   float openSky=.5*(visibility(depthMap1,lightSpace1,surfacePos,n,resolutionPair.y)+visibility(depthMap2,lightSpace2,surfacePos,n,resolutionPair.y));
   vec3 sunDir=normalize(vec3(-6.,7.,4.));
   float incidence=max(0.,dot(n,sunDir));
   vec3 ambient=mix(vec3(.18,.205,.245),vec3(.53,.60,.69),openSky);
   vec3 sun=vec3(1.03,.91,.72)*incidence*sunlight;
   outgoingLight=base*(ambient*(.92+.19*n.y)+sun);
   outgoingLight*=.90+.18*relief.r+.09*(relief.b-.5);

   bool pane=base.b>base.r*1.26 && base.g>base.r*1.24 && base.b>.05 && base.r<.45;
   if(pane && abs(n.y)<.45){
    vec3 ray=reflect(v,n);
    float azimuth=atan(ray.z,ray.x)*.83+.49;
    azimuth+=.004*(faceUV.x-.5)*cos(3.14159*faceUV.y);
    float elevation=ray.y+.009*(relief.r-.5)+.013*(base.b-.27);
    vec2 coord=vec2(azimuth,clamp(.687+elevation*.99,.53,.99));
    vec3 reflected=texture2D(skyline,coord).rgb;
    vec3 sky=mix(vec3(.65,.82,.94),vec3(.12,.36,.66),smoothstep(.06,.87,elevation));
    reflected=mix(reflected,sky,smoothstep(.11,.29,elevation));
    reflected=mix(reflected,vec3(.033,.066,.07),1.-smoothstep(-.24,-.095,elevation));
    float grazing=pow(1.-abs(dot(v,n)),3.);
    float frameDist=min(min(faceUV.x,1.-faceUV.x),min(faceUV.y,1.-faceUV.y));
    vec3 tint=vec3(.39,.66,.83)+.21*base;
    vec3 glazing=reflected*tint*(.68+.32*grazing)+base*.24;
    if(surfacePos.z< -35.8 && surfacePos.z> -45. && surfacePos.x>10. && surfacePos.x<11.4){
     glazing+=vec3(.012,.065,.108)*(.6+.4*smoothstep(0.,2.5,surfacePos.y));
    }
    glazing*=.54+.46*smoothstep(.0,.049,frameDist);
    glazing*=.51+.24*openSky+.25*sunlight;
    glazing+=vec3(.052,.064,.069)*pow(max(0.,dot(ray,sunDir)),55.)*sunlight;
    // Slightly darker transoms and glazing seals, with soft sky highlights.
    glazing*=.92+.08*relief.g+.06*relief.r;
    glazing*=.88+.12*smoothstep(.0,.22,1.-faceUV.y);
    glazing+=vec3(.07,.078,.082)*(1.-smoothstep(.0,.009,faceUV.x));
    outgoingLight=mix(outgoingLight*.42,glazing,.87);
   }else if(n.y>.7){
    vec2 seams=abs(fract(wall*vec2(2.,1.))-.5);
    float grout=1.-smoothstep(.0,.012,min(seams.x,seams.y));
    outgoingLight*=.78+.27*relief.g+.15*relief.r-.12*grout;
   }else if(abs(n.y)<.5){
    float brick=step(base.g*2.05,base.r)*step(base.b*1.2,base.g)*step(.11,base.r);
    vec2 cells=(wall+.0014*(relief.rg-.5))/vec2(.115,.043);
    cells.x+=mod(floor(cells.y),2.)*.5;
    vec2 f=fract(cells);
    float joint=max(1.-smoothstep(.01,.065,f.x),1.-smoothstep(.02,.105,f.y));
    float detail=1.-smoothstep(.32,1.,length(fwidth(cells)));
    outgoingLight*=.87+.24*noiseA+brick*detail*(.32*grain(floor(cells))-.17);
    outgoingLight=mix(outgoingLight,vec3(.38,.26,.18)*(ambient+sun),.44*brick*detail*joint);
    // Shade recessed corridors below projecting floor slabs.
    if(surfacePos.x>5.6 && surfacePos.x<6.05 && surfacePos.z< -26.4 && surfacePos.z> -35.45){
     outgoingLight*=.88-.5*smoothstep(.48,.8,mod(surfacePos.y+.57,.81));
    }
    outgoingLight*=.76+.24*smoothstep(-.58,.02,surfacePos.y);
   }
   if(!pane){
    float rim=pow(1.-max(0.,dot(n,-v)),4.);
    float lobe=pow(max(0.,dot(n,normalize(sunDir-v))),24.);
    outgoingLight+=vec3(.042,.039,.035)*sunlight*lobe+.021*openSky*rim;
   }
   #include <opaque_fragment>`)
 }
 return mat
}
