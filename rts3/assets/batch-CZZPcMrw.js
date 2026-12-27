import{S as se,b as W,c as da,e as me,h as We,g as Ce,f as Cn,i as yn,j as ms,k as Qr,l as _s,m as Jr,t as ua,n as eo,p as gs}from"./architecture-DNiMEcaa.js";import{U as tn,N as vs,Q as on,S as to,n as et,X as Ss,Y as ot,Z as Ke,p as Ft,_ as Na,J as $t,$ as Ms,a0 as no,a1 as Ia,W as Yt,a2 as ft,a3 as mn,E as Wt,m as Ot,a4 as Bt,a5 as Pn,v as Ne,a6 as xs,a7 as Fa,a8 as Es,a9 as bs,aa as qn,ab as Ts,ac as Rs,ad as As,ae as ws,af as Cs,ag as Ps,ah as Ls,ai as ys,aj as Ds,ak as Us,al as Ns,am as Is,an as Fs,ao as Os,ap as Bs,aq as Gs,ar as ea,as as io,at as Bi,L as Lt,au as hi,av as Hs,aw as Rn,ax as ks,ay as Vs,az as ao,aA as zs,aB as ro,aC as Ws,aD as oo,aE as Xs,aF as qs,aG as Ks,K as Gn,V as yt,w as li,B as so,b as Sn,P as Ei,aH as Ys,aI as On,aJ as ei,aK as Hn,z as ni,aL as nn,aM as ii,aN as lo,aO as Ln,aP as sn,aQ as $s,O as ta,aR as An,aS as kn,aT as Je,aU as Zs,u as Gi,aV as js,aW as Hi,aX as _n,aY as Qs,y as pa,aZ as Js,a_ as Fn,a$ as Ve,x as el,b0 as co,b1 as fo,b2 as uo,b3 as wi,b4 as po,b5 as ho,b6 as tl,b7 as nl,b8 as il,b9 as al,ba as rl,bb as ol,bc as sl,bd as ll,be as Oa,bf as cl,bg as bi,bh as fl,bi as Ba,bj as Ga,bk as ai,bl as dl,bm as Ha,bn as ul,bo as Kt,bp as na,i as Jt,bq as mo,br as _o,bs as ia,bt as go,bu as pl,bv as hl,bw as ml,bx as _l,by as vo,bz as gl,bA as vl,bB as Sl,bC as ki,bD as Vi,bE as zi,bF as Wi,bG as ka,bH as Va,bI as za,bJ as Wa,bK as Xa,bL as qa,bM as Ka,bN as Ya,bO as $a,bP as aa,bQ as Za,bR as ja,bS as Qa,bT as Ja,bU as er,bV as tr,bW as nr,bX as ir,bY as ar,bZ as rr,b_ as or,b$ as sr,c0 as lr,c1 as cr,c2 as fr,c3 as dr,c4 as ur,c5 as pr,c6 as hr,c7 as mr,c8 as ra,c9 as _r,ca as So,cb as gr,cc as Mo,cd as Ml,ce as xl,cf as vr,cg as It,ch as El,ci as xo,cj as Eo,ck as bo,A as ha,cl as To,cm as Ro,cn as Ao,co as Ti,cp as Xi,cq as ma,cr as Ci,cs as ri,ct as bl,cu as Tl,cv as Rl,cw as Al,cx as wl,cy as Cl,cz as Pl,cA as Ll,cB as yl,cC as Dl,k as Mn,cD as Bn,d as wo,h as Pi,cE as Ul,cF as mi,H as Nl,D as Il,M as ci,cG as Co,G as Fl,cH as Ol,cI as Ri,C as gn,cJ as oa,cK as Bl,cL as Gl,cM as Hl,I as kl,cN as Vl,cO as zl,R as Wl}from"./riders-l13C1UO9.js";function Po(){let e=null,n=!1,t=null,i=null;function a(r,s){i=e.requestAnimationFrame(a),t(r,s)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Xl(e){const n=new WeakMap;function t(c,S){const h=c.array,v=c.usage,p=h.byteLength,m=e.createBuffer();e.bindBuffer(S,m),e.bufferData(S,h,v),c.onUploadCallback();let g;if(h instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=e.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?g=e.HALF_FLOAT:g=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=e.SHORT;else if(h instanceof Uint32Array)g=e.UNSIGNED_INT;else if(h instanceof Int32Array)g=e.INT;else if(h instanceof Int8Array)g=e.BYTE;else if(h instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function i(c,S,h){const v=S.array,p=S.updateRanges;if(e.bindBuffer(h,c),p.length===0)e.bufferSubData(h,0,v);else{p.sort((g,E)=>g.start-E.start);let m=0;for(let g=1;g<p.length;g++){const E=p[m],C=p[g];C.start<=E.start+E.count+1?E.count=Math.max(E.count,C.start+C.count-E.start):(++m,p[m]=C)}p.length=m+1;for(let g=0,E=p.length;g<E;g++){const C=p[g];e.bufferSubData(h,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}S.clearUpdateRanges()}S.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const S=n.get(c);S&&(e.deleteBuffer(S.buffer),n.delete(c))}function s(c,S){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const v=n.get(c);(!v||v.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=n.get(c);if(h===void 0)n.set(c,t(c,S));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,S),h.version=c.version}}return{get:a,remove:r,update:s}}var ql=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kl=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$l=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ql=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Jl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ec=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ic=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ac=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rc=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,oc=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sc=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,lc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,mc=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_c=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,gc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ec=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Tc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rc=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ac=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dc=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Uc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ic=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fc=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Oc=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Bc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gc=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kc=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vc=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zc=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wc=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qc=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kc=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Yc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$c=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,t0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,f0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,P0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,L0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,U0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,H0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,W0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Q0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,J0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ef=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,af=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,of=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ff=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,df=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,pf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_f=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,xf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ef=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Oe={alphahash_fragment:ql,alphahash_pars_fragment:Kl,alphamap_fragment:Yl,alphamap_pars_fragment:$l,alphatest_fragment:Zl,alphatest_pars_fragment:jl,aomap_fragment:Ql,aomap_pars_fragment:Jl,batching_pars_vertex:ec,batching_vertex:tc,begin_vertex:nc,beginnormal_vertex:ic,bsdfs:ac,iridescence_fragment:rc,bumpmap_pars_fragment:oc,clipping_planes_fragment:sc,clipping_planes_pars_fragment:lc,clipping_planes_pars_vertex:cc,clipping_planes_vertex:fc,color_fragment:dc,color_pars_fragment:uc,color_pars_vertex:pc,color_vertex:hc,common:mc,defaultnormal_vertex:_c,displacementmap_pars_vertex:gc,displacementmap_vertex:vc,emissivemap_fragment:Sc,emissivemap_pars_fragment:Mc,colorspace_fragment:xc,colorspace_pars_fragment:Ec,envmap_fragment:bc,envmap_common_pars_fragment:Tc,envmap_pars_fragment:Rc,envmap_pars_vertex:Ac,envmap_physical_pars_fragment:Oc,envmap_vertex:wc,fog_vertex:Cc,fog_pars_vertex:Pc,fog_fragment:Lc,fog_pars_fragment:yc,gradientmap_pars_fragment:Dc,lightmap_pars_fragment:Uc,lights_lambert_fragment:Nc,lights_lambert_pars_fragment:Ic,lights_pars_begin:Fc,lights_toon_fragment:Bc,lights_toon_pars_fragment:Gc,lights_phong_fragment:Hc,lights_phong_pars_fragment:kc,lights_physical_fragment:Vc,lights_physical_pars_fragment:zc,lights_fragment_begin:Wc,lights_fragment_maps:Xc,lights_fragment_end:qc,lightprobes_pars_fragment:Kc,logdepthbuf_fragment:Yc,logdepthbuf_pars_fragment:$c,logdepthbuf_pars_vertex:Zc,logdepthbuf_vertex:jc,map_fragment:Qc,map_pars_fragment:Jc,map_particle_fragment:e0,map_particle_pars_fragment:t0,metalnessmap_fragment:n0,metalnessmap_pars_fragment:i0,morphinstance_vertex:a0,morphcolor_vertex:r0,morphnormal_vertex:o0,morphtarget_pars_vertex:s0,morphtarget_vertex:l0,normal_fragment_begin:c0,normal_fragment_maps:f0,normal_pars_fragment:d0,normal_pars_vertex:u0,normal_vertex:p0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:v0,opaque_fragment:S0,packing:M0,premultiplied_alpha_fragment:x0,project_vertex:E0,dithering_fragment:b0,dithering_pars_fragment:T0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:C0,shadowmap_vertex:P0,shadowmask_pars_fragment:L0,skinbase_vertex:y0,skinning_pars_vertex:D0,skinning_vertex:U0,skinnormal_vertex:N0,specularmap_fragment:I0,specularmap_pars_fragment:F0,tonemapping_fragment:O0,tonemapping_pars_fragment:B0,transmission_fragment:G0,transmission_pars_fragment:H0,uv_pars_fragment:k0,uv_pars_vertex:V0,uv_vertex:z0,worldpos_vertex:W0,background_vert:X0,background_frag:q0,backgroundCube_vert:K0,backgroundCube_frag:Y0,cube_vert:$0,cube_frag:Z0,depth_vert:j0,depth_frag:Q0,distance_vert:J0,distance_frag:ef,equirect_vert:tf,equirect_frag:nf,linedashed_vert:af,linedashed_frag:rf,meshbasic_vert:of,meshbasic_frag:sf,meshlambert_vert:lf,meshlambert_frag:cf,meshmatcap_vert:ff,meshmatcap_frag:df,meshnormal_vert:uf,meshnormal_frag:pf,meshphong_vert:hf,meshphong_frag:mf,meshphysical_vert:_f,meshphysical_frag:gf,meshtoon_vert:vf,meshtoon_frag:Sf,points_vert:Mf,points_frag:xf,shadow_vert:Ef,shadow_frag:bf,sprite_vert:Tf,sprite_frag:Rf},he={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},en={basic:{uniforms:It([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:It([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:It([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:It([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:It([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new et(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:It([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:It([he.points,he.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:It([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:It([he.common,he.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:It([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:It([he.sprite,he.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:It([he.common,he.displacementmap,{referencePosition:{value:new Ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:It([he.lights,he.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};en.physical={uniforms:It([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const _i={r:0,b:0,g:0},Af=new $t,Lo=new Ve;Lo.set(-1,0,0,0,1,0,0,0,1);function wf(e,n,t,i,a,r){const s=new et(0);let c=a===!0?0:1,S,h,v=null,p=0,m=null;function g(f){let T=f.isScene===!0?f.background:null;if(T&&T.isTexture){const x=f.backgroundBlurriness>0;T=n.get(T,x)}return T}function E(f){let T=!1;const x=g(f);x===null?l(s,c):x&&x.isColor&&(l(x,1),T=!0);const R=e.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function C(f,T){const x=g(T);x&&x.isCubeTexture?(h===void 0&&(h=new Sn(new Kt(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:na(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Af.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Lo),h.material.toneMapped=ft.getTransfer(x.colorSpace)!==Je,(v!==x||p!==x.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,v=x,p=x.version,m=e.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(S===void 0&&(S=new Sn(new Jt(2,2),new Gn({name:"BackgroundMaterial",uniforms:na(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),S.geometry.deleteAttribute("normal"),Object.defineProperty(S.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(S)),S.material.uniforms.t2D.value=x,S.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,S.material.toneMapped=ft.getTransfer(x.colorSpace)!==Je,x.matrixAutoUpdate===!0&&x.updateMatrix(),S.material.uniforms.uvTransform.value.copy(x.matrix),(v!==x||p!==x.version||m!==e.toneMapping)&&(S.material.needsUpdate=!0,v=x,p=x.version,m=e.toneMapping),S.layers.enableAll(),f.unshift(S,S.geometry,S.material,0,0,null))}function l(f,T){f.getRGB(_i,mo(e)),t.buffers.color.setClear(_i.r,_i.g,_i.b,T,r)}function o(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),S!==void 0&&(S.geometry.dispose(),S.material.dispose(),S=void 0)}return{getClearColor:function(){return s},setClearColor:function(f,T=1){s.set(f),c=T,l(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(f){c=f,l(s,c)},render:E,addToRenderList:C,dispose:o}}function Cf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=m(null);let r=a,s=!1;function c(U,G,q,P,j){let H=!1;const V=p(U,P,q,G);r!==V&&(r=V,h(r.object)),H=g(U,P,q,j),H&&E(U,P,q,j),j!==null&&n.update(j,e.ELEMENT_ARRAY_BUFFER),(H||s)&&(s=!1,x(U,G,q,P),j!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(j).buffer))}function S(){return e.createVertexArray()}function h(U){return e.bindVertexArray(U)}function v(U){return e.deleteVertexArray(U)}function p(U,G,q,P){const j=P.wireframe===!0;let H=i[G.id];H===void 0&&(H={},i[G.id]=H);const V=U.isInstancedMesh===!0?U.id:0;let de=H[V];de===void 0&&(de={},H[V]=de);let Z=de[q.id];Z===void 0&&(Z={},de[q.id]=Z);let Q=Z[j];return Q===void 0&&(Q=m(S()),Z[j]=Q),Q}function m(U){const G=[],q=[],P=[];for(let j=0;j<t;j++)G[j]=0,q[j]=0,P[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:q,attributeDivisors:P,object:U,attributes:{},index:null}}function g(U,G,q,P){const j=r.attributes,H=G.attributes;let V=0;const de=q.getAttributes();for(const Z in de)if(de[Z].location>=0){const ne=j[Z];let Ee=H[Z];if(Ee===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(Ee=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(Ee=U.instanceColor)),ne===void 0||ne.attribute!==Ee||Ee&&ne.data!==Ee.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function E(U,G,q,P){const j={},H=G.attributes;let V=0;const de=q.getAttributes();for(const Z in de)if(de[Z].location>=0){let ne=H[Z];ne===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor));const Ee={};Ee.attribute=ne,ne&&ne.data&&(Ee.data=ne.data),j[Z]=Ee,V++}r.attributes=j,r.attributesNum=V,r.index=P}function C(){const U=r.newAttributes;for(let G=0,q=U.length;G<q;G++)U[G]=0}function l(U){o(U,0)}function o(U,G){const q=r.newAttributes,P=r.enabledAttributes,j=r.attributeDivisors;q[U]=1,P[U]===0&&(e.enableVertexAttribArray(U),P[U]=1),j[U]!==G&&(e.vertexAttribDivisor(U,G),j[U]=G)}function f(){const U=r.newAttributes,G=r.enabledAttributes;for(let q=0,P=G.length;q<P;q++)G[q]!==U[q]&&(e.disableVertexAttribArray(q),G[q]=0)}function T(U,G,q,P,j,H,V){V===!0?e.vertexAttribIPointer(U,G,q,j,H):e.vertexAttribPointer(U,G,q,P,j,H)}function x(U,G,q,P){C();const j=P.attributes,H=q.getAttributes(),V=G.defaultAttributeValues;for(const de in H){const Z=H[de];if(Z.location>=0){let Q=j[de];if(Q===void 0&&(de==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),de==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){const ne=Q.normalized,Ee=Q.itemSize,Le=n.get(Q);if(Le===void 0)continue;const Y=Le.buffer,ge=Le.type,be=Le.bytesPerElement,Pe=ge===e.INT||ge===e.UNSIGNED_INT||Q.gpuType===vo;if(Q.isInterleavedBufferAttribute){const ve=Q.data,Be=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Dt=Q.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let ye=0;ye<Z.locationSize;ye++)o(Z.location+ye,ve.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ye=0;ye<Z.locationSize;ye++)l(Z.location+ye);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let ye=0;ye<Z.locationSize;ye++)T(Z.location+ye,Ee/Z.locationSize,ge,ne,Be*be,(Dt+Ee/Z.locationSize*ye)*be,Pe)}else{if(Q.isInstancedBufferAttribute){for(let ve=0;ve<Z.locationSize;ve++)o(Z.location+ve,Q.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ve=0;ve<Z.locationSize;ve++)l(Z.location+ve);e.bindBuffer(e.ARRAY_BUFFER,Y);for(let ve=0;ve<Z.locationSize;ve++)T(Z.location+ve,Ee/Z.locationSize,ge,ne,Ee*be,Ee/Z.locationSize*ve*be,Pe)}}else if(V!==void 0){const ne=V[de];if(ne!==void 0)switch(ne.length){case 2:e.vertexAttrib2fv(Z.location,ne);break;case 3:e.vertexAttrib3fv(Z.location,ne);break;case 4:e.vertexAttrib4fv(Z.location,ne);break;default:e.vertexAttrib1fv(Z.location,ne)}}}}f()}function R(){O();for(const U in i){const G=i[U];for(const q in G){const P=G[q];for(const j in P){const H=P[j];for(const V in H)v(H[V].object),delete H[V];delete P[j]}}delete i[U]}}function A(U){if(i[U.id]===void 0)return;const G=i[U.id];for(const q in G){const P=G[q];for(const j in P){const H=P[j];for(const V in H)v(H[V].object),delete H[V];delete P[j]}}delete i[U.id]}function d(U){for(const G in i){const q=i[G];for(const P in q){const j=q[P];if(j[U.id]===void 0)continue;const H=j[U.id];for(const V in H)v(H[V].object),delete H[V];delete j[U.id]}}}function M(U){for(const G in i){const q=i[G],P=U.isInstancedMesh===!0?U.id:0,j=q[P];if(j!==void 0){for(const H in j){const V=j[H];for(const de in V)v(V[de].object),delete V[de];delete j[H]}delete q[P],Object.keys(q).length===0&&delete i[G]}}}function O(){D(),s=!0,r!==a&&(r=a,h(r.object))}function D(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:c,reset:O,resetDefaultState:D,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:C,enableAttribute:l,disableUnusedAttributes:f}}function Pf(e,n,t){let i;function a(S){i=S}function r(S,h){e.drawArrays(i,S,h),t.update(h,i,1)}function s(S,h,v){v!==0&&(e.drawArraysInstanced(i,S,h,v),t.update(h,i,v))}function c(S,h,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,S,0,h,0,v);let m=0;for(let g=0;g<v;g++)m+=h[g];t.update(m,i,1)}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=c}function Lf(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const d=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(d){return!(d!==_n&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(d){const M=d===Wt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(d!==tn&&d!==nn&&!M&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function S(d){if(d==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const v=S(h);v!==h&&(Ke("WebGLRenderer:",h,"not supported, using",v,"instead."),h=v);const p=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=e.getParameter(e.MAX_TEXTURE_SIZE),l=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),o=e.getParameter(e.MAX_VERTEX_ATTRIBS),f=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:S,textureFormatReadable:s,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:E,maxTextureSize:C,maxCubemapSize:l,maxAttributes:o,maxVertexUniforms:f,maxVaryings:T,maxFragmentUniforms:x,maxSamples:R,samples:A}}function yf(e){const n=this;let t=null,i=0,a=!1,r=!1;const s=new el,c=new Ve,S={value:null,needsUpdate:!1};this.uniform=S,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){const g=p.length!==0||m||i!==0||a;return a=m,i=p.length,g},this.beginShadows=function(){r=!0,v(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){t=v(p,m,0)},this.setState=function(p,m,g){const E=p.clippingPlanes,C=p.clipIntersection,l=p.clipShadows,o=e.get(p);if(!a||E===null||E.length===0||r&&!l)r?v(null):h();else{const f=r?0:i,T=f*4;let x=o.clippingState||null;S.value=x,x=v(E,m,T,g);for(let R=0;R!==T;++R)x[R]=t[R];o.clippingState=x,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=f}};function h(){S.value!==t&&(S.value=t,S.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function v(p,m,g,E){const C=p!==null?p.length:0;let l=null;if(C!==0){if(l=S.value,E!==!0||l===null){const o=g+C*4,f=m.matrixWorldInverse;c.getNormalMatrix(f),(l===null||l.length<o)&&(l=new Float32Array(o));for(let T=0,x=g;T!==C;++T,x+=4)s.copy(p[T]).applyMatrix4(f,c),s.normal.toArray(l,x),l[x+3]=s.constant}S.value=l,S.needsUpdate=!0}return n.numPlanes=C,n.numIntersection=0,l}}class _a extends Yt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},a=[i,i,i,i,i,i];this.texture=new _o(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new Kt(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:na(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bt,blending:On});r.uniforms.tEquirect.value=t;const s=new Sn(a,r),c=t.minFilter;return t.minFilter===mn&&(t.minFilter=Lt),new ia(1,10,this).update(n,s),t.minFilter=c,s.geometry.dispose(),s.material.dispose(),this}clear(n,t=!0,i=!0,a=!0){const r=n.getRenderTarget();for(let s=0;s<6;s++)n.setRenderTarget(this,s),n.clear(t,i,a);n.setRenderTarget(r)}}const Sr=256,Df=3,Uf=20,yo=256,Do=16,Nf=3,If=new Ne,Ff=new et;class Li{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ia(1,10,null),this._boxMesh=new Sn(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,a=100,r={}){const{size:s=256,position:c=If}=r,S=this._renderer;this._setSize(s);const h=this._allocateTarget(),v=this._getSourceTarget(!0);t>0&&(v.texture.mipmapsAutoUpdate=!1);const p=S.autoClear,m=S.autoClearColor,g=S.autoClearDepth,E=S.autoClearStencil,C=n.background;S.autoClear=!0,S.autoClearColor=!0,S.autoClearDepth=!0,S.autoClearStencil=!0,C===null&&(n.background=S.getClearColor(Ff));const l=new ia(i,a,v);return l.position.copy(c),l.update(S,n),S.autoClear=p,S.autoClearColor=m,S.autoClearDepth=g,S.autoClearStencil=E,n.background=C,t>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Er(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Sr,bl(n))}_fromTexture(n,t){n.mapping===Ci||n.mapping===ri?this._setSize(n.image.length===0?Sr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Mr(n,!1,!1),i=Math.log2(n)-Df;for(let a=0;a<=i;a++)t.texture.mipmaps.push({width:n>>a,height:n>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mr(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const a=this._boxMesh,r=this._cubeCamera;a.material=i,r.renderTarget=n,r.activeMipmapLevel=t;const s=n.width>>t;n.viewport.set(0,0,s,s),r.update(this._renderer,a),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===Ci||n.mapping===ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=Er()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xr()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Of(),this._integrationMaterial=Bf());const t=this._cubeSize,i=n.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Do);for(let s=0;s<=i;s++){const c=Li.lodToRoughness(s,i);if(s>i-Nf)r.roughness.value=c,this._renderCube(n,s,this._integrationMaterial);else{const S=c>0?Math.log2(t)+.5*Math.log2(6/(yo*Math.pow(c,4)))+.5:0;a.roughness.value=c,a.lodBias.value=S,this._renderCube(n,s,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Gf());const i=this._blurMaterial,a=i.uniforms,r=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=r.texture,this._renderCube(n,0,i),a.envMap.value=n.texture,this._renderCube(r,0,i)}}function Mr(e,n,t){return new _a(e,{minFilter:mn,generateMipmaps:n,type:Wt,colorSpace:ma,depthBuffer:t})}function fi(e,n,t){return new Gn({name:e,uniforms:n,vertexShader:Oe.cube_vert,fragmentShader:t,side:Bt,blending:On,depthTest:!1,depthWrite:!1})}function Of(){return fi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yo}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Bf(){return fi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Do}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Gf(){return fi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function xr(){return fi("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Er(){return fi("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hf(e){let n=new WeakMap,t=new WeakMap,i=null;function a(m,g=!1){return m==null?null:g?s(m):r(m)}function r(m){if(m&&m.isTexture){const g=m.mapping;if(g===Ti||g===Xi)if(n.has(m)){const E=n.get(m).texture;return c(E,m.mapping)}else{const E=m.image;if(E&&E.height>0){const C=new _a(E.height);return C.fromEquirectangularTexture(e,m),n.set(m,C),m.addEventListener("dispose",h),c(C.texture,m.mapping)}else return null}}return m}function s(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){const g=m.mapping,E=g===Ti||g===Xi,C=g===Ci||g===ri;if(E||C){let l=t.get(m);const o=l!==void 0?l.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==o)return i===null&&(i=new Li(e)),l=E?i.fromEquirectangular(m,l):i.fromCubemap(m,l),l.texture.pmremVersion=m.pmremVersion,t.set(m,l),l.texture;if(l!==void 0)return l.texture;{const f=m.image;return E&&f&&f.height>0||C&&f&&S(f)?(i===null&&(i=new Li(e)),l=E?i.fromEquirectangular(m):i.fromCubemap(m),l.texture.pmremVersion=m.pmremVersion,t.set(m,l),m.addEventListener("dispose",v),l.texture):null}}}return m}function c(m,g){return g===Ti?m.mapping=Ci:g===Xi&&(m.mapping=ri),m}function S(m){let g=0;const E=6;for(let C=0;C<E;C++)m[C]!==void 0&&g++;return g===E}function h(m){const g=m.target;g.removeEventListener("dispose",h);const E=n.get(g);E!==void 0&&(n.delete(g),E.dispose())}function v(m){const g=m.target;g.removeEventListener("dispose",v);const E=t.get(g);E!==void 0&&(t.delete(g),E.dispose())}function p(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:p}}function kf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const a=e.getExtension(i);return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&Js("WebGLRenderer: "+i+" extension not supported."),a}}}function Vf(e,n,t,i){const a={},r=new WeakMap,s=new FinalizationRegistry(E=>delete a[E]);function c(E){S(E.target)}function S(E){E.index!==null&&n.remove(E.index);for(const l in E.attributes)n.remove(E.attributes[l]);E.removeEventListener("dispose",c),delete a[E.id],s.unregister(E);const C=r.get(E);C&&(n.remove(C),r.delete(E)),i.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function h(E,C){return a[C.id]!==void 0||(C.addEventListener("dispose",c),a[C.id]=new WeakRef(C),s.register(C,C.id,C),t.memory.geometries++),C}function v(E){const C=E.attributes;for(const l in C)n.update(C[l],e.ARRAY_BUFFER)}function p(E){const C=E.index,l=E.attributes.position;let o=0;if(l===void 0)return;const f=C!==null?C.array.length:l.array.length/3-1,T=l.count>=65535?Ml:xl,x=new T(Math.ceil(f/3)*6,1),R=x.array;if(C!==null){const d=C.array;o=C.version;for(let M=0,O=0;M<f;M+=3){const D=d[M+0],U=d[M+1],G=d[M+2];R[O++]=D,R[O++]=U,R[O++]=U,R[O++]=G,R[O++]=G,R[O++]=D}}else{o=l.version;for(let d=0,M=0;d<f;d+=3){const O=d+0,D=d+1,U=d+2;R[M++]=O,R[M++]=D,R[M++]=D,R[M++]=U,R[M++]=U,R[M++]=O}}x.version=o;const A=r.get(E);A&&n.remove(A),r.set(E,x)}function m(E){const C=r.get(E);if(C){const l=E.index;l!==null&&C.version<l.version&&p(E)}else p(E);return r.get(E)}function g(){for(const E in a){const C=a[E].deref();C!==void 0&&S(C)}}return{get:h,update:v,getWireframeAttribute:m,dispose:g}}function zf(e,n,t){let i;function a(p){i=p}let r,s;function c(p){r=p.type,s=p.bytesPerElement}function S(p,m){e.drawElements(i,m,r,p*s),t.update(m,i,1)}function h(p,m,g){g!==0&&(e.drawElementsInstanced(i,m,r,p*s,g),t.update(m,i,g))}function v(p,m,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,g);let C=0;for(let l=0;l<g;l++)C+=m[l];t.update(C,i,1)}this.setMode=a,this.setIndex=c,this.render=S,this.renderInstances=h,this.renderMultiDraw=v}function Wf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,c){switch(t.calls++,s){case e.TRIANGLES:t.triangles+=c*(r/3);break;case e.LINES:t.lines+=c*(r/2);break;case e.LINE_STRIP:t.lines+=c*(r-1);break;case e.LINE_LOOP:t.lines+=c*r;break;case e.POINTS:t.points+=c*r;break;default:ot("WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Xf(e,n,t){const i=new WeakMap,a=new Ft;function r(s,c,S){const h=s.morphTargetInfluences,v=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=v!==void 0?v.length:0;let m=i.get(c);if(m===void 0||m.count!==p){let O=function(){d.dispose(),i.delete(c),c.removeEventListener("dispose",O)};m!==void 0&&m.texture.dispose();const g=c.morphAttributes.position!==void 0,E=c.morphAttributes.normal!==void 0,C=c.morphAttributes.color!==void 0,l=c.morphAttributes.position||[],o=c.morphAttributes.normal||[],f=c.morphAttributes.color||[];let T=0;g===!0&&(T=1),E===!0&&(T=2),C===!0&&(T=3);let x=c.attributes.position.count*T,R=1;x>n.maxTextureSize&&(R=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const A=new Float32Array(x*R*4*p),d=new So(A,x,R,p);d.type=nn,d.needsUpdate=!0;const M=T*4;for(let D=0;D<p;D++){const U=l[D],G=o[D],q=f[D],P=x*R*4*D;for(let j=0;j<U.count;j++){const H=j*M;g===!0&&(a.fromBufferAttribute(U,j),A[P+H+0]=a.x,A[P+H+1]=a.y,A[P+H+2]=a.z,A[P+H+3]=0),E===!0&&(a.fromBufferAttribute(G,j),A[P+H+4]=a.x,A[P+H+5]=a.y,A[P+H+6]=a.z,A[P+H+7]=0),C===!0&&(a.fromBufferAttribute(q,j),A[P+H+8]=a.x,A[P+H+9]=a.y,A[P+H+10]=a.z,A[P+H+11]=q.itemSize===4?a.w:1)}}m={count:p,texture:d,size:new yt(x,R)},i.set(c,m),c.addEventListener("dispose",O)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)S.getUniforms().setValue(e,"morphTexture",s.morphTexture,t);else{let g=0;for(let C=0;C<h.length;C++)g+=h[C];const E=c.morphTargetsRelative?1:1-g;S.getUniforms().setValue(e,"morphTargetBaseInfluence",E),S.getUniforms().setValue(e,"morphTargetInfluences",h)}S.getUniforms().setValue(e,"morphTargetsTexture",m.texture,t),S.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:r}}function qf(e,n,t,i,a){let r=new WeakMap;function s(h){const v=a.render.frame,p=h.geometry,m=n.get(h,p);if(r.get(m)!==v&&(n.update(m),r.set(m,v)),h.isInstancedMesh&&(h.hasEventListener("dispose",S)===!1&&h.addEventListener("dispose",S),r.get(h)!==v&&(t.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,e.ARRAY_BUFFER),r.set(h,v))),h.isSkinnedMesh){const g=h.skeleton;r.get(g)!==v&&(g.update(),r.set(g,v))}return m}function c(){r=new WeakMap}function S(h){const v=h.target;v.removeEventListener("dispose",S),i.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:s,dispose:c}}const Kf={[Ao]:"LINEAR_TONE_MAPPING",[Ro]:"REINHARD_TONE_MAPPING",[To]:"CINEON_TONE_MAPPING",[ha]:"ACES_FILMIC_TONE_MAPPING",[bo]:"AGX_TONE_MAPPING",[Eo]:"NEUTRAL_TONE_MAPPING",[xo]:"CUSTOM_TONE_MAPPING"};function Yf(e,n,t,i,a,r){const s=new Yt(n,t,{type:e,depthBuffer:a,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let c=null,S=null,h=null;const v=new li;v.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new sn([0,2,0,0,2,0],2));const p=new $s({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new Sn(v,p),g=new ta(-1,1,1,-1,0,1);let E=null,C=null,l=!1,o,f=null,T=[],x=!1;this.setSize=function(R,A){s.setSize(R,A),c!==null&&c.setSize(R,A),S!==null&&S.setSize(R,A);for(let d=0;d<T.length;d++){const M=T[d];M.setSize&&M.setSize(R,A)}},this.setEffects=function(R){T=R,x=T.length>0&&T[0].isRenderPass===!0;const A=s.width,d=s.height;T.length>0&&c===null&&(c=new Yt(A,d,{type:Wt,depthBuffer:!1,stencilBuffer:!1}),S=new Yt(A,d,{type:Wt,depthBuffer:!1,stencilBuffer:!1}));const M=a===!0&&T.some(O=>O.needsDepthTexture===!0);M!==(s.depthTexture!==null)&&(M===!0&&h===null&&(h=new ni(A,d),r===!0&&(h.format=An,h.type=kn)),s.dispose(),s.depthTexture=M?h:null,s.resolveDepthBuffer=M,s.storeMultisampledDepthBuffer=M);for(let O=0;O<T.length;O++){const D=T[O];D.setSize&&D.setSize(A,d),M&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(h)}},this.begin=function(R,A){if(l||R.toneMapping===on&&T.length===0)return!1;if(f=A,A!==null){const d=A.width,M=A.height;(s.width!==d||s.height!==M)&&this.setSize(d,M)}return x===!1&&R.setRenderTarget(s),o=R.toneMapping,R.toneMapping=on,!0},this.hasRenderPass=function(){return x},this.end=function(R,A){R.toneMapping=o,l=!0;let d=s,M=c;for(let O=0;O<T.length;O++){const D=T[O];D.enabled!==!1&&(D.render(R,M,d,A),D.needsSwap!==!1&&(d=M,M=M===c?S:c))}if(E!==R.outputColorSpace||C!==R.toneMapping){E=R.outputColorSpace,C=R.toneMapping,p.defines={},ft.getTransfer(E)===Je&&(p.defines.SRGB_TRANSFER="");const O=Kf[C];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=d.texture,R.setRenderTarget(f),R.render(m,g),f=null,l=!1},this.isCompositing=function(){return l},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),S!==null&&S.dispose(),v.dispose(),p.dispose()}}const Uo=new Pl,No=new ni(1,1),Io=new lo(1),Fo=new So,Oo=new Cl,Bo=new _o,br=[],Tr=[],Rr=new Float32Array(16),Ar=new Float32Array(9),wr=new Float32Array(4);function Wn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=br[a];if(r===void 0&&(r=new Float32Array(a),br[a]=r),n!==0){i.toArray(r,0);for(let s=1,c=0;s!==n;++s)c+=t,e[s].toArray(r,c)}return r}function St(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function Mt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Di(e,n){let t=Tr[n];t===void 0&&(t=new Int32Array(n),Tr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function $f(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Zf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(St(t,n))return;e.uniform2fv(this.addr,n),Mt(t,n)}}function jf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(St(t,n))return;e.uniform3fv(this.addr,n),Mt(t,n)}}function Qf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(St(t,n))return;e.uniform4fv(this.addr,n),Mt(t,n)}}function Jf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(St(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Mt(t,n)}else{if(St(t,i))return;wr.set(i),e.uniformMatrix2fv(this.addr,!1,wr),Mt(t,i)}}function ed(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(St(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Mt(t,n)}else{if(St(t,i))return;Ar.set(i),e.uniformMatrix3fv(this.addr,!1,Ar),Mt(t,i)}}function td(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(St(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Mt(t,n)}else{if(St(t,i))return;Rr.set(i),e.uniformMatrix4fv(this.addr,!1,Rr),Mt(t,i)}}function nd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function id(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(St(t,n))return;e.uniform2iv(this.addr,n),Mt(t,n)}}function ad(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(St(t,n))return;e.uniform3iv(this.addr,n),Mt(t,n)}}function rd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(St(t,n))return;e.uniform4iv(this.addr,n),Mt(t,n)}}function od(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function sd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(St(t,n))return;e.uniform2uiv(this.addr,n),Mt(t,n)}}function ld(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(St(t,n))return;e.uniform3uiv(this.addr,n),Mt(t,n)}}function cd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(St(t,n))return;e.uniform4uiv(this.addr,n),Mt(t,n)}}function Ui(e){return e.version===0&&(e.compareFunction=oo,e.needsUpdate=!0),e}function fd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?r=Ui(No):r=Uo,t.setTexture2D(n||r,a)}function dd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||Oo,a)}function ud(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Ui(Io):r=Bo,t.setTextureCube(n||r,a)}function pd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||Fo,a)}function hd(e){switch(e){case 5126:return $f;case 35664:return Zf;case 35665:return jf;case 35666:return Qf;case 35674:return Jf;case 35675:return ed;case 35676:return td;case 5124:case 35670:return nd;case 35667:case 35671:return id;case 35668:case 35672:return ad;case 35669:case 35673:return rd;case 5125:return od;case 36294:return sd;case 36295:return ld;case 36296:return cd;case 35678:case 36198:case 36298:case 36306:case 35682:return fd;case 35679:case 36299:case 36307:return dd;case 35680:case 36300:case 36308:case 36293:return ud;case 36289:case 36303:case 36311:case 36292:return pd}}function md(e,n){e.uniform1fv(this.addr,n)}function _d(e,n){const t=Wn(n,this.size,2);e.uniform2fv(this.addr,t)}function gd(e,n){const t=Wn(n,this.size,3);e.uniform3fv(this.addr,t)}function vd(e,n){const t=Wn(n,this.size,4);e.uniform4fv(this.addr,t)}function Sd(e,n){const t=Wn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Md(e,n){const t=Wn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function xd(e,n){const t=Wn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Ed(e,n){e.uniform1iv(this.addr,n)}function bd(e,n){e.uniform2iv(this.addr,n)}function Td(e,n){e.uniform3iv(this.addr,n)}function Rd(e,n){e.uniform4iv(this.addr,n)}function Ad(e,n){e.uniform1uiv(this.addr,n)}function wd(e,n){e.uniform2uiv(this.addr,n)}function Cd(e,n){e.uniform3uiv(this.addr,n)}function Pd(e,n){e.uniform4uiv(this.addr,n)}function Ld(e,n,t){const i=this.cache,a=n.length,r=Di(t,a);St(i,r)||(e.uniform1iv(this.addr,r),Mt(i,r));let s;this.type===e.SAMPLER_2D_SHADOW?s=Ui(No):s=Uo;for(let c=0;c!==a;++c)t.setTexture2D(n[c]||s,r[c])}function yd(e,n,t){const i=this.cache,a=n.length,r=Di(t,a);St(i,r)||(e.uniform1iv(this.addr,r),Mt(i,r));for(let s=0;s!==a;++s)t.setTexture3D(n[s]||Oo,r[s])}function Dd(e,n,t){const i=this.cache,a=n.length,r=Di(t,a);St(i,r)||(e.uniform1iv(this.addr,r),Mt(i,r));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Ui(Io):s=Bo;for(let c=0;c!==a;++c)t.setTextureCube(n[c]||s,r[c])}function Ud(e,n,t){const i=this.cache,a=n.length,r=Di(t,a);St(i,r)||(e.uniform1iv(this.addr,r),Mt(i,r));for(let s=0;s!==a;++s)t.setTexture2DArray(n[s]||Fo,r[s])}function Nd(e){switch(e){case 5126:return md;case 35664:return _d;case 35665:return gd;case 35666:return vd;case 35674:return Sd;case 35675:return Md;case 35676:return xd;case 5124:case 35670:return Ed;case 35667:case 35671:return bd;case 35668:case 35672:return Td;case 35669:case 35673:return Rd;case 5125:return Ad;case 36294:return wd;case 36295:return Cd;case 36296:return Pd;case 35678:case 36198:case 36298:case 36306:case 35682:return Ld;case 35679:case 36299:case 36307:return yd;case 35680:case 36300:case 36308:case 36293:return Dd;case 36289:case 36303:case 36311:case 36292:return Ud}}class Id{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hd(t.type)}}class Fd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nd(t.type)}}class Od{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,s=a.length;r!==s;++r){const c=a[r];c.setValue(n,t[c.id],i)}}}const qi=/(\w+)(\])?(\[|\.)?/g;function Cr(e,n){e.seq.push(n),e.map[n.id]=n}function Bd(e,n,t){const i=e.name,a=i.length;for(qi.lastIndex=0;;){const r=qi.exec(i),s=qi.lastIndex;let c=r[1];const S=r[2]==="]",h=r[3];if(S&&(c=c|0),h===void 0||h==="["&&s+2===a){Cr(t,h===void 0?new Id(c,e,n):new Fd(c,e,n));break}else{let p=t.map[c];p===void 0&&(p=new Od(c),Cr(t,p)),t=p}}}class Ai{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const c=n.getActiveUniform(t,s),S=n.getUniformLocation(t,c.name);Bd(c,S,this)}const a=[],r=[];for(const s of this.seq)s.type===n.SAMPLER_2D_SHADOW||s.type===n.SAMPLER_CUBE_SHADOW||s.type===n.SAMPLER_2D_ARRAY_SHADOW?a.push(s):r.push(s);a.length>0&&(this.seq=a.concat(r))}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,s=t.length;r!==s;++r){const c=t[r],S=i[c.id];S.needsUpdate!==!1&&c.setValue(n,S.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const s=n[a];s.id in t&&i.push(s)}return i}}function Pr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Gd=37297;let Hd=0;function kd(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let s=a;s<r;s++){const c=s+1;i.push(`${c===n?">":" "} ${c}: ${t[s]}`)}return i.join(`
`)}const Lr=new Ve;function Vd(e){ft._getMatrix(Lr,ft.workingColorSpace,e);const n=`mat3( ${Lr.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(e)){case Mo:return[n,"LinearTransferOETF"];case Je:return[n,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function yr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const c=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+kd(e.getShaderSource(n),c)}else return r}function zd(e,n){const t=Vd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Wd={[Ao]:"Linear",[Ro]:"Reinhard",[To]:"Cineon",[ha]:"ACESFilmic",[bo]:"AgX",[Eo]:"Neutral",[xo]:"Custom"};function Xd(e,n){const t=Wd[n];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gi=new Ne;function qd(){ft.getLuminanceCoefficients(gi);const e=gi.x.toFixed(4),n=gi.y.toFixed(4),t=gi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ti).join(`
`)}function Yd(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function $d(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),s=r.name;let c=1;r.type===e.FLOAT_MAT2&&(c=2),r.type===e.FLOAT_MAT3&&(c=3),r.type===e.FLOAT_MAT4&&(c=4),t[s]={type:r.type,location:e.getAttribLocation(n,s),locationSize:c}}return t}function ti(e){return e!==""}function Dr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Ur(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Zd=/^[ \t]*#include +<([\w\d./]+)>/gm;function sa(e){return e.replace(Zd,jd)}function jd(e,n){const t=Oe[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return sa(t)}const Qd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nr(e){return e.replace(Qd,Jd)}function Jd(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Ir(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const eu={[Ei]:"SHADOWMAP_TYPE_PCF",[ei]:"SHADOWMAP_TYPE_VSM"};function tu(e){return eu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const nu={[ri]:"ENVMAP_MODE_REFRACTION"};function iu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":nu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const au={[wl]:"ENVMAP_BLENDING_MULTIPLY",[Al]:"ENVMAP_BLENDING_MIX",[Rl]:"ENVMAP_BLENDING_ADD"};function ru(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":au[e.combine]||"ENVMAP_BLENDING_NONE"}function ou(e,n,t,i){const a=e.getContext(),r=t.defines;let s=t.vertexShader,c=t.fragmentShader;const S=tu(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=iu(t),p=ru(t),m=Kd(t),g=Yd(r),E=a.createProgram();let C,l,o=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ti).join(`
`),C.length>0&&(C+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ti).join(`
`),l.length>0&&(l+=`
`)):(C=[Ir(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+S:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ti).join(`
`),l=[Ir(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+v:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+S:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==on?"#define TONE_MAPPING":"",t.toneMapping!==on?Oe.tonemapping_pars_fragment:"",t.toneMapping!==on?Xd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,zd("linearToOutputTexel",t.outputColorSpace),qd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ti).join(`
`)),s=sa(s),s=Dr(s,t),s=Ur(s,t),c=sa(c),c=Dr(c,t),c=Ur(c,t),s=Nr(s),c=Nr(c),t.isRawShaderMaterial!==!0&&(o=`#version 300 es
`,C=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,l=["#define varying in",t.glslVersion===vr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const f=o+C+s,T=o+l+c,x=Pr(a,a.VERTEX_SHADER,f),R=Pr(a,a.FRAGMENT_SHADER,T);a.attachShader(E,x),a.attachShader(E,R),t.index0AttributeName!==void 0?a.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(E,0,"position"),a.linkProgram(E);function A(D){if(e.debug.checkShaderErrors){const U=a.getProgramInfoLog(E)||"",G=a.getShaderInfoLog(x)||"",q=a.getShaderInfoLog(R)||"",P=U.trim(),j=G.trim(),H=q.trim();let V=!0,de=!0;if(a.getProgramParameter(E,a.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,E,x,R);else{const Z=yr(a,x,"vertex"),Q=yr(a,R,"fragment");ot("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(E,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+P+`
`+Z+`
`+Q)}else P!==""?Ke("WebGLProgram: Program Info Log:",P):(j===""||H==="")&&(de=!1);de&&(D.diagnostics={runnable:V,programLog:P,vertexShader:{log:j,prefix:C},fragmentShader:{log:H,prefix:l}})}a.deleteShader(x),a.deleteShader(R),d=new Ai(a,E),M=$d(a,E)}let d;this.getUniforms=function(){return d===void 0&&A(this),d};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=a.getProgramParameter(E,Gd)),O},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hd++,this.cacheKey=n,this.usedTimes=1,this.program=E,this.vertexShader=x,this.fragmentShader=R,this}let su=0;class lu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const a=this._getShaderCacheForMaterial(n);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new cu(n),t.set(n,i)),i}}class cu{constructor(n){this.id=su++,this.code=n,this.usedTimes=0}}function fu(e){return e===Hn||e===aa||e===ra}function du(e,n,t,i,a,r){const s=new El,c=new lu,S=new Set,h=[],v=new Map,p=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return S.add(d),d===0?"uv":`uv${d}`}function E(d,M,O,D,U,G){const q=D.fog,P=U.geometry,j=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?D.environment:null,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,V=n.get(d.envMap||j,H),de=m[d.type];let Z=i.precision;d.precision!==null&&(Z=i.getMaxPrecision(d.precision),Z!==d.precision&&Ke("WebGLProgram.getParameters:",d.precision,"not supported, using",Z,"instead."));const Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=Q!==void 0?Q.length:0;let Ee=0;P.morphAttributes.position!==void 0&&(Ee=1),P.morphAttributes.normal!==void 0&&(Ee=2),P.morphAttributes.color!==void 0&&(Ee=3);let Le,Y,ge,be;if(de){const pe=en[de];Le=pe.vertexShader,Y=pe.fragmentShader}else{Le=d.vertexShader,Y=d.fragmentShader;const pe=c.getVertexShaderStage(d),qe=c.getFragmentShaderStage(d);c.update(d,pe,qe),ge=pe.id,be=qe.id}const Pe=e.getRenderTarget(),ve=e.state.buffers.depth.getReversed(),Be=U.isInstancedMesh===!0,Dt=U.isBatchedMesh===!0,ye=!!d.map,tt=!!d.matcap,$e=!!V,Ge=$e&&V.isPMREMTexture===!0,Tt=!!d.aoMap,_t=!!d.lightMap,Ut=!!d.bumpMap&&d.wireframe===!1,st=!!d.normalMap,Zt=!!d.displacementMap,xt=!!d.emissiveMap,Gt=!!d.metalnessMap,Ht=!!d.roughnessMap,kt=d.anisotropy>0,y=d.clearcoat>0,Vt=d.diffuseRoughness>0,it=d.dispersion>0,at=d.retroreflectivity>0,ue=d.iridescence>0,gt=d.sheen>0,we=d.transmission>0,De=kt&&!!d.anisotropyMap,b=y&&!!d.clearcoatMap,u=y&&!!d.clearcoatNormalMap,I=y&&!!d.clearcoatRoughnessMap,J=Vt&&!!d.diffuseRoughnessMap,$=ue&&!!d.iridescenceMap,ie=ue&&!!d.iridescenceThicknessMap,ce=gt&&!!d.sheenColorMap,z=gt&&!!d.sheenRoughnessMap,X=!!d.specularMap,re=!!d.specularColorMap,w=!!d.specularIntensityMap,K=we&&!!d.transmissionMap,k=we&&!!d.thicknessMap,oe=!!d.gradientMap,te=!!d.alphaMap,ae=d.alphaTest>0,Re=!!d.alphaHash,Fe=!!d.extensions;let ee=on;d.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ee=e.toneMapping);const Ae=Ge?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ie={shaderID:de,shaderType:d.type,shaderName:d.name,vertexShader:Le,fragmentShader:Y,defines:d.defines,customVertexShaderID:ge,customFragmentShaderID:be,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:Z,batching:Dt,batchingColor:Dt&&U._colorsTexture!==null,instancing:Be,instancingColor:Be&&U.instanceColor!==null,instancingMorph:Be&&U.morphTexture!==null,outputColorSpace:Pe===null?e.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:ye,matcap:tt,envMap:$e,envMapMode:$e&&V.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Ae.length-1:null,envMapSize:Ge?Ae[0].width:null,aoMap:Tt,lightMap:_t,bumpMap:Ut,normalMap:st,displacementMap:Zt,emissiveMap:xt,normalMapObjectSpace:st&&d.normalMapType===ul,normalMapTangentSpace:st&&d.normalMapType===Ha,packedNormalMap:st&&d.normalMapType===Ha&&fu(d.normalMap.format),metalnessMap:Gt,roughnessMap:Ht,anisotropy:kt,anisotropyMap:De,clearcoat:y,clearcoatMap:b,clearcoatNormalMap:u,clearcoatRoughnessMap:I,diffuseRoughness:Vt,diffuseRoughnessMap:J,dispersion:it,retroreflection:at,iridescence:ue,iridescenceMap:$,iridescenceThicknessMap:ie,sheen:gt,sheenColorMap:ce,sheenRoughnessMap:z,specularMap:X,specularColorMap:re,specularIntensityMap:w,transmission:we,transmissionMap:K,thicknessMap:k,gradientMap:oe,opaque:d.transparent===!1&&d.blending===bi&&d.alphaToCoverage===!1,alphaMap:te,alphaTest:ae,alphaHash:Re,combine:d.combine,mapUv:ye&&g(d.map.channel),aoMapUv:Tt&&g(d.aoMap.channel),lightMapUv:_t&&g(d.lightMap.channel),bumpMapUv:Ut&&g(d.bumpMap.channel),normalMapUv:st&&g(d.normalMap.channel),displacementMapUv:Zt&&g(d.displacementMap.channel),emissiveMapUv:xt&&g(d.emissiveMap.channel),metalnessMapUv:Gt&&g(d.metalnessMap.channel),roughnessMapUv:Ht&&g(d.roughnessMap.channel),anisotropyMapUv:De&&g(d.anisotropyMap.channel),clearcoatMapUv:b&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:u&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:$&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:z&&g(d.sheenRoughnessMap.channel),specularMapUv:X&&g(d.specularMap.channel),specularColorMapUv:re&&g(d.specularColorMap.channel),specularIntensityMapUv:w&&g(d.specularIntensityMap.channel),transmissionMapUv:K&&g(d.transmissionMap.channel),thicknessMapUv:k&&g(d.thicknessMap.channel),alphaMapUv:te&&g(d.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(st||kt),vertexNormals:!!P.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(ye||te),fog:!!q,useFog:d.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||P.attributes.normal===void 0&&st===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Ee,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:G.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:e.shadowMap.enabled&&O.length>0,shadowMapType:e.shadowMap.type,toneMapping:ee,decodeVideoTexture:ye&&d.map.isVideoTexture===!0&&ft.getTransfer(d.map.colorSpace)===Je,decodeVideoTextureEmissive:xt&&d.emissiveMap.isVideoTexture===!0&&ft.getTransfer(d.emissiveMap.colorSpace)===Je,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ot,flipSided:d.side===Bt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Fe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&d.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ie.vertexUv1s=S.has(1),Ie.vertexUv2s=S.has(2),Ie.vertexUv3s=S.has(3),S.clear(),Ie}function C(d){const M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(const O in d.defines)M.push(O),M.push(d.defines[O]);return d.isRawShaderMaterial===!1&&(l(M,d),o(M,d),M.push(e.outputColorSpace)),M.push(d.customProgramCacheKey),M.join()}function l(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbes),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function o(d,M){s.disableAll(),M.instancing&&s.enable(0),M.instancingColor&&s.enable(1),M.instancingMorph&&s.enable(2),M.matcap&&s.enable(3),M.envMap&&s.enable(4),M.normalMapObjectSpace&&s.enable(5),M.normalMapTangentSpace&&s.enable(6),M.clearcoat&&s.enable(7),M.iridescence&&s.enable(8),M.alphaTest&&s.enable(9),M.vertexColors&&s.enable(10),M.vertexAlphas&&s.enable(11),M.vertexUv1s&&s.enable(12),M.vertexUv2s&&s.enable(13),M.vertexUv3s&&s.enable(14),M.vertexTangents&&s.enable(15),M.anisotropy&&s.enable(16),M.alphaHash&&s.enable(17),M.batching&&s.enable(18),M.dispersion&&s.enable(19),M.retroreflection&&s.enable(24),M.diffuseRoughness&&s.enable(25),M.batchingColor&&s.enable(20),M.gradientMap&&s.enable(21),M.packedNormalMap&&s.enable(22),M.vertexNormals&&s.enable(23),d.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),M.numLightProbeGrids>0&&s.enable(22),M.hasPositionAttribute&&s.enable(23),d.push(s.mask)}function f(d){const M=m[d.type];let O;if(M){const D=en[M];O=dl.clone(D.uniforms)}else O=d.uniforms;return O}function T(d,M){let O=v.get(M);return O!==void 0?++O.usedTimes:(O=new ou(e,M,d,a),h.push(O),v.set(M,O)),O}function x(d){if(--d.usedTimes===0){const M=h.indexOf(d);h[M]=h[h.length-1],h.pop(),v.delete(d.cacheKey),d.destroy()}}function R(d){c.remove(d)}function A(){c.dispose()}return{getParameters:E,getProgramCacheKey:C,getUniforms:f,acquireProgram:T,releaseProgram:x,releaseShaderCache:R,programs:h,dispose:A}}function uu(){let e=new WeakMap;function n(s){return e.has(s)}function t(s){let c=e.get(s);return c===void 0&&(c={},e.set(s,c)),c}function i(s){e.delete(s)}function a(s,c,S){e.get(s)[c]=S}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function pu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Fr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Or(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function s(m){let g=0;return m.isInstancedMesh&&(g+=2),m.isSkinnedMesh&&(g+=1),g}function c(m,g,E,C,l,o){let f=e[n];return f===void 0?(f={id:m.id,object:m,geometry:g,material:E,materialVariant:s(m),groupOrder:C,renderOrder:m.renderOrder,z:l,group:o},e[n]=f):(f.id=m.id,f.object=m,f.geometry=g,f.material=E,f.materialVariant=s(m),f.groupOrder=C,f.renderOrder=m.renderOrder,f.z=l,f.group=o),n++,f}function S(m,g,E,C,l,o,f){f.reversedDepth===!0&&(l=-l);const T=c(m,g,E,C,l,o);E.transmission>0?i.push(T):E.transparent===!0?a.push(T):t.push(T)}function h(m,g,E,C,l,o){const f=c(m,g,E,C,l,o);E.transmission>0?i.unshift(f):E.transparent===!0?a.unshift(f):t.unshift(f)}function v(m,g){t.length>1&&t.sort(m||pu),i.length>1&&i.sort(g||Fr),a.length>1&&a.sort(g||Fr)}function p(){for(let m=n,g=e.length;m<g;m++){const E=e[m];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:S,unshift:h,finish:p,sort:v}}function hu(){let e=new WeakMap;function n(i,a){const r=e.get(i);let s;return r===void 0?(s=new Or,e.set(i,[s])):a>=r.length?(s=new Or,r.push(s)):s=r[a],s}function t(){e=new WeakMap}return{get:n,dispose:t}}function mu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Ne,color:new et};break;case"SpotLight":t={position:new Ne,direction:new Ne,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ne,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ne,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new Ne,halfWidth:new Ne,halfHeight:new Ne};break}return e[n.id]=t,t}}}function _u(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let gu=0;function vu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Su(e){const n=new mu,t=_u(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new Ne);const a=new Ne,r=new $t,s=new $t;function c(h){let v=0,p=0,m=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let g=0,E=0,C=0,l=0,o=0,f=0,T=0,x=0,R=0,A=0,d=0,M=0,O=0,D=0;h.sort(vu);for(let G=0,q=h.length;G<q;G++){const P=h[G],j=P.color,H=P.intensity,V=P.distance;let de=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Hn?de=P.shadow.map.texture:de=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)v+=j.r*H,p+=j.g*H,m+=j.b*H;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(P.sh.coefficients[Z],H);D++}else if(P.isSunLight){const Z=n.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,ne=t.get(P);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[E]=ne,i.sunShadowMap[E]=de;const Ee=Q.getViewportCount();for(let Le=0;Le<Ee;Le++)i.sunShadowMatrix[C+Le]=Q.getMatrix(Le),i.sunShadowCascade[C+Le]=Q._cascadeData[Le];C+=Ee,E++}i.sun[g]=Z,g++}else if(P.isDirectionalLight){const Z=n.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,ne=t.get(P);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,i.directionalShadow[l]=ne,i.directionalShadowMap[l]=de,i.directionalShadowMatrix[l]=P.shadow.matrix,R++}i.directional[l]=Z,l++}else if(P.isSpotLight){const Z=n.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(j).multiplyScalar(H),Z.distance=V,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,i.spot[f]=Z;const Q=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,Q.updateMatrices(P),P.castShadow&&O++),i.spotLightMatrix[f]=Q.matrix,P.castShadow){const ne=t.get(P);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,i.spotShadow[f]=ne,i.spotShadowMap[f]=de,d++}f++}else if(P.isRectAreaLight){const Z=n.get(P);Z.color.copy(j).multiplyScalar(H),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=Z,T++}else if(P.isPointLight){const Z=n.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){const Q=P.shadow,ne=t.get(P);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,ne.shadowCameraNear=Q.camera.near,ne.shadowCameraFar=Q.camera.far,i.pointShadow[o]=ne,i.pointShadowMap[o]=de,i.pointShadowMatrix[o]=P.shadow.matrix,A++}i.point[o]=Z,o++}else if(P.isHemisphereLight){const Z=n.get(P);Z.skyColor.copy(P.color).multiplyScalar(H),Z.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[x]=Z,x++}}T>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=v,i.ambient[1]=p,i.ambient[2]=m;const U=i.hash;(U.sunLength!==g||U.directionalLength!==l||U.pointLength!==o||U.spotLength!==f||U.rectAreaLength!==T||U.hemiLength!==x||U.numSunShadows!==E||U.numDirectionalShadows!==R||U.numPointShadows!==A||U.numSpotShadows!==d||U.numSpotMaps!==M||U.numLightProbes!==D)&&(i.sun.length=g,i.directional.length=l,i.spot.length=f,i.rectArea.length=T,i.point.length=o,i.hemi.length=x,i.sunShadow.length=E,i.sunShadowMap.length=E,i.sunShadowMatrix.length=C,i.sunShadowCascade.length=C,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+M-O,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=D,U.sunLength=g,U.directionalLength=l,U.pointLength=o,U.spotLength=f,U.rectAreaLength=T,U.hemiLength=x,U.numSunShadows=E,U.numDirectionalShadows=R,U.numPointShadows=A,U.numSpotShadows=d,U.numSpotMaps=M,U.numLightProbes=D,i.version=gu++)}function S(h,v){let p=0,m=0,g=0,E=0,C=0,l=0;const o=v.matrixWorldInverse;for(let f=0,T=h.length;f<T;f++){const x=h[f];if(x.isSunLight){const R=i.sun[p];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(o),p++}else if(x.isDirectionalLight){const R=i.directional[m];R.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(o),m++}else if(x.isSpotLight){const R=i.spot[E];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(o),R.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(o),E++}else if(x.isRectAreaLight){const R=i.rectArea[C];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(o),s.identity(),r.copy(x.matrixWorld),r.premultiply(o),s.extractRotation(r),R.halfWidth.set(x.width*.5,0,0),R.halfHeight.set(0,x.height*.5,0),R.halfWidth.applyMatrix4(s),R.halfHeight.applyMatrix4(s),C++}else if(x.isPointLight){const R=i.point[g];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(o),g++}else if(x.isHemisphereLight){const R=i.hemi[l];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(o),l++}}}return{setup:c,setupView:S,state:i}}function Br(e){const n=new Su(e),t=[],i=[],a=[];function r(p){v.camera=p,t.length=0,i.length=0,a.length=0}function s(p){p.isLightProbeGrid?a.push(p):t.push(p)}function c(p){i.push(p)}function S(){n.setup(t),a.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function h(p){n.setupView(t,p)}const v={lightsArray:t,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:v,setupLights:S,setupLightsView:h,pushLight:s,pushShadow:c}}function Mu(e){let n=new WeakMap;function t(a,r=0){const s=n.get(a);let c;return s===void 0?(c=new Br(e),n.set(a,[c])):r>=s.length?(c=new Br(e),s.push(c)):c=s[r],c}function i(){n=new WeakMap}return{get:t,dispose:i}}const xu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bu=[new Ne(1,0,0),new Ne(-1,0,0),new Ne(0,1,0),new Ne(0,-1,0),new Ne(0,0,1),new Ne(0,0,-1)],Tu=[new Ne(0,-1,0),new Ne(0,-1,0),new Ne(0,0,1),new Ne(0,0,-1),new Ne(0,-1,0),new Ne(0,-1,0)],Gr=new $t,Kn=new Ne,Ki=new Ne;function Ru(e,n,t){let i=new no;const a=new yt,r=new yt,s=new Ft,c=new qs,S=new Ks,h={},v=t.maxTextureSize,p={[Pn]:Bt,[Bt]:Pn,[Ot]:Ot},m=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:xu,fragmentShader:Eu}),g=m.clone();g.defines.HORIZONTAL_PASS=1;const E=new li;E.setAttribute("position",new so(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Sn(E,m),l=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ei;let o=this.type;this.render=function(A,d,M){if(l.enabled===!1||l.autoUpdate===!1&&l.needsUpdate===!1||A.length===0)return;this.type===Ys&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ei);const O=e.getRenderTarget(),D=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),G=e.state;G.setBlending(On),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const q=o!==this.type;q&&d.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(j=>j.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,j=A.length;P<j;P++){const H=A[P],V=H.shadow;if(V===void 0){Ke("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const de=V.getFrameExtents();a.multiply(de),r.copy(V.mapSize),(a.x>v||a.y>v)&&(a.x>v&&(r.x=Math.floor(v/de.x),a.x=r.x*de.x,V.mapSize.x=r.x),a.y>v&&(r.y=Math.floor(v/de.y),a.y=r.y*de.y,V.mapSize.y=r.y));const Z=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||q===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ei){if(H.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Yt(a.x,a.y,{format:Hn,type:Wt,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),V.map.texture.name=H.name+".shadowMap",V.map.depthTexture=new ni(a.x,a.y,nn),V.map.depthTexture.name=H.name+".shadowMapDepth",V.map.depthTexture.format=ii,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Rn,V.map.depthTexture.magFilter=Rn}else H.isPointLight?(V.map=new _a(a.x),V.map.depthTexture=new lo(a.x,Ln)):(V.map=new Yt(a.x,a.y),V.map.depthTexture=new ni(a.x,a.y,Ln)),V.map.depthTexture.name=H.name+".shadowMap",V.map.depthTexture.format=ii,this.type===Ei?(V.map.depthTexture.compareFunction=Z?ao:ro,V.map.depthTexture.minFilter=Lt,V.map.depthTexture.magFilter=Lt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Rn,V.map.depthTexture.magFilter=Rn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==a.x||V.map.height!==a.y)&&V.map.setSize(a.x,a.y);const Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();H.isPointLight!==!0&&V.updateMatrices(H,M);const ne=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let Ee=0;Ee<Q;Ee++){const Le=V.getCamera(Ee);if(H.isPointLight){const Y=V.camera,ge=V.matrix,be=H.distance||Y.far;be!==Y.far&&(Y.far=be,Y.updateProjectionMatrix()),Kn.setFromMatrixPosition(H.matrixWorld),Y.position.copy(Kn),Ki.copy(Y.position),Ki.add(bu[Ee]),Y.up.copy(Tu[Ee]),Y.lookAt(Ki),Y.updateMatrixWorld(),ge.makeTranslation(-Kn.x,-Kn.y,-Kn.z),Gr.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Gr,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,Ee),e.clear();else{Ee===0&&(e.setRenderTarget(V.map),e.clear());const Y=V.getViewport(Ee);s.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),G.viewport(s)}i=V.getFrustum(Ee),x(d,M,Le,H,ne,this.type)}V.isPointLightShadow!==!0&&this.type===ei&&f(V,M),V.needsUpdate=!1}o=this.type,l.needsUpdate=!1,e.setRenderTarget(O,D,U)};function f(A,d){const M=n.update(C);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new Yt(a.x,a.y,{format:Hn,type:Wt}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),m.uniforms.shadow_pass.value=A.map.depthTexture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(d,null,M,m,C,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(d,null,M,g,C,null)}function T(A,d,M,O){let D=null;const U=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)D=U;else if(D=M.isPointLight===!0?S:c,e.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){const G=D.uuid,q=d.uuid;let P=h[G];P===void 0&&(P={},h[G]=P);let j=P[q];j===void 0&&(j=D.clone(),P[q]=j,d.addEventListener("dispose",R)),D=j}if(D.visible=d.visible,D.wireframe=d.wireframe,O===ei?D.side=d.shadowSide!==null?d.shadowSide:d.side:D.side=d.shadowSide!==null?d.shadowSide:p[d.side],D.alphaMap=d.alphaMap,D.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,D.map=d.map,D.clipShadows=d.clipShadows,D.clippingPlanes=d.clippingPlanes,D.clipIntersection=d.clipIntersection,D.displacementMap=d.displacementMap,D.displacementScale=d.displacementScale,D.displacementBias=d.displacementBias,D.wireframeLinewidth=d.wireframeLinewidth,D.linewidth=d.linewidth,M.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const G=e.properties.get(D);G.light=M}return D}function x(A,d,M,O,D,U){if(A.visible===!1)return;if(A.layers.test(D)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===ei)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);const P=n.update(A),j=A.material;if(Array.isArray(j)){const H=P.groups;for(let V=0,de=H.length;V<de;V++){const Z=H[V],Q=j[Z.materialIndex];if(Q&&Q.visible){const ne=T(A,Q,O,U);A.onBeforeShadow(e,A,d,M,P,ne,Z),e.renderBufferDirect(M,null,P,ne,A,Z),A.onAfterShadow(e,A,d,M,P,ne,Z)}}}else if(j.visible){const H=T(A,j,O,U);A.onBeforeShadow(e,A,d,M,P,H,null),e.renderBufferDirect(M,null,P,H,A,null),A.onAfterShadow(e,A,d,M,P,H,null)}}const q=A.children;for(let P=0,j=q.length;P<j;P++)x(q[P],d,M,O,D,U)}function R(A){A.target.removeEventListener("dispose",R);for(const M in h){const O=h[M],D=A.target.uuid;D in O&&(O[D].dispose(),delete O[D])}}}function Au(e,n){function t(){let w=!1;const K=new Ft;let k=null;const oe=new Ft(0,0,0,0);return{setMask:function(te){k!==te&&!w&&(e.colorMask(te,te,te,te),k=te)},setLocked:function(te){w=te},setClear:function(te,ae,Re,Fe,ee){ee===!0&&(te*=Fe,ae*=Fe,Re*=Fe),K.set(te,ae,Re,Fe),oe.equals(K)===!1&&(e.clearColor(te,ae,Re,Fe),oe.copy(K))},reset:function(){w=!1,k=null,oe.set(-1,0,0,0)}}}function i(){let w=!1,K=!1,k=null,oe=null,te=null;return{setReversed:function(ae){if(K!==ae){const Re=n.get("EXT_clip_control");ae?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),K=ae;const Fe=te;te=null,this.setClear(Fe)}},getReversed:function(){return K},setTest:function(ae){ae?ve(e.DEPTH_TEST):Be(e.DEPTH_TEST)},setMask:function(ae){k!==ae&&!w&&(e.depthMask(ae),k=ae)},setFunc:function(ae){if(K&&(ae=Ll[ae]),oe!==ae){switch(ae){case sl:e.depthFunc(e.NEVER);break;case ol:e.depthFunc(e.ALWAYS);break;case rl:e.depthFunc(e.LESS);break;case Fa:e.depthFunc(e.LEQUAL);break;case al:e.depthFunc(e.EQUAL);break;case il:e.depthFunc(e.GEQUAL);break;case nl:e.depthFunc(e.GREATER);break;case tl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=ae}},setLocked:function(ae){w=ae},setClear:function(ae){te!==ae&&(te=ae,K&&(ae=1-ae),e.clearDepth(ae))},reset:function(){w=!1,k=null,oe=null,te=null,K=!1}}}function a(){let w=!1,K=null,k=null,oe=null,te=null,ae=null,Re=null,Fe=null,ee=null;return{setTest:function(Ae){w||(Ae?ve(e.STENCIL_TEST):Be(e.STENCIL_TEST))},setMask:function(Ae){K!==Ae&&!w&&(e.stencilMask(Ae),K=Ae)},setFunc:function(Ae,Ie,pe){(k!==Ae||oe!==Ie||te!==pe)&&(e.stencilFunc(Ae,Ie,pe),k=Ae,oe=Ie,te=pe)},setOp:function(Ae,Ie,pe){(ae!==Ae||Re!==Ie||Fe!==pe)&&(e.stencilOp(Ae,Ie,pe),ae=Ae,Re=Ie,Fe=pe)},setLocked:function(Ae){w=Ae},setClear:function(Ae){ee!==Ae&&(e.clearStencil(Ae),ee=Ae)},reset:function(){w=!1,K=null,k=null,oe=null,te=null,ae=null,Re=null,Fe=null,ee=null}}}const r=new t,s=new i,c=new a;let S={};const h=new WeakMap;let v={},p={},m={},g=new WeakMap,E=[],C=null,l=!1,o=null,f=null,T=null,x=null,R=null,A=null,d=null,M=new et(0,0,0),O=0,D=!1,U=null,G=null,q=null,P=null,j=null;const H=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,de=0;const Z=e.getParameter(e.VERSION);Z.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=de>=1):Z.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=de>=2);let Q=null,ne={};const Ee=e.getParameter(e.SCISSOR_BOX),Le=e.getParameter(e.VIEWPORT),Y=new Ft().fromArray(Ee),ge=new Ft().fromArray(Le);function be(w,K,k,oe){const te=new Uint8Array(4),ae=e.createTexture();e.bindTexture(w,ae),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<k;Re++)w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY?e.texImage3D(K,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,te):e.texImage2D(K+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,te);return ae}const Pe={};Pe[e.TEXTURE_2D]=be(e.TEXTURE_2D,e.TEXTURE_2D,1),Pe[e.TEXTURE_CUBE_MAP]=be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[e.TEXTURE_2D_ARRAY]=be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Pe[e.TEXTURE_3D]=be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),c.setClear(0),ve(e.DEPTH_TEST),s.setFunc(Fa),Ut(!1),st(Oa),ve(e.CULL_FACE),Tt(On);function ve(w){v[w]!==!0&&(e.enable(w),v[w]=!0)}function Be(w){v[w]!==!1&&(e.disable(w),v[w]=!1)}function Dt(w,K){return m[w]!==K?(e.bindFramebuffer(w,K),m[w]=K,w===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=K),w===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=K),!0):!1}function ye(w,K){let k=E,oe=!1;if(w){k=g.get(K),k===void 0&&(k=[],g.set(K,k));const te=w.textures;if(k.length!==te.length||k[0]!==e.COLOR_ATTACHMENT0){for(let ae=0,Re=te.length;ae<Re;ae++)k[ae]=e.COLOR_ATTACHMENT0+ae;k.length=te.length,oe=!0}}else k[0]!==e.BACK&&(k[0]=e.BACK,oe=!0);oe&&e.drawBuffers(k)}function tt(w){return C!==w?(e.useProgram(w),C=w,!0):!1}const $e={[qn]:e.FUNC_ADD,[bs]:e.FUNC_SUBTRACT,[Es]:e.FUNC_REVERSE_SUBTRACT};$e[yl]=e.MIN,$e[Dl]=e.MAX;const Ge={[Bs]:e.ZERO,[Os]:e.ONE,[Fs]:e.SRC_COLOR,[Is]:e.SRC_ALPHA,[Ns]:e.SRC_ALPHA_SATURATE,[Us]:e.DST_COLOR,[Ds]:e.DST_ALPHA,[ys]:e.ONE_MINUS_SRC_COLOR,[Ls]:e.ONE_MINUS_SRC_ALPHA,[Ps]:e.ONE_MINUS_DST_COLOR,[Cs]:e.ONE_MINUS_DST_ALPHA,[ws]:e.CONSTANT_COLOR,[As]:e.ONE_MINUS_CONSTANT_COLOR,[Rs]:e.CONSTANT_ALPHA,[Ts]:e.ONE_MINUS_CONSTANT_ALPHA};function Tt(w,K,k,oe,te,ae,Re,Fe,ee,Ae){if(w===On){l===!0&&(Be(e.BLEND),l=!1);return}if(l===!1&&(ve(e.BLEND),l=!0),w!==fl){if(w!==o||Ae!==D){if((f!==qn||R!==qn)&&(e.blendEquation(e.FUNC_ADD),f=qn,R=qn),Ae)switch(w){case bi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ai:e.blendFunc(e.ONE,e.ONE);break;case Ga:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ba:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ot("WebGLState: Invalid blending: ",w);break}else switch(w){case bi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ai:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ga:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ba:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",w);break}T=null,x=null,A=null,d=null,M.set(0,0,0),O=0,o=w,D=Ae}return}te=te||K,ae=ae||k,Re=Re||oe,(K!==f||te!==R)&&(e.blendEquationSeparate($e[K],$e[te]),f=K,R=te),(k!==T||oe!==x||ae!==A||Re!==d)&&(e.blendFuncSeparate(Ge[k],Ge[oe],Ge[ae],Ge[Re]),T=k,x=oe,A=ae,d=Re),(Fe.equals(M)===!1||ee!==O)&&(e.blendColor(Fe.r,Fe.g,Fe.b,ee),M.copy(Fe),O=ee),o=w,D=!1}function _t(w,K){w.side===Ot?Be(e.CULL_FACE):ve(e.CULL_FACE);let k=w.side===Bt;K&&(k=!k),Ut(k),w.blending===bi&&w.transparent===!1?Tt(On):Tt(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),s.setFunc(w.depthFunc),s.setTest(w.depthTest),s.setMask(w.depthWrite),r.setMask(w.colorWrite);const oe=w.stencilWrite;c.setTest(oe),oe&&(c.setMask(w.stencilWriteMask),c.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),c.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),xt(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?ve(e.SAMPLE_ALPHA_TO_COVERAGE):Be(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(w){U!==w&&(w?e.frontFace(e.CW):e.frontFace(e.CCW),U=w)}function st(w){w!==ll?(ve(e.CULL_FACE),w!==G&&(w===Oa?e.cullFace(e.BACK):w===cl?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Be(e.CULL_FACE),G=w}function Zt(w){w!==q&&(V&&e.lineWidth(w),q=w)}function xt(w,K,k){w?(ve(e.POLYGON_OFFSET_FILL),(P!==K||j!==k)&&(P=K,j=k,s.getReversed()&&(K=-K,k=-k),e.polygonOffset(K,k))):Be(e.POLYGON_OFFSET_FILL)}function Gt(w){w?ve(e.SCISSOR_TEST):Be(e.SCISSOR_TEST)}function Ht(w){w===void 0&&(w=e.TEXTURE0+H-1),Q!==w&&(e.activeTexture(w),Q=w)}function kt(w,K,k){k===void 0&&(Q===null?k=e.TEXTURE0+H-1:k=Q);let oe=ne[k];oe===void 0&&(oe={type:void 0,texture:void 0},ne[k]=oe),(oe.type!==w||oe.texture!==K)&&(Q!==k&&(e.activeTexture(k),Q=k),e.bindTexture(w,K||Pe[w]),oe.type=w,oe.texture=K)}function y(){const w=ne[Q];w!==void 0&&w.type!==void 0&&(e.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function Vt(){try{e.compressedTexImage2D(...arguments)}catch(w){ot("WebGLState:",w)}}function it(){try{e.compressedTexImage3D(...arguments)}catch(w){ot("WebGLState:",w)}}function at(){try{e.texSubImage2D(...arguments)}catch(w){ot("WebGLState:",w)}}function ue(){try{e.texSubImage3D(...arguments)}catch(w){ot("WebGLState:",w)}}function gt(){try{e.compressedTexSubImage2D(...arguments)}catch(w){ot("WebGLState:",w)}}function we(){try{e.compressedTexSubImage3D(...arguments)}catch(w){ot("WebGLState:",w)}}function De(){try{e.texStorage2D(...arguments)}catch(w){ot("WebGLState:",w)}}function b(){try{e.texStorage3D(...arguments)}catch(w){ot("WebGLState:",w)}}function u(){try{e.texImage2D(...arguments)}catch(w){ot("WebGLState:",w)}}function I(){try{e.texImage3D(...arguments)}catch(w){ot("WebGLState:",w)}}function J(w){return p[w]!==void 0?p[w]:e.getParameter(w)}function $(w,K){p[w]!==K&&(e.pixelStorei(w,K),p[w]=K)}function ie(w){Y.equals(w)===!1&&(e.scissor(w.x,w.y,w.z,w.w),Y.copy(w))}function ce(w){ge.equals(w)===!1&&(e.viewport(w.x,w.y,w.z,w.w),ge.copy(w))}function z(w,K){let k=h.get(K);k===void 0&&(k=new WeakMap,h.set(K,k));let oe=k.get(w);oe===void 0&&(oe=e.getUniformBlockIndex(K,w.name),e.uniformBlockBinding(K,oe,oe),k.set(w,oe))}function X(w,K,k){const te=h.get(K).get(w);S[te]!==k&&(e.bindBufferBase(e.UNIFORM_BUFFER,te,k),S[te]=k)}function re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),v={},p={},Q=null,ne={},m={},S={},g=new WeakMap,E=[],C=null,l=!1,o=null,f=null,T=null,x=null,R=null,A=null,d=null,M=new et(0,0,0),O=0,D=!1,U=null,G=null,q=null,P=null,j=null,Y.set(0,0,e.canvas.width,e.canvas.height),ge.set(0,0,e.canvas.width,e.canvas.height),r.reset(),s.reset(),c.reset()}return{buffers:{color:r,depth:s,stencil:c},enable:ve,disable:Be,bindFramebuffer:Dt,drawBuffers:ye,useProgram:tt,setBlending:Tt,setMaterial:_t,setFlipSided:Ut,setCullFace:st,setLineWidth:Zt,setPolygonOffset:xt,setScissorTest:Gt,activeTexture:Ht,bindTexture:kt,unbindTexture:y,compressedTexImage2D:Vt,compressedTexImage3D:it,texImage2D:u,texImage3D:I,pixelStorei:$,getParameter:J,updateUBOMapping:z,uniformBlockBinding:X,texStorage2D:De,texStorage3D:b,texSubImage2D:at,texSubImage3D:ue,compressedTexSubImage2D:gt,compressedTexSubImage3D:we,scissor:ie,viewport:ce,reset:re}}function wu(e,n,t,i,a,r,s){const c=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,S=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new yt,v=new WeakMap,p=new Set;let m;const g=new WeakMap,E=new Set,C=new FinalizationRegistry(b=>E.delete(b));let l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function o(b,u){return l?new OffscreenCanvas(b,u):Tl("canvas")}function f(b,u,I){let J=1;const $=De(b);if(($.width>I||$.height>I)&&(J=I/Math.max($.width,$.height)),J<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const ie=Math.floor(J*$.width),ce=Math.floor(J*$.height);m===void 0&&(m=o(ie,ce));const z=u?o(ie,ce):m;return z.width=ie,z.height=ce,z.getContext("2d").drawImage(b,0,0,ie,ce),Ke("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ie+"x"+ce+")."),z}else return"data"in b&&Ke("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),b;return b}function T(b){return b.generateMipmaps}function x(b){e.generateMipmap(b)}function R(b){return b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?e.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(b,u,I,J,$,ie=!1){if(b!==null){if(e[b]!==void 0)return e[b];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ce;J&&(ce=n.get("EXT_texture_norm16"),ce||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=u;if(u===e.RED&&(I===e.FLOAT&&(z=e.R32F),I===e.HALF_FLOAT&&(z=e.R16F),I===e.UNSIGNED_BYTE&&(z=e.R8),I===e.UNSIGNED_SHORT&&ce&&(z=ce.R16_EXT),I===e.SHORT&&ce&&(z=ce.R16_SNORM_EXT)),u===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(z=e.R8UI),I===e.UNSIGNED_SHORT&&(z=e.R16UI),I===e.UNSIGNED_INT&&(z=e.R32UI),I===e.BYTE&&(z=e.R8I),I===e.SHORT&&(z=e.R16I),I===e.INT&&(z=e.R32I)),u===e.RG&&(I===e.FLOAT&&(z=e.RG32F),I===e.HALF_FLOAT&&(z=e.RG16F),I===e.UNSIGNED_BYTE&&(z=e.RG8),I===e.UNSIGNED_SHORT&&ce&&(z=ce.RG16_EXT),I===e.SHORT&&ce&&(z=ce.RG16_SNORM_EXT)),u===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(z=e.RG8UI),I===e.UNSIGNED_SHORT&&(z=e.RG16UI),I===e.UNSIGNED_INT&&(z=e.RG32UI),I===e.BYTE&&(z=e.RG8I),I===e.SHORT&&(z=e.RG16I),I===e.INT&&(z=e.RG32I)),u===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(z=e.RGB8UI),I===e.UNSIGNED_SHORT&&(z=e.RGB16UI),I===e.UNSIGNED_INT&&(z=e.RGB32UI),I===e.BYTE&&(z=e.RGB8I),I===e.SHORT&&(z=e.RGB16I),I===e.INT&&(z=e.RGB32I)),u===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(z=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(z=e.RGBA16UI),I===e.UNSIGNED_INT&&(z=e.RGBA32UI),I===e.BYTE&&(z=e.RGBA8I),I===e.SHORT&&(z=e.RGBA16I),I===e.INT&&(z=e.RGBA32I)),u===e.RGB&&(I===e.UNSIGNED_SHORT&&ce&&(z=ce.RGB16_EXT),I===e.SHORT&&ce&&(z=ce.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&(z=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(z=e.R11F_G11F_B10F)),u===e.RGBA){const X=ie?Mo:ft.getTransfer($);I===e.FLOAT&&(z=e.RGBA32F),I===e.HALF_FLOAT&&(z=e.RGBA16F),I===e.UNSIGNED_BYTE&&(z=X===Je?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&ce&&(z=ce.RGBA16_EXT),I===e.SHORT&&ce&&(z=ce.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&(z=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(z=e.RGB5_A1)}return(z===e.R16F||z===e.R32F||z===e.RG16F||z===e.RG32F||z===e.RGBA16F||z===e.RGBA32F)&&n.get("EXT_color_buffer_float"),z}function d(b,u){let I;return b?u===null||u===Ln||u===kn?I=e.DEPTH24_STENCIL8:u===nn?I=e.DEPTH32F_STENCIL8:u===wi&&(I=e.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):u===null||u===Ln||u===kn?I=e.DEPTH_COMPONENT24:u===nn?I=e.DEPTH_COMPONENT32F:u===wi&&(I=e.DEPTH_COMPONENT16),I}function M(b,u){return T(b)===!0||b.isFramebufferTexture&&b.minFilter!==Rn&&b.minFilter!==Lt?Math.log2(Math.max(u.width,u.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?u.mipmaps.length:1}function O(b){const u=new WeakRef(b);i.get(b).__ref=u,E.add(u),C.register(b,u,u)}function D(b){const u=i.get(b).__ref;u!==void 0&&(E.delete(u),C.unregister(u))}function U(b){q(b.target)}function G(b){P(b.target)}function q(b){b.removeEventListener("dispose",U),D(b),H(b),b.isVideoTexture&&v.delete(b),b.isHTMLTexture&&p.delete(b)}function P(b){b.removeEventListener("dispose",G),D(b),de(b)}function j(){for(const b of E){const u=b.deref();u!==void 0&&(u.isRenderTarget===!0?P(u):q(u))}E.clear(),p.clear()}function H(b){const u=i.get(b);if(u.__webglInit===void 0)return;const I=b.source,J=g.get(I);if(J){const $=J[u.__cacheKey];$.usedTimes--,$.usedTimes===0&&V(b),Object.keys(J).length===0&&g.delete(I)}i.remove(b)}function V(b){const u=i.get(b);e.deleteTexture(u.__webglTexture);const I=b.source,J=g.get(I);delete J[u.__cacheKey],s.memory.textures--}function de(b){const u=i.get(b);u.__depthDisposeCallback&&u.__depthDisposeCallback();const I=b.depthTexture;if(I&&I.renderTarget===b&&q(I),b.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(u.__webglFramebuffer[$]))for(let ie=0;ie<u.__webglFramebuffer[$].length;ie++)e.deleteFramebuffer(u.__webglFramebuffer[$][ie]);else e.deleteFramebuffer(u.__webglFramebuffer[$]);u.__webglDepthbuffer&&e.deleteRenderbuffer(u.__webglDepthbuffer[$])}else{if(Array.isArray(u.__webglFramebuffer))for(let $=0;$<u.__webglFramebuffer.length;$++)e.deleteFramebuffer(u.__webglFramebuffer[$]);else e.deleteFramebuffer(u.__webglFramebuffer);if(u.__webglDepthbuffer&&e.deleteRenderbuffer(u.__webglDepthbuffer),u.__webglMultisampledFramebuffer&&e.deleteFramebuffer(u.__webglMultisampledFramebuffer),u.__webglColorRenderbuffer)for(let $=0;$<u.__webglColorRenderbuffer.length;$++)u.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(u.__webglColorRenderbuffer[$]);u.__webglDepthRenderbuffer&&e.deleteRenderbuffer(u.__webglDepthRenderbuffer)}const J=b.textures;for(let $=0,ie=J.length;$<ie;$++){const ce=i.get(J[$]);ce.__webglTexture&&(e.deleteTexture(ce.__webglTexture),s.memory.textures--),i.remove(J[$])}i.remove(b)}let Z=0;function Q(){Z=0}function ne(){return Z}function Ee(b){Z=b}function Le(){const b=Z;return b>=a.maxTextures&&Ke("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+a.maxTextures),Z+=1,b}function Y(b){const u=[];return u.push(b.wrapS),u.push(b.wrapT),u.push(b.wrapR||0),u.push(b.magFilter),u.push(b.minFilter),u.push(b.anisotropy),u.push(b.internalFormat),u.push(b.format),u.push(b.type),u.push(b.generateMipmaps),u.push(b.mipmapsAutoUpdate),u.push(b.premultiplyAlpha),u.push(b.flipY),u.push(b.unpackAlignment),u.push(b.colorSpace),u.join()}function ge(b,u){const I=i.get(b);if(b.isVideoTexture&&gt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&I.__version!==b.version){const J=b.image;if(J===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(I,b,u);return}}else b.isExternalTexture&&(I.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+u)}function be(b,u){const I=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&I.__version!==b.version){_t(I,b,u);return}else b.isExternalTexture&&(I.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+u)}function Pe(b,u){const I=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&I.__version!==b.version){_t(I,b,u);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+u)}function ve(b,u){const I=i.get(b);if(b.version>0&&I.__version!==b.version){Ut(I,b,u);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+u)}const Be={[io]:e.REPEAT,[ea]:e.CLAMP_TO_EDGE,[Gs]:e.MIRRORED_REPEAT},Dt={[Rn]:e.NEAREST,[Hs]:e.NEAREST_MIPMAP_NEAREST,[hi]:e.NEAREST_MIPMAP_LINEAR,[Lt]:e.LINEAR,[Bi]:e.LINEAR_MIPMAP_NEAREST,[mn]:e.LINEAR_MIPMAP_LINEAR},ye={[Xs]:e.NEVER,[oo]:e.ALWAYS,[Ws]:e.LESS,[ro]:e.LEQUAL,[zs]:e.EQUAL,[ao]:e.GEQUAL,[Vs]:e.GREATER,[ks]:e.NOTEQUAL};function tt(b,u){if(u.type===nn&&n.has("OES_texture_float_linear")===!1&&(u.magFilter===Lt||u.magFilter===Bi||u.magFilter===hi||u.magFilter===mn||u.minFilter===Lt||u.minFilter===Bi||u.minFilter===hi||u.minFilter===mn)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(b,e.TEXTURE_WRAP_S,Be[u.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,Be[u.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,Be[u.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,Dt[u.magFilter]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,Dt[u.minFilter]),u.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,ye[u.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(u.magFilter===Rn||u.minFilter!==hi&&u.minFilter!==mn||u.type===nn&&n.has("OES_texture_float_linear")===!1)return;if(u.anisotropy>1||i.get(u).__currentAnisotropy){const I=n.get("EXT_texture_filter_anisotropic");e.texParameterf(b,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(u.anisotropy,a.getMaxAnisotropy())),i.get(u).__currentAnisotropy=u.anisotropy}}}function $e(b,u){let I=!1;b.__webglInit===void 0&&(b.__webglInit=!0,u.addEventListener("dispose",U),O(u));const J=u.source;let $=g.get(J);$===void 0&&($={},g.set(J,$));const ie=Y(u);if(ie!==b.__cacheKey){$[ie]===void 0&&($[ie]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,I=!0),$[ie].usedTimes++;const ce=$[b.__cacheKey];ce!==void 0&&($[b.__cacheKey].usedTimes--,ce.usedTimes===0&&V(u)),b.__cacheKey=ie,b.__webglTexture=$[ie].texture}return I}function Ge(b,u,I){return Math.floor(Math.floor(b/I)/u)}function Tt(b,u,I,J){const ie=b.updateRanges;if(ie.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,u.width,u.height,I,J,u.data);else{ie.sort((w,K)=>w.start-K.start);let ce=0;for(let w=1;w<ie.length;w++){const K=ie[ce],k=ie[w],oe=K.start+K.count,te=Ge(k.start,u.width,4),ae=Ge(K.start,u.width,4);k.start<=oe+1&&te===ae&&Ge(k.start+k.count-1,u.width,4)===te?K.count=Math.max(K.count,k.start+k.count-K.start):(++ce,ie[ce]=k)}ie.length=ce+1;const z=t.getParameter(e.UNPACK_ROW_LENGTH),X=t.getParameter(e.UNPACK_SKIP_PIXELS),re=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,u.width);for(let w=0,K=ie.length;w<K;w++){const k=ie[w],oe=Math.floor(k.start/4),te=Math.ceil(k.count/4),ae=oe%u.width,Re=Math.floor(oe/u.width),Fe=te,ee=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(e.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(e.TEXTURE_2D,0,ae,Re,Fe,ee,I,J,u.data)}b.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,z),t.pixelStorei(e.UNPACK_SKIP_PIXELS,X),t.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function _t(b,u,I){let J=e.TEXTURE_2D;(u.isDataArrayTexture||u.isCompressedArrayTexture)&&(J=e.TEXTURE_2D_ARRAY),u.isData3DTexture&&(J=e.TEXTURE_3D);const $=$e(b,u),ie=u.source;t.bindTexture(J,b.__webglTexture,e.TEXTURE0+I);const ce=i.get(ie);if(ie.version!==ce.__version||$===!0){if(t.activeTexture(e.TEXTURE0+I),(typeof ImageBitmap<"u"&&u.image instanceof ImageBitmap)===!1){const ee=ft.getPrimaries(ft.workingColorSpace),Ae=u.colorSpace===Fn?null:ft.getPrimaries(u.colorSpace),Ie=u.colorSpace===Fn||ee===Ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,u.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(e.UNPACK_ALIGNMENT,u.unpackAlignment);let X=f(u.image,!1,a.maxTextureSize);X=we(u,X);const re=r.convert(u.format,u.colorSpace),w=r.convert(u.type);let K=A(u.internalFormat,re,w,u.normalized,u.colorSpace,u.isVideoTexture);tt(J,u);let k;const oe=u.mipmaps,te=u.isVideoTexture!==!0,ae=ce.__version===void 0||$===!0,Re=ie.dataReady,Fe=M(u,X);if(u.isDepthTexture)K=d(u.format===An,u.type),ae&&(te?t.texStorage2D(e.TEXTURE_2D,1,K,X.width,X.height):t.texImage2D(e.TEXTURE_2D,0,K,X.width,X.height,0,re,w,null));else if(u.isDataTexture)if(oe.length>0){te&&ae&&t.texStorage2D(e.TEXTURE_2D,Fe,K,oe[0].width,oe[0].height);for(let ee=0,Ae=oe.length;ee<Ae;ee++)k=oe[ee],te?Re&&t.texSubImage2D(e.TEXTURE_2D,ee,0,0,k.width,k.height,re,w,k.data):t.texImage2D(e.TEXTURE_2D,ee,K,k.width,k.height,0,re,w,k.data);u.generateMipmaps=!1}else te?(ae&&t.texStorage2D(e.TEXTURE_2D,Fe,K,X.width,X.height),Re&&Tt(u,X,re,w)):t.texImage2D(e.TEXTURE_2D,0,K,X.width,X.height,0,re,w,X.data);else if(u.isCompressedTexture)if(u.isCompressedArrayTexture){te&&ae&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,K,oe[0].width,oe[0].height,X.depth);for(let ee=0,Ae=oe.length;ee<Ae;ee++)if(k=oe[ee],u.format!==_n)if(re!==null)if(te){if(Re)if(u.layerUpdates.size>0){const Ie=gr(k.width,k.height,u.format,u.type);for(const pe of u.layerUpdates){const qe=k.data.subarray(pe*Ie/k.data.BYTES_PER_ELEMENT,(pe+1)*Ie/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,pe,k.width,k.height,1,re,qe)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,k.width,k.height,X.depth,re,k.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ee,K,k.width,k.height,X.depth,0,k.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?Re&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,k.width,k.height,X.depth,re,w,k.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ee,K,k.width,k.height,X.depth,0,re,w,k.data);u.layerUpdates.size>0&&u.clearLayerUpdates()}else{te&&ae&&t.texStorage2D(e.TEXTURE_2D,Fe,K,oe[0].width,oe[0].height);for(let ee=0,Ae=oe.length;ee<Ae;ee++)k=oe[ee],u.format!==_n?re!==null?te?Re&&t.compressedTexSubImage2D(e.TEXTURE_2D,ee,0,0,k.width,k.height,re,k.data):t.compressedTexImage2D(e.TEXTURE_2D,ee,K,k.width,k.height,0,k.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?Re&&t.texSubImage2D(e.TEXTURE_2D,ee,0,0,k.width,k.height,re,w,k.data):t.texImage2D(e.TEXTURE_2D,ee,K,k.width,k.height,0,re,w,k.data)}else if(u.isDataArrayTexture)if(te){if(ae&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,K,X.width,X.height,X.depth),Re)if(u.layerUpdates.size>0){const ee=gr(X.width,X.height,u.format,u.type);for(const Ae of u.layerUpdates){const Ie=X.data.subarray(Ae*ee/X.data.BYTES_PER_ELEMENT,(Ae+1)*ee/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ae,X.width,X.height,1,re,w,Ie)}u.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,re,w,X.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,K,X.width,X.height,X.depth,0,re,w,X.data);else if(u.isData3DTexture)te?(ae&&t.texStorage3D(e.TEXTURE_3D,Fe,K,X.width,X.height,X.depth),Re&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,re,w,X.data)):t.texImage3D(e.TEXTURE_3D,0,K,X.width,X.height,X.depth,0,re,w,X.data);else if(u.isFramebufferTexture){if(ae)if(te)t.texStorage2D(e.TEXTURE_2D,Fe,K,X.width,X.height);else{let ee=X.width,Ae=X.height;for(let Ie=0;Ie<Fe;Ie++)t.texImage2D(e.TEXTURE_2D,Ie,K,ee,Ae,0,re,w,null),ee>>=1,Ae>>=1}}else if(u.isHTMLTexture){if("texElementImage2D"in e){const ee=e.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),X.parentNode!==ee){ee.appendChild(X),p.add(u),ee.onpaint=Ae=>{const Ie=Ae.changedElements;for(const pe of p)Ie.includes(pe.image)&&(pe.needsUpdate=!0)},ee.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,X);else{const Ie=e.RGBA,pe=e.RGBA,qe=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ie,pe,qe,X)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(oe.length>0){if(te&&ae){const ee=De(oe[0]);t.texStorage2D(e.TEXTURE_2D,Fe,K,ee.width,ee.height)}for(let ee=0,Ae=oe.length;ee<Ae;ee++)k=oe[ee],te?Re&&t.texSubImage2D(e.TEXTURE_2D,ee,0,0,re,w,k):t.texImage2D(e.TEXTURE_2D,ee,K,re,w,k);u.generateMipmaps=!1}else if(te){if(ae){const ee=De(X);t.texStorage2D(e.TEXTURE_2D,Fe,K,ee.width,ee.height)}Re&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,w,X)}else t.texImage2D(e.TEXTURE_2D,0,K,re,w,X);T(u)&&u.mipmapsAutoUpdate===!0&&x(J),ce.__version=ie.version,u.onUpdate&&u.onUpdate(u)}b.__version=u.version}function Ut(b,u,I){if(u.image.length!==6)return;const J=$e(b,u),$=u.source;t.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+I);const ie=i.get($);if($.version!==ie.__version||J===!0){t.activeTexture(e.TEXTURE0+I);const ce=ft.getPrimaries(ft.workingColorSpace),z=u.colorSpace===Fn?null:ft.getPrimaries(u.colorSpace),X=u.colorSpace===Fn||ce===z?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,u.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,u.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const re=u.isCompressedTexture||u.image[0].isCompressedTexture,w=u.image[0]&&u.image[0].isDataTexture,K=[];for(let pe=0;pe<6;pe++)!re&&!w?K[pe]=f(u.image[pe],!0,a.maxCubemapSize):K[pe]=w?u.image[pe].image:u.image[pe],K[pe]=we(u,K[pe]);const k=K[0],oe=r.convert(u.format,u.colorSpace),te=r.convert(u.type);let ae=A(u.internalFormat,oe,te,u.normalized,u.colorSpace);const Re=u.isVideoTexture!==!0,Fe=ie.__version===void 0||J===!0,ee=$.dataReady;let Ae=M(u,k);tt(e.TEXTURE_CUBE_MAP,u);let Ie;if(u.isDepthTexture){if(ae=d(u.format===An,u.type),Fe)if(Re)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ae,k.width,k.height);else for(let pe=0;pe<6;pe++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ae,k.width,k.height,0,oe,te,null)}else if(re){Re&&Fe&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Ae,ae,k.width,k.height);for(let pe=0;pe<6;pe++){Ie=K[pe].mipmaps;for(let qe=0;qe<Ie.length;qe++){const Et=Ie[qe];u.format!==_n?oe!==null?Re?ee&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,0,0,Et.width,Et.height,oe,Et.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,ae,Et.width,Et.height,0,Et.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,0,0,Et.width,Et.height,oe,te,Et.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,ae,Et.width,Et.height,0,oe,te,Et.data)}}}else{if(Ie=u.mipmaps,Re&&Fe){Ie.length>0&&Ae++;const pe=De(K[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Ae,ae,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(w){Re?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,K[pe].width,K[pe].height,oe,te,K[pe].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ae,K[pe].width,K[pe].height,0,oe,te,K[pe].data);for(let qe=0;qe<Ie.length;qe++){const ln=Ie[qe].image[pe].image;Re?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,0,0,ln.width,ln.height,oe,te,ln.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,ae,ln.width,ln.height,0,oe,te,ln.data)}}else{Re?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,oe,te,K[pe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ae,oe,te,K[pe]);for(let qe=0;qe<Ie.length;qe++){const Et=Ie[qe];Re?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,0,0,oe,te,Et.image[pe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,ae,oe,te,Et.image[pe])}}}T(u)&&u.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),ie.__version=$.version,u.onUpdate&&u.onUpdate(u)}b.__version=u.version}function st(b,u,I,J,$,ie){const ce=r.convert(I.format,I.colorSpace),z=r.convert(I.type),X=A(I.internalFormat,ce,z,I.normalized,I.colorSpace),re=i.get(u),w=i.get(I);if(w.__renderTarget=u,!re.__hasExternalTextures){const K=Math.max(1,u.width>>ie),k=Math.max(1,u.height>>ie);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?t.texImage3D($,ie,X,K,k,u.depth,0,ce,z,null):t.texImage2D($,ie,X,K,k,0,ce,z,null)}t.bindFramebuffer(e.FRAMEBUFFER,b),ue(u)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,J,$,w.__webglTexture,0,at(u)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,J,$,w.__webglTexture,ie),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Zt(b,u,I){if(e.bindRenderbuffer(e.RENDERBUFFER,b),u.depthBuffer){const J=u.depthTexture,$=J&&J.isDepthTexture?J.type:null,ie=d(u.stencilBuffer,$),ce=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(u)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,at(u),ie,u.width,u.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,at(u),ie,u.width,u.height):e.renderbufferStorage(e.RENDERBUFFER,ie,u.width,u.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,b)}else{const J=u.textures;for(let $=0;$<J.length;$++){const ie=J[$],ce=r.convert(ie.format,ie.colorSpace),z=r.convert(ie.type),X=A(ie.internalFormat,ce,z,ie.normalized,ie.colorSpace);ue(u)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,at(u),X,u.width,u.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,at(u),X,u.width,u.height):e.renderbufferStorage(e.RENDERBUFFER,X,u.width,u.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xt(b,u,I){const J=u.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,b),!(u.depthTexture&&u.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=i.get(u.depthTexture);$.__renderTarget=u;const ie=J?u.depthTexture.image[0]:u.depthTexture.image;(!$.__webglTexture||ie.width!==u.width||ie.height!==u.height)&&(ie.width=u.width,ie.height=u.height,u.depthTexture.needsUpdate=!0),J?ve(u.depthTexture,0):ge(u.depthTexture,0);const ce=$.__webglTexture,z=at(u),X=J?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,re=u.depthTexture.format===An?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(u.depthTexture.format===ii)ue(u)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,X,ce,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,re,X,ce,0);else if(u.depthTexture.format===An)ue(u)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,X,ce,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,re,X,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(b){const u=i.get(b),I=b.isWebGLCubeRenderTarget===!0;if(u.__boundDepthTexture!==b.depthTexture){const J=b.depthTexture;if(u.__depthDisposeCallback&&u.__depthDisposeCallback(),J){const $=()=>{delete u.__boundDepthTexture,delete u.__depthDisposeCallback,J.removeEventListener("dispose",$)};J.addEventListener("dispose",$),u.__depthDisposeCallback=$}u.__boundDepthTexture=J}if(b.depthTexture&&!u.__autoAllocateDepthBuffer)if(I)for(let J=0;J<6;J++)xt(u.__webglFramebuffer[J],b,J);else b.texture.mipmaps.length>0?xt(u.__webglFramebuffer[0],b,0):xt(u.__webglFramebuffer,b,0);else if(I){u.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer[J]),u.__webglDepthbuffer[J]===void 0)u.__webglDepthbuffer[J]=e.createRenderbuffer(),Zt(u.__webglDepthbuffer[J],b,!1);else{const $=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=u.__webglDepthbuffer[J];e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,ie)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),u.__webglDepthbuffer===void 0)u.__webglDepthbuffer=e.createRenderbuffer(),Zt(u.__webglDepthbuffer,b,!1);else{const $=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=u.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,ie)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ht(b,u,I){const J=i.get(b);u!==void 0&&st(J.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&Gt(b)}function kt(b){const u=b.texture,I=i.get(b),J=i.get(u);b.addEventListener("dispose",G),O(b);const $=b.textures,ie=b.isWebGLCubeRenderTarget===!0,ce=$.length>1;if(ce||(J.__webglTexture===void 0&&(J.__webglTexture=e.createTexture()),J.__version=u.version,s.memory.textures++),ie){I.__webglFramebuffer=[];for(let z=0;z<6;z++)if(u.mipmaps.length>0){I.__webglFramebuffer[z]=[];for(let X=0;X<u.mipmaps.length;X++)I.__webglFramebuffer[z][X]=e.createFramebuffer()}else I.__webglFramebuffer[z]=e.createFramebuffer()}else{if(u.mipmaps.length>0){I.__webglFramebuffer=[];for(let z=0;z<u.mipmaps.length;z++)I.__webglFramebuffer[z]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(ce)for(let z=0,X=$.length;z<X;z++){const re=i.get($[z]);re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture(),s.memory.textures++)}if(b.samples>0&&ue(b)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let z=0;z<$.length;z++){const X=$[z];I.__webglColorRenderbuffer[z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[z]);const re=r.convert(X.format,X.colorSpace),w=r.convert(X.type),K=A(X.internalFormat,re,w,X.normalized,X.colorSpace,b.isXRRenderTarget===!0),k=at(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,k,K,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+z,e.RENDERBUFFER,I.__webglColorRenderbuffer[z])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),Zt(I.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ie){t.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),tt(e.TEXTURE_CUBE_MAP,u);for(let z=0;z<6;z++)if(u.mipmaps.length>0)for(let X=0;X<u.mipmaps.length;X++)st(I.__webglFramebuffer[z][X],b,u,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,X);else st(I.__webglFramebuffer[z],b,u,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);T(u)?x(e.TEXTURE_CUBE_MAP):u.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,u.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let z=0,X=$.length;z<X;z++){const re=$[z],w=i.get(re);let K=e.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(K=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(K,w.__webglTexture),tt(K,re),st(I.__webglFramebuffer,b,re,e.COLOR_ATTACHMENT0+z,K,0),T(re)&&x(K)}t.unbindTexture()}else{let z=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(z=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(z,J.__webglTexture),tt(z,u),u.mipmaps.length>0)for(let X=0;X<u.mipmaps.length;X++)st(I.__webglFramebuffer[X],b,u,e.COLOR_ATTACHMENT0,z,X);else st(I.__webglFramebuffer,b,u,e.COLOR_ATTACHMENT0,z,0);T(u)?x(z):u.mipmaps.length>0&&e.texParameteri(z,e.TEXTURE_MAX_LEVEL,u.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Gt(b)}function y(b){const u=b.textures;for(let I=0,J=u.length;I<J;I++){const $=u[I];if(T($)&&$.mipmapsAutoUpdate===!0){const ie=R(b),ce=i.get($).__webglTexture;t.bindTexture(ie,ce),x(ie),t.unbindTexture()}}}const Vt=[];function it(b){if(b.samples>0){if(ue(b)===!1){const u=b.textures,I=b.width,J=b.height;let $=e.COLOR_BUFFER_BIT;const ie=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=i.get(b),z=u.length>1;if(z)for(let re=0;re<u.length;re++)t.bindFramebuffer(e.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let re=0;re<u.length;re++){if(b.resolveDepthBuffer&&(b.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ce.__webglColorRenderbuffer[re]);const w=i.get(u[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,w,0)}e.blitFramebuffer(0,0,I,J,0,0,I,J,$,e.NEAREST),S===!0&&(Vt.length=0,Vt.push(e.COLOR_ATTACHMENT0+re),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Vt.push(ie),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Vt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),z)for(let re=0;re<u.length;re++){t.bindFramebuffer(e.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,ce.__webglColorRenderbuffer[re]);const w=i.get(u[re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,w,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&S){const u=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[u])}}}function at(b){return Math.min(a.maxSamples,b.samples)}function ue(b){const u=i.get(b);return b.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&u.__useRenderToTexture!==!1}function gt(b){const u=s.render.frame;v.get(b)!==u&&(v.set(b,u),b.update())}function we(b,u){const I=b.colorSpace,J=b.format,$=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||I!==ma&&I!==Fn&&(ft.getTransfer(I)===Je?(J!==_n||$!==tn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",I)),u}function De(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(h.width=b.naturalWidth||b.width,h.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(h.width=b.displayWidth,h.height=b.displayHeight):(h.width=b.width,h.height=b.height),h}this.allocateTextureUnit=Le,this.resetTextureUnits=Q,this.getTextureUnits=ne,this.setTextureUnits=Ee,this.setTexture2D=ge,this.setTexture2DArray=be,this.setTexture3D=Pe,this.setTextureCube=ve,this.rebindTextures=Ht,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=y,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=ue,this.dispose=j}function Cu(e,n){function t(i,a=Fn){let r;const s=ft.getTransfer(a);if(i===tn)return e.UNSIGNED_BYTE;if(i===po)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ho)return e.UNSIGNED_SHORT_5_5_5_1;if(i===pl)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===hl)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ml)return e.BYTE;if(i===_l)return e.SHORT;if(i===wi)return e.UNSIGNED_SHORT;if(i===vo)return e.INT;if(i===Ln)return e.UNSIGNED_INT;if(i===nn)return e.FLOAT;if(i===Wt)return e.HALF_FLOAT;if(i===gl)return e.ALPHA;if(i===vl)return e.RGB;if(i===_n)return e.RGBA;if(i===ii)return e.DEPTH_COMPONENT;if(i===An)return e.DEPTH_STENCIL;if(i===Sl)return e.RED;if(i===uo)return e.RED_INTEGER;if(i===Hn)return e.RG;if(i===fo)return e.RG_INTEGER;if(i===co)return e.RGBA_INTEGER;if(i===ki||i===Vi||i===zi||i===Wi)if(s===Je)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ki)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ki)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vi)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zi)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ka||i===Va||i===za||i===Wa)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xa||i===qa||i===Ka||i===Ya||i===$a||i===aa||i===Za)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xa||i===qa)return s===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ka)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ya)return r.COMPRESSED_R11_EAC;if(i===$a)return r.COMPRESSED_SIGNED_R11_EAC;if(i===aa)return r.COMPRESSED_RG11_EAC;if(i===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ja||i===Qa||i===Ja||i===er||i===tr||i===nr||i===ir||i===ar||i===rr||i===or||i===sr||i===lr||i===cr||i===fr)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ja)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qa)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ja)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===er)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tr)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nr)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ir)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ar)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rr)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===or)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sr)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lr)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cr)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fr)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dr||i===ur||i===pr)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===dr)return s===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ur)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hr||i===mr||i===ra||i===_r)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===hr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_r)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Pu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lu=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class yu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new go(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Gn({vertexShader:Pu,fragmentShader:Lu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Sn(new Jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Du extends Zs{constructor(n,t){super();const i=this;let a=null,r=1,s=null,c="local-floor",S=1,h=null,v=null,p=null,m=null,g=null,E=null;const C=typeof XRWebGLBinding<"u",l=new yu,o={},f=t.getContextAttributes();let T=null,x=null;const R=[],A=[],d=new yt;let M=null,O=null;const D=new Gi;D.viewport=new Ft;const U=new Gi;U.viewport=new Ft;const G=[D,U],q=new js;let P=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ge=R[Y];return ge===void 0&&(ge=new Hi,R[Y]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Y){let ge=R[Y];return ge===void 0&&(ge=new Hi,R[Y]=ge),ge.getGripSpace()},this.getHand=function(Y){let ge=R[Y];return ge===void 0&&(ge=new Hi,R[Y]=ge),ge.getHandSpace()};function H(Y){const ge=A.indexOf(Y.inputSource);if(ge===-1)return;const be=R[ge];be!==void 0&&(be.update(Y.inputSource,Y.frame,h||s),be.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){a.removeEventListener("select",H),a.removeEventListener("selectstart",H),a.removeEventListener("selectend",H),a.removeEventListener("squeeze",H),a.removeEventListener("squeezestart",H),a.removeEventListener("squeezeend",H),a.removeEventListener("end",V),a.removeEventListener("inputsourceschange",de);for(let Y=0;Y<R.length;Y++){const ge=A[Y];ge!==null&&(A[Y]=null,R[Y].disconnect(ge))}P=null,j=null,l.reset();for(const Y in o)delete o[Y];if(n.setRenderTarget(T),g=null,m=null,p=null,a=null,x=null,Le.stop(),i.isPresenting=!1,n.setPixelRatio(M),n.setSize(d.width,d.height,!1),O!==null){const Y=O.camera;Y.fov=O.fov,Y.zoom=O.zoom,Y.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){c=Y,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||s},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return p===null&&C&&(p=new XRWebGLBinding(a,t)),p},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(T=n.getRenderTarget(),a.addEventListener("select",H),a.addEventListener("selectstart",H),a.addEventListener("selectend",H),a.addEventListener("squeeze",H),a.addEventListener("squeezestart",H),a.addEventListener("squeezeend",H),a.addEventListener("end",V),a.addEventListener("inputsourceschange",de),f.xrCompatible!==!0&&await t.makeXRCompatible(),M=n.getPixelRatio(),n.getSize(d),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Pe=null,ve=null;f.depth&&(ve=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=f.stencil?An:ii,Pe=f.stencil?kn:Ln);const Be={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};p=this.getBinding(),m=p.createProjectionLayer(Be),a.updateRenderState({layers:[m]}),n.setPixelRatio(1),n.setSize(m.textureWidth,m.textureHeight,!1),x=new Yt(m.textureWidth,m.textureHeight,{format:_n,type:tn,depthTexture:new ni(m.textureWidth,m.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:f.stencil,colorSpace:n.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const be={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(a,t,be),a.updateRenderState({baseLayer:g}),n.setPixelRatio(1),n.setSize(g.framebufferWidth,g.framebufferHeight,!1),x=new Yt(g.framebufferWidth,g.framebufferHeight,{format:_n,type:tn,colorSpace:n.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(S),h=null,s=await a.requestReferenceSpace(c),Le.setContext(a),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return l.getDepthTexture()};function de(Y){for(let ge=0;ge<Y.removed.length;ge++){const be=Y.removed[ge],Pe=A.indexOf(be);Pe>=0&&(A[Pe]=null,R[Pe].disconnect(be))}for(let ge=0;ge<Y.added.length;ge++){const be=Y.added[ge];let Pe=A.indexOf(be);if(Pe===-1){for(let Be=0;Be<R.length;Be++)if(Be>=A.length){A.push(be),Pe=Be;break}else if(A[Be]===null){A[Be]=be,Pe=Be;break}if(Pe===-1)break}const ve=R[Pe];ve&&ve.connect(be)}}function Z(Y,ge){ge===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ge.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let ge=Y.near,be=Y.far;l.texture!==null&&(l.depthNear>0&&(ge=l.depthNear),l.depthFar>0&&(be=l.depthFar)),q.near=U.near=D.near=ge,q.far=U.far=D.far=be,(P!==q.near||j!==q.far)&&(a.updateRenderState({depthNear:q.near,depthFar:q.far}),P=q.near,j=q.far),q.layers.mask=Y.layers.mask|6,D.layers.mask=q.layers.mask&-5,U.layers.mask=q.layers.mask&-3;const Pe=Y.parent,ve=q.cameras;Z(q,Pe);for(let Be=0;Be<ve.length;Be++)Z(ve[Be],Pe);q.projectionMatrix.copy(D.projectionMatrix),q.projectionMatrixInverse.copy(D.projectionMatrixInverse),O===null&&Y.isPerspectiveCamera&&(O={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,q,Pe)};function Q(Y,ge,be){be===null?Y.matrix.copy(ge.matrixWorld):(Y.matrix.copy(be.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ge.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ge.projectionMatrix),Y.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Qs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(m===null&&g===null))return S},this.setFoveation=function(Y){S=Y,m!==null&&(m.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return l.texture!==null},this.getDepthSensingMesh=function(){return l.getMesh(q)},this.getCameraTexture=function(Y){return o[Y]};let ne=null;function Ee(Y,ge){if(v=ge.getViewerPose(h||s),E=ge,v!==null){const be=v.views;g!==null&&(n.setRenderTargetFramebuffer(x,g.framebuffer),n.setRenderTarget(x));let Pe=!1;be.length!==q.cameras.length&&(q.cameras.length=0,Pe=!0);for(let ye=0;ye<be.length;ye++){const tt=be[ye];let $e=null;if(g!==null)$e=g.getViewport(tt);else{const Tt=p.getViewSubImage(m,tt);$e=Tt.viewport,ye===0&&(n.setRenderTargetTextures(x,Tt.colorTexture,Tt.depthStencilTexture),n.setRenderTarget(x))}let Ge=G[ye];Ge===void 0&&(Ge=new Gi,Ge.layers.enable(ye),Ge.viewport=new Ft,G[ye]=Ge),Ge.matrix.fromArray(tt.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(tt.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set($e.x,$e.y,$e.width,$e.height),ye===0&&(q.matrix.copy(Ge.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Pe===!0&&q.cameras.push(Ge)}const ve=a.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&C){p=i.getBinding();const ye=p.getDepthInformation(be[0]);ye&&ye.isValid&&ye.texture&&l.init(ye,a.renderState)}if(ve&&ve.includes("camera-access")&&C){n.state.unbindTexture(),p=i.getBinding();for(let ye=0;ye<be.length;ye++){const tt=be[ye].camera;if(tt){let $e=o[tt];$e||($e=new go,o[tt]=$e);const Ge=p.getCameraImage(tt);$e.sourceTexture=Ge}}}}for(let be=0;be<R.length;be++){const Pe=A[be],ve=R[be];Pe!==null&&ve!==void 0&&ve.update(Pe,ge,h||s)}ne&&ne(Y,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),E=null}const Le=new Po;Le.setAnimationLoop(Ee),this.setAnimationLoop=function(Y){ne=Y},this.dispose=function(){}}}const Uu=new $t,Go=new Ve;Go.set(-1,0,0,0,1,0,0,0,1);function Nu(e,n){function t(l,o){l.matrixAutoUpdate===!0&&l.updateMatrix(),o.value.copy(l.matrix)}function i(l,o){o.color.getRGB(l.fogColor.value,mo(e)),o.isFog?(l.fogNear.value=o.near,l.fogFar.value=o.far):o.isFogExp2&&(l.fogDensity.value=o.density)}function a(l,o,f,T,x){o.isNodeMaterial?o.uniformsNeedUpdate=!1:o.isMeshBasicMaterial?r(l,o):o.isMeshLambertMaterial?(r(l,o),o.envMap&&(l.envMapIntensity.value=o.envMapIntensity)):o.isMeshToonMaterial?(r(l,o),p(l,o)):o.isMeshPhongMaterial?(r(l,o),v(l,o),o.envMap&&(l.envMapIntensity.value=o.envMapIntensity)):o.isMeshStandardMaterial?(r(l,o),m(l,o),o.isMeshPhysicalMaterial&&g(l,o,x)):o.isMeshMatcapMaterial?(r(l,o),E(l,o)):o.isMeshDepthMaterial?r(l,o):o.isMeshDistanceMaterial?(r(l,o),C(l,o)):o.isMeshNormalMaterial?r(l,o):o.isLineBasicMaterial?(s(l,o),o.isLineDashedMaterial&&c(l,o)):o.isPointsMaterial?S(l,o,f,T):o.isSpriteMaterial?h(l,o):o.isShadowMaterial?(l.color.value.copy(o.color),l.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function r(l,o){l.opacity.value=o.opacity,o.color&&l.diffuse.value.copy(o.color),o.emissive&&l.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(l.map.value=o.map,t(o.map,l.mapTransform)),o.alphaMap&&(l.alphaMap.value=o.alphaMap,t(o.alphaMap,l.alphaMapTransform)),o.bumpMap&&(l.bumpMap.value=o.bumpMap,t(o.bumpMap,l.bumpMapTransform),l.bumpScale.value=o.bumpScale,o.side===Bt&&(l.bumpScale.value*=-1)),o.normalMap&&(l.normalMap.value=o.normalMap,t(o.normalMap,l.normalMapTransform),l.normalScale.value.copy(o.normalScale),o.side===Bt&&l.normalScale.value.negate()),o.displacementMap&&(l.displacementMap.value=o.displacementMap,t(o.displacementMap,l.displacementMapTransform),l.displacementScale.value=o.displacementScale,l.displacementBias.value=o.displacementBias),o.emissiveMap&&(l.emissiveMap.value=o.emissiveMap,t(o.emissiveMap,l.emissiveMapTransform)),o.specularMap&&(l.specularMap.value=o.specularMap,t(o.specularMap,l.specularMapTransform)),o.alphaTest>0&&(l.alphaTest.value=o.alphaTest);const f=n.get(o),T=f.envMap,x=f.envMapRotation;T&&(l.envMap.value=T,l.envMapRotation.value.setFromMatrix4(Uu.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&l.envMapRotation.value.premultiply(Go),l.reflectivity.value=o.reflectivity,l.ior.value=o.ior,l.refractionRatio.value=o.refractionRatio),o.lightMap&&(l.lightMap.value=o.lightMap,l.lightMapIntensity.value=o.lightMapIntensity,t(o.lightMap,l.lightMapTransform)),o.aoMap&&(l.aoMap.value=o.aoMap,l.aoMapIntensity.value=o.aoMapIntensity,t(o.aoMap,l.aoMapTransform))}function s(l,o){l.diffuse.value.copy(o.color),l.opacity.value=o.opacity,o.map&&(l.map.value=o.map,t(o.map,l.mapTransform))}function c(l,o){l.dashSize.value=o.dashSize,l.totalSize.value=o.dashSize+o.gapSize,l.scale.value=o.scale}function S(l,o,f,T){l.diffuse.value.copy(o.color),l.opacity.value=o.opacity,l.size.value=o.size*f,l.scale.value=T*.5,o.map&&(l.map.value=o.map,t(o.map,l.uvTransform)),o.alphaMap&&(l.alphaMap.value=o.alphaMap,t(o.alphaMap,l.alphaMapTransform)),o.alphaTest>0&&(l.alphaTest.value=o.alphaTest)}function h(l,o){l.diffuse.value.copy(o.color),l.opacity.value=o.opacity,l.rotation.value=o.rotation,o.map&&(l.map.value=o.map,t(o.map,l.mapTransform)),o.alphaMap&&(l.alphaMap.value=o.alphaMap,t(o.alphaMap,l.alphaMapTransform)),o.alphaTest>0&&(l.alphaTest.value=o.alphaTest)}function v(l,o){l.specular.value.copy(o.specular),l.shininess.value=Math.max(o.shininess,1e-4)}function p(l,o){o.gradientMap&&(l.gradientMap.value=o.gradientMap)}function m(l,o){l.metalness.value=o.metalness,o.metalnessMap&&(l.metalnessMap.value=o.metalnessMap,t(o.metalnessMap,l.metalnessMapTransform)),l.roughness.value=o.roughness,o.roughnessMap&&(l.roughnessMap.value=o.roughnessMap,t(o.roughnessMap,l.roughnessMapTransform)),o.envMap&&(l.envMapIntensity.value=o.envMapIntensity)}function g(l,o,f){l.ior.value=o.ior,o.diffuseRoughness>0&&(l.diffuseRoughness.value=o.diffuseRoughness,o.diffuseRoughnessMap&&(l.diffuseRoughnessMap.value=o.diffuseRoughnessMap,t(o.diffuseRoughnessMap,l.diffuseRoughnessMapTransform))),o.sheen>0&&(l.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),l.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(l.sheenColorMap.value=o.sheenColorMap,t(o.sheenColorMap,l.sheenColorMapTransform)),o.sheenRoughnessMap&&(l.sheenRoughnessMap.value=o.sheenRoughnessMap,t(o.sheenRoughnessMap,l.sheenRoughnessMapTransform))),o.clearcoat>0&&(l.clearcoat.value=o.clearcoat,l.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(l.clearcoatMap.value=o.clearcoatMap,t(o.clearcoatMap,l.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,t(o.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(l.clearcoatNormalMap.value=o.clearcoatNormalMap,t(o.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===Bt&&l.clearcoatNormalScale.value.negate())),o.dispersion>0&&(l.dispersion.value=o.dispersion),o.retroreflectivity>0&&(l.retroreflectivity.value=o.retroreflectivity),o.iridescence>0&&(l.iridescence.value=o.iridescence,l.iridescenceIOR.value=o.iridescenceIOR,l.iridescenceThicknessMinimum.value=o.iridescenceThicknessMinimum,l.iridescenceThicknessMaximum.value=o.iridescenceThicknessMaximum,o.iridescenceMap&&(l.iridescenceMap.value=o.iridescenceMap,t(o.iridescenceMap,l.iridescenceMapTransform)),o.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=o.iridescenceThicknessMap,t(o.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),o.transmission>0&&(l.transmission.value=o.transmission,l.transmissionSamplerMap.value=f.texture,l.transmissionSamplerSize.value.set(f.width,f.height),o.transmissionMap&&(l.transmissionMap.value=o.transmissionMap,t(o.transmissionMap,l.transmissionMapTransform)),l.thickness.value=o.thickness,o.thicknessMap&&(l.thicknessMap.value=o.thicknessMap,t(o.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=o.attenuationDistance,l.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(l.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(l.anisotropyMap.value=o.anisotropyMap,t(o.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=o.specularIntensity,l.specularColor.value.copy(o.specularColor),o.specularColorMap&&(l.specularColorMap.value=o.specularColorMap,t(o.specularColorMap,l.specularColorMapTransform)),o.specularIntensityMap&&(l.specularIntensityMap.value=o.specularIntensityMap,t(o.specularIntensityMap,l.specularIntensityMapTransform))}function E(l,o){o.matcap&&(l.matcap.value=o.matcap)}function C(l,o){const f=n.get(o).light;l.referencePosition.value.setFromMatrixPosition(f.matrixWorld),l.nearDistance.value=f.shadow.camera.near,l.farDistance.value=f.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Iu(e,n,t,i){let a={},r={};function s(f,T){const x=T.program;i.uniformBlockBinding(f,x,a[f.id])}function c(f,T){let x=a[f.id];x===void 0&&(E(f),x=S(f),a[f.id]=x,f.addEventListener("dispose",l));const R=T.program;i.updateUBOMapping(f,R);const A=n.render.frame;r[f.id]!==A&&(h(f),r[f.id]=A)}function S(f){const T=e.createBuffer(),x=f.__size,R=f.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,x,R),e.bindBuffer(e.UNIFORM_BUFFER,null),T}function h(f){const T=a[f.id],x=f.uniforms,R=f.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let A=0,d=x.length;A<d;A++){const M=x[A];if(Array.isArray(M))for(let O=0,D=M.length;O<D;O++)v(M[O],A,O,R);else v(M,A,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function v(f,T,x,R){if(m(f,T,x,R)===!0){const A=f.__offset,d=f.value;if(Array.isArray(d)){let M=0;for(let O=0;O<d.length;O++){const D=d[O],U=C(D,!0);p(D,f.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,f.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,f.__data)}}function p(f,T,x){typeof f=="number"||typeof f=="boolean"?T[x]=f:f.isMatrix3?(T[x]=f.elements[0],T[x+1]=f.elements[1],T[x+2]=f.elements[2],T[x+3]=0,T[x+4]=f.elements[3],T[x+5]=f.elements[4],T[x+6]=f.elements[5],T[x+7]=0,T[x+8]=f.elements[6],T[x+9]=f.elements[7],T[x+10]=f.elements[8],T[x+11]=0):ArrayBuffer.isView(f)?T.set(f.subarray(0,T.length-x),x):f.toArray(T,x)}function m(f,T,x,R){const A=f.value,d=T+"_"+x;if(Array.isArray(A)){R[d]===void 0&&(R[d]=[]);const M=R[d];let O=!1;for(let D=0;D<A.length;D++)g(A[D],M,D)===!0&&(O=!0);return O}return g(A,R,d)}function g(f,T,x){if(T[x]===void 0)return typeof f=="number"||typeof f=="boolean"?T[x]=f:ArrayBuffer.isView(f)?T[x]=f.slice():T[x]=f.clone(),!0;{const R=T[x];if(typeof f=="number"||typeof f=="boolean"){if(R!==f)return T[x]=f,!0}else{if(ArrayBuffer.isView(f))return!0;if(R.equals(f)===!1)return R.copy(f),!0}}return!1}function E(f){const T=f.uniforms;let x=0;const R=16;for(let d=0,M=T.length;d<M;d++){const O=Array.isArray(T[d])?T[d]:[T[d]];for(let D=0,U=O.length;D<U;D++){const G=O[D],q=Array.isArray(G.value)?G.value:[G.value],P=Array.isArray(T[d])||Array.isArray(G.value);let j=x;for(let V=0,de=q.length;V<de;V++){const Z=q[V],Q=C(Z,P),ne=x%R,Ee=ne%Q.boundary,Le=ne+Ee;x+=Ee,Le!==0&&R-Le<Q.storage&&(x+=R-Le),V===0&&(j=x),x+=Q.storage}const H=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new H((x-j)/Float32Array.BYTES_PER_ELEMENT),G.__offset=j}}const A=x%R;return A>0&&(x+=R-A),f.__size=x,f.__cache={},this}function C(f,T){const x={boundary:0,storage:0};return typeof f=="number"||typeof f=="boolean"?(x.boundary=4,x.storage=4):f.isVector2?(x.boundary=8,x.storage=8):f.isVector3||f.isColor?(x.boundary=16,x.storage=12):f.isVector4?(x.boundary=16,x.storage=16):f.isMatrix3?(x.boundary=16,x.storage=48):f.isMatrix4?(x.boundary=16,x.storage=64):f.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(f)?(x.boundary=16,x.storage=f.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",f),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function l(f){const T=f.target;T.removeEventListener("dispose",l),e.deleteBuffer(a[T.id]),delete a[T.id],delete r[T.id]}function o(){for(const f in a)e.deleteBuffer(a[f]);a={},r={}}return{bind:s,update:c,dispose:o}}const Fu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let jt=null;function Ou(){return jt===null&&(jt=new pa(Fu,16,16,Hn,Wt),jt.name="DFG_LUT",jt.minFilter=Lt,jt.magFilter=Lt,jt.wrapS=ea,jt.wrapT=ea,jt.generateMipmaps=!1,jt.needsUpdate=!0),jt}class zh{constructor(n={}){const{canvas:t=vs(),context:i=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:S=!0,preserveDrawingBuffer:h=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:g=tn}=n;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=s;const C=g,l=new Set([co,fo,uo]),o=new Set([tn,Ln,wi,kn,po,ho]),f=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const d=[],M=[];let O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=on,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let U=!1,G=null,q=null,P=null,j=null;this._outputColorSpace=to;let H=0,V=0,de=null,Z=-1,Q=null;const ne=new Ft,Ee=new Ft;let Le=null;const Y=new et(0);let ge=0,be=t.width,Pe=t.height,ve=1,Be=null,Dt=null;const ye=new Ft(0,0,be,Pe),tt=new Ft(0,0,be,Pe);let $e=!1;const Ge=new no,Tt=new Ms;let _t=!1,Ut=!1;const st=new $t,Zt=new Ne,xt=new Ft,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function kt(){return de===null?ve:1}let y=i;function Vt(_,L){return t.getContext(_,L)}let it,at,ue,gt,we,De,b,u,I,J,$,ie,ce,z,X,re,w,K,k,oe,te,ae,Re;try{const _={alpha:!0,depth:a,stencil:r,antialias:c,premultipliedAlpha:S,preserveDrawingBuffer:h,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ss}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",pe,!1),y===null){const L="webgl2";if(y=Vt(L,_),y===null)throw Vt(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(_){throw t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ot("WebGLRenderer: "+_.message),_}function Fe(){it=new kf(y),it.init(),te=new Cu(y,it),at=new Lf(y,it,n,te),ue=new Au(y,it),at.reversedDepthBuffer&&m&&ue.buffers.depth.setReversed(!0),q=y.createFramebuffer(),P=y.createFramebuffer(),j=y.createFramebuffer(),gt=new Wf(y),we=new uu,De=new wu(y,it,ue,we,at,te,gt),b=new Hf(D),u=new Xl(y),ae=new Cf(y,u),I=new Vf(y,u,gt,ae),J=new qf(y,I,u,ae,gt),K=new Xf(y,at,De),X=new yf(we),$=new du(D,b,it,at,ae,X),ie=new Nu(D,we),ce=new hu,z=new Mu(it),w=new wf(D,b,ue,J,E,S),re=new Ru(D,J,at),Re=new Iu(y,gt,at,ue),k=new Pf(y,it,gt),oe=new zf(y,it,gt),gt.programs=$.programs,D.capabilities=at,D.extensions=it,D.properties=we,D.renderLists=ce,D.shadowMap=re,D.state=ue,D.info=gt}C!==tn&&(O=new Yf(C,t.width,t.height,c,a,r));const ee=new Du(D,y);this.xr=ee,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){const _=it.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=it.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(_){_!==void 0&&(ve=_,this.setSize(be,Pe,!1))},this.getSize=function(_){return _.set(be,Pe)},this.setSize=function(_,L,B=!0){if(ee.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}be=_,Pe=L,t.width=Math.floor(_*ve),t.height=Math.floor(L*ve),B===!0&&(t.style.width=_+"px",t.style.height=L+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(be*ve,Pe*ve).floor()},this.setDrawingBufferSize=function(_,L,B){be=_,Pe=L,ve=B,t.width=Math.floor(_*B),t.height=Math.floor(L*B),this.setViewport(0,0,_,L)},this.setEffects=function(_){if(C===tn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let L=0;L<_.length;L++)if(_[L].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ne)},this.getViewport=function(_){return _.copy(ye)},this.setViewport=function(_,L,B,N){_.isVector4?ye.set(_.x,_.y,_.z,_.w):ye.set(_,L,B,N),ue.viewport(ne.copy(ye).multiplyScalar(kt()).round())},this.getScissor=function(_){return _.copy(tt)},this.setScissor=function(_,L,B,N){_.isVector4?tt.set(_.x,_.y,_.z,_.w):tt.set(_,L,B,N),ue.scissor(Ee.copy(tt).multiplyScalar(kt()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(_){ue.setScissorTest($e=_)},this.setOpaqueSort=function(_){Be=_},this.setTransparentSort=function(_){Dt=_},this.getClearColor=function(_){return _.copy(w.getClearColor())},this.setClearColor=function(){w.setClearColor(...arguments)},this.getClearAlpha=function(){return w.getClearAlpha()},this.setClearAlpha=function(){w.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,B=!0){let N=0;if(_){let F=!1;if(de!==null){const fe=de.texture.format;F=l.has(fe)}if(F){const fe=de.texture.type,Se=o.has(fe),le=w.getClearColor(),_e=w.getClearAlpha(),Te=le.r,Ue=le.g,He=le.b;Se?(f[0]=Te,f[1]=Ue,f[2]=He,f[3]=_e,y.clearBufferuiv(y.COLOR,0,f)):(T[0]=Te,T[1]=Ue,T[2]=He,T[3]=_e,y.clearBufferiv(y.COLOR,0,T))}else N|=y.COLOR_BUFFER_BIT}L&&(N|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),B&&(N|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&y.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),G=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),w.dispose(),ce.dispose(),z.dispose(),De.dispose(),we.dispose(),b.dispose(),J.dispose(),I.dispose(),ae.dispose(),Re.dispose(),$.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Ta),ee.removeEventListener("sessionend",Ra),xn.stop()};function Ae(_){_.preventDefault(),Na("WebGLRenderer: Context Lost."),U=!0}function Ie(){Na("WebGLRenderer: Context Restored."),U=!1;const _=gt.autoReset,L=re.enabled,B=re.autoUpdate,N=re.needsUpdate,F=re.type;Fe(),gt.autoReset=_,re.enabled=L,re.autoUpdate=B,re.needsUpdate=N,re.type=F}function pe(_){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function qe(_){const L=_.target;L.removeEventListener("dispose",qe),Et(L)}function Et(_){ln(_),we.remove(_)}function ln(_){const L=we.get(_).programs;L!==void 0&&(L.forEach(function(B){$.releaseProgram(B)}),_.isShaderMaterial&&$.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,B,N,F,fe){L===null&&(L=Gt);const Se=F.isMesh&&F.matrixWorld.determinantAffine()<0,le=us(_,L,B,N,F);ue.setMaterial(N,Se);let _e=B.index,Te=1;if(N.wireframe===!0){if(_e=I.getWireframeAttribute(B),_e===void 0)return;Te=2}const Ue=B.drawRange,He=B.attributes.position;let Me=Ue.start*Te,ke=(Ue.start+Ue.count)*Te;fe!==null&&(Me=Math.max(Me,fe.start*Te),ke=Math.min(ke,(fe.start+fe.count)*Te)),_e!==null?(Me=Math.max(Me,0),ke=Math.min(ke,_e.count)):He!=null&&(Me=Math.max(Me,0),ke=Math.min(ke,He.count));const mt=ke-Me;if(mt<0||mt===1/0)return;ae.setup(F,N,le,B,_e);let je,Ze=k;if(_e!==null&&(je=u.get(_e),Ze=oe,Ze.setIndex(je)),F.isMesh)N.wireframe===!0?(ue.setLineWidth(N.wireframeLinewidth*kt()),Ze.setMode(y.LINES)):Ze.setMode(y.TRIANGLES);else if(F.isLine){let At=N.linewidth;At===void 0&&(At=1),ue.setLineWidth(At*kt()),F.isLineSegments?Ze.setMode(y.LINES):F.isLineLoop?Ze.setMode(y.LINE_LOOP):Ze.setMode(y.LINE_STRIP)}else F.isPoints?Ze.setMode(y.POINTS):F.isSprite&&Ze.setMode(y.TRIANGLES);if(F.isBatchedMesh)if(it.get("WEBGL_multi_draw"))Ze.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const At=F._multiDrawStarts,xe=F._multiDrawCounts,Ct=F._multiDrawCount,Xe=_e?u.get(_e).bytesPerElement:1,En=we.get(N).currentProgram.getUniforms();for(let wt=0;wt<Ct;wt++)En.setValue(y,"_gl_DrawID",wt),Ze.render(At[wt]/Xe,xe[wt])}else if(F.isInstancedMesh)Ze.renderInstances(Me,mt,F.count);else if(B.isInstancedBufferGeometry){const At=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,xe=Math.min(B.instanceCount,At);Ze.renderInstances(Me,mt,xe)}else Ze.render(Me,mt)};function ba(_,L,B,N){G!==null&&_.isNodeMaterial&&G.setObject(N,_),_t===!0&&X.setState(_,B,!1),_.transparent===!0&&_.side===Ot&&_.forceSinglePass===!1?(_.side=Bt,_.needsUpdate=!0,Xn(_,L,N),_.side=Pn,_.needsUpdate=!0,Xn(_,L,N),_.side=Ot):Xn(_,L,N)}this.compile=function(_,L,B=null){B===null&&(B=_),G!==null&&G.renderStart(_,L,B),A=z.get(B),A.init(L),M.push(A),B.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(A.pushLight(F),F.castShadow&&A.pushShadow(F))}),_!==B&&_.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(A.pushLight(F),F.castShadow&&A.pushShadow(F))}),A.setupLights(),G!==null&&G.updateLights(A.state.lightsArray),Ut=this.localClippingEnabled,_t=X.init(this.clippingPlanes,Ut),_t===!0&&X.setGlobalState(this.clippingPlanes,L),G!==null&&re.render(A.state.shadowsArray,B,L);const N=new Set;return _.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const fe=F.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){const le=fe[Se];ba(le,B,L,F),N.add(le)}else ba(fe,B,L,F),N.add(fe)}),A=M.pop(),G!==null&&G.renderEnd(),N},this.compileAsync=function(_,L,B=null){const N=this.compile(_,L,B);return new Promise(F=>{function fe(){if(N.forEach(function(Se){const _e=we.get(Se).currentProgram;(_e===void 0||_e.isReady())&&N.delete(Se)}),N.size===0){F(_);return}setTimeout(fe,10)}it.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Fi=null;function fs(_){Fi&&Fi(_)}function Ta(){xn.stop()}function Ra(){xn.start()}const xn=new Po;xn.setAnimationLoop(fs),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(_){Fi=_,ee.setAnimationLoop(_),_===null?xn.stop():xn.start()},ee.addEventListener("sessionstart",Ta),ee.addEventListener("sessionend",Ra),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(_,L);const B=ee.enabled===!0&&ee.isPresenting===!0,N=O!==null&&(de===null||B)&&O.begin(D,de);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(L),L=ee.getCamera()),_.isScene===!0&&_.onBeforeRender(D,_,L,de),A=z.get(_,M.length),A.init(L),A.state.textureUnits=De.getTextureUnits(),M.push(A),st.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Tt.setFromArrayCamera(L):Ge.setFromProjectionMatrix(st,Ia,L.reversedDepth),Ut=this.localClippingEnabled,_t=X.init(this.clippingPlanes,Ut),R=ce.get(_,d.length),R.init(),d.push(R),this.info.render.frame++,ee.enabled===!0&&ee.isPresenting===!0){const Se=D.xr.getDepthSensingMesh();Se!==null&&Oi(Se,L,-1/0,D.sortObjects)}Oi(_,L,0,D.sortObjects),R.finish(),G!==null&&G.updateLights(A.state.lightsArray),D.sortObjects===!0&&R.sort(Be,Dt),Ht=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ht&&w.addToRenderList(R,_),this.info.autoReset===!0&&this.info.reset(),_t===!0&&X.beginShadows();const F=A.state.shadowsArray;if(re.render(F,_,L),_t===!0&&X.endShadows(),(N&&O.hasRenderPass())===!1){const Se=R.opaque,le=R.transmissive;if(A.setupLights(),L.isArrayCamera){const _e=L.cameras;if(le.length>0)for(let Te=0,Ue=_e.length;Te<Ue;Te++){const He=_e[Te];wa(Se,le,_,He)}Ht&&w.render(_);for(let Te=0,Ue=_e.length;Te<Ue;Te++){const He=_e[Te];Aa(R,_,He,He.viewport)}}else le.length>0&&wa(Se,le,_,L),Ht&&w.render(_),Aa(R,_,L)}de!==null&&V===0&&(De.updateMultisampleRenderTarget(de),De.updateRenderTargetMipmap(de)),N&&O.end(D),_.isScene===!0&&_.onAfterRender(D,_,L),ae.resetDefaultState(),Z=-1,Q=null,M.pop(),M.length>0?(A=M[M.length-1],De.setTextureUnits(A.state.textureUnits),_t===!0&&X.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,d.pop(),d.length>0?R=d[d.length-1]:R=null,G!==null&&G.renderEnd()};function Oi(_,L,B,N){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)B=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)A.pushLight(_),_.castShadow&&A.pushShadow(_);else if(_.isSprite){const Se=L.isArrayCamera?Tt:Ge;if(!_.frustumCulled||_.intersectsFrustum(Se)){N&&xt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(st);const le=J.update(_),_e=_.material;_e.visible&&R.push(_,le,_e,B,xt.z,null,L)}}else if(_.isMesh||_.isLine||_.isPoints){const Se=L.isArrayCamera?Tt:Ge;if(!_.frustumCulled||_.intersectsFrustum(Se)){const le=J.update(_),_e=_.material;if(N&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),xt.copy(_.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),xt.copy(le.boundingSphere.center)),xt.applyMatrix4(_.matrixWorld).applyMatrix4(st)),Array.isArray(_e)){const Te=le.groups;for(let Ue=0,He=Te.length;Ue<He;Ue++){const Me=Te[Ue],ke=_e[Me.materialIndex];ke&&ke.visible&&R.push(_,le,ke,B,xt.z,Me,L)}}else _e.visible&&R.push(_,le,_e,B,xt.z,null,L)}}}const fe=_.children;for(let Se=0,le=fe.length;Se<le;Se++)Oi(fe[Se],L,B,N)}function Aa(_,L,B,N){const{opaque:F,transmissive:fe,transparent:Se}=_;A.setupLightsView(B),_t===!0&&X.setGlobalState(D.clippingPlanes,B),N&&ue.viewport(ne.copy(N)),F.length>0&&ui(F,L,B),fe.length>0&&ui(fe,L,B),Se.length>0&&ui(Se,L,B),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function wa(_,L,B,N){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[N.id]===void 0){const Me=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[N.id]=new Yt(1,1,{generateMipmaps:!0,type:Me?Wt:tn,minFilter:mn,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const fe=A.state.transmissionRenderTarget[N.id],Se=N.viewport||ne;fe.setSize(Se.z*D.transmissionResolutionScale,Se.w*D.transmissionResolutionScale);const le=D.getRenderTarget(),_e=D.getActiveCubeFace(),Te=D.getActiveMipmapLevel();D.setRenderTarget(fe),D.getClearColor(Y),ge=D.getClearAlpha(),ge<1&&D.setClearColor(16777215,.5),D.clear(),Ht&&w.render(B);const Ue=D.toneMapping;D.toneMapping=on;const He=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),A.setupLightsView(N),_t===!0&&X.setGlobalState(D.clippingPlanes,N),ui(_,B,N),De.updateMultisampleRenderTarget(fe),De.updateRenderTargetMipmap(fe),it.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let ke=0,mt=L.length;ke<mt;ke++){const je=L[ke],{object:Ze,geometry:At,material:xe,group:Ct}=je;if(xe.side===Ot&&Ze.layers.test(N.layers)){const Xe=xe.side;xe.side=Bt,xe.needsUpdate=!0,Ca(Ze,B,N,At,xe,Ct),xe.side=Xe,xe.needsUpdate=!0,Me=!0}}Me===!0&&(De.updateMultisampleRenderTarget(fe),De.updateRenderTargetMipmap(fe))}D.setRenderTarget(le,_e,Te),D.setClearColor(Y,ge),He!==void 0&&(N.viewport=He),D.toneMapping=Ue}function ui(_,L,B){const N=L.isScene===!0?L.overrideMaterial:null;for(let F=0,fe=_.length;F<fe;F++){const Se=_[F],{object:le,geometry:_e,group:Te}=Se;let Ue=Se.material;Ue.allowOverride===!0&&N!==null&&(Ue=N),le.layers.test(B.layers)&&Ca(le,L,B,_e,Ue,Te)}}function Ca(_,L,B,N,F,fe){G!==null&&F.isNodeMaterial&&G.setObject(_,F),_.onBeforeRender(D,L,B,N,F,fe),_.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),F.onBeforeRender(D,L,B,N,_,fe),F.transparent===!0&&F.side===Ot&&F.forceSinglePass===!1?(F.side=Bt,F.needsUpdate=!0,D.renderBufferDirect(B,L,N,F,_,fe),F.side=Pn,F.needsUpdate=!0,D.renderBufferDirect(B,L,N,F,_,fe),F.side=Ot):D.renderBufferDirect(B,L,N,F,_,fe),_.onAfterRender(D,L,B,N,F,fe)}function Pa(_){let L=0;for(const B of _)B.texture!==null&&L++;return L}function Xn(_,L,B){L.isScene!==!0&&(L=Gt);const N=we.get(_),F=A.state.lights,fe=A.state.shadowsArray,Se=F.state.version,le=$.getParameters(_,F.state,fe,L,B,A.state.lightProbeGridArray),_e=$.getProgramCacheKey(le);let Te=N.programs;N.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,N.fog=L.fog;const Ue=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;N.envMap=b.get(_.envMap||N.environment,Ue),N.envMapRotation=N.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,Te===void 0&&(_.addEventListener("dispose",qe),Te=new Map,N.programs=Te,N.programVariants=new Map);let He=Te.get(_e);if(He!==void 0){if(N.currentProgram===He&&N.lightsStateVersion===Se)return ya(_,le),He}else le.uniforms=$.getUniforms(_),G!==null&&_.isNodeMaterial&&G.build(_,B,le),_.onBeforeCompile(le,D),He=$.acquireProgram(le,_e),Te.set(_e,He),N.uniforms=le.uniforms;const Me=N.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Me.clippingPlanes=X.uniform),ya(_,le),N.needsLights=hs(_),N.lightsStateVersion=Se,N.needsLights&&(Me.ambientLightColor.value=F.state.ambient,Me.lightProbe.value=F.state.probe,Me.sunLights.value=F.state.sun,Me.sunLightShadows.value=F.state.sunShadow,Me.directionalLights.value=F.state.directional,Me.directionalLightShadows.value=F.state.directionalShadow,Me.spotLights.value=F.state.spot,Me.spotLightShadows.value=F.state.spotShadow,Me.rectAreaLights.value=F.state.rectArea,Me.ltc_1.value=F.state.rectAreaLTC1,Me.ltc_2.value=F.state.rectAreaLTC2,Me.pointLights.value=F.state.point,Me.pointLightShadows.value=F.state.pointShadow,Me.hemisphereLights.value=F.state.hemi,Me.sunShadowMatrix.value=F.state.sunShadowMatrix,Me.sunShadowCascade.value=F.state.sunShadowCascade,Me.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Me.spotLightMatrix.value=F.state.spotLightMatrix,Me.spotLightMap.value=F.state.spotLightMap,Me.pointShadowMatrix.value=F.state.pointShadowMatrix),N.numLightProbeGrids=Pa(A.state.lightProbeGridArray),N.currentProgram=He,N.uniformsList=null,He}function ds(_,L,B,N,F){const fe=we.get(_),Se=fe.currentProgram.id+","+N+","+F;let le=fe.programVariants.get(Se);return le===void 0?(le=Xn(_,L,B),fe.programVariants.set(Se,le)):(fe.currentProgram=le,fe.uniformsList=null,fe.outputColorSpace=N,fe.toneMapping=F),le}function La(_){if(_.uniformsList===null){const L=_.currentProgram.getUniforms();_.uniformsList=Ai.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function ya(_,L){const B=we.get(_);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.batchingColor=L.batchingColor,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.instancingMorph=L.instancingMorph,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function us(_,L,B,N,F){L.isScene!==!0&&(L=Gt),De.resetTextureUnits();const fe=L.fog,Se=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?L.environment:null,le=de===null?D.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ft.workingColorSpace,_e=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Te=b.get(N.envMap||Se,_e),Ue=N.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,He=!!B.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Me=!!B.morphAttributes.position,ke=!!B.morphAttributes.normal,mt=!!B.morphAttributes.color;let je=on;N.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(je=D.toneMapping);const Ze=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,At=Ze!==void 0?Ze.length:0,xe=we.get(N),Ct=A.state.lights;if(_t===!0&&(Ut===!0||_!==Q)){const lt=_===Q&&N.id===Z;X.setState(N,_,lt)}let Xe=!1,En=!1;N.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==Ct.state.version||F.isBatchedMesh&&xe.batching===!1||!F.isBatchedMesh&&xe.batching===!0||F.isBatchedMesh&&xe.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&xe.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&xe.instancing===!1||!F.isInstancedMesh&&xe.instancing===!0||F.isSkinnedMesh&&xe.skinning===!1||!F.isSkinnedMesh&&xe.skinning===!0||F.isInstancedMesh&&xe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&xe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&xe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&xe.instancingMorph===!1&&F.morphTexture!==null||xe.envMap!==Te||N.fog===!0&&xe.fog!==fe||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==X.numPlanes||xe.numIntersection!==X.numIntersection)||xe.vertexAlphas!==Ue||xe.vertexTangents!==He||xe.morphTargets!==Me||xe.morphNormals!==ke||xe.morphColors!==mt||xe.morphTargetsCount!==At||xe.numLightProbeGrids!==Pa(A.state.lightProbeGridArray)?Xe=!0:(xe.outputColorSpace!==le||xe.toneMapping!==je)&&(En=!0):(Xe=!0,xe.__version=N.version);let wt=xe.currentProgram;(Xe===!0||En===!0)&&(wt=En===!0?ds(N,L,F,le,je):Xn(N,L,F),G&&N.isNodeMaterial&&G.onUpdateProgram(N,wt,xe));let pi=!1,cn=!1,bn=!1;const ze=wt.getUniforms(),Rt=xe.uniforms;if(ue.useProgram(wt.program)&&(pi=!0,cn=!0,bn=!0),N.id!==Z&&(Z=N.id,cn=!0),pi||Q!==_){ue.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ze.setValue(y,"projectionMatrix",_.projectionMatrix),ze.setValue(y,"viewMatrix",_.matrixWorldInverse);const bt=ze.map.cameraPosition;bt!==void 0&&bt.setValue(y,Zt.setFromMatrixPosition(_.matrixWorld)),at.logarithmicDepthBuffer&&ze.setValue(y,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&ze.setValue(y,"isOrthographic",_.isOrthographicCamera===!0),Q!==_&&(Q=_,cn=!0,bn=!0)}if(xe.needsLights&&(Ct.state.sunShadowMap.length>0&&ze.setValue(y,"sunShadowMap",Ct.state.sunShadowMap,De),Ct.state.directionalShadowMap.length>0&&ze.setValue(y,"directionalShadowMap",Ct.state.directionalShadowMap,De),Ct.state.spotShadowMap.length>0&&ze.setValue(y,"spotShadowMap",Ct.state.spotShadowMap,De),Ct.state.pointShadowMap.length>0&&ze.setValue(y,"pointShadowMap",Ct.state.pointShadowMap,De)),F.isSkinnedMesh){ze.setOptional(y,F,"bindMatrix"),ze.setOptional(y,F,"bindMatrixInverse");const lt=F.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),ze.setValue(y,"boneTexture",lt.boneTexture,De))}F.isBatchedMesh&&(ze.setOptional(y,F,"batchingTexture"),ze.setValue(y,"batchingTexture",F._matricesTexture,De),ze.setOptional(y,F,"batchingIdTexture"),ze.setValue(y,"batchingIdTexture",F._indirectTexture,De),ze.setOptional(y,F,"batchingColorTexture"),F._colorsTexture!==null&&ze.setValue(y,"batchingColorTexture",F._colorsTexture,De));const Xt=B.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&K.update(F,B,wt),(cn||xe.receiveShadow!==F.receiveShadow)&&(xe.receiveShadow=F.receiveShadow,ze.setValue(y,"receiveShadow",F.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&L.environment!==null&&(Rt.envMapIntensity.value=L.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=Ou()),cn){if(ze.setValue(y,"toneMappingExposure",D.toneMappingExposure),xe.needsLights&&ps(Rt,bn),fe&&N.fog===!0&&ie.refreshFogUniforms(Rt,fe),ie.refreshMaterialUniforms(Rt,N,ve,Pe,A.state.transmissionRenderTarget[_.id]),xe.needsLights&&xe.numLightProbeGrids>0){const lt=x;let bt=0;for(const rn of A.state.lightProbeGridArray)rn.texture!==null&&(lt.textures[bt]=rn.texture,lt.min[bt]=rn.boundingBox.min,lt.max[bt]=rn.boundingBox.max,lt.resolution[bt]=rn.resolution,bt++);for(const rn in lt)lt[rn].length=bt;Rt.probesSH.value=lt.textures,Rt.probesMin.value=lt.min,Rt.probesMax.value=lt.max,Rt.probesResolution.value=lt.resolution}Ai.upload(y,La(xe),Rt,De)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Ai.upload(y,La(xe),Rt,De),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&ze.setValue(y,"center",F.center),ze.setValue(y,"modelViewMatrix",F.modelViewMatrix),ze.setValue(y,"normalMatrix",F.normalMatrix),ze.setValue(y,"modelMatrix",F.matrixWorld),N.uniformsGroups!==void 0){const lt=N.uniformsGroups;for(let bt=0,rn=lt.length;bt<rn;bt++){const Ua=lt[bt];Re.update(Ua,wt),Re.bind(Ua,wt)}}return wt}function ps(_,L){_.ambientLightColor.needsUpdate=L,_.lightProbe.needsUpdate=L,_.sunLights.needsUpdate=L,_.sunLightShadows.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function hs(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(_,L,B){const N=we.get(_);N.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),we.get(_.texture).__webglTexture=L,we.get(_.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:B,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){const B=we.get(_);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,B=0){de=_,H=L,V=B;let N=null,F=!1,fe=!1;if(_){const le=we.get(_);if(le.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(y.FRAMEBUFFER,le.__webglFramebuffer),ne.copy(_.viewport),Ee.copy(_.scissor),Le=_.scissorTest,ue.viewport(ne),ue.scissor(Ee),ue.setScissorTest(Le),Z=-1;return}else if(le.__webglFramebuffer===void 0)De.setupRenderTarget(_);else if(le.__hasExternalTextures)De.rebindTextures(_,we.get(_.texture).__webglTexture,we.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const Ue=_.depthTexture;if(le.__boundDepthTexture!==Ue){if(Ue!==null&&we.has(Ue)&&(_.width!==Ue.image.width||_.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(_)}}const _e=_.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(fe=!0);const Te=we.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Te[L])?N=Te[L][B]:N=Te[L],F=!0):_.samples>0&&De.useMultisampledRTT(_)===!1?N=we.get(_).__webglMultisampledFramebuffer:Array.isArray(Te)?N=Te[B]:N=Te,ne.copy(_.viewport),Ee.copy(_.scissor),Le=_.scissorTest}else ne.copy(ye).multiplyScalar(ve).floor(),Ee.copy(tt).multiplyScalar(ve).floor(),Le=$e;if(B!==0&&(N=q),ue.bindFramebuffer(y.FRAMEBUFFER,N)&&ue.drawBuffers(_,N),ue.viewport(ne),ue.scissor(Ee),ue.setScissorTest(Le),F){const le=we.get(_.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+L,le.__webglTexture,B)}else if(fe){const le=L;for(let _e=0;_e<_.textures.length;_e++){const Te=we.get(_.textures[_e]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+_e,Te.__webglTexture,B,le)}}else if(_!==null&&B!==0){const le=we.get(_.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,le.__webglTexture,B)}Z=-1};function Da(_){const L=we.get(_);return(L.__readFormat!==_.format||L.__readType!==_.type)&&(L.__readFormat=_.format,L.__readType=_.type,L.__formatReadable=at.textureFormatReadable(_.format),L.__typeReadable=at.textureTypeReadable(_.type)),L}this.readRenderTargetPixels=function(_,L,B,N,F,fe,Se,le=0){if(!(_&&_.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=we.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se],Array.isArray(_e)&&(_e=_e[0])),_e){ue.bindFramebuffer(y.FRAMEBUFFER,_e);try{const Te=_.textures[le],Ue=Te.format,He=Te.type;_.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+le);const Me=Da(Te);if(Me.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-N&&B>=0&&B<=_.height-F&&y.readPixels(L,B,N,F,te.convert(Ue),te.convert(He),fe)}finally{const Te=de!==null?we.get(de).__webglFramebuffer:null;ue.bindFramebuffer(y.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(_,L,B,N,F,fe,Se,le=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=we.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se],Array.isArray(_e)&&(_e=_e[0])),_e)if(L>=0&&L<=_.width-N&&B>=0&&B<=_.height-F){ue.bindFramebuffer(y.FRAMEBUFFER,_e);const Te=_.textures[le],Ue=Te.format,He=Te.type;_.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+le);const Me=Da(Te);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,ke),y.bufferData(y.PIXEL_PACK_BUFFER,fe.byteLength,y.STREAM_READ),y.readPixels(L,B,N,F,te.convert(Ue),te.convert(He),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null);const mt=de!==null?we.get(de).__webglFramebuffer:null;ue.bindFramebuffer(y.FRAMEBUFFER,mt);const je=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await xs(y,je,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,ke),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,fe),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(ke),y.deleteSync(je),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,B=0){const N=Math.pow(2,-B),F=Math.floor(_.image.width*N),fe=Math.floor(_.image.height*N),Se=L!==null?L.x:0,le=L!==null?L.y:0;De.setTexture2D(_,0),y.copyTexSubImage2D(y.TEXTURE_2D,B,0,0,Se,le,F,fe),ue.unbindTexture()},this.copyTextureToTexture=function(_,L,B=null,N=null,F=0,fe=0){let Se,le,_e,Te,Ue,He,Me,ke,mt;const je=_.isCompressedTexture?_.mipmaps[fe]:_.image;if(B!==null)Se=B.max.x-B.min.x,le=B.max.y-B.min.y,_e=B.isBox3?B.max.z-B.min.z:1,Te=B.min.x,Ue=B.min.y,He=B.isBox3?B.min.z:0;else{const ze=Math.pow(2,-F);Se=Math.floor(je.width*ze),le=Math.floor(je.height*ze),_.isDataArrayTexture?_e=je.depth:_.isData3DTexture?_e=Math.floor(je.depth*ze):_e=1,Te=0,Ue=0,He=0}N!==null?(Me=N.x,ke=N.y,mt=N.z):(Me=0,ke=0,mt=0);const Ze=te.convert(L.format),At=te.convert(L.type);let xe;L.isData3DTexture?(De.setTexture3D(L,0),xe=y.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(De.setTexture2DArray(L,0),xe=y.TEXTURE_2D_ARRAY):(De.setTexture2D(L,0),xe=y.TEXTURE_2D),ue.activeTexture(y.TEXTURE0),ue.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,L.flipY),ue.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ue.pixelStorei(y.UNPACK_ALIGNMENT,L.unpackAlignment);const Ct=ue.getParameter(y.UNPACK_ROW_LENGTH),Xe=ue.getParameter(y.UNPACK_IMAGE_HEIGHT),En=ue.getParameter(y.UNPACK_SKIP_PIXELS),wt=ue.getParameter(y.UNPACK_SKIP_ROWS),pi=ue.getParameter(y.UNPACK_SKIP_IMAGES);ue.pixelStorei(y.UNPACK_ROW_LENGTH,je.width),ue.pixelStorei(y.UNPACK_IMAGE_HEIGHT,je.height),ue.pixelStorei(y.UNPACK_SKIP_PIXELS,Te),ue.pixelStorei(y.UNPACK_SKIP_ROWS,Ue),ue.pixelStorei(y.UNPACK_SKIP_IMAGES,He);const cn=_.isDataArrayTexture||_.isData3DTexture,bn=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){const ze=we.get(_),Rt=we.get(L),Xt=we.get(ze.__renderTarget),lt=we.get(Rt.__renderTarget);ue.bindFramebuffer(y.READ_FRAMEBUFFER,Xt.__webglFramebuffer),ue.bindFramebuffer(y.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let bt=0;bt<_e;bt++)cn&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,we.get(_).__webglTexture,F,He+bt),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,we.get(L).__webglTexture,fe,mt+bt)),y.blitFramebuffer(Te,Ue,Te+Se,Ue+le,Me,ke,Me+Se,ke+le,y.DEPTH_BUFFER_BIT,y.NEAREST);ue.bindFramebuffer(y.READ_FRAMEBUFFER,null),ue.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(F!==0||_.isRenderTargetTexture||we.has(_)){const ze=we.get(_),Rt=we.get(L);ue.bindFramebuffer(y.READ_FRAMEBUFFER,P),ue.bindFramebuffer(y.DRAW_FRAMEBUFFER,j);for(let Xt=0;Xt<_e;Xt++)cn?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,ze.__webglTexture,F,He+Xt):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,ze.__webglTexture,F),bn?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Rt.__webglTexture,fe,mt+Xt):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Rt.__webglTexture,fe),F!==0?y.blitFramebuffer(Te,Ue,Te+Se,Ue+le,Me,ke,Me+Se,ke+le,y.COLOR_BUFFER_BIT,y.NEAREST):bn?y.copyTexSubImage3D(xe,fe,Me,ke,mt+Xt,Te,Ue,Se,le):y.copyTexSubImage2D(xe,fe,Me,ke,Te,Ue,Se,le);ue.bindFramebuffer(y.READ_FRAMEBUFFER,null),ue.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else bn?_.isDataTexture||_.isData3DTexture?y.texSubImage3D(xe,fe,Me,ke,mt,Se,le,_e,Ze,At,je.data):L.isCompressedArrayTexture?y.compressedTexSubImage3D(xe,fe,Me,ke,mt,Se,le,_e,Ze,je.data):y.texSubImage3D(xe,fe,Me,ke,mt,Se,le,_e,Ze,At,je):_.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,fe,Me,ke,Se,le,Ze,At,je.data):_.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,fe,Me,ke,je.width,je.height,Ze,je.data):y.texSubImage2D(y.TEXTURE_2D,fe,Me,ke,Se,le,Ze,At,je);ue.pixelStorei(y.UNPACK_ROW_LENGTH,Ct),ue.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Xe),ue.pixelStorei(y.UNPACK_SKIP_PIXELS,En),ue.pixelStorei(y.UNPACK_SKIP_ROWS,wt),ue.pixelStorei(y.UNPACK_SKIP_IMAGES,pi),fe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&y.generateMipmap(xe),ue.unbindTexture()},this.initRenderTarget=function(_){we.get(_).__webglFramebuffer===void 0&&De.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?De.setTextureCube(_,0):_.isData3DTexture?De.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?De.setTexture2DArray(_,0):De.setTexture2D(_,0),ue.unbindTexture()},this.resetState=function(){H=0,V=0,de=null,ue.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ia}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(n),t.unpackColorSpace=ft._getUnpackColorSpace()}}const dt=16106347,fn=16773313,Yn=1476723,dn=12073253,Yi=11853034,Qt=3359828,Qe=Math.PI,$n=Qe*2,qt=(e,n,t)=>{const i=Math.max(0,Math.min(1,(t-e)/(n-e)));return i*i*(3-2*i)};function Bu(e,n,t){if(t<=0||t>=1)return;const i=qt(0,.31,t),a=1-qt(.7,1,t),r=i*a,s=Math.sin(t*Qe);function c(o,f,T,x){for(let R=0;R<o;R++){const A=f+R*$n/o;e.push(Math.cos(A)*T,0,Math.sin(A)*T,0,-A),x(R),e.pop()}}function S(o,f,T,x="shuFlag"){e.push(o,0,f,0,.24*Math.sin(t*6+f),0,T*r),e.part("tube",6304801,0,1.36,0,.065,2.72,.065),e.part("steel",dt,0,2.88,0,.15,.32,.15),e.part(x,x==="banner"?dn:x==="wuFlag"?12076070:Yn,-.52,2.13,0,1.09,.95,1.1),e.part("brass",dt,0,2.64,0,.12,.11,.12),e.pop()}function h(o,f){e.push(0,.85*r,0,0,0,f,r),e.part("plate",dt,0,0,0,.13,1.54,.88),e.part("plate",o,.04,0,0,.13,1.42,.76),e.part("brass",dt,.14,0,0,.44,.08,.44,0,0,Qe/2),e.part("steel",fn,.27,0,0,.17,.26,.17,0,0,-Qe/2),e.pop()}function v(o,f,T,x,R,A){e.push(o,f,T,0,R,x,A),e.part("bud",fn,0,.68,0,.34,1.41,.14),e.part("box",dt,0,.54,.072,.03,1.38,.025);for(let d=0;d<3;d++)e.part("bud",d?9231583:Yn,0,1.1-d*.12,.02,.26+d*.034,.11,.142);e.pop()}function p(o,f,T,x,R,A){e.push(o,f,T,0,x,R,A),e.part("tube",Qt,-.47,0,0,.067,1.9,.067,0,0,Qe/2),e.part("steel",fn,.87,0,0,.24,.83,.24,0,0,-Qe/2),e.part("cone",dn,.245,0,0,.24,.48,.24,0,0,-Qe/2),e.part("brass",dt,.48,0,0,.14,.15,.14,0,0,Qe/2),e.pop()}function m(o,f,T,x,R,A){e.push(o,f,T,0,x,R,A),e.part("box",7881763,0,0,0,1.37,.042,.042),e.part("steel",Yi,.8,0,0,.17,.37,.17,0,0,-Qe/2);for(const d of[-1,1])e.part("cloth",dn,-.64,d*.052,0,.29,.08,.05,0,0,-d*.28);e.rod(dt,-1.6,0,0,-.74,0,0,.051,"beam"),e.pop()}function g(o,f,T,x){e.push(o,.76*r,f,.64,.14,0,T*r),e.part("tube",dn,0,0,0,1.38,.9,1.38);for(const R of[-1,1])e.part("brass",dt,0,.41*R,0,1.44,.09,1.44),e.part("tube",fn,0,.48*R,0,1.33,.06,1.33),e.part("tube",6438700,R*.36,.84+x*.35,0,.095,.92,.095,0,0,-R*.53),e.part("ball",dt,R*.18,.57+x*.35,0,.2,.2,.2);e.pop()}function E(o,f,T,x,R){e.push(o,f,T,0,t*.88,0,x*r),c(R,0,.41,A=>e.part("bud",A%2?fn:15896216,0,.2,0,.83,.19,.38,0,0,.16+.78*(1-i))),e.part("lamp",dt,0,.21,0,.38,.4,.38),e.pop()}function C(o,f,T){e.part("flame",15488033,o,T*.84,f,.62*T,1.88*T,.61*T,0,t*9,.18),e.part("smoke",4930104,o-.27,1.79*T,f,.77*T,1.2*T,T)}function l(o,f,T,x){e.push(o,.58*x,f,0,T,0,x),e.part("bud",Qt,0,0,0,1.42,.56,.44),e.part("bud",Qt,.56,.34,0,.41,.95,.4,0,0,-.46),e.part("bud",Qt,.81,.61,0,.62,.34,.34),e.part("robe",dn,-.07,.46,0,.41,.65,.45),e.part("ball",Qt,-.07,.92,0,.32,.35,.32);for(const R of[-1,1])for(const A of[-1,1]){const d=.29*Math.sin(t*23+A*2+R);e.rod(Qt,R*.45,0,A*.12,R*.45+d,-.56,A*.14,.115,"tube")}p(.4,.66,.24,0,.27,.65),e.pop()}switch(n){case"仁旗":S(-.63,-.78,1.33);for(const o of[-1,1])S(.72,o*(.48+i),.71,"banner");break;case"撫軍":c(5,t*.45,2.15-t*1.46,o=>E(0,.08+.35*Math.sin(o+5*t)**2,0,.56,6));break;case"同心赴援":for(const o of[-1,1])l(t*3.6-1.9,o*(2.2-t*1.06),o*.31,r),S(-.62,o*1.68,.75);break;case"集結":c(6,.2,2.7-1.5*i,()=>h(dn,-.38*(1-i))),S(-.8,-.8,1,"banner");break;case"長坂·撫軍":for(let o=-2;o<=2;o++)E(o*.77,.08,1.7-t*3.4,.61,4+Math.abs(o));break;case"長坂·同心赴援":for(const o of[-1,1])for(let f=-1;f<=1;f++)e.push(f*1.02,0,o*1.29,0,-o*Qe/2),h(Yn,Math.sin(7*t+f)*.28),e.pop();break;case"分道策應":for(let o=-5;o<=5;o++)v(-.47,1,-.56,-o*.231*i,.28,r*(1.5-.04*Math.abs(o)));break;case"疑兵":for(let o=0;o<5;o++){const f=o*$n/5+t*.9;S(2.1*Math.cos(f),2.1*Math.sin(f),.56+.27*Math.sin(t*13+o),"banner"),e.part("smoke",8098731,Math.cos(f)*2,.42,Math.sin(f)*2,.96*r,1.41*r,s)}break;case"八陣":c(8,Qe/8,1+1.29*i,o=>{const f=qt(.02*o,.22+.04*o,t)*a;e.part("block",Qt,0,.5*f,0,.47,f,.77),e.part("plate",dt,0,1.02*f,0,.52,.056*f,.83),e.part("block",8484955,0,.07*f,0,.68,.14*f,.97);for(let T=0;T<3;T++){const x=(o&1<<T)!==0;for(const R of x?[-1,1]:[0])e.part("lamp",dt,-.257,(.34+T*.2)*f,R*.156,.045,.051*f,x?.24:.54);e.part("lamp",dt,.257,(.34+T*.2)*f,0,.045,.055*f,.54)}});break;case"引路":for(let o=0;o<7;o++)v(-1+t*3+o*.19,.12+o*.14,.75*Math.sin(t*7+o),-1.21,o*.39,.63*r);break;case"策應":for(const o of[-1,1])for(let f=0;f<5;f++)v(.16,.52,o*.83,-f*.35,o*Qe/2,r);break;case"整隊":for(let o=-1;o<=1;o++)for(let f=-1;f<=1;f++)(o||f)&&(e.part("block",Qt,o*1.16,.25*r,f*1.16,.68*r,.52*r,.68*r),e.part("steel",dt,o*1.16,.79*r,f*1.16,.31*r,.6*r,.31*r));break;case"據水斷後":p(1,2.42-1.13*i,.42,0,-Qe/2,1.14*a),c(12,0,i*2,o=>e.part("rock",7887171,0,.13+.86*s,0,.48*r,.38*r,.42*r,t*8,o));break;case"奮威":for(const o of[-1,1])g(.5,o*1.32,1,Math.abs(Math.cos(t*13+o)));break;case"萬人敵":c(9,t*.31,1.1+i,o=>p(0,1.1+.32*Math.sin(o),0,0,Qe/2-Qe*qt(.15,.63,t),.85*r));break;case"斷橋":for(let o=-4;o<=4;o++){const f=qt(.04*Math.abs(o),.76,t);e.part("box",9651238,o*.36*(1+f),.08+Math.sin(f*Qe)*(1.7-.19*Math.abs(o)),.62*Math.sin(o)*f,.32*a,.16,2.3*a,o*f*.68,0,o*f)}break;case"振旅":g(.85,1.06,1.14,Math.abs(Math.cos(t*17))),S(-1.2,-.72,1.12,"banner");break;case"斷後":for(let o=-3;o<=3;o++)p(-.48+i*2.19,.64,o*.61,0,1.27-i,r*.87);break;case"橫掃千軍":e.push(0,1.28,0,.31,qt(.11,.82,t)*5.7-2.6,.06,r),e.part("tube",Qt,.36,0,0,.1,2.84,.1,0,0,Qe/2);for(let o=0;o<9;o++)e.part("plate",o===0?dt:Yi,1.76+o*.099,.011*o*o,0,.14,.51-.047*o,.092,0,0,o*.128);e.part("cone",dn,1.39,0,0,.32,.56,.32,0,0,-Qe/2),e.pop();break;case"護纛":S(-.92,-1.11,1.13),c(7,.1,1.68,o=>h(o%2?Yn:Qt,.54*(1-i)));break;case"威震華夏":for(let o=0;o<28;o++){const f=7.5*t-o*.183,T=1.41+.36*Math.sin(f),x=(1-o/32)*r;if(e.push(T*Math.cos(f),.57+2.29*t-o*.024,T*Math.sin(f),0,-f-Qe/2,0,x),e.part("ball",Yn,0,0,0,.72,.45,.43),e.part("steel",dt,0,.26,0,.17,.27,.15,0,0,.75),e.part("ball",16309406,.04,-.14,0,.54,.21,.35),!o){e.part("ball",3241047,.22,.06,0,.86,.51,.67),e.part("bud",4824421,.65,-.03,0,.64,.26,.55),e.part("plate",dt,.57,-.2,0,.55,.075,.41);for(const R of[-1,1])e.part("lamp",dt,.4,.145,R*.287,.157,.113,.12),e.rod(fn,.74,.052,R*.17,.46,.25,R*.55,.032,"tube"),e.rod(fn,.46,.25,R*.55,-.31,.02,R*.83,.021,"tube"),e.rod(dt,0,.12,R*.16,-.35,.51,R*.44,.09,"cone")}e.pop()}break;case"回馬救援":l(1.69*Math.cos(t*$n),1.69*Math.sin(t*$n),-t*$n-Qe/2,1.19*r);break;case"突圍":for(const o of[-1,1])for(let f=0;f<3;f++)p(t*4-1.77-f*.63,.74+f*.19,o*(.36+f*.53),-o*.31,.08,.85*r);break;case"龍膽":for(let o=-2;o<=2;o++){const f=Math.sin(Qe*qt((o+2)*.092,.51+(o+2)*.092,t));p(.67+1.52*f,1.26+o*.26,o*.47,-o*.14,.14*o,.9*r)}break;case"護衛":c(4,Qe/4+i*.3,1.54,()=>{h(Yi,.1),p(.15,1.59,0,0,1.22,.68*r)});break;case"回馬":for(const o of[-1,1])l(o*(1.88-i),o*1.22,o*Qe*i,.91*r);break;case"破圍":c(6,.13,1.88*i,()=>p(0,1,0,0,Qe/2*(1-i),r));break;case"百騎夜襲":for(let o=-1;o<=1;o++)l(5*t-2.11-.55*Math.abs(o),o*1.44,0,1.02*r);break;case"銜枚":for(const o of[-1,1]){for(let f=0;f<11;f++){const T=f*.29-1.4+i;e.part("ring",dt,T,.56+.34*Math.sin(t*9+f*.59),o*1.25,.38*r,1,.32*r,f%2*Qe/2)}e.part("brass",dt,1.48+i,.54,o*1.25,.37*r,.47*r,.37*r)}break;case"破營":for(let o=-3;o<=3;o++){const f=qt(.052*(o+3),.64+.03*o,t);e.part("tube",8406053,1.17+f*.64,.9*r,o*.56,.31*r,1.8*r,.31*r,o*f*.18,0,-f*1.12),C(1.1,o*.56,f*a)}break;case"連珠矢":for(let o=0;o<3;o++){const f=qt(.118*o,.72+.118*o,t);m(.28+2.96*f,1.63+.23*o-.33*f,.42*(o-1),0,-.07,r)}break;case"堅守":c(12,0,1.72,o=>e.part("tube",o%2?7423284:11633999,0,.56*r,0,.22,1.54*r,.22,0,0,-.42));for(let o=-2;o<=2;o++)m(1.55,.97,o*.49,0,.59,.62*r);break;case"箭雨":for(let o=0;o<22;o++){const f=qt(.025*o,.42+.025*o,t),T=o*2.4,x=1.24+o%3*.46;f>0&&m(Math.cos(T)*x-(1-f)*1.41,4.4-3.74*f,Math.sin(T)*x,0,-1.23,a*.79)}break;case"行醫":E(.18,.13,0,2.27,12),c(7,t*.42,1.54,o=>e.part("bud",8638306,0,.13+t*(o%3+.6),0,.42*r,.084,.21*r,t*8,o));break;case"麻沸散":e.push(-.78,1.74+i*.44,-.56,0,0,-1.8*i,r),e.part("ball",14916148,0,0,0,.87,.91,.87),e.part("ball",16758616,0,.57,0,.62,.59,.62),e.part("tube",dn,0,.89,0,.22,.27,.22),e.pop();for(let o=0;o<12;o++)e.part("smoke",8505262,Math.sin(o)*i*1.44,1.42*i+Math.sin(o*13)*.5,Math.cos(o)*1.4,r,1.68*r,r);break;case"急救":c(9,.36,2.51-1.41*i,o=>{const f=2.7-qt(o*.04,.47+o*.04,t)*2.01;e.part("steel",fn,0,f,0,.067,1.18*r,.067,0,0,Qe),e.part("brass",dt,0,f+.68*r,0,.113,.38*r,.113)}),E(.23,.16,.73,r,8);break;default:return n}}function Gu(){const e=[],n=[],t=[];for(let r=0;r<=34;r++){const s=r/34,c=(s-.5)*2.46,S=Math.sin(s*Math.PI)**.61;for(let h=0;h<4;h++){const v=.5-(3-h)*.031*(.12+S);e.push(Math.cos(c)*v,.16*Math.sin(2.6*s-1.3)+.007*h,Math.sin(c)*v);const p=h===2?1.48:1;n.push(p,p,p,[0,.17,.93,0][h]*S);const m=r*4+h;r&&h&&t.push(m-5,m-4,m,m-5,m,m-1)}}const a=new li;return a.setAttribute("position",new sn(e,3)),a.setAttribute("color",new sn(n,4)),a.setIndex(t),a}function Hu(){const e=new Mn({transparent:!0,depthWrite:!1,blending:ai,toneMapped:!1});return e.onBeforeCompile=n=>{const t=`varying vec2 brushCoord;
`;n.vertexShader=t+n.vertexShader.replace("#include <project_vertex>",`
      mat4 frame=modelViewMatrix*instanceMatrix;
      vec2 side=vec2(frame[1].y,-frame[1].x);
      side/=max(length(side),0.00001);
      vec4 mvPosition=frame[3]+frame[1]*position.y;
      mvPosition.xy+=side*length(frame[0].xyz)*position.x*4.0;
      gl_Position=projectionMatrix*mvPosition;
      brushCoord=position.xy*2.0;
    `),n.fragmentShader=t+n.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float across=abs(brushCoord.x);
      float core=1.0-smoothstep(.025,.19,across);
      float halo=pow(1.0-min(across,1.0),2.6);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),core*.36);
      float end=abs(brushCoord.y);
      diffuseColor.a=core*.58*(1.0-smoothstep(.79,1.,end))+halo*.39*(1.0-smoothstep(.23,1.,end));
    `)},e}const vi=16760900,un=16774855,$i=12446463,Si=5898193,Hr=2*Math.PI;function pn(e,n,t){if(t<=0||t>=1)return;const i=1-t,a=Math.sin(Math.PI*t),r=1-i**3,s=Math.min(1,a*1.87),c=p=>Math.floor(s*(p>>16))<<16|Math.floor(s*(p>>8&255))<<8|Math.floor(s*(p&255)),S=(p,m,g,E,C=0,l=1)=>{e.part("stroke",c(p),0,E,0,g*l,g*.35,g,C,m,C*.57)},h=(p,m,g,E,C)=>{e.part("lamp",p,m,g,E,C,C*1.75,C)};if(n==="liu"){for(let p=0;p<3;p++)S(p===0?un:vi,Hr*p/3+t*3,1.22+r*1.96,.137+t*.33,.03);for(let p=0;p<22;p++){const m=p*2.4+t*.76,g=(.53+.63*r)*(1+.29*Math.cos(7*p)),E=.11+t*(.69+1.11*Math.sin(p*17.1)**2);h(p%3?vi:un,g*Math.cos(m),E,g*Math.sin(m),a*.045)}}else if(n==="liang")for(const p of[-1,1]){e.push(.14+t*.48,.11+t*.48,p*(r*1.34-.063),.06*p,.36*p);for(let m=0;m<3;m++){const g=p*(-1.56+t*4.02+m*.54);S(m===2?un:9366262,g,1.432+.69*r-m*.233,.034+m*.178,p*.21)}for(let m=0;m<9;m++){const g=p*(m*2.4+t*4.32),E=.388+m*.074;e.part("bud",m%2?11785325:un,E*Math.cos(g),(.57+.23*Math.sin(m))*r,E*Math.sin(g),.194*a,.022,.083*a,m+t*9,g,t*5)}e.pop()}else if(n==="guan"){const p=r*6.235-.745;for(let m=0;m<3;m++)S([16769694,Si,3258766][m],p-.33*m,2.1+1.33*r-m*.178,1.1-m*.11,.28);for(let m=0;m<14;m++){const g=p-.612-m*.119,E=1.16+r*(.43+.21*Math.sin(m));h(un,Math.cos(g)*E,.876+.315*Math.cos(g*3),Math.sin(g)*E,a*.039)}}else if(n==="zhang"){for(let p=0;p<19;p++){const m=p*Hr/19,g=(.76+1.32*r)*(1+.083*Math.cos(p*6.78)),E=.31+t*.58;e.part("smoke",p%3?13938037:10847842,Math.cos(m)*g,.13+t*.26,Math.sin(m)*g,E,E*.77,a*1.44);const C=.125+Math.max(0,t*(2.63-4.2*t))*(1+.6*Math.sin(p));e.part("bud",9990229,g*Math.cos(m),C,g*Math.sin(m),a*.123,a*.087,a*.11,p,t*7)}for(let p=0;p<3;p++)S(16758875,p*2.095,1.2+3.27*r,.15)}else if(n==="zhao")for(const p of[-1,1]){S(p>0?$i:un,t*4.72+p*1.574,1.41+1.54*r,.758,.694*p);for(let m=0;m<10;m++){const g=t*4.72+p*1.574-.61*m/10,E=.7+.74*r;h($i,Math.cos(g)*E,.84+.7*Math.sin(g),Math.sin(g)*E,.042*a)}}else if(n==="huang")for(let p=-2;p<=2;p++){const m=p*.278,g=.52+r*1.17;e.rod(un,.57*Math.cos(m),1.42,.57*Math.sin(m),g*Math.cos(m),1.42+a*.348,g*Math.sin(m),.021*a,"beam")}else if(n==="gan"){for(let p=0;p<4;p++){const m=p*1.57-2.9*t;S(p%2?16743998:vi,m,1.55+1.64*r,.16+.64*t,-.178)}for(let p=0;p<21;p++){const m=p*2.4+t*.97,g=.481+t*(.34+Math.sin(p)**2);h(p%2?16351273:un,g*Math.cos(m),.147+2.43*t*(.68+.3*Math.cos(p)),g*Math.sin(m),a*.046)}}else if(n==="hua"){for(let p=0;p<27;p++){const m=p*2.402+t*2.49,g=(.41+.57*a)*(1+.52*Math.cos(p*13.44)),E=.178+t*(1.31+.835*Math.sin(p*2.71)**2);p%2?h(Si,Math.cos(m)*g,E,Math.sin(m)*g,.051*a):e.part("bud",p%3?8633127:13952845,Math.cos(m)*g,E,Math.sin(m)*g,.213*a,.028,.089*a,m*2,m,.82)}for(const p of[-1,1])S(Si,p*1.57+t*4.5,2.24,.108+.433*t)}const v=n==="gan"||n==="zhang"?16748086:n==="liu"||n==="huang"?vi:n==="hua"||n==="guan"?Si:$i;e.part("glow",v,0,.04,0,2.53*a,1,2.53*a)}const nt=16764514,ht=16775902,vt=9690879,ut=6356947,Nt=16740409,Un=12955647,Zi=Math.PI*2;function Wh(e,n,t){if(t<=0||t>=1)return;Bu(e,n,t);const i=1-(1-t)**3,a=Math.sin(t*Math.PI),r=Math.min(1,2*a),s=(l,o,f,T,x,R,A,d=.05)=>e.rod(l,o,f,T,x,R,A,d*r,"beam");function c(l,o,f,T){for(let x=0;x<l;x++){const R=o+x*Zi/l;T(f*Math.cos(R),f*Math.sin(R),x,R)}}function S(l,o,f=.09){e.part("ring",l,0,f,0,2*o*r,1,2*o*r)}function h(l,o,f,T,x){e.part("stroke",l,0,T,0,x*r,.54*x*r,x*r,f,o)}function v(l,o,f,T,x){c(o,x,f,(R,A,d)=>{const M=T+.17*Math.sin(3*d+t*9);s(l,R,M-.11*a,A,R,M+.11*a,A,.085)})}function p(l,o,f,T,x){for(const R of[-1,1])s(l,o-x,f,T+x*R,o,f,T,.09)}function m(l,o,f,T,x){c(o,x,f,(R,A,d,M)=>{e.push(R,.1,A,0,-M);const O=T*a*(d%2?.8:1);for(const D of[-1,1])s(l,0,0,0,0,O*.32,D*.32),s(l,0,O*.32,D*.32,0,O*.88,D*.32),s(l,0,O*.88,D*.32,0,O,0);s(ht,0,O*.22,0,0,O*.86,0),e.pop()})}function g(l,o,f,T){s(ht,o,.07,f,o,T,f);for(let x=0;x<6;x++){const R=T-x*.069*r;s(l,o,R,f,o-.64*r+x*.05,R-.07,f+.14*Math.sin(t*10+x*.3),.082)}}function E(l,o,f,T){c(o,.14,T,(x,R,A)=>{const d=.74+.17*Math.sin(A*13);s(l,x*d,f,R*d,x,f+.4*a*Math.sin(A*3),R,.085)})}let C=nt;switch(n){case"仁旗":return pn(e,"liu",t);case"分道策應":return pn(e,"liang",t);case"據水斷後":return pn(e,"zhang",t);case"橫掃千軍":return pn(e,"guan",t);case"回馬救援":return pn(e,"zhao",t);case"百騎夜襲":return pn(e,"gan",t);case"連珠矢":return pn(e,"huang",t);case"行醫":return pn(e,"hua",t);case"撫軍":C=ut,c(10,t,1.17*i,(l,o,f,T)=>{e.part("bud",f%2?ut:nt,l,.15+t*.74,o,1.17*a,.09*r,.34*r,0,-T,.27+t)}),v(ht,10,1.42*i,.38+1.4*t,t);break;case"同心赴援":for(const l of[-1,1])e.push(.48*i,0,l*.7*i),S(l>0?nt:ut,1.05,.23),g(l>0?nt:ut,.47,l*.45,2.03*i),e.pop();p(ht,2*i,.18,0,.8);break;case"疑兵":C=Un,c(5,1.2*t,1.07+i,(l,o,f)=>{const T=1.27+.34*Math.sin(f*3+t*8);g(Un,l,o,T*r),e.part("smoke",9996468,l,.37,o,1.39,1.52,a*1.65)});break;case"八陣":C=vt,c(8,.38+t*.53,1.52*i,(l,o,f,T)=>{const x=T+Zi/8;s(vt,l,.09,o,Math.cos(x)*1.52*i,.09,Math.sin(x)*1.52*i),e.push(l,.11,o,0,-T);for(let R=0;R<3;R++){const A=R*.148+.15;if(f&1<<R)s(ht,A,0,-.32,A,0,.32,.072);else for(const d of[-1,1])s(nt,A,0,d*.32,A,0,d*.07,.072)}e.pop()}),S(vt,1.18*i);break;case"奮威":C=Nt;for(let l=0;l<3;l++){const o=Math.max(0,t*1.46-l*.23);o<1&&S(l===1?Nt:nt,2.04*Math.sin(Math.PI*o*.75),.1+o*.8)}E(nt,12,.22,2*i);break;case"萬人敵":C=Nt;for(let l=0;l<3;l++)h(l===2?ht:Nt,l*2.09-5*i,.88,.87,3.7-l*.31);E(Nt,18,.6,2.53*i);break;case"護纛":C=ut,g(nt,-.66,0,2.74*i),m(ut,6,1.46,1.14,.57);break;case"威震華夏":C=ut;for(const l of[-1,1])h(l>0?ut:nt,Math.PI/2+l*.23,1.27*l,1.97-1.42*i,4.5);S(nt,2.3*i),v(ut,17,2.2*i,.14+a*.82,t);break;case"突圍":C=vt;for(let l=0;l<4;l++)p(l%2?vt:ht,2.57*i-.53*l,.19+l*.18,0,1.08-.11*l);for(const l of[-1,1])s(vt,-1,.4,l*1.14,2.26*i,.25,l*.66,.1);break;case"龍膽":C=vt;for(let l=0;l<54;l++){const o=9*t-l*.18,f=.75+l*.015,T=2.43-l*.041,x=o-.196;if(s(vt,f*Math.cos(o),T,f*Math.sin(o),(f+.016)*Math.cos(x),T-.045,(f+.016)*Math.sin(x),(.089-l*.0012)*Math.min(1,.13+l*.32)),l%2===0){const R=.17*Math.sin(o*4+t*9);s(ht,(f+.14)*Math.cos(o),T+R,(f+.14)*Math.sin(o),(f+.155)*Math.cos(x),T+R-.05,(f+.155)*Math.sin(x),.028)}}E(ht,9,.8,2.2*i);break;case"銜枚":C=Un;for(let l=0;l<12;l++){const o=(l%2?-1:1)*(.68+l*.073),f=3.4*t-1.32+.39*Math.sin(7*l);s(l%3?Un:vt,f-1.12*a,.18,o,f,.1+l*.061,o,.038)}h(Un,3.14,0,.29,2.7);break;case"破營":C=Nt,c(14,0,.76+1.27*i,(l,o,f,T)=>{const x=.22+a*(1+.4*Math.cos(7*f));e.part("trim",f%3?Nt:nt,l,x,o,.068*r,.74*r,.072*r,f+t*5,T,t*6),s(nt,l*.71,.16,o*.71,l,x,o,.035)}),S(Nt,1.9*i);break;case"堅守":m(nt,8,1.36*i,.9,t*.31),S(ht,1.47*i);break;case"箭雨":c(23,0,1,(l,o,f)=>{const T=Math.min(1,Math.max(0,(t-f%6*.086)*2.48));if(!T)return;const x=.83+f%4*.4,R=.1+3.4*(1-T),A=l*x,d=o*x;e.rod(12419383,A-.31*r,R+.75*r,d,A,R,d,.088*r,"arrow"),s(f%3?nt:ht,A-.29*r,R+.7*r,d,A-.56*r,R+1.35*r,d,.042),T<1&&s(ht,A,R,d,A-.09*r,R+.21*r,d,.062),T===1&&e.part("glow",nt,l*x,.06,o*x,.69*r,1,.69*r)});break;case"麻沸散":C=Un,c(11,-2*t,1.48*i,(l,o,f)=>{e.part("smoke",f%2?9612198:12101836,l,.19+i*.44,o,1.17,.83,a*1.41)}),v(ut,24,1.47,.25+t,-t*2);break;case"急救":C=ut,c(3,t*1.86,1.5-.36*i,(l,o)=>{e.push(l,.25+t*1.42,o,0,-t*2),s(ut,-.31,0,0,.31,0,0,.127),s(ht,0,-.31,0,0,.31,0,.127),e.part("ring",ut,0,0,0,.98*r,1,.98*r,1.57),e.pop()});break;case"集結":c(6,.53,2.32-1.56*i,(l,o,f,T)=>{e.push(l,.16,o,0,Math.PI-T),p(f%2?nt:ht,0,0,0,.51*r),e.pop()}),S(nt,1.84-.99*i);break;case"長坂·撫軍":C=ut;for(let l=0;l<3;l++)S(l===1?ut:nt,.76+i*.92-l*.19,.11+t*(.53+l*.59));v(ht,14,1.06,1.91*t,-t);break;case"長坂·同心赴援":for(const l of[-1,1])h(l>0?nt:vt,l*(1.07+i*2.2),l*.33,.62,3.8),p(ht,i*1.82,.36,l*.86,.45);g(nt,-.62,0,2.37*i);break;case"引路":C=ut;for(let l=0;l<8;l++){const o=-1.28+l*.54,f=.19+.23*Math.sin(t*8-l*.67);p(l%2?ut:ht,o,f+.1,.43*Math.sin(o*1.8),.32*r)}v(nt,8,1.13,1.75*t,t*2);break;case"策應":C=vt;for(const l of[-1,1]){e.push(0,0,0,0,.28*l);for(let o=0;o<7;o++){const f=.34+o*.21;s(o%2?vt:ht,0,.35,.34*l,1.7*i*Math.cos(f),.33+i*Math.sin(f),l*(.63+1.18*Math.sin(f)),.12)}e.pop()}break;case"整隊":C=ut;for(let l=-2;l<=2;l++)for(let o=-2;o<=2;o++){if(!l&&!o)continue;const f=l*.65+.53*(1-i)*Math.cos(o*14),T=o*.65+.74*(1-i)*Math.sin(l*9);e.part("trim",o===0?ht:ut,f,.14+t*.48,T,.25*r,.055,.25*r,0,Zi*i)}break;case"斷橋":C=Nt;for(let l=-4;l<=4;l++){const o=Math.max(0,(t-.23)*1.3),f=l<0?-1:1;e.part("trim",l%2?nt:13071157,l*.34+f*o,.24+a*.73/(1+Math.abs(l)),0,.28*r,.11*r,1.69*r,o*l,o,f*o*3)}h(Nt,1.51,1.43,1.77-1.5*i,3.4);break;case"振旅":for(let l=-1;l<=1;l++)g(l?Nt:nt,-.51,l*1.03,Math.max(.09,2.62*i-.54*Math.abs(l)));S(nt,1.83*i);break;case"斷後":C=Nt;for(let l=-4;l<=4;l++){const o=.97+i*1.22-.09*l*l;s(l%2?Nt:nt,o,.11,l*.44,o+.53,.15+a*(1.54-.19*Math.abs(l)),l*.5,.14)}h(Nt,0,0,.17,4.22*i);break;case"護衛":C=vt,m(vt,3,1.39,1.69,3.64*t);for(let l=0;l<3;l++)h(l?vt:ht,l*2.09-3.64*t,0,.35,3.15);break;case"回馬":C=ut,h(ut,-5.75*i,0,.25+t,3.2);for(let l=0;l<17;l++){const o=5.75*i-l*.18,f=Math.cos(o)*1.31,T=Math.sin(o)*1.31;s(l%2?vt:ut,f,.08,T,f,(.16+1.47*t)*(1-l/22),T,.061)}break;case"破圍":C=vt,c(8,.41,2.39*i,(l,o,f,T)=>{s(f%2?ht:vt,.36*l,.48,.36*o,l,.71,o,.082),e.push(l,.71,o,0,-T),p(vt,0,0,0,.27*r),e.pop()});break;default:return n}e.part("glow",C,0,.055,0,2.82*a,1,2.82*a)}const ku={jacket:[8,3,3.13],hem:[8,3,4.1],puttees:[8,1,.81],mallet:[7,1,.88],axe:[7,1,.88],cuirass:[1,4,.106,4.95],pauldron:[1,3,1.32,-.527],kilt:[1,3,1.29],chanfron:[1,-.115,.119],cloak:[2,-.068,.071],courtCoat:[2,3,.067],gown:[2,4,.074],lining:[2,3,.076],lapels:[2,-.074,.079],scarf:[2,3,.101],tunicSleeve:[2,2,.81],wideSleeve:[2,2,.81],silkCuff:[2,2,.81],coinPouch:[2,2,1.73],headband:[2,3,.087],kerchief:[2,3,.072],warWrap:[2,3,.077],plainWrap:[8,3,.097],saddle:[2,-.054,.057],thigh:[2,1,.845],shield:[3,-1,1],towerShield:[3,-1.3,1],leafShield:[3,-1.3,1],helmetBrush:[5,-.3,.13],lamellar:[1,-1.5,1.2],ji:[7,-2,1],poleHook:[7,-2,1],battleAxe:[7,-2,1],diadem:[3,3,.131],helm:[3,3,.124],faceguard:[3,2,.124],bracer:[4,2,.876],shoulderGuard:[4,2,.876],quiver:[4,2,.064],boot:[4,2,1],recurve:[4,-2,1.7],beard:[5,-.26,.061],whiskers:[5,-.26,.061],goatee:[5,-.26,.061],silkBeard:[5,-.26,.061],sageBeard:[5,-.26,.061],forelock:[5,-.239,.117],mane:[5,-.183,.075],tresses:[5,-.29,.079],coiffure:[5,-.197,.065],moustache:[5,-.38,.171],fall:[5,-.12,.065],tail:[5,-.134,.043],plume:[5,-.144,.108],tassel:[5,-.233,.208],horseHead:[6,-.082,.084],barrel:[6,-.042,.042],neck:[6,-.062,.056],cannon:[6,-.097,.65],haunch:[6,-.086,.54],forearm:[6,-.089,.53],hoof:[6,-.135,.134],crescent:[7,-.096,.096],sword:[7,-.093,.093],dao:[7,-.081,.081],point:[7,-1,1],fork:[7,-.12,.12]};function la(e,n){if(n.hasAttribute("cut"))return;const[t,i,a,r=0]=ku[e]??[0,-.158,.158],{position:s,uv:c,color:S}=n.attributes,h=new Float32Array(s.count*3);for(let v=0;v<s.count;v++){const p=s.getX(v),m=s.getY(v),g=s.getZ(v),E=c.getX(v)===1,C=c.getY(v),o=C>.45&&S.getX(v)>S.getZ(v)*1.63||e==="pauldron"&&m<-.57;let f=o?3:t;E&&!o&&(C>.45?f=7:t===1||t===4||t===6?f=4:S.getX(v)+S.getY(v)+S.getZ(v)<.065&&(f=5));const T=i>0&&(!E||t===1||t===3||t===4),x=["cloak","shield","towerShield","leafShield","lapels","beard","goatee","silkBeard","sageBeard","whiskers","chanfron","tresses"].includes(e)?g+p*.325:p+.37*g;h[v*3]=T?i:x*Math.abs(i),h[v*3+1]=(m-r)*a,h[v*3+2]=T?f:-f}n.setAttribute("cut",new sn(h,3))}const Ho=`
vec3 atlasTile(sampler2D sheet,vec2 coord,vec2 corner,vec2 dimensions){
  return textureGrad(sheet,corner+fract(coord)*dimensions,dFdx(coord)*dimensions,dFdy(coord)*dimensions).rgb;
}
float luminanceOf(vec3 c){return dot(c,vec3(.23,.64,.13));}
vec3 relief(vec3 n,vec3 v,float amount){
  vec3 x=dFdx(v),y=dFdy(v);
  vec3 u=cross(y,n),w=cross(n,x);
  float signum=sign(dot(x,u));
  vec3 gradient=u*dFdx(amount)+w*dFdy(amount);
  float slope=max(1.e-8,.5*(length(x)+length(y)));
  return normalize(n-signum*gradient/slope);
}
`,Vu=`
  float kind=floor(abs(pattern.z)+.5);
  bool radial=pattern.z>.5;
  float angle=atan(surfacePt.z,surfacePt.x+1.e-7)/6.28318531;
  vec2 st=vec2(radial?angle*pattern.x:pattern.x,pattern.y);
  vec2 fiber=st*vec2(.94,1.21)+vec2(.012,-.031)*surfacePt.z;
  vec4 weave=texture(detail,fiber);
  vec4 pore=texture(detail,3.1*fiber);
  float edge=pow(max(0.,1.-abs(normal.z)),3.);
  float rough=.764;
  float bump=.041*weave.a;
  float metal=polish*.71;
  vec3 base=diffuseColor.rgb;
  // Restrained silk dyes and warm, smoke-darkened bronze.
  float grey=luminanceOf(base);
  base=mix(base,vec3(grey),.197);
  if(kind==1.){
    vec3 plates=atlasTile(dress,st+vec2(.06,.001),vec2(.002,.509),vec2(.493,.484));
    float iron=luminanceOf(plates);
    base=(.31*base+vec3(.059,.057,.054))*clamp(.13+10.69*iron,.15,3.38)+.38*plates;
    rough=clamp(.58-iron*.88,.29,.64);
    metal=.66;
    bump=1.86*iron+.058*weave.b;
  } else if(kind==2.){
    vec3 cloth=atlasTile(dress,st,vec2(.504,.504),vec2(.492));
    float silk=luminanceOf(cloth);
    base=base*(.331+.41*weave.g+1.75*silk+.18*pore.a);
    base+=smoothstep(.15,.486,silk)*vec3(.081,.059,.027);
    rough=.8-.39*silk;
    bump=.685*silk+.051*weave.a;
  } else if(kind==3.){
    vec3 chased=atlasTile(dress,st,vec2(.002,.002),vec2(.49));
    float sheen=luminanceOf(chased);
    // Chased steel takes a cool tint. Bronze edging retains its warmer hue.
    float brass=smoothstep(.018,.11,base.r-base.b);
    base=(.82*base+.045)*(.27+2.26*sheen)+mix(vec3(sheen)*vec3(.37,.4,.44),chased*.4,brass);
    base*=mix(vec3(1.),vec3(.75,.77,.786),brass);
    rough=.554-.33*sheen-.084*weave.b;
    metal=.74;
    bump=1.138*sheen+.036*weave.a;
  } else if(kind==4.){
    vec3 leather=atlasTile(dress,st,vec2(.505,.004),vec2(.49));
    base=base*(.33+4.88*luminanceOf(leather)+.166*weave.b)+.077*leather;
    rough=.763-.23*weave.b;
    metal*=.5;
    bump=.67*luminanceOf(leather)+.052*pore.b;
  } else if(kind==5.){
    vec2 comb=vec2((st.x+.04*sin(9.*st.y)+.147*st.y)*1.78,st.y*.32);
    vec4 fine=texture(detail,comb);
    float lock=.16+.41*fine.r+.67*fine.b+.47*fine.a;
    float strand=texture(detail,vec2((comb.x+sin(comb.y*4.8)*.017)*1.34,comb.y*.8)).a;
    base=base*lock*(.43+.95*strand)+.002*fine.g;
    rough=.639+.177*fine.g;
    bump=.165*fine.a+.16*fine.b+.15*strand;
    metal=.11;
  } else if(kind==6.){
    vec4 coat=texture(detail,st*vec2(1.29,2.93));
    vec4 hair=texture(detail,vec2(st.x*.75+.16*st.y,st.y*3.1));
    float dapples=smoothstep(.3,.88,.33*coat.r+.49*coat.g+.28*pore.b);
    base*=.37+.18*weave.r+.24*weave.g+.16*coat.b+.32*hair.a+.17*pore.a+.205*dapples;
    base*=mix(vec3(.91,.817,.74),vec3(1.),smoothstep(.16,.846,coat.g));
    rough=.52+.25*coat.g;
    metal=.04;
    bump=.065*hair.a+.051*coat.b;
  } else if(kind==8.){
    float burlap=.517+.49*pore.a+.36*weave.b;
    base*=burlap*(.84+.36*weave.g);
    rough=.89;
    bump=.098*pore.a+.114*weave.b;
  } else if(kind==7.){
    vec4 temper=texture(detail,st*vec2(1.2,5.1));
    base*=.34+.25*weave.r+.51*temper.g+.225*temper.a;
    metal=.815;
    rough=.23+.214*weave.g;
    bump=.078*temper.a;
  } else {
    base*=.57+.35*weave.r+.19*weave.b+.184*weave.a;
    rough=mix(.811,.398,polish);
  }
  normal=relief(normal,-vViewPosition,bump);
  diffuseColor.rgb=base;
  metalnessFactor=metal;
  roughnessFactor=rough;
  totalEmissiveRadiance+=base*(.062*edge+metal*(.052+.085*edge));
`;function zu(e){const n=document.createElement("canvas");n.width=n.height=512;const t=n.getContext("2d");let i=e?135:294;const a=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=(S,h,v,p,m,g)=>{t.beginPath(),t.strokeStyle=g,t.lineWidth=m,t.moveTo(S,h),t.lineTo(v,p),t.stroke()},s=(S,h,v,p,m)=>{const g=156+Math.floor(a()*100),E=C=>"rgb("+[.98,1,.94].map(l=>Math.round(l*g*C))+")";t.save(),t.translate(S,h),t.rotate(m);for(const C of[-1,1]){const l=1+a()*.3;t.fillStyle=E(C<0?.89:1),t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(C*p*.67,-v*.08,C*p*l,-v*.57,0,-v),t.closePath(),t.fill()}e||r(0,1,0,-v*.92,1.71,E(1.13)),t.restore()};t.lineCap="round",r(256,512,256,71,10,"#675d42");for(const S of[-1,1]){const h=e?9:5;for(let v=0;v<h;v++){const p=427-320*v/h+a()*14,g=256+(e?179:158)*Math.sin((v+1.42)/(h+1.31)*Math.PI)**.65*S,E=p-46-a()*55;r(256,p,g,E,e?5:7,"#8e814a");const C=e?9:3;for(let l=0;l<=C;l++){const o=l/C;for(const f of[-1,1]){const T=S*(.83+.72*f+(a()-.5)*.69),x=(e?47:68)*(.7+a()*.73),R=(e?9.8:29)*(.69+a()*.61);s(256+(g-256)*o,p+(E-p)*o,x,R,T)}}}}for(let S=0;S<=6;S++)s(256,97,87,21,.23*S-.68);const c=new wo(n);return c.colorSpace=to,c.anisotropy=2,c}function Wu(){const e=new se;e.loft("y",[[-.026,0,.218,.225,.47],[.09,.012,.14,.145,.68],[.351,.023,.107,.11],[.746,-.019,.085,.096],[1.13,-.027,.078,.071],[1.57,.013,.059,.062],[2.03,.037,.021,.019]],W,18,0,0,(n,t,i)=>{const a=.064*Math.sin(t*5+.51*i);n[0]*=1+a,n[2]*=1+a});for(let n=0;n<7;n++){const t=n*2.412,i=Math.cos(t),a=Math.sin(t);e.line([[.035*i,.48,.038*a],[.112*i,.127,.123*a],[.222*i,.059,.241*a],[.426*i,-.021,.327*a]],.073,n%2?W:4535332,0,6,.19);const r=.51+n*.154;e.line([[0,r,0],[.182*i,r+.19,.193*a],[.242*i,r+.33,.22*a],[.263*i,r+.51,.283*a]],.054,W,0,5,.09)}return e.mesh()}function Xu(){const e=new se;e.oval(0,.41,0,.136,.153,.147,14391345);for(let n=0;n<6;n++){const t=n/6*2*Math.PI;e.oval(Math.cos(t)*.231,.36,Math.sin(t)*.236,.166,.124,.18,W,0,5)}return e.line([[.01,-.5,.04],[-.061,-.076,.012],[0,.32,0]],.036,6714168,0,4),e.mesh()}function qu(){const e=new se;for(let n=0;n<5;n++){const t=n*2.4,i=Math.cos(t)*.17,a=Math.sin(t)*.153,r=.451-.059*n;e.line([[i*.39,-.5,a*.36],[i,-.11,a],[i*1.49,r,a*1.31]],.0091,W,0,4,.54),e.oval(i*1.45,r-.063,a*1.26,.018,.108,.018,9064742,0,6)}return e.mesh()}const Ku={trunk:Wu(),blossom:Xu(),catkin:qu()};function ko(e=!1){const n=new Bn(.5,e?6:15,e?4:10),t=n.attributes.position;for(let i=0;i<t.count;i++){const a=t.getX(i),r=t.getY(i),s=t.getZ(i),c=1+.093*Math.sin(12.3*a+6.47*r)*Math.cos(14*s)+.084*Math.sin(8.41*s-4.3*a),S=1+.46*Math.abs(r);t.setXYZ(i,a*S*c+.192*r,Math.min(r*c,.394+.106*a)+.048*s,s*S*c-.072*a)}return n.computeVertexNormals(),n}const Vo=1;function Yu(e,n){const t=new ta;t.layers.set(Vo);const i=new Ne,a=new et(9744578),r=new yt,s=new $t;let c=-1/0,S=0,h;const v={riverMirror:{value:null},mirrorSize:{value:r},mirrorStrength:{value:0}};function p(m,g,E){if(v.mirrorStrength.value=0,!m.shadowMap.enabled||!(E instanceof ta))return;m.getDrawingBufferSize(r);const C=(E.right-E.left)/E.zoom,l=r.x*n/C;if(l<=26)return;v.mirrorStrength.value=Pi.smoothstep(l,26,65);const o=performance.now();if(C===S&&s.equals(E.matrixWorld)&&o-c<65)return;c=o,S=C,s.copy(E.matrixWorld);const f=Math.min(704,Math.ceil(r.x*.52)),T=Math.ceil(f*r.y/r.x);h||(h=new Yt(f,T,{depthBuffer:!0}),v.riverMirror.value=h.texture),h.setSize(f,T),t.position.copy(E.position),t.position.y=e*2-E.position.y,E.getWorldDirection(i),i.y*=-1,t.lookAt(i.add(t.position)),t.projectionMatrix.copy(E.projectionMatrix),t.projectionMatrixInverse.copy(E.projectionMatrixInverse);const x=m.getRenderTarget(),R=g.background,A=m.shadowMap.autoUpdate;try{g.background=a,m.shadowMap.autoUpdate=!1,m.setRenderTarget(h),m.render(g,t)}finally{m.setRenderTarget(x),m.shadowMap.autoUpdate=A,g.background=R}}return{uniforms:v,refresh:p,dispose:()=>h?.dispose()}}class $u extends Ul{constructor(n){super(n),this.type=Wt}parse(n){const s=function(M,O){switch(M){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(O||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(O||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(O||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(O||""))}},p=function(M,O,D){O=O||1024;let G=M.pos,q=-1,P=0,j="",H=String.fromCharCode.apply(null,new Uint16Array(M.subarray(G,G+128)));for(;0>(q=H.indexOf(`
`))&&P<O&&G<M.byteLength;)j+=H,P+=H.length,G+=128,H=String.fromCharCode.apply(null,new Uint16Array(M.subarray(G,G+128)));return-1<q?(M.pos+=P+q+1,j+H.slice(0,q)):!1},m=function(M){const O=/^#\?(\S+)/,D=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,G=/^\s*FORMAT=(\S+)\s*$/,q=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let j,H;for((M.pos>=M.byteLength||!(j=p(M)))&&s(1,"no header found"),(H=j.match(O))||s(3,"bad initial token"),P.valid|=1,P.programtype=H[1],P.string+=j+`
`;j=p(M),j!==!1;){if(P.string+=j+`
`,j.charAt(0)==="#"){P.comments+=j+`
`;continue}if((H=j.match(D))&&(P.gamma=parseFloat(H[1])),(H=j.match(U))&&(P.exposure=parseFloat(H[1])),(H=j.match(G))&&(P.valid|=2,P.format=H[1]),(H=j.match(q))&&(P.valid|=4,P.height=parseInt(H[1],10),P.width=parseInt(H[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||s(3,"missing format specifier"),P.valid&4||s(3,"missing image size specifier"),P},g=function(M,O,D){const U=O;if(U<8||U>32767||M[0]!==2||M[1]!==2||M[2]&128)return new Uint8Array(M);U!==(M[2]<<8|M[3])&&s(3,"wrong scanline width");const G=new Uint8Array(4*O*D);G.length||s(4,"unable to allocate buffer space");let q=0,P=0;const j=4*U,H=new Uint8Array(4),V=new Uint8Array(j);let de=D;for(;de>0&&P<M.byteLength;){P+4>M.byteLength&&s(1),H[0]=M[P++],H[1]=M[P++],H[2]=M[P++],H[3]=M[P++],(H[0]!=2||H[1]!=2||(H[2]<<8|H[3])!=U)&&s(3,"bad rgbe scanline format");let Z=0,Q;for(;Z<j&&P<M.byteLength;){Q=M[P++];const Ee=Q>128;if(Ee&&(Q-=128),(Q===0||Z+Q>j)&&s(3,"bad scanline data"),Ee){const Le=M[P++];for(let Y=0;Y<Q;Y++)V[Z++]=Le}else V.set(M.subarray(P,P+Q),Z),Z+=Q,P+=Q}const ne=U;for(let Ee=0;Ee<ne;Ee++){let Le=0;G[q]=V[Ee+Le],Le+=U,G[q+1]=V[Ee+Le],Le+=U,G[q+2]=V[Ee+Le],Le+=U,G[q+3]=V[Ee+Le],q+=4}de--}return G},E=function(M,O,D,U){const G=M[O+3],q=Math.pow(2,G-128)/255;D[U+0]=M[O+0]*q,D[U+1]=M[O+1]*q,D[U+2]=M[O+2]*q,D[U+3]=1},C=function(M,O,D,U){const G=M[O+3],q=Math.pow(2,G-128)/255;D[U+0]=mi.toHalfFloat(Math.min(M[O+0]*q,65504)),D[U+1]=mi.toHalfFloat(Math.min(M[O+1]*q,65504)),D[U+2]=mi.toHalfFloat(Math.min(M[O+2]*q,65504)),D[U+3]=mi.toHalfFloat(1)},l=new Uint8Array(n);l.pos=0;const o=m(l),f=o.width,T=o.height,x=g(l.subarray(l.pos),f,T);let R,A,d;switch(this.type){case nn:d=x.length/4;const M=new Float32Array(d*4);for(let D=0;D<d;D++)E(x,D*4,M,D*4);R=M,A=nn;break;case Wt:d=x.length/4;const O=new Uint16Array(d*4);for(let D=0;D<d;D++)C(x,D*4,O,D*4);R=O,A=Wt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:f,height:T,data:R,header:o.string,gamma:o.gamma,exposure:o.exposure,type:A,colorSpace:ma,minFilter:Lt,magFilter:Lt,generateMipmaps:!1,flipY:!0}}setDataType(n){return this.type=n,this}}const Zu=""+new URL("dry_meadow-Cxyu4wso.hdr",import.meta.url).href;function ju(){const n=new Uint8Array(262144);let t=92345;const i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;for(const[r,s]of[8,22,64,256].entries()){const c=Float32Array.from({length:s*s},i),S=(h,v)=>c[v%s*s+h%s];for(let h=0;h<256*256;h++){const v=h%256*s/256,p=Math.floor(h/256)*s/256,m=Math.floor(v),g=Math.floor(p),E=Pi.smoothstep(v-m,0,1),C=Pi.smoothstep(p-g,0,1);n[h*4+r]=255*((1-C)*((1-E)*S(m,g)+E*S(m+1,g))+C*((1-E)*S(m,g+1)+E*S(m+1,g+1)))}}const a=new pa(n,256,256);return a.wrapS=a.wrapT=io,a.magFilter=Lt,a.minFilter=mn,a.generateMipmaps=!0,a.needsUpdate=!0,a}const di=ju(),Ni={value:0},Qu={pavement:`
 vec3 slab=localP*localScale*(max(max(localScale.x,localScale.y),localScale.z)>8.?1./44.:1.);
 vec2 face=abs(localN.y)>.6?slab.xz:(abs(localN.x)>.6?slab.zy:slab.xy);
 vec3 flagstone=texture(pavement,face*.16+vec2(.34,.0)).rgb;
 float wear=clamp(dot(flagstone,vec3(1.32,4.68,1.8)),.09,2.0);
 diffuseColor.rgb*=mix(.14,.87,wear);
 normal=relief(normal,-vViewPosition,.081*wear);
 diffuseColor.rgb*=.68+.36*smoothstep(-.3,.3,localP.y);
 roughnessFactor=.71+.21*wear;
 `,wood:`
 // The grain follows the longest axis of the board; end grain across the cut.
 vec3 plank=localP*clamp(localScale*(max(max(localScale.x,localScale.z),localScale.y)>8.?1./44.:1.),vec3(.26),vec3(5.2));
 vec2 along=vec2(abs(localN.z)>.55?plank.x:plank.z,plank.y);
 if(localScale.x>max(localScale.y,localScale.z)) along=vec2(abs(localN.z)>.55?plank.y:plank.z,plank.x);
 else if(localScale.z>localScale.y) along=vec2(abs(localN.x)>.55?plank.y:plank.x,plank.z);
 vec2 grainUV=along*vec2(.731,.29)+grainSeed;
 vec4 grain=texture(detail,grainUV*.421);
 vec3 hewn=texture(wood,grainUV).rgb;
 vec3 paint=atlasTile(court,grainUV.yx*vec2(1.43,1.08),vec2(.504,.504),vec2(.493));
 float varnish=smoothstep(.093,.212,diffuseColor.r)*(1.-smoothstep(.124,.329,diffuseColor.g/max(.005,diffuseColor.r)));
 float line=sin(132.*along.x+4.*grain.r+grain.g);
 float fibres=clamp(dot(hewn,vec3(7.,18.,4.)),.10,2.);
 vec3 pigment=mix(diffuseColor.rgb,vec3(luminanceOf(diffuseColor.rgb)),.144);
 vec3 bare=pigment*(.17+.62*fibres+.16*grain.b+.052*line);
 diffuseColor.rgb=mix(bare,.56*paint+.192*bare,.868*varnish);
 float worn=smoothstep(.69,.93,grain.g+grain.b*.19);
 diffuseColor.rgb*=mix(vec3(.88,.916,.948),vec3(.626,.561,.509),worn);
 diffuseColor.rgb*=.75+.31*smoothstep(-.54,.35,localP.y);
 roughnessFactor=clamp(.877-.11*fibres-.14*varnish,.38,.95);
 normal=relief(normal,-vViewPosition,.223*paint.r+.174*fibres+.046*line);
 `,tile:`
 vec2 q=localP.xy;
 vec2 row=vec2(q.x*28.,q.y*7.53);
 vec3 ceramic=atlasTile(court,vec2(row.x/5.+.10,.998-.997*q.y),vec2(.0618,.507),vec2(.3794,.481));
 vec4 patina=texture(detail,q*vec2(.52,.29));
 float piece=texture(detail,(floor(row+vec2(.5,0.))+.5)/256.).a;
 float moss=smoothstep(.72,.93,.67*patina.r+.28*patina.g+.19*patina.a);
 float roll=cos(row.x*6.28318);
 float cap=smoothstep(-.13,.95,roll);
 float shade=1.-smoothstep(.29,.88,fwidth(row.x));
 vec3 base=mix(vec3(.051,.052,.056),diffuseColor.rgb,.47);
 vec3 clay=ceramic*vec3(.83,.873,.91);
 float depth=smoothstep(.62,1.,q.y);
 vec3 grey=clay*(.36+base*6.95)+base*.36;
 grey*=mix(vec3(1.),vec3(.69,.831,.479),moss);
 float dust=.62+.31*patina.b+.29*piece+.11*patina.a;
 diffuseColor.rgb=grey*dust*(.78+.17*depth+shade*(.129*cap-.052*roll));
 normal=relief(normal,-vViewPosition,shade*(.47*cap+1.32*luminanceOf(clay)));
 roughnessFactor=.557+.26*patina.b+.13*patina.g;
 if(!gl_FrontFacing){
   float slat=smoothstep(.0,.075,abs(fract(q.y*18.)-.5));
   diffuseColor.rgb=vec3(.073,.032,.016)*(.42+.48*patina.r+.23*patina.a)*(.52+.48*slat);
   roughnessFactor=.89;
 }
 `,plaster:`
 vec3 size=localScale*(max(localScale.x,localScale.z)>8.?1./44.:1.);
 vec3 wall=localP*size;
 vec2 coord=abs(localN.y)>.55?wall.xz:vec2(abs(localN.z)>.55?wall.x:wall.z,wall.y);
 vec4 stain=texture(detail,coord*.35+grainSeed);
 vec3 lime=atlasTile(court,coord*.412+grainSeed,vec2(.004,.004),vec2(.491));
 float grime=smoothstep(.36,.86,stain.g+stain.b*.18);
 float hood=.5+.49*(1.-smoothstep(.18,.5,localP.y));
 float dust=mix(.75,1.,smoothstep(-.47,-.23,localP.y));
 diffuseColor.rgb*=mix(vec3(.12),lime,.86)*1.32*hood*dust;
 diffuseColor.rgb*=mix(vec3(1.),vec3(.76,.74,.59),grime);
 normal=relief(normal,-vViewPosition,luminanceOf(lime)*.704+.067*stain.a);
 roughnessFactor=.95;
 `,ashlar:`
 vec3 size=localScale*(max(max(localScale.x,localScale.z),localScale.y)>8.?1./44.:1.);
 vec3 block=localP*size;
 vec2 coord=abs(localN.y)>.57?block.xz:vec2(abs(localN.x)>.57?block.z:block.x,block.y+.5*size.y);
 vec2 stoneUV=coord*vec2(.779,.803)+vec2(grainSeed.x,0.);
 vec3 brick=atlasTile(court,stoneUV,vec2(.505,.004),vec2(.489));
 vec3 chip=texture(stone,coord*.77+grainSeed).rgb;
 vec4 dust=texture(detail,coord*.44+grainSeed);
 float bed=.62+.45*smoothstep(-.42,.24,localP.y);
 float damp=smoothstep(.67,.9,dust.r+dust.a*.14-.27*localP.y);
 float fine=smoothstep(.094,.471,size.y)*(1.-step(.52,abs(localN.y)));
 vec3 bark=clamp(chip*vec3(2.96,3.23,3.5),vec3(.12),vec3(1.81));
 vec3 mortar=mix(bark*.65,brick*3.46+.13*bark,fine);
 diffuseColor.rgb*=mix(vec3(.28),mortar,.79)*bed*(.71+.46*dust.b+.23*dust.a);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.56,.697,.354),damp);
 normal=relief(normal,-vViewPosition,.08*dust.a+1.24*fine*luminanceOf(brick)+.19*luminanceOf(bark));
 roughnessFactor=.887;
 `,stone:`
 vec3 block=localP*clamp(localScale*(max(max(localScale.x,localScale.y),localScale.z)>8.?1./44.:1.),vec3(.184),vec3(5.));
 vec2 uvRock=abs(localN.y)>.57?block.xz:vec2(abs(localN.x)>.57?block.z:block.x,block.y);
 vec4 weather=texture(detail,uvRock*.85);
 float age=clamp(dot(texture(stone,uvRock*.48+grainSeed).rgb,vec3(3.,9.,2.5)),.17,2.2);
 diffuseColor.rgb*=(.69+weather.g*.28+weather.a*.22)*(.47+.5*age);
 float lichen=smoothstep(.6,.88,weather.g+.16*weather.b-.14*localP.y);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.59,.79,.37),lichen);
 diffuseColor.rgb*=.58+.52*smoothstep(-.44,.35,localP.y);
 normal=normalize(normal+(weather.bga-.5)*.21);
 `,metal:`
 vec4 wear=texture(detail,(localP.xz+localP.y)*.62);
 // Reflected sky and warm ground tint the polished edges even without an HDR asset.
 float rim=pow(1.-abs(normal.z),2.);
 float sky=smoothstep(-.12,.72,normal.y);
 totalEmissiveRadiance+=diffuseColor.rgb*(.046+.086*sky+rim*.112);
 diffuseColor.rgb*=.521+.356*wear.b;
 normal=normalize(normal+.057*(wear.abg-.5));
 `,linen:`
 vec4 thread=texture(detail,(localP.xy+vec2(1.,.5)*localP.z)*vec2(.6,1.4));
 diffuseColor.rgb*=.76+thread.b*.31+thread.a*.22;
 diffuseColor.rgb*=.75+.36*smoothstep(-.38,.32,localP.y);
 `,leaves:`
 vec4 fleck=texture(detail,(localP.xz+localP.y*.54)*.32);
 float backlight=pow(max(0.,1.-abs(normal.z)),2.);
 diffuseColor.rgb*=.83+.38*fleck.b+.38*fleck.a;
 totalEmissiveRadiance+=diffuseColor.rgb*vec3(.45,.49,.21)*(.5+backlight);
 `,earth:`
 vec2 p=localP.xz;
 vec4 field=texture(detail,p*.026);
 vec4 grass=texture(detail,p*.157);
 vec4 grit=texture(detail,p*vec2(.47,.74));
 // Break up repetition over several octaves. Preserve the hand-painted road, ford and field masks.
 vec2 tUV=vec2(p.x,-p.y)*.215+.073*field.rg+.019*grass.rg;
 vec2 dUV=mat2(.96,-.28,.28,.96)*tUV*1.17;
 vec3 leaves=texture(turf,tUV).rgb/vec3(.320,.236,.106);
 vec3 dust=texture(soil,dUV).rgb/vec3(.473,.265,.128);
 float path=smoothstep(.009,.16,diffuseColor.r-diffuseColor.g+.038*(grass.b-.5)+.13*(grit.g-.5)+.044*(.97-leaves.g));
 float mottling=.42+.21*grass.g+.18*grit.b+.08*grit.a+.29*field.g+.11*grass.a;
 float dry=smoothstep(.15,.88,.41*field.r+.18*field.b+.25*grass.r+.16*grit.b);
 vec3 grassTint=mix(vec3(.23,.51,.56),vec3(.98,1.03,.71),dry);
 grassTint+=vec3(.25,.17,.07)*smoothstep(.65,.93,grit.b+grit.a*.28);
 vec3 meadow=grassTint*clamp(.37+.46*leaves.g+.17*leaves,vec3(.18),vec3(2.3));
 vec3 lane=mix(vec3(.59,.47,.37),vec3(.96,.88,.81),grass.r+.19*grit.b);
 lane*=clamp(.16+.56*dust.g+.28*dust,vec3(.13),vec3(1.91));
 diffuseColor.rgb*=mottling*mix(meadow,lane,path);
 vec4 heaven=texture(detail,.0091*p+vec2(.0013,-.00047)*windClock);
 float shade=smoothstep(.13,.74,heaven.r*.69+heaven.g*.31);
 diffuseColor.rgb*=mix(vec3(.64,.7,.81),vec3(1.04,1.04,1.),shade);
 vec2 n=texture(turfNormal,tUV).xy*2.-1.;
 vec2 r=mat2(.96,.28,-.28,.96)*(texture(soilNormal,dUV).xy*2.-1.);
 vec2 slope=mix(n*.48,r*.64,path)+.108*(grit.gb-.5);
 normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,-slope.y));
 roughnessFactor=mix(.92,.85,path);
 `,water:`
 vec2 p=localP.xy;
 float t=windClock;
 vec4 flow=texture(detail,vec2(.028*p.x,.039*p.y-t*.0075));
 vec4 wave=texture(detail,p*vec2(.087,.274)-vec2(.013,.075)*t+flow.rg*.035);
 vec4 chop=texture(detail,p*vec2(.218,.64)+vec2(.024,-.089)*t+.023*wave.rg);
 vec4 glimmer=texture(detail,p*vec2(.32,.91)+vec2(.054,-.071)*t+wave.rg*.037);
 float edge=abs(localP.z)+.068*(flow.g-.5)+.032*(wave.g-.5)+.016*(chop.g-.5);
 float sand=smoothstep(.69,1.04,edge);
 float froth=smoothstep(.917,1.01,edge+.034*wave.b)*smoothstep(.44,.88,chop.b+wave.b*.23);
 float pattern=sin(17.*p.y+3.*p.x+7.*wave.r+3.*chop.r-4.7*t);
 vec2 slope=(wave.rg-.5)*vec2(.41,.39)+(chop.rg-.5)*vec2(.28,.34)+(glimmer.gb-.5)*.081;
 slope.y+=.047*pattern;
 vec3 surfNormal=normalize(vec3(slope.x,1.,slope.y));
 vec3 reflected=reflect(vec3(0.,0.,-1.),normalize(mat3(viewMatrix)*surfNormal));
 vec3 pool=mix(vec3(.004,.044,.068),vec3(.027,.153,.125),.71*flow.r+.29*wave.g);
 float caustic=smoothstep(.65,.96,1.-abs(chop.r+wave.g+glimmer.g*.33-1.13));
 pool=mix(pool,vec3(.162,.29,.17)*(.68+caustic*.52+glimmer.b*.21),sand);
 vec2 uvReflect=gl_FragCoord.xy/max(vec2(1.),mirrorSize);
 uvReflect.y=1.-uvReflect.y;
 uvReflect+=slope*vec2(.048,.118);
 vec3 horizon=vec3(.31,.44,.57);
 vec3 sceneColor=mix(horizon,texture(riverMirror,clamp(uvReflect,.002,.998)).rgb,mirrorStrength);
 float fresnel=pow(clamp(1.-abs(normal.z),0.,1.),3.);
 float shimmer=smoothstep(.71,.954,.22*wave.g+.32*chop.g+.46*glimmer.b+.046*pattern);
 float glitter=pow(max(0.,dot(reflected,normalize(vec3(-.11,.97,.34)))),86.);
 float band=.86+.14*wave.g+.11*chop.g;
 vec3 glint=vec3(.83,.91,.93)*(shimmer*.34+glitter*.17);
 diffuseColor.rgb=pool*band*(.53+.47*smoothstep(.025,.32,sceneColor.g));
 totalEmissiveRadiance+=sceneColor*(.081+.44*fresnel)*(1.-sand*.4)+glint+pool*.093;
 totalEmissiveRadiance+=vec3(.42,.48,.39)*froth;
 normal=normalize(mat3(viewMatrix)*surfNormal);
 roughnessFactor=.41+chop.b*.21;
 `},Ju={wood:["wood","court"],tile:["court"],ashlar:["court","stone"],plaster:["court"],stone:["stone"],pavement:["pavement"],earth:["turf","turfNormal","soil","soilNormal"]};function zt(e,n=1,t,i){const a=e==="metal",r=e==="leaves",s=e==="water",c=new ci({roughness:a?.34:s?.29:.87,metalness:a?.68:0,side:r||e==="tile"?Ot:Pn,vertexColors:r});return c.customProgramCacheKey=()=>e+n,c.onBeforeCompile=S=>{S.uniforms.detail={value:di},S.uniforms.windClock=Ni;const h=["pavement","stone","wood","plaster","ashlar"].includes(e),v=`varying vec3 localP; varying vec3 localN; uniform float windClock;
`+(h?`varying vec3 localScale; varying vec2 grainSeed;
`:"");let p=`uniform sampler2D detail;
`;t&&(Object.assign(S.uniforms,t.uniforms),p+=`uniform sampler2D riverMirror; uniform vec2 mirrorSize; uniform float mirrorStrength;
`);for(const E of Ju[e]??[])S.uniforms[E]={value:da(E)},p+="uniform sampler2D "+E+`;
`;let m="position",g="";e==="earth"&&(m="transformed/"+n.toFixed(3),S.uniforms.terrainCut=i??{value:0},g=`
        if (terrainCut > 0. && transformed.y > 0.) {
          float depthAtBase = -(modelViewMatrix * vec4(position.x, 0., position.z, 1.)).z;
          transformed.y *= smoothstep(terrainCut - 1.25, terrainCut, depthAtBase);
        }`),s&&(m="vec3(position.xz/"+n.toFixed(3)+",uv.x*2.-1.)"),e==="tile"&&(m="vec3(uv,0.)"),S.vertexShader=(g?`uniform float terrainCut;
`:"")+v+S.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     ${g}
     localN=normal; localP=${m};
     ${h?`
     localScale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
     grainSeed=fract(instanceMatrix[3].xz*.274+instanceMatrix[3].y*.129);
     `:""}
     ${r?`
     float phase=.23*instanceMatrix[3].x+instanceMatrix[3].z*.14+windClock*1.7;
     transformed.x+=(.019*sin(phase)+.012*sin(3.31*phase+position.y*3.))*(position.y+.54);
     `:""}`),S.fragmentShader=v+p+Ho+S.fragmentShader.replace("#include <normal_fragment_maps>",`
     #include <normal_fragment_maps>
     ${Qu[e]}
   `)},c}function kr(e){const n=zt("leaves");return n.map=zu(e),n.alphaTest=.325,n.alphaToCoverage=!0,n}const rt={crown:kr(!1),pine:kr(!0),wood:zt("wood"),ashlar:zt("ashlar"),plaster:zt("plaster"),pavement:zt("pavement"),tile:zt("tile"),stone:zt("stone"),metal:zt("metal"),linen:zt("linen"),leaves:zt("leaves"),signal:new Mn({toneMapped:!1})};function Xh(e,n=1,t){const i=zt("earth",n,void 0,t);return i.map=e,i.vertexColors=n!==1,i}function qh(e,n,t,i,a,r=1){return tp(ep(e,n,t,i,a,r),a,r)}function ep(e,n,t,i,a,r=1){const s=new Jt(n,i-t,5,260).rotateX(-Math.PI/2),c=s.attributes.position;for(let S=0;S<c.count;S++){const h=c.getZ(S)+(t+i)*.5,v=(r===1?0:.021)+.019*Math.sin(5.74*h/r)+.013*Math.sin(2.1*h/r);c.setXYZ(S,c.getX(S)*(1+v)+e(h),a,h)}return s}function tp(e,n,t=1){const i=Yu(n,t),a=new Sn(e,zt("water",t,i));return a.onBeforeRender=i.refresh,a.material.addEventListener("dispose",i.dispose),a.renderOrder=1,a.receiveShadow=!0,a}function Kh(e,n,t){e.toneMapping=ha,e.toneMappingExposure=1.04,t.color.setHex(16770753),t.position.set(49,43,18),t.intensity=e.shadowMap.enabled?3.72:2.88;const i=new Nl(13361919,12822418,1.41);n.add(i),e.shadowMap.enabled&&e.extensions.has("EXT_color_buffer_float")&&new $u().load(Zu,r=>{r.mapping=Ti,n.environment=r,n.environmentRotation.y=1.99,n.environmentIntensity=.316,i.intensity=.54});const a=new Il(12835582,.68);a.position.set(-1.35,3.4,-6),n.add(a)}function np(){const e=document.createElement("canvas"),n=["漢","曹","招","魏","蜀","吳"];e.width=n.length*256,e.height=192;const t=e.getContext("2d");t.fillStyle=t.strokeStyle="white",t.lineWidth=4,t.textBaseline="middle",t.textAlign="center",t.font='bold 124px "Noto Serif CJK TC","Noto Sans CJK TC","Microsoft JhengHei",serif';for(const[r,s]of n.entries()){const c=r*256;t.strokeRect(c+8,7,240,178),t.strokeRect(c+17,16,222,160),t.fillText(s,c+134,97);for(const S of[-1,1])for(const h of[-1,1])t.save(),t.translate(c+128+S*98,96+65*h),t.rotate(Math.PI/4),t.fillRect(-6,-6,12,12),t.strokeRect(-12,-12,24,24),t.restore()}const i=new wo(e),a=new ci({side:Ot,roughness:.74});return a.onBeforeCompile=r=>{r.uniforms.badge={value:i},r.uniforms.thread={value:di},r.uniforms.seconds=Ni,r.vertexShader=`attribute float emblem; varying vec3 bannerUV; uniform float seconds;
`+r.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   bannerUV=vec3(uv,emblem);
   float spread=1.-uv.x;
   float wave=seconds*3.4-spread*6.7+instanceMatrix[3].x*1.7+uv.y*.67;
   transformed.z+=spread*(.128*sin(wave)+.032*sin(2.13*wave)+.022*sin(3.97*wave-uv.y));
   transformed.y+=spread*(.058*cos(wave)-.123-.034*position.y);
   transformed.x+=spread*(.046*cos(wave+uv.y*3.)+.027*cos(uv.y*31.));
  `),r.fragmentShader=`varying vec3 bannerUV; uniform sampler2D badge; uniform sampler2D thread;
`+r.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    float family=diffuseColor.r<diffuseColor.g ? 0. : (diffuseColor.g>.2 ? 2.:1.);
    if(bannerUV.z>0.)family=bannerUV.z;
    vec2 at=bannerUV.xy;
    if(!gl_FrontFacing)at.x=1.-at.x;
    float gold=texture(badge,vec2((family+at.x)/${n.length}.,at.y)).a;
    vec4 threads=texture(thread,at*vec2(.84,1.32));
    float stain=.67*threads.g+.33*threads.a;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.659,.437,.17),gold*(.66+.32*threads.b));
    diffuseColor.rgb*=.53+.76*stain+.153*cos(at.x*25.+at.y*3.+stain);
    totalEmissiveRadiance+=diffuseColor.rgb*.094;
  `)},a}function ip(){const e=new ci({vertexColors:!0,side:Ot,roughness:.95});return e.onBeforeCompile=n=>{n.uniforms.fibres={value:di},n.vertexShader=`varying vec3 stalk;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      stalk=position;
    `),n.fragmentShader=`varying vec3 stalk; uniform sampler2D fibres;
`+n.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec2 at=vec2(stalk.x+.011*stalk.z,stalk.y*.071);
      vec4 straw=texture(fibres,at*1.75);
      vec4 stem=texture(fibres,at*vec2(2.82,.78));
      float light=.51+.37*straw.b+.27*stem.b+.57*straw.a;
      diffuseColor.rgb*=light*vec3(1.,.904+stem.r*.32,.72+stem.b*.68);
      normal=normalize(normal+(stem.gba-.5)*.26);
    `)},e}function zo(e=!1){const n=new ci({vertexColors:!0,roughness:.76,side:e?Ot:Pn});return n.customProgramCacheKey=()=>e?"flowing-cloak":"sculpture",n.onBeforeCompile=t=>{t.uniforms.detail={value:di},t.uniforms.windClock=Ni,t.uniforms.dress={value:da("dress")};const i=`varying float polish; varying vec3 surfacePt; varying vec3 pattern;
`;t.vertexShader=i+`attribute vec3 cut; uniform float windClock;
`+t.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = color.rgb * mix(instanceColor, vec3(1.),uv.x);
      polish=uv.y;surfacePt=position;pattern=cut;
    `).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      ${e?`
      float lengthDown=clamp(-position.y/23.,0.,1.);
      float phase=windClock*5.1+position.y*.33+position.z*.29+instanceMatrix[3].x*2.;
      transformed.x+=lengthDown*(sin(phase)*1.26+cos(phase*1.9)*.48);
      transformed.z+=lengthDown*1.42*cos(phase*.87);
      `:""}
    `),t.fragmentShader=i+Ho+`uniform sampler2D detail;uniform sampler2D dress;
`+t.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      ${Vu}
    `)},n}function Wo(e=!1){const n=new ci({vertexColors:!0,roughness:.74});return e&&(n.defines={...n.defines,MATURE_SKIN:1}),n.onBeforeCompile=t=>{t.uniforms.lineage={value:da("faces")},t.uniforms.detail={value:di};const i=`varying vec3 skinAt; varying vec3 skinP;
`;t.vertexShader=i+`attribute float blink;
`+t.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      vColor.rgb = color.rgb;
      skinAt = uv.x<0.?vec3(0.):vec3(uv,1.);
      skinP = position;`).replace("#include <begin_vertex>",`
      #include <begin_vertex>
      transformed.y += blink*instanceColor.r;
      float chin=smoothstep(1.,3.55,position.x)*(1.-smoothstep(-3.65,-3.08,position.y));
      transformed.xy-=vec2(.12,.61)*chin*instanceColor.g;
      float forehead=smoothstep(2.3,3.5,position.x)*(1.-smoothstep(.25,1.17,abs(position.y-1.32)));
      transformed.y+=.24*forehead*instanceColor.b;
    `),t.fragmentShader=i+`uniform sampler2D lineage; uniform sampler2D detail;
`+t.fragmentShader.replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec2 tex = skinAt.xy/max(.001,skinAt.z);
      vec3 flesh = texture(lineage,tex).rgb;
      float eyes = smoothstep(2.86,3.44,skinP.x)*(1.-smoothstep(.18,.49,abs(skinP.y-.38)))*(1.-smoothstep(.39,.94,abs(abs(skinP.z)-1.55)));
      float pores = texture(detail, skinP.zy*.315).a - .5;
      vec3 pigment = mix(vec3(.56,.48,.43),flesh,skinAt.z);
      pigment = mix(vec3(1.),pigment,smoothstep(0.,.62,skinAt.z));
      #ifdef MATURE_SKIN
      // Map creases in head space. Fade them below a pixel at distance.
      vec2 yz=vec2(abs(skinP.z),skinP.y);
      float detailLevel=1.-smoothstep(.058,.198,fwidth(yz.y));
      float faceOnly=smoothstep(1.75,3.45,skinP.x)*smoothstep(.52,.99,skinAt.z);
      float pocket=length((yz-vec2(1.58,.47))*vec2(.83,1.56));
      float lid=(1.-smoothstep(.03,.135,abs(pocket-.984)))*(1.-smoothstep(-.19,.14,yz.y));
      float fold=abs(yz.x-(1.14-(yz.y+2.36)*.44))+.013*pores;
      float laugh=(1.-smoothstep(.016,.116,fold))*smoothstep(-3.91,-3.56,yz.y)*(1.-smoothstep(-2.65,-2.04,yz.y));
      float crows=(1.-smoothstep(.019,.108,abs(yz.y-.36+.153*(yz.x-2.37)-.05*pores)))*
                  smoothstep(2.18,2.55,yz.x)*(1.-smoothstep(2.72,3.57,yz.x));
      float lines=(1.-smoothstep(.036,.114,abs(fract((yz.y+.047*yz.x*yz.x+.03*pores)*2.317)-.5)))*
                  smoothstep(1.67,1.96,yz.y)*(1.-smoothstep(2.1,2.47,yz.x));
      vec3 grey=vec3(dot(pigment,vec3(.3,.56,.14)));
      vec3 aged=mix(pigment,grey,.27)*vec3(.897,.916,.818);
      float furrow=detailLevel*(.26*lid+.26*laugh+.24*crows+.15*lines);
      aged*=1.-furrow-.142*exp(-pocket*pocket*.77)+.14*pores;
      pigment=mix(pigment,aged,faceOnly);
      #endif
      diffuseColor.rgb*=pigment*(.972+pores*.088);
      roughnessFactor=.73+.14*pores-.31*eyes;
      float edge=pow(max(0.,1.-abs(normal.z)),3.);
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.11,.06,.05)*(1.+1.7*edge);
    `)},n}const Xo=[-1,1],qo=10451286;function ap(){const e=new se;e.loft("y",[[.082,0,.104,.129,.57],[.097,0,.116,.134],[.135,0,.103,.13,.66],[.188,-.006,.111,.133],[.211,-.003,.121,.136],[.228,-.004,.117,.139,.74],[.28,-.004,.129,.144],[.311,0,.124,.146,.77],[.362,.001,.132,.152],[.411,-.003,.116,.167],[.442,-.003,.104,.153],[.461,0,.093,.127],[.49,.001,.073,.091],[.506,.008,.058,.069,.67]],W,32,0,0,(n,t,i)=>{n[0]+=.007*Math.cos(8*t-.374*i),n[2]+=.004*Math.sin(11*t+.324*i),n[1]+=.009*Math.sin(4*t+.61*i)}),e.loft("y",[[.09,0,.129,.153],[.11,0,.127,.152],[.14,0,.123,.149],[.159,0,.12,.147]],3878955,24);for(const n of[0,1,2])e.loft("y",[[.094+.023*n,0,.13,.153],[.106+.023*n,0,.13,.154]],n?6640449:4207398,24,0,0,(t,i)=>{t[1]+=Math.sin(i+2*n)*.0091});e.oval(.109,.123,.053,.044,.038,.041,5325110);for(const n of Xo){const t=[[-.031,.507,n*.059],[.047,.489,n*.074],[.099,.434,n*.058],[.133,.384,n*.012],[.132,.337,-n*.026],[.107,.282,-n*.093],[.066,.166,-n*.114]];n<0&&t.splice(4),e.line(t,.018,6113590,0,8),e.line(t.map(([i,a,r])=>[i+.004,a+.008,r+n*.012]),.009,qo,0,6),e.line([[.104,.126,.052],[.128,.064,.067+n*.017],[.149,.01,.061+n*.029],[.164,-.087+n*.018,.079+n*.039]],.014,5522233,0,6,.56)}return e.mesh()}function rp(){const e=new se;return e.loft("y",[[-.173,0,.159,.183,.47],[-.166,0,.163,.182,.76],[-.079,0,.148,.181],[.017,0,.135,.167,.83],[.042,0,.141,.169],[.112,0,.111,.149,.8]],W,35,0,0,(n,t,i)=>{const a=1+.055*Math.cos(9*t+i*.431);n[0]*=a,n[2]*=a,n[1]+=.029*Math.sin(2*t+1.43)*(1-i/6)}),e.mesh()}function op(){const e=new se;e.loft("y",[[-.58,0,.331,.33,.41],[-.49,0,.393,.39],[-.434,0,.416,.405],[-.279,0,.364,.365,.83],[-.144,0,.413,.426],[.02,-.048,.438,.444],[.17,-.053,.506,.483],[.283,-.062,.491,.511],[.409,0,.446,.446],[.577,0,.403,.394]],W,14);for(let n=0;n<8;n++){const t=-.429+.104*n,i=.417+.011*n+.052*Math.sin(n*.714-2);e.loft("y",[[t,.016,i,i,.56],[t+.021,.016,i+.011,i+.017],[t+.107,-.008,i+.02,i+.017]],W,13,0,0,(a,r)=>{a[1]+=.075*Math.sin(r+.089*n)})}return e.loft("y",[[.284,0,.56,.55],[.347,0,.568,.558],[.401,0,.526,.541]],We,14),e.mesh()}function Vr(e=!1){const n=new se,t=5263440,i=9999760,a=(r,s)=>{r[0]*=1+.15*Math.sin(2*s)**2,r[2]*=1+.15*Math.sin(2*s)**2};n.loft("y",[[-.213,0,.22,.19],[-.113,0,.234,.196],[.164,0,.238,.194],[.239,0,.206,.17,.66],[.393,0,.182,.145],[.443,0,.169,.119]],t,12,.74,0,a),n.loft("y",[[-.608,0,e?.48:.221,e?.028:.183],[-.54,0,e?.456:.238,e?.053:.191,.93],[-.388,-.01,e?.368:.221,e?.11:.173],[-.225,0,.204,.166],[0,0,.207,.162,.59]],W,12,.76,0,(r,s)=>{a(r,s),e&&(r[1]+=.26*r[0]*r[0])}),n.loft("y",[[-.655,0,e?.493:.216,e?.011:.183],[-.611,0,e?.48:.237,e?.032:.196],[-.572,0,e?.468:.231,e?.041:.191]],i,12,.81,0,(r,s)=>{a(r,s),e&&(r[1]+=.26*r[0]*r[0])}),n.loft("x",[[.15,0,.1,.101],[.256,0,.105,.091],[.287,0,.083,.084]],qo,10);for(const r of Xo)n.oval(.006,.019,.192*r,.083,.089,.033,me,.72,7);return n.mesh()}const sp={jacket:ap(),hem:rp(),puttees:op(),mallet:Vr(),axe:Vr(!0)},{sin:Pt,cos:Tn,PI:lp}=Math;function cp(){const e=new se,n=[],t=[13.01,13.16,13.32,13.72,14.28,14.42,14.71,15.22,15.77,16.27,16.68,17.14,17.43,17.71,17.82],i=[4.21,4.46,4.51,4.43,4.11,4.12,4.3,4.1,3.51,3.21,3.04,2.84,2.73,2.55,2.29],a=[.44,.92,1.11,1,.57,.71,1.01,1.12,.69,.78,1.2,.78,.61,1.14,.76];for(let r=0;r<t.length;r++)n.push([t[r],-.35,i[r],i[r]*(1.1+.392*(1-r/14)),a[r]]);return e.loft("y",n,W,64,.05,0,(r,s,c)=>{const S=Tn(s),h=Pt(s),v=c/14,p=Math.max(0,S);r[0]+=(.73-v*.14)*S*p+.21*Pt(3*s+v*2),r[2]*=1+.041*Pt(7*s+v*5),r[1]+=(.34*Pt(4*s-v*4)+.21*Pt(8*s+v*6))*(1-.47*v)-p*p*(.81+.73*h+v*.78),r[1]+=h*h*.41+v*.34}),e.mesh()}function fp(){const e=new se,n=[-1,1],t=(i,a,r)=>{const s=g=>new Co(g.map(E=>new Ne(...E))),c=s(i),S=s(a),h=[0,.08,.13,.21,.257,.304,.364,.417,.55,.74,.92,.957,1],v=[-.11,.086,.12,.02,-.06,.066,.05,.089,.115,.124,.083,.068,-.109],p=[.44,.82,1.09,.84,.68,.97,1,.75,1.04,.97,.96,1.07,.44],m=h.length;for(let g=0;g<=22;g++){const E=g/22,C=c.getPoint(E),l=S.getPoint(E);for(let o=0;o<m;o++){const f=C.clone().lerp(l,h[o]);f.x+=.098+.236*Math.min(1,2.83*E)+v[o]+.061*Pt(E*18+2*h[o]);const T=o===5||o===11,x=o<=3?14931128:T?Ce:r,R=e.vertex(f.x,f.y,f.z,x,p[o]*(.93+.103*Pt(14*E)),T?.49:.018);if(g>0&&o>0){const A=R-m;i[0][2]<0?e.quad(A-1,R-1,R,A):e.quad(A,R,R-1,A-1)}}}};for(const i of n){const a=i===1?.18:0,r=[[-1.36,17.84,2.09*i],[.49,17.86,2.17*i],[2.11,17.06,1.559*i],[3.37+a,15.56,.54*i],[4.1+a,14.44,-.24*i],[4.57+a,13.17,-1.24*i]],s=[[-1.4,15.42,4.32*i],[.49,16.09,4.39*i],[2.53,15.62,3.98*i],[3.96+a,14.14,2.676*i],[4.45+a,12.89,1.602*i],[4.62+a,11.67,.735*i]];i===1&&(r.push([4.29,11.02,-2.71],[3.49,9.11,-4.13],[2.09,7.35,-5.23]),s.push([4.58,9.71,-1.26],[4.04,7.64,-2.79],[2.71,6.34,-4.59])),t(r,s,W)}return e.mesh()}function dp(){const e=new se;for(const n of[-1,1])e.line([[.31,15.61,5.07*n],[2.56,15.48,4.49*n],[3.97,13.89,3.33*n],[4.69,12.34,1.6*n],[4.87,12,0]],.151,4334616,0,7),e.line([[.31,15.61,5.07*n],[2.62,15.51,4.49*n],[4.05,13.96,3.33*n],[4.769,12.39,1.6*n],[4.89,12.09,0]],.073,Ce,.72,6),e.oval(3.82,13.99,3.49*n,.381,.46,.43,me,.91);e.oval(4.89,12,0,.3,.846,1.12,me,.78,14),e.oval(5.115,12,0,.248,.403,.512,1783093,.32,14);for(let n=0;n<14;n++){const t=n*lp/7;e.oval(5.061,12+Pt(t)*.61,.837*Tn(t),.087,.094,.097,Ce,.77,6)}return e.mesh()}function zr(e){const n=new se;n.loft("y",[[1.643,-.68,5.514,4.663,.53],[2.01,-.52,5.621,4.692],[3.619,-.743,5.713,4.784],[4.391,-.8,5.331,4.477],[5.22,-1.13,5.252,4.233],[6.33,-1.448,4.68,3.727],[6.974,-2.308,3.437,3.323],[7.329,-2.679,2.753,2.667],[7.553,-2.381,.751,.629]],W,44,0,0,(t,i,a)=>{t[0]+=.161*Pt(7*i+.714*a),t[1]+=.32*Tn(3*i+.57*a)+.18*Pt(5*i),t[2]*=1+.047*Tn(8*i+.406*a)});for(let t=0;t<3;t++){const i=1.77+.568*t;n.loft("y",[[i-.246,-.505,5.613,4.695,.62],[i-.082,-.508,5.683,4.916,.99],[i+.164,-.59,5.856,5.032,1.17],[i+.316,-.631,5.767,4.87,.82],[i+.976,-.688,5.583,4.745,.83]],W,45,0,0,(a,r,s)=>{a[1]+=(.431+.27*t)*Tn(r)+.39*Pt(r+.567*t)+.18*Pt(2*r+s*.174),a[2]+=.107*Tn(r*2+.33*s)})}if(n.oval(-6.289,2.66,-.071,1.791,1.414,2.486,W,0,14),e){n.oval(5.312,3.036,.361,.421,1.164,.891,me,.82,18),n.oval(5.538,3.048,.388,.286,.841,.643,2113074,.347,14);for(const t of[-1,1])n.line([[5.513,2.265,0],[5.22,2.42,1.66*t],[3.971,2.16,3.243*t],[1.19,1.891,4.742*t],[-1.742,1.424,4.837*t]],.096,Ce,.72,6),n.loft("y",[[-13.47,-13.36,.182,1.396],[-11.84,-11.99,.183,1.726],[-8.83,-10.5,.224,1.57],[-6.92,-9.316,.217,1.734],[-2.876,-8.26,.271,1.87],[.214,-7.486,.29,1.413],[1.94,-6.308,.511,.861],[2.729,-5.826,.62,.68]],W,15,0,t*2.39,(i,a,r)=>{i[0]+=.507*Pt(a*2.1+r*.791),i[1]+=.59*Tn(a)+1.019*t,i[2]+=t*(.731*Pt(r*1.14)+.315*Pt(a+.38*r))})}else n.oval(-4.21,6.798,0,2.291,1.761,1.68,3287074,0,12),n.line([[-4.391,7.696,-4.01],[-4.232,7.539,0],[-3.797,7.41,4.382]],.142,8609861,0,8),n.oval(-3.796,7.41,4.457,.281,.296,.482,10188372);return n.mesh()}const up={warWrap:zr(!0),plainWrap:zr(!1),scarf:cp(),lapels:fp(),clasp:dp()},{cos:pt,sin:Ye,PI:yi}=Math,ga=[-1,1];function an(e,n,t,i,a=!1){const r=n.map(p=>new Ne(...p)),s=a?new Co(r).getPoints(2*(n.length-1)):r,c=new Ne,S=new Ne(0,0,1),h=new Ne,v=new Ne;for(let p=0;p<s.length;p++){c.subVectors(s[Math.min(p+1,s.length-1)],s[Math.max(p-1,0)]).normalize(),Math.abs(c.dot(S))>.996&&(Math.abs(c.x)<.7?S.set(1,0,0):S.set(0,1,0)),h.crossVectors(c,S).normalize(),S.crossVectors(h,c);const m=p/(s.length-1),g=t*(.024+(1-m**2.15)**.88)*(.42+.58*Math.min(m*6,1));for(let E=0;E<3;E++){const C=E*2*yi/3+.51*m;v.copy(s[p]).addScaledVector(S,g*pt(C)).addScaledVector(h,g*1.12*Ye(C));const l=e.vertex(v.x,v.y,v.z,W,i*(.89+.15*pt(C)+.09*Ye(4*m)));if(p){const o=E===2?l-2:l+1;e.quad(l-3,o-3,o,l)}}}}function Zn(e,n,t,i,a=!1){const r=new se,s=[];function c(h){const v=(1-.926*h**1.78)*(.61+.52*Ye(h*yi)**.46);return{x:-.81+Math.min(h*n*.471,4.19)+.25*Ye(4.6*h)-.545*(1-h)**14,r:v*(a?2.08:1.39),w:v*t}}for(let h=11;h>=0;h--){const v=h/11,{x:p,r:m,w:g}=c(v);s.push([-n*v,p,m,g,h===0?.55:.96])}r.loft("y",s,W,77,0,0,(h,v,p)=>{h[0]+=.16*Ye(31*v+.21*p)+.146*Math.cos(19*v+.34*p),h[1]-=.316*Math.cos(11*v)**2});const S=a?182:161;for(let h=0;h<S;h+=e){const v=h*2.4,p=1.021+.162*Ye(h*3.24),m=Ye(4.942*h),g=.822+.321*Ye(73.8*h)+.119*pt(h*31.93),E=[];for(let C=0;C<=10;C++){const l=C/10,o=Math.min(1,l*g),{x:f,r:T,w:x}=c(o*.907),R=1.04*p,A=i*Ye(14.2*o+3*m+h)*(.36+.64*o);E.push([f+T*R*pt(v)+A+.17*pt(4*l+h),-.21+.184*pt(h*7)-n*l*g,x*R*Ye(v)+i*.4*pt(19*o+h)+l*l*m*.519])}an(r,E,.051+.091*(1+Ye(h*4.84))*.5,.57+.61*pt(6.417*h)**2)}if(a)for(const h of ga)for(let v=0;v<54;v+=e){const p=v/53,m=.41*pt(12.462*v),g=1.11*Ye(p*2);an(r,[[-3.49+p*3.41,3.65-3.45*p,h*(3.78-2.43*p)],[-3.01+p*3.65,1.98-2.42*p,h*(3.77-2.47*p)+m*.26],[-2.18+p*3.31,-1.15-1.1*p,h*(4.05-2.97*p)+m],[-2.49+p*4.56,-2.15-1.22*p,h*(4.29-3*p)-m*.49],[-1.81+p*4.54,-3.57-g,h*(3.94-3.59*p)+m],[-1.06+p*4.82,-4.82-g+m,h*(2.96-2.63*p)+m*2]],.147+.071*pt(29.2*v),.84+.372*Ye(167.1*v))}return r.mesh()}function pp(e){const n=new se,t=(a,r)=>{const s=pt(a),c=Ye(a),S=Math.max(0,s),h=3.338*Math.pow(S,.687)+.544*Math.abs(c)-.202*pt(7*a)-.073*Ye(15*a)-3.68*Math.max(0,-s)**.58-.84*Math.exp(-((s-.34)**2)/.016),v=Ye(yi*r/2),p=4.127*Math.sqrt(1-.987*v**2.39),m=5.199*Math.sqrt(1-.984*v**2.19),g=.04*Ye(a*35+3.8*r)+.057*pt(17*a+r*2.74),E=-.674-.974*r+m*s+g*s-.144*S*(1-r)**4+1.936*Math.max(0,-s)**3*(1-r)**4,C=h+(6.691-h)*v+.101*Ye(2*a+5*r),l=(p+g)*c;return[E,C,l]},i=[];for(let a=0;a<=12;a++)i.push([-.23+a*.56,-1,4,3.8,a===0?.51:.99]);n.loft("y",i,W,80,0,0,(a,r,s)=>{const c=s/12,[S,h,v]=t(r,c);a[0]=S,a[1]=h,a[2]=v});for(let a=0;a<142;a+=e){const r=a*yi*2/142,s=pt(46.4*a),c=[];for(let S=0;S<=10;S++){const[h,v,p]=t(r+Ye(S*.247)*.147,S*.098);c.push([h+.036*pt(r),v+.089*s-.046,p+.044*Ye(r)])}an(n,c,.091+.051*s,.614+.92*(.5+Ye(a*13.421)*.5))}for(const a of ga)for(let r=0;r<22;r+=e){const s=r/21,c=Ye(r*34.65);an(n,[[-2.01+s*3.26,3.99,3.61*a],[-1.1+s*2.98,2.14,a*(4.07-.21*s+.12*c)],[.089+s*1.82,.998+.68*s,a*(4.07-.24*s+.086*c)],[.424+s*1.02,.36,a*(3.97+.099*c)],[.49+.84*s,-.81,a*(3.89-.172*s+.078*c)],[.726+.472*s,-1.36-.91*s-.523*c,a*(3.74-.121*s+.152*c)]],.097+.071*s,.72+.68*c)}return n.mesh()}function hp(e){const n=new se;function t(i,a,r,s){const c=[];for(let S=0;S<=16;S++){const h=S/16,v=1-h,p=v*v*v,m=3*v*v*h,g=3*v*h*h,E=h*h*h;c.push([(-1+.56*i)*p+(-.53+1.92*i)*m+(-16.08-2.48*i)*g+(-17.46+2.57*r-3.41*i)*E+.189*h*Ye(11*h+s),8.75*p+(17.081+3.46*i)*m+(13.83+3.24*i)*g+(-4.01+4.76*s+3.61*r)*E,a*(.581*p+2.246*m+2.51*g+2.186*E)+.684*h*Ye(5*h+s*4)])}return c}n.line(t(0,0,0,.27),1.23,W,0,12,.1);for(let i=0;i<128;i+=e){const a=i*2.39996,r=Math.sqrt((i+.53)/128);an(n,t(pt(a)*r,Ye(a)*r,pt(i*3.91),Ye(i*17.53)),(.11+.184*(1-r)+.093*pt(4.29*i)**2)*Math.sqrt(e),.57+.83*Ye(i*3.95)**2)}return n.mesh()}function mp(e){const n=new se;n.loft("y",[[-17,-10.08,.391,.74,.51],[-14,-8.93,1.431,2.46],[-9,-7.37,1.42,3.34],[-5,-5.17,1.91,3.36],[-1.45,-4.27,1.96,3.31],[3.23,-3.36,1.86,3.19]],W,24);for(let t=0;t<83;t+=e){const i=t*2.41,a=pt(t*81.3),r=pt(i),s=Ye(i);an(n,[[-3+1.46*r,3.18,3.31*s],[-4.31+1.9*r,-.79,3.574*s],[-5.24+1.827*r,-4.58,3.821*s+.27*a],[-7.364+1.59*r,-9.12,3.57*s+.38*a],[-9.34+1.51*r,-13.48,3.31*s-.614*a],[-11.46+1.72*r+.97*a,-17.47+a,2.06*s-.83*a],[-13+1.587*r+1.34*a,-19.38+1.93*a,2.19*s+a]],.223+.089*a,.918+.461*a,!0)}return n.mesh()}function _p(e){const n=new se,t=(i,a,r)=>[[4.917,-2.412-a*.36,(.024+.031*r)*i],[4.965-.139*a,-2.34-a*.445,(.431+.15*r)*i],[4.696-.238*a,-2.579-a*.423,(.913+.114*r)*i],[4.105-.309*a,-2.893-.334*a,(1.41+.091*r)*i],[3.751-.531*a,-3.133-.228*a+.172*r,(1.876+.081*r)*i],[3.461-.719*a,-3.17-.363*a+.34*r,(2.188+.289*r)*i]];for(const i of ga){n.line(t(i,.48,0),.153,W,0,9,.42);for(let a=0;a<26;a+=e)an(n,t(i,a/25,pt(a*2.43)),.064+.023*Ye(13.2*a),.863+.41*pt(a*2.61),!0)}return n.mesh()}function Ko(e){return{beard:Zn(e,9.84,1.64,.163),goatee:Zn(e,5.86,.889,.074),whiskers:Zn(e,7.42,3.61,.421,!0),silkBeard:Zn(e,14.81,2.51,.214),sageBeard:Zn(e,10.73,1.969,.201),tresses:pp(e),fall:mp(e),moustache:_p(e),plume:hp(e)}}const Yo=Ko(1),gp=Ko(4),$o=2046018,vp=1274723;function Wr(e){const n=new se;if(n.loft("y",[[-.781,0,.186,.221,.74],[-.61,0,.469,.456],[-.432,0,.59,.56,1.14],[-.27,.021,.61,.571,1.01],[-.18,.012,.54,.532,.79],[-.1,.013,.555,.556,1.15],[.052,.016,.519,.517,.96],[.121,.004,.467,.495,.8],[.214,.008,.484,.506,1.15],[.328,0,.447,.463,.93],[.456,0,.39,.416,.714],[.612,0,.289,.325,.52],[.693,0,.154,.142,.37]],W,e?28:18,0,0,(t,i,a)=>{const r=.032*Math.sin(6*i-.221*a)+.027*Math.sin(4*i+.27*a);t[0]*=1+r,t[2]*=1+r*1.46,t[1]+=.068*Math.sin(i+.4*a)}),!e){n.loft("y",[[.201,0,.53,.534],[.232,0,.552,.546],[.376,0,.498,.51],[.446,0,.434,.451]],We,12,.14),n.loft("y",[[.224,0,.555,.549],[.269,0,.55,.549]],me,12,.73);for(let t=0;t<8;t++){const i=t*Math.PI/4;n.oval(.52*Math.cos(i),.334,.52*Math.sin(i),.041,.044,.041,Ce,.62,5)}}return n.mesh()}function Sp(){const e=new se,n=(t,i)=>{const a=9*t[1],r=.067*Math.sin(9*i+.19*a)+.028*Math.sin(4*i-.236*a);t[0]*=1+r,t[2]*=1+r,t[1]+=.036*Math.cos(i*3)+.052*Math.sin(i)};e.loft("y",[[-.742,0,.163,.201,.45],[-.629,.072,.419,.368,.94],[-.521,.142,.526,.408,1.17],[-.41,.214,.571,.413],[-.256,.26,.613,.462,.81],[-.193,.282,.684,.472,1.19],[-.127,.308,.719,.509,.91],[.034,.31,.724,.526],[.177,.34,.758,.556,.91]],W,36,0,0,n),e.loft("y",[[.093,.337,.775,.59],[.21,.354,.774,.591],[.281,.35,.768,.591]],$o,36,.091,0,n);for(const t of[.108,.236])e.loft("y",[[t,.343,.8,.609],[t+.032,.343,.794,.613]],Ce,36,.57,0,n);return e.loft("y",[[.208,0,.29,.239],[.405,0,.263,.224]],14405294,16),e.mesh()}function Mp(){const e=new se;e.loft("y",[[-1,0,6.65,8.43,.6],[1,0,6.58,8.52],[4,0,5.37,6.89,.73],[5.8,.01,5.69,7.09],[7.3,-.17,5.51,7.13,.91],[10.2,.11,6.07,7.65],[13.5,0,5.88,8.01],[15.4,-.51,5.27,6.46],[16.57,-.48,3.91,4.9],[17.3,-.39,3.56,3.59,.78]],W,36,0,0,(n,t,i)=>{n[0]+=.164*Math.cos(8*t+.479*i),n[2]*=1+.049*Math.sin(5*t-.157*i),n[1]+=.214*Math.sin(3*t)}),e.loft("y",[[2.95,0,6.24,7.81],[3.33,0,6.48,7.74],[5.19,0,6.19,7.534],[5.45,0,5.964,7.336]],$o,24);for(const n of[3.19,5.02])e.loft("y",[[n,0,6.52,7.832],[n+.147,0,6.57,7.851]],me,22,.59);e.oval(6.48,4.11,0,.628,1.329,2.016,Ce,.78,12),e.oval(6.93,4.156,0,.54,.941,1.55,vp,.39,12);for(const n of[-1,1])e.oval(5.72,4.079,3.821*n,.569,.498,.608,Ce,.72);return e.mesh()}const xp={tunicSleeve:Wr(!1),wideSleeve:Wr(!0),silkCuff:Sp(),courtCoat:Mp()},Ep=16770754,ji=2103321,wn=7872824,oi=[-1,1];function bp(){const e=new se,n=(t,i,a)=>{const r=.067*Math.sin(i*11+a*.121)*(1-a/8);t[0]*=1+r,t[2]*=1+r,t[1]+=.31*Math.cos(i*6)*Math.max(0,1-a/3)};e.loft("y",[[5,-.56,9.85,10.63,.48],[7,-.55,9.56,10.22],[11,-.4,9.09,9.57],[16,-.13,8.15,8.53],[20,0,7.16,7.55],[24,0,5.64,6.56,.75],[26,0,5.71,6.45],[31,.09,6.238,7.94],[34,0,5.15,7.69],[36,0,3.67,5.3],[36.44,0,2.22,3.61,.64]],W,48,0,0,n),e.loft("y",[[5.19,-.56,10.02,10.76],[6.26,-.56,9.94,10.65],[7.27,-.55,9.81,10.55]],wn,48,0,0,n),e.loft("y",[[5.72,-.56,10.057,10.871],[5.97,-.56,10.04,10.816]],Ce,48,.5,0,n),e.loft("y",[[22.48,0,6.53,7.57],[24,0,6.234,7.12],[26.16,0,6.18,7]],wn,24),e.loft("y",[[23.78,0,6.35,7.22],[24.54,0,6.34,7.24]],me,24,.52),e.oval(6.4,24.11,0,.716,1.411,1.44,Ce,.51,10),e.oval(6.912,24.11,0,.354,.849,.87,3709833,.38,9);for(const t of oi)e.line([[6.326,24.12,t],[7.21,19,1.61*t],[8.74,13.3,2.482*t],[9.75,9.3,3.57*t]],.57,wn,0,7,.76);return e.mesh()}function Tp(){const e=new se;e.loft("y",[[4.77,-3.11,2.041,2.62,.67],[5.72,-3.012,2.98,2.83],[6.42,-3.68,2.789,3.018],[7.87,-3.27,2.169,2.55],[8.41,-3.42,1.57,1.86],[8.72,-3.545,.621,.678]],ji,26,0,0,(n,t,i)=>{n[1]+=.212*Math.sin(6*t+i*.891)});for(const n of oi){for(let t=0;t<25;t++){const i=t*.131,a=Math.sin(t*8.13);e.line([[2.21-.281*a,.812+1.71*i,3.392*n],[1.019-i,.449+i*1.341,4.089*n],[-1.879-i,.44+1.37*i,3.859*n],[-5.024,3.16+i,2.99*n],[-5.817,5.135+i*.739,1.426*n],[-3.824+1.489*a,7.362+i*.42,.555*n]],.119+.059*Math.cos(1.754*t),t%3?2432025:ji,0,4,.5)}e.line([[.751,.452,3.883*n],[1.236,-1.711,3.879*n],[.61,-3.952,3.512*n],[.196,-5.55,3.32*n]],.166,ji,0,6,.13),e.line([[-1,5.6,3.31*n],[-3.98,5.9,3.12*n],[-5.39,6.06,.679*n]],.457,wn),e.oval(-3.79,5.87,3.26*n,.61,.61,.41,Ce,.77,9)}e.line([[-3.2,5.61,-7.94],[-2.41,7.42,6.48]],.261,Ce,.81,8),e.oval(-2.5,7.19,6.73,.51,.72,.62,4094829,.45,9);for(let n=0;n<6;n++){const t=n*Math.PI/3;e.oval(-2.5+Math.cos(t)*.9,7.26+Math.sin(t)*.9,6.57,.47,.47,.258,Ce,.64)}return e.mesh()}function Rp(){const e=new se;e.loft("y",[[-6.6,0,1.21,1.21,.46],[-5.5,0,2.72,3.37],[-3.81,0,3.213,3.85],[.9,0,3.41,4.33],[3.32,-.176,3.42,4.52],[5.373,-.46,2.88,4.13],[7.454,-.796,2.48,3.42],[8.36,-.891,1.99,2.62]],W,18);for(const n of oi)e.line([[.732,5.34,4.12*n],[3.06,2.03,2.12*n],[3.31,.51,0],[3.03,-.89,-2.257*n],[1.76,-2.85,-3.12*n]],.446,Ep),e.line([[.932,4.79,4.18*n],[3.12,1.77,2.28*n],[3.4,.11,0],[3.18,-1.27,-2.179*n],[1.81,-3.51,-3.079*n]],.183,wn);e.loft("y",[[2.86,2.571,.893,1.13,.57],[3.21,2.617,1.352,1.596],[3.75,2.36,1.63,2.084],[4.214,2.211,1.96,2.297],[4.868,2.092,2.041,2.361],[5.347,1.933,2.121,2.431],[6.114,1.85,2.268,2.438],[6.938,1.626,1.99,2.064],[7.369,1.431,1.136,1.463]],13997682,30,0,0,(n,t,i)=>{n[0]+=(i===3?.26:i===4?.161:i===5?-.041:0)*Math.sin(2.71*t)**2});for(const n of oi)e.oval(1.965,4.66,2.297*n,.471,.624,.319,13206881,0,9),e.line([[4.167,4.871,.427*n],[4.129,4.796,.877*n],[4.021,4.814,1.224*n],[3.616,4.921,1.692*n]],.062,5319972,0,6,.419),e.line([[4.103,5.38,.44*n],[3.961,5.416,.943*n],[3.663,5.398,1.421*n]],.077,10052422,0,6,.39),e.oval(4.16,4.254,n*.171,.102,.061,.089,8867896);return e.oval(4.093,4.413,0,.343,.258,.301,13668973,0,13),e.oval(4.021,3.691,0,.158,.172,.514,11819595,0,11),e.line([[3.931,3.75,-.61],[4.172,3.695,0],[3.931,3.75,.61]],.046,7026481,0,5),e.loft("y",[[5.85,1.183,2.887,2.982],[6.173,1.231,2.947,3.063],[6.432,1.213,2.942,3.056],[6.66,1.29,2.709,2.955],[7.19,1.062,2.633,2.778],[7.946,.878,1.894,1.975],[8.213,.837,.842,.872]],wn,22,0,0,(n,t,i)=>{n[1]+=.243*Math.cos(t)+.084*Math.sin(4*t+i*.141)}),e.line([[1.81,6.013,-2.916],[3.605,6.308,-1.738],[4.149,6.371,0],[3.605,6.308,1.738],[1.81,6.013,2.916]],.121,Ce,.371,6),e.loft("y",[[-2.83,0,3.43,4.109],[-1.709,0,3.553,4.127]],wn,18),e.mesh()}function Ap(){const e=new se;e.loft("x",[[-7,0,.83,.758],[-3.74,-.22,1.32,.79],[-.493,0,1.46,.87],[4.805,.227,1.267,.917],[10.57,.317,.98,.942],[11.34,.411,.73,.694]],We,8),e.line([[0,0,0],[-.8,-4.89,0]],.86,7750698,0,8),e.line([[3,.26,0],[2.441,-2.16,0],[.457,-3.09,0],[0,-1.55,0]],.227,me,.76);for(const n of[-3,5.5,8.3,9.8])e.loft("x",[[n,.21,1.31,1.078],[n+.602,.219,1.304,1.08]],me,8,.67);for(const n of oi)e.line([[9,.28,0],[8.94,.303,4.58*n],[6.72,.52,9.18*n],[6.79,.57,11.24*n]],.784,8798248,0,8,.74),e.line([[9.42,.29,0],[9.38,.31,4.58*n],[7.12,.54,9.18*n],[7.07,.59,11.24*n]],.323,Ce,.61,7,.51),e.oval(6.67,.615,11.2*n,.72,.692,.633,me,.67);return e.mesh()}const wp={gown:bp(),coiffure:Tp(),infant:Rp(),handbow:Ap()};function Zo(e=!1){const n=new se,t=e?14:114,i=e?2:4;for(const a of[-1,1])for(let r=0;r<i;r++)for(let s=0;s<=t;s++){const c=s/t-.5,S=.944+.113*Math.sin(s*117.43+13*r)+.07*Math.cos(s*4.23),h=Math.sin(13.61*s+4.9*r)*.011+Math.cos(2.62*s+7*r)*.007;for(let v=0;v<3;v++){const p=v===0?r/i:(r+1)/i+h,m=v===1?.047:v===2?-.052:-.014,g=a*(p*.505+(v===0?-.019:v===2?-.01:.001)),E=.443-p*.836+m+h+Math.abs(c*c*p)*.129,C=n.vertex(c,E,g,W,S*(v===2?.48:v===1?1.06:.698));s>0&&v>0&&(a>0?n.quad(C-4,C-3,C,C-1):n.quad(C-4,C-1,C,C-3))}}return n.mesh()}function Cp(){const e=new se;e.loft("y",[[-.086,0,.464,.464],[-.023,0,.5,.5],[.06,0,.493,.493],[.074,0,.467,.467]],9789491,21);for(let n=1;n<=11;n++){const t=.042*n,i=n<3||n===6||n===7||n>10?10493200:15452798;e.loft("y",[[.071,0,t+.021,t+.021],[.087,0,t+.014,t+.014],[.094,0,t-.005,t-.005],[.079,0,t-.021,t-.021]],i,24)}e.oval(0,.09,0,.05,.026,.05,14112286);for(let n=0;n<20;n++){const t=n*Math.PI/10,i=(a,r)=>[a*Math.cos(t),r,a*Math.sin(t)];e.line([i(.417,-.081),i(.507,-.019),i(.496,.063),i(.466,.081)],.011,n%2?We:me,0,4)}return e.mesh()}function Pp(){const e=new se;e.loft("x",[[-.495,0,.48,.48],[-.47,0,.482,.488],[.37,.02,.457,.487],[.491,.018,.44,.476]],W,16,0,0,(n,t)=>{const i=1+.027*Math.sin(t*7);n[1]*=i,n[2]*=i});for(const n of[-1,1])for(let t=4;t>=1;t--){const i=n*(.495+.0016*(5-t)),a=t*.104;e.loft("x",[[i-.001,0,a,a],[i+.001,0,a,a]],t%2?12815177:14723947,13)}for(let n=0;n<11;n++){const t=n*2.4,i=Math.sin(t)*.478,a=Math.cos(t)*.478;e.line([[-.46,i,a],[-.071,i+.003,a],[.43,i*.96,a*.97]],.021,n%2?5845020:9654565,0,4,.42)}return e.mesh()}function Lp(){const e=new se;e.loft("y",[[-.27,0,.099,.099],[-.09,0,.238,.223],[.19,0,.308,.232],[.29,0,.154,.156]],W,12,.53);const n=[[0,-.166,0],[0,-.381,0],[.165,-.544,0],[.327,-.408,0],[.261,-.264,0]];return e.line(n,.088,5391163,.61,7,.238),e.oval(0,.316,0,.138,.115,.117,me,.73),e.mesh()}const yp={thatch:Zo(),target:Cp(),log:Pp(),hook:Lp()},jo={thatch:Zo(!0)},Dn=[-1,1];function Dp(){const e=new se;e.loft("x",[[1,0,1.33,.46],[5,0,1.91,.43],[23,1.29,2.21,.33],[27,1.69,1.82,.312],[33,3.83,.06,.044]],W,6,.92),e.line([[4,-1.87,0],[18,-1.02,0],[26,-.44,0],[33,3.81,0]],.27,yn,.9,6,.36),e.line([[2.83,-2.87,0],[2.83,2.87,0]],.862,Ce,.9,8),e.line([[-6,0,0],[2.7,0,0]],.95,We);for(let t=0;t<5;t++)e.line([[-1.41*t,-.78,0],[-1.41*t+.23,.21,.93],[-1.41*t+.62,.87,0]],.24,me,.88);const n=[];for(let t=0;t<=14;t++)n.push([-7.66+1.83*Math.cos(t*Math.PI/7),1.83*Math.sin(t*Math.PI/7),0]);e.line(n,.436,Ce,.81,7);for(const t of Dn)e.line([[-9.44,0,.21*t],[-10,-3.4,.39*t],[-12,-5.6,1.79*t]],.61,12461340,0,6,.04);return e.mesh()}function Up(){const e=new se;e.line([[-6,1,0],[1,.77,0],[6,1,0]],.42,We);for(let n=-1;n<=1;n++){const t=n*4.49,i=Math.abs(n);e.line([[t,.73,0],[t,i-2,0]],.26,me,.63),e.loft("y",[[i-4.6,t,1.49,1.35],[i-4.1,t,1.55,1.41],[i-3.67,t,1.21,1.09],[i-2.33,t,1.12,1.01],[i-1.84,t,.49,.48]],Ce,13,.88),e.oval(t,i-4.81,0,.38,.76,.39,me,.49)}return e.mesh()}function Np(){const e=new se;e.loft("y",[[-6,0,1.59,1.58],[-5,0,3.01,3.06],[-3.63,0,3.74,3.79],[-1.41,0,3.12,3.13],[.15,0,1.43,1.61],[2.19,0,2.53,2.51],[3.81,0,2.28,2.19],[4.79,0,.94,.86],[6,0,.91,.89]],W,18,.15),e.loft("y",[[5.68,0,1,1],[6.57,0,1.1,1.12]],We,11),e.loft("y",[[-.57,0,2.27,2.26],[.44,0,1.91,2.02]],10431011,16);for(const n of Dn)e.line([[0,-.08,1.8*n],[-4,-1,2.87*n],[-6,2,.22*n]],.21,me);return e.mesh()}function Ip(){const e=new se;e.loft("y",[[-10,0,2.03,2.52],[-9.7,0,2.38,2.76],[8,0,2.73,3.43]],We,13);for(const n of[-9,-1,6.7])e.loft("y",[[n,0,2.97,3.36],[n+1.04,0,2.87,3.54]],me,12,.69);for(let n=0;n<7;n++){const t=Math.cos(n*2.39)*1.91,i=Math.sin(n*2.39)*2.38,a=14.65+Math.sin(4.14*n)*1.45;e.line([[t,7,i],[t*1.49,a,i*1.47]],.186,9263916);for(const r of Dn)e.loft("y",[[a-3.916,t*1.293,.157,.069],[a-2.461,t*1.374,.378,.089],[a-.588,t*1.475,.39,.091],[a-.278,t*1.472,.126,.067]],n%2?7165248:yn,6,0,i*1.36+r*.214,(s,c,S)=>{s[2]+=r*(S===2?.163:0)+i*(S-1)*.049})}return e.mesh()}function Fp(){const e=new se;e.loft("x",[[0,0,1.57,1.57],[2,0,1.48,1.48],[4,0,1.08,.89]],me,12,.79),e.loft("x",[[3,0,1.19,.63],[4.7,.3,2.43,.84],[7.47,.68,1.58,.449],[10.67,-.4,1.31,.44],[13.33,-.42,1.16,.33],[17,.57,.042,.048]],W,6,.96);for(const n of Dn)e.line([[2.46,-1.53*n,0],[5.24,-3.18*n,0],[7.67,-3.68*n,0],[8.65,-3.15*n,0]],.64,Cn,.87,8,.04),e.oval(2,0,n*1.52,.519,.44,.33,Ce,.88);return e.mesh()}function Op(){const e=new se;e.loft("y",[[5.35,-1.71,2.29,2.016],[6.51,-1.81,2.32,2.134],[7.42,-1.93,2.449,2.274],[8.61,-2.373,2.097,1.939],[9.31,-2.019,1.521,1.522],[9.58,-1.867,.769,.831]],Cn,32,0,0,(n,t,i)=>{n[1]+=.297*Math.sin(2.8*i+3*t),n[0]+=.167*Math.cos(7*t+i*.34)});for(let n=0;n<35;n++){const t=[];for(let i=0;i<=10;i++){const a=i/10,r=2.27*Math.cos(1.601*a)+.67*Math.sin(3.14*a),s=n*2.39-1.73*a+.16*Math.cos(8.71*n);t.push([-1.76-.43*a+(r+.268)*Math.cos(s),6.28+3.34*Math.sin(1.59*a)+.24*Math.cos(3*s+4*n),r*Math.sin(s)])}e.line(t,.126+.046*Math.cos(18*n),n%3?Cn:2891289,0,4,.63)}for(const n of[6.07,6.36])e.loft("y",[[n,-1.71,2.58,2.407],[n+.164,-1.73,2.631,2.411]],n===6.07?We:me,27,.57);for(const[n,t,i,a]of[[2.83,1.31,W,.271],[2.184,.113,me,.73],[3.39,.09,me,.71]])e.loft("y",[[n-t*.51,-.72,5.616,4.616,.793],[n-t*.37,-.71,5.74,4.76],[n+t*.437,-.73,5.691,4.718],[n+t*.506,-.791,5.599,4.634,.86]],i,44,a,0,(r,s,c)=>{r[1]+=.21*Math.cos(s)+.071*Math.sin(s*3+c*.376)});for(const n of Dn){const t=[];for(let i=0;i<=25;i++){const a=i/25,r=-1.21+a*8.09,s=.68-.562*a,c=1.53+s*1.44*Math.cos(r);t.push([-.663+5.78*Math.sqrt(1-(c/4.77)**2),3.106+s*Math.sin(r),c*n])}e.line(t,.106,Ce,.76,5,.74),e.line([[5.127,2.52,0],[5.134,3.31,.61*n],[4.811,3.562,1.61*n],[4.047,3.327,2.74*n],[2.09,2.76,4.091*n]],.089,me,.84,5),e.line([[-5.786,2.721,n*.33],[-8.35,2.092,n*1.611],[-11.6,1.4,2.75*n],[-14.09,-1.24,3.07*n]],.721,W,0,7,.19)}return e.oval(5.081,2.941,0,.28,.621,.568,me,.83,12),e.oval(5.249,2.941,0,.211,.389,.327,3682600,.7,11),e.mesh()}function Bp(){const e=new se;e.loft("x",[[.1,4.88,.409,1.119],[1.37,4.46,1.154,3.191],[3.94,3.94,.835,3.91],[5.67,3.48,.711,2.62],[9.321,2.567,.767,2.129],[11.973,1.79,.42,.934]],W,9,.89);for(const n of Dn)e.line([[.2,5.3,0],[2.53,4.69,3.69*n],[4.06,4.02,3.935*n],[7,3.13,2.21*n],[11.9,2,.62*n]],.298,Ce,.89,6,.52),e.oval(2.172,4.38,3.281*n,.628,.649,.517,me,.86);return e.line([[.89,5.53,0],[3.52,4.91,0],[11.985,2.246,0]],.51,me,.84,7,.22),e.oval(4.97,4.781,0,1.439,.376,1.194,Ce,.84,10),e.oval(5.109,5.034,0,.824,.33,.71,9911077,.72,9),e.mesh()}function Gp(){const e=new se;for(const n of Dn)e.line([[4.366,1.246,3.28*n],[3.124,-.12,4.11*n],[2.91,-2.8,4.38*n],[4.03,-4.28,2.168*n]],.81,W,.85,8,.79),e.line([[4.513,1.234,3.31*n],[3.941,-.74,3.99*n],[3.512,-2.34,4.3*n],[4.49,-4.49,2.12*n]],.267,me,.9);return e.line([[5.621,3.67,0],[5.671,1.93,0],[5.23,.341,0],[5.926,-.88,0]],.476,me,.92,7,.74),e.mesh()}const Hp={chanfron:Bp(),faceguard:Gp(),dao:Dp(),bells:Up(),gourd:Np(),quiver:Ip(),fork:Fp(),headband:Op()};function ca(e){const n=[],t=[],i=new Ne,a=new Ne,r=new Ne;function s(v){const[p,m,g]=v;r.crossVectors(i.subVectors(m,p),a.subVectors(g,p)),r.dot(p)<0&&v.reverse();const E=n.length/3;for(const C of v)n.push(C.x,C.y,C.z);t.push(E,E+1,E+2),v.length===4&&t.push(E,E+2,E+3)}function c(v,p){const m=new Ne;for(let g=0;g<3;g++)m.setComponent(g,v[g]*(g===p?.5:.5-e));return m}const S=[-1,1];for(let v=0;v<3;v++){const p=(v+1)%3,m=(v+2)%3,g=(E,C,l,o=v)=>{const f=[0,0,0];return f[v]=E,f[p]=C,f[m]=l,c(f,o)};for(const E of S){s([g(E,1,1),g(E,1,-1),g(E,-1,-1),g(E,-1,1)]);for(const C of S)s([g(E,C,1),g(E,C,1,p),g(E,C,-1,p),g(E,C,-1)])}}for(const v of S)for(const p of S)for(const m of S)s([0,1,2].map(g=>c([v,p,m],g)));const h=new li;return h.setAttribute("position",new sn(n,3)),h.setIndex(t),h.computeVertexNormals(),h}const Vn=[-1,1],kp=3945264,jn=[[-1.17,.542,.25,.202],[-1.06,.448,.382,.343],[-.97,.39,.479,.395],[-.76,.323,.505,.423],[-.46,.3,.51,.464],[-.14,.29,.54,.51],[.16,.29,.54,.51],[.44,.3,.51,.467],[.73,.33,.503,.389],[.936,.411,.427,.286],[1.097,.53,.321,.149],[1.22,.676,.16,.025]];function Vp(){const e=new se;e.loft("x",jn,W,28,0,0,(n,t,i)=>{n[1]=Math.min(jn[i][1]+.032,n[1]),n[2]*=.91+.09*Math.sin(t)**2});for(const n of Vn){for(let t=0;t<5;t++){const i=t*.091,a=jn.map(([r,s,c,S])=>[r,s+.021-c*i,n*S*Math.cos(i)]);e.line(a,t===0?.043:t===1?.023:.013,t===1?me:t===2?3612442:8732959,t===1?.65:0,7)}e.line(jn.map(([t,i,,a])=>[t,i+.15,n*a]),.034,kp,0,7);for(const[t,i,,a]of jn.slice(1,-1))e.line([[t,i,n*a],[t,i+.159,n*a]],.025,We,0,6),e.oval(t,i+.16,n*a,.032,.048,.033,me,.59,6),e.oval(t,i-.113,n*(a+.001),.015,.019,.018,Ce,.9,5)}return e.loft("y",[[.381,1.07,.141,.062],[.717,1.173,.069,.054],[.853,1.234,.055,.048]],6371102,9),e.oval(1.23,.866,0,.064,.089,.063,me,.72),e.mesh()}function zp(){const e=new se,n=(a,r)=>{const s=Math.sin(Math.PI*r);return[.106*s+.089*(1-a*a)+.018*Math.sin(r*7*Math.PI)**2,r*1.08+.093*a+.05*a*a,a*(.685-.183*r+.055*s)]},t=20,i=28;for(const a of Vn)for(let r=0;r<=i;r++)for(let s=0;s<=t;s++){const c=s/t*2-1,S=r/i,h=n(c,S);h[0]+=a*.006;const v=Math.abs(c)+1.57*Math.abs(S-.51),p=s<=1||s>=t-1||r<=1||r>=i-1||v>=.318&&v<.46||v<.155,m=e.vertex(...h,p?W:yn,.89+.07*Math.sin(2.77*s)+.07*Math.cos(7*Math.PI*S));s&&r&&(a>0?e.quad(m-t-2,m-1,m,m-t-1):e.quad(m-t-2,m-t-1,m,m-1))}for(let a=0;a<=7;a++){const r=[];for(let s=0;s<=7;s++)r.push(n(s/3.5-1,a/7));e.line(r,a===0||a===7?.018:.012,9458729,0,6);for(const s of[r[0],r[7]])e.oval(...s,.023,.022,.032,me,.57,5)}for(const a of Vn)e.line(Array.from({length:8},(r,s)=>n(a,s/7)),.012,We,0,6);return e.mesh()}function Wp(){const e=new se,n=(i,a)=>Array.from({length:19},(r,s)=>{const c=s*Math.PI/9;return[i*Math.cos(c),i*Math.sin(c),a]}),t=3683641;e.line(n(.438,0),.062,W,0,8),e.line(n(.482,0),.034,t,.83);for(const i of Vn)e.line(n(.442,i*.05),.021,me,.43,5),e.oval(0,0,i*.087,.098,.098,.044,me,.83,9);for(let i=0;i<10;i++){const a=i*Math.PI/5,r=Math.cos(a),s=Math.sin(a);e.line([[0,0,0],[r*.434,s*.434,0]],.043,11234875,0,6,.72);for(const c of Vn)e.oval(r*.44,s*.44,c*.074,.021,.021,.019,t,.8,5)}return e.oval(0,0,0,.156,.156,.139,We,0,12),e.mesh()}function Xp(){const e=new se;e.loft("x",[[-.24,0,.182,.182],[-.19,0,.225,.225],[-.142,0,.213,.204],[.13,0,.195,.199],[.23,.003,.151,.147]],W,12,.89);for(const n of[-.18,0,.12]){const t=n<0?.224:.203;e.loft("x",[[n,0,t,t],[n+.031,0,t+.01,t+.01]],me,12,.78)}for(const n of Vn)e.line([[-.13,.096,n*.173],[.011,.131,n*.196],[.117,.078,n*.178]],.028,me,.74,5,.41),e.oval(.052,.047,.193*n,.04,.025,.023,Ce,.81),e.line([[.06,-.098,n*.154],[.224,-.136,.106*n],[.303,-.052,.073*n]],.045,W,.9,7,.21);return e.mesh()}const qp={hull:Vp(),sail:zp(),wheel:Wp(),ramHead:Xp()},va=[-1,1];function Kp(){const e=new se;e.loft("y",[[-.41,-.1,.21,.26],[-.2,-.08,.35,.42],[.18,-.07,.39,.396],[.416,-.096,.208,.3]],W,10);for(let n=-1.5;n<=1.5;n++){const t=n*.197,i=[.096,.19,.293,.341,.349,.309,.205];e.loft("y",[[-.405,t+.007,.077,.073,.68],[-.336,t+.008,.112,.129,.86],[-.257,t-.004,.119,.128],[-.096,t,.108,.124,1.19],[.023,t,.113,.129],[.174,t+.012,.115,.139],[.286,t+.01,.094,.119,.83]],W,8,0,0,(a,r,s)=>{a[2]+=i[s]-.039*n*n,a[1]*=1-.061*n*n})}return e.line([[-.237,.308,-.246],[-.379,.331,.027],[-.311,.186,.357],[-.091,.109,.429],[.034,.119,.43]],.175,W,0,9,.635),e.mesh()}function Yp(){const e=new se;e.loft("y",[[-.5,0,.46,.46,.51],[-.41,0,.52,.52],[-.26,0,.53,.53],[.32,0,.39,.39],[.5,0,.363,.363]],W,12,.23);for(const n of[0,1,2]){const t=[-.41,.14,.39][n],i=.52-n*.06;e.loft("y",[[t,0,i,i],[t+.041,0,i+.02,i+.02],[t+.075,0,i,i]],n===1?Cn:me,10,n===1?0:.79)}return e.mesh()}function $p(){const e=new se;e.loft("x",[[-.14,0,.416,.416,.5],[-.098,0,.476,.476],[.023,0,.473,.473],[.066,0,.415,.415],[.132,0,.22,.22],[.146,0,.067,.067]],W,32,.39),e.loft("x",[[-.076,0,.469,.469],[-.051,0,.502,.502],[.018,0,.512,.512],[.041,0,.483,.483],[.046,0,.447,.447]],me,36,.92),e.loft("x",[[.044,0,.437,.437],[.075,0,.41,.41],[.137,0,.158,.158]],W,36,.46),e.oval(.124,0,0,.071,.143,.143,me,.98,12),e.oval(.165,0,0,.074,.092,.092,Ce,.89,12);for(let n=0;n<12;n++){const t=n*Math.PI/6,i=(a,r=0)=>[.176-a*.23,Math.sin(t+r)*a,Math.cos(t+r)*a];e.oval(...i(.396),.021,.018,.018,Ce,.74,5),n%3===0&&(e.line([i(.14),i(.21,.15),i(.27,.01),i(.342),i(.338,.48),i(.264,.51),i(.25,.32)],.016,me,.85,5,.76),e.line([i(.16),i(.224,-.59),i(.342,-.66),i(.324,-.275)],.014,Ce,.71,5,.21))}return e.mesh()}function Zp(){const e=new se;e.loft("y",[[-.49,0,.465,.487,.65],[-.37,0,.46,.482],[-.21,0,.435,.46],[.23,0,.377,.41],[.51,0,.341,.398]],W,44,0,0,(n,t,i)=>{const a=.055*Math.cos(11*t+.19*i)*(1-i*.21);n[0]*=1+a,n[2]*=1+a,n[1]+=(i<2?.104:.023)*Math.sin(3*t+.48)}),e.loft("y",[[.29,0,.394,.438],[.445,0,.38,.415],[.5,0,.364,.405]],We,18),e.oval(.386,.391,0,.047,.092,.112,me,.88);for(const n of va)e.line([[.371,.361,.091*n],[.432,-.03,.071*n],[.46,-.31,n*.159]],.018,Ce,.64,6);for(let n=0;n<4;n++){const t=.152-.166*n,i=.424+.023*n;e.loft("y",[[t-.133,0,i+.014,i+.022,.76],[t-.111,0,i+.019,i+.026,1.23],[t+.023,0,i+.002,i+.01],[t+.072,0,i-.032,i-.025,.61]],W,30,.547,0,(a,r)=>{a[1]+=.049*Math.sin(3*r+.523)})}return e.mesh()}function jp(){const e=new se;e.loft("y",[[-.32,0,.477,.477,.48],[-.269,0,.5,.5],[.04,0,.343,.343],[.37,0,.18,.18],[.5,0,.07,.07]],W,32);for(let n=0;n<11;n++){const t=n/11,i=-.29+t*.72,a=.501-t*.366;e.loft("y",[[i,0,a,a],[i+.024,0,a+.007,a+.007],[i+.048,0,a-.021,a-.021]],n%3===1?7426870:9924936,22)}for(let n=0;n<13;n++){const t=n/13*Math.PI*2;e.line([[.055*Math.cos(t),.51,.055*Math.sin(t)],[.49*Math.cos(t),-.235,.49*Math.sin(t)]],.006,yn,0,4)}return e.mesh()}function Qp(){const e=new se;e.line([[-5,0,0],[6,0,0]],.65,me,.78,9);for(let n=-4;n<=4;n++){const t=n*.197,i=a=>{const r=a[0],s=a[1],c=1-.012*n*n;return a[0]=1.42+r*c*Math.cos(t)-s*Math.sin(t),a[1]=r*c*Math.sin(t)+s*Math.cos(t),a[2]+=.126*n+.003*r*r,a};e.loft("x",[[0,0,.37,.18],[5,0,1.05,.37],[11,.21,1.61,.36],[14,.18,1.45,.269],[16,.07,.641,.17],[16.57,.02,.063,.042]],n%2===0?W:15919575,10,0,0,i),e.line([i([1,0,.29]),i([6,0,.43]),i([11,0,.42]),i([15,0,.279])],.159,13414260,.39,5,.3)}return e.oval(3,0,0,.97,2.4,1.23,me,.8),e.oval(3,0,1,.61,1.56,.64,2322532,.41),e.mesh()}function Jp(){const e=new se;for(const n of va){const t=[[0,0,0],[.026,.134*n,0],[-.008,.282*n,0],[-.113,.421*n,0],[-.096,.497*n,0]];e.line(t,.024,W,.17,9,.53),e.line(t.map(([i,a,r])=>[i+.017,a,r]),.008,Ce,.53,6,.36),e.line([[-.098,.39*n,0],[-.109,.435*n,0],[-.096,.499*n,0]],.018,Cn,.17,7,.79),e.oval(-.099,.488*n,0,.015,.022,.019,me,.83)}return e.loft("y",[[-.095,0,.035,.031],[.091,0,.032,.03]],We,11),e.mesh()}function eh(){const e=new se;e.loft("x",[[-.69,-.25,.014,.019],[-.54,-.17,.161,.176],[-.27,-.095,.158,.191],[-.16,-.048,.132,.121],[-.067,0,.073,.109]],W,12),e.loft("x",[[-.143,0,.137,.132],[-.084,0,.168,.163],[.05,0,.134,.127]],me,10,.91);for(let n=0;n<7;n++){const t=n/6-.5;e.line([[-.12,-.042,t*.12],[-.35,-.087,t*.39],[-.716,-.3+.103*Math.sin(n*3),t*.53],[-1+.209*Math.abs(t),-.36+.175*Math.cos(n*2.7),t*.35]],.064,W,0,5,.056)}return e.mesh()}function th(){const e=new se;e.loft("y",[[-.5,0,.142,.142],[.29,0,.136,.136]],W,7),e.loft("y",[[.26,0,.21,.21],[.31,0,.27,.24],[.338,0,.52,.23],[.492,0,.046,.046]],15000796,5,.9);for(const n of va)e.loft("y",[[-.478,0,.059,.083],[-.439,0,.206,.11],[-.335,0,.117,.096],[-.277,0,.071,.052]],yn,5,0,.246*n);return e.mesh()}const nh={grip:Kp(),bracer:Yp(),shield:$p(),kilt:Zp(),straw:jp(),fan:Qp(),recurve:Jp(),tassel:eh(),arrow:th()};function Xr(e){const n=new se;n.loft("x",[[-2.16,0,.97,.96,.73],[-1.56,.05,1.11,.854,.92],[-1.11,.026,1.16,.793],[-.6,.048,1.24,.76],[-.16,.059,1.32,.716],[.21,.11,1.298,.664],[.553,.124,1.268,.648],[.71,.23,1.018,.519]],W,22,0,0,(t,i,a)=>{t[2]+=e*(a*.059-.052),t[0]+=.13*t[1]*a/8}),n.oval(-.19,.59,e*-.24,.87,.759,.658,W,0,16),n.line([[-.66,.87,e*-.18],[.014,1.095,e*-.57],[.591,1.09,e*-.71],[1.11,.958,e*-.565],[1.385,.777,e*-.46]],.467,W,0,14,.641),n.oval(1.282,.866,e*-.534,.423,.336,.309,W,0,16),n.oval(1.214,1.095,e*-.691,.264,.079,.19,14262403,0,10);for(let t=0;t<4;t++){const i=1.015-.608*t,a=.555-.077*(t-1)**2;n.oval(a,i,e*.57,.426,.341,.396,W,0,14),n.line([[-1.433,i*.69,e*.529],[-.81,i*.82,e*.744],[-.136,i*.91,e*.844],[a,i,e*.884]],.064,W,0,7,1.1)}return n.mesh()}function ih(){return new se().loft("y",[[-.56,0,.208,.217,.79],[-.52,0,.395,.39,.91],[-.422,0,.491,.463],[-.284,0,.518,.485],[-.066,.016,.476,.46],[.186,.033,.463,.43],[.29,.026,.482,.438],[.393,.033,.499,.47],[.449,.026,.464,.437],[.526,.031,.361,.31,.93],[.558,.032,.225,.192,.82]],W,13).mesh()}function ah(){const e=new se;e.loft("x",[[-.499,-.021,.229,.225,.72],[-.46,.008,.43,.405],[-.29,.088,.485,.466],[.06,.114,.5,.49],[.32,.052,.485,.46],[.467,-.023,.392,.401],[.5,-.025,.274,.29]],W,22,0,0,n=>{n[2]+=n[1]*.168});for(const n of[-1,1]){const t=[[-.469,-.162,.371],[-.308,-.153,.421],[0,-.096,.45],[.31,-.175,.422],[.472,-.197,.331]];e.line(t.map(([i,a,r])=>[i,a,r*n]),.038,We,0,8);for(let i=0;i<6;i++){const a=-.42+i*.164;e.oval(a,.158-a*a*.718,n*(.52-.37*a*a),.022,.105,.053,me,.86,9),e.line([[a-.063,.501-a*a*.865,.213*n],[a-.063,.347-a*a*.94,.44*n],[a-.063,-.086-a*a*.63,.453*n]],.014,We)}}return e.mesh()}function rh(){const e=new se;return e.loft("y",[[-1.01,.024,.38,.29,.65],[-.93,.024,.72,.62,.72],[-.72,.006,.93,.81,.93],[-.44,0,1.04,.86],[0,0,.94,.75],[.32,0,.83,.69,.94],[.62,.04,.49,.47],[.89,.06,.33,.32,.72],[1.077,.076,.45,.395,1.1],[1.23,.09,.52,.53,.927]],W,48,0,0,(n,t,i)=>{const a=1+(.022+.01*i)*Math.sin(t*7+i*.136)+.021*Math.sin(t*12-i*.17);n[0]*=a,n[2]*=a,n[1]+=.018*Math.cos(6*t+i)}),e.mesh()}function oh(){const e=new se,n=13866352,t=11364693;e.loft("y",[[-2.08,.63,.42,.37,.61],[-1.91,.51,1.09,.98,.83],[-1.61,.35,1.641,1.495],[-1.28,.16,1.96,1.906],[-.78,.112,2.165,2.188],[-.41,.074,2.202,2.319],[.08,.01,2.244,2.39],[.64,-.147,2.422,2.425],[1.23,-.233,2.411,2.327],[1.688,-.291,2.177,2.138],[2.15,-.316,1.741,1.829],[2.563,-.326,1.082,1.217],[2.755,-.326,.489,.557]],n,44,0,0,i=>{const a=Math.abs(i[2]),r=i[1];i[0]>0&&(i[0]+=(.271*Math.exp(-((a-1.154)**2+(r+.704)**2*2.8))-.176*Math.exp(-((a-1.032)**2+(r-.226)**2*5.3)))*i[0]/2.286)});for(const i of[-1,1])e.oval(-.37,-.51,2.272*i,.391,.61,.204,n,0,18),e.oval(-.22,-.509,2.361*i,.248,.416,.127,t,0,12),e.oval(1.908,.05,.932*i,.259,.208,.546,13931891,0,22),e.line([[2.179,-.008,.453*i],[2.169,-.061,.692*i],[2.143,-.085,.953*i],[2.079,-.036,1.235*i],[1.85,.021,1.47*i],[1.658,.109,1.59*i]],.042,5189676,0,8,.683),e.line([[2.217,.763,.53*i],[2.09,.803,.968*i],[1.947,.764,1.29*i],[1.688,.621,1.63*i]],.048,9723978,0,9,.711),e.oval(2.33,-.74,.24*i,.172,.144,.161,n,0,18),e.oval(2.413,-.821,.193*i,.054,.046,.082,t,0,10),e.line([[2.221,-1.118,-.016*i],[2.204,-1.084,.183*i],[2.159,-1.128,.338*i],[2.097,-1.16,.485*i]],.088,11359564,0,10,.556);e.oval(2.218,-.557,0,.327,.318,.295,14391157,0,22),e.oval(2.211,-1.245,0,.091,.086,.314,12345431,0,26),e.line([[2.155,-1.134,-.404],[2.299,-1.179,0],[2.155,-1.134,.404]],.035,8734782),e.loft("y",[[1.66,-.39,2.248,2.244],[2.05,-.337,1.96,2.015],[2.534,-.327,1.284,1.411],[2.794,-.4,.48,.668]],5323059,42,0,0,(i,a,r)=>{i[1]+=Math.cos(a)*.318*(1-r/3)+.052*Math.sin(a*24)});for(let i=0;i<21;i++){const a=i*.072-.68;e.line([[.701,2.598,a-.12],[1.458,2.199,a],[1.837,1.808-.149*Math.cos(i*.64),a+.218],[1.855,1.447+.167*Math.sin(i*1.2),a+.297]],.055,i%3?4665902:6571065,0,6,.432)}return e.mesh()}function sh(){const e=new se,n=(t,i,a)=>{const r=1+.019*Math.sin(i*9+a*.47)+.029*Math.cos(i*5-a*.163);t[0]*=r,t[2]*=r,t[1]+=.074*Math.sin(i*3+a*.18)};e.loft("y",[[-9.15,-.311,.73,1.02],[-8.844,-.308,1.868,2.243],[-8,-.178,2.482,2.632],[-6.31,-.25,3.024,2.953],[-4.11,-.17,3.127,3.211],[-3.78,-.181,3.141,3.258],[-3.52,-.232,2.888,2.96,.871],[-2.82,-.19,3.06,3.122],[-.914,-.1,3.151,3.22],[1.11,-.083,3.153,3.455],[3.155,-.114,3.25,3.63],[4.21,-.378,3.14,3.492],[5.455,-.879,2.027,3.321],[6.91,-1.105,1.651,3.12],[8.639,-.84,1.482,2.956],[9.25,-.75,1.407,2.402],[9.784,-.834,.78,1.285]],W,44,0,0,n);for(const t of[-1,1])e.loft("y",[[1.387,-.068,3.142,3.43,.9],[2.206,-.07,3.36,3.49],[2.77,-.07,3.426,3.669],[3.251,-.07,3.551,3.767],[3.465,-.07,3.428,3.614]],t>0?14926996:13413764,44,0,0,(i,a,r)=>{i[1]+=i[2]*t*.477+t*.218,n(i,a,r)});for(const[t,i]of[[-.971,.233],[-1.664,-.131]])e.loft("y",[[t-.743,-.088,3.114,3.351,.852],[t-.562,-.077,3.248,3.466],[t,-.079,3.279,3.49],[t+.549,-.071,3.325,3.54],[t+.7,-.071,3.137,3.335,.982]],9059892,36,0,0,(a,r)=>{a[1]+=a[2]*i+.137*Math.sin(r)});return e.mesh()}const lh={infant:oh(),swaddle:sh(),coinPouch:rh(),rightHand:Xr(1),leftHand:Xr(-1),finger:ih(),shoulderGuard:ah()};function qr(e){const n=new se(!0),t=e?[[.49,.15],[.31,.48],[-.14,.43],[-.49,.07]]:[[.51,.31],[.41,.49],[-.42,.49],[-.51,.37]],i=[...t,...t.slice().reverse().map(([c,S])=>[c,-S])],a=n.vertex(.19,0,0,me,1,.8),r=n.vertex(-.11,0,0,We);let s=0;for(const[c,S,h]of[[.18,.159,me],[.24,.127,Ce],[.27,.102,W],[.85,.056,W],[.88,.068,me],[.97,.069,Ce],[1,.038,me],[1,-.081,We]]){const v=n.vertex(S,t[0][0]*c,t[0][1]*c,h,1,.5);for(const[p,m]of i.slice(1))n.vertex(S-c*m*m*.31,p*c,m*c,h,1.45+p*.27,h===W?.16:.62);for(let p=0;p<8;p++){const m=(p+1)%8;s?n.quad(s+p,v+p,v+m,s+m):n.triangle(a,v+p,v+m),h===We&&n.triangle(r,v+m,v+p)}s=v}for(const c of[-1,1]){n.line([[.109,0,.09*c],[.079,.183,.25*c],[.056,.273,.36*c]],.02,Ce,.67),n.line([[.11,0,.08*c],[.084,-.116,.245*c],[.066,-.253,(e?.126:.369)*c]],.015,me,.66);for(const[S,h]of t)n.oval(.068-h*h*.24,S*.922,h*.922*c,.034,.019,.028,Ce,.8,6)}return n.oval(.16,0,0,.111,.088,.121,Ce,.85),n.mesh()}function ch(){const e=new se;for(let n=0;n<4;n++){const t=.5-n*.24;e.loft("y",[[t-.286,0,.476,.418,.58],[t-.258,0,.507,.46],[t-.211,0,.507,.448],[t-.049,0,.49,.316],[t,0,.426,.271,.61]],W,16,.67,0,(i,a)=>{i[0]=Math.sign(i[0])*.501*Math.pow(Math.abs(i[0])*2,.53),i[2]*=1+.15*Math.abs(Math.cos(a))});for(const i of[-1,1]){e.line([[-.46,t-.249,.253*i],[0,t-.249,.467*i],[.46,t-.249,.253*i]],.017,n===3?Ce:me,.66);for(const a of[-.315,0,.315])e.oval(a,t-.119,(a?.347:.391)*i,.033,.035,.036,Ce,.57,6)}}return e.mesh()}function fh(){const e=new se;return e.loft("y",[[-.246,0,.232,.009],[-.19,0,.213,.024],[-.127,0,.146,.036],[-.06,0,.081,.051],[.055,0,.067,.049],[.124,0,.046,.035]],W,18,.89,0,(n,t,i)=>{i<3&&(n[1]-=.053*Math.sin(t)**2)}),e.line([[-.231,-.246,0],[-.13,-.282,0],[0,-.298,0],[.13,-.282,0],[.231,-.246,0]],.014,yn,.99),e.oval(0,0,0,.061,.065,.065,me,.8),e.mesh()}function Kr(e){const n=new se;n.loft("x",[[-.102,0,.043,.038],[.036,0,.052,.037],[.142,0,.069,.023],[e?.235:.366,0,.003,.003]],W,12,.89);const t=e?[[.018,0,0],[.04,.14,0],[-.059,.233,0],[-.21,.203,0],[-.265,.127,0]]:[[0,0,0],[.017,-.114,0],[.128,-.233,0],[.193,-.244,0]];return n.line(t,.053,W,.92,10,.17),e||n.line([[-.059,0,0],[-.004,.115,0],[-.063,.151,0]],.041,me,.72,8,.11),n.line([[-.107,0,0],[.035,0,0]],.052,me,.84),n.mesh()}function dh(){const e=new se;e.loft("x",[[-14,7,.38,.26],[-10,10,2.21,1.56],[-6,12.1,3.62,2.75],[-1,12.28,4.62,3.13],[3,10.23,3.39,2.7],[4.87,6.99,1.04,1.15]],W,14,.12);for(const n of[-1,1]){e.line([[-7,5,1*n],[-4,7,1.28*n],[0,8,1.02*n],[4.39,5.36,1*n]],.69,Ce,.81);for(let t=0;t<5;t++)e.line([[2-t*1.9,9,1.6*n],[2-t*2.24,12.4-t*.54,2.9*n],[-.9-t*2.89,16.47-t*1.63,1.62*n]],.74,W,.12,6,.29)}return e.mesh()}const uh={towerShield:qr(!1),leafShield:qr(!0),lamellar:ch(),ji:Kr(!1),poleHook:Kr(!0),battleAxe:fh(),helmetBrush:dh()};function ct(e,n,t,i,a,r,s,c,S=1){const h=(v,p,m)=>e.vertex(n+v*a*.5*(p<0?S:1),t+p*r*.5,i+m*s*.5,c,p<0?.63:.98);for(const v of[-1,1])e.quad(h(-v,-1,v),h(v,-1,v),h(v,1,v),h(-v,1,v)),e.quad(h(v,-1,v),h(v,-1,-v),h(v,1,-v),h(v,1,v)),e.quad(h(-1,v,-v),h(-1,v,v),h(1,v,v),h(1,v,-v))}function Qo(e=!1){const n=new se;if(ct(n,0,.108,0,.426,.228,.316,W,.71),ct(n,0,.337,.31,.238,.248,.921,5122073),ct(n,0,.632,.35,.956,.238,.235,W,.609),!e){ct(n,0,.247,.012,.437,.082,.339,3221536),ct(n,0,.51,.215,.28,.134,.82,6566693);for(const t of[-1,1])ct(n,.326*t,.796,.341,.204,.153,.274,4728085,.67),ct(n,.326*t,.9,.354,.243,.096,.298,7750695),ct(n,.33*t,.49,.35,.249,.14,.227,W,.38);ct(n,0,.764,.718,.219,.48,.205,W,.641),ct(n,0,.887,.72,.589,.112,.223,4597024,.79),ct(n,0,.951,.719,.747,.091,.235,W),ct(n,0,.355,.773,.183,.192,.036,8806984),ct(n,0,.352,.8,.119,.133,.021,3422259)}return n.mesh()}function Jo(e=!1){const n=new se;ct(n,0,0,-.263,.964,.967,.21,3745565);for(const t of[-1,1])ct(n,t*.475,0,0,.056,1,.85,W),ct(n,0,t*.471,0,1,.064,.9,W);if(!e){for(let t=-3;t<=3;t++)ct(n,t*.111,0,.02,t?.023:.041,.89,.51,W);for(const t of[-1,1]){ct(n,0,t*.162,.106,.922,.026,.58,W),ct(n,0,t*.348,.072,.919,.037,.59,W);for(let i=-3;i<4;i+=2)ct(n,i*.111,t*.254,.138,.137,.019,.48,W),ct(n,i*.111,t*.399,.146,.06,.065,.539,9331257)}ct(n,0,0,.055,.938,.036,.65,W),ct(n,0,-.505,.16,1.067,.068,1.009,4598045)}return n.mesh()}function ph(){const e=new se;e.oval(0,.154,0,.373,.37,.077,7034423,.78,12),e.oval(0,.154,.069,.306,.3,.092,3620404,.52,10),e.oval(0,.14,.159,.146,.145,.146,W,.77,9);for(let n=0;n<8;n++){const t=Math.PI*n/4;e.oval(.26*Math.sin(t),.154+.26*Math.cos(t),.127,.038,.039,.035,9990976,.81,5)}return e.line(Array.from({length:13},(n,t)=>[.304*Math.sin(t*Math.PI/6),-.187+.305*Math.cos(t*Math.PI/6),.239]),.05,W,.76,7),e.mesh()}const hh={bracket:Qo(),lattice:Jo(),knocker:ph()},es={bracket:Qo(!0),lattice:Jo(!0)},zn=[-1,1];function mh(){const e=new se;return e.loft("y",[[-9.64,-.64,3.26,3.34,.44],[-8.25,-.72,2.91,2.89,.75],[-6.85,-.36,2.51,2.4,.78],[-5.6,-.17,2.19,2.38,.66],[-3.38,-.34,2.62,2.67,.61],[-1.9,-.58,2.68,2.74,.47]],W,20),e.mesh()}function _h(){const e=new se,n=11373915;e.loft("y",[[1.64,-.53,5.72,5.04,.52],[1.97,-.48,5.81,5.11,.91],[2.38,-.54,5.79,5.07,1.08],[3.45,-.59,5.57,4.98],[4.91,-.62,5.08,4.66],[6.01,-.73,4.28,3.91],[6.92,-.78,2.83,2.76],[7.67,-.86,1.05,1.08]],W,40,.79,0,(t,i,a)=>{a<4&&(t[1]+=(.48*Math.cos(i)-.47*Math.max(0,Math.cos(i))**26)*(1-a*.215)),t[0]+=.061*Math.sin(10*i)});for(const t of zn){const i=[[5.49,1.57,0],[5.35,1.92,1.14*t],[4.77,2,2.46*t],[3.79,1.91,3.52*t],[1.97,1.81,4.62*t],[-.47,1.54,5.28*t],[-4.19,1.24,3.98*t],[-6.47,1.16,0]];for(const r of[0,.29,1.37])e.line(i.map(([s,c,S])=>[s-r*.123,c+r,S*(1-r*.016)]),r===0?.143:.088,r?n:4207915,.82,6);for(let r=1;r<6;r++){const[s,c,S]=i[r];e.oval(s,c+.76,S,.118,.126,.12,n,.67,6)}e.line([[3.72,3.26,3.29*t],[3.14,4.49,3.22*t],[1.19,6.65,2.62*t],[-.76,7.48,1.02*t]],.131,n,.84,6,.66);for(let r=0;r<2;r++){const s=.19*r;e.loft("y",[[-4.21+.41*r,.38,2.18-s,.17,.76],[-3.84+.31*r,.39,2.61-s,.387,1.12],[-2.94,.27,2.46-s,.63],[-1.72,.177,2.39-s,.73],[-.36,.41,2.68-s,.87],[1.42,.88,3.21-s,.86],[2.38,1.29,2.14,.61,.61]],r===0?4930346:W,19,.786,(4.32+.175*r)*t,(c,S,h)=>{c[2]-=t*(.032*c[0]*c[0]+.046*Math.max(0,h-3)),h<3&&(c[1]+=.16*c[0])})}e.line([[3.97,1.77,3.68*t],[2.93,.084,4.26*t],[2.46,-1.96,4.34*t],[2.82,-3.33,4.16*t],[.44,-3.88,4.78*t],[-1.73,-4.04,4.38*t]],.141,n,.8,6,.74),e.oval(.52,.63,5.24*t,1.33,1.21,.258,W,.87,14);const a=[];for(let r=0;r<=15;r++){const s=r*.498,c=1.25-r*.068;a.push([.49+c*Math.cos(s),.65+c*Math.sin(s),t*(5.29+.155*(1-c*c))])}e.line(a,.142,n,.87,6,.75)}for(let t=0;t<5;t++){const i=1.52-1.379*t;e.loft("y",[[i-1.61,-2.45,4.14,4.81+t*.21,1.22],[i-1.44,-2.45,4.21,4.94+t*.21],[i+.061,-2.47,3.84,4.69+t*.21,.53]],W,21,.71,0,(a,r)=>{a[1]+=1.52*Math.cos(r)})}e.loft("y",[[6.91,-.91,2.24,1.99],[7.48,-.91,1.98,1.57],[7.85,-1,1.12,1.04],[8.86,-1,.963,.972],[9.42,-1,1.36,1.27]],n,16,.88);for(const t of zn)e.line([[5.61,1.71,0],[5.43,2.72,.86*t],[5.03,3.99,.56*t],[4.41,5.11,.719*t],[2.91,6.61,.472*t],[-.91,7.71,.541*t]],.163,n,.82,7,.88),e.line([[5.32,2.61,.51*t],[5.015,3.49,1.81*t],[4.43,3.87,2.41*t],[4.36,3.414,2.61*t],[4.7,3.42,2.09*t]],.147,W,.881,6,.75);return e.oval(5.42,2.64,0,.34,.79,.631,W,.86,12),e.oval(5.69,2.69,0,.194,.46,.34,n,.83,10),e.mesh()}function gh(){const e=new se;e.loft("y",[[3.3,0,4.8,5.56,.69],[9,0,5.51,7.26],[13,-.54,5.77,7.35],[14.9,-.58,4.93,6.72]],W,18,.65);for(let n=0;n<5;n++){const t=5.04+n*1.85,i=5.25+.24*n,a=6.48+.351*n;e.loft("y",[[t,-.14,i,a,.76],[t+.26,-.14,i+.08,a+.08,1.33],[t+1.88,-.23,i-.27,a-.34,.58]],W,20,.82);for(let r=-3;r<=3;r++){const s=r*.375,c=Math.cos(s)*i-.1,S=Math.sin(s)*a;e.line([[c,t+.21,S],[c-.27,t+1.74,S*.965]],.116,We,0,4),e.oval(c,t+.57,S,.18,.19,.21,me,.85,5)}}for(const n of zn)e.line([[4.1,12,5.92*n],[5.27,8.56,3.43*n],[5.12,5.84,1.06*n]],.199,5056795);return e.loft("y",[[3,0,5.57,6.56],[5,0,5.79,6.84]],We,16),e.oval(5.72,4.14,0,.64,1.27,1.97,me,.92,10),e.oval(6.13,4.14,0,.43,.87,1.21,2121040,.54),e.mesh()}function vh(){const e=new se;e.loft("y",[[-.96,0,.119,.119,.73],[-.904,0,.258,.258],[-.806,0,.389,.389],[-.712,0,.466,.466,1.089],[-.543,0,.524,.524],[-.48,0,.518,.518,.8],[-.146,0,.391,.391,.611]],W,24,.87);for(let n=0;n<3;n++){const t=-.538+n*.179,i=.556-.044*n;e.loft("y",[[t-.066,0,i-.041,i-.041,.641],[t+.076,0,i-.008,i-.008],[t+.117,0,i,i]],W,20,.844),e.loft("y",[[t+.104,0,i+.007,i+.007],[t+.125,0,i+.017,i+.017],[t+.16,0,i+.012,i+.012],[t+.176,0,i-.013,i-.013,.632]],me,20,.83)}for(let n=0;n<10;n++){const t=n*Math.PI/5;e.oval(.544*Math.cos(t),-.478,.544*Math.sin(t),.036,.041,.036,Ce,.89,6)}return e.mesh()}function Sh(){const e=new se,n=42,t=32;for(let i=0;i<=t;i++){const a=i/t;for(let r=0;r<=n;r++){const s=2*r/n-1,c=Math.sin(12*s+2*a)+.41*Math.cos(23*s-3*a),S=r===1||r===41||i===30||i===28&&r%3===2,h=Math.abs(s)*.72+Math.abs(a-.52),v=Math.abs(h-.25)<.022||h<.091,p=-3.4*a*a+c*(.39+a*.76)+Math.abs(s)**2*(3.2-2.8*a),m=-a*(22.8-Math.abs(s)**3*3.6+.62*c)+1,g=s*(7.46+5.36*a)+.66*a*a*Math.cos(a*6),E=e.vertex(p,m,g,S||v?Ce:W,.87+.14*c-.14*a,S?.41:.07);i&&r&&e.quad(E-n-2,E-1,E,E-n-1)}}return e.mesh()}function Mh(){const e=new se;e.loft("y",[[4.11,-1.87,2.69,2.51],[5.76,-1.89,3.14,2.784],[6.42,-1.89,2.2,2.21],[7.14,-1.74,2.11,2.09],[8.47,-1.84,1.91,1.819],[9.24,-2.03,1.317,1.35]],Cn,32,.04,0,(n,t)=>{n[1]+=.196*Math.sin(6*t)});for(const n of[5.78,6.24,6.52])e.loft("y",[[n,-1.61,3.12,2.9],[n+.19,-1.66,3.21,3.01],[n+.289,-1.72,3.12,2.937]],n===6.24?me:W,30,.81);for(const n of zn){e.line([[1.51,6.13,.44*n],[1.31,7.61,1.42*n],[.21,9.19,1.732*n],[-2.21,10.13,1.36*n],[-4.19,9.12,1.61*n],[-4.64,6.218,.83*n]],.314,W,.845,9);const t=[];for(let i=0;i<=19;i++){const a=i*.447-1.66,r=1.474-i*.063;t.push([.409+r*Math.cos(a),8.18+r*Math.sin(a),n*(1.676-.57*Math.cos(a))])}e.line(t,.243,me,.83,7,.54),e.oval(-1.85,7.24,n*4.84,.473,.483,.69,me,.861,10),e.oval(-1.85,7.24,n*5.24,.264,.291,.49,Ce,.879,9)}return e.line([[-1.85,7.24,-4.96],[-1.85,7.24,4.96]],.172,Ce,.83,9),e.oval(1.3,6.96,0,.51,.997,1.145,me,.799,12),e.oval(1.627,7,0,.389,.723,.687,1589815,.417,12),e.mesh()}function xh(){const e=new se,n=64,t=[-3,0,3].map(()=>[]);e.loft("y",[[1.82,-.76,5.62,4.72,.57],[2.61,-.48,5.87,4.84],[4.4,-1.03,5.78,4.89],[6.5,-1.49,5.88,4.73],[8.1,-2.37,5.81,4.48],[9.22,-3.05,5.68,4.22],[9.94,-3.58,4.68,3.73],[10.28,-3.22,3.66,3.09],[10.51,-3.18,2.49,2.34],[10.67,-3.11,.41,.47]],W,n,0,0,(i,a,r)=>{const s=Math.sin(r*.31);i[0]+=.144*Math.cos(8*a+r*.061),i[1]+=(.37+s*1.17)*Math.cos(a)+.177*Math.sin(5*a),i[2]*=1+.056*Math.cos(6*a+.04*r);const c=Math.round(a*n/(Math.PI*2));for(let S=-1;S<=1;S++)r>=1&&c===(3*S+n)%n&&t[S+1].push([i[0]+.042,i[1]+.034,i[2]])});for(const i of t)e.line(i,.081,11834736,.41,6);for(const[i,a,r]of[[2.27,1.17,5325106],[1.79,.11,Ce],[2.82,.118,me]])e.loft("y",[[i-a*.52,-.5,5.987,5.21,.59],[i-a*.32,-.48,6.11,5.28],[i+a*.48,-.55,6.113,5.316],[i+a*.54,-.65,5.992,5.24,.66]],r,48,.73,0,(s,c)=>{s[1]+=.41*Math.cos(c)});e.oval(5.68,2.92,0,.43,1.11,.972,me,.86,16),e.oval(6.007,2.916,0,.285,.86,.664,1456433,.36,16);for(const i of zn){for(let a=0;a<3;a++){const r=5.401-.19*a*a,s=(1.12+a*.924)*i;e.oval(r,2.64-.063*a,s,.166,.219,.189,Ce,.72,7)}e.loft("y",[[-14.4,-13.5,.097,.77,.58],[-13.92,-13.61,.194,.913],[-10.9,-12.46,.211,1.06],[-7,-10.63,.23,1.21],[-3.14,-9.9,.231,1.06],[.6,-9.12,.268,1.08],[3.87,-8.59,.249,1.176],[6.317,-7.53,.41,1.01],[7.48,-5.88,.366,1.117]],W,18,0,3.04*i,(a,r,s)=>{a[0]+=.296*Math.sin(2*r+.187*s),a[1]+=.84*Math.sin(r)+i*.51,a[2]+=i*(.64*Math.cos(s*.89)+.371*Math.cos(r))})}return e.mesh()}function Yr(e=!1){const n=new se;if(e){n.loft("x",[[26,0,1.52,.86],[29,.35,2.2,1],[30,.57,4.55,1.04],[33,1.15,4.36,.96],[37,2.3,3.57,.74],[41,4.81,2.57,.56],[45,9.48,.22,.11]],W,6,.96),n.line([[28,-1.6,0],[32,-3.47,0],[37,-1.29,0],[41,2.1,0],[45,9.41,0]],.33,Ce,.84,6,.4);for(const t of zn)n.line([[28,0,.93*t],[31,.71,1.08*t],[36,2.5,.91*t],[40,4.62,.6*t]],.26,me,.93,6,.45)}else{n.loft("x",[[3,0,2.17,.73],[7,0,1.86,.63],[24,0,1.46,.42],[29,0,1.17,.32],[33,0,.054,.029]],W,4,.96),n.line([[2.51,-4.81,0],[3.74,-3.2,0],[3.73,3.23,0],[2.51,4.81,0]],.88,me,.91),n.line([[-6,0,0],[3.27,0,0]],.96,We);for(let t=-1;t<=3;t++)n.oval(t*1.74-3,0,0,.34,1.05,1,me,.82,6);n.oval(-6.07,0,0,1.12,1.72,1.52,Ce,.91)}return n.mesh()}function Eh(){const e=new se;return e.loft("y",[[-.49,.014,.469,.461,.576],[-.459,.01,.51,.496],[-.37,.01,.502,.49]],2628888,18,.039,0,(n,t)=>{n[1]+=.068*Math.max(0,Math.cos(t))**3}),e.loft("y",[[-.399,.012,.483,.465],[-.326,.014,.502,.487],[-.163,.013,.478,.447],[-.081,-.024,.41,.429],[.015,-.073,.346,.389],[.194,-.149,.261,.383],[.381,-.184,.231,.392],[.513,-.202,.216,.383],[.56,-.203,.21,.36]],W,19,0,0,(n,t,i)=>{i<6&&(n[1]+=.079*Math.max(0,Math.cos(t))**3),n[2]*=1+.143*Math.cos(t)}),e.loft("y",[[.332,-.171,.243,.407],[.347,-.171,.252,.419],[.442,-.189,.247,.416]],We,18),e.mesh()}const bh=Eh(),Th=new se().loft("y",[[-.5,0,.19,.18],[-.29,0,.26,.25],[-.14,0,.21,.5],[.28,0,.11,.21],[.5,0,.021,.017]],W,6,.95).mesh(),Rh={throat:mh(),helm:_h(),cuirass:gh(),pauldron:vh(),cloak:Sh(),diadem:Mh(),kerchief:xh(),sword:Yr(),crescent:Yr(!0),boot:bh,point:Th},si=[-1,1];function Ah(){const e=new se;e.loft("x",[[-23,30,2.1,2,.66],[-22,29.7,5.6,4.7,.81],[-19,29.5,8.1,7.5],[-15,29.1,9.6,9.15],[-11,28.9,9.25,8.81],[-8,28.4,8.5,7.67,.81],[-4,27.2,8.3,7.51,.76],[1,27.1,9.1,8.36,.92],[6,27.6,10.4,8.78],[10,28.5,10.86,9.1],[14,28.5,10.21,8.94],[18,28,8.76,7.51],[21,28.9,6.7,5.3,.89],[22,29.6,4.1,3.3,.81]],W,22,0,0,(n,t,i)=>{n[2]*=1-.09*Math.cos(2*t),(i===10||i===11)&&(n[2]*=1+.048*Math.sin(t*5)**2)});for(const n of si){e.line([[-21,31,6*n],[-18,28,8.3*n],[-12,27,9.36*n],[-6.6,30,8.9*n]],.68,We),e.line([[6,34,8.3*n],[5,28,9.57*n],[3,20.5,6.6*n],[2,18,0]],1.01,We),e.line([[8,36,8*n],[13,30,10*n],[18.8,27,7.4*n],[22,25.7,1*n]],1.4,We),e.line([[8,36.6,8.3*n],[13,30.7,10.36*n],[18.8,27.75,7.9*n],[22,26.5,1*n]],.27,me,.87);for(const[t,i,a,r]of[[13,30,10.9,1.9],[-15,27.5,9.93,1.2],[18.4,27.5,8.57,.89]])e.oval(t,i,a*n,r,r,.54,me,.96,10),e.oval(t,i,(a+.46)*n,r*.56,r*.56,.32,Ce,.8,7);e.oval(11,25,9*n,3.1,5,1.23,W)}return e.oval(22.5,26,0,1.4,2.3,2.3,me,.78),e.mesh()}function wh(){const e=new se;return e.loft("y",[[-5,1,6.48,5.91,.64],[-1,1,8.1,7.56,.79],[3,2,8.4,7],[7,2.88,7.55,5.9],[10,4,6.82,5.15],[13.8,6.1,6.02,4.46],[16,7.9,5.58,4.17],[18.1,9.72,4.53,3.64],[19.2,11.67,2.6,2.6]],W,20,0,0,(n,t,i)=>{i>2&&(n[2]*=1+.043*Math.cos(4*t+i*.52))}),e.mesh()}function ts(e=1){const n=new se;n.loft("y",[[6,-4.61,1.67,.99],[9,-3.59,1.9,1.56],[12,-1.792,2.053,1.71],[16,1.56,2.31,1.69],[18,4.159,2.181,1.47],[20.24,7.84,2.009,1.42],[20.46,8.763,.56,.91]],W,13);for(const t of si)for(let i=0;i<(t>0?92:49);i+=e){const a=i/(t>0?91:48),r=Math.cos(23.69*i),s=Math.sin(3.388*i),c=-4.84+15.24*a*a,S=7.44+13.39*Math.sin(1.52*a),h=(t>0?.933:.675)*(.891+.226*s),v=.253*a+r*.41;an(n,[[c+.679,S-.637,.173*t],[c-.41+v,S+r*.21,(1.32+.551*s)*t],[c-.62+.52*v,S-.983*h,(2.911-.206*a+.44*s)*t],[c-.454+v,S-2.873*h,(3.914-a*.423+.512*s)*t],[c-1.71+v,S-5.14*h,(4.74-.323*a+.179*r)*t],[c-3.92+v,S-7.28*h,(5.071-.279*a+.32*s)*t],[c-5.02+r*1.17,S-9.05*h,(4.94+.74*r)*t]],(.364+.111*r)*Math.sqrt(e),.711+.682*s*s)}return n.mesh()}function Ch(){const e=new se;e.loft("x",[[-4,0,2.22,2.54,.71],[-2,-.1,4.67,3.721,.88],[0,-.7,5.78,4.052],[2,-.8,5.46,4.398],[3.17,-.65,4.999,4.246],[4.39,-.41,4.105,3.89],[5.57,-.451,3.774,3.46],[7.364,-.777,3.527,3.062],[9.125,-1.115,3.272,2.663,.87],[10.724,-1.4,3.061,2.617,.76],[11.819,-1.34,2.989,2.729,.57],[12.413,-1.351,3.035,2.861,.347],[13.245,-1.359,2.821,2.779,.21],[13.854,-1.489,2.514,2.76,.174]],W,30,0,0,(n,t,i)=>{i>1&&i<7&&(n[2]*=1-.068*Math.sin(3*t)**2),i>4&&(n[1]+=.125*Math.cos(3*t))}),e.loft("x",[[11.83,-1.61,2.724,2.56,.58],[12.61,-1.616,2.876,2.93,.711],[13.38,-1.598,2.872,3.033,.78],[14.415,-1.451,2.576,2.795],[15.11,-1.417,2.194,2.378],[15.468,-1.453,1.58,1.893],[15.606,-1.337,.92,1.37,.79]],4273975,24,0,0,(n,t,i)=>{n[2]*=1-.072*Math.cos(3*t+.016*i)}),e.oval(13.717,-3.519,0,1.322,.843,2.197,4601656,.09,14);for(const n of si)e.loft("y",[[3.36,-.749,.92,.981,.626],[4.162,-.529,1.261,.972],[5.451,-.51,1.164,.917],[6.631,-.324,.857,.652,.86],[7.348,-.116,.532,.473,.661],[7.927,-.044,.138,.165,.41]],W,16,0,2.108*n,(t,i,a)=>{t[2]+=n*(t[1]-3.39)*.298,a>0&&a<5&&(t[0]-=.444*Math.max(0,Math.cos(i))**5)}),e.line([[.46,4.211,2.54*n],[.511,5.491,2.717*n],[.493,6.653,3.081*n],[.163,7.731,3.38*n]],.393,4534315,0,9,.109),e.line([[.731,4.23,2.42*n],[.589,5.378,2.18*n],[.43,6.823,2.822*n],[.139,7.721,3.15*n]],.141,W,0,7,.29),e.oval(3.384,.851,4.027*n,1.583,1.21,.399,W,0,15),e.oval(3.72,.741,4.277*n,.871,.57,.253,3022102,.249,13),e.oval(3.823,.722,4.45*n,.473,.441,.133,854024,.511,12),e.oval(4.075,.905,4.577*n,.109,.066,.047,yn,.16,6),e.line([[2.644,.824,4.217*n],[3.206,1.265,4.392*n],[3.963,1.252,4.386*n],[4.66,.73,4.133*n]],.164,3745572,0,6,.319),e.line([[2.65,.823,4.201*n],[3.34,.273,4.398*n],[3.936,.143,4.332*n],[4.637,.751,4.116*n]],.121,3352610,0,6,.323),e.line([[2.963,1.46,4.104*n],[3.322,1.668,4.117*n],[4.039,1.39,4.118*n],[4.837,.841,3.741*n]],.212,W,0,7,.33),e.oval(13.827,-.941,2.758*n,1.024,.783,.235,1906197,.066,14),e.oval(14.242,-.951,2.866*n,.65,.518,.164,1051658,.071,11),e.line([[13.214,-1.531,2.916*n],[12.943,-.782,2.833*n],[13.796,-.151,2.801*n],[14.54,-.168,2.559*n],[14.925,-1.049,2.436*n],[14.322,-1.746,2.79*n]],.244,5324599,0,7,.49),e.line([[15.341,-2.824,.128*n],[14.97,-2.984,1.654*n],[13.942,-3.241,2.484*n],[12.314,-3.044,2.69*n],[11,-2.482,2.411*n]],.107,Cn,0,6,.521),e.line([[1.1,4.32,.01*n],[1.32,2.83,3.62*n],[1.44,-1.39,4.55*n],[1.6,-4.2,3.49*n],[2,-6.14,.45*n]],.58,We),e.line([[1.3,-.97,4.55*n],[6,-1.52,3.94*n],[11,-2.3,3.34*n]],.42,We),e.line([[9.7,2.34,0],[10.16,1.29,2.53*n],[10.56,-1.31,3.15*n],[10.92,-3.42,2.54*n],[11.09,-4.6,0]],.61,We),e.oval(1.42,-.99,4.943*n,.824,.819,.276,me,.82),e.oval(10.65,-1.81,3.564*n,.78,.776,.36,Ce,.92);return e.mesh()}function ns(e=1){const n=new se;n.line([[-.833,4.61,0],[.941,5.261,.091],[3.319,4.342,.448],[5.34,3.339,.173]],1.137,W,0,8,.155);for(let t=0;t<43;t+=e){const i=t/42,a=-1.55+3.01*i,r=Math.sin(3.43*t);an(n,[[-2.019,4.161,a*.811],[-.147,5.256+r*.277,a],[1.319,5.355+.493*r,a*1.14],[3.474,4.431+.58*r,a*1.49+.23],[5.01+.915*r,3.337+.476*r,a*1.22+.57],[6.41+2.056*r,2.851+.318*r,a*1.045+.571]],.242+.032*r,.876+.417*r,!0)}return n.mesh()}function is(e=1){const n=new se;n.loft("y",[[-26,-7.3,.21,.53,.71],[-19,-6.87,.98,1.29],[-13,-5.32,1.987,1.82],[-6,-4.375,2.361,2.47],[-2,-2.326,2.678,2.32],[.211,-1.679,1.99,1.959]],W,14);for(let t=0;t<62;t+=e){const i=t*2.399,a=Math.cos(t*7.09),r=Math.cos(i),s=Math.sin(i),c=-27.561+a*3.105;an(n,[[-.459+r,.13,1.568*s],[-3.33+2.174*r,-3.05,2.368*s],[-4.696+2.48*r,-6.73,2.556*s],[-4.917+2.39*r+.438*a,-11.775,2.08*s+a*.429],[-6.333+2.214*r,-17.15+a,2.57*s-.43*a],[-7.16+2.142*r,-21.038+a*2,2.671*s+.593*a],[-7.9+2.978*r+.861*a,c+1.79,1.887*s+a*1.023],[-8.27+3.118*r+1.174*a,c,2.344*s+.591*a]],.446+.136*a,.921+.431*a,!0)}return n.mesh()}const Ph=new se().loft("y",[[-.5,0,.224,.25,.71],[-.44,0,.28,.29],[-.35,.02,.25,.24],[-.16,.024,.329,.31],[.19,.04,.5,.48],[.35,.015,.49,.46],[.5,0,.39,.4,.78]],W,12).mesh();function $r(e){const n=new se;return n.loft("y",[[-.648,0,.81,.854,.64],[-.58,.018,1.713,1.57,.92],[-.477,0,2.01,1.843],[-.322,.145,1.93,1.757],[-.172,e?.919:.267,e?2.811:2.422,e?2.46:2.17],[.048,e?1.59:.17,e?3.831:3.28,e?3.14:2.43],[.251,e?1.44:-.34,e?4.516:3.888,e?3.87:2.89],[.413,e?.8:-.45,e?5.224:4.132,3.34],[.563,e?.23:-.17,e?5.59:4.483,3.768],[.721,-.18,4.913,3.65],[.917,-.29,3.961,3.165],[1.103,-.39,1.89,1.85,.881],[1.178,-.44,.584,.6,.61]],W,16,0,0,(t,i,a)=>{if(a>=3&&a<11){const r=.077*Math.cos(3*i+a*.317);t[2]*=1+r,t[0]+=.994*r}}),n.mesh()}function Lh(){const e=new se;return e.loft("y",[[-.517,0,1.63,1.473,.112],[-.451,.017,1.727,1.544,.19],[-.335,.018,1.492,1.291,.257],[-.226,.047,1.314,1.146,.48],[-.131,.047,1.265,1.132,.71],[.014,.013,1.234,1.141,.882],[.161,.027,1.325,1.175],[.282,-.019,1.506,1.311],[.393,-.082,1.814,1.55],[.521,-.106,1.913,1.713,.94],[.59,.023,1.418,1.35,.83],[.643,.037,.673,.674,.7]],W,14,0,0,(n,t)=>{n[2]*=1-.057*Math.sin(t*4)}),e.mesh()}function yh(){const e=new se;return e.loft("y",[[-1.63,.26,2.357,1.986,.54],[-1.523,.24,2.518,2.096],[-1.232,.238,2.511,2.079],[-.852,.17,2.443,2.046],[.195,-.092,2.184,1.886],[.599,-.245,1.995,1.851],[.804,-.471,1.804,1.776,.69]],3419180,16,.08,0,(n,t,i)=>{n[2]*=1+.092*Math.cos(t),n[0]+=Math.min(0,Math.cos(t))*Math.cos(t)*.226,i>2&&(n[1]+=.274*Math.cos(t))}),e.loft("y",[[.412,-.381,1.921,1.791,.66],[.973,-.511,1.891,1.746],[1.4,-.614,1.726,1.6],[2.621,-1.317,1.449,1.426],[3.389,-1.906,1.699,1.586],[4.173,-1.964,1.925,1.712],[4.818,-1.935,1.819,1.65],[5.76,-1.81,1.571,1.365,.666],[6.19,-1.687,.873,1.13,.414]],2498077,14),e.mesh()}function Dh(){const e=new se;e.loft("y",[[31.7,-3,10.71,8.402,.5],[33.48,-3.41,12.991,10.383,.94],[35.081,-3.572,13.29,10.197],[36.81,-3.49,12.42,9.28],[38,-3.18,10.271,8.114,.929]],W,24),e.loft("y",[[35.91,-2,9.723,9.677],[37.82,-2,10.61,9.21],[38.97,-2,9.68,8.77],[39.48,-2,8.89,7.863]],We,22);for(const n of si){const t=9.384*n;e.loft("x",[[-15.69,31.43,2.26,.223,.671],[-15.293,30.73,4.463,.551],[-14.48,30.22,5.498,.704],[-12.66,30.27,5.911,.863],[-10.1,30.36,6.041,.84],[-6.884,30.68,5.946,.907],[-3.347,31,5.445,.89],[.223,31.445,5.193,.716],[2.24,31.8,4.67,.477],[3.21,32.3,2.742,.27,.71]],W,18,0,t,(a,r)=>{a[2]+=n*(.6-.0184*(a[1]-29)**2+.112*Math.cos(a[0]*1.25)),a[1]+=.187*Math.sin(4*r)}),e.line([[-15.43,32.2,n*9.931],[-15.07,26.269,n*10.07],[-13.215,24.773,n*10.27],[-8.16,24.891,n*10.172],[-3.89,25.77,n*10.38],[.85,26.84,n*10.11],[2.52,31.11,n*10.39]],.391,me,.69,8),e.line([[-15.16,34.23,9.934*n],[-10.12,35.26,10.02*n],[-5.81,35.32,9.846*n],[1.56,35.67,9.441*n]],.39,Ce,.716);for(const a of[-13.94,-12.18,-10.42,-8.66,-6.9,-5.14,-3.38,-1.62]){const r=(a+14)/13;e.oval(a,26.29+r*r*1.9,10.629*n,.265,.265,.185,Ce,.726,6)}const i=-9.37;for(const a of si)e.line([[i,33.98,10.78*n],[i+3.04*a,31.45,10.96*n],[i+2.22*a,30.09,10.89*n],[i,27.64,10.84*n]],.241,Ce,.644,6),e.line([[i+a*1.018,30.68,10.95*n],[i+a*4.327,31.12,10.77*n],[i+a*4.22,29.583,10.886*n],[i+a*3.37,29.39,10.893*n]],.182,me,.64,6,.526);e.oval(i,30.71,n*10.72,1.48,1.48,.69,me,.92,12),e.oval(i,30.71,n*11.25,.846,.846,.38,1335639,.62,9),e.line([[-13.41,24.62,10.31*n],[-13.74,23.137,10.44*n]],.174,We),e.oval(-13.74,23.17,10.45*n,.52,.52,.52,Ce,.79,8);for(let a=-1;a<=1;a++)e.line([[-13.74,22.95,10.45*n],[-14.54+.51*a,19.64+.36*a,10.67*n]],.22,11677216,0,6,.88);e.line([[-12.249,37.47,8.386*n],[-12.939,39.27,5.71*n],[-12.594,40.47,0]],1.14,We),e.line([[-13.31,37.78,8.371*n],[-13.979,39.31,5.64*n],[-13.631,40.791,0]],.309,me,.87,7)}return e.mesh()}const as={saddle:Dh(),haunch:$r(!0),forearm:$r(!1),cannon:Lh(),hoof:yh(),barrel:Ah(),neck:wh(),mane:ts(),forelock:ns(),horseHead:Ch(),tail:is(),thigh:Ph},Uh={mane:ts(3),forelock:ns(3),tail:is(3)};function vn(e,n=!1){const t=[],i=[],a=[];let r=83217;const s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,c=(h,v,p,m,g,E,C,l)=>{n&&(E*=1.65);const o=Math.sin(m),f=Math.cos(m),T=[h,v,p],x=[h+g*o,v+C,p+g*f],R=[h+g*.48*o,v+C*.68,p+g*.48*f];for(const A of[-1,1]){const d=[R[0]+A*E*f,R[1]-.22*E,R[2]-A*E*o];if(e==="pine"||e==="crown"){const O=[h+A*E*f,v-.077*E,p-A*E*o],D=[x[0]+A*E*f,x[1]-.39*E,x[2]-A*E*o],U=A>0?1:0;A>0?(t.push(...T,...x,...O,...O,...x,...D),a.push(.5,0,.5,1,U,0,U,0,.5,1,U,1)):(t.push(...T,...O,...x,...O,...D,...x),a.push(.5,0,U,0,.5,1,U,0,U,1,.5,1))}else A>0?t.push(...T,...R,...d,...d,...R,...x):t.push(...T,...d,...R,...d,...x,...R);const M=l*(A<0?.96:1.06);for(const O of[l*.58,M,M*.84,M*.84,M*1.26,M])i.push(O,O,.94*O)}};if(e==="crown")for(let h=0;h<(n?24:95);h++){const v=h*2.3999,p=2*s()-1,m=Math.sqrt(1-p*p)*(.22+.17*s());c(Math.sin(v)*m,p*.39,Math.cos(v)*m,v+s()-.5,.18+s()*.225,.124+s()*.123,-.034+s()*.338,.89+p*.34+s()*.38)}else if(e==="pine")for(let h=0;h<(n?20:68);h++){const v=h*2.399,p=s();c(.04*Math.sin(v),p*.71-.29,.04*Math.cos(v),v,(1-p)*(.31+.22*s())+.065,.096+.134*(1-p),-.24+s()*.13,.86+p*.51+s()*.32)}else{const h=e==="grain";for(let v=0;v<(n?4:h?11:16);v++){const p=v*2.4,m=s()*.29,g=.51+s()*.48;if(c(Math.sin(p)*m,-.5,Math.cos(p)*m,p,.13+s()*.21,(h?.017:.011)+s()*.032,g,.64+s()*.53),h){const E=Math.sin(p)*(m+.219),C=Math.cos(p)*(m+.219);if(c(E,g-.57,C,p,.104,.052,.281,1.38),!n){for(const l of[-1,1])c(E,g-.55,C,p+l*.41,.146,.036,.184,1.25);c(E,g-.424,C,p,.149,.022,.221,1.58)}}}}const S=new li;return S.setAttribute("position",new sn(t,3)),S.setAttribute("color",new sn(i,3)),a.length&&S.setAttribute("uv",new sn(a,2)),S.computeVertexNormals(),S}function Sa(){const n=new Uint8Array(36864);for(let i=0;i<9216;i++){const a=Math.hypot((i%96+.5)/96-.5,(Math.floor(i/96)+.5)/96-.5)*2;n.set([255,255,255,Math.round(187*(1-Pi.smoothstep(a,.07,1)))],4*i)}const t=new pa(n,96,96);return t.magFilter=t.minFilter=Lt,t.needsUpdate=!0,new Mn({map:t,transparent:!0,depthWrite:!1,toneMapped:!1})}const Ii={...sp,...up,...Yo,...xp,...wp,...yp,...Hp,...as,...Rh,...nh,...lh,...uh,...qp,..._s,...Ku,...hh,...Qr},rs={...gp,...Uh,...ms};for(const[e,n]of Object.entries(Ii))la(e,n),la(e,eo(n));for(const[e,n]of Object.entries({...rs,...Jr,...es,...jo}))la(e,n);const Nh=zo(),Ih=Wo(),Ma=new Kt,Nn=Ma.getAttribute("position");for(let e=0;e<Nn.count;e++){const n=1-(Nn.getY(e)+.5)*.218;Nn.setX(e,Nn.getX(e)*n),Nn.setZ(e,Nn.getZ(e)*n)}Ma.computeVertexNormals();const fa=new Bn(.5,10,9),In=fa.getAttribute("position");for(let e=0;e<In.count;e++){const n=In.getY(e)+.5,t=(1-n)**.78;In.setX(e,In.getX(e)*t+.26*n*n+.101*Math.sin(n*6)),In.setZ(e,In.getZ(e)*t)}const os=new Mn({vertexColors:!1,toneMapped:!1});os.onBeforeCompile=e=>{e.vertexShader=`varying float flicker;
`+e.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   flicker=position.y+.5;
  `),e.fragmentShader=`varying float flicker;
`+e.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   diffuseColor.rgb=mix(vec3(1.,.86,.322),diffuseColor.rgb,smoothstep(.08,.54,flicker));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.086,.004),smoothstep(.45,1.,flicker));
  `)};const ss=new Mn({transparent:!0,depthWrite:!1,toneMapped:!1});ss.onBeforeCompile=e=>{e.uniforms.fireTime=Ni;const n=`varying vec3 plume; uniform float fireTime;
`;e.vertexShader=n+e.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  float h=position.y+.5;
  float seed=dot(instanceMatrix[3].xz,vec2(4.17,5.29));
  plume=vec3(h,position.x-.26*h*h-.101*sin(h*6.),seed);
  transformed.x+=h*h*(.113*sin(10.*h+seed-fireTime*5.)+.054*sin(19.*h-fireTime*9.));
  transformed.z+=.076*h*sin(seed+7.*h-fireTime*4.3);
 `),e.fragmentShader=n+e.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  float h=plume.x;
  float swirl=sin(fireTime*7.7-plume.z-11.*h+2.*sin(19.*plume.y-7.*h));
  float fleck=sin(fireTime*14.+plume.z-27.*h+1.3*swirl+33.*plume.y);
  float side=abs(plume.y)*3.24+smoothstep(.12,1.,h)*.34;
  float heat=clamp(.94-h*.88-.31*side+.146*swirl+.079*fleck,0.,1.);
  vec3 ember=mix(vec3(.82,.031,.004),diffuseColor.rgb,smoothstep(.08,.61,heat));
  diffuseColor.rgb=mix(ember,vec3(1.,.852,.364),smoothstep(.51,.88,heat));
  diffuseColor.a*=smoothstep(0.,.19,h)*(1.-smoothstep(.44,1.,h+.14*swirl+.069*fleck))*
   (1.-smoothstep(.29,1.,side+.085*swirl))*(.54+.46*heat);
 `)};function ls(e,n){function t(i){const a=new Jt(1,1,e,n);return a.setAttribute("emblem",new so(new Float32Array(a.attributes.position.count).fill(i),1)),a}return{banner:t(0),caoFlag:t(1),weiFlag:t(3),shuFlag:t(4),wuFlag:t(5)}}const hn={batter:Ma,stroke:Gu(),beam:new Jt,...Ii,...rs,...oa,...ls(15,6),tablet:new Jt,flame:fa,blaze:fa,glow:new Jt().rotateX(-Math.PI/2),smoke:new Jt,tread:new Jt(1,1).rotateX(-Math.PI/2),...ua(),crown:vn("crown"),pine:vn("pine"),grass:vn("grass"),grain:vn("grain"),contact:new Jt(1,1).rotateX(-Math.PI/2),plate:new Kt,trim:new Kt,rivet:new Bn(.5,10,7),brass:new gn(.5,.5,1,14),steel:new Ri(.5,1,12),paving:new Kt,block:new Kt,plaster:new Kt,robe:new gn(.34,.5,1,16),cloth:new Kt,lamp:new Bn(.5,12,8),box:new Kt,tube:new gn(.5,.5,1,12),skirt:new gn(.34,.5,1,14),tentRoof:new Ri(.5,1,8),cone:new Ri(.5,1,7),rock:ko(),bud:new Ol(.5,0),ball:new Bn(.5,11,8),wake:new Wl(.443,.5,27,1,.39,5.12).rotateX(-Math.PI/2),ring:new zl(.489,.011,5,48).rotateX(Math.PI/2)},Zr=ca(.026),Fh={...hn,...Yo,...as,...Qr,...ua(!1,!0),box:Zr,plate:Zr,block:ca(.018),paving:ca(.011)},Oh={...hn,...Object.fromEntries(Object.entries(Ii).map(([e,n])=>[e,eo(n)])),...Jr,...es,...Hl,...jo,sail:hn.sail,awning:hn.awning,...ua(!0),...ls(5,2),crown:vn("crown",!0),pine:vn("pine",!0),grass:vn("grass",!0),grain:vn("grain",!0),rivet:hn.bud,lamp:hn.bud,ball:new Bn(.5,6,4),brass:new gn(.5,.5,1,6),tube:new gn(.5,.5,1,6),steel:new Ri(.5,1,5),robe:new gn(.34,.5,1,7),skirt:new gn(.34,.5,1,7),rock:ko(!0)},cs=new Mn({transparent:!0,depthWrite:!1,opacity:.563});cs.onBeforeCompile=e=>{e.vertexShader=`varying vec4 footprint;
`+e.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    footprint=vec4(uv*2.-1.,length(instanceMatrix[1].xyz),length(instanceMatrix[0].xyz)/length(instanceMatrix[2].xyz));
    `),e.fragmentShader=`varying vec4 footprint;
`+e.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 p=footprint.xy;
    float grit=.042*sin(29.*p.x+11.*p.y)+.045*sin(p.x*7.-16.*p.y);
    float mask;
    if(footprint.w>3.){
      mask=(1.-smoothstep(.36,.97,abs(p.y)+grit))*(1.-smoothstep(.56,.99,abs(p.x)));
    }else{
      float edge=length(p)+grit;
      float shape=footprint.w<1.4?smoothstep(.15,.56,length(p+vec2(.28,0.))):1.-.42*smoothstep(.5,.97,-p.x);
      mask=(1.-smoothstep(.67,1.,edge))*(.46+.54*shape);
    }
    diffuseColor.a*=footprint.z*mask;
   `)};const xa=Sa();xa.blending=ai;xa.opacity=.63;const Ea=Sa();Ea.opacity=.43;Ea.onBeforeCompile=e=>{e.vertexShader=`varying float density;
`+e.vertexShader.replace("#include <project_vertex>",`
    density=length(instanceMatrix[2].xyz);
    vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
    mvPosition.xy+=position.xy*vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
    gl_Position=projectionMatrix*mvPosition;
  `),e.fragmentShader=`varying float density;
`+e.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    diffuseColor.a*=density;
  `)};const Qn=np(),Bh={elderHead:Wo(!0),banner:Qn,caoFlag:Qn,weiFlag:Qn,shuFlag:Qn,wuFlag:Qn,thatch:ip(),beam:Hu(),stroke:new Mn({color:16777215,vertexColors:!0,transparent:!0,blending:ai,depthWrite:!1,side:Ot}),tablet:gs(),smoke:Ea,glow:xa,flame:os,blaze:ss,batter:rt.ashlar,plaster:rt.plaster,cloak:zo(!0),tread:cs,roof:rt.tile,weiRoof:rt.tile,shuRoof:rt.tile,wuRoof:rt.tile,rock:rt.stone,paving:rt.pavement,block:rt.ashlar,ball:rt.linen,robe:rt.linen,cloth:rt.linen,crown:rt.crown,pine:rt.pine,grass:rt.leaves,grain:rt.leaves,contact:Sa(),wake:new Mn({transparent:!0,opacity:.43,depthWrite:!1}),ring:rt.signal,trim:rt.signal,lamp:rt.signal,plate:rt.metal,rivet:rt.metal,brass:rt.metal,steel:rt.metal},Gh=new Ne(0,1,0),Mi=new $t,Qi=new $t,Jn=new Ne,xi=new Bl,jr=new Ne,Hh=new Gl,Ji=new et;class Yh extends Fl{constructor(n=!1,t=!0){super(),this.dynamic=n,this.shadows=t}dynamic;shadows;state=[new $t];depth=0;batches=new Map;geometrySet=hn;transform(n,t,i,a,r,s,c,S,h){return xi.setFromEuler(Hh.set(a,r,s,"YXZ")),Mi.compose(Jn.set(n,t,i),xi,jr.set(c,S,h)),Qi.multiplyMatrices(this.state[this.depth],Mi)}push(n,t,i,a=0,r=0,s=0,c=1){const S=this.transform(n,t,i,a,r,s,c,c,c);this.depth++,(this.state[this.depth]??=new $t).copy(S)}pop(){this.depth--}setDistant(n,t=!1){const i=n?Oh:t?Fh:hn;if(this.geometrySet!==i){this.geometrySet=i;for(const[a,r]of this.batches)r.geometry=this.geometrySet[a],r.boundingSphere=null}}addShape(n,t,i=0,a=0){let r=this.batches.get(n);if(!r||r.count===r.instanceMatrix.count){const s=r?.count??0,c=new kl(this.geometrySet[n],Bh[n]??(n in oa?Ih:n in Ii?Nh:rt.wood),s?s*2:this.dynamic?384:56);r&&(c.instanceMatrix.array.set(r.instanceMatrix.array),c.setColorAt(0,Ji),c.instanceColor.array.set(r.instanceColor.array),this.remove(r),r.dispose()),c.count=s,c.castShadow=this.shadows&&!["stroke","beam","banner","weiFlag","shuFlag","wuFlag","tread","contact","wake","glow","flame","blaze","smoke","tablet","grass","grain","ring","lamp"].includes(n),this.shadows&&!["stroke","beam","contact","ring","tread","wake","smoke","glow"].includes(n)&&c.layers.enable(Vo),c.receiveShadow=!0,c.frustumCulled=!this.dynamic,this.dynamic&&c.instanceMatrix.setUsage(Vl),this.add(c),this.batches.set(n,c),r=c}r.setMatrixAt(r.count,Qi),r.setColorAt(r.count++,n in oa?Ji.setRGB(t,i,a):Ji.setHex(t))}face(n,t,i,a){this.transform(0,0,0,0,0,0,1,1,1),this.addShape(n,t,i,a)}part(n,t,i,a,r,s,c,S,h=0,v=0,p=0){this.transform(i,a,r,h,v,p,s,c,S),this.addShape(n,t)}rod(n,t,i,a,r,s,c,S,h="tube",v=S){Jn.set(r-t,s-i,c-a);const p=Jn.length();p<.001||(xi.setFromUnitVectors(Gh,Jn.normalize()),Mi.compose(Jn.set((t+r)/2,(i+s)/2,(a+c)/2),xi,jr.set(S,p,v)),Qi.multiplyMatrices(this.state[this.depth],Mi),this.addShape(h,n))}begin(){for(const n of this.batches.values())n.count=0}flush(){for(const n of this.batches.values())n.visible=n.count>0,n.count&&(n.instanceMatrix.clearUpdateRanges(),n.instanceMatrix.addUpdateRange(0,n.count*16),n.instanceMatrix.needsUpdate=!0,n.instanceColor.clearUpdateRanges(),n.instanceColor.addUpdateRange(0,n.count*3),n.instanceColor.needsUpdate=!0)}dispose(){for(const n of this.batches.values())n.dispose()}}export{Yh as B,zh as W,qh as a,ep as b,Wh as c,tp as d,Xh as e,di as n,Kh as s,Ni as w};
