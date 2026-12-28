import{y as p,L as x,V as f,O as y,W as w,z,E as b,U as M,J as F,b as S,i as A,K as D,v as T}from"./riders-CHPAQS7C.js";import{w as C,n as L}from"./batch-tFN6EOzI.js";class R{pixels;horizontal;canvas=document.createElement("canvas");context=this.canvas.getContext("2d");image;texture;revision=-1;changedAt=0;duration=0;fog;constructor(i){this.fog=i;const{cols:e,rows:t}=i;this.canvas.width=e,this.canvas.height=t,this.image=this.context.createImageData(e,t),this.horizontal=new Uint16Array(e*t),this.pixels=new Uint8Array(e*t*4),this.texture=new p(this.pixels,e,t),this.texture.minFilter=this.texture.magFilter=x}blur(i,e){const{cols:t,rows:c}=this.fog,n=this.horizontal;for(let o=0;o<c;o++){const a=o*t,h=a+t-1;for(let r=a;r<=h;r++)n[r]=i[Math.max(a,r-2)]+2*i[Math.max(a,r-1)]+3*i[r]+2*i[Math.min(h,r+1)]+i[Math.min(h,r+2)]}for(let o=0;o<c;o++){const a=Math.max(0,o-2)*t,h=Math.max(0,o-1)*t,r=o*t,d=Math.min(c-1,o+1)*t,v=Math.min(c-1,o+2)*t;for(let s=0;s<t;s++){const u=4*(r+s)+e;this.pixels[u+2]=this.pixels[u],this.pixels[u]=Math.round((n[a+s]+2*n[h+s]+3*n[r+s]+2*n[d+s]+n[v+s])/81)}}}update(){const i=performance.now();if(this.revision===this.fog.revision)return this.duration?Math.min(1,(i-this.changedAt)/this.duration):1;this.duration=this.revision<0?0:Math.min(90,i-this.changedAt),this.changedAt=i,this.revision=this.fog.revision,this.blur(this.fog.explored,0),this.blur(this.fog.current,1),this.texture.needsUpdate=!0;const e=this.image.data;for(let t=0;t<this.pixels.length;t+=4){const c=this.pixels[t],n=this.pixels[t+1];e[t]=10,e[t+1]=24,e[t+2]=44,e[t+3]=255-c+(c-n)*.35}return this.context.putImageData(this.image,0,0),this.duration?0:1}drawMini(i,e,t){i.drawImage(this.canvas,.5,.5,this.fog.cols-1,this.fog.rows-1,0,0,e,t)}}const k=`
varying vec2 coord;
uniform sampler2D frame;
uniform sampler2D depth;
uniform vec2 pixel;
uniform float depthScale;
uniform float radius;
uniform vec3 lens;
uniform float storyLight;
uniform bool detail;
uniform bool hasFog;
uniform sampler2D coverage;
uniform sampler2D clouds;
uniform float seconds;
uniform mat4 worldFromClip;
uniform vec2 extent;
uniform float tileSize;
uniform float surveyMix;

vec2 chartAt(vec2 p){
  vec2 dims=vec2(textureSize(coverage,0));
  vec4 masks=texture(coverage,(p/extent*(dims-1.)+.5)/dims);
  return mix(masks.ba,masks.rg,surveyMix);
}

// Use the actual depth for the sight test (including hills, trees and roofs).
// Project the clouds onto a flat plane so unseen objects leave no silhouette.
vec3 shadeScene();
vec3 mist(vec2 clip){
  vec3 world=(worldFromClip*vec4(clip,texture(depth,coord).r*2.-1.,1.)).xyz;
  vec3 ray=worldFromClip[2].xyz;
  vec2 ground=world.xz-ray.xz*(world.y/ray.y);
  vec2 edge=min(ground,extent-ground)/tileSize;
  float inside=smoothstep(-2.,0.,min(edge.x,edge.y));
  vec2 sight=chartAt(world.xz);
  if(sight.y>.999 && inside==1.)return shadeScene();
  // Foreground branches can project across the edge of a clearing. Soften
  // their overlap without letting a distant hill punch through the clouds.
  vec2 below=chartAt(ground);
  sight=max(sight,mix(sight,below,.88));

  vec2 p=ground/(tileSize*64.);
  vec2 drift=seconds*vec2(.0019,-.0009);
  vec3 billow=texture(clouds,p+drift).rgb;
  vec3 veil=texture(clouds,p*1.61-drift*.64+billow.rg*.037).rgb;
  float light=dot(billow,vec3(.34,.18,.07))+dot(veil,vec3(.23,.13,.05));
  float fringe=sight.x*(1.-sight.x);
  float known=smoothstep(.12,.84,sight.x+(light-.5)*1.36*fringe)*inside;
  vec3 cloud=mix(vec3(.003,.008,.021),vec3(.043,.089,.145),smoothstep(.22,.92,light));
  cloud*=.32+.68*inside;
  cloud+=vec3(.052,.086,.11)*sight.x*(.42+light);
  // Opaque fog needs neither a scene sample nor the sixteen shadow taps.
  if(known<=0.)return cloud;
  vec3 scene=shadeScene();
  float live=smoothstep(.01,.98,sight.y);
  float grey=dot(scene,vec3(.2126,.7152,.0722));
  vec3 memory=mix(scene,grey*vec3(.75,.97,1.34),.46)*.55+vec3(.003,.008,.016);
  return mix(cloud,mix(memory,scene,live),known);
}

// Subject focus in tracking views and close-ups. Reject samples from nearer, sharper silhouettes.
vec3 focusScene(){
  vec3 color=texture(frame,coord).rgb;
  if(lens.z<=0.)return color;
  float z=texture(depth,coord).x;
  float distanceFromFocus=abs(z-lens.x)*lens.y;
  float blur=smoothstep(1.,2.85,distanceFromFocus)*lens.z;
  if(blur<.45)return color;
  float total=1.;
  vec2 ray=vec2(.351,.9364);
  for(int i=0;i<24;++i){
    vec2 uv=coord+pixel*ray*blur*sqrt((float(i)+.5)/24.);
    float sampleZ=texture(depth,uv).x;
    float mask=smoothstep(.66,1.04,abs(sampleZ-lens.x)*lens.y);
    color+=texture(frame,uv).rgb*mask;
    total+=mask;
    ray=mat2(-.737369,.67549,-.67549,-.737369)*ray;
  }
  return color/total;
}

float heightAt(vec2 offset){
  return texture(depth,coord+pixel*offset).x*depthScale;
}
float derivative(float a,float b){return abs(a)<abs(b)?a:-b;}
float contact(){
  float z=heightAt(vec2(0.));
  float sx=derivative(heightAt(vec2(1.,0.))-z,heightAt(vec2(-1.,0.))-z);
  float sy=derivative(heightAt(vec2(0.,1.))-z,heightAt(vec2(0.,-1.))-z);
  vec3 normal=normalize(vec3(sx,sy,1.));
  float spin=fract(52.982*.001+52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.28318;
  vec2 ray=vec2(cos(spin),sin(spin));
  float ao=0.;
  for(int i=0;i<16;++i){
    float t=(float(i)+.7)/16.;
    vec2 d=round(ray*(1.12+t*t*radius));
    vec3 v=vec3(d,z-heightAt(d));
    float w=max(.0,1.-length(v)/(radius*1.46));
    ao+=max(0.,dot(normal,normalize(v))-.115)*w;
    ray=mat2(-.737369,.67549,-.67549,-.737369)*ray;
  }
  return 1.-min(.48,ao*.106);
}
vec3 shadeScene(){
  vec3 c=focusScene();
  if(detail){
    float occlusion=contact();
    // Preserve highlights on bronze and steel; crevices lose indirect sky light first.
    c*=mix(vec3(.91,.947,1.)*occlusion*occlusion,vec3(1.),.37+.44*smoothstep(.35,1.42,dot(c,vec3(.2126,.7152,.0722))));
  }
  if(storyLight>.5){
    // Depth in scene units from the focal plane. Fade only distant hills
    // and riders into the evening dust, never the two hands in the foreground.
    float d=(texture(depth,coord).x-lens.x)*lens.y;
    vec3 air=storyLight>1.5?vec3(.29,.166,.106):vec3(.17,.227,.263);
    c=mix(c,air,.55*smoothstep(2.,15.,d));
  }
  return c;
}
void main(){
  vec2 uv=coord*2.-1.;
  vec3 c=hasFog?mist(uv):shadeScene();
  c*=1.-.079*dot(uv,uv);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function _(l){const i=l.getContext();if(!l.shadowMap.enabled||!l.extensions.has("EXT_color_buffer_float"))return;const e=i.getInternalformatParameter(i.RENDERBUFFER,i.RGBA16F,i.SAMPLES);return e?.length?Math.min(4,e[0]):0}function g(l){const i=new w(1,1,{type:l?b:M,depthTexture:new z(1,1),samples:l}),e={frame:{value:i.texture},depth:{value:i.depthTexture},pixel:{value:new f},depthScale:{value:1},radius:{value:1},lens:{value:new T},storyLight:{value:0},detail:{value:l>0},hasFog:{value:!1},coverage:{value:null},clouds:{value:L},seconds:C,worldFromClip:{value:new F},extent:{value:new f},tileSize:{value:1},surveyMix:{value:1}},t=new S(new A(2,2),new D({uniforms:e,vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:k,depthTest:!1,depthWrite:!1}));return t.frustumCulled=!1,{target:i,uniforms:e,pass:t}}class U{constructor(i,e=1){this.renderer=i,this.unit=e;const t=_(i);t&&(this.post=g(t)),i.info.autoReset=!1}renderer;unit;post;basic;mist;size=new f;camera=new y;drawFogOnMap(i,e,t){this.mist?.drawMini(i,e,t)}draw(i,e,t=0,c=1,n=0,o){const a=this.renderer;a.info.reset(),a.getDrawingBufferSize(this.size);const h=(e.right-e.left)/e.zoom,r=this.size.x/h,d=r*this.unit>=21&&this.size.x*this.size.y<=37e5?this.post:void 0;if(!d&&!o){a.render(i,e);return}const{target:v,uniforms:s,pass:u}=d??(this.basic??=g(0));s.hasFog.value=!!o,o?(this.mist?.fog!==o&&(this.mist?.texture.dispose(),this.mist=new R(o)),s.surveyMix.value=this.mist.update(),s.coverage.value=this.mist.texture,s.extent.value.set(o.width,o.height),s.tileSize.value=this.unit,e.updateMatrixWorld(),s.worldFromClip.value.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse)):s.coverage.value=null,v.setSize(this.size.x,this.size.y),s.storyLight.value=n,s.pixel.value.set(1/this.size.x,1/this.size.y),s.depthScale.value=(e.far-e.near)*r;const m=e.far-e.near;s.lens.value.set((t-e.near)/m,m/c,t?Math.min(5.4,this.size.y*.0058):0),s.radius.value=Math.min(46,r*this.unit*.453),a.setRenderTarget(v),a.render(i,e),a.setRenderTarget(null),a.render(u,this.camera)}}export{U as L};
