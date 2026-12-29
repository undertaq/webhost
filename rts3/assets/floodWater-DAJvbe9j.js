import{r as C}from"./reflection-G4tEPVJf.js";import{a as g,g as h,w as A,b as x,c as k,f as X}from"./flood-XrE0GHiw.js";import{i as M,p as _,M as j,b as D,B as w}from"./riders-wcqfcWgO.js";const b=`
  uniform float floodAge, windClock;
  varying vec2 bed;
  varying vec4 current;
  varying float wetDepth;
  varying vec3 wake;
`,F=`
  bed = position.xz;
  float elapsed = floodAge - hydro.y;
  float d = min(hydro.x, elapsed * ${k});
  float lead = smoothstep(-.03,.11,d) * (1. - smoothstep(.16,.57,elapsed));
  float impact = rapids.y * (1. - smoothstep(.21,1.36,elapsed));
  float jet = (rapids.x + .86 * impact) * smoothstep(.0,.43,elapsed);
  current = vec4(hydro.zw, jet, lead);
  wetDepth = d;
  vec2 swell = drift(bed * .39, hydro.zw * .43, windClock * .83).rg;
  float wave = 2.2 * (swell.x - .5) + 1.1 * (swell.y - .5)
             + .34 * sin(14.7 * bed.x + 7. * bed.y - 5.7 * windClock);
  float lift = (.008 + .059 * jet + .021 * lead) * wave + .027 * lead;
  wake = vec3(0.);
  for (int i = 0; i < count; i++) {
    vec2 delta = bed - contacts[i].xy;
    float radius = length(delta);
    float energy = contacts[i].z * (1. - smoothstep(.17,1.11,radius));
    float ring = radius * 19. - windClock * 8.1 + contacts[i].w;
    lift += energy * sin(ring) * .027;
    wake.xy += delta / max(radius,.01) * cos(ring) * energy;
    wake.z += energy * (.45 + .55 * sin(ring));
  }
  transformed.y = max(.008, d + lift * smoothstep(.0,.11,d));
`,y=`
  uniform sampler2D detail;
  // Alternate two displacements to avoid stretching the texture around the
  // bend. The inactive phase resets while the other one has full weight.
  vec4 drift(vec2 uv, vec2 speed, float clock) {
    float f = fract(clock);
    vec4 a = texture(detail,uv - speed * (f - .5));
    vec4 b = texture(detail,uv - speed * (fract(clock + .5) - .5) + .362);
    return mix(a,b,abs(2. * f - 1.));
  }
`,V=`
  vec2 p = bed;
  float t = windClock;
  float jet = current.z;
  float crest = current.w;
  vec2 velocity = current.xy;
  vec4 swirl = drift(p * .092, velocity * .094, t * .64);
  vec2 eddy = .042 * (swirl.rg - .5);
  vec4 ripples = drift(p * vec2(.102,.31) + eddy, velocity * vec2(.12,.359), t * .56);
  vec4 chop = drift(p * vec2(.32,.88) + eddy + .055 * ripples.gb, velocity * vec2(.303,.79), t * .84);
  vec4 grit = drift(p * 1.43 + .09 * chop.rg, velocity * 1.3, t * .91);
  float d = wetDepth + (ripples.g - .5) * .048 + (chop.g - .5) * .023;
  if (d < -.07) discard;
  float deep = smoothstep(.00,.25,d);
  float shore = 1. - smoothstep(.0,.14,d);
  float churning = clamp(jet * jet + .69 * crest,0.,1.);
  float streak = sin(16. * p.y + 9. * p.x + 6.3 * swirl.g - 4.4 * t);
  vec2 slope = ((swirl.gb - .5) * .145 + (ripples.rg - .5) * .245 +
               (chop.gb - .5) * .103 + (grit.rb - .5) * .066) * (.96 + .96 * churning);
  slope += .027 * streak * vec2(.54,1.) + .19 * wake.xy;
  normal = normalize(mat3(viewMatrix) * vec3(slope.x,1.,slope.y));
  vec2 reflUV = gl_FragCoord.xy / max(vec2(1.),mirrorSize);
  reflUV.y = 1. - reflUV.y;
  reflUV += slope * vec2(.059,.12);
  vec3 sky = mix(vec3(.19,.32,.46),texture(riverMirror,clamp(reflUV,.002,.998)).rgb,mirrorStrength);
  float fresnel = pow(1. - clamp(normal.z,0.,1.),3.);
  float silt = smoothstep(.28,.92,.63 * swirl.r + .23 * ripples.g + .43 * shore + .26 * crest);
  vec3 pool = mix(vec3(.003,.056,.064),vec3(.112,.105,.049),silt);
  pool *= .68 + .25 * ripples.g + .19 * swirl.b;
  float froth = .21 * ripples.g + .24 * chop.g + .22 * chop.b + .2 * grit.g + .13 * grit.b;
  float foam = smoothstep(.55,.76,froth + .141 * churning + .034 * shore + .19 * wake.z)
             * clamp(.012 + churning * .83 + .18 * shore + wake.z,0.,1.);
  float bubbles = smoothstep(.53,.76, .33 * chop.b + .29 * grit.b + .38 * grit.a);
  foam = max(foam, bubbles * clamp(1.37 * churning + wake.z,0.,1.));
  float strand = 1. - smoothstep(.004,.032,abs(d - .045 + .037 * (chop.g - .5)));
  foam = max(foam, strand * smoothstep(.4,.87,ripples.r) * (.14 + .47 * crest));
  float sparkle = smoothstep(.67,.88,.47 * chop.g + .25 * ripples.g + .28 * grit.b + .05 * streak);
  float wet = smoothstep(-.01,.061,d);
  diffuseColor.rgb = mix(vec3(.027,.019,.007), mix(pool,vec3(.48,.52,.46),foam),wet);
  totalEmissiveRadiance += wet * (sky * (.076 + .135 * fresnel) * (1. - .69 * foam)
    + vec3(.57,.69,.73) * (.32 * sparkle + .038 * foam) + pool * .12);
  roughnessFactor = .24 + .18 * ripples.g + .38 * foam;
  diffuseColor.a = smoothstep(-.07,-.006,d) * min(1.,.42 + .54 * deep + foam);
`;function z(s,p){const l=s.attributes.position,i=new w(new Float32Array(l.count*4),4),f=new w(new Float32Array(l.count*2),2);for(let o=0;o<l.count;o++){const a=p(l.getX(o),l.getZ(o));i.setXYZW(o,a.depth,a.arrival,a.vx,a.vz),f.setXY(o,a.turbulence,a.collision)}s.setAttribute("hydro",i),s.setAttribute("rapids",f);const r=s.index.array;let n=0;for(let o=0;o<r.length;o+=3){const a=r[o],c=r[o+1],t=r[o+2];Math.max(i.getX(a),i.getX(c),i.getX(t))<=-.08||(r[n++]=a,r[n++]=c,r[n++]=t)}return s.setDrawRange(0,n),{geometry:s,sample:p}}function S({noise:s,wind:p},{geometry:l,sample:i},f,r){const n=C(f,1),o=Array.from({length:16},()=>new _),a={value:0},c=new j({transparent:!0});c.customProgramCacheKey=()=>"xiapi-flood",c.onBeforeCompile=e=>{Object.assign(e.uniforms,n.uniforms,{floodAge:r,windClock:p,detail:{value:s},count:a,contacts:{value:o}}),e.vertexShader=b+y+`attribute vec4 hydro; attribute vec2 rapids; uniform int count; uniform vec4 contacts[16];
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+F),e.fragmentShader=b+y+`uniform sampler2D riverMirror; uniform vec2 mirrorSize; uniform float mirrorStrength;
`+e.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+V).replace("#include <opaque_fragment>",`
        // Compress the directional glint at the low, nearly grazing cutscene camera.
        float flash = .023 + .34 * sparkle + .43 * pow(min(1., length(slope) * 4.1),3.);
        outgoingLight = .87 * totalDiffuse + totalEmissiveRadiance + flash * totalSpecular / (.53 + totalSpecular);
        #include <opaque_fragment>
      `)},c.addEventListener("dispose",n.dispose);const t=new D(l,c);return t.onBeforeRender=n.refresh,t.receiveShadow=!0,t.renderOrder=-1,{mesh:t,advance(e){r.value=e},begin(){a.value=0},wade(e,d,u){const m=A(i(e,d),r.value);return m<.04?0:(a.value<o.length&&o[a.value++].set(e,d,u?1:.48,e+3*d),m+.025)}}}function E(s){return P(s,X,32.5,9,19,36,.35)}function P(s,p,l,i,f,r,n){const o=new M(f,r,Math.floor(f/.15),Math.floor(r/.15)).rotateX(-Math.PI/2).translate(l+f/2,0,i+r/2),a={value:0},c=[];for(let t=Math.floor(i)+.5;t<i+r;t++)for(let e=Math.floor(l)+.5;e<l+f;e++){const{depth:d,arrival:u}=p(e,t);d>.05&&c.push({x:e,y:t,at:u+.05/k})}return c.sort((t,e)=>t.at-e.at),{...S(s,z(o,p),n,a),drawMap(t){t.beginPath();for(const e of c){if(e.at>a.value)break;t.rect(e.x-.5,e.y-.5,1,1)}t.fillStyle="#39839b",t.fill()},waterOffset(t,e,d){let u=d.x,m=d.y;for(const v of c){if(v.at>a.value)break;(v.x-t)**2+(v.y-e)**2<u*u+m*m&&(u=v.x-t,m=v.y-e)}return{x:u,y:m}}}}const R=z(new M(16,7,240,126).rotateX(-Math.PI/2).translate(1,0,-3),x);function L(s){const p={value:0},l=S(s,R,.27,p),i=x(h,g+.23);return l.waterOffset=(f,r,n)=>p.value<i.arrival?n:{x:l.mesh.position.x+h-f,y:l.mesh.position.z+g-r},l}export{E as f,L as g,P as l};
