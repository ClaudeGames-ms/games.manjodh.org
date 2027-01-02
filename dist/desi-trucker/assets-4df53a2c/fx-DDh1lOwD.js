import{D as e,F as t,K as n,Ut as r,Z as i,_ as a,st as o,v as s,w as c,x as l,z as u,zt as d}from"./legacy-1F6t6KRs.js";import{_t as f,dt as p,et as m,ft as h,it as g,mt as _,nt as v,pt as y,rt as b,st as x,tt as S,ut as C}from"./economy-nWPz3XCO.js";import{mt as w}from"./bus-DSBExWcd.js";import{$t as T,A as E,An as D,Ar as O,Bt as k,C as A,Cr as ee,Ct as j,D as te,Dr as M,Dt as ne,E as re,Er as ie,Et as ae,Ft as oe,G as se,Gn as N,H as ce,I as P,In as le,J as ue,Kn as de,Kt as fe,L as pe,Ln as me,Lt as F,M as he,Mn as ge,Mr as I,Mt as _e,N as ve,Nn as ye,Nr as be,Nt as xe,O as Se,Or as Ce,P as we,Pn as Te,Pt as Ee,Q as L,Qn as De,R as Oe,Rn as ke,Rt as R,S as Ae,Sr as z,St as B,T as V,Tr as je,Tt as Me,V as H,Vt as Ne,W as Pe,Wn as Fe,Xn as Ie,Yn as Le,Yt as Re,Zn as ze,_ as Be,_r as Ve,ar as He,br as Ue,bt as We,c as Ge,dr as Ke,en as qe,et as U,f as Je,fr as Ye,ft as Xe,g as W,gr as G,gt as Ze,h as Qe,hr as $e,ht as et,i as tt,ir as nt,jn as rt,jr as it,jt as at,kr as ot,l as K,lr as st,mr as ct,mt as lt,nr as ut,nt as dt,o as ft,or as pt,pr as mt,pt as ht,q,qn as gt,rt as _t,s as vt,sr as yt,st as bt,tr as xt,u as St,w as Ct,wr as wt,wt as Tt,xr as Et,xt as J,yr as Dt,z as Ot,zt as kt}from"./three.core-Bi5gHggb.js";import{n as At,t as jt}from"./later-B5gNUeWF.js";import{a as Mt,l as Nt,n as Pt,s as Ft,t as It,u as Lt}from"./relief-LuTmqU0E.js";import{$ as Rt,A as zt,B as Bt,C as Vt,I as Ht,J as Ut,L as Wt,M as Gt,N as Kt,O as qt,R as Jt,S as Yt,T as Xt,X as Zt,Y as Qt,Z as $t,at as en,ct as tn,dt as nn,ft as rn,it as an,k as on,lt as sn,nt as cn,ot as ln,q as un,st as dn,tt as fn,ut as pn,v as Y,w as mn,x as hn,y as gn,z as _n}from"./people-DQA62HuY.js";import{n as vn,t as yn}from"./BufferGeometryUtils-YNG4OYE7.js";import{r as bn,t as xn}from"./stops-DRKL0BQt.js";function Sn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Z={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},wn={basic:{uniforms:O([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:O([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:O([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:O([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:O([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new W(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:O([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:O([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:O([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:O([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:O([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:O([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:O([Z.common,Z.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:O([Z.lights,Z.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};wn.physical={uniforms:O([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Tn={r:0,b:0,g:0},En=new B,Dn=new J;Dn.set(-1,0,0,0,1,0,0,0,1);function On(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new j(new Ge(1,1,1),new gt({name:`BackgroundCubeMaterial`,uniforms:z(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(En.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Dn),l.material.toneMapped=Be.getTransfer(i.colorSpace)!==N,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new j(new Ne(2,2),new gt({name:`BackgroundMaterial`,uniforms:z(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Be.getTransfer(i.colorSpace)!==N,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Tn,Ce(e)),n.buffers.color.setClear(Tn.r,Tn.g,Tn.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function kn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function An(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function jn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(I(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Mn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new k,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Nn=class extends Ue{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ct(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ge(5,5,5),i=new gt({name:`CubemapFromEquirect`,uniforms:z(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new j(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Xe),new Ae(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Pn=256,Fn=3,In=20,Ln=256,Rn=16,zn=3,Bn=new G,Vn=new W,Hn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ae(1,10,null),this._boxMesh=new j(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Bn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Vn));let h=new Ae(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pn,ie(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Pn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Un(e,!1,!1),n=Math.log2(e)-Fn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Un(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gn(),this._integrationMaterial=Kn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Rn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-zn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ln*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Un(e,t,n){return new Nn(e,{minFilter:ht,generateMipmaps:t,type:ue,colorSpace:et,depthBuffer:n})}function Wn(e,t,n){return new gt({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Gn(){return Wn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ln}u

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
	`)}function Kn(){return Wn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rn}},`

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
	`)}function qn(){return Wn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${In}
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
	`)}function Jn(){return Wn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Yn(){return Wn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Nn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Hn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Hn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Zn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&be(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Qn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?He:nt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function $n(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function er(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:je(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function tr(e,t,n){let r=new WeakMap,i=new Ve;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new te(h,p,m,u);g.type=ce,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new $e(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function nr(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var rr={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ir(e,t,n,r,i,a){let o=new Ue(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new St;u.setAttribute(`position`,new H([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new H([0,2,0,0,2,0],2));let d=new ge({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new j(u,d),p=new R(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ue(t,n,{type:ue,depthBuffer:!1,stencilBuffer:!1}),c=new Ue(t,n,{type:ue,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new we(t,n),a===!0&&(l.format=ve,l.type=st)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Be.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=rr[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ar=new xt,or=new we(1,1),sr=new A(1),cr=new te,lr=new re,ur=new Ct,dr=[],fr=[],pr=new Float32Array(16),mr=new Float32Array(9),hr=new Float32Array(4);function gr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=dr[i];if(a===void 0&&(a=new Float32Array(i),dr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _r(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function yr(e,t){let n=fr[t];n===void 0&&(n=new Int32Array(t),fr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function br(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_r(n,t))return;e.uniform2fv(this.addr,t),vr(n,t)}}function Sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_r(n,t))return;e.uniform3fv(this.addr,t),vr(n,t)}}function Cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_r(n,t))return;e.uniform4fv(this.addr,t),vr(n,t)}}function wr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_r(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vr(n,t)}else{if(_r(n,r))return;hr.set(r),e.uniformMatrix2fv(this.addr,!1,hr),vr(n,r)}}function Tr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_r(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vr(n,t)}else{if(_r(n,r))return;mr.set(r),e.uniformMatrix3fv(this.addr,!1,mr),vr(n,r)}}function Er(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_r(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vr(n,t)}else{if(_r(n,r))return;pr.set(r),e.uniformMatrix4fv(this.addr,!1,pr),vr(n,r)}}function Dr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Or(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_r(n,t))return;e.uniform2iv(this.addr,t),vr(n,t)}}function kr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_r(n,t))return;e.uniform3iv(this.addr,t),vr(n,t)}}function Ar(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_r(n,t))return;e.uniform4iv(this.addr,t),vr(n,t)}}function jr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Mr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_r(n,t))return;e.uniform2uiv(this.addr,t),vr(n,t)}}function Nr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_r(n,t))return;e.uniform3uiv(this.addr,t),vr(n,t)}}function Pr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_r(n,t))return;e.uniform4uiv(this.addr,t),vr(n,t)}}function Fr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ir(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Fr(or):ar,n.setTexture2D(t||a,i)}function Lr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lr,i)}function Rr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Fr(sr):ur,n.setTextureCube(t||a,i)}function zr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cr,i)}function Br(e){switch(e){case 5126:return br;case 35664:return xr;case 35665:return Sr;case 35666:return Cr;case 35674:return wr;case 35675:return Tr;case 35676:return Er;case 5124:case 35670:return Dr;case 35667:case 35671:return Or;case 35668:case 35672:return kr;case 35669:case 35673:return Ar;case 5125:return jr;case 36294:return Mr;case 36295:return Nr;case 36296:return Pr;case 35678:case 36198:case 36298:case 36306:case 35682:return Ir;case 35679:case 36299:case 36307:return Lr;case 35680:case 36300:case 36308:case 36293:return Rr;case 36289:case 36303:case 36311:case 36292:return zr}}function Vr(e,t){e.uniform1fv(this.addr,t)}function Hr(e,t){let n=gr(t,this.size,2);e.uniform2fv(this.addr,n)}function Ur(e,t){let n=gr(t,this.size,3);e.uniform3fv(this.addr,n)}function Wr(e,t){let n=gr(t,this.size,4);e.uniform4fv(this.addr,n)}function Gr(e,t){let n=gr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Kr(e,t){let n=gr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function qr(e,t){let n=gr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Jr(e,t){e.uniform1iv(this.addr,t)}function Yr(e,t){e.uniform2iv(this.addr,t)}function Xr(e,t){e.uniform3iv(this.addr,t)}function Zr(e,t){e.uniform4iv(this.addr,t)}function Qr(e,t){e.uniform1uiv(this.addr,t)}function $r(e,t){e.uniform2uiv(this.addr,t)}function ei(e,t){e.uniform3uiv(this.addr,t)}function ti(e,t){e.uniform4uiv(this.addr,t)}function ni(e,t,n){let r=this.cache,i=t.length,a=yr(n,i);_r(r,a)||(e.uniform1iv(this.addr,a),vr(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Fr(or):ar;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ri(e,t,n){let r=this.cache,i=t.length,a=yr(n,i);_r(r,a)||(e.uniform1iv(this.addr,a),vr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lr,a[e])}function ii(e,t,n){let r=this.cache,i=t.length,a=yr(n,i);_r(r,a)||(e.uniform1iv(this.addr,a),vr(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Fr(sr):ur;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ai(e,t,n){let r=this.cache,i=t.length,a=yr(n,i);_r(r,a)||(e.uniform1iv(this.addr,a),vr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cr,a[e])}function oi(e){switch(e){case 5126:return Vr;case 35664:return Hr;case 35665:return Ur;case 35666:return Wr;case 35674:return Gr;case 35675:return Kr;case 35676:return qr;case 5124:case 35670:return Jr;case 35667:case 35671:return Yr;case 35668:case 35672:return Xr;case 35669:case 35673:return Zr;case 5125:return Qr;case 36294:return $r;case 36295:return ei;case 36296:return ti;case 35678:case 36198:case 36298:case 36306:case 35682:return ni;case 35679:case 36299:case 36307:return ri;case 35680:case 36300:case 36308:case 36293:return ii;case 36289:case 36303:case 36311:case 36292:return ai}}var si=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Br(t.type)}},ci=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oi(t.type)}},li=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ui=/(\w+)(\])?(\[|\.)?/g;function di(e,t){e.seq.push(t),e.map[t.id]=t}function fi(e,t,n){let r=e.name,i=r.length;for(ui.lastIndex=0;;){let a=ui.exec(r),o=ui.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){di(n,l===void 0?new si(s,e,t):new ci(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new li(s),di(n,e)),n=e}}}var pi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fi(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function mi(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hi=37297,gi=0;function _i(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var vi=new J;function yi(e){Be._getMatrix(vi,Be.workingColorSpace,e);let t=`mat3( ${vi.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(e)){case Ze:return[t,`LinearTransferOETF`];case N:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function bi(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_i(e.getShaderSource(t),r)}return i}function xi(e,t){let n=yi(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Si={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ci(e,t){let n=Si[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var wi=new G;function Ti(){return Be.getLuminanceCoefficients(wi),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${wi.x.toFixed(4)}, ${wi.y.toFixed(4)}, ${wi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ei(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ki).join(`
`)}function Di(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Oi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ki(e){return e!==``}function Ai(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ji(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mi=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ni(e){return e.replace(Mi,Pi)}function Pi(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ni(n)}var Fi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ii(e){return e.replace(Fi,Li)}function Li(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ri(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var zi={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Bi(e){return zi[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Vi={302:`ENVMAP_MODE_REFRACTION`};function Hi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Vi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ui={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Wi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ui[e.combine]||`ENVMAP_BLENDING_NONE`}function Gi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Bi(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Hi(n),d=Wi(n),f=Ei(n),p=Di(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ki).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ki).join(`
`),g.length>0&&(g+=`
`)):(h=[Ri(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ki).join(`
`),g=[Ri(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:Ci(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,xi(`linearToOutputTexel`,n.outputColorSpace),Ti(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ki).join(`
`)),o=Ni(o),o=Ai(o,n),o=ji(o,n),s=Ni(s),s=Ai(s,n),s=ji(s,n),o=Ii(o),s=Ii(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=mi(i,i.VERTEX_SHADER,v),x=mi(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=bi(i,b,`vertex`),n=bi(i,x,`fragment`);je(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new pi(i,m),w=Oi(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,hi)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gi++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ki=0,qi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ji(e),t.set(e,n)),n}},Ji=class{constructor(e){this.id=Ki++,this.code=e,this.usedTimes=0}};function Yi(e){return e===1030||e===37490||e===36285}function Xi(e,t,n,r,i,a){let o=new bt,s=new qi,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=wn[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,N=!!i.normalMap,ce=!!i.displacementMap,P=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,F=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=de&&!!i.anisotropyMap,ye=fe&&!!i.clearcoatMap,be=fe&&!!i.clearcoatNormalMap,xe=fe&&!!i.clearcoatRoughnessMap,Se=pe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,L=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=_e&&!!i.transmissionMap,R=_e&&!!i.thicknessMap,Ae=!!i.gradientMap,z=!!i.alphaMap,B=i.alphaTest>0,V=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let H=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ne={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?H.length-1:null,envMapSize:ie?H[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:N,displacementMap:ce,emissiveMap:P,normalMapObjectSpace:N&&i.normalMapType===1,normalMapTangentSpace:N&&i.normalMapType===0,packedNormalMap:N&&i.normalMapType===0&&Yi(i.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ve,clearcoat:fe,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:pe,diffuseRoughnessMap:Se,dispersion:me,retroreflection:F,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:L,specularColorMap:De,specularIntensityMap:Oe,transmission:_e,transmissionMap:ke,thicknessMap:R,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:z,alphaTest:B,alphaHash:V,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:N&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:P&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:L&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:Oe&&p(i.specularIntensityMap.channel),transmissionMapUv:ke&&p(i.transmissionMap.channel),thicknessMapUv:R&&p(i.thicknessMap.channel),alphaMapUv:z&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(N||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||z),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&N===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&Be.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&i.emissiveMap.isVideoTexture===!0&&Be.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=wn[t];n=pt.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Gi(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Zi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Qi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function $i(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ea(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Qi),r.length>1&&r.sort(t||$i),i.length>1&&i.sort(t||$i)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ta(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ea,e.set(t,[i])):n>=r.length?(i=new ea,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function na(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new W};break;case`SpotLight`:n={position:new G,direction:new G,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function ra(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ia=0;function aa(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function oa(e){let t=new na,n=ra(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new B,o=new B;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(aa);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ia++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function sa(e){let t=new oa(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function ca(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new sa(e),t.set(n,[a])):r>=i.length?(a=new sa(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var la=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ua=`uniform sampler2D shadow_pass;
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
}`,da=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],fa=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],pa=new B,ma=new G,ha=new G;function ga(e,t,n){let r=new Pe,i=new $e,a=new $e,o=new Ve,s=new Me,c=new ae,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:la,fragmentShader:ua}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new St;m.setAttribute(`position`,new K(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new j(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){I(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ue(i.x,i.y,{format:D,type:ue,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new we(i.x,i.y,ce),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=he,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xe,d.map.depthTexture.magFilter=xe}else l.isPointLight?(d.map=new Nn(i.x),d.map.depthTexture=new A(i.x,Ke)):(d.map=new Ue(i.x,i.y),d.map.depthTexture=new we(i.x,i.y,Ke)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=he,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Xe,d.map.depthTexture.magFilter=Xe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xe,d.map.depthTexture.magFilter=xe);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ma.setFromMatrixPosition(l.matrixWorld),e.position.copy(ma),ha.copy(e.position),ha.add(da[t]),e.up.copy(fa[t]),e.lookAt(ha),e.updateMatrixWorld(),n.makeTranslation(-ma.x,-ma.y,-ma.z),pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(pa,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ue(i.x,i.y,{format:D,type:ue}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _a(e,t){function n(){let t=!1,n=new Ve,r=null,i=new Ve(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ke[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new Ve().fromArray(ae),N=new Ve().fromArray(oe);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let P={};P[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),I(!1),_e(1),le(e.CULL_FACE),he(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let F={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:je(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:je(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:je(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:je(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(F[r],F[i],F[o],F[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),I(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function I(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(te&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function be(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+j-1),re!==t&&(e.activeTexture(t),re=t)}function Se(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+j-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)}function Ce(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){je(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){je(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){je(`WebGLState:`,e)}}function L(){try{e.texSubImage3D(...arguments)}catch(e){je(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){je(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){je(`WebGLState:`,e)}}function R(){try{e.texStorage2D(...arguments)}catch(e){je(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){je(`WebGLState:`,e)}}function z(){try{e.texImage2D(...arguments)}catch(e){je(`WebGLState:`,e)}}function B(){try{e.texImage3D(...arguments)}catch(e){je(`WebGLState:`,e)}}function V(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function H(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function Ne(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Fe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,se.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:he,setMaterial:ge,setFlipSided:I,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:z,texImage3D:B,pixelStorei:Me,getParameter:V,updateUBOMapping:Pe,uniformBlockBinding:Fe,texStorage2D:R,texStorage3D:Ae,texSubImage2D:Ee,texSubImage3D:L,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:H,viewport:Ne,reset:Ie}}function va(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):wt(`canvas`)}function v(e,t,n){let r=1,i=L(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ze:Be.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),ee(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),te(e)}function ee(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function te(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ne=0;function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&we(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[me]:e.REPEAT,[Qe]:e.CLAMP_TO_EDGE,[_e]:e.MIRRORED_REPEAT},N={[xe]:e.NEAREST,[oe]:e.NEAREST_MIPMAP_NEAREST,[Ee]:e.NEAREST_MIPMAP_LINEAR,[Xe]:e.LINEAR,[lt]:e.LINEAR_MIPMAP_NEAREST,[ht]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function P(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,N[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,N[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=re(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Be.getPrimaries(Be.workingColorSpace),r=o.colorSpace===``?null:Be.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Te(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);P(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===ve,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&de(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=M(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=M(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=L(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=L(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Be.getPrimaries(Be.workingColorSpace),r=o.colorSpace===``?null:Be.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Te(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);P(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===ve,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=L(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):ie(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Be.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):je(`WebGLTextures: Unsupported texture color space:`,n)),t}function L(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ne;return e>=i.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),P(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),P(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),P(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=F,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function ya(e,t){function n(n,r=``){let i,a=Be.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ba=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xa=`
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

}`,Sa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ot(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:ba,fragmentShader:xa,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new j(new Ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ca=class extends Oe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Sa,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new $e,C=null,w=null,E=new kt;E.viewport=new Ve;let D=new kt;D.viewport=new Ve;let O=[E,D],k=new tt,A=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Et,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Et,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Et,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}A=null,ee=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ve:he,a=_.stencil?st:Ke);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ue(d.textureWidth,d.textureHeight,{format:T,type:yt,depthTexture:new we(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ue(f.framebufferWidth,f.framebufferHeight,{format:T,type:yt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(A!==k.near||ee!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,ee=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;ne(k,i);for(let e=0;e<a.length;e++)ne(a[e],i);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),re(e,k,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Re*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let ie=null;function ae(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=O[n];o===void 0&&(o=new kt,o.layers.enable(n),o.viewport=new Ve,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ot,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let oe=new Sn;oe.setAnimationLoop(ae),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},wa=new B,Ta=new J;Ta.set(-1,0,0,0,1,0,0,0,1);function Ea(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ce(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(wa.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ta),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Da(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Oa=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ka=null;function Aa(){return ka===null&&(ka=new Se(Oa,16,16,D,ue),ka.name=`DFG_LUT`,ka.minFilter=Xe,ka.magFilter=Xe,ka.wrapS=Qe,ka.wrapT=Qe,ka.generateMipmaps=!1,ka.needsUpdate=!0),ka}var ja=class{constructor(e={}){let{canvas:t=ee(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([qe,rt,le]),g=new Set([yt,Ke,ct,st,Ye,mt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Fe;let j=0,te=0,M=null,ne=-1,re=null,ie=new Ve,ae=new Ve,oe=null,N=new W(0),ce=0,P=t.width,de=t.height,fe=1,pe=null,me=null,F=new Ve(0,0,P,de),he=new Ve(0,0,P,de),ge=!1,_e=new Pe,ve=new se,ye=!1,be=!1,xe=new B,Se=new G,Ce=new Ve,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return M===null?fe:1}let L=n;function De(e,n){return t.getContext(e,n)}let Oe,ke,R,Ae,z,V,Me,H,Ne,Ie,Le,Re,ze,He,We,Ge,U,Je,Xe,Ze,Qe,$e,et;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,K,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),L===null){let t=`webgl2`;if(L=De(t,e),L===null)throw De(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,K,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),je(`WebGLRenderer: `+e.message),e}function tt(){Oe=new Zn(L),Oe.init(),Qe=new ya(L,Oe),ke=new jn(L,Oe,e,Qe),R=new _a(L,Oe),ke.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Ae=new er(L),z=new Zi,V=new va(L,Oe,R,z,ke,Qe,Ae),Me=new Xn(T),H=new Cn(L),$e=new kn(L,H),Ne=new Qn(L,H,Ae,$e),Ie=new nr(L,Ne,H,$e,Ae),Je=new tr(L,ke,V),We=new Mn(z),Le=new Xi(T,Me,Oe,ke,$e,We),Re=new Ea(T,z),ze=new ta,He=new ca(Oe),U=new On(T,Me,R,Ie,p,s),Ge=new ga(T,Ie,ke),et=new Da(L,Ae,ke,R),Xe=new An(L,Oe,Ae),Ze=new $n(L,Oe,Ae),Ae.programs=Le.programs,T.capabilities=ke,T.extensions=Oe,T.properties=z,T.renderLists=ze,T.shadowMap=Ge,T.state=R,T.info=Ae}m!==1009&&(w=new ir(m,t.width,t.height,o,r,i));let nt=new Ca(T,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Oe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Oe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&(fe=e,this.setSize(P,de,!1))},this.getSize=function(e){return e.set(P,de)},this.setSize=function(e,n,r=!0){nt.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(P=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(P*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){P=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)je(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ie)},this.getViewport=function(e){return e.copy(F)},this.setViewport=function(e,t,n,r){e.isVector4?F.set(e.x,e.y,e.z,e.w):F.set(e,t,n,r),R.viewport(ie.copy(F).multiplyScalar(Ee()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),R.scissor(ae.copy(he).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){R.setScissorTest(ge=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=U.getClearColor(),r=U.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,K,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),U.dispose(),ze.dispose(),He.dispose(),V.dispose(),z.dispose(),Me.dispose(),Ie.dispose(),Ne.dispose(),$e.dispose(),et.dispose(),Le.dispose(),nt.dispose(),nt.removeEventListener(`sessionstart`,_t),nt.removeEventListener(`sessionend`,vt),bt.stop()};function at(e){e.preventDefault(),ot(`WebGLRenderer: Context Lost.`),E=!0}function K(){ot(`WebGLRenderer: Context Restored.`),E=!1;let e=Ae.autoReset,t=Ge.enabled,n=Ge.autoUpdate,r=Ge.needsUpdate,i=Ge.type;tt(),Ae.autoReset=e,Ge.enabled=t,Ge.autoUpdate=n,Ge.needsUpdate=r,Ge.type=i}function lt(e){je(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),z.remove(e)}function ft(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){Le.releaseProgram(e)}),e.isShaderMaterial&&Le.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=we);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=jt(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ne.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;$e.setup(i,r,s,n,c);let h,g=Xe;if(c!==null&&(h=H.get(c),g=Ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Ee()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Ee()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Oe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?H.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ye===!0&&We.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,J(e,t,r),e.side=0,e.needsUpdate=!0,J(e,t,r),e.side=2):J(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=He.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),be=this.localClippingEnabled,ye=We.init(this.clippingPlanes,be),ye===!0&&We.setGlobalState(this.clippingPlanes,t),D!==null&&Ge.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Oe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let q=null;function gt(e){q&&q(e)}function _t(){bt.stop()}function vt(){bt.start()}let bt=new Sn;bt.setAnimationLoop(gt),typeof self<`u`&&bt.setContext(self),this.setAnimationLoop=function(e){q=e,nt.setAnimationLoop(e),e===null?bt.stop():bt.start()},nt.addEventListener(`sessionstart`,_t),nt.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){je(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=nt.enabled===!0&&nt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(t),t=nt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=He.get(e,C.length),x.init(t),x.state.textureUnits=V.getTextureUnits(),C.push(x),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ve.setFromArrayCamera(t):_e.setFromProjectionMatrix(xe,Dt,t.reversedDepth),be=this.localClippingEnabled,ye=We.init(this.clippingPlanes,be),b=ze.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&xt(e,t,-1/0,T.sortObjects)}xt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(pe,me),Te=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Te&&U.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ye===!0&&We.beginShadows();let i=x.state.shadowsArray;if(Ge.render(i,e,t),ye===!0&&We.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Ct(n,r,e,i[t]);Te&&U.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];St(b,e,n,n.viewport)}}else r.length>0&&Ct(n,r,e,t),Te&&U.render(e),St(b,e,t)}M!==null&&te===0&&(V.updateMultisampleRenderTarget(M),V.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),$e.resetDefaultState(),ne=-1,re=null,C.pop(),C.length>0?(x=C[C.length-1],V.setTextureUnits(x.state.textureUnits),ye===!0&&We.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function xt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let i=Ie.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Ce.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ve:_e;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ie.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ce.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Ce.z,s,t)}}else a.visible&&b.push(e,i,a,n,Ce.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xt(i[e],t,n,r)}function St(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ye===!0&&We.setGlobalState(T.clippingPlanes,n),r&&R.viewport(ie.copy(r)),i.length>0&&wt(i,t,n),a.length>0&&wt(a,t,n),o.length>0&&wt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Oe.has(`EXT_color_buffer_half_float`)||Oe.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Ue(1,1,{generateMipmaps:!0,type:e?ue:yt,minFilter:ht,samples:Math.max(4,ke.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ie;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(N),ce=T.getClearAlpha(),ce<1&&T.setClearColor(0xffffff,.5),T.clear(),Te&&U.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ye===!0&&We.setGlobalState(T.clippingPlanes,r),wt(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),Oe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(N,ce),d!==void 0&&(r.viewport=d),T.toneMapping=u}function wt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tt(o,t,n,s,l,c)}}function Tt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Et(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function J(e,t,n){t.isScene!==!0&&(t=we);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Le.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Le.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Me.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return At(e,s),d}else s.uniforms=Le.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Le.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=We.uniform),At(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Et(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ot(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=J(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function kt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=pi.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function At(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function jt(e,t,n,r,i){t.isScene!==!0&&(t=we),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Be.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Me.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(ye===!0&&(be===!0||e!==re)){let t=e===re&&r.id===ne;We.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==We.numPlanes||v.numIntersection!==We.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Et(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Ot(r,t,i,s,h):J(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),ee=v.uniforms;if(R.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==ne&&(ne=r.id,O=!0),E||re!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,Se.setFromMatrixPosition(e.matrixWorld)),ke.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),re!==e&&(re=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,V),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,V),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,V),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,V)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,V),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,V),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,V));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Je.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=Aa()),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Mt(ee,k),a&&r.fog===!0&&Re.refreshFogUniforms(ee,a),Re.refreshMaterialUniforms(ee,r,fe,de,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution}pi.upload(L,kt(v),ee,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(pi.upload(L,kt(v),ee,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];et.update(n,w),et.bind(n,w)}}return w}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,te=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest,R.viewport(ie),R.scissor(ae),R.setScissorTest(oe),ne=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ie.copy(e.viewport),ae.copy(e.scissor),oe=e.scissorTest}else ie.copy(F).multiplyScalar(fe).floor(),ae.copy(he).multiplyScalar(fe).floor(),oe=ge;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ie),R.scissor(ae),R.setScissorTest(oe),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ne=-1};function Pt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ke.textureFormatReadable(e.format),t.__typeReadable=ke.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){je(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){je(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){je(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,Qe.convert(c),Qe.convert(l),a)}finally{let e=M===null?null:z.get(M).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,Qe.convert(l),Qe.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=M===null?null:z.get(M).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await it(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Qe.convert(t.format),_=Qe.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,te=0,M=null,R.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Dt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(e),t.unpackColorSpace=Be._getUnpackColorSpace()}},Ma=(e,t,n)=>e?.plan?.from(t,n)??{x:t,y:n,h:0},Na=(e,t,n)=>e?.plan?.to(t,n)??{x:t,y:n,h:0},Pa=4,Fa=12,Ia={wxWet:{value:0},wxRain:{value:0},wxTime:{value:0},wxLamp:{value:Array.from({length:Fa},()=>new Ve(0,0,-1e4,1))},wxLampC:{value:Array.from({length:Fa},()=>new G)},wxAir:{value:0},wxBeta:{value:0},wxHead:{value:0},wxLow:{value:0},wxClear:{value:0},wxSky:{value:new W(.6,.6,.6)}},La=e=>{Object.assign(e.uniforms,Ia)},Ra=`uniform float wxBeta;
float wxThru(float d) { return min(exp(wxBeta * max(d - 12.0, 0.0) * 0.62), 26.0); }
`,za=`
uniform float wxWet, wxRain, wxTime, wxHead; uniform vec4 wxLamp[${Fa}]; uniform vec3 wxLampC[${Fa}]; uniform vec3 wxSky; // the probe's sky is dimmer than the one that is seen (skydome.ts scales it to its light on the ground): the rest of what the water shows of it is added here
float wxW = 0.0, wxPool = 0.0; vec3 wxGlow = vec3(0.0);
// lamps mirrored in the road: the ray from the eye, turned at the surface, misses a lamp by so much across and so much up and down; a rough wet road smears it long up and down and little across
vec3 wxLamps(vec3 p, vec3 n, float pool) {
  vec3 i = normalize(p); vec3 r = reflect(i, n); vec3 s = normalize(cross(i, n)); vec3 u = cross(s, r); vec3 sum = vec3(0.0);
  float sa = mix(0.035, 0.012, pool); float sb = mix(0.30, 0.10, pool);
  for (int k = 0; k < 8; k++) { if (wxLampC[k].x < 0.004) continue; vec3 L = wxLamp[k].xyz - p; float d = length(L); L /= d; float a = dot(L, s) / (sa + 0.12 / d); float b = dot(L - r, u) / sb; sum += wxLampC[k] * exp(-a * a - b * b) * step(0.0, dot(L, n)) * smoothstep(0.05, 0.4, dot(L, r)) / (1.0 + d * 0.05); } // (only this side of the lamp: the sums above cannot tell a lamp ahead from one behind the turned ray, and the whole road beyond a car stood red)
  float c = 1.0 - max(dot(-i, n), 0.0); float c2 = c * c; return sum * (0.05 + 0.95 * c2 * c2 * c) * (1.6 + 1.6 * pool);
}`,Ba=`(vec2(ntNoise(rm * 7.0 + wxTime * vec2(2.1, 1.3)) - ntNoise(rm * 7.0 - wxTime * vec2(1.7, 2.3) + 9.0), ntNoise(rm.yx * 7.0 + wxTime * vec2(1.9, -1.5) + 4.0) - 0.5) * 0.16 * wxRain * exp(-px * 26.0))`,Va=e=>`
        vec2 wxTilt = vec2(0.0);
        if (wxWet > 0.002) {
          float low = ntNoise(rm * vec2(0.045, 0.55) + 70.0) * 0.52 + ntNoise(rm * vec2(0.23, 1.5) + 11.0) * 0.30 + track * 0.30 + earth * 0.05 - paint * 0.10;
          float t = mix(0.98, 0.60, wxWet); wxPool = smoothstep(t, t + 0.10, low) * smoothstep(0.1, 0.4, wxWet);
          wxW = max(wxPool, smoothstep(0.0, 0.45, wxWet * 1.15 - (1.0 - wxRain) * track * 0.35 * (1.0 - wxWet) - fine * 0.12));
          diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.50, 0.51, 0.53), vec3(0.40, 0.41, 0.43), wxPool), wxW * (1.0 - 0.5 * paint));
          if (px < 0.12 && wxRain > 0.01) wxTilt = ${Ba} * mix(0.35, 1.0, wxPool); // (farther off they are gone anyway)
        }${e?Ha:``}`,Ha=`
        { float s18 = (fract(rm.x / 18.0) - 0.5) * 18.0; float s9 = (fract(rm.x / 9.0) - 0.5) * 9.0; float hw = max(0.05, px * 0.6);
          float at = ay < 3.0 ? 1.32 : ay < 6.6 ? 4.8 : 8.6; vec2 e = abs(vec2(ay == clamp(ay, 3.0, 6.6) ? s9 : s18, ay - at)); float on = (1.0 - smoothstep(hw * 0.8, hw * 1.2, max(e.x * 0.7, e.y))) * min(1.0, 0.0036 / (hw * hw) + 0.35);
          vec3 sc = ay < 3.0 ? vec3(1.0, 0.62, 0.08) : ay < 6.6 ? vec3(1.0, 0.98, 0.9) : vec3(1.0, 0.09, 0.05); diffuseColor.rgb = mix(diffuseColor.rgb, sc * 0.35, on * 0.8);
          vec3 b0 = wxLamp[8].xyz; float ahead = dot(-vViewPosition - b0, normalize(wxLamp[11].xyz - b0)); float back = wxHead * smoothstep(0.0, 8.0, ahead) * exp(-max(ahead, 0.0) / 55.0); wxGlow = (sc * on * 2.6 + diffuseColor.rgb * paint * 0.35) * back; }`,Ua=`
roughnessFactor = mix(roughnessFactor, mix(0.36, 0.05, wxPool), wxW);`,Wa=`
if (wxW > 0.0) { vec3 up = normalize((viewMatrix * vec4(wxTilt.x, 1.0, wxTilt.y, 0.0)).xyz); normal = normalize(mix(normal, up, mix(0.55, 1.0, wxPool) * wxW)); }`,Ga=`
totalEmissiveRadiance += wxGlow; if (wxW > 0.05) { vec3 up = normalize((viewMatrix * vec4(wxTilt.x, 1.0, wxTilt.y, 0.0)).xyz); float c = 1.0 - max(dot(normalize(vViewPosition), up), 0.0); float c2 = c * c; totalEmissiveRadiance += wxW * (wxLamps(-vViewPosition, up, wxPool) + wxSky * (0.02 + 0.98 * c2 * c2 * c) * mix(0.35, 0.75, wxPool)); }`,Ka=`uniform float wxWet; float wxP = 0.0;
`,qa=e=>`\nif (wxWet > 0.002) { float low = ntNoise(${e} * 0.16 + 5.0) * 0.6 + ntNoise(${e} * 0.55 + 31.0) * 0.4; float t = mix(0.95, 0.60, wxWet); wxP = smoothstep(t, t + 0.05, low); float k = smoothstep(0.0, 0.5, wxWet); diffuseColor.rgb *= mix(1.0, mix(0.58, 0.42, wxP), k); roughnessFactor = mix(roughnessFactor, mix(roughnessFactor * 0.72, 0.06, wxP), k); }`;function Ja(e,t,n,r){e.onBeforeCompile=e=>{La(e),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${r}\n${za}`).replace(`#include <map_fragment>`,`#include <map_fragment>
        vec2 rm = vec2(vMapUv.x * ${n.toFixed(1)}, (vMapUv.y - 0.5) * ${t.toFixed(1)}); float ay = abs(rm.y); float px = max(length(dFdx(rm)), length(dFdy(rm)));
        if (wxWet > 0.002) { float off = abs(ay - (ay > 4.8 ? 6.6 : 3.0)) - 0.93; float low = ntNoise(rm * vec2(0.045, 0.55) + 70.0) * 0.55 + ntNoise(rm * vec2(0.23, 1.5) + 11.0) * 0.30 + exp(-off * off * 8.0) * 0.28;
          float t = mix(0.98, 0.60, wxWet); wxPool = smoothstep(t, t + 0.12, low); wxW = max(wxPool, smoothstep(0.0, 0.5, wxWet)); diffuseColor.rgb *= mix(1.0, mix(0.55, 0.42, wxPool), wxW); }
        float paint = 0.0; ${Ha}`).replace(`#include <opaque_fragment>`,`if (wxW > 0.0) { vec3 up = normalize(viewMatrix[1].xyz); vec3 v = normalize(vViewPosition); float c = 1.0 - max(dot(v, up), 0.0); float c2 = c * c; outgoingLight = mix(outgoingLight, wxSky, wxW * mix(0.35, 0.85, wxPool) * (0.03 + 0.97 * c2 * c2 * c)); outgoingLight += wxW * wxLamps(-vViewPosition, up, wxPool); } outgoingLight += wxGlow;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`low-road-${t}-${n}`}var Ya=`uniform vec4 wxLamp[${Fa}]; uniform vec3 wxLampC[${Fa}]; uniform float wxAir, wxBeta;
float wxAtan(float x) { return x * inversesqrt(1.0 + 0.4053 * x * x); } // atan to within 8 per cent, right at nought and far out, for a fraction of its price: twenty-four of them a pixel
vec3 wxAirlight(vec3 u, float dist) { vec3 sum = vec3(0.0); for (int k = 0; k < ${Fa}; k++) { vec4 q = wxLamp[k]; float b = dot(q.xyz, u); float h = sqrt(max(dot(q.xyz, q.xyz) - b * b, 0.0) + q.w * q.w); sum += wxLampC[k] * (wxAtan((dist - b) / h) + wxAtan(b / h)) / h * exp(-wxBeta * max(b, 0.0)); } return sum * wxAir * wxBeta; }
`,Xa=new G,Za=new Set([`bike`,`cycle`,`auto`]),Qa=Array.from({length:5},()=>({d:1e9,i:-1})),$a=(e,t)=>{let n=e/Math.max(.01,Math.hypot(e,t)),r=Math.min(1,Math.max(0,(n-.12)/.7));return r*r*(3-2*r)},eo=new Map,to=(e,t,n)=>e+(+!!t-e)*(1-Math.exp(-n*(t?9:4)));function no(e,t,n,i,a,o=1){let s=Ia.wxLamp.value,c=Ia.wxLampC.value,l=e.truck;for(let e of Qa)e.d=1e9,e.i=-1;let u=t.matrixWorld.elements[12],d=-t.matrixWorld.elements[14];if(a)for(let t=0;t<e.cars.length;t++){let n=e.cars[t];if(n.dead||n.kind===`cycle`)continue;let r=Math.hypot(n.x-l.x,n.y-l.y);if(r>=Qa[4].d)continue;let i=4;for(;i>0&&Qa[i-1].d>r;)Qa[i].d=Qa[i-1].d,Qa[i].i=Qa[i-1].i,i--;Qa[i].d=r,Qa[i].i=t}let f=Qa[4].d;for(let t=0;t<4;t++){let r=Qa[t],i=s[t*2],a=s[t*2+1],l=c[t*2],p=c[t*2+1];if(r.i<0){l.set(0,0,0),p.set(0,0,0);continue}let m=e.cars[r.i],h=Math.cos(m.th),g=Math.sin(m.th),_=(u-m.x)*h+(d-m.y)*g>0,v=_?m.len/2:-m.len/2,y=Lt(e.world,m.x,m.y,m.th).z+(_?.75:.9),b=Za.has(m.kind)?.05:m.wid*.4;i.set(m.x+h*v-g*b,y,-(m.y+g*v+h*b),.4),a.set(m.x+h*v+g*b,y,-(m.y+g*v-h*b),.4);let x=u-m.x-h*v,S=d-m.y-g*v,C=(x*h+S*g)*(_?1:-1),w=n.lamps*$a(C,S*h-x*g)*Math.min(1,Math.max(0,(f-r.d)/8))*Math.min(1,Math.max(0,(220-r.d)/60));if(eo.size>64)for(let t of eo.keys()){if(eo.size<=32)break;Qa.some(n=>e.cars[n.i]?.id===t)||eo.delete(t)}let T=to(eo.get(m.id)??0,m.acc<-.8,o);eo.set(m.id,T),_?l.set(1,.9,.68).multiplyScalar(.9*w):l.set(1,.05,.025).multiplyScalar((.22+.3*T)*w),p.copy(l)}let p=r[l.cls],m=Math.cos(l.th),h=Math.sin(l.th),g=Lt(e.world,l.x,l.y,l.th).z,_=p.cabCenter+p.cabLen/2;for(let e=0;e<Pa;e++){let t=[2.5,7,14,24][e];s[8+e].set(l.x+m*(_+t),g+(i>1?1.3:.75),-(l.y+h*(_+t)),[1.3,2.2,3.4,5][e]),c[8+e].set(1,.93,.76).multiplyScalar(n.lamps*[.42,.5,.55,.55][e]*Math.exp(-Ia.wxBeta.value*t)*(i>1?2.2:1))}for(let e of s)Xa.set(e.x,e.y,e.z).applyMatrix4(t.matrixWorldInverse),e.x=Xa.x,e.y=Xa.y,e.z=Xa.z}function ro(){Ia.wxWet.value=Ia.wxRain.value=Ia.wxAir.value=Ia.wxBeta.value=0;for(let e of Ia.wxLampC.value)e.set(0,0,0)}var io={known:!1,planes:new Pe,shadow:{on:!1,c:new G,r:new G,u:new G,half:0},mirror:{on:!1,x:0,z:0,dx:0,dz:0},inMirror(e,t,n){let r=this.mirror,i=e-r.x,a=t-r.z,o=i*r.dx+a*r.dz;return o>-n-6&&o<160+n&&Math.abs(i*r.dz-a*r.dx)<Math.max(0,o)*.7+n+6},casters:new Set,caster(e){e.visible=!1,e.castShadow=!0,this.casters.add(e),e.geometry.addEventListener(`dispose`,()=>{this.casters.delete(e)})},serve(e,t){let n=t.shadow,r=n.updateMatrices.bind(n);n.updateMatrices=e=>{for(let e of this.casters)e.visible=!!e.userData.on;r(e)},e.onAfterRender=()=>{for(let e of this.casters)e.visible=!1}},look(e,t){this.known=t,e.updateMatrixWorld(),oo.multiplyMatrices(e.projectionMatrix,so.copy(e.matrixWorld).invert()),this.planes.setFromProjectionMatrix(oo);for(let e of this.planes.planes)e.constant+=ao;let n=e.matrixWorld.elements,r=[n[12],n[13],n[14],n[8],n[9],n[10],this.shadow.c.x,this.shadow.c.z,this.n],i=this.shadow,a=+!!this.mirror.on+(i.on?i.half:-2),o=(e,t,n)=>Math.hypot(r[0]-e[0],r[1]-e[1],r[2]-e[2])>t||Math.hypot(r[6]-e[6],r[7]-e[7])>t||r[8]-e[8]>120||r[3]*e[3]+r[4]*e[4]+r[5]*e[5]<n;this.cut=o(this.was,2,.9999)||a!==this.mode,this.was=r,this.mode=a;let s=++this.n&1;this.due=-1,this.cut?this.served=[r,r]:o(this.served[s],.8,.999976)&&(this.due=s,this.served[s]=r)},cut:!0,due:-1,n:0,mode:0,was:[1/0,0,0,0,0,0,0,0,0],served:[[1/0,0,0,0,0,0,0,0,0],[1/0,0,0,0,0,0,0,0,0]],made:0,next(){return this.made++&1},wait(e){return this.known&&!this.cut&&this.due!==e}},ao=3,oo=new B,so=new B,co=new G,lo=new ze;function uo(e,t){e.matrixAutoUpdate=!1,e.matrixWorld=t.matrixWorld,e.updateMatrixWorld=()=>void 0}var fo=class e{book;radius;up;own;lo=[1/0,1/0];hi=[-1/0,-1/0];seenV=-1;draws;far=0;casts=!1;constructor(e,t,n,r,i,a=[]){this.book=t,this.radius=r,this.up=i,this.own=a;let o=t.instanceMatrix.count;t.visible=!1,t.userData.shadowSet=!0,this.draws=n.map(n=>{let r=new St;for(let[e,t]of Object.entries(n.geo.attributes))a.includes(e)||r.setAttribute(e,t);for(let e of a){let n=t.geometry.getAttribute(e),i=new L(new Float32Array(n.array.length),n.itemSize);i.setUsage(P),r.setAttribute(e,i)}r.setIndex(n.geo.index),r.userData.own=a,r.boundingSphere=new ze(new G,1/0),r.boundingBox=new vt;let i=new U(r,n.mat,o);i.instanceMatrix.setUsage(P),i.count=0,i.frustumCulled=i.matrixAutoUpdate=!1,i.name=`${t.name}${n.shadow?`-s`:``}`,i.userData.shadowSet=i.userData.bent=!0,i.userData.beyond=!n.shadow&&n.from>=160,t.instanceColor&&!n.shadow&&(i.instanceColor=new L(new Float32Array(o*3),3),i.instanceColor.setUsage(P)),i.castShadow=!1,i.receiveShadow=t.receiveShadow,i.raycast=()=>void 0,i.boundingSphere=new ze(new G,1/0);let s={l:n,im:i,ids:new Int32Array(o),n:0,next:new Int32Array(o),m:0};return n.shadow?(io.caster(i),this.casts=!0):this.far=Math.max(this.far,n.to),e.add(i),uo(i,e),s})}static solid(t,n,r,i,a,o,s=[]){let c=(r.index?.count??r.getAttribute(`position`).count)<900,l=c?r:dn(r,.03),u=c?r:dn(l,.15);r.computeBoundingSphere();let d=r.boundingSphere.center,f=[],p=0;for(let[e,t,n]of[[r,l,40],[l,u,190],[u,u,a]]){let r=Math.min(n,a);e===t&&r<a||(r>p&&f.push({geo:e,mat:i,from:p,to:r}),p=Math.max(p,r))}return o&&f.push({geo:l,mat:i,from:0,to:0,shadow:!0}),new e(t,n,f,r.boundingSphere.radius+Math.hypot(d.x,d.z),d.y,s)}turn=io.next();place=new Float32Array(16);tick(e){let t=this.book,n=t.matrixWorld.elements,r=this.place,i=this.seenV===t.instanceMatrix.version;for(let e=0;i&&e<16;e++)r[e]!==Math.fround(n[e])&&(i=!1);if(i&&io.wait(this.turn))return;r.set(n);let a=t.instanceMatrix.array,o=t.count,s=io.shadow;co.setFromMatrixPosition(e.matrixWorld).applyMatrix4(so.copy(t.matrixWorld).invert());let c=co.x,l=co.y,u=co.z,d=this.far,f=d*d,p=s.on&&this.casts;for(let e of this.draws)e.m=0;let m=this.seenV!==t.instanceMatrix.version;if(this.seenV!==t.instanceMatrix.version){this.seenV=t.instanceMatrix.version,this.lo=[1/0,1/0],this.hi=[-1/0,-1/0];for(let e=0;e<o*16;e+=16){let t=a[e+12],n=a[e+14];this.lo[0]=Math.min(this.lo[0],t),this.lo[1]=Math.min(this.lo[1],n),this.hi[0]=Math.max(this.hi[0],t),this.hi[1]=Math.max(this.hi[1],n)}}let h=this.casts?Math.max(d,200):d;if(!(Math.hypot(Math.max(this.lo[0]-c,0,c-this.hi[0]),Math.max(this.lo[1]-u,0,u-this.hi[1]))>h))for(let e=0,t=0;e<o;e++,t+=16){let r=a[t+12],i=a[t+14],o=r-c,m=i-u,h=o<d&&o>-d&&m<d&&m>-d;if(!h&&!p)continue;let g=a[t+13],_=Math.hypot(a[t+4],a[t+5],a[t+6]);if(_===0)continue;let v=Math.max(_,Math.hypot(a[t],a[t+1],a[t+2]),Math.hypot(a[t+8],a[t+9],a[t+10])),y=g+this.up*_,b=this.radius*v,x=n[0]*r+n[4]*y+n[8]*i+n[12],S=n[1]*r+n[5]*y+n[9]*i+n[13],C=n[2]*r+n[6]*y+n[10]*i+n[14],w=o*o+(g-l)*(g-l)+m*m,T=h&&w<f;T&&io.known&&(lo.center.set(x,S,C),lo.radius=b,T=io.planes.intersectsSphere(lo)||io.mirror.on&&io.inMirror(x,C,b));let E=p;if(E){let e=x-s.c.x,t=S-s.c.y,n=C-s.c.z;E=Math.abs(e*s.r.x+t*s.r.y+n*s.r.z)<s.half+b&&Math.abs(e*s.u.x+t*s.u.y+n*s.u.z)<s.half+b}if(!T&&!E)continue;let D=Math.sqrt(w);for(let t of this.draws)(t.l.shadow?E:T&&D>=t.l.from&&D<t.l.to)&&(t.next[t.m++]=e)}for(let e of this.draws){e.l.shadow&&!s.on&&(e.m=0);let t=e.m===e.n;for(let n=0;t&&n<e.m;n++)e.ids[n]!==e.next[n]&&(t=!1);(!t||m)&&this.fill(e),e.l.shadow?e.im.userData.on=e.n>0:e.im.visible=e.n>0}}fill(e){let t=e.ids;if(e.ids=e.next,e.next=t,e.n=e.m,e.im.count=e.n,!e.n)return;let n=(t,n)=>{let r=t.itemSize,i=t.array,a=n.array;for(let t=0;t<e.n;t++){let n=e.ids[t]*r,o=t*r;for(let e=0;e<r;e++)a[o+e]=i[n+e]}n.clearUpdateRanges(),n.addUpdateRange(0,e.n*r),n.needsUpdate=!0};n(this.book.instanceMatrix,e.im.instanceMatrix),e.im.instanceColor&&n(this.book.instanceColor,e.im.instanceColor);for(let t of this.own)n(this.book.geometry.getAttribute(t),e.im.geometry.getAttribute(t))}},po=`
vec4 ntHash4(vec2 p) { return fract(sin(vec4(1.0 + dot(p, vec2(37.0, 17.0)), 2.0 + dot(p, vec2(11.0, 47.0)), 3.0 + dot(p, vec2(41.0, 29.0)), 4.0 + dot(p, vec2(23.0, 31.0)))) * 103.0); }
vec4 textureNoTileOver(sampler2D samp, vec2 uv, float edge) {
  vec2 iuv = floor(uv); vec2 fuv = fract(uv);
  vec2 ddx = dFdx(uv); vec2 ddy = dFdy(uv);
  vec2 oa = ntHash4(iuv + vec2(0.0, 0.0)).xy; vec2 ob = ntHash4(iuv + vec2(1.0, 0.0)).xy;
  vec2 oc = ntHash4(iuv + vec2(0.0, 1.0)).xy; vec2 od = ntHash4(iuv + vec2(1.0, 1.0)).xy;
  vec2 b = smoothstep(0.5 - edge, 0.5 + edge, fuv);
  // the same blend of four, but a share of nothing is not read: a quarter of the ground needs one read, half needs two (each one is a filtered 8-tap read at this slant)
  vec4 c = vec4(0.0); vec4 w = vec4((1.0 - b.x) * (1.0 - b.y), b.x * (1.0 - b.y), (1.0 - b.x) * b.y, b.x * b.y);
  if (w.x > 0.0) c += w.x * textureGrad(samp, uv + oa, ddx, ddy);
  if (w.y > 0.0) c += w.y * textureGrad(samp, uv + ob, ddx, ddy);
  if (w.z > 0.0) c += w.z * textureGrad(samp, uv + oc, ddx, ddy);
  if (w.w > 0.0) c += w.w * textureGrad(samp, uv + od, ddx, ddy);
  return c;
}
vec4 textureNoTile(sampler2D samp, vec2 uv) { return textureNoTileOver(samp, uv, 0.25); }
float ntNoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453); float b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5453);
  float c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5453); float d = fract(sin(dot(i + vec2(1.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float macroNoise(vec2 w) { return 0.55 * ntNoise(w * 0.013) + 0.3 * ntNoise(w * 0.047 + 7.3) + 0.15 * ntNoise(w * 0.16 + 3.1); }
`;function mo(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),r.uniforms.ntMean={value:t.mean??new G(1,1,1)},r.uniforms.ntTile={value:1/(t.worldTile??1)},r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vNtW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vNtW = (modelMatrix * vec4(transformed, 1.0)).xyz;`);let a=t.worldTile?`vNtW.xz * ntTile`:`vMapUv`,o=t.worldTile?`vNtW.xz * ntTile`:`vNormalMapUv`;r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vNtW;\nuniform vec3 ntMean;\nuniform float ntTile;\n${po}`).replace(`#include <map_fragment>`,`
        vec3 ntc = textureNoTile(map, ${a}).rgb;
        diffuseColor.rgb *= clamp(ntc / max(ntMean, vec3(0.02)), 0.25, 2.2);
        { float mn = macroNoise(vNtW.xz) - 0.5; diffuseColor.rgb *= vec3(1.0 + ${(t.macro??0).toFixed(3)} * mn * 1.6, 1.0 + ${(t.macro??0).toFixed(3)} * mn, 1.0 - ${(t.macro??0).toFixed(3)} * mn * 0.9); }`).replace(`#include <normal_fragment_maps>`,`
        #ifdef USE_NORMALMAP_TANGENTSPACE
          // bumps change over in a third of the width the colours take (two reads in three saved): the colours' slow blend hides it
          vec3 mapN = textureNoTileOver(normalMap, ${o}, 0.08).xyz * 2.0 - 1.0;
          mapN.xy *= normalScale;
          normal = normalize(tbn * mapN);
        #endif`)};let r=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>`${r()}|notile|${t.key}|${t.worldTile?`w`:`u`}|${t.macro??0}`}var ho=`aFin`,go={paint:{r:.3,dull:.62,metal:0,env:2.2,wear:.16},glass:{r:.12,dull:.12,metal:0,env:3.6,wear:.06},chrome:{r:.2,dull:.5,metal:1,env:1.25,wear:.14},steel:{r:.5,dull:.8,metal:.5,env:1,wear:.24},rubber:{r:.9,dull:.9,metal:0,env:.7,wear:.1},wheel:{r:.42,dull:.9,metal:.25,env:1,wear:.2},lens:{r:.16,dull:.3,metal:0,env:2.6,wear:.05},canvas:{r:.92,dull:.92,metal:0,env:.6,wear:0},interior:{r:.85,dull:.9,metal:0,env:.5,wear:0},body:{r:.48,dull:.82,metal:0,env:1.8,wear:.2}},_o=e=>{let t=go[e.userData.vclass]??go.body;return[t.r,t.env,t.wear,t.metal]},vo=new Set([`paint`,`lens`,`glass`]),yo=.6,bo=.32,xo=[.3,.27,.23],So=[[`lens`,/lamp|light|lens|bulb|indicator|reflector/i],[`glass`,/glass|window|windscreen|windshield|mirror/i],[`chrome`,/chrome|polish|stainless/i],[`wheel`,/wheel/i],[`rubber`,/tyer|tyre|tire|rubber|mud_?flap/i],[`canvas`,/canvas|tarp|cloth|fabric|rope|wood|plank|sack|jute|hay|straw/i],[`interior`,/interior|(^|_)int($|_)|seat|chair|dash|driver/i],[`steel`,/steel|metal|chrome|iron|alumin|chass?is|chchis|frame|axle|spring|(^|_)rim|exhaust|tank|bumper|guard|grill/i],[`paint`,/paint|enamel|cabin|bonnet|hood|door/i]];function Co(e){for(let[t,n]of So)if(n.test(e))return t;return null}var wo=e=>typeof e==`string`&&e in go,To=(e,t)=>{Array.isArray(e.material)?e.material.forEach(t):e.material&&t(e.material)};function Eo(e,t={}){let n=new Set(t.wheels??[]),r=(e,i,a)=>{let o=i||n.has(e.name),s=a||e.name.startsWith(`ld_`),c=e;c.isMesh&&To(c,e=>{e.transparent&&(e.forceSinglePass=!0);let n=e.userData,r=t.hints?.[e.name];if(r){n.vclass=typeof r==`string`?r:r.is,typeof r!=`string`&&(n.vglass=r.glass);return}if(wo(n.finish)){n.vclass=n.finish;return}if(t.paint?.includes(e.name)){n.vclass=`paint`;return}if(s){n.vclass=`canvas`;return}let i=Co(e.name);i?n.vclass=i:e.transparent&&e.opacity<.9?n.vclass=`glass`:o?n.vclass=`wheel`:n.vclass??=`body`});for(let t of e.children)r(t,o,s)};r(e,!1,!1)}var Do=e=>e.toFixed(4);function Oo(e,t,n={}){e.uniforms.uFin={value:new Ve(t.r,t.dull,t.env,t.wear)},n.mixed&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aFin; varying vec4 vFin;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFin = aFin;`)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${n.mixed?`varying vec4 vFin;`:`uniform vec4 uFin;`}`).replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>\n${n.dusty?ko:``}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
      ${n.mixed?`vec4 uFin = vec4(vFin.x, vFin.x, vFin.y, vFin.z);`:``}
      vec3 finC = sqrt(clamp(diffuseColor.rgb, 0.0, 1.0)); float finV = max(finC.r, max(finC.g, finC.b));
      float finGlass = clamp(${n.glass??`0.0`}, 0.0, 1.0);
      #ifndef OPAQUE
        finGlass = max(finGlass, step(0.02, diffuseColor.a) * (1.0 - smoothstep(0.6, 0.95, diffuseColor.a))); // see-through texels of a body texture are its windows; empty ones are holes
      #endif
      float finShine = ${n.shine??`
      #ifdef USE_MAP
        smoothstep(0.2, 0.44, finV);
      #else
        1.0;
      #endif`}
      #ifdef USE_ROUGHNESSMAP
        roughnessFactor = max(roughnessFactor, uFin.x); // the maker's own map knows better, down to our floor
      #else
        roughnessFactor = mix(uFin.y, uFin.x, finShine);
      #endif
      #ifdef TRUCK_WEAR
        roughnessFactor += (wearT.r - 0.5) * 2.0 * uFin.w; finShine *= 1.0 - max(wearDirt, 0.7 * wearBare); finGlass *= 1.0 - 0.75 * wearDirt;
        roughnessFactor = mix(mix(roughnessFactor, 0.95, wearDirt), 0.5, wearWet * 0.7);
      #endif
      roughnessFactor = clamp(mix(roughnessFactor, 0.12, finGlass), 0.1, 1.0);
      roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.55), smoothstep(40.0, 130.0, length(vViewPosition))); // far off, a mirror a pixel wide only flickers`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
      #ifndef USE_METALNESSMAP
        metalnessFactor ${n.mixed?`= vFin.w * finShine`:`*= finShine`};
      #endif
      metalnessFactor *= 1.0 - finGlass;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      { vec3 finRef = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix); float up = finRef.y; float soft = 0.06 + material.roughness * 0.6;
        reflectedLight.indirectSpecular *= mix(mix(0.7, uFin.z, finShine), ${Do(go.glass.env)}, finGlass) * mix(vec3(${xo.map(Do).join(`, `)}), vec3(1.0), smoothstep(-soft, soft, up${n.dusty?` - finTrees(finRef) * (1.0 - material.roughness)`:``}));
        vec3 g = reflectedLight.indirectSpecular; g *= 1.0 - 0.6 * dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)) * (1.0 - metalnessFactor); // white paint has no room left above it
        reflectedLight.indirectSpecular = g / (1.0 + max(g.r, max(g.g, g.b)) / mix(${Do(bo)}, 1.6, metalnessFactor)); }
      ${n.coat?Ao(!!n.mixed):``}
      { vec3 g = reflectedLight.directSpecular; reflectedLight.directSpecular = g / (1.0 + max(g.r, max(g.g, g.b)) * ${Do(1/yo)}); }`).replace(`#include <opaque_fragment>`,`
      #ifndef OPAQUE
      { float k = step(0.02, diffuseColor.a) * clamp(max(totalSpecular.r, max(totalSpecular.g, totalSpecular.b)), 0.0, 1.0); float a = diffuseColor.a + (1.0 - diffuseColor.a) * k;
        outgoingLight = (totalSpecular + (outgoingLight - totalSpecular) * diffuseColor.a) / max(a, 1e-3); diffuseColor.a = a; }
      #endif
      #include <opaque_fragment>`)}var ko=`
float finTrees(vec3 r) { float a = atan(r.z, r.x); float d = uWear.w; return 0.05 + 0.05 * max(0.0, sin(a * 7.0 + d * 0.13)) + 0.06 * max(0.0, sin(a * 17.0 + d * 0.31 + 1.7) - 0.35) + 0.02 * sin(a * 41.0 + d * 0.7); }
`,Ao=e=>`
      #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
      { vec3 cn = nonPerturbedNormal; float nv = clamp(dot(cn, geometryViewDir), 0.0, 1.0); float cf = 0.1 + 0.9 * pow(1.0 - nv, 4.0); // more than varnish has (0.04): the sky pictures have lost their brightest light
        vec3 cr = inverseTransformDirection(reflect(-geometryViewDir, cn), viewMatrix); float k = finShine * ${e?`step(2.0, uFin.z)`:`1.0`} * (1.0 - 0.8 * finGlass);
        vec3 sky = getIBLRadiance(geometryViewDir, cn, 0.06) * mix(vec3(0.16, 0.145, 0.12), vec3(1.0), smoothstep(-0.015, 0.03, cr.y - finTrees(cr)));
        sky = sky * cf * k * 2.2; reflectedLight.indirectDiffuse *= 1.0 - cf * k * 0.6; reflectedLight.indirectSpecular += sky / (1.0 + max(sky.r, max(sky.g, sky.b)) / 0.8); }
      #endif`,jo=e=>go[e],Mo=new WeakMap,No=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function Po(e){let t=e;if(!t.isMeshStandardMaterial||Mo.has(t))return;let n=t.name.endsWith(`_lamp`)?`lens`:t.userData.vclass,r=t.userData.vclass===`mixed`,i=r?go.body:go[n];if(!i)return;let a=No(t,`onBeforeCompile`)?t.onBeforeCompile:null,o=No(t,`customProgramCacheKey`)?t.customProgramCacheKey:null;Mo.set(t,{roughness:t.roughness,metalness:t.metalness,color:t.color.clone(),hook:a,key:o}),t.metalness=r?1:t.metalnessMap?n===`steel`||n===`chrome`||n===`wheel`?.7:0:i.metal,n===`glass`&&t.color.multiplyScalar(.35);let s=t.map?t.userData.vglass:void 0,c=s?.length?`(${s.map(e=>`step(${Do(e[0])},vMapUv.x)*step(vMapUv.x,${Do(e[2])})*step(${Do(e[1])},vMapUv.y)*step(vMapUv.y,${Do(e[3])})`).join(`+`)})*(1.0-smoothstep(0.55,0.75,finV))`:void 0,l=n===`wheel`?`smoothstep(0.2, 0.44, finV);`:void 0;t.onBeforeCompile=(e,o)=>{a?.call(t,e,o),Oo(e,i,{dusty:i.wear>0&&!!t.userData.worn,mixed:r,coat:!!t.userData.worn&&(r||vo.has(n)),...c?{glass:c}:{},...l?{shine:l}:{}})};let u=o?()=>o.call(t):()=>``;t.customProgramCacheKey=()=>`${u()}|fin${i.wear>0?`d`:``}${r?`m`:``}${vo.has(n)?`c`:``}${l?`w`:``}${c??``}`,t.dispose()}function Fo(e){let t=Mo.get(e);if(!t)return;let n=e;Mo.delete(n),n.roughness=t.roughness,n.metalness=t.metalness,n.color.copy(t.color),t.hook?n.onBeforeCompile=t.hook:delete n.onBeforeCompile,t.key?n.customProgramCacheKey=t.key:delete n.customProgramCacheKey,n.dispose()}function Io(e,t){To(e,e=>{e.userData.vclass&&(t?Po(e):Fo(e))})}var Lo={suv:1.12,hatch:.85,van:1.05,truck:1.55,"mini-kei":1,tanker:1.4,pickup:1},Ro=[{id:`pindan`,name:`Pindan Wale`,cab:`#f26a10`,trailer:`#1e9e4f`,trim:`#1c4fb8`,accent:`#fff6d6`,slogan:`Pindan Wale`,pattern:`zig`,tarp:`#f5c518`},{id:`rabb`,name:`Rabb Rakha`,cab:`#119c5a`,trailer:`#f7d84a`,trim:`#d8232a`,accent:`#fff6d6`,slogan:`Rabb Rakha`,pattern:`flower`,tarp:`#f5c518`},{id:`hornplease`,name:`Sher-e-Punjab`,cab:`#1b49d6`,trailer:`#ffcf1f`,trim:`#e0262d`,accent:`#ffffff`,slogan:`Horn Please`,pattern:`stripe`,tarp:`#2a9d48`},{id:`buri`,name:`Buri Nazar`,cab:`#d7263d`,trailer:`#ff9a14`,trim:`#6b2fa0`,accent:`#fff3d6`,slogan:`Buri Nazar Wale Tera Moonh Kala`,pattern:`diamond`,tarp:`#f5c518`},{id:`gulabi`,name:`Jatt Di Gaddi`,cab:`#ee3f93`,trailer:`#ffd23f`,trim:`#1e9e4f`,accent:`#ffffff`,slogan:`Pind Di Shaan`,pattern:`flower`,tarp:`#2a9d48`},{id:`neela`,name:`Neela Taara`,cab:`#0f3fb0`,trailer:`#ff7a00`,trim:`#f5c400`,accent:`#ffffff`,slogan:`Chak De Phatte`,pattern:`star`,tarp:`#f5c518`},{id:`sona`,name:`Sona Truck`,cab:`#e0a000`,trailer:`#a01c1c`,trim:`#1b49d6`,accent:`#fff4c2`,slogan:`Truck Hunn Apna`,pattern:`diamond`,tarp:`#2a9d48`}];function zo(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}var Bo=`"Trebuchet MS", "Arial Black", Impact, sans-serif`,Vo=Math.PI*2;function Ho(e,t){let n=new W(e),r={h:0,s:0,l:0};return n.getHSL(r),n.setHSL(r.h,r.s,Math.max(0,Math.min(1,r.l+t))),`#`+n.getHexString()}function Uo(e,t,n,r,i,a,o,s,c=.16){let l=a;for(e.font=`900 ${l}px ${Bo}`;e.measureText(t).width>i&&l>12;)l-=2,e.font=`900 ${l}px ${Bo}`;e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=l*c,e.strokeStyle=s,e.strokeText(t,n,r),e.fillStyle=o,e.fillText(t,n,r)}function Wo(e,t,n,r,i,a,o,s,c){let l=t.split(` `);for(let t=o;t>=14;t-=2){e.font=`900 ${t}px ${Bo}`;let o=[],u=``;for(let t of l){let n=u?u+` `+t:t;e.measureText(n).width>i&&u?(o.push(u),u=t):u=n}if(o.push(u),o.length*t*1.05<=a&&o.every(t=>e.measureText(t).width<=i)){e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,o.forEach((i,a)=>{let l=r+(a-(o.length-1)/2)*t*1.05;e.lineWidth=t*.16,e.strokeStyle=c,e.strokeText(i,n,l),e.fillStyle=s,e.fillText(i,n,l)});return}}}function Go(e,t,n,r,i,a,o=6){e.fillStyle=i,e.strokeStyle=`rgba(0,0,0,0.35)`,e.lineWidth=Math.max(1,r*.06);for(let i=0;i<o;i++){let a=i*Vo/o;e.beginPath(),e.ellipse(t+Math.cos(a)*r*.55,n+Math.sin(a)*r*.55,r*.5,r*.28,a,0,Vo),e.fill(),e.stroke()}e.fillStyle=a,e.beginPath(),e.arc(t,n,r*.3,0,Vo),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.arc(t,n,r*.1,0,Vo),e.fill()}function Ko(e,t,n,r,i,a=`#2f9e44`){e.save(),e.translate(t,n),e.rotate(i),e.fillStyle=a,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(r*.5,-r*.3,r,0),e.quadraticCurveTo(r*.5,r*.3,0,0),e.fill(),e.restore()}function qo(e,t,n,r,i,a,o,s){e.strokeStyle=`#1c7a36`,e.lineWidth=4,e.beginPath();for(let o=t;o<=n;o+=4){let n=r+Math.sin((o-t)/a*Math.PI)*i;o===t?e.moveTo(o,n):e.lineTo(o,n)}e.stroke();let c=0;for(let l=t+a/2;l<n;l+=a,c++){let n=r+Math.sin((l-t)/a*Math.PI)*i;Ko(e,l-4,n,a*.45,c%2?-.5:.5),Go(e,l,n+(c%2?-i*.2:i*.2),a*.26,o[c%o.length],s,5)}}function Jo(e,t,n,r,i,a,o,s=!0){e.fillStyle=o;for(let o=t;o<n;o+=a)e.beginPath(),s?(e.moveTo(o,r),e.lineTo(o+a/2,r+i),e.lineTo(o+a,r)):(e.moveTo(o,r),e.lineTo(o+a/2,r-i),e.lineTo(o+a,r)),e.fill()}function Yo(e,t,n,r){let i=[`#0e8f8a`,`#1066c9`,`#13a86b`];for(let a=0;a<13;a++){let o=-Math.PI+.18+a*(Math.PI-.36)/12,s=r*(a%2?.92:1);e.save(),e.translate(t,n),e.rotate(o),e.fillStyle=`#d4a017`,e.beginPath(),e.ellipse(s*.6,0,s*.52,r*.15,0,0,Vo),e.fill(),e.fillStyle=i[a%3],e.beginPath(),e.ellipse(s*.6,0,s*.48,r*.115,0,0,Vo),e.fill(),e.fillStyle=`#ffd23f`,e.beginPath(),e.ellipse(s*.93,0,r*.1,r*.085,0,0,Vo),e.fill(),e.fillStyle=`#1844a8`,e.beginPath(),e.arc(s*.93,0,r*.058,0,Vo),e.fill(),e.fillStyle=`#06122a`,e.beginPath(),e.arc(s*.93,0,r*.026,0,Vo),e.fill(),e.restore()}e.fillStyle=`#103fa6`,e.beginPath(),e.ellipse(t,n+r*.06,r*.2,r*.3,0,0,Vo),e.fill(),e.fillStyle=`#1a78d6`,e.beginPath(),e.ellipse(t,n-r*.15,r*.09,r*.2,0,0,Vo),e.fill(),e.fillStyle=`#1a78d6`,e.beginPath(),e.arc(t,n-r*.37,r*.075,0,Vo),e.fill(),e.fillStyle=`#ffd23f`,e.beginPath(),e.moveTo(t-r*.03,n-r*.35),e.lineTo(t,n-r*.27),e.lineTo(t+r*.03,n-r*.35),e.fill(),e.strokeStyle=`#1066c9`,e.lineWidth=3;for(let i of[-1,0,1])e.beginPath(),e.moveTo(t,n-r*.43),e.lineTo(t+i*r*.05,n-r*.54),e.stroke(),e.fillStyle=`#ffd23f`,e.beginPath(),e.arc(t+i*r*.05,n-r*.55,r*.017,0,Vo),e.fill();e.fillStyle=`#fff`,e.beginPath(),e.arc(t-r*.03,n-r*.38,r*.014,0,Vo),e.arc(t+r*.03,n-r*.38,r*.014,0,Vo),e.fill()}function Xo(e,t,n,r){for(let i of[-1,1])Ko(e,t+i*r*.15,n+r*.32,r*.9*i,i*.28,`#1f8f3f`);let i=(i,a,o,s)=>{e.save(),e.translate(t,n+r*.34),e.rotate(i),e.fillStyle=s,e.strokeStyle=`#a3174a`,e.lineWidth=2,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(o,-a*.5,0,-a),e.quadraticCurveTo(-o,-a*.5,0,0),e.fill(),e.stroke(),e.restore()};i(-1.15,r*.8,r*.2,`#f15bb5`),i(1.15,r*.8,r*.2,`#f15bb5`),i(-.6,r*.95,r*.22,`#ff7ac6`),i(.6,r*.95,r*.22,`#ff7ac6`),i(0,r*1.05,r*.24,`#ffd1ec`),e.fillStyle=`#ffd23f`,e.beginPath(),e.arc(t,n+r*.26,r*.08,0,Vo),e.fill()}function Zo(e,t,n,r,i,a,o,s){for(let c=0;c<=o;c++){let l=c/o,u=t+(r-t)*l,d=n+(i-n)*l+Math.sin(l*Math.PI)*a,f=Math.atan2(i-n+Math.cos(l*Math.PI)*Math.PI*a,r-t);e.save(),e.translate(u,d),e.rotate(f+(c%2?Math.PI/2:0)),e.strokeStyle=`#2a2a2e`,e.lineWidth=9,e.beginPath(),e.ellipse(0,0,17,8,0,0,Vo),e.stroke(),e.strokeStyle=s,e.lineWidth=5,e.beginPath(),e.ellipse(0,0,17,8,0,0,Vo),e.stroke(),e.restore()}}function Qo(e,t,n,r){e.fillStyle=`#fff`,e.strokeStyle=`#101010`,e.lineWidth=r*.07,e.beginPath(),e.moveTo(t-r/2,n),e.quadraticCurveTo(t,n-r*.42,t+r/2,n),e.quadraticCurveTo(t,n+r*.34,t-r/2,n),e.fill(),e.stroke(),e.fillStyle=`#4a2c12`,e.beginPath(),e.arc(t,n-r*.02,r*.17,0,Vo),e.fill(),e.fillStyle=`#000`,e.beginPath(),e.arc(t,n-r*.02,r*.08,0,Vo),e.fill(),e.strokeStyle=`#101010`,e.lineWidth=r*.05;for(let i=-2;i<=2;i++)e.beginPath(),e.moveTo(t+i*r*.18,n-r*.2+Math.abs(i)*r*.05),e.lineTo(t+i*r*.23,n-r*.34+Math.abs(i)*r*.04),e.stroke()}function $o(e,t,n,r,i,a){e.fillStyle=a,e.fillRect(t-6,n-6,r+12,i+12);let o=e.createLinearGradient(0,n,0,n+i);o.addColorStop(0,`#6aa7b8`),o.addColorStop(.45,`#27505e`),o.addColorStop(1,`#10242d`),e.fillStyle=o,e.fillRect(t,n,r,i),e.fillStyle=`rgba(255,255,255,0.16)`,e.beginPath(),e.moveTo(t+r*.1,n+i),e.lineTo(t+r*.32,n),e.lineTo(t+r*.46,n),e.lineTo(t+r*.24,n+i),e.fill()}function es(e,t){let[n,r]=zo(e,t);return r.fillStyle=`#fff`,r.fillRect(e-8,t-8,8,8),[n,r]}function ts(e,t){let n=new Je(e);return n.colorSpace=Fe,n.anisotropy=4,{tex:n,w:e.width,h:e.height,r:t}}var ns=(e,t,n)=>{e.save(),e.beginPath(),e.rect(t[0],t[1],t[2],t[3]),e.clip(),e.translate(t[0],t[1]),n(),e.restore()},rs=e=>e.id===`pindan`?`Rabb Rakha`:e.slogan;function is(e,t){let[n,r]=es(1024,1024),i={front:[0,0,512,544],crown:[0,552,512,256],door:[520,0,400,510],sleeper:[520,516,280,470],white:[1016,1016,8,8]},a=Ho(e.cab,-.2);return ns(r,i.front,()=>{r.fillStyle=e.cab,r.fillRect(0,0,512,544),r.fillStyle=e.trim,r.fillRect(0,36,512,14),Jo(r,0,512,50,12,24,e.accent),r.fillStyle=a,r.fillRect(14,66,484,208);let n=e=>{let t=r.createLinearGradient(0,74,0,266);t.addColorStop(0,`#7fb7c7`),t.addColorStop(.5,`#2e5b69`),t.addColorStop(1,`#0f232c`),r.fillStyle=t,r.fillRect(e,74,224,192),r.fillStyle=`rgba(255,255,255,0.15)`,r.beginPath(),r.moveTo(e+30,266),r.lineTo(e+96,74),r.lineTo(e+130,74),r.lineTo(e+64,266),r.fill()};n(24),n(264),r.fillStyle=e.trim,r.fillRect(0,276,512,12),Jo(r,0,512,288,14,28,e.accent),qo(r,8,504,318,9,42,[e.accent,e.trailer,`#ffffff`],e.trim),r.fillStyle=`#17181c`,r.fillRect(146,350,220,150);for(let e=0;e<9;e++)r.fillStyle=t?`#f4f6f8`:`#9aa0a8`,r.fillRect(150,356+e*16,212,7);r.strokeStyle=t?`#ffffff`:`#7b818a`,r.lineWidth=6,r.strokeRect(146,350,220,150),Qo(r,62,360,76),Qo(r,450,360,76),Go(r,28,450,24,e.trailer,e.trim),Go(r,484,450,24,e.trailer,e.trim),Go(r,100,468,22,e.accent,e.trim),Go(r,412,468,22,e.accent,e.trim),r.fillStyle=e.trim,r.fillRect(0,512,512,32),Jo(r,0,512,512,14,28,e.trailer,!0)}),ns(r,i.crown,()=>{r.clearRect(0,0,512,256);let t=()=>{r.beginPath(),r.moveTo(4,256),r.lineTo(4,104),r.quadraticCurveTo(14,70,62,20),r.quadraticCurveTo(110,70,124,104),r.quadraticCurveTo(150,90,176,78),r.quadraticCurveTo(224,50,256,4),r.quadraticCurveTo(288,50,336,78),r.quadraticCurveTo(362,90,388,104),r.quadraticCurveTo(402,70,450,20),r.quadraticCurveTo(498,70,508,104),r.lineTo(508,256),r.closePath()};t(),r.fillStyle=e.trailer,r.fill(),r.save(),t(),r.clip(),r.fillStyle=Ho(e.trailer,-.08);for(let e=0;e<16;e++)r.beginPath(),r.arc(256,150,60+e*14,Math.PI*1.1,Math.PI*1.9),r.lineWidth=2,r.strokeStyle=`rgba(0,0,0,0.07)`,r.stroke();r.restore();for(let e of[62,256,450])r.fillStyle=`#ffd23f`,r.beginPath(),r.arc(e,e===256?8:20,7,0,Vo),r.fill();Yo(r,256,150,86),Go(r,70,118,28,e.cab,`#ffd23f`),Go(r,442,118,28,e.cab,`#ffd23f`),Go(r,130,150,18,e.trim,`#ffd23f`),Go(r,382,150,18,e.trim,`#ffd23f`),Ko(r,28,150,42,-.7),Ko(r,484,150,42,Math.PI+.7),r.fillStyle=e.cab,r.fillRect(8,188,496,60),r.fillStyle=e.trim,r.fillRect(8,188,496,7),r.fillRect(8,241,496,7),Uo(r,rs(e),256,218,440,50,`#ffffff`,`#1a0f0f`,.14),t(),r.lineWidth=7,r.strokeStyle=e.trim,r.stroke(),t(),r.lineWidth=2.5,r.strokeStyle=`#ffd23f`,r.stroke()}),ns(r,i.door,()=>{r.fillStyle=e.cab,r.fillRect(0,0,400,510),r.fillStyle=e.trim,r.fillRect(0,22,400,12),Jo(r,0,400,34,10,20,e.accent),$o(r,54,56,296,190,a),r.strokeStyle=`rgba(0,0,0,0.4)`,r.lineWidth=3,r.strokeRect(14,40,372,460),r.fillStyle=t?`#f4f6f8`:`#9aa0a8`,r.fillRect(310,268,58,12),r.fillStyle=e.trim,r.fillRect(0,288,400,10),Jo(r,0,400,298,12,24,e.accent),Wo(r,e.slogan,200,392,336,150,76,e.accent,a),Go(r,44,340,22,e.trailer,e.trim),Go(r,356,340,22,e.trailer,e.trim),r.fillStyle=e.trim,r.fillRect(0,478,400,32),Jo(r,0,400,478,12,24,e.trailer)}),ns(r,i.sleeper,()=>{r.fillStyle=e.cab,r.fillRect(0,0,280,470),r.fillStyle=e.trim,r.fillRect(0,20,280,12),Jo(r,0,280,32,10,20,e.accent),$o(r,50,56,180,120,a);for(let e=0;e<5;e++)r.fillStyle=`rgba(0,0,0,0.35)`,r.fillRect(30,214+e*14,220,5);Yo(r,140,340,50),r.fillStyle=e.trim,r.fillRect(0,392,280,8),Uo(r,`Jaggi & Sons`,140,424,240,40,e.accent,a,.14),Uo(r,`Ludhiana`,140,454,200,24,e.trailer,a,.14)}),ts(n,i)}function as(e,t){let[n,r]=es(2048,1024),i=t?Math.min(2048,Math.round(t.sideLen*165)):2048,a={side:[0,0,i,232],tarp:[0,240,1024,400],rear:[1024,240,1024,716],flapPlain:[0,650,128,144],flapArt:[140,650,192,216],head:[350,650,512,370],white:[2040,1016,8,8]},o=Ho(e.cab,-.25);return t?ns(r,a.side,()=>{let n=i;if(r.fillStyle=e.trailer,r.fillRect(0,0,n,232),t.small){r.fillStyle=e.trim,r.fillRect(0,0,n,14),r.fillRect(0,218,n,14),r.fillStyle=e.accent,r.fillRect(0,14,n,4),Go(r,n*.18,118,44,e.cab,e.accent,8),Go(r,n*.82,118,44,e.cab,e.accent,8),Uo(r,`Sat Sri Akal`,n*.5,118,n*.46,74,`#ffffff`,o,.16),r.fillStyle=`rgba(0,0,0,0.14)`;for(let e=78;e<212;e+=70)r.fillRect(0,e,n,3);return}let a=Math.max(3,Math.round(n/222.6)),s=n/a;for(let t=0;t<a;t++)r.fillStyle=t%2?e.cab:e.trailer,r.fillRect(t*s,0,s,232);let c=Math.floor((a-3)/2)*s,l=c+3*s;r.fillStyle=e.trailer,r.fillRect(c,0,l-c,232),r.fillStyle=e.accent,r.fillRect(c,24,l-c,6),r.fillRect(c,202,l-c,6);for(let t=0;t<a;t++){let n=t*s,i=n+s/2;n>=c-1&&n+s<=l+1||(r.strokeStyle=e.accent,r.lineWidth=6,r.strokeRect(n+14,18,s-28,196),r.strokeStyle=e.trim,r.lineWidth=3,r.strokeRect(n+24,28,s-48,176),t%2?Yo(r,i,150,82):(Go(r,i,116,62,e.trim,e.accent,8),Go(r,i,116,30,e.cab,`#ffd23f`,6)))}Uo(r,e.slogan,(c+l)/2,112,l-c-120,118,`#ffffff`,o,.16),Jo(r,c,l,36,20,36,e.trim),Jo(r,c,l,196,20,36,e.trim,!1),r.fillStyle=`rgba(0,0,0,0.14)`;for(let e=58;e<212;e+=58)r.fillRect(0,e,n,3);for(let t=1;t<a;t++){let n=t*s;n>c+1&&n<l-1||(r.fillStyle=e.trim,r.fillRect(n-10,0,20,232),r.fillStyle=e.accent,r.fillRect(n-3,0,6,232))}r.fillStyle=e.trim,r.fillRect(0,0,n,12),r.fillRect(0,220,n,12),r.fillStyle=`#ffd23f`,r.fillRect(0,12,n,3)}):ns(r,a.side,()=>{let t=2048,n=[e.trailer,e.cab],i=[0,132];for(let e=1;e<9;e++)i.push(132+e*222.6);i.push(t);for(let e=0;e<i.length-1;e++){let t=i[e],a=i[e+1];r.fillStyle=n[e%2],r.fillRect(t,0,a-t,232)}r.fillStyle=e.trailer,r.fillRect(577,0,891,232),r.fillStyle=e.accent,r.fillRect(577,24,891,6),r.fillRect(577,202,891,6);for(let t=0;t<i.length-1;t++){let n=i[t],a=i[t+1],o=(n+a)/2;n>=577&&a<=1468||a-n<200||(r.strokeStyle=e.accent,r.lineWidth=6,r.strokeRect(n+14,18,a-n-28,196),r.strokeStyle=e.trim,r.lineWidth=3,r.strokeRect(n+24,28,a-n-48,176),t%2?Yo(r,o,150,82):(Go(r,o,116,62,e.trim,e.accent,8),Go(r,o,116,30,e.cab,`#ffd23f`,6)))}Uo(r,e.slogan,1022,112,760,118,`#ffffff`,o,.16),Go(r,640,116,34,e.cab,e.accent),Go(r,1404,116,34,e.cab,e.accent),Jo(r,577,1468,36,20,36,e.trim),Jo(r,577,1468,196,20,36,e.trim,!1);for(let t=0;t<9;t++){if(t>=3&&t<=5)continue;let n=132+t*222.6;r.fillStyle=e.trim,r.fillRect(n-10,0,20,232),r.fillStyle=e.accent,r.fillRect(n-3,0,6,232)}r.fillStyle=e.trim,r.fillRect(0,0,t,12),r.fillRect(0,220,t,12),r.fillStyle=`#ffd23f`,r.fillRect(0,12,t,3)}),ns(r,a.tarp,()=>{let t=1024;r.fillStyle=e.tarp,r.fillRect(0,0,t,400);for(let e=0;e<t;e+=170)r.fillStyle=`rgba(0,0,0,0.07)`,r.fillRect(e,0,4,400),r.fillStyle=`rgba(255,255,255,0.1)`,r.fillRect(e+5,0,3,400);let n=17,i=()=>(n=n*16807%0x7fffffff,n/0x7fffffff);for(let e=0;e<90;e++){let e=i()*t,n=i()*400,a=40+i()*120,o=(i()-.5)*1.2;r.strokeStyle=i()>.5?`rgba(0,0,0,0.10)`:`rgba(255,255,255,0.12)`,r.lineWidth=2+i()*5,r.beginPath(),r.moveTo(e,n),r.lineTo(e+Math.cos(o)*a,n+Math.sin(o)*a),r.stroke()}r.fillStyle=`rgba(70,45,10,0.28)`,r.fillRect(140,90,96,70),r.fillRect(690,210,120,80),r.fillRect(430,40,70,56);let a=(e,t,n,i)=>{r.strokeStyle=`rgba(30,20,10,0.55)`,r.lineWidth=11,r.beginPath(),r.moveTo(e,t+4),r.lineTo(n,i+4),r.stroke(),r.strokeStyle=`#cfa968`,r.lineWidth=7,r.beginPath(),r.moveTo(e,t),r.lineTo(n,i),r.stroke(),r.strokeStyle=`rgba(90,60,20,0.8)`,r.lineWidth=2,r.setLineDash([6,6]),r.beginPath(),r.moveTo(e,t),r.lineTo(n,i),r.stroke(),r.setLineDash([])};for(let e=-400;e<1424;e+=96)a(e,0,e+400,400),a(e+400,0,e,400);for(let e=60;e<t;e+=240)a(e,0,e,400)}),ns(r,a.rear,()=>{let t=1024;r.fillStyle=e.trailer,r.fillRect(0,0,t,532),r.fillStyle=e.trim,r.fillRect(0,0,t,16),r.fillRect(0,516,t,16),Jo(r,0,t,16,18,36,e.cab),Jo(r,0,t,516,18,36,e.cab,!1),r.fillStyle=e.accent,r.fillRect(0,12,t,4),r.fillStyle=e.trim,r.fillRect(0,0,22,532),r.fillRect(1002,0,22,532),Uo(r,`HORN OK PLEASE`,512,108,920,150,e.cab,`#ffffff`,.12),Zo(r,60,210,380,262,58,9,`#d8dde3`),Zo(r,964,210,644,262,58,9,`#d8dde3`),Zo(r,60,262,380,310,48,9,e.accent),Zo(r,964,262,644,310,48,9,e.accent),Xo(r,512,214,118),Go(r,70,290,26,e.cab,`#ffd23f`),Go(r,954,290,26,e.cab,`#ffd23f`),r.fillStyle=e.cab,r.fillRect(40,340,944,68),Uo(r,`USE DIPPER AT NIGHT`,512,375,904,56,`#ffffff`,`#101010`,.1),r.fillStyle=e.trim,r.fillRect(40,420,944,84),Uo(r,`Buri Nazar Wale Tera Moonh Kala`,512,462,904,52,`#ffe45e`,`#101010`,.1),r.fillStyle=o,r.fillRect(0,532,t,184),r.fillStyle=e.trim,r.fillRect(0,532,t,8),r.fillStyle=`#ffe14d`,r.fillRect(312,566,400,108),r.strokeStyle=`#101010`,r.lineWidth=6,r.strokeRect(312,566,400,108),Uo(r,`PB 10 JJ 4471`,512,620,360,56,`#101010`,`#ffe14d`,0)}),ns(r,a.head,()=>{r.fillStyle=e.cab,r.fillRect(0,0,512,370),r.fillStyle=e.trim,r.fillRect(0,0,512,22),r.fillRect(0,348,512,22),Jo(r,0,512,22,18,32,e.accent);for(let t of[90,256,422])Go(r,t,140,56,e.trailer,e.trim,8);r.fillStyle=e.trailer,r.beginPath(),r.arc(256,300,70,Math.PI,0),r.fill(),Uo(r,`Jaggi & Sons`,256,300,400,44,`#ffffff`,o,.14)}),ns(r,a.flapPlain,()=>{r.fillStyle=`#16161a`,r.fillRect(0,0,128,144),r.fillStyle=`#d8d8dc`,r.fillRect(10,14,108,8),r.fillRect(10,36,108,4);for(let e=0;e<8;e++)r.fillStyle=[`#e63946`,`#ffd23f`,`#2ec4b6`,`#ffffff`][e%4],r.fillRect(6+e*15,116,10,28),r.beginPath(),r.arc(11+e*15,116,6,0,Vo),r.fill()}),ns(r,a.flapArt,()=>{r.fillStyle=`#111`,r.fillRect(0,0,192,216),r.strokeStyle=e.trailer,r.lineWidth=5,r.strokeRect(8,8,176,200),r.strokeStyle=e.cab,r.lineWidth=3,r.strokeRect(14,14,164,188),r.fillStyle=e.trailer,r.beginPath(),r.arc(96,80,54,0,Vo),r.fill(),Go(r,96,80,46,e.cab,`#ffd23f`,8),Uo(r,`Sat Sri Akal`,96,160,164,34,e.accent,`#000`,.1),Uo(r,`Pyar Kar`,96,192,140,24,`#ffd23f`,`#000`,.1)}),ts(n,a)}function os(){let[e,t]=zo(64,64),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,0.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new Je(e)}var ss=new Tt({map:os(),transparent:!0,depthWrite:!1,blending:2,opacity:0,fog:!0});ss.userData.aid=!0;function cs(e){ss.opacity=.85*e,Qt.value=e,ss.visible=ls.visible=e>.004,ls.color.setRGB(6.5*e,4.9*e,3.2*e);let t=e*Zt.value;us.visible=t>.004,us.color.setRGB(6.5*t,4.9*t,3.2*t)}var ls=new Tt({map:os(),color:0,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,premultipliedAlpha:!0,blending:5,blendSrcAlpha:200,blendDstAlpha:201,blendSrc:208,blendDst:201,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8});ls.userData.aid=!0,ls.userData.shared=!0;var us=ls.clone();us.userData={aid:!0,shared:!0};function ds(){let e=new Ne(1,1).rotateX(-Math.PI/2);e.setIndex([...e.index.array,...e.index.array,...e.index.array]),e.setAttribute(`color`,new H(Array(e.getAttribute(`position`).count*3).fill(1),3));let t=new j(e,ls.clone());return t.name=`beam-pool`,t.renderOrder=5,t.userData.shadowSet=!0,t.visible=!1,t}function fs(e,t=!1){let n=e.filter(e=>e.pool&&!!e.shop===t);if(!n.length)return null;let r=[],i=[],a=[],o=[];n.forEach((e,t)=>{for(let[t,n]of[[-1,1],[1,1],[1,-1],[-1,-1]])r.push(e.x+t*e.pool,.07,-e.y+n*e.pool),i.push((t+1)/2,(1-n)/2),a.push(e.k??1,e.k??1,e.k??1);o.push(t*4,t*4+1,t*4+2,t*4,t*4+2,t*4+3)});let s=new St;s.setAttribute(`position`,new H(r,3)),s.setAttribute(`uv`,new H(i,2)),s.setAttribute(`color`,new H(a,3)),s.setIndex(o);let c=new j(s,t?us:ls);return c.name=`lamp-pools`,c.renderOrder=5,c.userData.shadowSet=!0,c}function ps(e){let t=new U(new Ne(1,1),ss,Math.max(1,e.length));t.frustumCulled=!1,t.renderOrder=6;let n=new F,r=new W;return e.forEach((e,n)=>{r.setHex(e.c),t.setColorAt(n,r)}),{mesh:t,tick:r=>{e.forEach((e,i)=>{n.position.set(e.x,e.h,-e.y),n.quaternion.copy(r.quaternion),n.scale.setScalar(e.s),n.updateMatrix(),t.setMatrixAt(i,n.matrix)}),t.count=e.length,t.instanceMatrix.needsUpdate=!0}}}var ms=new WeakSet,hs=new WeakMap,gs=new WeakSet,_s=e=>{e.array=new e.array.constructor(0)};function vs(){hs.set(this,this.version),gs.has(this)&&_s(this)}function ys(e,...t){if(e.geometry.userData.shared)return e;let n=e,r=[...Object.entries(e.geometry.attributes),[`index`,e.geometry.index],...n.isInstancedMesh?[[`instanceMatrix`,n.instanceMatrix],[`instanceColor`,n.instanceColor]]:[]];for(let[e,n]of r){let r=n;!r||t.includes(e)||r.isInterleavedBufferAttribute||r.usage!==35044||ms.has(r)||(ms.add(r),r.onUpload(vs))}return e}var bs=new WeakSet,xs=new WeakMap,Ss=new WeakSet,Cs=e=>{let t=e.image;t.width=t.height=0};function ws(e){return bs.add(e),e.onUpdate=()=>{xs.set(e,e.version),Ss.has(e)&&Cs(e)},e}function Ts(e){let t=!1;return e.traverse(e=>{let n=e;if(!n.isMesh||!n.geometry)return;let r=e;for(let e of[n.material].flat()){let t=e?.map;t&&bs.has(t)&&!Ss.has(t)&&(Ss.add(t),xs.get(t)===t.version&&Cs(t))}let i=[...Object.values(n.geometry.attributes),n.geometry.index,...r.isInstancedMesh?[r.instanceMatrix,r.instanceColor]:[]].filter(e=>!!e&&ms.has(e)&&!gs.has(e));if(i.length){n.geometry.boundingSphere||n.geometry.computeBoundingSphere();for(let e of i)t=!0,gs.add(e),hs.get(e)===e.version&&_s(e)}}),t}function Es(e){let t=!1;return e.traverse(e=>{let n=e;if(t||!n.isMesh||!n.geometry)return;let r=e;t=[...Object.values(n.geometry.attributes),n.geometry.index,...r.isInstancedMesh?[r.instanceMatrix,r.instanceColor]:[]].some(e=>!!e&&gs.has(e)&&!e.array.length)}),t}var Ds=21.8;function Os(e,t,n,r,i,a=.06,o=2){for(let s=0;s<r;s++){let r=v(i)<.5?0:255;e.fillStyle=`rgba(${r},${r},${r},${a*(.4+v(i))})`,e.fillRect(v(i)*t,v(i)*n,o*(.5+v(i)),o*(.5+v(i)))}}function ks(e,t,n,r,i,a,o,s=.25){e.fillStyle=a,e.beginPath();for(let a=0;a<=14;a++){let c=a/14*Math.PI*2,l=1+(v(o)-.5)*s*2,u=t+Math.cos(c)*r*l,d=n+Math.sin(c)*i*l;a===0?e.moveTo(u,d):e.lineTo(u,d)}e.closePath(),e.fill()}function As(){let e=m(77),t=4096,[n,r]=un(t,512),i=e=>e/72*t,a=e=>(10.9-e)/Ds*512,o=t/72,s=512/Ds;r.fillStyle=`#7d776b`,r.fillRect(0,0,t,512);for(let n=0;n<90;n++){let n=v(e)<.5?20:200;ks(r,v(e)*t,v(e)*512,g(e,60,260),g(e,20,60),`rgba(${n},${n-4},${n-10},0.05)`,e,.5)}for(let e of[1,-1])for(let n of[3,6.6]){let i=e*n;for(let e of[-.85,.85]){let n=r.createLinearGradient(0,a(i+e+.5),0,a(i+e-.5));n.addColorStop(0,`rgba(25,22,20,0)`),n.addColorStop(.5,`rgba(25,22,20,0.15)`),n.addColorStop(1,`rgba(25,22,20,0)`),r.fillStyle=n,r.fillRect(0,a(i+e+.5),t,+s)}r.fillStyle=`rgba(170,160,145,0.05)`,r.fillRect(0,a(i+.3),t,.6*s)}for(let n=0;n<40;n++){let n=v(e)<.5?6.6:-6.6;ks(r,v(e)*t,a(n+g(e,-1,1)),g(e,6,22),g(e,4,9),`rgba(15,12,10,0.14)`,e)}Os(r,t,512,6e4,e,.07,2.2),Os(r,t,512,6e3,e,.12,3.5);let c=(n,i)=>{r.fillStyle=`#a89873`,r.fillRect(0,a(n),t,a(i)-a(n));for(let o=0;o<900;o++)r.fillStyle=`rgba(${v(e)<.5?`120,105,80`:`210,195,160`},0.18)`,r.fillRect(v(e)*t,a(n)+v(e)*(a(i)-a(n)),g(e,3,14),g(e,2,6));for(let o=0;o<260;o++)r.fillStyle=`rgba(95,100,55,0.45)`,r.fillRect(v(e)*t,a(n)+v(e)*(a(i)-a(n)),g(e,2,6),g(e,2,4))};c(10.9,8.55),c(-8.55,-10.9);for(let n of[1,-1])for(let i=0;i<70;i++)ks(r,v(e)*t,a(n*(8.4-v(e)*v(e)*1.6)),g(e,25,110),g(e,3,14),`rgba(176,160,122,0.22)`,e,.5);r.fillStyle=`#85774f`,r.fillRect(0,a(1.2),t,a(-1.2)-a(1.2));for(let n=0;n<500;n++)r.fillStyle=v(e)<.6?`rgba(95,110,55,0.5)`:`rgba(180,160,110,0.35)`,r.fillRect(v(e)*t,a(1.1)+v(e)*(a(-1.1)-a(1.1)),g(e,3,12),g(e,2,5));for(let n=0;n<9;n++){let n=a((v(e)<.5?1:-1)*g(e,2.4,7.2)),i=v(e)*t,c=g(e,1.8,4.6)*o,l=g(e,.8,1.7)*s;r.fillStyle=`rgba(198,190,176,0.10)`,r.fillRect(i-c/2-3,n-l/2-3,c+6,l+6),r.fillStyle=`rgba(92,88,82,0.6)`,r.beginPath();let u=()=>(v(e)-.5)*6;r.moveTo(i-c/2+u(),n-l/2+u()),r.lineTo(i+u(),n-l/2+u()),r.lineTo(i+c/2+u(),n-l/2+u()),r.lineTo(i+c/2+u(),n+u()),r.lineTo(i+c/2+u(),n+l/2+u()),r.lineTo(i+u(),n+l/2+u()),r.lineTo(i-c/2+u(),n+l/2+u()),r.lineTo(i-c/2+u(),n+u()),r.closePath(),r.fill();for(let t=0;t<120;t++)r.fillStyle=`rgba(255,255,255,${.03+v(e)*.05})`,r.fillRect(i+(v(e)-.5)*c,n+(v(e)-.5)*l,2,2)}for(let n=0;n<14;n++){let n=(v(e)<.5?1:-1)*g(e,2.4,8);ks(r,v(e)*t,a(n),g(e,4,10),g(e,3,6),`rgba(38,35,32,0.7)`,e,.5)}r.lineCap=`round`;for(let n=0;n<80;n++){let n=v(e)*t,i=v(e)*512;r.strokeStyle=`rgba(30,27,24,${.08+v(e)*.07})`,r.lineWidth=g(e,.7,1.3),r.beginPath(),r.moveTo(n,i);let a=4+Math.floor(v(e)*7),o=v(e)<.7?0:Math.PI/2;for(let t=0;t<a;t++)n+=Math.cos(o+(v(e)-.5)*1.4)*g(e,12,50),i+=Math.sin(o+(v(e)-.5)*1.4)*g(e,8,30),r.lineTo(n,i);r.stroke()}let l=(e,n,i)=>{r.fillStyle=n,r.fillRect(0,a(e)-i/2*s,t,i*s)};l(1.5,`#cfa72d`,.16),l(-1.5,`#cfa72d`,.16),r.fillStyle=`#e3ded0`;for(let e of[4.8,-4.8])for(let t=0;t<8;t++)r.fillRect(i(t*9),a(e)-.07*s,3*o,.14*s);for(let n=0;n<6e3;n++){let n=[1.5,-1.5,4.8,-4.8,4.8,-4.8][Math.floor(v(e)*6)];r.fillStyle=`rgba(${86+Math.floor(v(e)*20)},${80+Math.floor(v(e)*20)},72,${.35+v(e)*.4})`,r.fillRect(v(e)*t,a(n)+(v(e)-.5)*.2*s,g(e,2,9),g(e,1.5,4))}for(let n=0;n<10;n++)v(e)*512,r.strokeStyle=`rgba(12,10,9,0.5)`,r.lineWidth=2.5,r.beginPath(),r.moveTo(v(e)*t,a(8.2)),r.lineTo(v(e)*t,a(-8.2)),r.globalAlpha=.07,r.stroke(),r.globalAlpha=1;return Ut(n,!0)}function js(){let e=m(91),[t,n]=un(512,512);n.fillStyle=`#7d776b`,n.fillRect(0,0,512,512);for(let t=0;t<30;t++){let t=v(e)<.5?20:200;ks(n,v(e)*512,v(e)*512,g(e,30,120),g(e,20,60),`rgba(${t},${t-4},${t-10},0.05)`,e,.5)}return Os(n,512,512,14e3,e,.07,2.2),Os(n,512,512,1200,e,.12,3.5),n.fillStyle=`rgba(25,22,20,0.10)`,n.fillRect(0,150,512,36),n.fillRect(0,330,512,36),Ut(t,!0)}function Ms(){let e=m(55),[t,n]=un(256,256);n.fillStyle=`#8a857b`,n.fillRect(0,0,256,256),Os(n,256,256,3500,e,.08,2),n.fillStyle=`rgba(25,22,20,0.2)`,n.fillRect(0,70,256,22),n.fillRect(0,164,256,22),n.fillStyle=`#a99a76`,n.fillRect(0,0,256,8),n.fillRect(0,248,256,8);for(let t=0;t<80;t++)n.fillStyle=`rgba(176,160,122,0.3)`,n.fillRect(v(e)*256,v(e)*256<128?v(e)*14:242+v(e)*14,g(e,4,18),g(e,2,6));for(let t=0;t<6;t++){n.strokeStyle=`rgba(15,12,10,0.12)`,n.lineWidth=1,n.beginPath();let t=v(e)*256,r=40+v(e)*170;n.moveTo(t,r);for(let i=0;i<4;i++)t+=g(e,8,30),r+=g(e,-12,12),n.lineTo(t,r);n.stroke()}return Ut(t,!0)}function Ns(){let e=m(9),[t,n]=un(256,256);n.fillStyle=`#e8e8e8`,n.fillRect(0,0,256,256);for(let e=0;e<12;e++)n.fillStyle=`#b4b4b4`,n.fillRect(e*21.3+14,0,7,256),n.fillStyle=`#f8f8f8`,n.fillRect(e*21.3+3,0,8,256);for(let t=0;t<5e3;t++){let t=v(e)<.5?255:120;n.fillStyle=`rgba(${t},${t},${t},0.22)`,n.fillRect(v(e)*256,v(e)*256,2,3)}return Ut(t,!0)}var Ps=e=>e?720:1060,Fs=e=>e?380:520,Is=e=>e?780:1320;function Ls(e,t,n){let r=Math.max(e.min.x-t,0,t-e.max.x),i=Math.max(e.min.z-n,0,n-e.max.z);return Math.hypot(r,i)}var Rs=class{range;items=[];constructor(e){this.range=e}add(e,t,n){this.items.push({o:e,box:t,range:n})}tick(e){let t=e.position.x,n=e.position.z;for(let e of this.items)e.o.visible=Ls(e.box,t,n)<(e.range??this.range)}},zs=typeof location<`u`?new URLSearchParams(location.search).get(`glb`):null,Bs={trala:{enabled:!0,url:`assets-4df53a2c/models/trala/trala.glb`,fix:{rotY:90,offset:[-3.75,0,0]},roles:{hide:[`far_paint`,`far_trim`,`far_glass`,`far_wheels`],steerWheels:[`tr_steer_L`,`tr_steer_R`],wheels:[`tr_drive_1L`,`tr_drive_1R`,`tr_drive_2L`,`tr_drive_2R`],cargo:[`FlatBedTrailer_TrailerFlatBed_0`,`cargo_container`,`fb_lamp_brake_L`,`fb_lamp_brake_R`,`fb_lamp_ind_L`,`fb_lamp_ind_R`,`fb_lamp_rev_L`,`fb_lamp_rev_R`],trailerWheels:[`fb_wheel_RL`,`fb_wheel_RR`,`fb_wheel_FL`,`fb_wheel_FR`]},finish:{tractor_trim:`steel`},paint:[{mats:[`tractor_paint`],mode:`multiply`,use:`cab`},{mats:[`Material.015`],mode:`hue`,band:[350,40],use:`trailer`}],headlamps:{boxes:[{mats:[`tractor_headlamp`],min:[3.5,.5,-1.2],max:[4,1,1.2],flat:!0,k:1.6}]},markers:{glass:`fb_lamp_ind_L`,at:[[-1.2,1.12],[-4,1.12],[-6.8,1.12],[-9.6,1.12],[-12.3,1.12]],size:.7},lampNodes:{brake:[`fb_lamp_brake_L`,`fb_lamp_brake_R`],reverse:[`fb_lamp_rev_L`,`fb_lamp_rev_R`],left:[`tr_ind_L`,`fb_lamp_ind_L`],right:[`tr_ind_R`,`fb_lamp_ind_R`]},wear:{tassels:{edge:[[3.675,2.73,0],[3.675,2.73,.5],[3.645,2.73,.92]],long:.2},chrome:[{mats:[`tractor_trim`],min:[3.3,.4,0],max:[4,1.5,1.3]},{mats:[`tractor_trim`],min:[3,1.85,1.08],max:[4,2.8,1.5]},{mats:[`tractor_trim`],min:[3.55,2.7,0],max:[4,2.85,1.3]},{mats:[`tractor_trim`],min:[2.4,1.3,1],max:[3.1,1.7,1.3]},{mats:[`tractor_paint`],min:[3.3,.1,0],max:[4,.42,1.3]}],bobble:{at:[3.15,3.232,0],long:.7},flaps:{at:[[-12.6285,.9,.918],[-10.13,.9,.918]],w:.47,h:.72}},decor:{skip:!0},plates:{front:[{p:[3.875,.36,0],w:.5,h:.2}],rear:[{p:[-12.735,.98,0],on:`body`}]},decals:[{kind:`door`,p:[2.8,1.75,-1.092],w:1,h:.31,face:`-z`},{kind:`door`,p:[2.8,1.75,1.092],w:1,h:.31,face:`+z`},{kind:`slogan`,n:1,p:[-12.31,2.94,0],w:1.9,h:.24,face:`-x`,on:`body`,style:`pale`},{kind:`tail`,p:[-12.366,2.36,0],w:2.16,h:.44,face:`-x`,on:`body`}]},sardar:{enabled:!0,url:`assets-4df53a2c/models/sardar/sardar.glb`,roles:{steerWheels:[`w_fl`,`w_fr`],wheels:[`w_rl`,`w_rr`],cargo:[`tr_04`,`tr_03`,`tr_02`,`tr_01`,`tr_tire`,`lamp_brake_L`,`lamp_brake_R`,`lamp_ind_L`,`lamp_ind_R`,`lamp_rev`,`lamp_rims`],trailerWheels:[`tw_fl`,`tw_fr`,`tw_rl`,`tw_rr`]},pivots:{cab:[.5,.9],body:[0,.9]},paint:[{mats:[`ford3600Atlas`],mode:`hue`,band:[195,240],use:`cab`},{mats:[`RoofMat`],mode:`hue`,band:[40,70],use:`trim`},{mats:[`material`,`material_1`,`material_2`,`material_3`],mode:`hue`,band:[335,30],use:`trailer`}],lampNodes:{brake:[`lamp_brake_L`,`lamp_brake_R`],reverse:[`lamp_rev`],left:[`lamp_find_L`,`lamp_ind_L`],right:[`lamp_find_R`,`lamp_ind_R`]},headlamps:{boxes:[{min:[2,1.1,.25],max:[2.3,1.35,.5],mats:[`Glass`],flat:!0},{min:[2,1.1,-.5],max:[2.3,1.35,-.25],mats:[`Glass`],flat:!0}]},wear:{tassels:{edge:[[.825,1.925,0],[.825,1.925,.6],[.8,1.91,.66]],long:.16},chrome:[{mats:[`MetalGrid`,`BumperMat`,`RoofStand`],min:[-1,0,0],max:[3,2.2,1]},{mats:[`ford3600Atlas`],min:[.5,.75,0],max:[2.5,1.42,.5],by:`bare`},{mats:[`CommonAtlas`],min:[1.5,1.42,0],max:[2.35,2.3,.6]},{mats:[`CommonAtlas`],min:[-.6,1.3,.3],max:[.4,1.7,.8]}],bobble:{at:[.3,2.128,0],long:.5},flaps:{at:[[-5.69,.485,.86]],w:.3,h:.39}},decor:{skip:!0},plates:{front:[{p:[2.71,.68,0],w:.4,h:.2}],rear:[{p:[-5.86,.62,0],w:.44,h:.24,on:`body`}]}},kisan:{enabled:!0,url:`assets-4df53a2c/models/kisan/kisan.glb`,roles:{steerWheels:[`w_fl`,`w_fr`],wheels:[`w_rl`,`w_rr`],cargo:[`tr_04`,`tr_03`,`tr_02`,`tr_01`,`tr_tire`,`lamp_brake_L`,`lamp_brake_R`,`lamp_ind_L`,`lamp_ind_R`,`lamp_rev`,`lamp_rims`],trailerWheels:[`tw_fl`,`tw_fr`,`tw_rl`,`tw_rr`]},pivots:{cab:[.5,.9],body:[0,.9]},paint:[{mats:[`Material.005`],mode:`hue`,band:[345,25],use:`cab`},{mats:[`material`,`material_1`,`material_2`,`material_3`],mode:`hue`,band:[335,30],use:`trailer`}],lampNodes:{brake:[`lamp_brake_L`,`lamp_brake_R`],reverse:[`lamp_rev`],left:[`lamp_find_L`,`lamp_ind_L`],right:[`lamp_find_R`,`lamp_ind_R`]},headlamps:{boxes:[{min:[2.2,1.12,.425],max:[2.24,1.25,.54],mats:[`Material.005`],flat:!0},{min:[2.2,1.12,-.54],max:[2.24,1.25,-.425],mats:[`Material.005`],flat:!0}]},wear:{tassels:{edge:[[2.375,1.43,0],[2.37,1.42,.24],[2.35,1.39,.33],[2.325,1.36,.37]],long:.12},chrome:[{mats:[`Material.005`],min:[2.2,.72,0],max:[2.5,1.4,.42],by:`slots`},{mats:[`Material.005`],min:[1.3,1.05,.41],max:[1.65,2.3,.6]},{mats:[`Material.005`],min:[-.4,1.42,.42],max:[.4,1.7,.95]},{mats:[`Material.005`],min:[1.9,.3,.1],max:[2.5,.72,.5]}],bobble:{at:[1.95,1.484,0],long:.42},flaps:{at:[[-5.69,.485,.86]],w:.3,h:.39}},decor:{skip:!0},plates:{front:[{p:[2.41,1.02,0],w:.4,h:.2}],rear:[{p:[-5.86,.62,0],w:.44,h:.24,on:`body`}]}},shera:{enabled:!0,url:`assets-4df53a2c/models/shera/shera.glb`,roles:{steerWheels:[`w_fl`,`w_fr`],wheels:[`w_rl`,`w_rr`],cargo:[`tr_04`,`tr_03`,`tr_02`,`tr_01`,`tr_tire`,`lamp_brake_L`,`lamp_brake_R`,`lamp_ind_L`,`lamp_ind_R`,`lamp_rev`,`lamp_rims`],trailerWheels:[`tw_fl`,`tw_fr`,`tw_rl`,`tw_rr`]},pivots:{cab:[.5,1],body:[0,.9]},paint:[{mats:[`initialShadingGroup`],mode:`hue`,band:[90,170],use:`cab`},{mats:[`material`,`material_1`,`material_2`,`material_3`],mode:`hue`,band:[335,30],use:`trailer`}],lampNodes:{brake:[`lamp_brake_L`,`lamp_brake_R`],reverse:[`lamp_rev`],left:[`lamp_find_L`,`lamp_ind_L`],right:[`lamp_find_R`,`lamp_ind_R`]},headlamps:{boxes:[{min:[2.3,1.18,.03],max:[2.56,1.38,.28],mats:[`initialShadingGroup`],uv:[0,.2,.24,.48],flat:!0},{min:[2.3,1.18,-.28],max:[2.56,1.38,-.03],mats:[`initialShadingGroup`],uv:[0,.2,.24,.48],flat:!0}]},wear:{tassels:{edge:[[1.365,2.09,0],[1.355,2.09,.3],[1.31,2.085,.45]],long:.15},chrome:[{mats:[`initialShadingGroup`],min:[2.25,.75,0],max:[2.7,1.35,.4],by:`bare`},{mats:[`initialShadingGroup`],min:[1,1.15,.52],max:[1.9,2.3,.8]},{mats:[`initialShadingGroup`],min:[.75,.25,.4],max:[1.35,.95,1.2],by:`bare`},{mats:[`initialShadingGroup`],min:[1.35,.3,.45],max:[2.7,1.2,1.2],by:`bare`}],bobble:{at:[.65,2.157,0],long:.5},flaps:{at:[[-5.69,.485,.86]],w:.3,h:.39}},decor:{skip:!0},plates:{front:[{p:[2.475,.62,0],w:.4,h:.2}],rear:[{p:[-5.86,.62,0],w:.44,h:.24,on:`body`}]}},das:{enabled:!0,url:`assets-4df53a2c/models/das/das.glb`,roles:{steerWheels:[`wheel_a0_L`,`wheel_a0_R`],wheels:[`wheel_a1_L`,`wheel_a1_R`,`wheel_a2_L`,`wheel_a2_R`],cargo:[`cargo_bed`,`cargo_frame`,`lens_brake_L`,`lens_brake_R`,`lens_ind_RL`,`lens_ind_RR`,`lens_rev`,`lens_rims`]},markers:{glass:`lens_ind_RL`,at:[[3.7,1.36],[.8,1.36],[-2.2,1.36]],size:.55},lampNodes:{brake:[`lens_brake_L`,`lens_brake_R`],reverse:[`lens_rev`],left:[`lens_ind_FL`,`lens_ind_RL`],right:[`lens_ind_FR`,`lens_ind_RR`]},headlamps:{boxes:[{min:[6.24,.75,.6],max:[6.44,.95,1.15],mats:[`das_headlamp`],k:2.2},{min:[6.24,.75,-1.15],max:[6.44,.95,-.6],mats:[`das_headlamp`],k:2.2}]},paint:[{mats:[`das_paint`],mode:`hue`,band:[28,70],use:`cab`},{mats:[`das_paint`],mode:`hue`,band:[200,250],use:`trim`},{mats:[`das_bed`],mode:`hue`,band:[208,226],use:`trailer`}],finish:{das_paint:`paint`,das_bed:`paint`,das_trim:`body`,das_frame:`steel`,das_interior:`interior`,das_glass:`glass`,das_lamp:`lens`,das_headlamp:`lens`,das_wheel:`wheel`},wear:{tassels:{edge:[[6.055,2.735,0],[6.045,2.735,.5],[6,2.73,.9],[5.965,2.71,1.04]],long:.2,lean:.14},chrome:[{mats:[`das_trim`],min:[5.75,.6,0],max:[6.6,1.5,1.6]},{mats:[`das_trim`],min:[4,1.3,.9],max:[6.4,2.9,1.7]}],bobble:{at:[5.55,2.863,0],long:.6},flaps:{at:[[-1.47,1.1,1]],w:.54,h:.88}},decor:{skip:!0},plates:{front:[{p:[6.43,.79,0],w:.44,h:.2}],rear:[{p:[-2.455,.525,0],w:.44,h:.22,on:`body`}]},decals:[{kind:`door`,p:[5.26,1.47,-1.235],w:1,h:.31,face:`-z`},{kind:`door`,p:[5.26,1.47,1.235],w:1,h:.31,face:`+z`},{kind:`tail`,p:[-2.494,1.39,0],w:2.34,h:.34,face:`-x`,on:`body`}]},baara:{enabled:!0,url:`assets-4df53a2c/models/baara/baara.glb`,roles:{steerWheels:[`wheel_a0_L`,`wheel_a0_R`,`wheel_a1_L`,`wheel_a1_R`],wheels:[`wheel_a2_L`,`wheel_a2_R`,`wheel_a3_L`,`wheel_a3_R`],cargo:[`cargo_aiStandardSurface10SG`,`cargo_aiStandardSurface13SG`,`cargo_aiStandardSurface14SG`,`cargo_aiStandardSurface15SG`,`cargo_art`]},markers:{glass:`lamp_ind_L`,at:[[3.7,1.3],[.8,1.3],[-2.2,1.3]],size:.55},lampNodes:{brake:[`lamp_brake_L`,`lamp_brake_R`],reverse:[`lamp_rev`],left:[`cab_ind_L`,`lamp_ind_L`],right:[`cab_ind_R`,`lamp_ind_R`]},headlamps:{boxes:[{min:[5.4,1.1,.85],max:[5.7,1.35,1.15],mats:[`aiStandardSurface9SG`],k:9},{min:[5.4,1.1,-1.15],max:[5.7,1.35,-.85],mats:[`aiStandardSurface9SG`],k:9}]},finish:{aiStandardSurface8SG:`paint`,aiStandardSurface9SG:`paint`,aiStandardSurface5SG:`steel`,aiStandardSurface10SG:`steel`,cabin:`interior`},paint:[{mats:[`aiStandardSurface9SG`,`aiStandardSurface7SG`],mode:`hue`,band:[0,50],use:`cab`},{mats:[`aiStandardSurface10SG`,`aiStandardSurface13SG`,`aiStandardSurface14SG`,`aiStandardSurface15SG`],mode:`hue`,band:[0,50],use:`trailer`}],wear:{tassels:{edge:[[5.275,2.905,0],[5.275,2.905,1.2]],long:.15,lean:.2},chrome:[{mats:[`aiStandardSurface10SG`],min:[5.1,.6,0],max:[6,1.1,1.5]},{mats:[`guard`],min:[5.1,.3,0],max:[6,2.2,1.6]},{mats:[`guard`],min:[4.6,1.9,1.25],max:[6,2.7,1.6]},{mats:[`guard`],min:[4,3.3,0],max:[5.3,3.7,1.3],by:`bare`},{mats:[`aiStandardSurface9SG`],min:[5.2,1,0],max:[6,1.95,1.4],by:`bare`}],bobble:{at:[4.75,3.277,0],long:.85},flaps:{at:[[-2.615,.6,.95]],w:.36,h:.5}},decor:{skip:!0},plates:{front:[{p:[5.71,.833,.09],w:.5,h:.2}],rear:[{p:[-2.612,.68,0],w:.44,h:.24,on:`body`}]},decals:[{kind:`door`,p:[4.7,1.95,-1.296],w:.95,h:.3,face:`-z`},{kind:`door`,p:[4.7,1.95,1.296],w:.95,h:.3,face:`+z`},{kind:`tail`,p:[-2.61,1.4,0],w:2.2,h:.36,face:`-x`,on:`body`}]},tempo:{enabled:!0,url:`assets-4df53a2c/models/tempo/tempo.glb`,roles:{steerWheels:[`wheel_a0_L`,`wheel_a0_R`],wheels:[`wheel_a1_L`,`wheel_a1_R`],cargo:[`cargo_fusocaarrt2`,`cargo_fusocarry1`,`cargo_board`,`cargo_fusoextra`,`cargo_fosuwiper`,`lamp_brake_L`,`lamp_brake_R`,`lamp_rind_L`,`lamp_rind_R`,`lamp_rev`]},lampNodes:{brake:[`lamp_brake_L`,`lamp_brake_R`],reverse:[`lamp_rev`],left:[`lamp_ind_L`,`lamp_rind_L`],right:[`lamp_ind_R`,`lamp_rind_R`]},headlamps:{boxes:[{min:[3.95,.68,.42],max:[4.2,.92,.9],mats:[`fosuwiper`],k:5},{min:[3.95,.68,-.9],max:[4.2,.92,-.42],mats:[`fosuwiper`],k:5}]},paint:[{mats:[`FUSO_CROVER`,`fusofrontextra`,`fuso_grill`,`fusoextra`],mode:`hue`,band:[167,190],use:`cab`},{mats:[`fusocaarrt2`,`fusocarry1`,`tempo_board`],mode:`hue`,band:[167,190],use:`trailer`}],wear:{tassels:{edge:[[3.565,2.195,0],[3.555,2.195,.4],[3.52,2.185,.7],[3.47,2.17,.81]],long:.17,lean:.62},chrome:[{mats:[`fuso_grill`],min:[3.6,.45,0],max:[4.4,1.05,1.2],by:`slots`},{mats:[`fusofrontextra`],min:[3.5,.4,0],max:[4.4,.66,1.2]},{mats:[`fusofrontextra`],min:[3.4,1.25,.96],max:[4.4,2,1.3]},{mats:[`fusocarry1`],min:[-1.6,.7,.9],max:[2.6,2,1.2]}],bobble:{at:[3.05,2.309,0],long:.5},flaps:{at:[[-.6,.72,.74]],w:.46,h:.59}},decor:{skip:!0},plates:{front:[{p:[4.168,.62,0],w:.4,h:.22}],rear:[{p:[-1.292,.76,0],w:.34,h:.2,on:`body`}]},decals:[{kind:`door`,p:[3,1.15,-.994],w:.7,h:.22,face:`-z`},{kind:`door`,p:[3,1.15,.992],w:.7,h:.22,face:`+z`},{kind:`tail`,p:[-1.42,1.28,0],w:1.74,h:.3,face:`-x`,on:`body`}]},minibus:{enabled:!0,url:`assets-4df53a2c/models/bus/minibus.glb`,roles:{steerWheels:[`wheel_a0_L`,`wheel_a0_R`],wheels:[`wheel_a1_L`,`wheel_a1_R`],moving:[`door_front`,`door_rear`,`seats`]},lampNodes:{brake:[`lamp_brake_L`,`lamp_brake_R`],reverse:[`lamp_rev`],left:[`lamp_ind_L`,`lamp_rind_L`],right:[`lamp_ind_R`,`lamp_rind_R`],marker:[`lamp_mark`]},headlamps:{boxes:[{min:[4.4,.62,-.8],max:[4.9,1.1,.8],mats:[`bus_lens`],k:2.4}]},saloon:{mats:[`bus_floor`,`bus_wood`,`bus_leather`,`cab_plain`],below:2.6},wear:{tassels:{edge:[[4.25,2.5,0],[4.25,2.5,.8]],long:.2,lean:.33},chrome:[{mats:[`bus_trim`],min:[4.45,.7,0],max:[5,1.08,1.1]},{mats:[`bus_trim`],min:[3.9,1.3,.92],max:[4.6,2.6,1.3]},{mats:[`bus_trim`],min:[-2,.95,.95],max:[4.5,2.75,1.1]},{mats:[`bus_paint`],min:[4.45,.4,0],max:[5,.75,1.1]}],bobble:{at:[3.7,2.663,0],long:.55},flaps:{at:[[-1.9,.48,.72]],w:.3,h:.38}},decor:{skip:!0},plates:{front:[{p:[4.745,.52,0],w:.4,h:.13}],rear:[{p:[-1.98,.6,0],w:.4,h:.13}]}},tourvan:{enabled:!0,url:`assets-4df53a2c/models/bus/van.glb`,roles:{steerWheels:[`wheel_a0_L`,`wheel_a0_R`],wheels:[`wheel_a1_L`,`wheel_a1_R`],moving:[`door_front`,`seats`]},lampNodes:{brake:[`lamp_brake_L`,`lamp_brake_R`],reverse:[`lamp_rev`],left:[`lamp_ind_L`,`lamp_rind_L`],right:[`lamp_ind_R`,`lamp_rind_R`],marker:[`lamp_mark`]},headlamps:{boxes:[{min:[4.5,.6,-.95],max:[5,1.15,.95],mats:[`bus_lens`],k:2.4}]},saloon:{mats:[`bus_floor`,`bus_cloth`,`bus_leather`,`cab_plain`],below:2.6},wear:{tassels:{edge:[[3.665,2.13,0],[3.665,2.13,.4],[3.61,2.13,.7],[3.57,2.13,.84]],long:.18,lean:.72},chrome:[{mats:[`bus_trim`],min:[3.4,.35,0],max:[5.1,1.06,1.1]},{mats:[`bus_trim`],min:[3.3,1.3,.95],max:[4.6,1.8,1.4]},{mats:[`bus_trim`],min:[-2.1,.35,0],max:[-1.45,.68,1.1]}],bobble:{at:[2.7,2.732,0],long:.55},flaps:{at:[[-1.9,.43,.76]],w:.28,h:.33}},decor:{skip:!0},plates:{front:[{p:[4.89,.645,0],w:.4,h:.13}],rear:[{p:[-1.945,.529,0],w:.4,h:.13}]}}};function Vs(e){let t=Bs[e];return t&&(t.enabled||zs===e||zs===`all`)?t:null}function Hs(e,t,n){let r=e.geometry;if(Array.isArray(e.material)||!r.index||!e.parent)return null;let i=r.getAttribute(`position`),a=r.getAttribute(`uv`),o=r.index;e.updateWorldMatrix(!0,!1),t.updateWorldMatrix(!0,!1);let s=new B().copy(t.matrixWorld).invert().multiply(e.matrixWorld),c=[],l=[],u=new G,d=new G,f=new $e;for(let e=0;e<o.count;e+=3){d.set(0,0,0),f.set(0,0);for(let t=0;t<3;t++){let n=o.getX(e+t);u.fromBufferAttribute(i,n).applyMatrix4(s),d.add(u),a&&(f.x+=a.getX(n),f.y+=a.getY(n))}d.multiplyScalar(1/3),f.multiplyScalar(1/3),(n(d,f)?c:l).push(o.getX(e),o.getX(e+1),o.getX(e+2))}if(!c.length)return null;let p=e=>{let t=new St;for(let[e,n]of Object.entries(r.attributes))t.setAttribute(e,n);return t.setIndex(e),t.computeBoundingSphere(),t.computeBoundingBox(),t},m=e.material,h=m.clone();h.name=m.name+`_lamp`,h.userData={...m.userData},h.onBeforeCompile=m.onBeforeCompile,h.customProgramCacheKey=m.customProgramCacheKey;let g=new j(p(c),h);return g.name=e.name+`_lamp`,g.castShadow=!1,g.receiveShadow=!1,g.userData.shadowSet=!0,g.userData.noShadow=!0,g.frustumCulled=e.frustumCulled,g.position.copy(e.position),g.quaternion.copy(e.quaternion),g.scale.copy(e.scale),e.geometry=p(l),e.parent.add(g),g}function Us(){let e=new q,t=new q,n=new q,r=new q;return e.add(n),t.add(r),{wheelR:Ks,cab:e,trailer:t,cabBody:n,trailerBody:r,frontWheels:[],wheels:[],bobble:null,brake:new j,tassels:new q,dispose(){},setBrake(){},setLights(){},spin(){},update(){}}}var Ws=[`px`,`nx`,`py`,`ny`,`pz`,`nz`],Gs=class{atlas;pos=[];nor=[];uv=[];col=[];constructor(e){this.atlas=e}whiteUV(){let e=this.atlas;if(!e)return[0,0];let t=e.r.white;return[(t[0]+t[2]/2)/e.w,1-(t[1]+t[3]/2)/e.h]}rectUV(e,t,n){let r=this.atlas;return[(e[0]+t*e[2])/r.w,1-(e[1]+(1-n)*e[3])/r.h]}add(e,t,n,r,i,a){let o=e.index?e.toNonIndexed():e;o.getAttribute(`normal`)||o.computeVertexNormals();let s=o.getAttribute(`position`),c=o.getAttribute(`normal`),l=o.getAttribute(`uv`),u=n?new J().getNormalMatrix(n):null,d=new G,f=new G,p=new W,m=this.whiteUV();for(let e=0;e<s.count;e++){d.fromBufferAttribute(s,e),f.fromBufferAttribute(c,e),n&&(d.applyMatrix4(n),f.applyMatrix3(u).normalize()),this.pos.push(d.x,d.y,d.z),this.nor.push(f.x,f.y,f.z);let o=a?a(e):r;if(o&&l&&this.atlas){let t=this.rectUV(o,l.getX(e),l.getY(e));this.uv.push(t[0],t[1]),p.set(0xffffff)}else this.uv.push(m[0],m[1]),p.set(i?.(e)??t);this.col.push(p.r,p.g,p.b)}o!==e&&o.dispose()}box(e,t,n,r,i,a,o,s={}){let c=new Ge(e,t,n).toNonIndexed(),l=[];Ws.forEach((e,t)=>{if(!s.skip?.includes(e))for(let e=0;e<6;e++)l.push(t*6+e)});let u=new B().compose(new G(r,i,a),new fe().setFromEuler(new pe(...s.rot??[0,0,0])),new G(1,1,1)),d=new St;for(let e of[`position`,`normal`,`uv`]){let t=c.getAttribute(e),n=t.itemSize,r=new Float32Array(l.length*n);l.forEach((e,i)=>{for(let a=0;a<n;a++)r[i*n+a]=t.array[e*n+a]}),d.setAttribute(e,new K(r,n))}let f=e=>Ws[Math.floor(l[e]/6)];return this.add(d,o,u,void 0,e=>s.face?.[f(e)],e=>s.tex?.[f(e)]),c.dispose(),d.dispose(),this}cyl(e,t,n,r,i,a,o,s=`y`,c=e){let l=new V(c,e,t,n),u=new B().makeTranslation(r,i,a);return s===`x`&&u.multiply(new B().makeRotationZ(Math.PI/2)),s===`z`&&u.multiply(new B().makeRotationX(Math.PI/2)),this.add(l,o,u),l.dispose(),this}sphere(e,t,n,r,i,a=1,o=1,s=1){let c=new De(e,8,6),l=new B().compose(new G(t,n,r),new fe,new G(a,o,s));return this.add(c,i,l),c.dispose(),this}quad(e,t,n,r,i){let a=new St;return a.setAttribute(`position`,new H([...e,...t,...n,...e,...n,...r],3)),a.setAttribute(`uv`,new H([0,0,1,0,1,1,0,0,1,1,0,1],2)),a.computeVertexNormals(),this.add(a,0xffffff,void 0,i),a.dispose(),this}fender(e,t,n,r,i,a,o=.07){for(let s=0;s<12;s++){let c=s/12*Math.PI,l=(s+1)/12*Math.PI,u=(c+l)/2,d=new Ge(n*(l-c)+.02,o,i-r),f=new B().compose(new G(e+Math.cos(u)*n,t+Math.sin(u)*n,(r+i)/2),new fe().setFromEuler(new pe(0,0,u-Math.PI/2)),new G(1,1,1));this.add(d,a,f),d.dispose()}return this}geometry(){let e=new St;return e.setAttribute(`position`,new H(this.pos,3)),e.setAttribute(`normal`,new H(this.nor,3)),e.setAttribute(`uv`,new H(this.uv,2)),e.setAttribute(`color`,new H(this.col,3)),e}mesh(e){return new j(this.geometry(),e)}},Ks=.55;function qs(e,t,n,r,i=Ks){let a=new Gs(null),o=Math.min(...e),s=Math.max(...e);r&&a.cyl(.1,s-o+.1,8,0,0,(s+o)/2,3816256,`z`);let c=t?0xf2f4f6:0x9ca1a9;for(let n of e){let e=Math.sign(n)||1;a.cyl(Ks,.3,18,0,0,n,1579036,`z`),a.cyl(.43,.31,18,0,0,n,2500140,`z`),a.cyl(.34,.32,14,0,0,n,c,`z`),a.cyl(.27,.03,14,0,0,n+e*.165,0xd91f1f,`z`),a.cyl(.1,.05,10,0,0,n+e*.17,t?0xffffff:0xb8bcc4,`z`);for(let r=0;r<8;r++){let i=r*Math.PI/4;a.box(.06,.06,.05,Math.cos(i)*.19,Math.sin(i)*.19,n+e*.18,t?0xffffff:0xcfd2d8)}for(let t=0;t<3;t++){let r=t*Math.PI*2/3+.4;a.box(.2,.05,.02,Math.cos(r)*.16,Math.sin(r)*.16,n+e*.182,0xffd23f,{rot:[0,0,r]})}}let l=a.mesh(n);return i!==.55&&l.scale.set(i/Ks,i/Ks,1),l}var Js=null,Ys=null;function Xs(){return typeof Image>`u`?Promise.resolve():Ys??=(async()=>{let e=new Image;e.src=`/desi-trucker/assets-4df53a2c/truck-art/borders.webp`;try{await e.decode(),Js=e}catch{Ys=null}})()}function Zs(e,t,n,r){let i=f(r),a=y(i),o=p(i),s=C(t/n);e.fillStyle=a.ground,e.fillRect(0,0,t,n);let c=s.strip*n;if(o.row>=0&&Js&&t/n<=9){let r=Js.naturalHeight/5,i=Js.naturalWidth,s=Math.min(i,t/c*r);for(let i of[0,n-c])e.drawImage(Js,0,o.row*r+.5,s,r-1,0,i,t,c);e.fillStyle=a.line;let l=Math.max(2,n*.014);e.fillRect(0,c,t,l),e.fillRect(0,n-c-l,t,l)}else{let r=Math.max(3,n*.035);e.strokeStyle=a.line,e.lineWidth=r,e.strokeRect(r*1.2,r*1.2,t-r*2.4,n-r*2.4)}let l=h(_(i).text,s.w*n,s.h*n),u=l.size;e.textAlign=`center`,e.textBaseline=`alphabetic`;let d=()=>{e.font=`400 ${u}px "Rozha One", serif`};d();let m=Math.max(...l.lines.map(t=>e.measureText(t).width));m>s.w*n&&(u*=s.w*n/m,d());let g=x*u,v=g*1.45,b=n/2-(g+v*(l.lines.length-1))/2;l.lines.forEach((n,r)=>{let i=b+g+r*v;e.fillStyle=`rgba(0,0,0,0.35)`,a.ground!==`#f1e6c4`&&a.ground!==`#f2bd16`&&e.fillText(n,t/2+u*.035,i+u*.035),e.fillStyle=a.ink,e.fillText(n,t/2,i)})}function Qs(e,t,n){let r=document.createElement(`canvas`);r.width=1024,r.height=Math.max(64,Math.round(1024*n/t)),Zs(r.getContext(`2d`),r.width,r.height,e);let i=new Je(r);return i.colorSpace=Fe,i.anisotropy=8,i.generateMipmaps=!0,i.minFilter=ht,i}var $s=[`10`,`10`,`10`,`08`,`02`,`11`,`65`,`03`,`13`],ec=`ABCDEFGHJKLMNPRSTUVWXYZ`;function tc(e){if(typeof e==`number`)return e*0x9e3779b1>>>0;let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function nc(e){let t=m(e^0x9e3779b9);v(t),v(t);let n=b(t,$s),r=v(t)<.35?1:2,i=``;for(let e=0;e<r;e++)i+=ec[S(t,0,22)];let a=String(S(t,1,9999)).padStart(4,`0`);return{rto:n,series:i,num:a,line1:`PB ${n}`,line2:`${i} ${a}`,text:`PB ${n} ${i} ${a}`}}var rc=[`Saran Roadlines`,`Jaggi & Sons Transport`,`Gill Carriers`,`Sidhu Brothers Cargo`,`Bajwa Freight Lines`,`Dhillon Transport Co.`,`Mann Logistics`,`Randhawa Roadways`,`Brar & Sons Movers`,`Grewal Goods Carriers`,`Sandhu Cargo Service`,`Cheema Transport`],ic=[`Ludhiana (Pb.)`,`Khanna (Pb.)`,`Jalandhar (Pb.)`,`Amritsar (Pb.)`,`Patiala (Pb.)`,`Phagwara (Pb.)`,`Mohali (Pb.)`,`Bathinda (Pb.)`],ac=[`HORN OK PLEASE`,`USE DIPPER AT NIGHT`,`BURI NAZAR WALE TERA MUH KALA`,`MAA DI DUA`,`SAFAR SHUBH HO`,`RAB RAKHA`,`DEKHO MAGAR PYAR SE`];function oc(e){let t=m(e^0x51ed270b);v(t);let n=ac.slice(3),r=b(t,n);return{name:b(t,rc),town:b(t,ic),slogans:[`HORN OK PLEASE`,`USE DIPPER AT NIGHT`,`BURI NAZAR WALE TERA MUH KALA`,r],ink:b(t,[`#1b2a6b`,`#7a1020`,`#14502c`,`#222222`])}}var sc=null;function cc(){return typeof document>`u`||typeof FontFace>`u`?Promise.resolve():sc??=(async()=>{await Promise.all([[`Barlow Condensed`,`barlow-condensed-latin-600-normal.woff2`,`600`],[`Rozha One`,`rozha-one-latin-400-normal.woff2`,`400`],[`Yatra One`,`yatra-one-latin-400-normal.woff2`,`400`]].map(async([e,t,n])=>{try{let r=new FontFace(e,`url(/desi-trucker/assets-4df53a2c/fonts/${t})`,{weight:n});await r.load(),document.fonts.add(r)}catch{}}))})()}var lc=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]},uc=e=>{let t=new Je(e);return t.colorSpace=Fe,t.anisotropy=4,t.generateMipmaps=!0,t.minFilter=ht,t};function dc(e,t,n,r,i,a){for(let o=a;o>8;o-=2)if(e.font=`${r} ${o}px "${n}", sans-serif`,e.measureText(t).width<=i)return o;return 8}function fc(e,t=0){let[n,r]=lc(512,300);return r.fillStyle=t?`#f4cf22`:`#f9d52a`,r.fillRect(0,0,512,300),r.strokeStyle=`#161410`,r.lineWidth=9,r.strokeRect(14,14,484,272),r.fillStyle=`#1b3a8a`,r.fillRect(26,26,54,70),r.fillStyle=`#fff`,r.font=`600 26px "Barlow Condensed", sans-serif`,r.textAlign=`center`,r.fillText(`IND`,53,82),r.beginPath(),r.arc(53,50,11,0,Math.PI*2),r.strokeStyle=`#fff`,r.lineWidth=2,r.stroke(),r.fillStyle=`#12110d`,r.textAlign=`center`,r.textBaseline=`alphabetic`,r.font=`600 ${dc(r,e.line1,`Barlow Condensed`,`600`,300,130)}px "Barlow Condensed", sans-serif`,r.fillText(e.line1,284,128),r.font=`600 ${dc(r,e.line2,`Barlow Condensed`,`600`,420,140)}px "Barlow Condensed", sans-serif`,r.fillText(e.line2,256,262),uc(n)}function pc(e){let[t,n]=lc(512,160);return n.textAlign=`center`,n.textBaseline=`alphabetic`,n.font=`400 ${dc(n,e.name.toUpperCase(),`Yatra One`,`400`,488,74)}px "Yatra One", serif`,n.lineJoin=`round`,n.lineWidth=7,n.strokeStyle=`rgba(255,255,255,0.75)`,n.strokeText(e.name.toUpperCase(),256,78),n.fillStyle=e.ink,n.fillText(e.name.toUpperCase(),256,78),n.font=`400 ${dc(n,e.town,`Rozha One`,`400`,392,40)}px "Rozha One", serif`,n.strokeText(e.town,256,128),n.fillText(e.town,256,128),n.strokeStyle=e.ink,n.lineWidth=3,n.beginPath(),n.moveTo(40,94),n.lineTo(472,94),n.stroke(),uc(t)}function mc(e,t=`red`){let n=1024,[r,i]=lc(n,128),a=(e,t,n,r,a)=>{i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+r,a),i.arcTo(e+n,t+r,e,t+r,a),i.arcTo(e,t+r,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()};return a(6,10,1012,108,22),i.fillStyle=t===`red`?`#b3141f`:`#f1e6c4`,i.fill(),i.strokeStyle=t===`red`?`#f5c518`:`#7a1020`,i.lineWidth=6,a(16,20,992,88,14),i.stroke(),i.textAlign=`center`,i.textBaseline=`middle`,i.font=`400 ${dc(i,e,`Rozha One`,`400`,934,70)}px "Rozha One", serif`,i.fillStyle=t===`red`?`#fff6dc`:`#1b1b1b`,i.fillText(e,n/2,68),uc(r)}function hc(){return Promise.resolve(null)}function gc(e,t,n,r){if(!e){let e=new at({map:t,roughness:.5,metalness:0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});e.userData.noUpgrade=!0;let i=new j(new Ne(n,r),e),a=new q;return a.add(i),{obj:a,mats:[e]}}let i=e.clone(!0),a=[];i.traverse(e=>{let n=e;if(!n.isMesh)return;let r=n.material.clone();a.push(r),r.map&&(r.map=t,r.color.set(0xffffff),r.emissiveMap=null),r.userData.noUpgrade=!0,n.material=r,n.castShadow=!1});let o=new q;o.add(i);let s=new vt().setFromObject(i),c=s.getSize(new G),l=s.getCenter(new G);i.position.sub(l),o.scale.set(n/Math.max(c.x,1e-6),r/Math.max(c.y,1e-6),Math.min(n,r)*.06/Math.max(c.z,1e-6));let u=new q;return u.add(o),{obj:u,mats:a}}var _c=6,vc=new Se(new Uint8Array([128,0,0,255]),1,1);vc.needsUpdate=!0;var yc={uWear:{value:new Ve(.08,0,0,0)},uHits:{value:Array.from({length:_c},()=>new Ve(0,-99,0,1))},uWearMap:{value:vc},uWet:{value:new $e(0,0)}};function bc(e,t){yc.uWear.value.x=e,yc.uWear.value.y=t}function xc(e,t){yc.uWet.value.set(e,t)}var Sc=`
#define TRUCK_WEAR
uniform vec4 uWear; uniform vec2 uWet; uniform vec4 uHits[${_c}]; uniform sampler2D uWearMap; varying vec3 vWp; varying vec3 vWn;
vec3 wearT = vec3(0.5, 0.0, 0.0); float wearDirt = 0.0; float wearWet = 0.0; float wearBare = 0.0;
`,Cc=(e,t,n)=>{let r=e===`wheel`;return`
{
  vec3 a = abs(vWn); vec2 q = a.y > max(a.x, a.z) ? vWp.xz : a.x > a.z ? vWp.zy : vWp.xy;
  wearT = texture2D(uWearMap, q * 0.59).rgb; float big = texture2D(uWearMap, q * 0.16 + 0.37).r;
  ${r?`float at = 0.42; float lowM = 0.8;`:`float y = vWp.y + (big - 0.45) * 1.1;
  float at = clamp((1.0 - smoothstep(0.3, 2.1, y)) + 0.5 * smoothstep(0.5, 1.0, -vWn.x) + 0.45 * smoothstep(0.6, 1.0, vWn.y) + 0.12, 0.0, 1.15); float lowM = 1.0 - smoothstep(0.35, 1.5, y);${e===`clean`?` at *= 0.45; lowM *= 0.75; // the driver wipes his glasses, lamps and plates`:``}`}
  float dust = clamp(uWear.x * at * (0.45 + 1.15 * wearT.r)${t===1?``:` * ${t.toFixed(2)}`}, 0.0, 0.66); // the painter's work shows through the worst of it
  float mk = uWear.y * lowM; float mud = mk > 0.0 ? smoothstep(0.98 - mk * 0.85, 1.12 - mk * 0.7, wearT.g * 0.75 + big * 0.7) * 0.92 : 0.0;
${n?`  { vec3 lo = step(vec3(${[n[0],n[2],-n[4]].map(e=>e.toFixed(2)).join(`, `)}), vWp); vec3 hi = step(vWp, vec3(${[n[1],n[3],n[4]].map(e=>e.toFixed(2)).join(`, `)})); float out_ = 1.0 - lo.x * lo.y * lo.z * hi.x * hi.y * hi.z; dust *= out_; mud *= out_; }\n`:``}  ${r?``:`if (uWear.z > 0.0) {
    float s = 0.0; for (int i = 0; i < ${_c}; i++) { vec3 d = (vWp - uHits[i].xyz) * vec3(0.7, 1.5, 0.9); s = max(s, 1.0 - smoothstep(0.3, 1.0, length(d) / uHits[i].w)); }
    float line = s * smoothstep(0.16, 0.5, wearT.b); float chip = smoothstep(0.98, 1.06, s * 0.62 + wearT.r * 0.62); // long scratches, and in the middle the paint is off
    wearBare = clamp(max(line, chip), 0.0, 1.0);
    diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.42, 0.41, 0.39), vec3(0.13, 0.055, 0.028), chip * smoothstep(0.3, 0.7, big)), wearBare * 0.9);
  }`}
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.355, 0.275, 0.18), dust * (1.0 - 0.6 * wearBare));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.105, 0.066, 0.036) * (0.75 + 0.6 * wearT.r), mud);
  #ifndef OPAQUE
    if (diffuseColor.a > 0.02) diffuseColor.a = max(diffuseColor.a, max(dust * 0.55, mud));
  #endif
  wearDirt = max(dust, mud); wearWet = mud;
  ${r?``:`if (uWet.y > 0.0) { float k = uWet.y * (1.0 - smoothstep(uWet.x - 0.05, uWet.x + 0.04, vWp.y + (big - 0.5) * 0.10 + (wearT.r - 0.5) * 0.07)); diffuseColor.rgb *= 1.0 - 0.5 * k; wearWet = max(wearWet, k); }`}
}`},wc=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function Tc(e,t,n){let r=wc(e,`onBeforeCompile`)?e.onBeforeCompile:null,i=wc(e,`customProgramCacheKey`)?e.customProgramCacheKey:null;e.onBeforeCompile=(t,i)=>{r?.call(e,t,i),n(t,i)},e.customProgramCacheKey=()=>(i?i.call(e):``)+t,e.needsUpdate=!0}function Ec(e,t,n=1,r){e.userData.worn=!0,Tc(e,`|wear-`+t+(n===1?``:n.toFixed(2))+(r?.join()??``),e=>{Object.assign(e.uniforms,yc),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWp; varying vec3 vWn;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWp = position; vWn = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+Sc).replace(`#include <color_fragment>`,`#include <color_fragment>
`+Cc(t,n,r))})}function Dc(e,t){Tc(e,`|saloon`+t,e=>{e.uniforms.night=Qt,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float night;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n  totalEmissiveRadiance += diffuseColor.rgb * night * step(vWp.y, ${t.toFixed(2)}) * vec3(0.3, 0.25, 0.17);`)})}var Oc={brake:1,reverse:2,left:3,right:4,marker:5,beam:6},kc={brake:new W(0xff1006),reverse:new W(0xfff4e0),left:new W(0xff8000),right:new W(0xff8000),marker:new W(0xff7a08),beam:new W(0xfff1cf)};function Ac(){let e={value:Array.from({length:7},()=>new W(0,0,0))},t=(t,n)=>{e.value[Oc[t]].copy(kc[t]).multiplyScalar(n)};return{e,set:t,beam:e=>t(`beam`,e)}}function jc(e,t){Tc(e,`|lamps`,e=>{e.uniforms.uLampE=t.e,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aLamp; uniform vec3 uLampE[7]; varying vec4 vLampG;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
{ int li = int(aLamp.x + 0.5); vLampG = li > 0 ? vec4(uLampE[li] * abs(aLamp.y), aLamp.y < 0.0 ? 1.0 : 0.0) : vec4(0.0); }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vLampG;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      #ifdef USE_MAP
        totalEmissiveRadiance += vLampG.rgb * mix(vec3(1.0), sampledDiffuseColor.rgb, vLampG.a);
      #else
        totalEmissiveRadiance += vLampG.rgb;
      #endif`)})}var Mc=`desi-trucker:wear:v1`,Nc={clean:!1,lent:!1},Pc=class{dust=0;mud=0;hits=[];id=``;load=null;cls=``;far=0;since=0;dirty=!1;s=null;constructor(){typeof window<`u`&&(an(`tex/truck_wear_512.webp`,!1,{anisotropy:4,after:jt()}).loaded.then(e=>{yc.uWearMap.value=e},e=>console.warn(`the wear picture did not load; the truck stays evenly dusty`,e)),window.addEventListener(`pagehide`,()=>this.keep()))}wash(){this.dust=this.mud=0,this.hits=[]}keep(){if(!this.dirty||!this.id||Nc.lent)return;this.dirty=!1,this.since=0;let e=e=>Math.round(e*100)/100;try{localStorage.setItem(Mc,JSON.stringify({id:this.id,d:e(this.dust),m:e(this.mud),h:this.hits.map(t=>t.map(e))}))}catch{}}take(e){this.id=e,this.wash();try{let t=JSON.parse(localStorage.getItem(Mc)??`null`);if(!t||t.id!==e)return;let n=e=>typeof e==`number`&&Number.isFinite(e)?e:0;this.dust=Math.min(1,Math.max(0,n(t.d))),this.mud=Math.min(1,Math.max(0,n(t.m))),Array.isArray(t.h)&&(this.hits=t.h.slice(0,_c).filter(e=>Array.isArray(e)&&e.length===4).map(e=>e.map(n)))}catch{}}hit(e,t){let n=this.s;if(!n)return;let i=n.truck,a=r[i.cls],[o,s]=(n=>{let r=e-i.x,a=t-i.y;return[r*Math.cos(n)+a*Math.sin(n),r*Math.sin(n)-a*Math.cos(n)]})(i.th),c=-a.hitchBack-(a.rigid?a.trailerLen:0),l=a.cabCenter+a.cabLen/2,u=a.rigid?Math.max(a.cabWid,a.trailerWid):a.cabWid,d=l;if(!a.rigid&&o<-a.hitchBack-.5){let n=i.x-a.hitchBack*Math.cos(i.th),r=i.y-a.hitchBack*Math.sin(i.th),l=e-n,f=t-r;o=l*Math.cos(i.phi)+f*Math.sin(i.phi)-a.hitchBack,s=l*Math.sin(i.phi)-f*Math.cos(i.phi),d=-a.hitchBack+a.kingpinFromFront,c=d-a.trailerLen,u=a.trailerWid}let f=u/2,p=Math.min(d,Math.max(c,o)),m=Math.min(f,Math.max(-f,s));p===o&&m===s&&(Math.min(d-o,o-c)<f-Math.abs(s)?p=d-o<o-c?d:c:m=s<0?-f:f),this.hits.push([p,.75+Math.random()*.5,m,.8+Math.random()*.6]),this.hits.length>_c&&this.hits.shift(),this.dirty=!0}update(e,t){this.s=e;let n=e.truck,r=Math.abs(n.v)*t,i=yc.uWear.value;if(e.phase===`board`||!e.load)e.phase===`board`&&(this.id=``,this.load=null,this.wash());else{if(e.load!==this.load||n.cls!==this.cls){this.load=e.load,this.cls=n.cls;let t=`${n.cls}:${e.load.id}:${e.load.dest}`;t!==this.id&&this.take(t)}let i=e.m.dist??0;if(i<5&&(this.far>5||this.dust>.02)&&(this.wash(),this.dirty=!0),this.far=i,r>0&&e.phase!==`payout`){let t=e.offroad||n.rough;this.dust+=(1-this.dust)*(r/(t?450:2600)),this.mud+=t?(1-this.mud)*(r/140):-this.mud*(r/2500),this.dirty=!0}this.hits.length&&e.m.truckDmg<=0&&(this.hits=[],this.dirty=!0),this.since+=t,this.since>10&&this.keep()}i.set(Nc.clean?.04:.1+.9*this.dust,Nc.clean?0:this.mud,this.hits.length&&!Nc.clean?1:0,(i.w+n.v*t)%1e3);for(let e=0;e<_c;e++){let t=this.hits[e];t?yc.uHits.value[e].set(t[0],t[1],t[2],t[3]):yc.uHits.value[e].set(0,-99,0,1)}}},Fc=`assets-4df53a2c/models/decals/`,Ic=new Map;function Lc(e){let t=Ic.get(e);return t||(t=nn(`${Fc}${e}.glb`).then(t=>{let n;if(t.scene.updateMatrixWorld(!0),t.scene.traverse(e=>{e.isMesh&&(n??=e)}),!n)throw Error(`no mesh in ${e}.glb`);let r=n.material.map;return r&&(r.userData.shared=!0,r.anisotropy=8),n}),Ic.set(e,t),t.catch(()=>Ic.delete(e))),t}async function Rc(e){let t=async(t,n)=>{if(e.includes(t))try{return await Lc(n)}catch(e){console.warn(`decal: `+n,e);return}},[n,r,i]=await Promise.all([t(`tassels`,`tassel`),t(`bobble`,`bobble`),t(`mudflap`,`flap`)]);return{tassel:n&&zc(n),bobble:r,flap:i}}function zc(e){if(e.userData.seated)return e.userData.seated;let t=e.geometry.clone(),n=new J().getNormalMatrix(e.matrixWorld),r=new G;for(let i of[`position`,`normal`]){let a=t.getAttribute(i),o=new Float32Array(a.count*3);for(let t=0;t<a.count;t++)r.fromBufferAttribute(a,t),(i===`position`?r.applyMatrix4(e.matrixWorld):r.applyMatrix3(n).normalize()).toArray(o,t*3);t.setAttribute(i,new K(o,3))}return e.userData.seated=t,t}function Bc(e){let t=0,n=0;for(let{g:r}of e)t+=r.getAttribute(`position`).count,n+=r.index.count;let r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t*2),s=new Float32Array(t*2),c=t>65535?new Uint32Array(n):new Uint16Array(n),l=0,u=0,d=new G,f=new J;for(let{g:t,m:n,dye:p,hang:m}of e){let e=t.getAttribute(`position`),h=t.getAttribute(`normal`),g=t.getAttribute(`color`),_=t.getAttribute(`uv`),v=t.getAttribute(`_head`);f.getNormalMatrix(n);for(let t=0;t<e.count;t++){let c=l+t;d.fromBufferAttribute(e,t).applyMatrix4(n).toArray(r,c*3),d.fromBufferAttribute(h,t).applyMatrix3(f).normalize().toArray(i,c*3),a[c*3]=(g?g.getX(t):1)*(p?.r??1),a[c*3+1]=(g?g.getY(t):1)*(p?.g??1),a[c*3+2]=(g?g.getZ(t):1)*(p?.b??1),_&&(o[c*2]=_.getX(t),o[c*2+1]=_.getY(t)),s[c*2]=m?m[0]:v?v.getX(t):0,s[c*2+1]=m?m[1]:0}for(let e=0;e<t.index.count;e++)c[u++]=l+t.index.getX(e);l+=e.count}let p=new St;for(let[e,t,n]of[[`position`,r,3],[`normal`,i,3],[`color`,a,3],[`uv`,o,2],[`aHang`,s,2]])p.setAttribute(e,new K(t,n));return p.setIndex(new K(c,1)),p.computeBoundingBox(),p.computeBoundingSphere(),p}var Vc=[`#d81e2c`,`#ffc21a`,`#1d9a4b`,`#e8328c`,`#ff7a14`].map(e=>new W(e)),Hc=class{hang={value:new Ve(0,0,0,.1)};nod={value:new $e};p=new G;was=new G;v=new G;v0=new G;f=new G;n=-1;sx=0;vx=0;hx=0;hv=0;along=0;up=0;step(e,t,n,r){if(this.p.copy(r).applyMatrix4(n.matrixWorld),this.f.setFromMatrixColumn(n.matrixWorld,0).normalize(),t=Math.min(t,.05),t>.001){this.v.copy(this.p).sub(this.was).divideScalar(t),this.was.copy(this.p);let e=this.n>=2&&this.v.lengthSq()<3600;if(e){let e=1-Math.exp(-t/.04),n=e=>Math.max(-9,Math.min(9,e));this.along+=(n((this.v.dot(this.f)-this.v0.dot(this.f))/t)-this.along)*e,this.up+=(n((this.v.y-this.v0.y)/t)-this.up)*e}let n=e?Math.min(1,this.v.length()/20):0;this.v0.copy(this.v),(this.n<2||!e)&&(this.n=e?this.n:Math.min(2,this.n+1));let r=Math.ceil(t/.012),i=t/r;for(let e=0;e<r;e++)this.hv+=(-this.hx*100-this.hv*3-this.up*3.2-this.along*1.6)*i,this.hx+=this.hv*i,this.vx+=((.35*n*n+this.along*.03-this.sx)*57-this.vx*4)*i,this.sx+=this.vx*i;this.hx=Math.max(-.38,Math.min(.38,this.hx)),this.sx=Math.max(-.3,Math.min(.7,this.sx)),this.hang.value.w=.12+.88*n}this.hang.value.x=this.sx,this.hang.value.z=e%628,this.nod.value.set(this.hx+.07*Math.sin(e*4.4),.06*Math.sin(e*2.9))}},Uc=e=>e.toFixed(4);function Wc(e,t,n){Tc(e,`|hang`+(n?`s`:`t`),e=>{e.uniforms.uHang=t.hang,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aHang; uniform vec4 uHang;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      { float k = clamp((aHang.x - position.y) / max(aHang.y, 0.01), 0.0, 1.2); float a = uHang.z; float ph = ${n?`sign(position.z)`:`floor(position.z * 11.0) * 1.7`};
        float back = ${n?`0.45`:`1.0`} * uHang.x + uHang.w * ${n?`0.03`:`0.13`} * sin(a * 5.0 + ph) + ${n?`0.008`:`0.035`} * sin(a * 2.0 + ph); float side = ${n?`0.0`:`0.05 * sin(a * 1.5 + ph * 0.7) + uHang.w * 0.08 * sin(a * 4.0 + ph * 2.0)`};
        float w = aHang.y * k * (0.6 + 0.4 * k); transformed.x -= back * w; transformed.z += side * w; transformed.y += (back * back + side * side) * 0.5 * w; }`)})}function Gc(e,t,n){Tc(e,`|nod${Uc(n.x)},${Uc(n.y)}`,e=>{let r=e=>`{ float c = cos(uNod.x); float q = sin(uNod.x); ${e}.xy = vec2(c * ${e}.x + q * ${e}.y, -q * ${e}.x + c * ${e}.y); c = cos(uNod.y); q = sin(uNod.y); ${e}.yz = vec2(c * ${e}.y - q * ${e}.z, q * ${e}.y + c * ${e}.z); }`;e.uniforms.uNod=t.nod,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aHang; uniform vec2 uNod;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>\nif (aHang.x > 0.5) ${r(`objectNormal`)}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\nif (aHang.x > 0.5) { vec3 r = transformed - vec3(${Uc(n.x)}, ${Uc(n.y)}, ${Uc(n.z)}); ${r(`r`)} transformed = r + vec3(${Uc(n.x)}, ${Uc(n.y)}, ${Uc(n.z)}); }`)})}var Kc=`aChrome`,qc=(e,t)=>t.x>=e.min[0]&&t.x<=e.max[0]&&t.y>=e.min[1]&&t.y<=e.max[1]&&Math.abs(t.z)>=e.min[2]&&Math.abs(t.z)<=e.max[2];function Jc(e,t,n){let r=[],i=0;e.updateWorldMatrix(!0,!0),e.traverse(e=>{let t=e;t.isMesh&&t.visible&&!Array.isArray(t.material)&&r.push(t)});for(let e of r)for(let[r,a]of[void 0,`bare`,`slots`].entries()){let o=n.filter(t=>t.by===a&&t.mats.includes(e.material.name));if(!o.length)continue;let s=Hs(e,t,e=>o.some(t=>qc(t,e)));if(!s)continue;s.material.dispose(),s.material=e.material,e.userData.lamp&&(s.userData.lamp=e.userData.lamp),s.castShadow=e.castShadow;let c=s.geometry;c.setAttribute(Kc,new K(new Float32Array(c.getAttribute(`position`).count).fill(r+1),1)),i+=(c.index?c.index.count:c.getAttribute(`position`).count)/3}return i}function Yc(e){Tc(e,`|chrome`,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nattribute float ${Kc}; varying float vChrome;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\nvChrome = ${Kc};`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vChrome;`).replace(`#include <lights_physical_fragment>`,`{
        float ck = step(0.5, vChrome);
        #ifdef USE_MAP
          if (vChrome > 1.5) { vec3 tc = sqrt(clamp(sampledDiffuseColor.rgb, 0.0, 1.0)); float hi = max(tc.r, max(tc.g, tc.b)); float lo = min(tc.r, min(tc.g, tc.b)); ck *= (vChrome > 2.5 ? 1.0 : 1.0 - smoothstep(0.3, 0.5, (hi - lo) / max(hi, 0.01))) * smoothstep(0.1, 0.24, hi); }
        #endif
        #ifdef TRUCK_WEAR
          ck *= 1.0 - 0.75 * wearDirt;
        #endif
        float ry = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix).y;
        vec3 cm = ry > 0.0 ? mix(vec3(0.95, 0.97, 1.0), vec3(0.42, 0.52, 0.66), smoothstep(0.05, 0.9, ry)) : mix(vec3(0.12, 0.11, 0.1), vec3(0.5, 0.46, 0.4), smoothstep(0.0, 0.7, -ry));
        cm = mix(vec3(0.06), cm, smoothstep(0.0, 0.05, abs(ry + 0.02)));
        #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
          // [I] not pure metal: a grille faces the dull part of the sky, and bare metal there is as dark as unpainted steel. The same airbrushed bands under it keep it from looking like grey paint
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(cm, vec3(0.95), 0.3), ck); metalnessFactor = mix(metalnessFactor, 0.6, ck); roughnessFactor = mix(roughnessFactor, 0.08, ck);
        #else
          diffuseColor.rgb = mix(diffuseColor.rgb, cm, ck); metalnessFactor *= 1.0 - ck; roughnessFactor = mix(roughnessFactor, 0.25, ck);
        #endif
      }
      #include <lights_physical_fragment>`)})}function Xc(e,t,n,r){let i={meshes:[],mats:[],sway:new Hc,toy:new G(...e.bobble.at)},a=()=>new B,o=(e,t,n,r,a,o)=>{let s=new at({name:e,map:n?.map??null,vertexColors:!0,roughness:a,metalness:0,side:2});s.userData.vclass=e===`decal_toy`?`paint`:e===`decal_flap`?`body`:`canvas`,o(s);let c=new j(t,s);c.name=e,c.receiveShadow=!0,c.castShadow=!1,c.userData={noShadow:!0,shadowSet:!0},r.add(c),i.meshes.push(c),i.mats.push(s)};if(t.tassel){let{edge:r,long:s,lean:c=0}=e.tassels,l=a().makeShear(0,0,-c,0,0,0),u=[0];for(let e=1;e<r.length;e++)u.push(u[e-1]+Math.hypot(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1],r[e][2]-r[e-1][2]));let d=u[u.length-1],f=s*.3,p=Math.floor(d/f),m=[];for(let e=-p;e<=p;e++){let n=Math.abs(e)/p*d,i=1;for(;i<r.length-1&&u[i]<n;)i++;let o=r[i-1],c=r[i],f=(n-u[i-1])/(u[i]-u[i-1]||1),h=o.map((e,t)=>e+(c[t]-e)*f),g=s*(e%2?.84:1);m.push({g:t.tassel,m:a().makeTranslation(h[0],h[1],Math.sign(e)*h[2]).multiply(l).multiply(a().makeRotationY(e*1.3)).multiply(a().makeScale(s*1.15,g,s*1.15)),dye:Vc[(e%5+5)%5],hang:[h[1],g]})}o(`decal_tassels`,Bc(m),null,n,.85,e=>Wc(e,i.sway,!1))}if(t.bobble){let{at:r,long:s}=e.bobble,c=new G(.04,.46,0).multiplyScalar(s).add(i.toy);o(`decal_toy`,Bc([{g:zc(t.bobble),m:a().makeTranslation(...r).multiply(a().makeScale(s,s,s))}]),t.bobble.material,n,.35,e=>Gc(e,i.sway,c))}if(t.flap){let{at:n,w:s,h:c}=e.flaps,l=zc(t.flap);l.boundingBox??l.computeBoundingBox();let u=c/-l.boundingBox.min.y;o(`decal_flap`,Bc(n.flatMap(e=>[1,-1].map(t=>({g:l,m:a().makeTranslation(e[0],e[1],t*e[2]).multiply(a().makeScale(s,u,s)),hang:[e[1],c]})))),t.flap.material,r,.75,e=>Wc(e,i.sway,!0))}return i}async function Zc(e,t,n){let r=await Rc(n.filter(e=>e!==`mudflap`));if(e.updateWorldMatrix(!0,!0),n.includes(`chrome`)&&Jc(e,e,t.chrome)){let t=new Set;e.traverse(e=>{let n=e;n.isMesh&&n.geometry.getAttribute(`aChrome`)&&t.add(n.material)}),t.forEach(Yc)}return Xc(t,r,e,e)}var Qc=new G;function $c(e,t=!1){let n=0,r=0,i=[];for(let{mesh:t}of e){let e=t.geometry,a=e.getAttribute(`position`).count,o=new Int32Array(a).fill(-1),s=0,c=e.index?e.index.count:a;for(let t=0;t<c;t++){let n=e.index?e.index.getX(t):t;o[n]<0&&(o[n]=s++)}i.push({of:o,n:s}),n+=s,r+=c}let a=!t&&e.some(e=>e.mesh.geometry.getAttribute(`uv`)),o=t||e.some(e=>e.mat.vertexColors&&e.mesh.geometry.getAttribute(`color`)),s=e.some(e=>e.mesh.userData.lamp),c=e.some(e=>e.mesh.geometry.getAttribute(Kc)),l=new Float32Array(n*3),u=new Float32Array(n*3),d=a?new Float32Array(n*2):null,f=o?new Float32Array(n*3).fill(1):null,p=s?new Float32Array(n*2):null,m=t?new Float32Array(n*4):null,h=c?new Float32Array(n):null,g=n>65535?new Uint32Array(r):new Uint16Array(r),_=0,v=0,y=new J;e.forEach(({mesh:e,mat:n,m:r},a)=>{let o=e.geometry,{of:s,n:c}=i[a],b=o.getAttribute(`position`),x=o.getAttribute(`normal`),S=o.getAttribute(`uv`),C=h&&o.getAttribute(`aChrome`),w=n.vertexColors?o.getAttribute(`color`):void 0,T=e.userData.lamp,E=t?_o(n):null;y.getNormalMatrix(r);for(let e=0;e<s.length;e++){let i=s[e];if(i<0)continue;let a=_+i;if(Qc.fromBufferAttribute(b,e).applyMatrix4(r).toArray(l,a*3),x&&Qc.fromBufferAttribute(x,e).applyMatrix3(y).normalize().toArray(u,a*3),d&&S&&(d[a*2]=S.getX(e),d[a*2+1]=S.getY(e)),f){let r=w?w.getX(e):1,i=w?w.getY(e):1,o=w?w.getZ(e):1;f[a*3]=r*(t?n.color.r:1),f[a*3+1]=i*(t?n.color.g:1),f[a*3+2]=o*(t?n.color.b:1)}p&&T&&(p[a*2]=T[0],p[a*2+1]=T[1]),m&&E&&m.set(E,a*4),h&&C&&(h[a]=C.getX(e))}let D=r.determinant()<0,O=o.index?o.index.count:s.length;for(let e=0;e<O;e+=3){let t=t=>_+s[o.index?o.index.getX(e+t):e+t];g[v++]=t(0),g[v++]=t(D?2:1),g[v++]=t(D?1:2)}_+=c});let b=new St,x=(e,t,n)=>{t&&b.setAttribute(e,new K(t,n))};return x(`position`,l,3),x(`normal`,u,3),x(`uv`,d,2),x(`color`,f,3),x(`aLamp`,p,2),x(ho,m,4),x(Kc,h,1),b.setIndex(new K(g,1)),b.computeBoundingSphere(),b.computeBoundingBox(),b}var el=new Set([`glass`,`lens`,`interior`]),tl=e=>!e.map&&!e.normalMap&&!e.roughnessMap&&!e.metalnessMap&&!e.transparent&&!e.alphaTest&&!e.emissiveMap&&!Object.prototype.hasOwnProperty.call(e,`onBeforeCompile`);function nl(e){if(e.length<2)return;let t=e.reduce((e,t)=>e+t.g.getAttribute(`position`).count,0),n=e.reduce((e,t)=>e+t.g.index.count,0),r=new Set(e.flatMap(e=>Object.keys(e.g.attributes))),i=new Map;for(let n of r){let r=e.find(e=>e.g.getAttribute(n)).g.getAttribute(n).itemSize,a=new Float32Array(t*r);n===`color`&&a.fill(1),i.set(n,new K(a,r))}let a=new K(t>65535?new Uint32Array(n):new Uint16Array(n),1),o=0,s=0,c=new vt;for(let{g:t,out:n}of e){for(let[e,n]of i){let r=t.getAttribute(e);r&&n.array.set(r.array,o*n.itemSize)}let e=t.index.count;for(let n=0;n<e;n++)a.array[s+n]=t.index.getX(n)+o;let r=new St;for(let e of Object.keys(t.attributes))r.setAttribute(e,i.get(e));r.setIndex(a),r.setDrawRange(s,e),r.boundingBox=t.boundingBox,r.boundingSphere=t.boundingSphere,c.union(t.boundingBox),o+=t.getAttribute(`position`).count,s+=e,t.dispose(),n.geometry=r}let l=e[0].out,u=l.geometry.drawRange,{start:d,count:f}=u;l.geometry.boundingBox=c,l.geometry.boundingSphere=c.getBoundingSphere(new ze),e.some(e=>e.out.material.side===2)&&(l.material.shadowSide=2),l.onBeforeShadow=()=>{u.start=0,u.count=n},l.onAfterShadow=()=>{u.start=d,u.count=f};for(let t of e.slice(1))t.out.castShadow=!1,t.out.userData.noShadow=!0}function rl(e,t,n,r=e){e.updateWorldMatrix(!0,!0);let i=r.matrixWorld.clone().invert(),a=new Map,o=[],s=n=>{if(n!==e&&(t(n)||n.name.startsWith(`ld_`)))return;if(!n.visible){o.push(n);return}for(let e of n.children)s(e);let r=n,c=r.material;if(!r.isMesh||Array.isArray(r.material)||!c.isMeshStandardMaterial||n.isInstancedMesh||!r.geometry.getAttribute(`position`))return;let l=tl(c)?`plain`:c,u=a.get(l);u||a.set(l,u=[]),u.push({mesh:r,mat:c,m:i.clone().multiply(r.matrixWorld)})};s(e);let c=null,l=[];for(let[e,t]of a){let i=e===`plain`,a=t[0].mat;i&&(a=c=new at({name:n+`_plain`,vertexColors:!0,roughness:.6,metalness:0,side:t.some(e=>e.mat.side===2)?2:0}),a.userData.vclass=`mixed`);let o=$c(t,i),s=new j(o,a);s.name=n+`_`+a.name;let u=a.userData.vclass;s.renderOrder=t[0].mesh.renderOrder,s.userData.shadowSet=!0,s.receiveShadow=!0;let d=!(a.transparent||a.userData.flatPrint||u&&el.has(u));s.castShadow=d,s.userData.noShadow=!d;for(let e of t){e.mesh.removeFromParent(),e.mesh.geometry.userData.shared||e.mesh.geometry.dispose(),i&&e.mat.dispose();for(let t of[...e.mesh.children])s.add(t)}r.add(s),l.push({g:o,out:s,casts:d&&!a.alphaTest})}nl(l.filter(e=>e.casts));for(let e of o)e.removeFromParent();return c}var il=class{sets=[];m=new B;constructor(e,t){let n=new Map,r=new Map;for(let e of t){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),i=[];e.traverse(e=>{let n=e;n.isMesh&&!Array.isArray(n.material)&&i.push({mesh:n,mat:n.material,m:t.clone().multiply(n.matrixWorld)})}),r.set(e,i);let a=0,o=9,s=-9;for(let e of i){let t=e.mesh.geometry.getAttribute(`position`),n=e.mesh.geometry.index,r=n?n.count:t.count;for(let i=0;i<r;i++)Qc.fromBufferAttribute(t,n?n.getX(i):i).applyMatrix4(e.m),a=Math.max(a,Qc.x*Qc.x+Qc.y*Qc.y),o=Math.min(o,Qc.z),s=Math.max(s,Qc.z)}let c=[...new Set(i.map(e=>e.mat.uuid))].sort().join()+`|${Math.round(Math.sqrt(a)*25)}|${Math.round((s-o)*16)}`,l=n.get(c);l?l.push(e):n.set(c,[e])}for(let t of n.values()){let n=t[0],i=Math.sign(n.parent.position.z)||1,a=[...new Set(r.get(n).map(e=>e.mat))],o=a.map(e=>$c(r.get(n).filter(t=>t.mat===e))),s=a.map((n,r)=>{let i=new U(o[r],n,t.length);return i.name=`wheel_set`,i.frustumCulled=!1,i.receiveShadow=!0,i.userData={noShadow:!0,shadowSet:!0},i.instanceMatrix.setUsage(P),e.add(i),i}),c=t.map(e=>{let t=new B;(Math.sign(e.parent.position.z)||1)!==i&&t.makeRotationY(Math.PI);let n=new q;n.applyMatrix4(t),a.forEach((e,t)=>{let r=new j(o[t],e);r.name=`wheel_own`,r.userData={noShadow:!0,shadowSet:!0},r.receiveShadow=!0,n.add(r)}),n.visible=!1;for(let t of r.get(e))t.mesh.geometry.userData.shared||t.mesh.geometry.dispose();return e.clear(),e.add(n),e.parent.userData.solo=e=>{n.visible=e},{spin:e,turn:t,own:n}});this.sets.push({im:s,hubs:c})}}settle(){for(let{im:e,hubs:t}of this.sets){let n=0;for(let r of t){let t=r.spin.parent;if(!r.own.visible&&t.visible){t.updateMatrix(),r.spin.updateMatrix(),this.m.multiplyMatrices(t.matrix,r.spin.matrix).multiply(r.turn);for(let t of e)t.setMatrixAt(n,this.m);n++}}for(let t of e)t.count=n,t.instanceMatrix.needsUpdate=!0}}},al={uLoose:{value:new Ve(0,0,0,0)}};function ol(e,t){let n=e=>e.toFixed(3);Tc(e,`|flaps`+JSON.stringify(t),e=>{Object.assign(e.uniforms,al),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec4 uLoose;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      if (abs(position.z) > ${n(t.z)} && position.y < ${n(t.top)} && (${t.x.map(e=>`abs(position.x - (${n(e)})) < 0.022`).join(` || `)})) {
        float k = (${n(t.top)} - position.y) / ${n(t.len)}; float w = uLoose.z + 0.012 * uLoose.y * sin(uLoose.x * 2.3 + position.z * 4.0 + position.x);
        transformed.x += w * k * (0.6 + 0.4 * k); transformed.y += abs(w) * k * 0.25;
      }`)})}function sl(e,t){let n=e=>e.toFixed(4);Tc(e,`|sheet${t.along}`,e=>{Object.assign(e.uniforms,al),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec4 uLoose; float sheetOut = 0.0;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
      {
        #ifdef USE_INSTANCING
          vec3 ss = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        #else
          vec3 ss = vec3(${n(t.scale)});
        #endif
        vec3 q = position * ss; float up = clamp((position.y - (${n(t.foot)})) / ${n(t.high)}, 0.0, 1.0);
        float hem = (1.0 - smoothstep(0.0, 0.45, up)) * (1.0 - smoothstep(0.5, 0.95, abs(normal.y)));
        float a = q.${t.along} * 2.1 + uLoose.x * 1.7 + q.y * 1.3; float b = q.${t.along} * 4.7 + uLoose.x * 3.1 - q.y * 2.0;
        float amp = uLoose.y * (0.012 + 0.05 * hem);
        sheetOut = amp * (0.5 + 0.32 * sin(a) + 0.18 * sin(b));
        objectNormal.${t.along} -= amp * (0.67 * cos(a) + 0.85 * cos(b)) * 1.6; // the folds must catch the light, or nobody sees them run
        sheetOut /= dot(abs(normal), ss);
      }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed += normal * sheetOut;`)})}var cl=0,ll=0,ul=-1;function dl(e,t){let n=e.truck,r=Math.abs(n.v),i=al.uLoose.value;if(i.x=(i.x+Math.min(.12,(.5+r)*t*.55))%(2*Math.PI*10),i.y=Math.min(1,.12+r/20),t=Math.min(t,.05),t<=0)return;(ul<0||n.bump<ul)&&(ul=n.bump),n.bump>ul&&(ul=n.bump,ll-=.9*n.bumpAmp);let a=-.11*Math.min(1,(r/21)**2)-Math.max(-2,Math.min(5,n.accLon))*.02,o=Math.max(1,Math.ceil(t/.012)),s=t/o;for(let e=0;e<o;e++)ll+=((a-cl)*67-ll*4)*s,cl+=ll*s;cl>.035&&(cl=.035,ll*=-.3),cl<-.3&&(cl=-.3,ll=0),i.z=cl}var fl=`
vec3 dtHsv(vec3 c){ float mx=max(c.r,max(c.g,c.b)); float mn=min(c.r,min(c.g,c.b)); float d=mx-mn; float h=0.0;
  if(d>1e-5){ if(mx==c.r) h=mod((c.g-c.b)/d,6.0); else if(mx==c.g) h=(c.b-c.r)/d+2.0; else h=(c.r-c.g)/d+4.0; }
  return vec3(h*60.0, mx>1e-5?d/mx:0.0, mx); }
vec3 dtRgb(vec3 c){ vec3 k=clamp(abs(mod(c.x/60.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0,0.0,1.0); return c.z*mix(vec3(1.0),k,c.y); }
`;function pl(e,t){let n=e=>e.toFixed(4),r=``;for(let{band:e,to:i}of t){let t=i.getRGB({r:0,g:0,b:0},Fe),a=Math.max(t.r,t.g,t.b),o=a-Math.min(t.r,t.g,t.b),s=0;o>1e-5&&(s=a===t.r?((t.g-t.b)/o+6)%6:a===t.g?(t.b-t.r)/o+2:(t.r-t.g)/o+4);let c=s*60,l=a>1e-5?o/a:0,u=a,d=e[0],f=(e[1]-d+360)%360||360,p=(d+f/2)%360,m=f/2;r+=`{ float dh=abs(mod(hsv.x-${n(p)}+540.0,360.0)-180.0); float w=(1.0-smoothstep(${n(m)},${n(m+14)},dh))*smoothstep(0.2,0.38,hsv.y)*smoothstep(0.1,0.2,hsv.z);
      vec3 painted=dtRgb(vec3(${n(c)}, clamp(mix(hsv.y,${n(l)},0.9),0.0,1.0), clamp(hsv.z*${n(.55+u*.6)},0.0,1.0))); c=mix(c,painted,w); }\n`}e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${fl}`).replace(`#include <map_fragment>`,`#include <map_fragment>\n{ vec3 c=pow(max(diffuseColor.rgb,vec3(0.0)),vec3(1.0/2.2)); vec3 hsv=dtHsv(c);\n${r} diffuseColor.rgb=pow(c,vec3(2.2)); }`)},e.customProgramCacheKey=()=>`dt-hue:`+t.map(e=>e.band.join(`-`)+e.to.getHexString()).join(`|`),e.needsUpdate=!0}function ml(e,t){let n=e=>e.toFixed(4),r=t.getRGB({r:0,g:0,b:0},Fe);e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${fl}`).replace(`#include <map_fragment>`,`#include <map_fragment>
{ vec3 c=pow(max(diffuseColor.rgb,vec3(0.0)),vec3(1.0/2.2)); vec3 hsv=dtHsv(c);
  float w=smoothstep(0.5,0.68,hsv.z)*(1.0-smoothstep(0.1,0.22,hsv.y));
  c=mix(c,c*vec3(${n(r.r)},${n(r.g)},${n(r.b)}),w); diffuseColor.rgb=pow(c,vec3(2.2)); }`)},e.customProgramCacheKey=()=>`dt-white:`+t.getHexString(),e.needsUpdate=!0}function hl(e,t,n){if(n.id===Ro[0].id)return;let r=new Set;e.traverse(e=>{let i=e;if(i.isMesh)for(let e of Array.isArray(i.material)?i.material:[i.material]){if(r.has(e))continue;let i=e,a=t.filter(t=>t.mats.includes(e.name));if(!a.length)continue;r.add(e);let o=a.filter(e=>e.mode===`hue`).map(e=>({band:e.band??[0,360],to:new W(n[e.use])})),s=a.find(e=>e.mode===`multiply`);o.length?pl(i,o):s&&!i.map?i.color.set(n[s.use]).multiplyScalar(.7):s&&ml(i,new W(n[s.use]))}})}function gl(e){let t=new Set;e.traverse(e=>{let n=e.material;if(!n||Array.isArray(n)||!n.metalnessMap||t.has(n))return;t.add(n);let r=n.onBeforeCompile,i=n.customProgramCacheKey;n.onBeforeCompile=(e,t)=>{r.call(n,e,t),e.fragmentShader=e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
#ifndef USE_ENVMAP
 metalnessFactor = 0.0;
#endif`)},n.customProgramCacheKey=()=>i.call(n)+`|sky`})}async function _l(){let[e]=await Promise.all([hc(),cc(),Xs()]);return{plate:e}}async function vl(e,t,n){let r=Vs(e);if(!r)return null;let[i,a,o]=await Promise.all([xl(r.url,n),_l(),Rc(t.acc)]);return Tl(Cl(i),r,e,t,{...a,worn:o})}var yl=new Map,bl=e=>yl.has(e);function xl(e,t){let n=yl.get(e);return n||(n=(async()=>{let n=await nn(e);return n.scene.traverse(e=>{let n=e;if(n.isMesh){n.geometry.userData.shared=!0;for(let e of Array.isArray(n.material)?n.material:[n.material])for(let n of Object.values(e))n instanceof xt&&(n.userData.shared=!0,n.anisotropy=8,t?.initTexture(n))}}),n.scene})(),yl.set(e,n),n.catch(()=>yl.delete(e))),n}function Sl(e){let t=yl.get(e);t&&(yl.delete(e),t.then(e=>{setTimeout(()=>e.traverse(e=>{let t=e;if(t.isMesh){t.geometry.dispose();for(let e of Array.isArray(t.material)?t.material:[t.material])for(let t of Object.values(e))t instanceof xt&&t.dispose()}}),5e3)},()=>void 0))}function Cl(e){let t=e.clone(!0),n=new Map,r=e=>{let t=n.get(e);return t||n.set(e,t=e.clone()),t};return t.traverse(e=>{let t=e;t.isMesh&&(t.material=Array.isArray(t.material)?t.material.map(r):r(t.material))}),t}var wl=(e,t)=>{let n=[];for(let r of t??[]){let t=e.getObjectByName(r);t?n.push(t):console.warn(`model-adapter: no node named "${r}"`)}return n};function Tl(e,t,n,i,a={}){let o=r[n],s=Ro.find(e=>e.id===i.paint)??Ro[0],c=i.acc.includes(`chrome`),l=[],u=[],d=e=>(u.push(e),e),p=e=>(e.castShadow=!0,e),m=-o.hitchBack-(o.trailerLen/2-o.kingpinFromFront),h=t.pivots?.cab??(o.rigid?[m,1.1]:[3.2,1.2]),g=t.pivots?.body??[0,1.1],_=new q,v=new q;v.position.set(m,0,0);let y=new q;y.position.set(h[0],h[1],0);let b=new q;b.position.set(-h[0],-h[1],0),y.add(b),_.add(y);let x=new q;x.position.set(g[0],g[1],0);let S=new q;S.position.set(-g[0],-g[1],0),x.add(S),v.add(x);let C=new q;C.position.set(-m,0,0),S.add(C),Eo(e,{hints:t.finish,paint:t.paint?.flatMap(e=>e.mats),wheels:[...t.roles.steerWheels??[],...t.roles.wheels??[],...t.roles.trailerWheels??[]]});let w=new q;w.add(e),_.add(w);let T=t.fix??{};w.rotation.y=(T.rotY??0)*Math.PI/180,w.scale.setScalar(T.scale??1),w.position.set(...T.offset??[0,0,0]),w.updateMatrixWorld(!0);for(let n of wl(e,t.roles.hide))n.visible=!1;if(t.fit){let e=new vt().setFromObject(w,!0),n=e.getSize(new G),r=e.getCenter(new G),i=t.fit.length/Math.max(1e-6,n.x),a=w.position.clone();w.scale.multiplyScalar(i),w.position.set(t.fit.centerX-(r.x-a.x)*i,-(e.min.y-a.y)*i,-(r.z-a.z)*i),w.updateMatrixWorld(!0)}t.paint&&hl(e,t.paint,s),gl(e);let E=[],D=[],O=0,k=o.rigid?0:t.cargoShift??0,A=(e,t,n=!1)=>{let r=new vt().setFromObject(e,!0),i=r.getCenter(new G),a=Math.max(.2,(r.max.y-r.min.y)/2);O||=a;let o=new q;o.position.copy(i),n?(o.position.x-=m,v.add(o),v.updateMatrixWorld(!0)):(_.add(o),_.updateMatrixWorld(!0));let s=new q;o.add(s),o.updateMatrixWorld(!0),s.attach(e),s.userData.r=a,E.push(s),t&&D.push(o),n&&(o.position.x+=k)};for(let n of wl(e,t.roles.steerWheels))A(n,!0);for(let n of wl(e,t.roles.wheels))A(n,!1);if(!o.rigid)for(let n of wl(e,t.roles.trailerWheels))A(n,!1,!0);let ee=d(new ne({vertexColors:!0}));for(let e of t.axles??[]){let t=e.radius??.5;if(O||=t,e.steer)for(let n of e.zs){let r=new q;r.position.set(e.x,t,n);let i=p(qs([n],c,ee,!1,t));i.position.z=-n,r.add(i),_.add(r),D.push(r),E.push(i)}else{let n=p(qs(e.zs,c,ee,!0,t));n.position.set(e.x,t,0),_.add(n),E.push(n)}}O||=.55;for(let e of E)e.userData.r&&(e.userData.rK=O/e.userData.r);for(let n of wl(e,t.roles.cargo))S.updateMatrixWorld(!0),S.attach(n),n.position.x+=k;v.updateMatrixWorld(!0),_.updateMatrixWorld(!0),b.attach(w),e.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!1)});let te=e=>_.getObjectByName(e)??v.getObjectByName(e);for(let e of[`brake`,`reverse`,`left`,`right`,`marker`])for(let n of t.lampNodes?.[e]??[]){let t=te(n);t?t.traverse(t=>{let n=t;n.isMesh&&(n.userData.lamp=[Oc[e],1])}):console.warn(`model-adapter: no lamp node named "${n}"`)}if(t.markers){let e=te(t.markers.glass),n=t.markers.size??.6,r=null;if(e?.traverse(e=>{e.isMesh&&(r??=e)}),!r)console.warn(`model-adapter: no lamp glass named "${t.markers.glass}"`);else{let e=r;e.updateWorldMatrix(!0,!1);let i=new vt().setFromObject(e,!0).getCenter(new G),a=[];S.traverse(e=>{let t=e;t.isMesh&&t.visible&&!t.userData.lamp&&!e.name.startsWith(`ld_`)&&!t.material.transparent&&a.push(t)});let o=new Te,s=new G;S.updateMatrixWorld(!0);let c=_.matrixWorld.clone().invert();for(let[r,l]of t.markers.at)for(let t of[-1,1]){s.set(r,l,t*4).applyMatrix4(_.matrixWorld),o.set(s,new G(0,0,-t).transformDirection(_.matrixWorld)),o.far=4;let u=o.intersectObjects(a,!1)[0];if(!u)continue;u.point.applyMatrix4(c);let d=new j(e.geometry,e.material);d.userData.lamp=[Oc.marker,1];let f=new B().makeTranslation(u.point.x,u.point.y,u.point.z+t*.012).multiply(new B().makeRotationY(t*Math.PI/2)).multiply(new B().makeScale(n,n,n)).multiply(new B().makeTranslation(-i.x,-i.y,-i.z)).multiply(e.matrixWorld);new B().copy(S.matrixWorld).invert().multiply(f).decompose(d.position,d.quaternion,d.scale),S.add(d)}}}let M={value:0},re=t.headlamps;if(re){_.updateMatrixWorld(!0);let e=[];b.traverse(t=>{let n=t;n.isMesh&&n.visible&&n.material.type===`MeshStandardMaterial`&&e.push(n)});for(let t of e){let e=(re.boxes??[]).filter(e=>!e.mats||e.mats.includes(t.material.name));if(!e.length)continue;let n=Hs(t,_,(t,n)=>e.some(e=>(!e.uv||n.x>=e.uv[0]&&n.x<=e.uv[2]&&n.y>=e.uv[1]&&n.y<=e.uv[3])&&t.x>=e.min[0]&&t.x<=e.max[0]&&t.y>=e.min[1]&&t.y<=e.max[1]&&t.z>=e.min[2]&&t.z<=e.max[2]));if(!n)continue;let r=e[0];n.material.dispose(),n.material=t.material;let i=r.k??(r.flat?1:2.4);n.userData.lamp=[Oc.beam,r.flat?i:-i]}if(re.uv){let{mat:t,rects:n}=re.uv,r=e=>e.toFixed(4),i=n.map(e=>`step(${r(e[0])},q.x)*step(q.x,${r(e[2])})*step(${r(e[1])},q.y)*step(q.y,${r(e[3])})`).join(` + `);for(let n of e){let e=n.material;if(e.name!==t)continue;let r=e.onBeforeCompile,a=e.customProgramCacheKey;e.onBeforeCompile=(t,n)=>{r.call(e,t,n),t.uniforms.uBeam=M,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uBeam;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n{ vec2 q = vMapUv; float k = clamp(${i}, 0.0, 1.0); totalEmissiveRadiance += sampledDiffuseColor.rgb * k * uBeam * 1.6; }`)},e.customProgramCacheKey=()=>a.call(e)+`|beam`,e.needsUpdate=!0}}}let ie=[],ae=new q;ae.visible=i.acc.includes(`tassels`);let oe=null,se=null,N=t.decor;if(N&&!N.skip){let e=d(new ne({vertexColors:!0,side:2}));if(N.crown){let e=is(s,c);l.push(e.tex);let t=d(new ne({map:e.tex,vertexColors:!0,side:2,alphaTest:.5})),n=new Gs(e),[r,i,a]=N.crown.at,o=N.crown.w/2,u=i+N.crown.h;n.quad([r,i,a+o],[r,i,a-o],[r,u,a-o],[r,u,a+o],e.r.crown),n.quad([r-.04,i,a-o],[r-.04,i,a+o],[r-.04,u,a+o],[r-.04,u,a-o],e.r.crown),b.add(p(n.mesh(t)))}if(N.nazar){let[t,n,r]=N.nazar;oe=new q,oe.position.set(t,n,r-.3);let i=new Gs(null);i.cyl(.01,.34,4,0,-.17,0,2236962),i.cyl(.22,.05,20,.02,-.5,0,723770,`x`),i.cyl(.17,.06,20,.04,-.5,0,0xffffff,`x`),i.cyl(.115,.07,18,.06,-.5,0,2784214,`x`),i.cyl(.055,.08,14,.08,-.5,0,328976,`x`),oe.add(i.mesh(e)),se=new q,se.position.set(t,n,r+.3);let a=new Gs(null);a.cyl(.01,.2,4,0,-.1,0,2236962),a.sphere(.09,0,-.27,0,0xf4e04d,1,1.15,1);for(let e=0;e<7;e++)a.box(.025,.2,.025,.03,-.45-e%2*.03,-.12+e*.04,e%3?2989370:0xd62828);se.add(a.mesh(e)),b.add(oe,se)}if(N.tassels){ae.position.set(...N.tassels.at);let t=Math.round(N.tassels.width/.098)-1,n=[0xe63946,0xffd23f,3065014,0xff7f11,8116567,0xffffff];for(let[r,i,a]of[[0,0,.5],[1,-.07,.34]]){let o=new Gs(null);for(let e=0;e<t;e++){let t=-N.tassels.width/2+.06+e*.098+(r?.05:0),s=n[(e+r*2)%n.length];o.box(.04,a,.04,i,-a/2,t,s),o.sphere(.07,i,-a,t,s,1,1.3,1),o.sphere(.035,i,-a-.1,t,0xffffff)}let s=new q;s.add(p(o.mesh(e))),ae.add(s),ie.push(s)}b.add(ae)}if(N.mudflaps?.length){let e=as(s);l.push(e.tex);let t=d(new ne({map:e.tex,vertexColors:!0,side:2,alphaTest:.5})),n=i.acc.includes(`mudflap`)?e.r.flapArt:e.r.flapPlain,r=new Gs(e);for(let e of N.mudflaps)r.quad([e.x,.1,e.z-.34],[e.x,.1,e.z+.34],[e.x,.95,e.z+.34],[e.x,.95,e.z-.34],n),r.quad([e.x+.02,.1,e.z+.34],[e.x+.02,.1,e.z-.34],[e.x+.02,.95,e.z-.34],[e.x+.02,.95,e.z+.34],n);_.add(r.mesh(t))}}let ce=i.seed??tc(`player:`+n),P=(e,t,n,r)=>{let i=n===`body`?m:0;e.position.set(t[0]-i,t[1],t[2]),e.rotation.y={"+x":Math.PI/2,"-x":-Math.PI/2,"+z":0,"-z":Math.PI}[r],(n===`body`?S:b).add(e)};if(t.plates){let e=nc(ce);for(let[n,r,i]of[[`front`,t.plates.front,`+x`],[`rear`,t.plates.rear,`-x`]])for(let t of r??[]){let r=fc(e,n===`front`?0:1);l.push(r);let o=gc(a.plate??null,r,t.w??.45,t.h??.26);for(let e of o.mats)e.userData.flatPrint=!0,e.name=`plate`;u.push(...o.mats),P(o.obj,t.p,t.on,i)}}if(t.decals?.length){let e=oc(ce);i.firm&&(e.name=i.firm);let n=new Map,r=new Map;for(let a of t.decals){let t=a.kind===`slogan`?`s${a.n??0}${a.style??`red`}`:a.kind,o=n.get(t);o||(o=a.kind===`door`?pc(e):a.kind===`tail`?Qs(f(i.tail),a.w,a.h):mc(i.tail?.slogan===`dipper`?`HORN OK PLEASE`:e.slogans[a.n??0]??e.slogans[0],a.style??`red`),n.set(t,o),l.push(o));let s=r.get(t);s||(r.set(t,s=d(new at({name:`decal`,map:o,transparent:!0,roughness:.85,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))),s.userData.noUpgrade=!0);let c=new j(new Ne(a.w,a.h),s);c.renderOrder=2,P(c,a.p,a.on,a.face),a.tilt&&c.rotateX(-a.tilt)}}let le=t.wear;if(le&&c&&(Jc(b,_,le.chrome),Jc(S,_,le.chrome)),le&&a.worn?.flap&&t.flaps){let e=t.flaps,n=[];S.traverse(t=>{let r=t;r.isMesh&&r.material.name===e.on&&n.push(r)});for(let t of n){let n=Hs(t,_,t=>Math.abs(t.z)>e.z&&t.y<e.top+.03&&e.x.some(e=>Math.abs(t.x-e)<.03));n&&(n.material.dispose(),n.material=t.material,n.visible=!1)}}let ue=new q;ue.position.set(-m,0,0),S.add(ue);let de=new Set(wl(e,t.roles.moving));for(let e of de)e.traverse(e=>{let t=e;if(!t.isMesh)return;let n=t.material;t.castShadow=!(n.transparent||n.userData.vclass===`interior`),t.userData.noShadow=!t.castShadow,t.userData.shadowSet=t.receiveShadow=!0});let fe=e=>de.has(e)||e===C||e===ue||e===ae||e===oe||e===se;for(let e of[rl(b,fe,`cab`),rl(S,fe,`body`,ue)])e&&d(e);let pe=le&&a.worn?Xc(le,a.worn,b,ue):null;pe&&u.push(...pe.mats);let me=e=>E.filter(t=>t.userData.r&&t.parent?.parent===e),F=[_,v].filter(e=>me(e).length).map(e=>new il(e,me(e))),he=new Set,ge=new Set,I=Ac(),_e=new Set,ve=new Set;for(let e of[_,v])e.traverse(e=>{let t=e;t.isMesh&&t.material.isMeshStandardMaterial&&(t.geometry.getAttribute(`aLamp`)&&he.add(t.material),t.geometry.getAttribute(`aChrome`)&&ve.add(t.material),t.name.startsWith(`wheel_`)&&_e.add(t.material),e.name.startsWith(`ld_`)||ge.add(t.material))});for(let e of he)jc(e,I);for(let e of ge)Ec(e,_e.has(e)?`wheel`:e.userData.flatPrint||e.userData.vclass===`glass`||e.userData.vclass===`lens`?`clean`:`body`);for(let e of ve)Yc(e);if(t.saloon)for(let e of ge)t.saloon.mats.includes(e.name)&&Dc(e,t.saloon.below);if(t.flaps)for(let e of ge)e.name===t.flaps.on&&ol(e,t.flaps);let ye=new Set;v.traverse(e=>{let t=e;if(t.isMesh&&t.name.startsWith(`ld_tarp`)&&!ye.has(t.material)){ye.add(t.material),t.geometry.computeBoundingBox();let e=t.geometry.boundingBox;sl(t.material,{foot:e.min.y,high:e.max.y-e.min.y,along:`z`,scale:t.scale.x})}});let be={brake:!1,reverse:!1,left:!1,right:!1,dipper:!1},xe=0,Se=()=>{let e=be.dipper?1:be.head?.4:0;I.beam(e),M.value=e,I.set(`brake`,be.brake?1:be.tail?.1:0),I.set(`reverse`,be.reverse?2.2:0),I.set(`left`,be.left?1.2:0),I.set(`right`,be.right?1.2:0),I.set(`marker`,be.tail?.75:0)};return Se(),{wheelR:O,cab:_,trailer:v,cabBody:y,trailerBody:x,cargoMount:C,frontWheels:D,wheels:E,bobble:null,brake:new j,tassels:ae,settle(){for(let e of F)e.settle()},setBrake(e){be.brake=e,Se()},setLights(e){Object.assign(be,e),Se()},spin(e){xe+=e/O;for(let e of E)e.rotation.z=-xe},update(e,t){Se(),pe?.sway.step(e,t,b,pe.toy),ie.forEach((t,n)=>{t.rotation.z=Math.sin(e*2.2+n)*.08,t.rotation.x=Math.cos(e*1.7+n*2)*.05}),oe&&(oe.rotation.z=Math.sin(e*2.6)*.14,oe.rotation.x=Math.cos(e*2.1)*.1),se&&(se.rotation.z=Math.sin(e*2.9+1)*.14,se.rotation.x=Math.cos(e*2.3+1)*.1)},dispose(){for(let e of[_,v])e.traverse(e=>{let t=e;if(t.geometry){t.geometry.userData.shared||t.geometry.dispose();for(let e of Array.isArray(t.material)?t.material:[t.material]){for(let t of Object.values(e))t instanceof xt&&!t.userData.shared&&t.dispose();e.dispose()}}});u.forEach(e=>e.dispose()),l.forEach(e=>e.dispose())}}}var El=8750160,Dl=1.7,Ol=e=>e.m.clone().multiply(new B().makeRotationY(e.rot).premultiply(new B().makeTranslation(e.x,0,e.z)));function kl(e,t){let n=e.map(e=>{let n=Ol(e).elements;return{x:n[12],z:n[14],c:n[0],s:n[2],w:e.w/2+t,d:e.d/2+t,r:Math.hypot(e.w,e.d)/2+t*1.5}});return(e,t)=>{for(let r of n){let n=e-r.x,i=-t-r.z;if(!(Math.abs(n)>r.r||Math.abs(i)>r.r)&&Math.abs(n*r.c+i*r.s)<r.w&&Math.abs(i*r.c-n*r.s)<r.d)return!0}return!1}}var Al=[[1.75,-.48,.1],[1.12,-.33,.62],[.74,-.08,.35],[.42,.03,.62],[.05,-.05,.4],[-.5,-.24,.6]],jl=[[1.5,-.47,.1],[.42,0,.42],[-.4,-.23,.35]],Ml=class{pos=[];uv=[];wear=[];tint=[];nor=[];ix=[];c=new W;get empty(){return!this.ix.length}v(e,t,n,r,i,a=0,o=1,s=0){this.pos.push(e,t,n),this.uv.push(e/Nl,-n/Nl),this.wear.push(r,i),this.tint.push(this.c.r,this.c.g,this.c.b),this.nor.push(a,o,s)}patch(e){this.c.set(e.color);let t=Ol(e),n=new G,r=e.w/2,i=e.d/2,a=Math.min(r,i),o=-.47000000000000003-e.y,s=e.paved?.15:Math.min(2.6,a*.75),c=e.paved?[[-.05,0,.6,1],[0,0,.8,1],[.12,.12,1,0],[.7,.45,.7,0],[Dl,1,0,0]]:[[-Math.min(1.2,a*.6),0,1,0],[0,.03,.68,0],[.8,.45,.35,0],[Dl,1,0,0]],l=this.pos.length/3;for(let[a,l,u,d]of c)for(let[c,f,p]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let m=0;m<=4;m++){let h=Math.max(.02,s+a),g=(p+m/4)*Math.PI/2,_=c*(r+a-h)+Math.cos(g)*h,v=f*(i+a-h)+Math.sin(g)*h;n.set(_,0,v).applyMatrix4(t),this.v(n.x,e.y+o*l,n.z,u,d)}for(let e=1;e+1<20;e++)this.ix.push(l,l+e+1,l+e);for(let e=0;e+1<c.length;e++)for(let t=0;t<20;t++){let n=l+e*20+t,r=l+e*20+(t+1)%20;this.ix.push(n,r,r+20,n,r+20,n+20)}}strip(e,t,n,r,i){this.c.set(i);let a=r.length,o=Math.max(1,Math.round((t-e)/9)),s=this.pos.length/3;for(let i=0;i<=o;i++){let s=e+(t-e)*i/o,c=s+Y.base;r.forEach(([e,t,r],i)=>{let o=i&&i+1<a?1:0,l=o*(.34*Math.sin(c*.13+i*2.1+n)+.22*Math.sin(c*.37+i*4.7));this.v(s,t,-n*(e+l),Math.max(0,Math.min(1,r+o*.22*Math.sin(c*.071+i+n*2))),0)})}for(let e=0;e<o;e++)for(let t=0;t+1<a;t++){let r=s+e*a+t,i=r+a;n>0?this.ix.push(r,i,i+1,r,i+1,r+1):this.ix.push(r,i+1,i,r,r+1,i+1)}}lane(e,t,n,r,i,a){this.c.set(a);let o=Math.hypot(n-e,r-t),s=(n-e)/o,c=(r-t)/o,l=Math.max(1,Math.round(o/7)),u=i.length,d=this.pos.length/3;for(let n=0;n<=l;n++){let r=o*n/l,a=.3*Math.sin(r*.19+e)+.16*Math.sin(r*.53+t);for(let[n,o,l]of i)this.v(e+s*r+c*(n+a),o,-(t+c*r-s*(n+a)),l,0)}for(let e=0;e<l;e++)for(let t=0;t+1<u;t++){let n=d+e*u+t,r=n+u;this.ix.push(n,n+1,r+1,n,r+1,r)}}bund(e,t,n,r,i,a){this.c.set(a);let o=i?Al:jl,s=o.length,c=this.pos.length/3,l=0,u=(e,t,n,r,a,c,u,d)=>{let f=Math.hypot(n-e,r-t),p=i?Math.max(1,Math.round(f/i)):1;for(let f=0;f<p;f++){let m=e+(n-e)*f/p,h=t+(r-t)*f/p,g=f?a:a+u,_=f?c:c+d,v=m+Y.base,y=i?.2*Math.sin(v*.33+h*.29)+.13*Math.sin(v*.81-h*.93):0,b=i?.72+.42*Math.sin(v*.19+h*.23+1):1;o.forEach(([e,t,n],r)=>{let i=o[Math.max(0,r-1)],l=o[Math.min(s-1,r+1)],u=Math.max(-.7,Math.min(.7,(i[1]-l[1])/(i[0]-l[0]))),d=Math.hypot(1,u),f=e+(r&&r+1<s?y:0);this.v(m+g*f,t>-.2?-.2+(t+.2)*b:t,-(h+_*f),n,0,-u*.6/d*a,1/d,u*.6/d*c)}),l++}};u(e,t,n,t,0,-1,-1,0),u(n,t,n,r,1,0,0,-1),u(n,r,e,r,0,1,1,0),u(e,r,e,t,-1,0,0,1);for(let e=0;e<l;e++)for(let t=0;t+1<s;t++){let n=c+e*s+t,r=c+(e+1)%l*s+t;this.ix.push(n,r,r+1,n,r+1,n+1)}}mesh(e,t,n){let r=new St;if(r.setAttribute(`position`,new H(this.pos,3)),r.setAttribute(`uv`,new H(this.uv,2)),r.setIndex(this.ix),n){let e=new W(El),t=[];for(let n=0;n<this.wear.length;n+=2){let r=Math.min(1,Math.max(this.wear[n],this.wear[n+1])),i=n/2*3;t.push(e.r+(this.tint[i]-e.r)*r,e.g+(this.tint[i+1]-e.g)*r,e.b+(this.tint[i+2]-e.b)*r)}r.setAttribute(`color`,new H(t,3))}else r.setAttribute(`aWear`,new H(this.wear,2)),r.setAttribute(`aEarth`,new H(this.tint,3));r.setAttribute(`normal`,new H(this.nor,3));let i=new j(r,e);return i.name=t,i.receiveShadow=!0,i}},Nl=10,Pl=new W(1/.416,1/.296,1/.194),Fl=null,Il=null,Ll=()=>Fl||=an(`tex/withered_grass_diff_1k.webp`,!0,{anisotropy:4}).map,Rl=()=>(Il||(Il=new ne({vertexColors:!0,map:Ll(),color:Pl}),Il.userData.shared=!0),Il);function zl(e,t,n){let r=e.getAttribute(`uv`);for(let e=0;e<r.count;e++)r.setXY(e,r.getX(e)*t/Nl,r.getY(e)*n/Nl);return new ne({map:Ll(),color:new W(El).multiply(Pl)})}var Bl={sarsonA:{u0:.00391,v0:.72656,u1:.47266,v1:.9974,w:1.5,h:1.3},sarsonB:{u0:.48047,v0:.76823,u1:.94922,v1:.9974,w:1.5,h:1.1},wheatA:{u0:.00391,v0:.63802,u1:.48828,v1:.72135,w:1.4,h:.36},wheatB:{u0:.00391,v0:.51823,u1:.48828,v1:.63281,w:1.4,h:.5},clover:{u0:.49609,v0:.65885,u1:.87109,v1:.72135,w:1.2,h:.3},cane:{u0:.00391,v0:.10156,u1:.39453,v1:.51302,w:1.9,h:3},stubble:{u0:.49609,v0:.57031,u1:.93359,v1:.63281,w:1.4,h:.3},tuftA:{u0:.40234,v0:.39063,u1:.68359,v1:.51302,w:.95,h:.62},tuftB:{u0:.69141,v0:.41536,u1:.92578,v1:.51302,w:.8,h:.5}},Vl=1/0,Hl=0,Ul=!1,Wl=!1,Gl=null,Kl=[];function ql(e){e!==Vl&&(Vl=e,e===1/0&&Gl?.())}var Jl=()=>new Promise(e=>{let t=()=>{Gl===t&&(Gl=null),clearTimeout(n),e()};Gl=t;let n=setTimeout(t,100);typeof requestAnimationFrame==`function`&&requestAnimationFrame(t)});async function Yl(){for(Ul=!0;Kl.length;)for(Vl!==1/0&&(Wl=!0,await Jl(),Wl=!1),Hl=performance.now();Kl.length&&(Vl===1/0||performance.now()-Hl<Vl);){Kl.shift()();for(let e=0;e<4;e++)await Promise.resolve()}Ul=!1}function Xl(){return Vl===1/0&&!Kl.length||!Wl&&performance.now()-Hl<Vl?Promise.resolve():new Promise(e=>{Kl.push(e),Ul||Yl()})}var Zl={wheat:{tint:4611880,cover:.85,surf:`grass`,crop:`wheat`},wheatLate:{tint:5466673,cover:.55,surf:`grass`,crop:`young`},wheatFull:{tint:4349990,cover:.95,surf:`grass`,crop:`wheat`},young:{tint:6385722,cover:.2,surf:`grass`,crop:`young`},berseem:{tint:4878124,cover:.95,surf:`grass`,crop:`berseem`},sarson:{tint:9143340,cover:.85,surf:`grass`,crop:`sarson`},sarsonHalf:{tint:7764271,cover:.75,surf:`grass`,crop:`sarsonHalf`},sarsonBud:{tint:5663788,cover:.6,surf:`grass`,crop:`sarsonBud`},cane:{tint:4873258,cover:.5,surf:`grass`,crop:`cane`},plough:{tint:6179381,cover:0,surf:`furrows`},ploughWet:{tint:4601898,cover:0,surf:`furrows`},ploughDry:{tint:8021578,cover:0,surf:`furrows`},fallow:{tint:8747602,cover:0,surf:`dry`,crop:`fallow`},stubble:{tint:9207122,cover:0,surf:`dry`,crop:`stubble`}},Ql={wheat:[`wheat`,`wheat`,`wheatLate`,`wheatFull`],young:[`young`,`wheatLate`],berseem:[`berseem`],sarson:[`sarson`,`sarson`,`sarson`,`sarsonHalf`,`sarsonHalf`,`sarsonBud`],cane:[`cane`],plough:[`plough`,`ploughWet`,`ploughDry`],fallow:[`fallow`,`stubble`,`stubble`]},$l=(e,t)=>{let n=Math.sin((e.x0+Y.base)*12.9898+e.y0*78.233+t*37.719)*43758.5453;return n-Math.floor(n)},eu=e=>{let t=Ql[e.kind]??[`wheat`];return Zl[t[Math.floor($l(e,1)*t.length)]]},tu=e=>`(0.42 * ${e}(u * 0.83 + s) + 0.42 * ${e}(v * 0.97 + s * 1.7) + 0.3 * ${e}((u + v) * 2.1 + s * 3.1))`,nu=(e,t,n)=>.42*Math.sin(e*.83+n)+.42*Math.sin(t*.97+n*1.7)+.3*Math.sin((e+t)*2.1+n*3.1),ru=`smoothstep(1.05, 1.7, sin(u * 0.11 + s * 5.0) + sin(v * 0.17 + s * 2.3) + 0.5 * sin((u - v) * 0.31 + s))`,iu=(e,t,n)=>{let r=Math.min(1,Math.max(0,(Math.sin(e*.11+n*5)+Math.sin(t*.17+n*2.3)+.5*Math.sin((e-t)*.31+n)-1.05)/.65));return r*r*(3-2*r)},au=12.5,ou={grass:3.2,furrows:3.6,mud:3,dry:4},su=new Map,cu=null;function lu(e){let t=su.get(e);return t||(t=uu(e),su.set(e,t),t.catch(()=>su.delete(e))),t}function uu(e){return Promise.all([rn(`assets-4df53a2c/fields/${e}_diff.ktx2`),an(`fields/${e}_nor.webp`,!1).loaded]).then(([t,n])=>(t.wrapS=t.wrapT=me,t.anisotropy=8,t.userData.shared=!0,{map:t,nor:n,mean:du[e]}))}var du={grass:new G(.14997,.11387,.04536),furrows:new G(.1049,.0708,.03102),mud:new G(.10756,.09036,.06787),dry:new G(.2236,.18753,.13721)};function fu(e,t,n,r,i){let a=new at({vertexColors:!0,map:e.map,normalMap:e.nor,normalScale:new $e(n,n),roughness:t,metalness:0});return mo(a,{mean:e.mean,key:r,macro:i?.4:.22}),i&&pu(a,i),a}function pu(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n.call(e,r,i),r.uniforms.gSoil={value:t.map},r.uniforms.gSoilMean={value:t.mean},r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aEdge; attribute vec2 aCrop; varying vec4 vEdge; varying vec2 vCrop;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vEdge = aEdge; vCrop = aCrop;`),r.fragmentShader=r.fragmentShader.replace(`uniform vec3 ntMean;`,`uniform vec3 ntMean;
uniform sampler2D gSoil; uniform vec3 gSoilMean; varying vec4 vEdge; varying vec2 vCrop;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        {
          float u = vEdge.x; float v = vEdge.z; float s = vCrop.y; float cover = vCrop.x;
          vec2 fm = vMapUv * ${ou.grass.toFixed(1)}; float px = max(length(dFdx(fm)), length(dFdy(fm)));
          float row = mix(0.5 + 0.5 * cos(fm.x * 27.93), 0.5, smoothstep(0.05, 0.14, px));
          float pass = fm.x / 2.03; float thick = ntHash4(vec2(floor(pass), 3.0)).x;
          float seam = (1.0 - smoothstep(0.03, 0.10, abs(fract(pass) - 0.5) * -1.0 + 0.5)) * (1.0 - smoothstep(0.25, 0.9, px));
          float patchy = ntNoise(fm * vec2(0.11, 0.045) + 2.0) * 0.6 + ntNoise(fm * 0.33) * 0.4;
          float bare = clamp(0.10 + 0.34 * row + 0.20 * thick + 0.30 * seam + 1.1 * (patchy - 0.52), 0.0, 0.82) * (1.0 - 0.75 * cover);
          // towards the bund the crop gives out raggedly; thin places; the low borders between the watered strips
          float ed = min(min(vEdge.x, vEdge.y), min(vEdge.z, vEdge.w)) + ${tu(`sin`)}; bare = max(bare, 0.88 * (1.0 - smoothstep(0.5, 2.3, ed)));
          bare = max(bare, ${ru} * smoothstep(0.3, 0.7, patchy) * 0.6); float ky = abs(mod(u + 0.35 * sin(v * 0.21 + s), ${au.toFixed(1)}) - ${(au/2).toFixed(2)}); bare = max(bare, 0.75 * (1.0 - smoothstep(0.14, 0.42 + px, ky)) / (1.0 + px));
          vec3 sc = clamp((texture2D(gSoil, mat2(0.83, 0.56, -0.56, 0.83) * vMapUv * 1.31).rgb + texture2D(gSoil, mat2(0.42, -0.91, 0.91, 0.42) * vMapUv * 0.47).rgb) * 0.5 / max(gSoilMean, vec3(0.02)), 0.3, 2.0) * vec3(0.205, 0.145, 0.085);
          diffuseColor.rgb = mix(diffuseColor.rgb * (0.78 + 0.55 * patchy) * mix(vec3(1.10, 1.02, 0.80), vec3(0.94, 1.0, 1.0), ntNoise(vec2(u, v) * 0.045 + s * 9.0)), sc, bare); // yellower where it went hungry
        }`)}}function mu(e,t){let n=e.dry,r=new at({color:0xffffff,map:n.map,normalMap:n.nor,normalScale:new $e(.45,.45),roughness:.96,metalness:0});mo(r,{mean:n.mean,key:t?`turf`:`base-blend`,worldTile:4.6,macro:.3});let i=e=>new W(e),a=r.onBeforeCompile;return r.onBeforeCompile=(n,o)=>{a.call(r,n,o),Object.assign(n.uniforms,{gSoil:{value:e.mud.map},gSoilMean:{value:e.mud.mean},gGreen:{value:e.grass.map},gGreenMean:{value:e.grass.mean},gDryC:{value:i(7433278)},gSoilC:{value:i(8153675)},gGreenC:{value:i(5857332)}}),n.fragmentShader=n.fragmentShader.replace(`uniform vec3 ntMean;`,`uniform vec3 ntMean;
uniform sampler2D gSoil; uniform sampler2D gGreen; uniform vec3 gSoilMean, gGreenMean, gDryC, gSoilC, gGreenC;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        {
          vec2 w = vNtW.xz;
          float big = ntNoise(w * 0.021 + 11.0) * 0.6 + ntNoise(w * 0.083 + 4.0) * 0.4;
          float fine = ntNoise(w * 0.55) * 0.6 + ntNoise(w * 1.9 + 9.0) * 0.4;
          float nearRoad = 1.0 - smoothstep(14.0, 42.0, abs(w.y));
          float green = smoothstep(0.40, 0.62, big + (fine - 0.5) * 0.45);
          float soil = smoothstep(0.55, 0.70, ntNoise(w * 0.047 + 31.0) * 0.55 + fine * 0.45 + nearRoad * 0.1);
          // two reads of the clay scan, turned against each other and of sizes that never fall in step: one read alone showed its 3 m tile as rows of dots from the air
          vec2 w1 = mat2(0.83, 0.56, -0.56, 0.83) * w; vec2 w2 = mat2(0.42, -0.91, 0.91, 0.42) * w; vec3 clay = (texture2D(gSoil, w1 * 0.31).rgb * 0.5 + texture2D(gSoil, w2 * 0.137 + 0.4).rgb * 0.5) / max(gSoilMean, vec3(0.02));
          vec3 sc = clamp(clay, 0.3, 2.0) * gSoilC;
          // the second, eleven times coarser read of the same scan gives the grass clumps and thin places that still show at 40 m, where the fine one has averaged out
          vec3 gc = clamp(texture2D(gGreen, w * 0.27).rgb / max(gGreenMean, vec3(0.02)) * pow(texture2D(gGreen, w * 0.025 + 0.3).rgb / max(gGreenMean, vec3(0.02)), vec3(2.0)), 0.2, 2.4) * gGreenC;
          diffuseColor.rgb = pow(diffuseColor.rgb, vec3(0.45)) * mix(vec3(1.0), clamp(texture2D(gGreen, w.yx * 0.41 + 0.2).ggg / gGreenMean.g, 0.4, 1.8), 0.6) * gDryC; // the scan is cracked clay: under dry grass its cracks are only just seen, and the grass scan gives the blades
          diffuseColor.rgb = mix(diffuseColor.rgb, gc, green * (0.45 + 0.4 * fine));
          diffuseColor.rgb = mix(diffuseColor.rgb, sc, soil * 0.9);${t?hu:``}
        }`),t&&(n.uniforms.gPave={value:t},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aWear; attribute vec3 aEarth; varying vec2 vWear; varying vec3 vEarth;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWear = aWear; vEarth = aEarth;`),n.fragmentShader=n.fragmentShader.replace(`uniform vec3 ntMean;`,`uniform vec3 ntMean;
uniform sampler2D gPave; varying vec2 vWear; varying vec3 vEarth;`).replace(`mapN.xy *= normalScale;`,`mapN.xy *= normalScale * (1.0 - 0.45 * vWear.x) * (1.0 - 0.6 * vWear.y);`))},r}var hu=`
          float fray = (fine - 0.5) * 0.9 + (ntNoise(w * 0.31 + 5.0) - 0.5) * 0.8; float e = vWear.x;
          float trod = smoothstep(0.32, 0.62, e + fray * 4.0 * e * (1.0 - e));
          vec3 ec = clamp(clay, 0.3, 1.9) * vEarth * (0.62 + 0.24 * ntNoise(w * 0.12 + 2.0));
          diffuseColor.rgb = mix(diffuseColor.rgb, ec, trod);
          vec3 cc = texture2D(gPave, w * vec2(0.125, 0.25)).rgb / 0.483 * vEarth * 0.8;
          float dusty = smoothstep(0.45, 0.75, ntNoise(w * 0.24 + 8.0) * 0.6 + fine * 0.4);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(cc, ec, dusty * 0.6), smoothstep(0.35, 0.65, vWear.y));`,gu=null;function _u(){return gu??=Promise.all([Promise.all([`grass`,`mud`,`dry`].map(async e=>[e,await lu(e)])),an(`dest/concrete.webp`,!0).loaded]).then(([e,t])=>{let n=mu(Object.fromEntries(e),t);return n.name=`turf`,n.userData.shared=!0,n}).catch(e=>{throw gu=null,e})}var vu=[[10.75,-.03,.95],[11.7,-.14,.8],[13.2,-.17,.55],[14.8,-.18,.3],[18.2,-.47,0]],yu=[[-2.3,-.42,0],[-1.35,.08,.45],[-.85,.05,.95],[-.4,.1,.6],[0,.13,.2],[.4,.1,.6],[.85,.05,.95],[1.35,.08,.45],[2.3,-.42,0]],bu=e=>{for(let t=1;t<vu.length;t++){let n=vu[t-1],r=vu[t];if(e<=r[0])return n[1]+(r[1]-n[1])*Math.max(0,e-n[0])/(r[0]-n[0])}return-.45},xu=class{pos=[];col=[];uv=[];edge=[];crop=[];rect(e,t,n,r,i,a,o,s,c=0,l=0,u=0){let d=Math.cos(o),f=Math.sin(o);for(let[o,p]of[[e,t],[n,t],[n,r],[e,t],[n,r],[e,r]])this.pos.push(o,i,-p),this.col.push(a.r,a.g,a.b),this.edge.push(o-e,n-o,p-t,r-p),this.crop.push(l,u),this.uv.push((o*d-p*f)/s+c,(o*f+p*d)/s)}mesh(e,t){let n=new St;n.setAttribute(`aEdge`,new H(this.edge,4)),n.setAttribute(`aCrop`,new H(this.crop,2)),n.setAttribute(`position`,new H(this.pos,3)),n.setAttribute(`color`,new H(this.col,3)),n.setAttribute(`uv`,new H(this.uv,2));let r=new Float32Array(this.pos.length);for(let e=1;e<r.length;e+=3)r[e]=1;n.setAttribute(`normal`,new K(r,3));let i=new j(n,e);return i.receiveShadow=!0,i.name=t,i}},Su=80,Cu=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches?.6:1,wu=250,Tu=[55,200,.4],Eu=e=>{let t=Math.min(1,Math.max(0,(e-Tu[0])/(Tu[1]-Tu[0])));return 1-(1-Tu[2])*t},Du=e=>e*.6180339887%1,Ou={wheat:{cards:[`wheatB`,`wheatB`,`wheatA`],dens:[[15,1.7],[38,1.25],[62,.6],[95,.18]],scale:[.72,1.05],gain:[[2.7,1.95,1.6],[3.3,2.3,1.9]],wide:.75,grow:.35},young:{cards:[`wheatA`],dens:[[15,1.6],[38,1.15],[62,.55],[95,.16]],scale:[.55,.85],gain:[[3.1,2.2,1.9],[3.7,2.6,2.2]],wide:.75,grow:.35},berseem:{cards:[`clover`],dens:[[15,1.7],[38,1.2],[62,.5],[95,.16]],scale:[.7,1.1],gain:[[1.25,1.25,.95],[1.5,1.5,1.05]],grow:.3},sarson:{cards:[`sarsonA`,`sarsonA`,`sarsonA`,`sarsonB`],dens:[[15,1.65],[38,1.1],[62,.52],[95,.2]],scale:[.62,.98],gain:[[1.1,1,.9],[1.35,1.2,1]],wide:.72,grow:.3},sarsonHalf:{cards:[`sarsonB`,`sarsonA`,`sarsonB`],dens:[[15,1.65],[38,1.1],[62,.52],[95,.18]],scale:[.58,.92],gain:[[1.05,.98,.95],[1.3,1.15,1]],wide:.72,grow:.3},sarsonBud:{cards:[`sarsonB`],dens:[[15,1.8],[38,1.2],[62,.52],[95,.18]],scale:[.42,.7],gain:[[.95,.92,.95],[1.15,1.05,1]],wide:.72,grow:.3},cane:{cards:[`cane`],dens:[[15,.42],[38,.36],[62,.28],[95,.18]],scale:[.78,1.05],gain:[[1.25,1.2,1],[1.5,1.4,1.1]],grow:.15},stubble:{cards:[`stubble`,`stubble`,`tuftA`],dens:[[15,.75],[38,.5],[62,.2]],scale:[.6,1],gain:[[1.7,1.62,1.4],[2.1,1.98,1.65]]},fallow:{cards:[`tuftA`,`tuftB`,`stubble`],dens:[[15,.32],[38,.22],[62,.1]],scale:[.6,1.05],gain:[[1.15,1.1,.95],[1.5,1.4,1.1]]}},ku=[`tuftA`,`tuftB`,`tuftB`,`wheatA`];function Au(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let r=e[n-1],i=e[n];return r[1]+(i[1]-r[1])*(t-r[0])/(i[0]-r[0])}return 0}function ju(){let e=[0,1,2].map(e=>new Ne(1,1).translate(0,.5,0).rotateX(.3).translate(0,0,.05).rotateY(e*Math.PI*2/3)),t=yn(e);return e.forEach(e=>e.dispose()),t}function Mu(){let e=new Se(new Uint8Array([255,255,255,255]),1,1);return e.needsUpdate=!0,[void 0,{far:1,thin:0}].map(t=>{let n=new Ne;n.setAttribute(`aRect`,new L(new Float32Array(4),4)),n.setAttribute(`aRank`,new L(new Float32Array(1),1));let r=new U(n,Nu(e,{time:{value:0}},t),1);return r.setColorAt(0,new W),r.receiveShadow=!0,r.castShadow=!1,r.userData.shadowSet=!0,r})}function Nu(e,t,n){let r=new at({map:e,alphaTest:.5,side:2,roughness:1,metalness:0,alphaToCoverage:!n});return r.onBeforeCompile=e=>{e.uniforms.uTime=t.time,e.uniforms.uFade={value:new $e(wu*.8,wu)},n&&e.uniforms.uFade.value.set(n.far*.8,n.far),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aRect;
attribute float aRank;
uniform float uTime;
uniform vec2 uFade;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
        vMapUv = vec2(mix(aRect.x, aRect.z, uv.x), mix(aRect.y, aRect.w, uv.y));`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vec3 ip = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz;
          float away = distance(ip, cameraPosition);
          float fade = 1.0 - smoothstep(uFade.x, uFade.y, away${n?` + ${n.thin.toFixed(1)} * aRank`:``});
          ${n?``:`float share = 1.0 - ${(1-Tu[2]).toFixed(2)} * clamp((away - ${Tu[0].toFixed(1)}) / ${(Tu[1]-Tu[0]).toFixed(1)}, 0.0, 1.0);
          transformed.xz *= 1.0 / sqrt(share); fade *= clamp((share - aRank) * 16.0 + step(1.0, share), 0.0, 1.0);`}
          // wind: the tip of a plant (position.y is 0 at the ground, 1 at the top) leans and flutters; phase runs along the field
          float h = position.y;
          float ph = ip.x * 0.21 + ip.z * 0.17;
          float gust = 0.5 + 0.5 * sin(uTime * 0.62 - ip.x * 0.043 - ip.z * 0.031 + sin(ip.x * 0.017 + uTime * 0.13)); gust = 0.45 + 0.95 * gust * gust; // a breath of wind that crosses the field
          float lean = (sin(uTime * 1.3 + ph) * 0.07 + sin(uTime * 2.9 + ph * 1.7) * 0.03) * gust;
          transformed.x += lean * h * h;
          transformed.z += sin(uTime * 1.1 + ph * 0.8) * 0.04 * h * h;
          transformed *= fade;
        }`),e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
        { vec3 wp = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz; vec3 dir = wp - cameraPosition; float base = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).y + 0.1;
          float t = dir.y < -0.01 ? clamp((base - cameraPosition.y) / dir.y, 1.0, 1.5) : 1.0;
          vec4 gp = projectionMatrix * viewMatrix * vec4(cameraPosition + dir * mix(1.0, t, ${n?`0.55`:`0.7`}), 1.0); gl_Position.z = gp.z / gp.w * gl_Position.w; }`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
        { vec2 tc = vMapUv * vec2(textureSize(map, 0)); vec2 tx = dFdx(tc); vec2 ty = dFdy(tc); diffuseColor.a *= 1.0 + ${n?`0.14`:`0.05`} * max(0.0, 0.5 * log2(max(max(dot(tx, tx), dot(ty, ty)), 1.0))); }`),n||(e.fragmentShader=e.fragmentShader.replace(`#include <alphatest_fragment>`,`if (diffuseColor.a < 0.12) discard;`)),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
      // plants are lit as soft foliage: the normal leans toward the sky whichever side of the card we see
      normal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.75));`)},r.customProgramCacheKey=()=>n?`verge-cards`:`fields-cards`,r}var Pu=class{group=new q;chunks=[];uniforms={time:{value:0}};constructor(e,t){let n=ju(),r=Nu(e,this.uniforms),i=new Map;for(let e of t){let t=Yt(e.x,Su);(i.get(t)??i.set(t,[]).get(t)).push(e)}let a=new F,o=new W;for(let[e,t]of i){let i=new Float32Array(t.length*4),s=t.map((e,t)=>({it:e,r:Du(t)})).sort((e,t)=>e.r-t.r),c=s.map(e=>e.it),l=new U(n.clone(),r,c.length);c.forEach((e,t)=>{let n=Bl[e.card];a.position.set(e.x,e.y,e.z),a.rotation.set(0,e.yaw,0),a.scale.set(n.w*e.sw,n.h*e.sh,n.w*e.sw),a.updateMatrix(),l.setMatrixAt(t,a.matrix),l.setColorAt(t,o.setRGB(e.r,e.g,e.b)),i.set([n.u0,n.v0,n.u1,n.v1],t*4)}),l.geometry.setAttribute(`aRect`,new L(i,4)),l.geometry.setAttribute(`aRank`,new L(Float32Array.from(s,e=>e.r),1)),l.instanceMatrix.needsUpdate=!0,l.computeBoundingSphere(),l.castShadow=!1,l.receiveShadow=!1,l.userData.shadowSet=!0,l.name=`crops-`+e,ys(l),this.group.add(l),this.chunks.push({mesh:l,x0:e*Su-60,x1:(e+1)*Su-60,n:c.length})}n.dispose()}tick(e,t){this.uniforms.time.value=e;let n=t.position.x;for(let e of this.chunks){let t=Math.abs(n-Math.min(Math.max(n,e.x0),e.x1));e.mesh.visible=t<255,e.mesh.count=Math.min(e.n,Math.ceil(e.n*Eu(t-5))+1)}}};function Fu(e,t,n){let r=[],i=.72;for(let n of e){let e=Ou[eu(n).crop??``],a=Math.min(Math.abs(n.y0),Math.abs(n.y1)),o=$l(n,2)*40,s=.92+.16*$l(n,3);if(e&&a<95){let a=Math.max(n.y0,-95),c=Math.min(n.y1,95);for(let l=n.x0+.5;l<n.x1-.5;l+=i)for(let u=a+.5;u<c-.5;u+=i){let a=Math.abs(u),c=Au(e.dens,a),d=l-n.x0,f=u-n.y0,p=Math.min(d,n.x1-l,f,n.y1-u)+nu(d,f,o),m=Math.min(1,Math.max(0,(p-.3)/2.2)),h=iu(d,f,o);if(v(t)>c*Cu*i*i*(.3+.7*m)*(1-.6*h))continue;let _=l+g(t,-.36,i/2),y=u+g(t,-.36,i/2);if(y<n.y0+.3||y>n.y1-.3||_<n.x0+.3||_>n.x1-.3)continue;let b=((_-n.x0+.35*Math.sin((y-n.y0)*.21+o))%au+au)%au;if(Math.abs(b-au/2)<.4&&n.kind!==`cane`)continue;let x=1+(a-15)/60*(e.grow??.8),S=g(t,e.scale[0],e.scale[1])*x*s*(.7+.3*m)*(1-.25*h),C=e.gain[Math.floor(v(t)*e.gain.length)],w=v(t),T=1+.16*h;r.push({x:_,y:-.22,z:-y,yaw:v(t)*Math.PI*2,card:e.cards[Math.floor(v(t)*e.cards.length)],sw:S*(e.wide??1),sh:S*g(t,.85,1.15),r:C[0]*(.86+w*.24)*T,g:C[1]*(.86+w*.24),b:C[2]*(.86+w*.24)})}}if(a<70){let e=(e,n,i,a,o,s)=>{let c=Math.hypot(i-e,a-n);for(let l=0;l<c;l+=1.5){if(v(t)<.42)continue;let u=(l+g(t,0,1.5))/c,d=g(t,-.35,1.2),f=e+(i-e)*u+o*d,p=n+(a-n)*u+s*d;if(Math.abs(p)<14.4)continue;let m=g(t,.45,1),h=v(t);r.push({x:f,y:d>.9?-.3:-.12,z:-p,yaw:v(t)*Math.PI*2,card:ku[Math.floor(v(t)*ku.length)],sw:m,sh:m*g(t,.8,1.3),r:1.3+h*.35,g:1.3+h*.12,b:1.05})}};e(n.x0,n.y0,n.x1,n.y0,0,-1),e(n.x0,n.y1,n.x1,n.y1,0,1),e(n.x0,n.y0,n.x0,n.y1,-1,0),e(n.x1,n.y0,n.x1,n.y1,1,0)}}for(let e=2,r=hn(20);e>0;e--,r=hn(20))for(;r<zt(40);r+=1.1)for(let i=0;i<3;i++){if(v(t)<.45)continue;let i=r+v(t)*1.1,a=g(t,11.5,16);if(n(i,e===2?a:-a))for(let e=0;e<5;e++)v(t)}return r}var Iu=`hay_toori.glb`;function Lu(e,t){let n=[];for(let r of e){if(Math.min(Math.abs(r.y0),Math.abs(r.y1))>70||r.x1-r.x0<14||v(t)>.2)continue;let e=g(t,r.x0+3,r.x1-3),i=r.y0>0?r.y0-.2:r.y1+.2;Math.abs(i)<16.5||(n.push({x:e,z:-i,yaw:v(t)*Math.PI*2,s:g(t,.4,.52)}),v(t)<.45&&n.push({x:e+g(t,3.4,4.6),z:-i+g(t,-.8,.8),yaw:v(t)*Math.PI*2,s:g(t,.36,.48)}))}return n}async function Ru(e,t){await jt();let n=await xl(`assets-4df53a2c/fields/${Iu}`);n.updateMatrixWorld(!0);let r=new vt().setFromObject(n,!0),i=r.getCenter(new G),a=new Map;n.traverse(e=>{let t=e;if(!t.isMesh)return;let n=t.geometry.clone().applyMatrix4(t.matrixWorld).translate(-i.x,-r.min.y,-i.z);(a.get(t.material)??a.set(t.material,[]).get(t.material)).push(n)});let o=new q;o.name=`toori`;let s=new F,c=new Map;for(let t of e){let e=Yt(t.x,640);(c.get(e)??c.set(e,[]).get(e)).push(t)}for(let[e,n]of a){let r=yn(n,!1);n.forEach(e=>e.dispose());for(let n of c.values()){let i=new U(r,e,n.length),a=new vt;n.forEach((e,t)=>{s.position.set(e.x,0,e.z),s.rotation.set(0,e.yaw,0),s.scale.setScalar(e.s),s.updateMatrix(),i.setMatrixAt(t,s.matrix),a.expandByPoint(s.position)}),a.expandByScalar(8),i.castShadow=!1,i.userData.shadowSet=!0,i.receiveShadow=!1,i.computeBoundingSphere(),o.add(i),t.add(i,a,Fs(!1))}}return o}var zu=[`wheat`,`wheat`,`sarson`,`plough`,`fallow`,`young`,`berseem`];function Bu(e,t,n){let r=[],i=(t,n,r,i)=>e.some(e=>!(e.x1+1<t||e.x0-1>r||e.y1+1<n||e.y0-1>i));for(let e of[1,-1])for(let[a,o,s]of[[15.6,40,0],[40,68,1],[68,105,2]])for(let c=hn(160);c<zt(260)-(Y.whole?0:29);c+=30){let l=c+1.2,u=c+28.8,d=Math.min(e*(a+(s?1.2:0)),e*(o-1.2)),f=Math.max(e*(a+(s?1.2:0)),e*(o-1.2));!i(l,d,u,f)&&n(l,d,u,f)&&r.push({x0:l,y0:d,x1:u,y1:f,kind:zu[Math.floor(v(t)*zu.length)],ang:v(t)<.5?0:Math.PI/2,band:s})}return r}function Vu(e,t){let n=e.geometry.getAttribute(`color`),r=e.geometry.getAttribute(`uv`),i=new W,a=new Ml;return n.count===t.length*6?(t.forEach((e,t)=>{i.set(eu(e).tint).offsetHSL(($l(e,4)-.5)*.03,($l(e,5)-.5)*.08,($l(e,6)-.5)*.06+.045);for(let a=t*6;a<t*6+6;a++)n.setXYZ(a,i.r,i.g,i.b),r.setXY(a,r.getX(a)*1.9+$l(e,7),r.getY(a)*1.1+$l(e,8));e.band<4&&a.bund(e.x0,e.y0,e.x1,e.y1,0,0xa0906c)}),e.material.dispose(),e.material=Rl(),a.empty?null:a.mesh(Rl(),`bunds`,!0)):null}function Hu(t,n,r,i,a){let o=new q;o.name=`fields-real`;let s=m(90210+Y.seed),c=[...t,...Bu(t,s,a)],l=!1,u=null,d=new Rs(Ps(!1));o.userData.ready=(async()=>{try{let t=[`grass`,`furrows`,`mud`,`dry`],a=Object.fromEntries(await Promise.all(t.map(async e=>[e,await lu(e)])));if(l)return;let f={grass:fu(a.grass,.95,.9,`grass`,a.mud),furrows:fu(a.furrows,.92,1,`furrows`),dry:fu(a.dry,.97,.8,`dry`)},p={grass:new xu,furrows:new xu,mud:new xu,dry:new xu},m=new Ml,h=new Map,_=new W;for(let e of c){let t=eu(e),n=t.surf,r=Yt((e.x0+e.x1)/2,800),i=h.get(r)??h.set(r,new Ml).get(r);_.set(t.tint),_.offsetHSL(g(s,-.014,.014),g(s,-.05,.05),g(s,-.04,.04)),p[n].rect(e.x0,e.y0,e.x1,e.y1,-.2,_,e.ang,ou[n],v(s),t.cover,$l(e,2)*40);let a=new W(8680783).offsetHSL(g(s,-.01,.01),0,g(s,-.04,.04)).getHex();if(i.bund(e.x0,e.y0,e.x1,e.y1,e.band<2?5:e.band<3?9:0,a),e.band===0&&v(s)<.1&&e.x0>0){let t=e.y0>0;i.lane(e.x0-1.2,t?13.2:-13.2,e.x0-1.2,t?e.y1:e.y0,yu,9141082)}}for(let t of[1,-1])for(let[n,r]of Y.structures.length?e([[hn(25),zt(40)]],Y.structures.map(e=>[e.s0,e.s1])):[[hn(25),zt(40)]])m.strip(n,r,t,vu,0x9c8a6a);let y=[];for(let e of t){let t=f[e];t&&p[e].pos.length&&y.push(p[e].mesh(t,`fields-`+e))}let b=await _u();for(let e of h.values())y.push(e.mesh(b,`bunds`,!1));m.empty||y.push(m.mesh(b,`verge`,!1));for(let e of y)o.add(e);n.visible=!1,(Y.whole||!r.userData.based)&&(r.material=mu(a),r.userData.based=!0),cu??=jt().then(()=>an(`fields/crops.webp`,!0,{repeat:!1,anisotropy:4}).loaded);let x=await cu,S=async()=>{Y.whole||await Xl()};if(await S(),l)return;let C=Fu(c,s,i);if(await S(),l)return;u=new Pu(x,C),o.add(u.group),console.info(`fields: plant cards`,C.length),await Ru(Lu(c,s),d).then(e=>{l||o.add(e)}).catch(e=>console.warn(`fields: toori stacks did not load`,e))}catch(e){console.warn(`fields: assets did not load, keeping the painted fields`,e)}})();let f=(e,t)=>{u?.tick(e,t),d.tick(t)};return o.userData.dispose=()=>{l=!0},{group:o,tick:f,cells:c}}var Uu=640,Wu=24,Gu=e=>e.id===`beas`?.7:.5,Ku=.35,qu=(12-Ku)/9,Ju=(12+Ku)/2,Yu=7.15,Xu=e=>(e.userData.shared=!0,e),Zu=new Map,Qu=(e,t)=>{let n=Zu.get(e);return n||Zu.set(e,n=Xu(t())),n};function $u(e,t,n){let r=an(`tex/${e}.webp`,t).map;return r.repeat.set(1/n,1/n),r}var ed=e=>({polygonOffset:!0,polygonOffsetFactor:-e,polygonOffsetUnits:-e}),td=[];function nd(e,t,n,r){let i=[],a=[],o=[],s=t.length;for(let o of e)for(let e of t){let t=r?r(o,e):o;i.push(t,n(o,e),-e),a.push(t,e)}for(let t=0;t+1<e.length;t++)for(let e=0;e+1<s;e++){let n=t*s+e,r=n+s;o.push(n,r,r+1,n,r+1,n+1)}let c=new St;return c.setAttribute(`position`,new H(i,3)),c.setAttribute(`uv`,new H(a,2)),c.setIndex(o),c.computeVertexNormals(),c}var rd=(e,t,n)=>{let r=Math.max(1,Math.ceil((t-e)/n));return Array.from({length:r+1},(n,i)=>e+(t-e)*i/r)},id=.7,ad=-.47000000000000003,od=12.6,sd=e=>{let t=Math.max(.02,e-ad),n=Math.min(id,t),r=2*(t-n);return{t:n,d0:r,run:r+4*n}},cd=(e,t)=>{let{t:n,d0:r,run:i}=sd(e);if(t<=r)return e-t/2;let a=Math.max(0,1-(t-r)/(i-r));return ad+n*a*a};function ld(e,t){for(let n of Y.structures)if(e>n.s0&&e<n.s1)return e>n.spans[0]-.5&&e<n.spans[1]+.5?null:t<=od?-.07:cd(Mt([n],e)-.07,t-od)-Ft([n],e,t);return 0}function ud(e,t){let n=[[e.s0,e.spans[0]],[e.spans[1],e.s1]].map(([e,t])=>[Math.max(e,Y.start),Math.min(t,Y.end)]).filter(([e,t])=>t-e>.05);if(!n.length)return null;let r=[],i=[],a=[];for(let[t,o]of n){let n=rd(t,o,4),s=r.length/3;for(let t of n){let n=Mt([e],t)-.07,{d0:i,run:o}=sd(n),s=o-i,c=[0,Math.min(1.1,i/3),i/2,i,i+s*.25,i+s*.5,i+s*.75,o],l=[.85,.45,.12,0,0,0,0,0];for(let e=0;e<16;e++){let i=e<8?7-e:e-8;r.push(t,cd(n,c[i]),-(e<8?-1:1)*(od+c[i])),a.push(l[i],0)}}for(let e=0;e+1<n.length;e++)for(let t=0;t+1<16;t++){let n=s+e*16+t,r=n+16;i.push(n,r,r+1,n,r+1,n+1)}}for(let[t,n]of[[e.spans[0],1],[e.spans[1],-1]]){if(t<Y.start||t>Y.end)continue;let o=gd(e,t)-.07,{run:s}=sd(o),c=s/2*1.5,l=od,u=r.length/3,d=[...rd(-l-s,-l,1.5),...rd(-l,l,6),...rd(l,l+s,1.5)],f=rd(0,c,1.2),p=d.length;for(let e of f)d.forEach((i,c)=>{let u=c>rd(-l-s,-l,1.5).length-1&&Math.abs(i)<=l&&c<p-rd(l,l+s,1.5).length,d=Math.max(0,Math.abs(i)-l),f=u?Math.min(o-It-.1,cd(o,e/1.5*2)):cd(o,Math.hypot(e/1.5*2,d));r.push(t+n*e,Math.max(ad,f),-i),a.push(u?.95:.2*Math.max(0,1-d/3),0)});for(let e=0;e+1<f.length;e++)for(let t=0;t+1<p;t++){let r=u+e*p+t,a=r+p;n>0?i.push(r,a,a+1,r,a+1,r+1):i.push(r,a+1,a,r,r+1,a+1)}}let o=new St;o.setAttribute(`position`,new H(r,3)),o.setIndex(i),o.computeVertexNormals();let s=r.length/3,c=[],l=[],u=[],d=new W(El),f=new W(0x9c8a6a);for(let e=0;e<s;e++){c.push(r[e*3]/10,-r[e*3+2]/10);let t=d.clone().lerp(f,a[e*2]);l.push(t.r,t.g,t.b),u.push(f.r,f.g,f.b)}o.setAttribute(`uv`,new H(c,2)),o.setAttribute(`color`,new H(l,3)),t||(o.setAttribute(`aWear`,new H(a,2)),o.setAttribute(`aEarth`,new H(u,3)));let p=new j(o,Rl());return p.name=`bank`,p}function dd(e,t){let n=(e.spans[0]+e.spans[1])/2,r=(e.spans[1]-e.spans[0])/2,i=rd(-640,Uu,16),a=e=>Math.min(1,Math.max(0,(Math.abs(e)-30)/200))*(26*Math.sin(e/118+o)+11*Math.sin(e/47+o*2)),o=e.id===`beas`?2.6:0,s=new j(nd(rd(n-r-Wu,n+r+Wu,40),i,()=>-.4,(e,t)=>e+a(t)+5*Math.sin(t/23+e)),Qu(`sand`+t,()=>new ne({map:$u(`coast_sand_01_diff_1k`,!0,9),normalMap:t?null:$u(`coast_sand_01_nor_gl_1k`,!1,9),color:new W(1.9,1.86,1.74),...ed(1)}))),c=r*Gu(e),l=nd(rd(n-c,n+c,30),i,()=>-.35,(e,t)=>e+a(t)*1.1+4*Math.sin(t/31+(e>n?2:0))),u=new j(l,Qu(`water`+t,()=>{if(t)return new ne({color:8226936,...ed(2)});let e=$u(`waternormals`,!1,14);return td.push(e),new at({color:5595215,roughness:.16,metalness:0,normalMap:e,normalScale:new $e(.35,.35),...ed(2)})}));return s.name=`river-bed`,u.name=`river`,[s,u]}function fd(e){let t=Pt(e),n=nd([t-5.5,t+5.5],rd(-240,240,24),()=>-.39),r=n.getAttribute(`uv`);for(let e=0;e<r.count;e++)r.setXY(e,r.getX(e)/12,r.getY(e)/12);let i=new j(n,Qu(`street`,()=>new ne({map:on(`asphalt`,js),...ed(2)})));return i.name=`ribbons`,i}var pd=new Map;function md(e){let t=pd.get(e);return t||pd.set(e,t=xl(`assets-4df53a2c/models/world/${e}.glb`).then(t=>{let n=[];return t.updateMatrixWorld(!0),t.traverse(t=>{let r=t;if(!r.isMesh)return;let i=new St;for(let[e,t]of Object.entries(r.geometry.attributes)){let n=new Float32Array(t.count*t.itemSize);for(let e=0;e<t.count;e++)for(let r=0;r<t.itemSize;r++)n[e*t.itemSize+r]=t.getComponent(e,r);i.setAttribute(e,new K(n,t.itemSize))}i.setIndex(r.geometry.index),i.applyMatrix4(r.matrixWorld),i.deleteAttribute(`normal`);let a=vn(i,.7);a.userData.shared=!0;let o=Xu((Array.isArray(r.material)?r.material[0]:r.material).clone());o.metalness=0,o.roughness=Math.max(.75,o.roughness);for(let e of[o.map,o.normalMap,o.roughnessMap,o.aoMap])e&&(e.userData.shared=!0);e===`bridge-span`&&cn(o),n.push({geo:a,mat:o})}),n})),t}async function hd(e,t){let[n,r,i]=await Promise.all([md(`bridge-span`),md(`bridge-pier`),md(`bridge-cap`),sn()]),a=new F,o=[],s=[],c=[];for(let e of t){let t=Math.round((e.spans[1]-e.spans[0])/26);for(let n of[1,-1]){for(let r=0;r<t;r++){let t=e.spans[0]+r*26,i=gd(e,t),s=gd(e,t+26),c=Math.min(0,gd(e,t+13)-(i+s)/2);a.position.set(n>0?t:t+26,(n>0?i:s)+c-It-.05,-n*Ju),a.rotation.set(0,n>0?0:Math.PI,0),a.rotateZ(n*Math.atan((s-i)/26)),a.scale.set(1.002,1,qu),a.updateMatrix(),o.push(a.matrix.clone())}for(let r=0;r<=t;r++){let i=e.spans[0]+r*26,o=gd(e,i);a.rotation.set(0,(r*2+(n>0?0:1))%3==0?Math.PI:0,0),a.position.set(i,o-It-Yu,-n*Ju),a.scale.set(1.1,1,1.55),a.updateMatrix(),s.push(a.matrix.clone()),r>0&&r<t&&(a.position.set(i,-.8,-n*Ju),a.scale.set(1,1,1.1),a.updateMatrix(),c.push(a.matrix.clone()))}}}let l=[],u=(t,n,r,i)=>{for(let a of t){let t=new U(a.geo,a.mat,n.length);n.forEach((e,r)=>{t.setMatrixAt(r,e);let i=.86+.14*Math.abs(Math.sin(r*12.9898+n.length));t.setColorAt(r,new W(i,i,i*.98))}),t.name=r,t.receiveShadow=!0,t.userData.low=i,t.computeBoundingSphere(),e.add(t),l.push(fo.solid(e,t,a.geo,a.mat,1400,!0))}};u(n,o,`deck`,!0),u(r,s,`pier`,!0),u(i,c,`footing`,!0),e.userData.deckTick=e=>{for(let t of l)t.tick(e)}}var gd=(e,t)=>Mt([{...e,spans:[1e9,1e9]}],t);function _d(e,t){let n=[],r=[];for(let i of Y.structures){let a=ud(i,t),o=t=>{t.receiveShadow=!0,t.userData.low=!0,e.add(t)};a&&(o(a),r.push(a)),i.spans[0]<Y.start||i.spans[0]>=Y.end||(n.push(i),i.kind===`river`?dd(i,t).forEach(o):o(fd(i)))}let i=r.length&&!t?_u().then(e=>{for(let t of r)t.material=e}).catch(e=>{console.warn(`ground scans did not load`,e)}):Promise.resolve();return Promise.all([i,n.length?hd(e,n).catch(e=>{console.warn(`bridge models did not load`,e)}):void 0]).then(()=>void 0)}function vd(e){for(let t of td)t.offset.set(e*.008,e*.021)}var yd=e=>e.kind===`river`?(e.spans[1]-e.spans[0])/2*Gu(e)+6:9,bd=()=>Y.structures.flatMap(e=>{let t=Pt(e);return[[e.s0,-30,e.s1,30],e.kind===`river`?[e.spans[0]-Wu-44,-650,e.spans[1]+Wu+44,650]:[t-9,-242,t+9,242]]}),xd=e=>{for(let{spans:[t,n]}of Y.structures)if(e>t-2&&e<n+12)return n+12;return e},Sd=(e,t)=>{let n=[[e,t]];for(let{spans:[e,t]}of Y.structures)n=n.flatMap(([n,r])=>t<=n||e>=r?[[n,r]]:[[n,e],[t,r]].filter(([e,t])=>t-e>.5));return n},Cd=.74,wd=10,Td=2.4,Ed=.62/.82,Dd=.95/1.17,Od=48,kd=1.1,Ad=()=>[...Y.fobs.map(e=>[e-Od,e+Od]),...Y.toll===null?[]:[[gn.zone[0],gn.zone[1]]]],jd=e=>Ad().some(([t,n])=>e>t&&e<n),Md=()=>[...Y.fobs,...Y.toll===null?[]:[gn.x-gn.colDx,gn.x+gn.colDx]],Nd=(e,t)=>t.reduce((e,[t,n])=>e.flatMap(([e,r])=>n<=e||t>=r?[[e,r]]:[[e,t],[n,r]].filter(([e,t])=>t-e>1)),e);function Pd(){let e=Sd(Y.start,Y.end),t=Ad();for(let[n,r]of Nd(e,t))Yd(`midrail`,n,r,-.74,Math.PI,wd),Yd(`midrail`,n,r,Cd,0,wd);let n=Nd(e,Nd(e,t));for(let[e,t]of Nd(n,Md().map(e=>[e-kd,e+kd])))Yd(`midwall`,e,t,0,0,Td,Dd,Ed)}var Fd=1.3;function Id(e,t){return e.flatMap(e=>{let n=e.t<.5?-1:1,r={...e,z:n*(.2+.5*Math.abs(e.z)),sy:e.sy*Fd};return[r,{x:e.x+(t?1.1:.6),z:-r.z,yaw:e.yaw+2.1,sx:e.sx*(.9+.25*e.t),sy:e.sy*Fd*(1.08-.2*e.t),v:(e.v+1)%3,t:e.t*7.3%1}]})}var Ld={at:[],version:0};function Rd(e){e.length===Ld.at.length&&e.every((e,t)=>Math.abs(e.x-Ld.at[t].x)<.01&&Math.abs(-e.y-Ld.at[t].z)<.01)||(Ld.at=e.map(e=>({x:e.x,z:-e.y})),Ld.version++)}var zd=new B,Bd=new G,Vd=class{book;half;seen=0;out=new Map;constructor(e,t=5.5){this.book=e,this.half=t}tick(){if(this.seen===Ld.version)return;this.seen=Ld.version;let e=this.book;for(let[t,n]of this.out)e.setMatrixAt(t,n);let t=this.out.size>0;if(this.out.clear(),e.updateWorldMatrix(!0,!1),Ld.at.length)for(let t=0;t<e.count;t++)e.getMatrixAt(t,zd),Bd.setFromMatrixPosition(zd).applyMatrix4(e.matrixWorld),Ld.at.some(e=>Math.hypot(e.x-Bd.x,e.z-Bd.z)<this.half)&&(this.out.set(t,zd.clone()),e.setMatrixAt(t,zd.clone().scale(new G(0,0,0))));(t||this.out.size)&&(e.instanceMatrix.needsUpdate=!0)}},Hd=320,Ud=-60,Wd=12,Gd={fob:{url:`assets-4df53a2c/models/furniture/fob.glb`},pole:{url:`assets-4df53a2c/models/furniture/pole.glb`},transformer:{url:`assets-4df53a2c/models/furniture/transformer.glb`},milestone:{url:`assets-4df53a2c/models/furniture/milestone.glb`},kerb:{url:`assets-4df53a2c/models/furniture/kerb.glb`},cone:{url:`assets-4df53a2c/models/furniture/cone.glb`},barrier:{url:`assets-4df53a2c/models/furniture/barrier.glb`},rail:{url:`assets-4df53a2c/models/furniture/rail.glb`,low:`assets-4df53a2c/models/furniture/rail-low.glb`},midrail:{url:`assets-4df53a2c/models/furniture/rail.glb`,low:`assets-4df53a2c/models/furniture/rail-low.glb`},midwall:{url:`assets-4df53a2c/models/furniture/barrier.glb`}},Kd=[];function qd(){Kd=[]}function Jd(e,t,n,r,i=0,a=1,o=1,s=1,c){Kd.push({kind:e,x:t,y:n,z:r,yaw:i,sx:a,sy:o,sz:s,tint:c})}function Yd(e,t,n,r,i,a,o=1,s=1){let c=Math.max(1,Math.round((n-t)/a)),l=(n-t)/c;for(let n=0;n<c;n++)Jd(e,t+(n+.5)*l,0,r,i,l/a,o,s)}function Xd(e){let t=e.clone();for(let e of Object.keys(t.attributes)){let n=t.getAttribute(e);if(!n.isInterleavedBufferAttribute&&n.array instanceof Float32Array)continue;let r=new Float32Array(n.count*n.itemSize);for(let e=0;e<n.count;e++)for(let t=0;t<n.itemSize;t++)r[e*n.itemSize+t]=t===0?n.getX(e):t===1?n.getY(e):t===2?n.getZ(e):n.getW(e);t.setAttribute(e,new K(r,n.itemSize))}return t}var Zd=null,Qd=()=>Zd||={value:an(`tex/paint_wear.webp`,!1).map};function $d(e,t,n,r=!0,i=``){e.flatShading=r,e.roughness=.9,e.metalness=0,e.onBeforeCompile=e=>{e.uniforms.scan=Qd(),i&&(e.uniforms.wearMap=fn()),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSp; varying vec3 vSx; varying vec2 vSo;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vSx = position; vSp = position; vSo = vec2(0.0);
        #ifdef USE_INSTANCING
          vSp *= vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
          vSo = fract(vec2(dot(instanceMatrix[3].xz, vec2(0.7391, 0.3713)), dot(instanceMatrix[3].xz, vec2(0.2817, 0.6619))));
        #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSp; varying vec3 vSx; varying vec2 vSo;
uniform sampler2D scan;`+i).replace(`#include <map_fragment>`,`{ vec3 sdx = dFdx(vSp); vec3 sdy = dFdy(vSp); vec3 sn = abs(normalize(cross(sdx, sdy))); ${n} }`)},e.customProgramCacheKey=()=>`furn-${t}`}var ef=`
  float across = sn.y > 0.6 ? vSp.z + 0.61 : vSp.y;
  vec3 pw = textureGrad(scan, vec2(vSp.x, across) * 0.62 + vSo, vec2(sdx.x, length(sdx.yz)) * 0.62, vec2(sdy.x, length(sdy.yz)) * 0.62).rgb;
  vec3 stripe = texture2D(map, vMapUv).rgb; float k = stripe.r - stripe.b; float w = clamp(fwidth(k) * 0.7, 0.05, 0.3);
  float yellow = smoothstep(0.3 - w, 0.3 + w, k + (pw.g - 0.44) * 0.12);
  vec3 paint = mix(vec3(0.030, 0.029, 0.028), vec3(0.60, 0.36, 0.035), yellow) * (0.55 + pw.g);
  vec3 col = mix(vec3(0.30, 0.275, 0.235) * (0.45 + 1.25 * pw.g), paint, smoothstep(0.2, 0.75, pw.r + 0.08));
  float dust = max((1.0 - smoothstep(0.015, 0.11, vSp.y + (pw.g - 0.44) * 0.09)) * 0.8, 0.10 + 0.22 * sn.y * (1.0 - pw.r * 0.5));
  col = mix(col, vec3(0.25, 0.195, 0.125) * (0.6 + 0.9 * pw.g), dust);
  col *= 1.0 - 0.7 * smoothstep(1.078, 1.088, abs(vSx.x));
  diffuseColor.rgb *= col;`,tf=`
  float side = sn.x > sn.z ? vSp.z : vSp.x;
  float c = textureGrad(scan, vec2(side, vSp.y * 0.45) * 0.8 + vSo, vec2(length(sdx.xz), sdx.y * 0.45) * 0.8, vec2(length(sdy.xz), sdy.y * 0.45) * 0.8).g / 0.436; // 0.436: its mean
  c = clamp(0.25 + 0.75 * c, 0.4, 1.5);
  float arm = smoothstep(0.3, 0.34, abs(vSp.z));
  vec3 col = mix(vec3(0.215, 0.205, 0.185) * (0.88 + 0.24 * vSo.x), vec3(0.105, 0.085, 0.07), arm) * c;
  col = mix(col, vec3(0.23, 0.18, 0.12) * c, (1.0 - smoothstep(0.1, 1.1, vSp.y)) * 0.65 * (1.0 - arm));
  diffuseColor.rgb = col;`,nf=`
  float pick = fract(vSo.x * 7.0 + vSo.y * 3.0);
  vec3 paint = pick < 0.34 ? vec3(0.16, 0.26, 0.34) : pick < 0.67 ? vec3(0.46, 0.38, 0.22) : vec3(0.12, 0.22, 0.16);
  float foot = smoothstep(1.32, 1.28, vSp.y);
  bool mid = abs(vSp.z) < 1.2;
  if (mid && vSp.y < 2.3) { float band = step(0.5, fract((vSp.y + (vSp.x + vSp.z) * 0.6) * 1.1)); paint = mix(vec3(0.03), vec3(0.62, 0.40, 0.03), band); foot *= 0.0; }
  paint = mix(paint, vec3(0.30, 0.285, 0.25), foot * step(0.0, 1.3 - vSp.y));
  vec3 fn = normalize(cross(sdx, sdy));
  diffuseColor.rgb = weathered(paint, vSp + vec3(vSo * 90.0, 0.0).xzy, fn, vSp.y, foot > 0.5 ? 0.8 : -0.85);`;function rf(e,t){let n=t.material;if(e.endsWith(`/kerb.glb`))$d(n,`kerb`,ef);else if(e.endsWith(`/fob.glb`))$d(n,`fob`,nf,!1,$t);else if(e.endsWith(`/pole.glb`)&&n.name===`lambert4SG`){let e=t.geometry.getAttribute(`position`);for(let t=0;t<e.count;t++)e.getY(t)<.05&&e.setY(t,-.6);$d(n,`pole`,tf)}}var af=new Map;function of(e){let t=af.get(e);return t||(t=(async()=>{try{let t=await nn(e);t.scene.updateMatrixWorld(!0);let n=[];t.scene.traverse(t=>{let r=t;if(!r.isMesh)return;let i={geometry:Xd(r.geometry).applyMatrix4(r.matrixWorld),material:r.material};rf(e,i),n.push(i)});let r=[];for(let e of n){let t=r.find(t=>t.material===e.material&&Object.keys(t.geometry.attributes).sort().join()===Object.keys(e.geometry.attributes).sort().join()&&!t.geometry.index==!e.geometry.index),n=t&&yn([t.geometry,e.geometry]);t&&n?t.geometry=n:r.push(e)}return r}catch(t){return console.warn(`furniture: could not load ${e}`,t),null}})(),af.set(e,t)),t}function sf(e,t){let n=Gd[e];return of(t&&n.low?n.low:n.url).then(e=>e&&e[0]?{geometry:e[0].geometry,material:Array.isArray(e[0].material)?e[0].material[0]:e[0].material}:null)}var cf=[`rail`,`kerb`,`transformer`,`milestone`,`midrail`],lf=e=>Math.max(0,Math.min(11,Math.floor((e-Ud)/(Hd*2))));function uf(e,t){let n=Kd;Kd=[];let r=n.filter(e=>e.kind===`pole`||e.kind===`milestone`).map(e=>({x:e.x,y:-e.z,r:e.kind===`pole`?.2:.22})),i=new Rs(Fs(t)),a=[],o=[],s=[...new Set(n.map(e=>e.kind))],c=[];for(let r of s){let s=Gd[r];c.push(Promise.all([of(t&&s.low?s.low:s.url),sn()]).then(([s])=>{if(!s)return;let c=n.filter(e=>e.kind===r),l=!cf.includes(r),u=new F,d=new W,f=(t,n,r)=>{let i=new U(t.geometry,t.material,n.length);return n.forEach((e,t)=>{u.position.set(e.x,e.y,e.z),u.rotation.set(0,e.yaw,0),u.scale.set(e.sx,e.sy,e.sz),u.updateMatrix(),i.setMatrixAt(t,u.matrix),e.tint!==void 0&&i.setColorAt(t,d.set(e.tint))}),i.instanceMatrix.needsUpdate=!0,i.computeBoundingSphere(),i.name=r,i.castShadow=!1,i.receiveShadow=!0,i.userData.shadowSet=!0,e.add(i),i};for(let n of s)if(Y.whole||(n.geometry.userData.shared=!0),r!==`kerb`){let i=f(n,c,`furn-${r}`);(r===`midrail`||r===`midwall`)&&o.push(new Vd(i)),a.push(fo.solid(e,i,n.geometry,n.material,r===`milestone`?Fs(t):Is(t),l))}else for(let e=0;e<Wd;e++){let t=c.filter(t=>lf(t.x)===e);t.length&&i.add(f(n,t,`furn-${r}-${e}`),new vt().setFromPoints(t.map(e=>new G(e.x,0,e.z))).expandByScalar(4))}}))}return{tick:(e,t)=>{i.tick(e);for(let e of o)e.tick();for(let e of a)e.tick(t)},ready:Promise.all(c).then(()=>void 0),posts:r}}var df=`assets-4df53a2c/models/roadside/`,ff=`assets-4df53a2c/models/traffic/`,pf=`assets-4df53a2c/models/cargo/`,mf=[0xffffff,0xf3dfb8,0xcfe0ea,0xe9c9b4,0xd3e3c8,0xf0e8d8,0xe8d49a,0xd8cfe0],hf={shop:{url:df+`shop.glb`,role:`shop`,w:5.2,d:4.2,tintNodes:[`*`],tints:mf,lamplit:1,often:3,storeys:1,board:{y:4.95,w:4.5,h:1.25,out:.06}},tankHouse:{url:df+`tank-house.glb`,role:`shop`,w:7.2,d:13.7,lamplit:2,often:.3,storeys:2},flats:{url:df+`flats.glb`,plain:{Park_Metal_Fence:5921886},role:`house`,w:7,d:8.6,tintNodes:[`*`],tints:mf,often:.7,storeys:4},brickHouse:{url:df+`brick-house.glb`,role:`house`,w:8,d:7.3,tintNodes:[`*`],tints:[0xffffff,0xf0dcc8,0xe0d4cc],often:1.4,storeys:2},kiosk:{url:df+`kiosk.glb`,role:`stall`,w:1.8,d:3.2,lamplit:1},rehri:{url:df+`rehri.glb`,role:`stall`,w:2,d:1,lamplit:2},rehriEmpty:{url:df+`rehri.glb`,drop:[`load`],w:2,d:1,lamplit:2},factory:{url:df+`factory.glb`,tintNodes:[`*`],lamplit:2},stopSlab:{url:`assets-4df53a2c/models/bus/stop-slab.glb`,doubleSided:!0,lamplit:1},stopTin:{url:`assets-4df53a2c/models/bus/stop-tin.glb`,doubleSided:!0,lamplit:1},villageTank:{url:df+`village-tank.glb`,tintNodes:[`*`]},charpaiJute:{url:df+`charpai-jute.glb`,lamplit:2},chaiBoiler:{url:df+`chai-boiler.glb`,lamplit:1},dogLying:{url:`assets-4df53a2c/models/fauna/dog-lying.glb`},bull:{url:`assets-4df53a2c/models/fauna/bull.glb`},container:{url:Bs.trala.url,rotY:Bs.trala.fix?.rotY??90,neutral:[`Material.015`],only:[`cargo_container`],tintNodes:[`*`],lamplit:2},containerLite:{url:df+`container-lite.glb`,rotY:Bs.trala.fix?.rotY??90,tintNodes:[`*`],lamplit:2},forklift:{url:pf+`forklift.glb`,rotY:90},cottonBale:{url:pf+`cottonbale.glb`,lowFrom:2,tintNodes:[`*`]},crate:{url:pf+`crate.glb`,lowFrom:2,tintNodes:[`*`]},kinnow:{url:pf+`kinnow.glb`},loadCane:{url:ff+`load-cane.glb`,tintNodes:[`*`]},loadBricks:{url:ff+`load-bricks.glb`},straw:{url:pf+`trolley-straw.glb`},tinCan:{url:pf+`tin.glb`},tractorTrolley:{url:ff+`tractor.glb`,maskTint:!0},autoParked:{url:ff+`auto.glb`,maskTint:!0},vanParked:{url:ff+`van.glb`,maskTint:!0},hatchParked:{url:ff+`hatch.glb`,maskTint:!0},sedanParked:{url:ff+`sedan-kiri.glb`,maskTint:!0},saloonParked:{url:ff+`saloon-old.glb`,maskTint:!0},chimneySlim:{url:`assets-4df53a2c/models/props/chimney.glb`,tintNodes:[`*`]}},gf=[...Object.entries(hf).filter(([,e])=>e.role===`shop`||e.role===`house`).map(([e,t])=>({model:e,w:t.w,d:t.d,role:t.role,board:t.board,often:t.often,storeys:t.storeys,tints:t.tints})),{model:`house3`,role:`shop`,w:6.6,d:8.4,tints:mf,often:1.5,storeys:2},{model:`house1`,role:`shop`,w:7.4,d:7.4,tints:mf,often:.8,storeys:2},{model:`flats`,role:`shop`,w:6.4,d:8.2,tints:mf,often:.35,storeys:3},{model:`house1`,role:`house`,w:8.2,d:7.8,tints:mf,often:1.4,storeys:2},{model:`house5p`,role:`house`,w:7.8,d:6,tints:mf,often:1,storeys:1},{model:`house4`,role:`house`,w:9.4,d:8.6,tints:mf,often:.4,storeys:2}],_f=[[`ludhiana`,8250,340],[`phillaur`,10610,230],[`phagwara`,11900,340],[`jalandhar`,13550,480],[`kartarpur`,15120,330],[`beas`,16700,170],[`amritsar`,18680,500]],vf=[[`khanna`,1330,240],[`phagwara`,2480,240]],yf=24.2,bf=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},xf=new WeakMap;function Sf(){let e=xf.get(Y);return e||xf.set(Y,e=wf()),e}function Cf(e,t,r,i,a){let o=e-t,s=e+t,l=Math.min(r*i,r*a),u=Math.max(r*i,r*a),d=([e,t,n,r])=>o<n&&s>e&&l<r&&u>t;if(Y.toll!==null&&d([gn.zone[0]-25,-60,gn.zone[1]+25,60])||Y.fobs.some(e=>o<e+14&&s>e-14))return!1;for(let n of Y.structures)if(s>n.s0-14&&o<n.s1+14)return!1;else if(Math.abs(e-Pt(n))<t+14)return!1;if(Y.keep.some(d)||Y.yard&&d([-140,8,420,170]))return!1;for(let e of Y.docks){let t=c(e);if(d([t.x0-14,t.y0-14,t.x1+14,t.y1+14])||n(e,Xt(e)).some(d))return!1}for(let[e,t]of Y.villages)if(d([e-50,t-24,e+60,t+24])||Math.sign(t)===r&&o<e-40&&s>e-50)return!1;for(let e of Y.kilns)if(d([e.x-40,e.y-40,e.x+60,e.y+50]))return!1;for(let e of Y.statics){if(e.kind===`rail`)continue;let t=Math.abs(Math.cos(e.h)),n=Math.abs(Math.sin(e.h)),r=e.hl*t+e.hw*n+1,i=e.hl*n+e.hw*t+1;if(d([e.x-r,e.y-i,e.x+r,e.y+i]))return!1}for(let e=0;e<=6;e++)for(let t of[i,(i+a)/2,a]){let n=o+(s-o)*e/6;if(Y.tar(n,r*t)||qt(n,r*t,2.5))return!1}return!0}function wf(){let e=[],t=[],n=gf.filter(e=>e.role===`shop`),r=gf.filter(e=>e.role===`house`),i=(e,t,n)=>{let r=e.filter(e=>(e.storeys??1)<=n),i=0;for(let e of r)i+=e.often??1;let a=t*i;for(let e of r)if(a-=e.often??1,a<0)return e;return r[0]};return(Y.whole?vf:_f).forEach(([a,o,s],c)=>{if(!(o+s<Y.base+Y.start||o-s>Y.base+Y.end))for(let l of[1,-1])for(let u of[!0,!1]){let d=o-s,f=null,p=0,m=()=>{f&&f.x1-f.x0>9&&t.push(f),f=null};for(let t=0;d<o+s;t++){let h=c*97+(l>0?0:41)+(u?0:1e3),g=Math.max(0,1-(Math.abs(d-o)/s)**1.6),_=e=>bf(t+e*57,h),v=i(u?n:r,_(1),u?1+Math.round(g*2.4+_(2)*.6):2+Math.round(g*3)),y=v.w*(.94+.14*_(3)),b=d+y/2-Y.base;d+=y+(u?.1+.25*_(4):1.5+6*_(4)),u&&++p>5&&_(5)<.3&&(d+=3.4,p=0);let x=u?yf+.7*_(6):41+9*_(6),S=v.d*(.96+.1*_(7)),C=_(8)<(u?.62-.57*Math.min(1,g*2.2):.72-.4*g);if(b-y/2<Y.start||b+y/2>Y.end||!Cf(b,y/2+.5,l,u?14.7:x-2,x+S+1)){m();continue}if(u&&(f?f.x1=b+y/2:f={x0:b-y/2,x1:b+y/2,side:l,town:a}),C){_(9)<.35&&(d+=7*(1-g));continue}let w=Math.floor(_(10)*997);e.push({model:v.model,look:v,x:b,y:l*(x+S/2),side:l,w:y,d:S,k:w,front:u,deep:g,board:w%8,late:u&&(w%8==7||_(12)<.05),open:_(11)<.68||u&&w%8==7})}m()}}),{plots:e,streets:t.filter(t=>e.some(e=>e.front&&e.side===t.side&&e.x>t.x0&&e.x<t.x1))}}var Tf=()=>{let e=Sf();return[...e.streets.map(e=>e.side>0?[e.x0-2,14,e.x1+2,36]:[e.x0-2,-36,e.x1+2,-14]),...e.plots.filter(e=>!e.front).map(e=>[e.x-e.w/2-2,e.y-e.d/2-2,e.x+e.w/2+2,e.y+e.d/2+2])]},Ef=(e,t)=>e[(t%e.length+e.length)%e.length],Df=[[`SANDHU TYRE HOUSE`,`Tyre · Tube · Puncture`,`ਸੰਧੂ ਟਾਇਰ`,`#15467a`,`#ffffff`],[`GILL KARYANA STORE`,`Atta · Daal · Masale`,`ਗਿੱਲ ਕਰਿਆਨਾ`,`#a3231c`,`#ffe9a0`],[`PUNJAB AUTO PARTS`,`Truck · Tractor · Bike`,`ਪੰਜਾਬ ਆਟੋ ਪਾਰਟਸ`,`#e2a614`,`#1c1c1c`],[`MAAN SWEETS`,`Jalebi · Barfi · Lassi`,`ਮਾਨ ਸਵੀਟਸ`,`#b3245a`,`#ffffff`],[`NEW BHARAT CLOTH`,`Suits · Shawls`,`ਭਾਰਤ ਕਲਾਥ ਹਾਊਸ`,`#5b2a7a`,`#ffffff`],[`SODHI ELECTRIC`,`Fans · Motors · Wiring`,`ਸੋਢੀ ਇਲੈਕਟ੍ਰਿਕ`,`#0f6b4a`,`#ffffff`],[`DESI CHAI CORNER`,`Chai · Samosa · Pakora`,`ਦੇਸੀ ਚਾਹ`,`#d3521a`,`#fff3cf`],[`BRAR MEDICAL HALL`,`Day · Night`,`ਬਰਾੜ ਮੈਡੀਕਲ`,`#f0efe8`,`#a51d1d`]],Of=[0xe8e6e0,0x9aa0a6,8003624,2771578,0xd8d0c0,3816770];function kf(e,t){let n=e=>bf(t.k+e*13,t.x*.37+e),r=t.side,i=t.y-r*t.d/2,a=r>0?0:Math.PI,o=(n,o,s,c={},l=0)=>e.gp.place({model:n,x:t.x+o,y:i-r*s,yaw:a+l,soft:e.low?2:1,timed:!t.late,...c}),s=t.w*.3;if(t.open&&!(e.low&&n(13)<.6))switch(Math.floor(n(1)*8)){case 0:o(`drumtint`,-s,.8,{w:.58,d:.58,h:.88,tint:Ef([0xd8d2c0,4159405],t.k)}),o(`crate`,-s+.9,.8,{w:.7,d:.5,h:.4,lowSkip:!0});break;case 1:for(let e=0;e<2;e++)o(`crate`,-s+e*.8,.8,{w:.74,d:.52,h:.42,tint:Ef([0xffffff,9416920,0xd88a7a],t.k+e),lowSkip:e>0});break;case 2:o(`rehriEmpty`,s*.4,1.3,{scale:.95},.1);break;case 3:o(`drumtint`,-s,.7,{w:.58,d:.58,h:.88,tint:Ef([4159405,0xb0553a,6262618],t.k)}),o(`tinCan`,-s+.7,.6,{w:.28,d:.28,h:.4,lowSkip:!0});break;case 4:o(`charpaiJute`,0,1.6,{w:1.9,d:.9},n(2)*.4);break;case 5:for(let e=0;e<4;e++)o(`carton`,-s+e%2*.6,.7,{w:.55,d:.42,h:.38,lift:Math.floor(e/2)*.38,lowSkip:e>1});break;case 6:n(10)<.4&&o(`chaiBoiler`,s,.9,{scale:1.1}),o(`charpaiJute`,-s*.4,1.8,{w:1.9,d:.95,lowSkip:!0},.2)}let c=n(3),l=2.3+1.6*n(4),u=(n(5)-.5)*.3,d=n(6)<.5?Math.PI:0;c<.07?o(`autoParked`,0,5.4+n(4),{scale:1,tint:Ef([0xe0b020,3115594],t.k),lowSkip:!0},u*.3+d):c<.24?o(Ef([`hatchParked`,`vanParked`,`saloonParked`],t.k),0,5.8+.6*n(4),{scale:1,tint:Ef(Of,t.k),lowSkip:c>.17},u*.2+d):c<.34?o(n(9)<.3?`rehri`:`rehriEmpty`,s*(n(7)-.5),3.6+n(4),{scale:1,lowSkip:c>.27},u):c<.41?o(`kiosk`,t.w*.36,2.9,{scale:1,lamp:+!!t.open,timed:!t.late},u*.3):c<.43?o(`dogLying`,s,l,{w:1,d:.7,lowSkip:!0},n(8)*6):c<.44&&o(`bull`,0,5.5,{w:.9,d:2.4},1.2+n(8))}function Af(e,t,n,r,i=0){let a=hf.shop;e.gp.place({model:`shop`,x:t,y:n+a.d/2,yaw:0,w:a.w,d:a.d,tint:r});let[o,s,c,l,u]=Df[i],d=e.sb.plain(`town-`+i,224,64,l,u,o,s,void 0,c),f=e.ch(t),p=a.board;f.at(t,0,Q(n),0,()=>{f.lamplit(()=>f.panel(p.w,p.h,0,p.y,p.out??.1,d))})}function jf(e){let t=Sf();if(t.streets.length){for(let n of t.streets){let t=Math.max(1,Math.round((n.x1-n.x0)/60)),r=(n.x1-n.x0)/t,i=e.ch((n.x0+n.x1)/2);for(let e=0;e<t;e++){let t=n.x0+(e+.5)*r;i.earth(t,Q(n.side*25),r+1.2,19.6,0xa8987a,.034),i.earth(t,Q(n.side*18.7),r+1.2,4.2,0x9c978c,.042,0,!0)}e.solids.push({x:(n.x0+n.x1)/2,y:n.side*28,hl:(n.x1-n.x0)/2,hw:4,ht:7})}t.plots.forEach(t=>{let n=t.side>0?0:Math.PI,r=bf(t.k,3);if(e.gp.place({model:t.model,x:t.x,y:t.y,yaw:n,w:t.w,d:t.d,tint:t.look.tints&&Ef(t.look.tints,t.k),lamp:t.open?void 0:0,timed:!t.late,lowSkip:!t.front&&t.side<0,noShade:!t.front,soft:e.low?t.front?t.side>0?1:2:3:1}),!t.front)return;let i=t.look.board,a=t.y-t.side*t.d/2;if(i){let[o,s,c,l,u]=Df[t.board],d=t.w/t.look.w,f=e.sb.plain(`town-`+t.board,224,64,l,u,o,s,void 0,c),p=e.ch(t.x);p.at(t.x,0,Q(a),n,()=>{let e=()=>{p.panel(i.w*d,i.h,0,i.y*d,i.out??.1,f)};t.open&&(t.late||r<.75)?p.lamplit(e,!1,!t.late):e()})}kf(e,t),t.open&&(t.late||r<.7)&&e.glows.push({shop:!t.late,x:t.x,y:a-t.side*1.6,h:2.6,s:.01,c:0xffd9a0,pool:5.5})}),Mf(e)}}function Mf(e){let t=Sf(),n=8.72,r=(t,n,r,i,a,o,s)=>{let c=[t,n,r];for(let l=1;l<=5;l++){let u=l/5,d=[t+(i-t)*u,n+(a-n)*u-4*s*u*(1-u),r+(o-r)*u];e.wires.push(...c,...d),c=d}};for(let e of t.streets){let i=[];for(let t=e.x0+6;t<e.x1;t+=27)i.push(t+bf(Math.round(t),5)*3);let a=Q(e.side*21.9);i.forEach((o,s)=>{Jd(`pole`,o,0,a,0,1,1,1);let c=i[s+1];if(c!==void 0)for(let[e,t]of[[-1.9,n],[-.9,n],[.9,n],[1.9,n],[-.12,6.6],[.1,6.2],[0,5.7]])r(o,t,a+e,c,t-(t<7?bf(s,t)*.5:0),a+e,.6+bf(s,e)*(t<7?1.2:.5));for(let n of t.plots)n.front&&n.side===e.side&&Math.abs(n.x-o)<14&&r(o,6.4-bf(n.k,8)*.8,a,n.x+(bf(n.k,9)-.5)*n.w*.6,Math.min(5.6,3+1.6*(n.look.storeys??1)),Q(n.y-n.side*n.d/2+n.side*.3),.35)})}}var Nf={toll:30,front:40,work:40},Pf=110;function Ff(){let e=[...Y.toll===null?[]:[{x0:Y.toll-25,x1:Y.toll+25,kmh:Nf.toll,why:`toll`}],...Y.dhabas.map(e=>({x0:e-60,x1:e+60,kmh:Nf.front,why:`dhaba`})),...Y.fuels.map(e=>({x0:e-60,x1:e+60,kmh:Nf.front,why:`fuel`}))],t=Y.works.filter(e=>(!Y.yard||e.x>345)&&Math.abs(e.y)<d.shoulderEdge).sort((e,t)=>e.x-t.x),n=[];for(let e of t){let t=n[n.length-1];t&&e.x-t.x1<=150?t.x1=e.x:n.push({x0:e.x,x1:e.x})}for(let t of n)e.push({x0:t.x0-Pf,x1:t.x1+15,kmh:Nf.work,why:`work`});e.sort((e,t)=>e.x0-t.x0);let r=Y.yard?[{x:Y.whole?365:500,kmh:d.limitKmh}]:[],i=[],a=Y.whole?370:Y.start+5,o=d.limitKmh,s=(e,t)=>{r.push({x:Math.max(e,a),kmh:t}),o=t};e.forEach((t,n)=>{o>t.kmh&&(o===d.limitKmh&&t.kmh<Nf.work&&s(t.x0-100,Nf.work),s((t.kmh<Nf.work||d.limitKmh,t.x0-40),t.kmh)),t.why===`work`&&!i.some(e=>e.kind===`work`&&t.x0-60-e.x<250)&&i.push({x:Math.max(t.x0-60,a+2),kind:`work`});let r=e[n+1];r&&r.x0-t.x1<140?r.kmh>o&&s(t.x1+25,r.kmh):s(t.x1+30,d.limitKmh)});for(let e of Y.bumps)i.some(t=>t.kind===`bump`&&Math.abs(t.x-(e.x-70))<60)||i.push({x:e.x-70,kind:`bump`});for(let t=Y.whole?1180:Y.start+260;t<Y.end-100;t+=800)!e.some(e=>t>e.x0-200&&t<e.x1+60)&&!r.some(e=>Math.abs(e.x-t)<160)&&r.push({x:t,kmh:d.limitKmh});return r.sort((e,t)=>e.x-t.x),i.sort((e,t)=>e.x-t.x),{speed:r,hazards:i,westRepeaters:Y.west,zones:e}}var If={dhaba:{pa:`ਢਾਬਾ`,hi:`ढाबा`,en:`DHABA`},khanna:{pa:`ਖੰਨਾ`,hi:`खन्ना`,en:`KHANNA`},"phagwara-mor":{pa:`ਫਗਵਾੜਾ ਮੋੜ`,hi:`फगवाड़ा मोड़`,en:`PHAGWARA MOR`},ludhiana:{pa:`ਲੁਧਿਆਣਾ`,hi:`लुधियाना`,en:`LUDHIANA`},phillaur:{pa:`ਫਿਲੌਰ`,hi:`फिल्लौर`,en:`PHILLAUR`},phagwara:{pa:`ਫਗਵਾੜਾ`,hi:`फगवाड़ा`,en:`PHAGWARA`},jalandhar:{pa:`ਜਲੰਧਰ`,hi:`जालंधर`,en:`JALANDHAR`},kartarpur:{pa:`ਕਰਤਾਰਪੁਰ`,hi:`करतारपुर`,en:`KARTARPUR`},beas:{pa:`ਬਿਆਸ`,hi:`ब्यास`,en:`BEAS`},amritsar:{pa:`ਅੰਮ੍ਰਿਤਸਰ`,hi:`अमृतसर`,en:`AMRITSAR`},ramban:{pa:``,hi:`रामबन`,en:`RAMBAN`},banihal:{pa:``,hi:`बनिहाल`,en:`BANIHAL`},qazigund:{pa:``,hi:`क़ाज़ीगुंड`,en:`QAZIGUND`}},Lf=e=>If[e.id]??{pa:``,hi:``,en:e.name.toUpperCase()},Rf=[`stopSlab`,`stopTin`],Q=e=>-e,zf=10.04,Bf=-Math.PI/2;function Vf(e,t,n,r,i,a,o,s=0){let c=t+i*Math.cos(r)+a*Math.sin(r),l=Q(n)+-i*Math.sin(r)+a*Math.cos(r);e.gp.place({...o,x:c,y:-l,yaw:r+s})}function Hf(e,t,n,r,i,a){for(let o of i)Vf(e,t,n,r,o,-.1,{model:`post`,w:.2,d:.2,h:a})}function Uf(e,t,n){for(let r=0;r<6;r++){let i=r*640-60,a=i+640,o=Math.max(e,i),s=Math.min(t,a);s>o&&n(o,s)}}function Wf(e,t){for(let e of t){let t=e.hl*2,n=Math.max(1,Math.round(t/zf)),r=t/n;for(let t=0;t<n;t++)Jd(`rail`,e.x-e.hl+(t+.5)*r,0,Q(e.y),e.y>0?0:Math.PI,r/zf)}}function Gf(e){let t=13.8,n=[];for(let r=qf(0);r<Y.end;r+=38)n.push({x:r+g(e.R,-1.2,1.2),z:Q(t+g(e.R,-.3,.3))});let r=[...ip().flatMap(e=>e.dir>0?rp(e.x,1)??[]:[]),...(Y.sights??[]).filter(e=>e.dir>0&&e.w>3&&e.x>Y.end).map(e=>({x:e.x,y:tp}))];for(let e of n)for(let t of r)e.x>t.x-40&&e.x<t.x+2&&(e.z=Math.min(e.z,Q(t.y+ep/2+2.8)));for(let e of n){let t=-e.z;for(let n=0;n<60&&qt(e.x,t,1.6);n++)t+=.6;e.z=-t}for(let e of n)for(let t of Y.fobs)Math.abs(e.x-t)<Tp+1.5&&(e.x=t+Math.sign(e.x-t||1)*(Tp+1.5));for(let e of n)Gt(e.x)>0&&(e.z=Q(Math.max(-e.z,Kt(e.x)+3)));for(let e of n)Y.stops?.some(t=>t.kind===`halt`&&e.x>t.s-19&&e.x<t.s+9)&&(e.z=Math.min(e.z,Q(17.2)));if(Y.structures.length){for(let e of n)e.z=Math.min(e.z,Q(t+Nt(Y.structures,e.x)*2.4));for(let e=n.length-1;e>=0;e--)Y.structures.some(t=>Math.abs(n[e].x-Pt(t))<yd(t))&&n.splice(e,1)}let i=[-1.9,-.9,.9,1.9],a=8.72;n.forEach((t,r)=>{let o=e.ch(t.x);Jd(`pole`,t.x,0,t.z),e.solids.push({x:t.x,y:-t.z,hl:.45,hw:.45,ht:9}),r%7==3&&Jd(`transformer`,t.x,0,t.z);let s=n[r+1];if(!s)return;let c=g(e.R,.7,1.15);for(let n of i){let r=new G(t.x,a,t.z+n);for(let i=1;i<=5;i++){let l=i/5,u=new G(t.x+(s.x-t.x)*l,a-4*c*l*(1-l),t.z+n+(s.z-t.z)*l);o.beam(r,u,.028,2828844),e.wires.push(r.x,r.y,r.z,u.x,u.y,u.z),r=u}}})}var Kf=(e,t)=>(e>0?Bf:-Bf)+t,qf=e=>(Y.whole?24:Math.ceil((Y.base+Y.start-24)/38)*38+24-Y.base)+e*38,Jf=()=>Array.from({length:Math.ceil((Y.end-Y.start)/38)},(e,t)=>qf(t));function Yf(e,t=[],n=8){let r=e;for(let e=0;e<4;e++){for(let e of Y.fobs)Math.abs(r-e)<Tp+n&&(r=e+Math.sign(r-e||1)*(Tp+n));for(let e of t)Math.abs(r-e)<n&&(r=e+Math.sign(r-e||1)*n);for(let e of Y.keep)if(e[1]<=15.6&&e[3]>=15.6||e[1]<=-15.6&&e[3]>=-15.6)r>e[0]-6&&r<e[2]+6&&(r=r-e[0]<e[2]-r?e[0]-6:e[2]+6);else continue}return r}function Xf(e,t){let n=Kf(t.dir,t.lean??.1),r=t.fixed?{x:t.x,y:t.y}:Vt(t.x,t.y,t.w,n,0,Math.sign(t.y),5,60,t.dir);if(!r)return null;t.w>2&&e.signs?.push({x:r.x,dir:t.dir,w:t.w});let i={...t,...r},a=e.ch(i.x),o=i.bottom+i.h/2;if(a.at(i.x,0,Q(i.y),n,()=>{a.panel(i.w,i.h,0,o,.05,i.rect),i.back!==null&&a.panel(i.w,i.h,0,o,0,i.back??e.sb.back(),0xffffff,Math.PI)}),i.w>=2&&i.bottom<3)for(let t=-i.w/2;t<=i.w/2;t+=.9)(e.boardFeet??=[]).push({x:i.x+t*Math.cos(n),y:i.y+t*Math.sin(n),r:.12,kind:`post`});for(let t of i.posts??[0])Vf(e,i.x,i.y,n,t,-.08,{model:`post`,w:i.pt??.14,d:i.pt??.14,h:i.bottom+i.h*.92});return r}function Zf(e){for(let{x:t,l1:n,l2:r}of Y.milestones){let i=Vt(t,12.6,.5,Bf+.45,0,1,3,0,1,.3);if(!i)continue;let a=i.y,o=e.sb.mile(n,r),s=e.ch(t);Jd(`milestone`,t,-.03,Q(a),Bf+.45+Math.PI/2),s.at(t,0,Q(a),Bf+.45,()=>{s.panel(.5,.42,0,.5,.18,o)})}}function Qf(e){Y.hoardings.forEach(t=>{let n=Ht[t.ad],r=t.x+g(e.R,-t.jitter,t.jitter);r>gn.zone[0]-40&&r<gn.zone[1]+40&&(r=gn.zone[0]-140),r=Yf(r,[],22);let i=t.left,a=i?21:-21,o=e.ch(r),s=Bf+(i?.3:-.3),c=e.sb.ad(n);e.solids.push({x:r,y:a,hl:6.5,hw:.8,ht:11}),o.at(r,0,Q(a),s,()=>{let n=()=>{o.panel(12,6,0,8,.09,c)};t.ad%2==0?o.lamplit(n,!0):n(),o.panel(12,6,0,8,0,e.sb.hoardBack(t.ad),0xffffff,Math.PI)});for(let t of[-4.4,4.4])Vf(e,r,a,s,t,-.3,{model:`post`,w:.5,d:.5,h:10.4})})}function $f(e){Y.wallAds.forEach(({x:t,y:n,ad:r})=>{let i=Yf(t,[],6),a=Jt[r],o=e.sb.ad(a,!0),s=e.ch(i);e.solids.push({x:i,y:n,hl:7.7,hw:.5,ht:3.4});let c=n>0?0:Math.PI,l=8.8,u=l*176/448;s.at(i,0,Q(n),c,()=>{s.panel(l,u,0,1.9785714285714289,.2,o),s.panel(l,u,0,1.9785714285714289,-.2,e.sb.back(),0xffffff,Math.PI)});for(let t of[-4.4,l/2])Vf(e,i,n,c,t,0,{model:`pillar`,w:.75,d:.6,h:3.907142857142858})})}var ep=7.2,tp=15.4,np=.14,rp=(e,t)=>Vt(e,t*tp,ep,Kf(t,np),0,t,5,60,t);function ip(){let e=Y.guides.map(e=>({...e,x:Yf(e.x,Jf(),6)}));for(let t of Y.docks){let n=t.town.toUpperCase(),r=t.town===`Khanna`?`ANAAJ MANDI`:`COLD STORE`,a=Math.max(1,Math.round(t.km-(Y.whole?_n(t.exitX-440):t.km-8.8-1))),o=e=>({en:e,pa:Wt[e]?.[0],hi:Wt[e]?.[1]});e.push({x:Yf(xd(t.exitX-440),Jf(),6),dir:1,key:`nh-x1-`+t.key,rows:[{...t.text?.townRow??o(n),km:a+` km`},t.text?.exit??o(r)],arrow:`left`}),e.push({x:Yf(t.exitX-i-5,Jf(),6),dir:1,key:`nh-x0-`+t.key,rows:[{...t.text?.townRow??o(n)},t.text?.exit??o(r)],arrow:`left`,head:`EXIT`})}return e}function ap(e){let t=e.sb;for(let{x:n,dir:r,key:i,rows:a,arrow:o=null,head:s}of ip()){let[c,l]=Bt(a.length),u=ep,d=u*l/c,f=Xf(e,{x:n,y:r*tp,dir:r,lean:np,rect:t.nh(i,a,o,s),w:u,h:d,bottom:2,posts:[-7.2*.33,u*.33],pt:.16});f&&e.solids.push({...f,hl:u/2,hw:.4,ht:2+d})}}function op(e){let t=e.sb,n=Ff();for(let r of n.speed)Xf(e,{x:Yf(r.x,Jf(),1.8),y:15.6,dir:1,lean:.12,rect:t.speed(r.kmh),w:1,h:1,bottom:1.7,back:t.backShape(`disc`)});for(let r of n.westRepeaters)Xf(e,{x:r,y:-15.6,dir:-1,lean:.12,rect:t.speed(d.limitKmh),w:1,h:1,bottom:1.7,back:t.backShape(`disc`)});for(let r of n.hazards){let n=r.kind===`work`?`5.15`:`5.23`;Xf(e,{x:r.x=Yf(r.x,Jf(),1.8),y:15.6,dir:1,lean:.12,rect:t.warn(n),w:1.1,h:1.1,bottom:1.7,back:t.backShape(`tri`)}),Xf(e,{x:r.x,y:15.6,dir:1,lean:.12,rect:r.kind===`work`?t.plate(`plate-work`,`ਸੜਕ ਦਾ ਕੰਮ ਜਾਰੀ`,`ROAD WORK AHEAD`,`#f6c515`,`#111`):t.plate(`plate-bump`,`ਅੱਗੇ ਸਪੀਡ ਬਰੇਕਰ`,`SPEED BREAKER`,`#f6c515`,`#111`),w:1.1,h:.43,bottom:1.2,posts:[]})}}function sp(e){Y.boards.forEach(({x:t,name:n})=>{let r=e.sb.village(n);Xf(e,{x:Yf(t-150,Jf(),4),y:15.4,dir:1,lean:.12,rect:r,w:2.4,h:1.2,bottom:1.9,posts:[-.8,.8],pt:.11}),Xf(e,{x:Yf(t+150,[],14),y:-15.4,dir:-1,lean:.12,rect:r,w:2.4,h:1.2,bottom:1.9,posts:[-.8,.8],pt:.11})})}function cp(e){let t=[...Y.yard?[{pts:Y.ramp,half:3.5}]:[],...Y.docks.map(e=>({pts:mn(e),half:4}))];for(let{pts:n,half:r}of t)for(let t=1;t+1<n.length;t++){let i=n[t-1],a=n[t],o=n[t+1],s=Math.atan2(a.y-i.y,a.x-i.x),c=Math.atan2(o.y-a.y,o.x-a.x),l=c-s;for(;l>Math.PI;)l-=2*Math.PI;for(;l<-Math.PI;)l+=2*Math.PI;if(Math.abs(l)<.2)continue;let u=l>0;for(let t of[-.5,0,.5]){let n=t<0?{x:a.x+(i.x-a.x)*-t*.5,y:a.y+(i.y-a.y)*-t*.5}:{x:a.x+(o.x-a.x)*t*.5,y:a.y+(o.y-a.y)*t*.5},l=t<0?s:c,d=Math.cos(l),f=Math.sin(l),p=r+1.6,m=u?f:-f,h=u?-d:d,g=Math.atan2(-d,f),_=Vt(n.x+m*p,n.y+h*p,.7,g,m,h,8);if(!_)continue;let v=_.x,y=_.y,b=e.ch(v),x=e.sb.chevron(u?`left`:`right`);b.at(v,0,Q(y),g,()=>{b.panel(.7,1.4,0,1.4,.05,x),b.panel(.7,1.4,0,1.4,0,e.sb.back(),0xffffff,Math.PI)}),Vf(e,v,y,g,0,-.08,{model:`post`,w:.1,d:.1,h:2.05})}}}function lp(e){for(let t of Y.bumps)for(let[n,r]of[[t.y0,-1.3],[1.3,t.y1]]){let i=Math.max(1,Math.round((r-n)/9.9)),a=(r-n)/i;for(let r=0;r<i;r++)e.gp.place({model:`bump`,x:t.x,y:n+(r+.5)*a,yaw:0,w:.9,d:a+.02,h:.13})}}var up=9;function dp(e){let n=gn.x,r=e.ch(n),i=u(),o=2*(gn.edge+1.2);e.gp.place({model:`tollcanopy`,x:n,y:0,yaw:0,w:gn.canopyHalf*2,d:o,h:2.19,lift:up});let s=(t,n)=>e.gp.place({model:`tollcolumn`,x:t,y:n,yaw:0,h:9.3,lowSkip:!1});for(let e of[-gn.colDx,gn.colDx]){s(n+e,0);for(let t of i)for(let r of[1,-1])s(n+e,r*t)}i.forEach((t,r)=>{for(let i of[1,-1])e.gp.place({model:`tollunit`,x:n,y:i*t,yaw:i>0?0:Math.PI,lowSkip:r%2==1})});for(let r of t())for(let t of[1,-1])e.gp.place({model:`tollboom`,x:n+t*a,y:t*r,yaw:t>0?0:Math.PI});let c=[];[d.laneEast[1],d.laneEast[0],d.laneEast[0]+3.6].forEach(e=>c.push({y:e,fast:!0})),i.slice(0,-1).forEach(e=>c.push({y:e+gn.pitch/2,fast:!1}));let l=e.sb.plain(`toll-lane-fast`,160,80,`#0b6b3a`,`#ffffff`,`FASTag`,`ONLY`),f=e.sb.plain(`toll-lane-cash`,160,80,`#0d4f9a`,`#ffffff`,`CASH / CARD`,`TOLL LANE`),p=10.3;r.at(n-gn.canopyHalf-.05,0,0,Bf,()=>{r.lamplit(()=>{for(let e of c)r.panel(3,1.5,Q(e.y),p,0,e.fast?l:f)})}),r.at(n+gn.canopyHalf+.05,0,0,Bf+Math.PI,()=>{r.lamplit(()=>{for(let e of c)r.panel(3,1.5,-e.y,p,0,e.fast?l:f)})});for(let t of i)for(let r of[1,-1])e.glows.push({x:n,y:r*t,h:8.8,s:.01,c:0xfff2d8,pool:11});let m=e.sb.plain(`toll-fee`,384,192,`#0d4f9a`,`#ffffff`,`TOLL FEES`,`Car 85, Tempo 135`,`3-axle 310, 4+ axles 450`),h=e.sb.plain(`toll-ft`,256,128,`#0b6b3a`,`#ffffff`,`FASTag LANES`,`Keep left · 20 km/h`),g=e.sb.plain(`toll-20`,112,112,`#ffffff`,`#c3281f`,`20`,`km/h`);for(let t of[1,-1]){let i=t>0?Bf+.12:Bf+Math.PI+.12,a=(a,o,s,c,l)=>{let u=n-t*a,d=Vt(u,t*(Kt(u)+2.6),o,i,0,t,6,40,t);if(!d)return;let f=d.x,p=d.y;r.at(f,0,Q(p),i,()=>{r.panel(o,s,0,c,.09,l).panel(o,s,0,c,.07,e.sb.back(),0xffffff,Math.PI)}),Hf(e,f,p,i,[-o/2+.5,o/2-.5],c+s/2+.2)};a(78,7.2,3.6,5.2,m),a(52,5.2,3.1,4.6,h),a(36,1.9,1.9,2.8,g)}for(let t of[1,-1])for(let r=0;r<6;r++){let i=n-t*(32+r*.7),a=Kt(i)-.4,o=1.3,s=Math.max(1,Math.round((a-o)/9.9)),c=(a-o)/s;for(let n=0;n<s;n++)e.gp.place({model:`bump`,x:i,y:t*(o+(n+.5)*c),yaw:0,w:.22,d:c+.02,h:.035})}}function fp(e,t){let n=e.ch(t),r=m(8801+Y.seed);n.earth(t+10,Q(30),96,36,0xb9a47c,.035),n.earth(t-28,Q(15.5),18,10,0xb9a47c,.035,.3),n.earth(t+14,Q(31),40,9,0xaa9972,.04),e.gp.place({model:`dhaba`,x:t+14,y:44,yaw:Math.PI,w:26,d:15}),e.gp.place({model:`dhabakiosk`,x:t-14,y:41,yaw:0,scale:1,lowSkip:!0}),e.gp.place({model:`rooftank`,x:t+18,y:46,yaw:0,scale:1.5,lift:7});let i=e.sb.plain(`dhaba-main`,512,192,`#b81f24`,`#ffe39b`,`SHERE PUNJAB DHABA`,`Dal Makhani · Parathe · Chai`,`Truck Parking · Open 24 Hours`,`ਸ਼ੇਰੇ ਪੰਜਾਬ ਢਾਬਾ`),a=e.sb.plain(`dhaba-park`,384,192,`#0d4f9a`,`#ffffff`,`TRUCK PARKING`,`Free charpai · Garam chai`,void 0,`ਟਰੱਕ ਪਾਰਕਿੰਗ`);n.at(t+12,0,Q(36.1),0,()=>{n.lamplit(()=>n.panel(14,4.5,0,6.5,0,i))});let o=Vt(t-32,14.8,8,Bf+.3,0,1,6,80);o&&n.at(o.x,0,Q(o.y),Bf+.3,()=>{n.panel(8,4,0,5.4,.09,a).panel(8,4,0,5.4,.07,a,0xffffff,Math.PI)}),o&&Hf(e,o.x,o.y,Bf+.3,[-3,3],7),e.gp.place({model:`tapri`,x:t-2,y:31,yaw:0,scale:1.1,lowSkip:!0});let s=[];for(let e=0;e<3;e++)for(let t=0;t<5;t++)s.push([-21+t*6.2+e%2*2.6,24.2+e*3.5]);s.forEach(([n,i],a)=>e.charpais.push({x:t+12+n+g(r,-.35,.35),y:i+g(r,-.25,.25),yaw:g(r,-.14,.14)+(a%4==3?Math.PI/2:0),c:a%3}));for(let[n,r]of[[26,31],[27.2,31.2]])e.gp.place({model:`drum`,x:t+n,y:r,yaw:0,w:.6,d:.6,h:.88,lowSkip:!0});for(let n=0;n<9;n++)e.glows.push({x:t+3+n*2.75,y:36.3,h:3.1,s:.45,c:0xffc070});for(let n of[4,14,24])e.glows.push({x:t+n,y:33,h:4.6,s:.5,c:0xffd9a0,pool:13});Af(e,t-34,44,0xf0e4c4),e.gp.place({model:`kiosk`,x:t-28.4,y:44.2,yaw:.1,scale:1}),e.gp.place({model:`hatchParked`,x:t-25,y:37,yaw:.3,scale:1,tint:0xd8d0c0});for(let[n,r,i]of[[-37.4,43,5],[-36.3,42.7,3],[-31,43.2,4]])for(let a=0;a<i;a++)e.gp.place({model:`tyreflat`,x:t+n+a%2*.08,y:r,yaw:a*1.7,w:1.02,d:1.02,h:.27,lift:a*.27,lowSkip:a>2});e.gp.place({model:`chaiBoiler`,x:t-4.2,y:30.4,yaw:0,scale:1.2,lowSkip:!0}),e.gp.place({model:`rehriEmpty`,x:t+29.6,y:36,yaw:.4,scale:1}),e.gp.place({model:`dogLying`,x:t+1.5,y:26.2,yaw:2.2,w:1,d:.7,lift:-.02,lowSkip:!0});for(let[n,r,i]of[[-34,41.6,6],[-13,33.4,9],[38,32,11],[52,31,11],[-28,17,9]])e.glows.push({x:t+n,y:r,h:5,s:.01,c:0xffd9a0,pool:i});[[t+33,24,1.52+Math.PI],[t+40.2,25.6,1.62],[t+47.4,24.4,1.5],[t+54.6,25.2,1.6]].forEach(([t,n,r],i)=>{e.trucks.push({x:t,y:n,yaw:r,tint:[0xc97a2c,3043253,0xb23a3a,3115604][i],tarp:3115604,cab:!0})})}function pp(e,t){let n=e.ch(t),r=e.sb.plain(`fuel-main`,384,128,`#f08a1c`,`#12385e`,`BHALLA FUEL POINT`,`Diesel · Petrol · Air · 24 hrs`,void 0,`ਭੱਲਾ ਫਿਊਲ ਪੁਆਇੰਟ`);n.earth(t+5,Q(23),46,26,0xb9b3a6,.035,0,!0),n.earth(t-18,Q(13.8),16,8,0xb9b3a6,.035,.3,!0),e.gp.place({model:`fuel`,x:t+5,y:24,yaw:0,w:16,d:11,h:5.4,lift:.03}),n.at(t+5,0,Q(24),0,()=>{n.lamplit(()=>n.panel(7,2.3,0,4.6,5.62,r).panel(7,2.3,0,4.6,-5.62,r,0xffffff,Math.PI))});let i=e.sb.plain(`fuel-pole`,192,192,`#12385e`,`#ffd23f`,`FUEL`,`DIESEL`,`PETROL`),a=Vt(t-28,14.6,2.6,Bf+.3,0,1,6,80);a&&n.at(a.x,0,Q(a.y),Bf+.3,()=>{n.lamplit(()=>n.panel(2.6,2.6,0,7.6,.09,i).panel(2.6,2.6,0,7.6,.07,i,0xffffff,Math.PI))}),a&&Hf(e,a.x,a.y,Bf+.3,[0],8.8);for(let[n,r]of[[-3.5,21],[-3.5,27],[3.5,21],[3.5,27],[10,21],[10,27]])e.glows.push({x:t+n,y:r,h:4.8,s:.4,c:0xfff2d8,pool:r===21&&n!==3.5?13:void 0});Af(e,t+17,34,0xdfe8ea,2),e.gp.place({model:`kiosk`,x:t+22,y:35,yaw:-.1,scale:1}),e.gp.place({model:`hatchParked`,x:t-6,y:34,yaw:.06,scale:1,tint:0x9aa0a6}),e.gp.place({model:`autoParked`,x:t+1,y:34.6,yaw:Math.PI+.1,scale:1,tint:0xe0b020,lowSkip:!0});for(let n=0;n<6;n++)e.gp.place({model:`drumtint`,x:t+11.4+n%3*.66,y:34.6+Math.floor(n/3)*.68,yaw:n*1.1,w:.6,d:.6,h:.9,tint:[4159405,0xb0553a,4159405,0xd8d2c0,6262618,0xb0553a][n],lowSkip:n>2});for(let[n,r,i]of[[17,32,8],[-4,32,8],[30,24,11],[-14,19,11]])e.glows.push({x:t+n,y:r,h:5,s:.01,c:0xfff2d8,pool:i});e.trucks.push({x:t+34,y:21,yaw:Math.PI,tint:4099402,tarp:0xe8b82a,cab:!0})}function mp(e){}function hp(e,t){let n=m(7001+Y.seed);Y.kilns.forEach(({x:r,y:i},a)=>{let o=.3;e.gp.place({model:`chim`,x:r,y:i,yaw:o,w:4.4,d:4.4,h:30});for(let t of[-6.2,6.2])for(let a=-21;a<=21;a+=6.5){let s=g(n,-.3,.3),c=2*g(n,.9,1.12);Vf(e,r,i,o,a+s,t+g(n,-.25,.25),{model:`bricks`,scale:c,lowSkip:Math.abs(a)>14&&t<0},g(n,-.12,.12)+(t>0?Math.PI:0))}for(let t of[-24.5,24.5])Vf(e,r,i,o,t,0,{model:`bricks`,scale:1.8},Math.PI/2);for(let t of[-14,-7.5,7.5,14])Vf(e,r,i,o,t,g(n,-.4,.4),{model:`bricks`,scale:1.5,lowSkip:!0},g(n,-.2,.2));for(let t=0;t<6;t++)Vf(e,r,i,o,-12+t%3*8,19+Math.floor(t/3)*6,{model:`bricks`,scale:.95*g(n,.9,1.1),lowSkip:t%2==1},g(n,-.15,.15));e.ch(r).at(r,0,Q(i),o,()=>{e.ch(r).earth(0,0,62,36,9202258,.04,0),e.ch(r).earth(0,0,44,22,6116684,.05,0)}),t.push({x:r,y:30.5,z:Q(i)})})}var gp=46;function _p(){let e=[];return Y.villages.forEach(([t,n,,r])=>{let i=m(5100+r);for(let r=t-gp+6;r<t+gp-4;r+=g(i,12,20))e.push({s:v(i)<.6?2:1,x:r,y:n+(v(i)<.5?-4.4:4.4),sc:g(i,.85,1.15)})}),e}var vp=[0xf0e2c0,0xcfe0c4,0xc9dbe8,0xf1dd9a,0xe8c9b5,0xf4f0e6,0xd9b99a,0xe3d3ae],yp=[0xd9c4b4,0xc7ab98,0xe6d6c6,0xb8a294],bp=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)},xp={house1:{w:8.65,d:8.25,back:.482,up:4.95},house3:{w:7,d:9.1,back:.489,up:4.95}},Sp=[`house5`,`house5`,`house1`,`house5`,`house4`,`house1`,`house5`,`house3`];function Cp(e){if(Y.whole)for(let t=0;t<540;t++)v(e.R);Y.villages.forEach(([t,n,r,i])=>{let a=e.ch(t),o=m(3100+i);a.earth(t,Q(n),100,4.6,0xb4a47f,.045);let s=n>0?17:-17,c=Math.abs(n-s),l=(n+s)/2;a.earth(t-gp,Q(l),4.4,c,0xb4a47f,.045);for(let r of[-9.6,9.6]){let s=t-gp+3;for(;s<t+gp-6;){let t=Sp[Math.floor(v(o)*Sp.length)],c=t===`house1`?g(o,7.2,8.8):t===`house5`?g(o,6.6,8.6):g(o,7.5,9.4),l=t===`house5`?c*g(o,.72,.86):c*g(o,.82,.95),u=g(o,-.07,.07),d=t===`house5`&&bp(s,n+r)<.6?`house5p`:t,f=t===`house5`&&d===t?yp[Math.floor(bp(s,n)*yp.length)]:vp[Math.abs(Math.floor(s)*5+i*3+ +(r>0))%vp.length];e.gp.place({model:d,x:s+c/2,y:n+r+g(o,-.8,.8),yaw:(r>0?0:Math.PI)+u,w:c,d:l,tint:f,lowSkip:t===`house5`&&i%2==1&&s%2>1});let p=xp[t];if(p&&r*n<0){let t=e.gp.placed[e.gp.placed.length-1],n=p.up*Math.sqrt(c/p.w*(l/p.d));a.at(s+c/2,0,Q(t.y),t.yaw+Math.PI,()=>{a.panel(c*.72,c*.72*176/448,0,n,l*p.back+.06,e.sb.ad(Jt[Math.abs(i*2+Math.floor(s))%Jt.length],!0))})}s+=c+g(o,1,3.6)}}for(let r of[-1,1])for(let a=0;a<19;a++)v(o)<.22||e.gp.place({model:`wallpind`,x:t-gp+(a+.5)*4.9,y:n+r*3.3,yaw:0,w:4.95,h:1.5,d:.5,tint:yp[Math.abs(a*3+i+r+1)%yp.length],lowSkip:a%2==1});for(let r=0;r<3;r++)e.gp.place({model:`hay`,x:t+gp-8+r*5.5,y:n+(n>0?19:-19)+g(o,-1.5,1.5),yaw:v(o)*6,scale:g(o,.42,.52),lowSkip:r===1});e.gp.place({model:`house5`,x:t-gp-18,y:n+(n>0?24:-24),yaw:n>0?0:Math.PI,w:3.6,d:3,h:2.6});let u=t+gp-2,d=n-(n>0?6.5:-6.5);for(let[t,n]of[[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]])for(let r of[0,1])e.gp.place({model:`pillar`,x:u+t,y:d+n,yaw:0,w:.9,d:.9,h:3.72,lift:r*3.72});e.gp.place({model:`rooftank`,x:u,y:d,yaw:i*.7,scale:1.7,lift:7.44})})}var wp=[[`ਹੌਲੀ ਚੱਲੋ, ਸੁਰੱਖਿਅਤ ਪਹੁੰਚੋ`,`DRIVE SLOW, REACH SAFE`],[`ਸੀਟ ਬੈਲਟ ਜ਼ਰੂਰ ਲਾਓ`,`WEAR YOUR SEAT BELT`]],Tp=11.4;function Ep(e){Y.fobs.forEach((t,n)=>{Jd(`fob`,t,0,0,0);let r=e.ch(t),i=wp[Math.abs(n+Y.seed)%wp.length],a=e.sb.banner(i[0],i[1],n%2?`#0d4f9a`:`#0b6b3a`);for(let n of[Bf,Bf+Math.PI])r.at(t,0,0,n,()=>{r.panel(9.4,1.2,-6.6,8,1.22,a).panel(9.4,1.2,-6.6,8,1.19,e.sb.back(),0xffffff,Math.PI)});for(let i of[1,-1])r.earth(t,Q(i*16.2),52.8,2,0xc4bdab,.045,0,!0),r.earth(t,Q(i*14.2),24.8,2.4,0xbdb5a2,.047,0,!0),e.gp.place({model:`shed`,x:t+(i>0?-1:1)*(20.4+n%2*3),y:i*14,yaw:i>0?Math.PI:0,w:5.2,d:2.6,h:3})})}function Dp(e){let t=e.sb;(Y.stops??[]).forEach((n,r)=>{let i=n.s-Y.base,a=e.ch(i),o=n.shelter===`own`,s=Lf(n);a.earth(i-5,Q(13.2),28,4.6,o?0xbdb5a2:0xb3a27e,.045,0,o),a.flat(i-6.5,Q(9.65),1.9,4.2,0xffffff,.05,-Math.PI/2,t.busPaint()),a.flat(i,Q(10.35),.22,1,0xe9b824,.052),a.flat(i-4.5,Q(10.82),15,.12,0xe9b824,.05),Xf(e,{x:i+xn.ahead,y:xn.t,dir:1,lean:.12,rect:t.busFlag(),w:.6,h:.8,bottom:2.1,pt:.08,fixed:!0}),Xf(e,{x:i-21,y:13,dir:1,lean:.12,rect:t.stopName(s),w:2.1,h:1.05,bottom:1.9,posts:[-.75,.75],pt:.1,fixed:!0}),o&&e.gp.place({model:Rf[(r+Y.seed)%Rf.length],x:i-bn.back,y:bn.t,yaw:Math.PI,w:2*bn.hl,h:2.9,d:2*bn.hw})})}function Op(e){let t=Y.end+1.6,n=e.ch(t-100),r=28/12;for(let e=0;e<12;e++)Jd(`barrier`,Y.end+2,0,Q(-14+(e+.5)*r),Math.PI/2,r/2.4,1,1.2/.82);let i=e.sb.plain(`closed`,320,128,`#c3281f`,`#ffffff`,`ROAD WORK`,`Diversion ahead`);n.at(t-2,0,0,Bf,()=>{n.panel(6,2.4,0,3,.05,i).box(6.2,2.6,.12,0,3,-.02,3815994);for(let e of[-2.5,2.5])n.cyl(.08,3.2,6,e,1.6,-.1,5592405)})}var kp=4.4,Ap=[[l.x+6,l.y+6.5],[l.x-3,l.y-6.5]];function jp(e,t){let n=e.sb.plain(`yard-main`,512,192,`#16345f`,`#ffd76a`,`JAGGI & SONS TRANSPORT CO.`,`Transport Nagar, Ludhiana`,`Maal pahunchao, bharosa pao`,`ਜੱਗੀ ਐਂਡ ਸੰਨਜ਼ ਟਰਾਂਸਪੋਰਟ ਕੰਪਨੀ`),r=e.sb.ad(Jt[0],!0),i=e.sb.ad(Jt[2],!0);for(let[t,n]of Ap)e.gp.place({model:`post`,x:t,y:n,yaw:0,w:.14,d:.14,h:kp}),e.gp.place({model:`tube`,x:t,y:n,yaw:0,w:.9,d:.08,h:.08,lift:kp}),e.glows.push({x:t,y:n,h:kp,s:1.3,c:0xeaf4ff,pool:10,k:.9});for(let r of t){let t=e.ch(r.x);if(!r.tag){if(r.kind===`fence`){if(r.x>3e3||r.x>140)continue;let t=r.hl>r.hw,n=(t?r.hl:r.hw)*2,i=Math.max(1,Math.round(n/4.9));for(let a=0;a<i;a++){let o=-n/2+(a+.5)*(n/i);e.gp.place({model:r.y<50&&t?`chain`:`wallbrick`,x:r.x+(t?o:0),y:r.y+(t?0:o),yaw:t?0:Math.PI/2,w:n/i+.05,h:r.y<50&&t?2.4:2.5,d:.9,tint:r.y<50&&t?void 0:[0xffffff,0xf2e6d8,0xe8d8c6,0xf6ebe0][a%4]})}}else if(r.kind===`building`&&r.hl<30){let i=Math.round(r.hl*2/6.1),a=r.hl*2/i;for(let t=0;t<i;t++)e.gp.place({model:`cabin`,x:r.x-r.hl+(t+.5)*a,y:r.y,yaw:Math.PI,w:a,d:r.hw*2});t.at(r.x,0,Q(r.y+r.hw+.12),Math.PI,()=>{t.panel(16,3.4,0,4,0,n)})}}}let a=e.ch(133);for(let t of[50,80])for(let n of[0,1])e.gp.place({model:`pillar`,x:133,y:t,yaw:0,w:2.6,d:2.6,h:3.72,lift:n*3.72});e.gp.place({model:`booth`,x:126,y:85.5,yaw:Math.PI/2+.3,w:3,d:3,h:2.6}),a.at(131.9,0,Q(65),Bf,()=>{a.panel(27.2,3.2,0,7.6,.1,n).panel(27.2,3.2,0,7.6,.08,n,0xffffff,Math.PI)}),a.at(80,0,Q(111.2),Math.PI,()=>{a.panel(9,3.5,0,1.6,0,r)}),a.at(10,0,Q(111.2),Math.PI,()=>{a.panel(9,3.5,0,1.6,0,i)}),e.sb.plain(`chai`,192,96,`#f2c230`,`#7a1f1f`,`CHAI`,`Garam · Adrak`,void 0,`ਚਾਹ`),e.gp.place({model:`chai`,x:116,y:104,yaw:Math.PI*.5,scale:1}),e.trucks.push({x:-33,y:62,yaw:Math.PI/2,tint:0xd84b2a,tarp:3115604,cab:!0}),e.trucks.push({x:-33,y:96,yaw:-Math.PI/2,tint:2780083,tarp:0xe8b82a,cab:!0})}var Mp=`assets-4df53a2c/models/trees/`,Np=60,Pp=typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches?70:90,Fp=32,Ip=1280,Lp=8,Rp=192,zp=384,Bp=3,Vp=[{name:`safeda`,files:[`safeda.glb`],weights:[1],height:21,leaf:0xffffff,bark:0xffffff,sway:1,onAxis:[!0],turn:.15},{name:`kikar`,files:[`kikar.glb`],weights:[1],height:7,leaf:0xc4d29a,gain:1.8,bark:0xb8aca0,sway:.8,twice:!0,cover:.5,turn:.3},{name:`poplar`,files:[`poplar_a.glb`,`poplar_bare.glb`],weights:[.65,.35],height:18,leaf:0xffffff,bark:0xe8e2d4,sway:1.1,onAxis:[!0,!0],turn:1},{name:`shisham`,files:[`shisham.glb`,`shisham_b.glb`],weights:[.6,.4],height:13,leaf:0xffffff,bark:0xffffff,sway:1,onAxis:[!0,!0],turn:.6}],Hp=Vp.map(e=>e.name),Up={uTime:{value:0}};function Wp(e){let t=new St;for(let n of[`position`,`normal`,`uv`]){let r=e.getAttribute(n);if(!r)continue;let i=new Float32Array(r.count*r.itemSize);for(let e=0;e<r.count;e++)i[e*r.itemSize]=r.getX(e),i[e*r.itemSize+1]=r.getY(e),r.itemSize>2&&(i[e*r.itemSize+2]=r.getZ(e));t.setAttribute(n,new K(i,r.itemSize))}return e.index&&t.setIndex(new K(new Uint32Array(e.index.array),1)),t.getAttribute(`normal`)||t.computeVertexNormals(),t}function Gp(e){e.computeBoundingBox();let t=e.boundingBox.getCenter(new G),n=e.boundingBox.getSize(new G).multiplyScalar(.5),r=e.getAttribute(`position`),i=e.getAttribute(`normal`),a=new Float32Array(r.count),o=new G,s=new G;for(let e=0;e<r.count;e++){o.fromBufferAttribute(r,e).sub(t);let c=o.y/n.y,l=Math.hypot(o.x/n.x,o.z/n.z)/Math.max(.25,Math.sqrt(Math.max(0,1-c*c*.85)));a[e]=Math.min(1,Math.max(0,Math.max(l,(c-.55)*1.6)))*(.8+.2*Math.min(1,c+1)),o.set(o.x/(n.x*n.x),o.y/(n.y*n.y)*1.3,o.z/(n.z*n.z)).normalize(),s.fromBufferAttribute(i,e),s.dot(o)<0&&s.negate(),s.lerp(o,.72).normalize(),i.setXYZ(e,s.x,s.y,s.z)}e.setAttribute(`aDeep`,new K(a,1))}var Kp=`float dots(vec2 p) { return fract(52.9829189 * fract(dot(floor(p), vec2(0.06711056, 0.00583715)))); }`,qp=e=>`{ vec2 tc = vMapUv * vec2(textureSize(map, 0)); vec2 tx = dFdx(tc); vec2 ty = dFdy(tc);
  diffuseColor.a *= 1.0 + ${e} * max(0.0, 0.5 * log2(max(max(dot(tx, tx), dot(ty, ty)), 1.0))); }`,Jp=qp(.25),Yp=`void limeWash(inout vec3 col, float H, float A, float on) {
  float hh = H - (0.045 * sin(A * 5.0 + 1.0) + 0.03 * sin(A * 13.0));
  float lime = (1.0 - smoothstep(0.92, 0.99, hh)) * on;
  float red = smoothstep(1.0, 1.02, hh) * (1.0 - smoothstep(1.1, 1.12, hh)) * on;
  float lum = dot(col, vec3(0.3, 0.5, 0.2));
  col = mix(col, vec3(0.78, 0.76, 0.68) * (0.8 + 0.9 * lum), lime * 0.93);
  col = mix(col, vec3(0.42, 0.09, 0.07) * (0.7 + 0.6 * lum), red * 0.9);
}`,Xp=`if (diffuseColor.a < 0.06) discard;`,Zp=`mix(0.38, 1.12, smoothstep(0.15, 0.95, vDeep))`;function Qp(e,t,n,r,i=Pp,a=!1){let o=!r&&!a;e.onBeforeCompile=e=>{e.uniforms.uTime=Up.uTime,e.uniforms.uH={value:t},e.uniforms.uCut={value:i},e.uniforms.uSway={value:n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nattribute float aBand;\nuniform float uTime, uH, uCut, uSway;\nvarying float vBandH;\nvarying float vBandOn;\nvarying vec3 vObjP;\nvarying float vNear;\n${o?`attribute float aDeep;
varying float vDeep;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vObjP = position; ${o?`vDeep = aDeep;`:``}
          vBandH = position.y * length(vec3(instanceMatrix[1]));
          vBandOn = aBand;
          vec3 ip = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz;
          float w = clamp(position.y / uH, 0.0, 1.0); w *= w;
          float ph = ip.x * 0.21 + ip.z * 0.17;
          transformed.x += (sin(uTime * 1.1 + ph) * 0.6 + sin(uTime * 2.3 + ph * 1.7) * 0.4) * 0.022 * uH * w * uSway;
          transformed.z += sin(uTime * 0.9 + ph * 0.8) * 0.014 * uH * w * uSway;
          float away = distance(ip, cameraPosition);
          vNear = ${a?`1.0`:`(uCut + ${Lp.toFixed(1)} - away) / ${16 .toFixed(1)}`};
          if (away > uCut${a?``:` + ${Lp.toFixed(1)}`}) transformed *= 0.0;
        }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying float vBandH;\nvarying float vBandOn;\nvarying vec3 vObjP;\nvarying float vNear;\n${o?`varying float vDeep;`:``}\n${Kp}\n${r?Yp:``}`).replace(`#include <map_fragment>`,`${a?``:`if (vNear < 1.0 && dots(gl_FragCoord.xy) >= vNear * 1.6) discard;`}
        #include <map_fragment>
        ${r?`limeWash(diffuseColor.rgb, vBandH, atan(vObjP.z, vObjP.x), vBandOn);`:Jp}
        ${o?`diffuseColor.rgb *= ${Zp};`:``}
        ${a?`diffuseColor.rgb *= mix(vec3(0.5, 0.46, 0.38), vec3(1.0), smoothstep(-0.05, 0.7, vBandH)); // a hedge is dark and dusty at the foot: this is what seats it on the ground`:``}`),o&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,X.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`)).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${$p(`vDeep`)}`))},e.customProgramCacheKey=()=>`tree2-${r?`bark`:`leaf`}-${i}${a?`-hedge`:``}`}var $p=e=>`#if NUM_DIR_LIGHTS > 0
  { float into = saturate(-dot(normal, directionalLights[0].direction)); float at = pow(saturate(dot(-geometryViewDir, directionalLights[0].direction)), 3.0);
    reflectedLight.directDiffuse += directionalLights[0].color * BRDF_Lambert(diffuseColor.rgb * vec3(1.1, 1.0, 0.65)) * into * (0.25 + 0.3 * at) * smoothstep(0.2, 1.0, ${e}); }
#endif`;function em(e,t,n=.12){let r=e.mat,i=new Tt({map:r.map,color:r.color,alphaTest:e.leaf?.3:0,side:r.side,alphaToCoverage:e.leaf});return i.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vN;\n${e.leaf?`attribute float aDeep;
varying float vDeep;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\nvN = normalMatrix * normal;${e.leaf?` vDeep = aDeep;`:``}`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vN;\n${e.leaf?`varying float vDeep;`:``}`).replace(`#include <map_fragment>`,`#include <map_fragment>\n${e.leaf?`${qp(n)}\ndiffuseColor.rgb *= ${Zp};`:``}`).replace(`#include <alphatest_fragment>`,e.leaf?Xp:``).replace(`#include <opaque_fragment>`,`${t?`outgoingLight = normalize(vN) * 0.5 + 0.5;`:``}\n#include <opaque_fragment>`)},i.customProgramCacheKey=()=>`tree-bake2-${e.leaf?n:`bark`}-${t}`,i.toneMapped=!1,i}async function tm(e,t,n=e.height,r=Pp,i=.02,a=1,o=!1){let[s]=await Promise.all([jt().then(()=>xl(Mp+t)),sn()]);s.updateMatrixWorld(!0);let c=new vt().setFromObject(s,!0),l=n/Math.max(1e-6,c.max.y-c.min.y),u=o?0:(c.min.x+c.max.x)/2,d=o?0:(c.min.z+c.max.z)/2,f=new Map;s.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Wp(t.geometry).applyMatrix4(t.matrixWorld);n.translate(-u,-c.min.y-(c.max.y-c.min.y)*i-.25/l,-d),n.scale(l*a,l,l*a);let r=t.material;(f.get(r)??f.set(r,[]).get(r)).push(n)});let p=[],m=0;for(let[t,i]of f){let a=t;if(e.twice&&(a.alphaTest>0||a.transparent))for(let e of[...i])i.push(e.clone().rotateY(2.4).scale(.94,.985,.94));let o=yn(i,!1);i.forEach(e=>e.dispose());let s=a.alphaTest>0||a.transparent||a.alphaMap!=null,c=new at({map:a.map,normalMap:s?null:a.normalMap,color:new W(s?e.leaf:e.bark).multiplyScalar(s?e.gain??1:1),roughness:1,metalness:0,side:s?2:0,alphaTest:s?e.name===`oleander`?.5:.35:0});c.normalMap&&c.normalScale.copy(a.normalScale),c.map&&(c.map.anisotropy=4),s&&e.name!==`oleander`&&(Gp(o),c.alphaToCoverage=!0),Qp(c,n,e.sway,!s,r,e.name===`oleander`);let l=o.getAttribute(`position`);for(let e=0;e<l.count;e++)m=Math.max(m,Math.hypot(l.getX(e),l.getZ(e)));p.push({geo:o,mat:c,leaf:s,lite:s?ln(o,e.name===`oleander`?.4:.45):dn(o,.04,!1)})}return{parts:p,halfW:m,height:n}}var nm=new Map,rm=(...e)=>{if(Y.whole)return tm(...e);let t=`${e[1]}|${e[2]}|${e[3]}`,n=nm.get(t);return n||(nm.set(t,n=tm(...e)),n.catch(()=>nm.delete(t))),n};async function im(e,t){try{let n=await Promise.all(e.files.map((t,n)=>rm(e,t,e.height,Pp,e.sink?.[n]??.02,e.squeeze?.[n]??1,e.onAxis?.[n]))),r=Math.max(...n.map(e=>e.height))*1.03;return{sp:e,si:t,variants:n,halfW:Math.max(Math.max(...n.map(e=>e.halfW))*1.05,r*Rp/zp/2),H:r}}catch(t){return console.warn(`trees: could not load`,e.name,t),null}}var am=null,om=!1;function sm(e,t,n,r,i){let a=Rp*i,o=zp*i,s=a*n,c=o*Bp,l=new Ue(s,c,{samples:4});l.texture.colorSpace=et;let u=new de;e.setRenderTarget(l),e.clear();let d=0;for(let n of t){let t=new R(-n.halfW,n.halfW,n.H,0,.1,400);for(let i of n.variants){let s=i.parts.map(e=>em(e,r,n.sp.cover)),c=new q;i.parts.forEach((e,t)=>c.add(new j(e.geo,s[t]))),u.add(c);for(let n=0;n<Bp;n++){let r=cm(n);t.position.set(Math.sin(r)*100,0,Math.cos(r)*100),t.lookAt(0,0,0),t.updateMatrixWorld(),l.viewport.set(d*a,n*o,a,o),l.scissor.set(d*a,n*o,a,o),l.scissorTest=!0,e.setRenderTarget(l),e.render(u,t)}u.remove(c),s.forEach(e=>e.dispose()),d++}}let f=new Uint8Array(s*c*4);return e.readRenderTargetPixelsAsync(l,0,0,s,c,f).catch(()=>{e.readRenderTargetPixels(l,0,0,s,c,f)}).then(()=>{l.dispose();let e=new Se(f,s,c,T,yt);return e.colorSpace=et,e.generateMipmaps=!0,e.minFilter=ht,e.magFilter=Xe,e.needsUpdate=!0,e.userData.shared=!0,e})}var cm=e=>e*Math.PI/Bp;function lm(e,t){let n=e.getRenderTarget(),r=new W;e.getClearColor(r);let i=e.getClearAlpha(),a=e.shadowMap.autoUpdate,o=e.info.autoReset,s=e.xr.enabled,c=new Ve;e.getViewport(c),e.shadowMap.autoUpdate=!1,e.info.autoReset=!1,e.xr.enabled=!1,e.setClearColor(0,0);let l=t.reduce((e,t)=>e+t.variants.length,0),u=Vp.map(()=>null),d=0;for(let e of t)u[e.si]={si:e.si,base:d,n:e.variants.length,halfW:e.halfW,H:e.H},d+=e.variants.length;let f=Promise.all([sm(e,t,l,!1,1),sm(e,t,l,!0,.5)]);return e.setRenderTarget(n),e.setClearColor(r,i),e.setViewport(c),e.shadowMap.autoUpdate=a,e.info.autoReset=o,e.xr.enabled=s,f.then(([e,t])=>({tex:e,facing:t,cells:l,dims:u}))}var um=()=>new Ne(2,1).translate(0,.5,0);function dm(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}var fm=22,pm=e=>+(!e.wild&&Math.abs(e.y)<fm&&dm(e.x,17)<.68);function mm(e){if(e.wild)return e;let t=Math.abs(e.y),n=dm(e.x*.7,e.y),r=dm(e.y*1.3,e.x);if(t>=fm)return{...e,sc:e.sc*(.72+.5*r)};if(n<.1)return null;let i=dm(Math.floor((e.x+Y.base)/37),e.y>0?5:9),a=i<.36?(e.s+1+Math.floor(i*8.3))%Vp.length:e.s,o=n>.875;return{...e,s:a,sc:o&&e.sc?.34+.24*r:e.sc*(.68+.52*Math.sqrt(r))}}var hm=.3;function gm(e){let t=[];for(let n of e){if(Math.abs(n.y)>=260&&!n.wild)continue;let e=mm(n);e&&e.sc>0&&t.push({x:e.x,y:e.y,r:hm*e.sc*(.84+dm(e.y,e.x)*.32),kind:`tree`})}return t}function _m(e,t,n,r=1){let i=new St;for(let t of Object.keys(e.attributes))i.setAttribute(t,e.getAttribute(t));return i.setIndex(e.index),i.setAttribute(t,new L(n,r)),i.userData.own=[t],i}function vm(e,t){let n=new ne({alphaTest:.3,side:0,map:e.tex,color:t?0xf0f0f0:0xcccccc,alphaToCoverage:!t});return n.userData.noUpgrade=!0,n.onBeforeCompile=n=>{n.uniforms.tFace={value:e.facing},n.uniforms.uTime=Up.uTime,n.vertexShader=`attribute vec4 aVar;
uniform float uTime;
varying float vFar;
varying vec3 vRight, vToCam;
varying float vPaint, vUp, vFlip;
`+n.vertexShader.replace(`#include <uv_vertex>`,``).replace(`#include <begin_vertex>`,`
        mat4 tm = modelMatrix * instanceMatrix; vec3 ip = tm[3].xyz; vec3 to = cameraPosition - ip; float away = length(to);
        to.y = 0.0; to = normalize(to + vec3(1e-4, 0.0, 0.0)); vToCam = to; vRight = vec3(to.z, 0.0, -to.x);
        vec3 own = transpose(mat3(tm)) * to; vFlip = dot(own.xz, aVar.zw) < 0.0 ? -1.0 : 1.0;
        float col = abs(aVar.x) - 1.0; vPaint = aVar.x < 0.0 ? 1.0 : 0.0; vUp = position.y * length(tm[1].xyz);
        vMapUv = vec2((col + 0.5 + (uv.x - 0.5) * vFlip * 0.99) / ${e.cells.toFixed(1)}, (aVar.y + uv.y * 0.998) / ${Bp.toFixed(1)});
        vec3 world = vRight * position.x * length(tm[0].xyz) + tm[1].xyz * position.y; // turned to the camera about its own trunk, lean kept
        float ph = ip.x * 0.21 + ip.z * 0.17; float sw = length(tm[1].xyz) * position.y * position.y; // the full tree's wind (patchTree), so the two stay together while they swap
        world += normalize(tm[0].xyz) * (sin(uTime * 1.1 + ph) * 0.6 + sin(uTime * 2.3 + ph * 1.7) * 0.4) * 0.022 * sw + normalize(tm[2].xyz) * sin(uTime * 0.9 + ph * 0.8) * 0.014 * sw;
        vec3 transformed = inverse(mat3(tm)) * world;
        vFar = ${t?`1.0`:`dot(aVar.zw, aVar.zw) < 0.5 ? 1.0 : (away - ${(Pp-Lp).toFixed(1)}) / ${16 .toFixed(1)}`};
        ${t?``:`if (vFar < 0.0) transformed *= 0.0;`}`),n.fragmentShader=`uniform sampler2D tFace;\nvarying float vFar;\nvarying vec3 vRight, vToCam;\nvarying float vPaint, vUp, vFlip;\n${Kp}\n${Yp}\n`+n.fragmentShader.replace(`#include <map_fragment>`,`${t?``:`if (vFar < 1.0 && dots(gl_FragCoord.xy) < 1.0 - vFar * 1.6) discard;`}
        #include <map_fragment>\n diffuseColor.rgb /= max(diffuseColor.a, 0.08);\n ${qp(.12)}\n if (vPaint > 0.5) limeWash(diffuseColor.rgb, vUp, 0.0, 1.0);`).replace(`#include <alphatest_fragment>`,t?`#include <alphatest_fragment>`:`diffuseColor.a = min(1.0, diffuseColor.a * 1.35); ${Xp}`).replace(`#include <normal_fragment_begin>`,`vec4 fc = texture2D(tFace, vMapUv); vec3 fn = fc.rgb / max(fc.a, 0.08) * 2.0 - 1.0; fn.x *= vFlip;
        vec3 normal = normalize((viewMatrix * vec4(vRight * fn.x + vec3(0.0, fn.y, 0.0) + vToCam * fn.z, 0.0)).xyz); vec3 nonPerturbedNormal = normal;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${$p(`0.6`)}`)},n.customProgramCacheKey=()=>`tree-far3-${e.cells}-${t}`,n}function ym(e,t,n=!1,r){let i=new q;i.name=`real-trees`;let a=Vp.flatMap((n,r)=>e.filter(e=>e.s===r).map(e=>({p:e,yaw:v(t)*6.28,v:.86+v(t)*.22}))),o=Vp.map(()=>[]);for(let e of a){let t=mm(e.p);t&&o[t.s].push({...e,p:t})}let s=[],c=Vp.map(()=>null),l=new Rs(Ps(n)),u=0,d=!1,f=()=>void 0;i.userData.ready=new Promise(e=>{f=e});let p=!1,m=()=>{p&&d&&f()},h=(e,t,n)=>{let r=dm(n.x,n.y),i=0;for(let n=0;n<t;n++)if(i+=e.weights[n],r<i)return n;return t-1},g=new F,_=new W,y=(e,t=1,n=1)=>{let r=.84+dm(e.p.y,e.p.x)*.32,i=.88+dm(e.p.x,e.p.y*1.7)*.24;g.position.set(e.p.x,e.p.z??0,Q(e.p.y));let a=e=>(e-.5)*(.05+.26*Math.abs(e-.5)**1.5*2.8);return g.rotation.set(a(dm(e.p.x,11)),e.yaw,a(dm(e.p.y,13))),g.scale.set(e.p.sc*r*t,e.p.sc*i*n,e.p.sc*r*t),g.updateMatrix(),g.matrix},b=e=>{let t=Vp[e.p.s].turn*(dm(e.p.x,3)-.35);return _.setRGB(e.v*(1+.28*t),e.v*(1+.06*t),e.v*(1-.45*t))},x=()=>{if(d||!am)return;d=!0;let e=am,t=vm(e,n),r=um(),a=e.dims.find(e=>!!e);if(!a)return;let s=new Map,c=Math.PI/Bp;o.forEach((t,n)=>{let r=e.dims[n]??a;for(let e of t){let t=Yt(e.p.x,Ip);(s.get(t)??s.set(t,[]).get(t)).push({r:e,d:r,v:h(Vp[r.si],r.n,e.p)})}});for(let[e,a]of s){let o=new Float32Array(a.length*4);a.forEach((e,t)=>{let r=e.r.p.near??Math.abs(e.r.p.y)<Np,i=e.d.base+e.v+1,a=Math.floor(dm(e.r.p.y,7)*Bp)%Bp,s=0,l=0;if(r){let t=Math.PI/2-e.r.yaw;a=(Math.round(t/c)%Bp+Bp)%Bp,n||(s=Math.sin(cm(a)),l=Math.cos(cm(a)))}o.set([pm(e.r.p)?-i:i,a,s,l],t*4)});let s=new U(_m(r,`aVar`,o,4),t,a.length),u=new vt;a.forEach((e,t)=>{s.setMatrixAt(t,y(e.r,e.d.halfW,e.d.H)),s.setColorAt(t,b(e.r)),u.expandByPoint(new G(e.r.p.x,e.r.p.z??0,Q(e.r.p.y)))}),u.expandByScalar(12),s.castShadow=!1,s.receiveShadow=!1,s.userData.shadowSet=!0,s.name=`tree-far-${e}`,s.instanceMatrix.needsUpdate=!0,s.computeBoundingSphere(),i.add(s),l.add(s,u)}},S=new j(new St().setAttribute(`position`,new H([0,0,0,0,0,0,0,0,0],3)),new Tt({colorWrite:!1,depthWrite:!1}));S.frustumCulled=!1,S.name=`tree-bake`,S.userData.shadowSet=!0,S.onBeforeRender=e=>{if(!(d||!am&&u<Vp.length)){if(am)x(),S.visible=!1,m();else{let t=c.filter(e=>!!e);if(!t.length){S.visible=!1,f();return}om||(om=!0,lm(e,t).then(e=>{am=e}).finally(()=>{om=!1}))}}},i.add(S);let C=(e,t)=>{let a=e.variants.length,o=t=>h(e.sp,a,t),c=t.filter(e=>!n&&(e.p.near??Math.abs(e.p.y)<Np)),l=Pp+Lp+.5;for(let t=0;t<a;t++)for(let n of r?[!1,!0]:[!1]){let a=c.filter(e=>o(e.p)===t&&(!r||e.p.sc<r.bush===n));if(!a.length)continue;let u=e.variants[t],d=Float32Array.from(a,e=>pm(e.p));for(let o of u.parts){let c=new U(_m(o.lite,`aBand`,d),o.mat,a.length);a.forEach((e,t)=>{c.setMatrixAt(t,y(e)),c.setColorAt(t,b(e))}),c.receiveShadow=!0,c.name=`tree-${e.sp.name}-${t}${o.leaf?`l`:`b`}`,i.add(c);let f=r?[{geo:o.geo,mat:o.mat,from:0,to:n?r.lite*.35:r.lite},{geo:o.lite,mat:o.mat,from:n?r.lite*.35:r.lite,to:l}]:[],p=Math.hypot(u.halfW,u.height/2)+1,m=r?Math.min(Fp,r.lite*.7):Fp;n?s.push(new fo(i,c,o.leaf?f:[{geo:o.lite,mat:o.mat,from:0,to:l/2}],p,u.height/2,[`aBand`])):s.push(new fo(i,c,o.leaf&&r?[...f,{geo:ln(o.geo,r.shade),mat:o.mat,from:0,to:0,shadow:!0}]:o.leaf?[{geo:o.geo,mat:o.mat,from:0,to:l},{geo:o.lite,mat:o.mat,from:0,to:0,shadow:!0}]:[{geo:o.geo,mat:o.mat,from:0,to:m},{geo:o.lite,mat:o.mat,from:m,to:l}],Math.hypot(u.halfW,u.height/2)+1,u.height/2,[`aBand`]))}}};return am&&x(),Vp.forEach((e,t)=>{im(e,t).then(e=>{if(c[t]=e,e&&o[t].length&&C(e,o[t]),u++,u===Vp.length){let e=c.map((e,t)=>e?t:-1).filter(e=>e>=0);c.forEach((t,n)=>{!t&&o[n].length&&e.length&&C(c[e[n%e.length]],o[n])}),p=!0,m()}})}),i.userData.tick=(e,t,n=t)=>{if(Up.uTime.value=e,t&&n){for(let e of s)e.tick(n);l.tick(t)}},i}async function bm(e,t){if(am)return[];let n=new Se(new Uint8Array([255,255,255,255]),1,1);n.needsUpdate=!0;let r=new Ne;r.setIndex(new K(new Uint32Array(r.index.array),1)),r.setAttribute(`aDeep`,new K(new Float32Array(4),1));let i=(e,t,r=!1)=>{let i=new at({map:n,normalMap:e?null:n,roughness:1,metalness:0,side:e?2:0,alphaTest:e?.35:0});return e&&!r&&(i.alphaToCoverage=!0),Qp(i,1,1,!e,t,r),i},a=[[i(!1,Pp),`aBand`,1],[i(!0,Pp),`aBand`,1],[i(!0,t?55:80,!0),`aBand`,1],[vm({tex:n,facing:n,cells:Vp.reduce((e,t)=>e+t.files.length,0)},t),`aVar`,4]];a.push([a[1][0],`aBand`,1]);let o=a.map((e,t)=>[...e,t]).filter(([,,,e])=>!t||e===2||e===3).map(([e,t,n,i])=>{let a=_m(r,t,new Float32Array(n),n);i!==1&&i!==4&&a.deleteAttribute(`aDeep`);let o=new U(a,e,1);return i!==4&&o.setColorAt(0,new W),o.receiveShadow=!0,o.castShadow=i===4,o.userData.shadowSet=!0,o}),s=e=>({geo:r,mat:i(e,Pp),leaf:e,lite:r}),c=[...new Set(Vp.map(e=>e.cover))],l=new de;l.matrixWorldAutoUpdate=!0;for(let e of[!1,!0]){l.add(new j(r,em(s(!1),e)));for(let t of c)l.add(new j(r,em(s(!0),e,t)))}l.children.forEach(e=>{e.frustumCulled=!1});let u=new Ue(4,4,{samples:4});u.texture.colorSpace=et;let d=new kt,f=e.getRenderTarget();try{e.setRenderTarget(u);let t=e.compileAsync(l,d);e.setRenderTarget(f),await t;let n=e.getRenderTarget(),r=e.info.autoReset;e.info.autoReset=!1,e.setRenderTarget(u),e.render(l,d),e.setRenderTarget(n),e.info.autoReset=r}catch(t){console.warn(`the tree bake could not be prepared`,t),e.setRenderTarget(f)}finally{u.dispose()}return o[0].userData.bake=l,o}var xm=[[`shrub_a.glb`,1.72],[`shrub_b.glb`,1.56],[`shrub_c.glb`,1.34]],Sm={spots:[]},Cm=22;function wm(e,t){let n=new q;n.name=`median-hedge`,Sm.spots=e;let r=t?55:80,i={name:`oleander`,files:[],weights:[],height:1.6,leaf:0xffffff,bark:0xffffff,sway:.5,turn:0},a=[];return n.userData.ready=Promise.all(xm.map(([e,t])=>rm(i,e,t,r,.1))).then(t=>{let i=new F,o=new W;t.forEach((t,s)=>{let c=e.filter(e=>e.v===s);if(c.length)for(let e of t.parts){if(!e.leaf)continue;let l=new U(_m(e.lite,`aBand`,new Float32Array(c.length)),e.mat,c.length);c.forEach((e,t)=>{i.position.set(e.x,0,e.z),i.rotation.set(0,e.yaw,0),i.scale.set(e.sx,e.sy,e.sx),i.updateMatrix(),l.setMatrixAt(t,i.matrix),o.setRGB(.62+e.t*.34,1.22+e.t*.22,.46+e.t*.14),l.setColorAt(t,o)}),l.name=`hedge-${s}`,n.add(l),a.push(new fo(n,l,[{geo:e.geo,mat:e.mat,from:0,to:Cm},{geo:e.lite,mat:e.mat,from:Cm,to:r}],Math.hypot(t.halfW,t.height)+.3,t.height/2,[`aBand`]))}})}).catch(e=>{console.warn(`median: shrub models did not load`,e)}),n.userData.tick=(e,t,n=t)=>{if(n)for(let e of a)e.tick(n)},n}var Tm={fringeA:{u0:.00391,v0:.74219,u1:.48828,v1:.99219,w:1.7,h:.42},fringeB:{u0:.49609,v0:.74219,u1:.98047,v1:.99219,w:1.7,h:.42},tussockA:{u0:.00391,v0:.32031,u1:.31641,v1:.72656,w:.95,h:.62},tussockB:{u0:.32422,v0:.41406,u1:.57422,v1:.72656,w:.8,h:.5},scrub:{u0:.58203,v0:.38281,u1:.89453,v1:.72656,w:1.3,h:.72},weed:{u0:.00391,v0:.17969,u1:.25391,v1:.30469,w:1,h:.26}},Em=96,Dm=new WeakMap,Om=new vt,km=new ye,Am=new B,jm=new G;function Mm(e){let t=Dm.get(e);if(t)return t;let n=e.attributes.position,r=!n.isInterleavedBufferAttribute&&n.array instanceof Float32Array?n.array:null,i=e.index,a=e.attributes.position,o=i?i.count:a.count;t=new Float32Array(Math.ceil(o/288)*6);for(let e=0,n=0;e<o;e+=288,n+=6){let s=1/0,c=1/0,l=1/0,u=-1/0,d=-1/0,f=-1/0;for(let t=e;t<Math.min(o,e+288);t++){let e=i?i.getX(t):t,n=r?r[e*3]:a.getX(e),o=r?r[e*3+1]:a.getY(e),p=r?r[e*3+2]:a.getZ(e);n<s&&(s=n),n>u&&(u=n),o<c&&(c=o),o>d&&(d=o),p<l&&(l=p),p>f&&(f=p)}t[n]=s,t[n+1]=c,t[n+2]=l,t[n+3]=u,t[n+4]=d,t[n+5]=f}return Dm.set(e,t),t}function Nm(e){return Mm(e.geometry),e.raycast=(t,n)=>{let r=e.geometry;if(r.boundingBox||r.computeBoundingBox(),km.copy(t.ray).applyMatrix4(Am.copy(e.matrixWorld).invert()),!km.intersectBox(r.boundingBox,jm))return;let i=Mm(r),a=r.drawRange.start,o=r.drawRange.count,s=i.length/6,c=-1;try{for(let a=0;a<=s;a++){let o=a*6,l=a<s&&!!km.intersectBox(Om.set(Om.min.set(i[o],i[o+1],i[o+2]),Om.max.set(i[o+3],i[o+4],i[o+5])),jm);l&&c<0?c=a:!l&&c>=0&&(r.setDrawRange(c*Em*3,(a-c)*Em*3),j.prototype.raycast.call(e,t,n),c=-1)}}finally{r.setDrawRange(a,o)}},e}var Pm=3,Fm=6e3,Im=255,Lm=new vt;function Rm(e){if(e.boundingBox)return e.boundingBox;let t=e.getAttribute(`position`).array,n=1/0,r=1/0,i=1/0,a=-1/0,o=-1/0,s=-1/0;for(let e=0;e<t.length;e+=3){let c=t[e],l=t[e+1],u=t[e+2];c<n&&(n=c),c>a&&(a=c),l<r&&(r=l),l>o&&(o=l),u<i&&(i=u),u>s&&(s=u)}return e.boundingBox=new vt(new G(n,r,i),new G(a,o,s))}function*zm(e,t){let n=Object.keys(e[0].geo.attributes),r=e.reduce((e,t)=>e+t.geo.getAttribute(`position`).count,0),i=new St,a=0;for(let t of n){let n=t===`normal`,o=n?4:e[0].geo.getAttribute(t).itemSize,s=n?new Int8Array(r*o):new Float32Array(r*o),c=0;for(let r of e){let e=r.geo.getAttribute(t),i=e.array;if(!n)s.set(i,c);else for(let t=0;t<e.count;t++)for(let e=0;e<3;e++)s[c+t*4+e]=Math.round(Math.max(-1,Math.min(1,i[t*3+e]))*127);c+=e.count*o,a+=e.count*(n?4:1),a>6e4&&(a=0,yield)}i.setAttribute(t,new K(s,o,n))}let o=0;for(let n=0;n<t;n++)for(let t of e)o+=t.tris[n].length;let s=r>65535?new Uint32Array(o):new Uint16Array(o),c=[],l=0;for(let n=0;n<t;n++){let t=new Uint32Array(e.length+1),r=0;for(let i=0;i<e.length;i++){let o=e[i],c=o.tris[n];t[i]=l;for(let e=0;e<c.length;e++)s[l++]=c[e]+r;r+=o.geo.getAttribute(`position`).count,a+=c.length,a>2e5&&(a=0,yield)}t[e.length]=l,c.push(t),yield}return i.setIndex(new K(s,1)),{geo:i,at:c}}function Bm(e,t){let n=new Int32Array(e.length/3).fill(-1),r=0;for(let e=0;e<t.length;e++)n[t[e]]<0&&(n[t[e]]=r++);let i=new Float32Array(r*3);for(let t=0;t<n.length;t++){let r=n[t]*3;r<0||(i[r]=e[t*3],i[r+1]=e[t*3+1],i[r+2]=e[t*3+2])}let a=r>65535?new Uint32Array(t.length):new Uint16Array(t.length);for(let e=0;e<t.length;e++)a[e]=n[t[e]];return{pos:i,ix:a}}var Vm=class{reach;meshes=[];boxes=[];want;had;caster=null;constructor(e,t,n,r,i,a,o,s=!0){this.reach=a,this.at=r.at;for(let e of a)this.far=Math.max(this.far,e[e.length-1],o?160:0);for(let e of i)this.boxes.push(Rm(e.geo).clone());this.want=new Uint8Array(i.length).fill(Im),this.had=new Uint8Array(i.length).fill(254);let c=this.boxes.reduce((e,t)=>e.union(t),new vt),l=n=>{let i=new St;for(let[e,t]of Object.entries(r.geo.attributes))i.setAttribute(e,t);i.setIndex(r.geo.index),i.setDrawRange(0,0),i.boundingBox=c,i.boundingSphere=c.getBoundingSphere(new ze);let a=new j(i,t);return a.name=n,a.frustumCulled=!1,a.receiveShadow=!0,a.userData.shadowSet=a.userData.bent=!0,a.visible=!1,a.raycast=()=>void 0,e.add(a),uo(a,e),ys(a)};if(o!==`only`)for(let e=0;e<Pm;e++)this.meshes.push(l(n));if(o){let e=this.caster=l(`${n}-s`);if(io.caster(e),o===`only`){this.frame=e;return}}let u=new St;if(s){let e=Math.min(1,this.at.length-1),t=Bm(r.geo.getAttribute(`position`).array,r.geo.index.array.subarray(this.at[e][0],this.at[e][i.length]));u.setAttribute(`position`,new K(t.pos,3)),u.setIndex(new K(t.ix,1))}u.boundingBox=c,u.boundingSphere=c.getBoundingSphere(new ze);let d=new j(u,t);d.name=`${n}-ray`,d.visible=!1,d.userData.shadowSet=d.userData.bent=d.userData.ray=!0,s?Nm(d):d.raycast=()=>void 0,e.add(d),uo(d,e),this.frame=d}at;frame;move(e){for(let t of[...this.meshes,...this.caster?[this.caster]:[],this.frame])e.add(t),uo(t,e)}far=0;whole=new vt;off=!1;flat=null;place=new Float32Array(16);world(){let e=this.frame.matrixWorld.elements,t=!!this.flat;for(let n=0;t&&n<16;n++)this.place[n]!==Math.fround(e[n])&&(t=!1);return t||(this.moved=!0,this.place.set(e),this.flat??=new Float32Array(this.boxes.length*6),this.boxes.forEach((e,t)=>{Lm.copy(e).applyMatrix4(this.frame.matrixWorld),Lm.min.toArray(this.flat,t*6),Lm.max.toArray(this.flat,t*6+3),t===0?this.whole.copy(Lm):this.whole.union(Lm)})),this.flat}turn=io.next();moved=!0;tick(e){let t=this.world();if(!this.moved&&io.wait(this.turn))return;this.moved=!1;let n=e.matrixWorld.elements,r=n[12],i=n[13],a=n[14],o=io.shadow,s=io.planes.planes,c=!0,l=-1,u=-1,d=this.whole;if(Math.hypot(Math.max(d.min.x-r,0,r-d.max.x),Math.max(d.min.z-a,0,a-d.max.z))>=this.far){if(!this.off){this.off=!0,this.had.fill(Im);for(let e of this.meshes)e.visible=!1;this.caster&&(this.caster.userData.on=!1)}return}this.off=!1;for(let e=0,n=0;e<this.boxes.length;e++,n+=6){let d=t[n],f=t[n+1],p=t[n+2],m=t[n+3],h=t[n+4],g=t[n+5],_=this.reach[e],v=r<d?d-r:r>m?r-m:0,y=i<f?f-i:i>h?i-h:0,b=a<p?p-a:a>g?a-g:0,x=v*v+y*y+b*b,S=0;for(;S<_.length&&x>=_[S]*_[S];)S++;let C=S<_.length?S:Im;if(C!==Im&&io.known)for(let e=0;e<6;e++){let t=s[e],n=t.normal;if(n.x*(n.x>0?m:d)+n.y*(n.y>0?h:f)+n.z*(n.z>0?g:p)+t.constant<0){C=Im;break}}if(C===Im&&S<_.length&&io.mirror.on&&io.inMirror((d+m)/2,(p+g)/2,Math.hypot(m-d,g-p)/2)&&(C=S),this.want[e]=C,C!==this.had[e]&&(c=!1),this.caster&&o.on&&x<25600){let t=Math.hypot(m-d,h-f,g-p)/2,n=(d+m)/2-o.c.x,r=(f+h)/2-o.c.y,i=(p+g)/2-o.c.z;Math.abs(n*o.r.x+r*o.r.y+i*o.r.z)<o.half+t&&Math.abs(n*o.u.x+r*o.u.y+i*o.u.z)<o.half+t&&(l<0&&(l=e),u=e)}}if(this.caster){let e=this.at[Math.min(1,this.at.length-1)];this.caster.userData.on=l>=0,l>=0&&this.caster.geometry.setDrawRange(e[l],e[u+1]-e[l])}if(c)return;this.had.set(this.want);let f=Hm(this.want,this.at,Pm,Fm);this.meshes.forEach((e,t)=>{let n=f[t];if(e.visible=!!n,n){let t=this.at[n[0]];e.geometry.setDrawRange(t[n[1]],t[n[2]]-t[n[1]])}})}};function Hm(e,t,n,r){let i=[];for(let t=0;t<e.length;t++){let n=e[t];if(n===Im)continue;let r=i[i.length-1];r&&r[0]===n&&r[2]===t?r[2]=t+1:i.push([n,t,t+1])}let a=(e,n,r)=>(t[e][r]-t[e][n])/3;for(;i.length>1;){let e=0,t=1/0;for(let n=0;n+1<i.length;n++){let r=i[n],o=i[n+1],s=a(Math.min(r[0],o[0]),r[1],o[2])-a(r[0],r[1],r[2])-a(o[0],o[1],o[2]);s<t&&(t=s,e=n)}if(t>r&&i.length<=n)break;let o=i[e],s=i[e+1];i.splice(e,2,[Math.min(o[0],s[0]),o[1],s[2]])}return i}var Um=(e,t,n)=>{let r=new Se(e,1,1,T,t);return r.name=n,r.userData.shared=!0,r.needsUpdate=!0,r},Wm=Um(new Uint8Array([255,255,255,255]),yt,`white`),Gm=Um(new Uint16Array([.5,.5,1,1].map(E.toHalfFloat)),ue,`straight-out`),Km=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function qm(e){let t=e;if(t.type!==`MeshStandardMaterial`||!t.userData.lamplit&&(Km(t,`onBeforeCompile`)||Km(t,`customProgramCacheKey`))||t.userData.vclass||t.bumpMap||t.displacementMap||t.lightMap||t.alphaMap||t.envMap)return;let n=t.normalMap||t.roughnessMap||t.metalnessMap||t.aoMap,r=t.version,i=[t.map,t.normalMap,t.roughnessMap,t.metalnessMap,t.aoMap].filter(Boolean).length;t.map??=Wm,n&&(t.normalMap??=Gm,t.roughnessMap??=Wm,t.metalnessMap??=Wm,t.aoMap??=Wm),Zm(t),i!==(n?5:1)&&r===t.version&&(t.needsUpdate=!0)}function Jm(e){Rt(e,!1),e.userData.lamplit=!0}function Ym(e){if(e.type!==`MeshPhysicalMaterial`)return e;let t=new at;return at.prototype.copy.call(t,e),t.defines={STANDARD:``},t}var Xm=`.2.c.2c.2k.i.2i.i2k.2it.ic.f.f2.fc.f2c.f2k.f2t.f2x.f2ig.f2ic.f2iIc.e2.fe2.f2s.s.2s.2x.cl.2cl.fcl.f2cl.2ckl`.split(`.`);function Zm(e){e.side===0&&!e.defines?.DOUBLE_SIDED&&(e.defines={...e.defines,DOUBLE_SIDED:``},e.needsUpdate=!0)}function Qm(){let e=new q;e.name=`book`;for(let t of Xm){let n=e=>t.includes(e),r=new Ne,i=r.attributes.position.count;!n(`i`)&&!n(`s`)&&r.setAttribute(`normal`,new K(new Int8Array(i*4),4,!0)),n(`c`)&&r.setAttribute(`color`,new K(new Float32Array(i*3),3)),n(`g`)&&r.setAttribute(`tangent`,new K(new Float32Array(i*4),4));let a=new at({map:Wm,side:n(`2`)?2:0,vertexColors:n(`c`),alphaTest:n(`k`)?.5:0,transparent:n(`t`),forceSinglePass:!0,flatShading:n(`x`),...n(`f`)?{normalMap:Gm}:{},...n(`e`)?{emissiveMap:Wm}:{}});n(`l`)&&Jm(a),qm(a);let o;if(n(`i`)){let e=new U(r,a,1);n(`I`)&&(e.instanceColor=new L(new Float32Array(3),3)),o=e}else if(n(`s`)){r.setAttribute(`normal`,((e,t,n)=>new _t(new dt(e,4),t,0,n))(new Int8Array(i*4),3,!0)),r.setAttribute(`uv`,new K(new Uint16Array(i*2),2,!0)),r.setAttribute(`skinIndex`,new K(new Uint8Array(i*4),4)),r.setAttribute(`skinWeight`,new K(new Uint8Array(i*4),4,!0));let e=new Ie(r,a),t=new ft;e.add(t),e.bind(new Le([t])),o=e}else o=new j(r,a);o.castShadow=!n(`t`),o.userData.shadowSet=!0,e.add(o)}return e}var $m=640,eh=3,th=new at({name:`lit-on`,vertexColors:!0,roughness:.4,metalness:0,emissive:new W(1,.72,.38),emissiveIntensity:0}),nh=new at({name:`lit-off`,vertexColors:!0,roughness:.35,metalness:0});th.userData.noUpgrade=!0,nh.userData.noUpgrade=!0;function rh(e){th.emissiveIntensity=3.5*e}var ih=e=>{let t=e;return!t.map&&!e.transparent&&t.opacity===1&&(/glass|window/i.test(e.name)||!!t.emissive&&t.emissive.getHex()!==0)},ah=e=>{let t=e.emissive;return!!t&&t.getHex()!==0},oh=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)<.55},sh=new Tt({name:`shade`}),ch=new Tt({name:`shade-d`,side:2});sh.userData.shared=ch.userData.shared=sh.userData.noUpgrade=ch.userData.noUpgrade=!0;var lh=new at({name:`flat`}),uh=new at({name:`atlas`}),dh=new at({name:`atlas-d`}),fh=512,ph=2048,mh=4,hh=class{keep;shared;c=null;g=null;rects=new Map;x=0;y=0;rowH=0;used=0;live=null;dirty=!1;constructor(e=!1,t=e){this.keep=e,this.shared=t}ctx(){return this.g||=(this.c=document.createElement(`canvas`),this.c.width=ph,this.c.height=ph,this.c.getContext(`2d`)),this.g}reserve(e,t,n){let r=`${t}x${n}`,i=this.rects.get(e);i||this.rects.set(e,i=new Map);let a=e.width,o=e.height;{let e=Math.min(1,(t*n>1?128:256)/Math.max(a,o));a=Math.max(8,Math.round(a*e)),o=Math.max(8,Math.round(o*e))}if(i.has(r)){let e=i.get(r);return e?{rect:e,tw:a,th:o}:null}let s=t*a,c=n*o,l=mh;if(this.x+s+8>ph&&(this.y+=this.rowH,this.x=0,this.rowH=0),this.y+c+8>ph||typeof document>`u`)return i.set(r,null),null;let u=this.ctx(),d=this.x+l,f=this.y+l;u.save(),u.beginPath(),u.rect(d-l,f-l,s+8,c+8),u.clip();for(let r=-1;r<=n;r++)for(let n=-1;n<=t;n++)u.drawImage(e,d+n*a,f+r*o,a,o);u.restore(),this.x+=s+8,this.rowH=Math.max(this.rowH,c+8),this.used=Math.max(this.used,this.y+this.rowH),this.dirty=!0;let p={x:d,y:f,w:s,h:c};return i.set(r,p),{rect:p,tw:a,th:o}}texture(){if(this.keep){if(!this.live&&this.ctx()){let e=this.live=new Je(this.c);e.colorSpace=Fe,e.flipY=!1,e.anisotropy=4,e.userData.shared=this.shared,this.shared||ws(e)}else this.live&&this.dirty&&(this.live.needsUpdate=!0);return this.dirty=!1,this.live}if(!this.c||!this.used)return null;let e=64;for(;e<this.used;)e*=2;let t=document.createElement(`canvas`);t.width=ph,t.height=e,t.getContext(`2d`).drawImage(this.c,0,0,ph,e,0,0,ph,e);let n=ws(new Je(t));return n.colorSpace=Fe,n.flipY=!1,n.anisotropy=4,n.repeat.set(1,ph/e),this.c=null,this.g=null,n}},gh=new WeakMap;function _h(e){let t=gh.get(e);if(t)return t;let n=e.clone(),r=n.map,i=r?.image;if(r&&i&&typeof document<`u`){let e=document.createElement(`canvas`);e.width=i.width,e.height=i.height;let t=e.getContext(`2d`,{willReadFrequently:!0});t.drawImage(i,0,0);let a=t.getImageData(0,0,e.width,e.height),o=a.data;for(let e=0;e<o.length;e+=4){let t=Math.min(255,(.299*o[e]+.587*o[e+1]+.114*o[e+2])*1.12);o[e]=o[e+1]=o[e+2]=t}t.putImageData(a,0,0);let s=new Je(e);s.colorSpace=r.colorSpace,s.flipY=r.flipY,s.wrapS=r.wrapS,s.wrapT=r.wrapT,s.anisotropy=r.anisotropy,s.channel=r.channel,s.userData.shared=!0,n.map=s}return gh.set(e,n),n}var vh=new Map;function yh(e,t){let n=`${e.uuid}|${t}`,r=vh.get(n);return r||(r=new at({name:e.name,color:t,roughness:.85,metalness:0}),vh.set(n,r)),r}var bh=e=>e.name===`paintmask`;function xh(e){e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`  diffuseColor.rgb *= mix(vec3(1.0), vColor.rgb, 1.0 - sampledDiffuseColor.a);`)},e.customProgramCacheKey=()=>`paint-sheet`,e.userData.noUpgrade=!0}var Sh=new Map,Ch={url:``},wh={url:``,doubleSided:!0};function Th(e){let t=Sh.get(e);return t||(t=new at({vertexColors:!0,roughness:.85,metalness:0,side:e.doubleSided?2:0}),Rt(t,!0),Sh.set(e,t)),t}var Eh=e=>{let t=Rm(e);return Math.max(t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z)},Dh=[.004,.03,.15,.36],Oh=[38,140,340],kh=.06,Ah=e=>Math.min(.15,Math.max(kh,e*.02)),jh=e=>!e.transparent&&e.alphaTest===0&&!ih(e),Mh=e=>[Oh[0],Oh[1],Math.min(Oh[2],e),e],Nh=e=>Math.max(0,Math.min(5,Yt(e,$m)));function Ph(e){let t=new St;for(let n of[`position`,`normal`,`uv`,`uv1`,`color`]){let r=e.getAttribute(n);if(!r)continue;let i=n===`color`?3:r.itemSize,a=new Float32Array(r.count*i);for(let e=0;e<r.count;e++)for(let t=0;t<i;t++)a[e*i+t]=t===0?r.getX(e):t===1?r.getY(e):r.getZ(e);t.setAttribute(n,new K(a,i))}return e.index&&t.setIndex((e.index.array instanceof Uint32Array,new K(new Uint32Array(e.index.array),1))),e.groups.forEach(e=>t.addGroup(e.start,e.count,e.materialIndex)),t}var Fh=class{atlas=new hh(!0);mats=new Map;atlasMats=new Map;models=new Map};function Ih(e,t){let n=.001;for(let r of t)n=Math.max(n,r.w||r.d||r.h?Math.max((r.w??0)/e.x,(r.d??0)/e.z,(r.h??0)/e.y):r.scale??1);return n}var Lh=(e,t)=>{let n=n=>e.filter(e=>Math.abs(e.x-t)<n),r=n(800),i=new Set(r.map(e=>e.model));return n(1100).filter(e=>Math.abs(e.x-t)<800||i.has(e.model))};function Rh(e,t){let n=t.map(e=>({...e,kind:`post`}));for(let t of e)t.model!==`post`&&t.model!==`pillar`||(t.lift??0)>.5||n.push({x:t.x,y:t.y,r:Math.min(1.3,Math.max(t.w??.2,t.d??.2)/2),kind:`post`});return n}var zh=class{defs;low;kit;group=new q;placements=[];flatParts=new Map;texParts=new Map;matCache;litParts=new Map;files=new Map;ground=null;atlas;pose=null;atlasParts=new Map;shades=new Map;runs=[];lateRuns=[];get models(){return this.kit?.models??this.own}own=new Map;forget(){for(let{base:e}of this.own.values())for(let t of[...e.meshes,...e.shade])t.geo.dispose();this.own.clear()}constructor(e,t,n){this.defs=e,this.low=t,this.kit=n,this.atlas=n?.atlas??new hh(!0,!1),this.matCache=n?.mats??new Map,this.atlasMats=n?.atlasMats??new Map,this.group.name=`gltf-props`}tick(e){for(let t of this.runs)t.tick(e)}get placed(){return this.placements}place(e){if(this.low&&e.lowSkip)return;let t=this.low&&e.soft===void 0?this.defs[e.model]?.lowFrom:void 0;this.placements.push(t?{...e,soft:t}:e)}farFrom=1/0;whole=Promise.resolve();late=null;farUp=!0;want=null;wake=()=>void 0;up=[];before=null;here(e){return this.farUp||e<this.farFrom-80||this.up.some(t=>Math.abs(e-t)<400)?!0:(this.want===null&&(this.want=e,ql(1/0),this.wake()),!1)}async build(){let e=this.placements.filter(e=>e.x>=this.farFrom);if(!e.length)return this.put(this.placements).then(()=>this.forget());this.farUp=!1;let t=new Set(e),n=this.put(this.placements.filter(e=>!t.has(e)));return this.whole=n.then(async()=>{let t=e,n=At();for(;t.length;){this.want===null&&await Promise.race([n,new Promise(e=>{this.wake=e})]);let e=this.want,r=e===null?t:Lh(t,e),i=new Set(r);t=t.filter(e=>!i.has(e));let a=this.late=new q;ql(e===null?eh:1/0);try{await this.put(r),await this.before?.(a)}finally{ql(1/0),this.late=null;for(let e of this.lateRuns)e.move(this.group);this.runs.push(...this.lateRuns.splice(0))}e!==null&&(this.up.push(e),this.want=null)}}).finally(()=>{this.farUp=!0,this.forget()}),n}async put(e){if(!e.length)return;let t=!!this.kit||!!this.late;await sn();let n=[...new Set(e.map(e=>e.model))];for(let e of n){let t=this.defs[e];if(t&&!this.files.has(t.url)){let e=xl(t.part&&!bl(t.url)?t.part:t.url);e.catch(()=>void 0),this.files.set(t.url,e)}}for(let r of n){let n=this.defs[r];if(!n)console.warn(`gltf-props: no model`,r);else{try{let i=await this.files.get(n.url);if(t){await Xl(),await this.bakeSlowly(r,n,i,e);continue}for(let t of this.bake(r,n,i,e));}catch(e){console.warn(`gltf-props: failed`,r,e)}await new Promise(e=>setTimeout(e,0))}}if(t)for(let e of this.flushAll())await Xl();else for(let e of this.flushAll());}async bakeSlowly(e,t,n,r){for(let i of this.bake(e,t,n,r))await Xl()}*addMesh(e,t,n,r=!1){let i=e=>Rm(e.geo).min.x+Rm(e.geo).max.x,a=e.map(e=>({p:e,x:i(e)+(e.away?1e5:0)})).sort((e,t)=>e.x-t.x).map(e=>e.p),o=yield*zm(a,r?1:Dh.length);(this.late?this.lateRuns:this.runs).push(new Vm(this.late??this.group,t,n,o,a,a.map(e=>e.reach),r?`only`:!t.transparent&&t.alphaTest>0&&n!==`lit`,!this.low)),yield}*flushAll(){let e=this.atlas.texture();if(e)for(let[t,n]of this.atlasParts)yield*this.addMesh(n,this.atlasMat(e,t.endsWith(`d`)?2:0),`atlas`);this.atlasParts.clear();for(let{mat:e,geos:t}of this.texParts.values())yield*this.addMesh(t,e,`tex`);this.texParts.clear();for(let[e,t]of this.flatParts)yield*this.addMesh(t,Th(e.endsWith(`|1`)?wh:Ch),`flat`);this.flatParts.clear();for(let[e,t]of this.litParts)yield*this.addMesh(t,e.endsWith(`on`)?th:nh,`lit`);this.litParts.clear();for(let[e,t]of this.shades)yield*this.addMesh(t,e.endsWith(`d`)?ch:sh,`props`,!0);this.shades.clear()}atlasMats;atlasMat(e,t){let n=this.atlasMats.get(t);return n||(n=new at({name:`atlas`,map:e,vertexColors:!0,roughness:.85,metalness:0,side:t}),Rt(n,!1),this.atlasMats.set(t,n)),n}*extract(e,t,n){let r=t.clone(!0),i=new q;i.rotation.set(We.degToRad(e.rotX??0),We.degToRad(e.rotY??0),0,`YXZ`),i.add(r),i.updateMatrixWorld(!0);let a=[],o=new vt,s=t=>{for(let n=t;n;n=n.parent)if(e.drop?.includes(n.name))return!0;return!1},c=t=>{if(!e.only)return!0;for(let n=t;n;n=n.parent)if(e.only.includes(n.name))return!0;return!1};r.traverse(t=>{let n=t;if(!n.isMesh||s(n)||!c(n))return;let r=Ph(n.geometry);if(e.facet){let e=r.index?r.toNonIndexed():r;e.computeVertexNormals(),r=e}r.applyMatrix4(n.matrixWorld),r.getAttribute(`uv`)||r.setAttribute(`uv`,new K(new Float32Array(r.getAttribute(`position`).count*2),2)),r.getAttribute(`normal`)||r.computeVertexNormals(),r.computeBoundingBox(),o.union(r.boundingBox);let i=(Array.isArray(n.material)?n.material:[n.material]).map(t=>e.plain?.[t.name]===void 0?e.neutral?.includes(t.name)?_h(t):t:yh(t,e.plain[t.name]));if(i.length>1&&r.groups.length)for(let e of r.groups){let t=r.clone();t.clearGroups();let o=r.getIndex(),s=[];for(let t=e.start;t<e.start+e.count;t++)s.push(o.getX(t));t.setIndex(s),a.push({geo:t,mat:i[e.materialIndex??0],node:n.name})}else a.push({geo:r,mat:i[0],node:n.name})});let l=o.getSize(new G),u=o.getCenter(new G),d=new B().makeTranslation(-u.x,-o.min.y,-u.z);if(!e.keepFrame)for(let e of a)e.geo.applyMatrix4(d);let f=[],p=n(l);for(let t of a){let n=ih(t.mat),r=en(t.geo,tn(t.geo,Dh[0]/p,!1,!1)),i=[new Uint32Array(r.index.array)];yield;for(let t of Dh.slice(1))r.setIndex(new K(i[i.length-1],1)),i.push(tn(r,t/p,!n,!0,e.rough||this.low&&e.lowFrom?1:i.length>(this.low?2:1)?3:void 0)),yield;r.setIndex(null),f.push({geo:r,mat:t.mat,node:t.node,tris:i})}let m=[];for(let t of[!1,!0]){let n=f.filter(n=>jh(n.mat)&&(e.doubleSided||n.mat.side===2)===t),r=n.length?pn(n.map(e=>({geo:e.geo,tris:e.tris[1]})),Ah(Math.max(l.x,l.y,l.z)*p)/p):null;r&&m.push({...r,two:t}),yield}return{meshes:f,size:l,shade:m}}*bake(e,t,n,r){let i=this.models.get(e),a=i?.base??(yield*this.extract(t,n,t=>Ih(t,this.placements.filter(t=>t.model===e)))),o=r.filter(t=>t.model===e),s=this.matCache,c=(e,n,r)=>{let i=e.uuid+(n?`t`:``)+(r?`l`:``)+(t.doubleSided?`d`:``)+(t.gain??``),a=s.get(i);if(a)return a;if(a=e.clone(),a.isMeshPhysicalMaterial){let e=a;a=new at({name:e.name,color:e.color,map:e.map,normalMap:e.normalMap,roughness:e.roughness,metalness:0,alphaTest:e.alphaTest,side:e.side,transparent:e.transparent,opacity:e.opacity})}let o=a;return`metalness`in o&&(o.metalness=0,o.roughness<.6&&(o.roughness=.8)),t.gain&&o.color?.multiplyScalar(t.gain),t.doubleSided&&(a.side=2),a.forceSinglePass=!0,n&&(a.vertexColors=!0),r&&Jm(a),bh(e)&&(o.roughness=.6,xh(a)),o.map||(o.envMapIntensity=.8),s.set(i,a),a},l=new Map,u=e=>{let t=e;return!t.map&&!e.transparent&&t.opacity===1},d=new Map,f=[],p=i?.inAtlas??new Map;if(!i)for(let e of a.meshes){let n=e.mat,r=n.map?.image,i=e.tris[0].length/3,a=!!n.normalMap||!!n.roughnessMap||!!n.metalnessMap||!!n.aoMap;if(!(n.map&&!n.map.isCompressedTexture&&!bh(n)&&r&&r.width>0&&r.width<=fh&&r.height>0&&r.height<=fh&&n.map.channel===0&&n.map.repeat.x===1&&n.map.repeat.y===1&&n.map.offset.x===0&&n.map.offset.y===0&&n.map.rotation===0&&!e.mat.transparent&&n.opacity===1&&n.alphaTest===0&&(!a||i<1e3)&&!n.alphaMap&&!n.emissiveMap&&!ah(e.mat)&&!ih(e.mat)&&!(n.transmission>0)))continue;let o=e.geo.getAttribute(`uv`),s=1e9,c=-1e9,l=1e9,u=-1e9;for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getY(e);t<s&&(s=t),t>c&&(c=t),n<l&&(l=n),n>u&&(u=n)}let d=Math.floor(s+.06),f=Math.floor(l+.06),m=Math.max(1,Math.ceil(c-d-.06)),h=Math.max(1,Math.ceil(u-f-.06));if(m>4||h>4||(m>1||h>1||d!==0||f!==0)&&n.map.wrapS!==1e3)continue;let g=this.atlas.reserve(r,m,h);if(!g)continue;let{rect:_,tw:v,th:y}=g,b=(e,t)=>Math.min(t,Math.max(0,e));for(let e=0;e<o.count;e++)o.setXY(e,(_.x+b(o.getX(e)-d,m)*v)/ph,(_.y+b(o.getY(e)-f,h)*y)/ph);p.set(e,t.doubleSided||n.side===2)}i||this.models.set(e,{base:a,inAtlas:p}),yield;let m=(e,t)=>ih(e.mat)?t?th:nh:p.has(e)?p.get(e)?dh:uh:u(e.mat)?lh:e.mat;for(let e of a.meshes)for(let t of[!0,!1]){let n=m(e,t);d.has(n)||(d.set(n,f.length),f.push(n))}let h=new B,g=new fe,_=new pe,v=new G,y=new G,b=new W,x=0;for(let e of o){let n=e.w?e.w/a.size.x:e.scale??1,r=e.d?e.d/a.size.z:e.scale??1,i=e.h?e.h/a.size.y:e.w&&e.d?Math.sqrt(n*r):e.scale??1,o=this.pose?this.pose(e.x,e.y):null;if(this.pose&&!o)continue;let s=e.yaw+(o?.h??0);y.set((o?.x??e.x)+(e.ox??0)*Math.cos(s),(e.lift??0)+(this.ground?this.ground(e.x,e.y):0),-(o?.y??e.y)-(e.ox??0)*Math.sin(s)),g.setFromEuler(_.set(0,s,0)),v.set(n,i,r),h.compose(y,g,v);let c=Nh(e.x),f=e.far?Is(this.low):a.size.y*i<3?Fs(this.low):Ps(this.low),S=oh(e.x,e.y),C=Math.abs(e.y)>110;if(!e.noShade)for(let e of a.shade){let t=e.geo.clone();t.boundingBox=t.boundingSphere=null,t.applyMatrix4(h);let n=`${c}|${C?`a`:`r`}${e.two?`d`:`s`}`;(this.shades.get(n)??this.shades.set(n,[]).get(n)).push({away:C,geo:t,tris:[e.tris],reach:[0]})}a.meshes.forEach(n=>{let r=n.geo.clone();r.boundingBox=r.boundingSphere=null,r.applyMatrix4(h);let i=e.tint!==void 0&&!!(t.tintNodes?.includes(n.node)||t.tintNodes?.[0]===`*`),a=e.tint2!==void 0&&!!t.tint2Nodes?.includes(n.node),o=p.has(n),s=u(n.mat)||ih(n.mat),g=r.getAttribute(`color`),_=bh(n.mat),v=!_&&t.maskTint&&e.tint!==void 0?r.getAttribute(`uv1`):null,w=!!t.lamplit&&!_&&!s&&!o&&!n.mat.transparent,T=w||_||s||o||!!g||!!v||e.tint!==void 0&&!!t.tintNodes||e.tint2!==void 0&&!!t.tint2Nodes;if(T){let c=r.getAttribute(`position`).count,l=new Float32Array(c*3);b.set(a?e.tint2:e.tint===void 0?0xffffff:e.tint);let u=s||o?n.mat.color:null,d=(s||o)&&t.gain?t.gain:1;for(let e=0;e<c;e++){let t=g?g.getX(e):1,n=g?g.getY(e):1,r=g?g.getZ(e):1;if(u&&(t*=u.r*d,n*=u.g*d,r*=u.b*d),v){let i=v.getX(e);t*=1+(b.r-1)*i,n*=1+(b.g-1)*i,r*=1+(b.b-1)*i}else(_||i||a)&&(t*=b.r,n*=b.g,r*=b.b);l[e*3]=t,l[e*3+1]=n,l[e*3+2]=r}let f=e.lamp??t.lamplit;if(f&&(s||o||w)&&!ih(n.mat))for(let t=0;t<l.length;t++)l[t]+=8*(f+(e.timed?2:0));r.setAttribute(`color`,new K(l,3))}if(s){let e=t.wear?.[n.mat.name]??t.wear?.[`*`]??0,i=r.getAttribute(`uv`),a=r.getAttribute(`position`);for(let t=0;t<i.count;t++)i.setXY(t,e,a.getY(t)-y.y)}r.deleteAttribute(`uv1`);let E=`${d.get(m(n,S||ah(n.mat)))}|${c}|${+!!T}`;(l.get(E)??l.set(E,[]).get(E)).push({away:C,geo:r,tris:e.soft?n.tris.map((t,r)=>r<e.soft?n.tris[e.soft]:t):n.tris,reach:Mh(e.far?f:Math.min(f,(this.low?70:170)*Eh(r)))}),x+=r.getAttribute(`position`).count}),x>12e3&&(x=0,yield)}for(let[e,n]of l){let[r,,i]=e.split(`|`).map(Number),a=f[r];if(a===th||a===nh){let t=`${e.split(`|`)[1]}|${a===th?`on`:`off`}`;(this.litParts.get(t)??this.litParts.set(t,[]).get(t)).push(...n);continue}if(a===uh||a===dh){let t=`${e.split(`|`)[1]}|${a===dh?`d`:`s`}`;(this.atlasParts.get(t)??this.atlasParts.set(t,[]).get(t)).push(...n);continue}if(a===lh){let r=`${e.split(`|`)[1]}|${+!!t.doubleSided}`;(this.flatParts.get(r)??this.flatParts.set(r,[]).get(r)).push(...n);continue}let o=c(a,i===1,!!t.lamplit&&!bh(a)&&!a.transparent),s=`${o.uuid}|${e.split(`|`)[1]}`;(this.texParts.get(s)??this.texParts.set(s,{mat:o,geos:[]}).get(s)).geos.push(...n)}this.low}},$=`assets-4df53a2c/models/props/`,Bh=`assets-4df53a2c/models/traffic/`,Vh=`assets-4df53a2c/models/dest/`,Hh=Bs.trala,Uh=[`far_paint`],Wh=[`tractor_paint`,`tractor_trim`,`tractor_glass`,`tractor_headlamp`,`tr_ind_L`,`tr_ind_R`,...Hh.roles.steerWheels??[],...Hh.roles.wheels??[]],Gh=[`cargo_container`],Kh=Hh.url,qh=`assets-4df53a2c/models/trala/trala-parked.glb`,Jh=[`Material.015`],Yh=[...Hh.roles.cargo??[],...Hh.roles.trailerWheels??[]],Xh={wall:1,brick:1,sandstone:.9,dome:.8,slab:.9,plinth:1,shutter:-.5,shop_shutter:-.8,sign:-.5,metal:-.7,railing:-.6,door:-.4,wood:-.3},Zh={...hf,rig:{url:Kh,part:qh,rotY:Hh.fix?.rotY??90,neutral:Jh,drop:Wh,tintNodes:Uh,tint2Nodes:Gh},trailerFlat:{url:Kh,part:qh,rotY:Hh.fix?.rotY??90,neutral:Jh,only:Yh,drop:Gh},das:{url:Bh+`das-lite.glb`},baara:{url:Bh+`baara-lite.glb`},canter:{url:Bh+`canter-lite.glb`},boxTruck:{url:Bh+`lct-box.glb`},loadCloth:{url:Bh+`load-cloth.glb`,keepFrame:!0},loadBags:{url:Bh+`load-bags.glb`,keepFrame:!0},rigTanker:{url:Bh+`tanker.glb`,maskTint:!0},trailer:{url:Kh,part:qh,rotY:Hh.fix?.rotY??90,neutral:Jh,only:Yh,tint2Nodes:Gh},trailer_tanker:{url:`assets-4df53a2c/models/trailers/tanker.glb`,rotY:Hh.fix?.rotY??90},trailer_reefer:{url:`assets-4df53a2c/models/trailers/reefer.glb`,rotY:Hh.fix?.rotY??90,tintNodes:[`rf_body`]},phad:{url:Vh+`phad.glb`,lowFrom:2,rotY:0,lamplit:2,doubleSided:!0,tintNodes:[`phad_roof`],tint2Nodes:[`phad_steel`]},coldblock:{url:Vh+`coldblock.glb`,rotY:0,lamplit:2,tintNodes:[`Object_4`]},booth:{url:Vh+`booth.glb`,rotY:0},gate:{url:Vh+`gate.glb`,lowFrom:2,rotY:0},wbplate:{url:Vh+`wbplate.glb`,rotY:90,gain:.55},wallbrick:{url:Vh+`wallbrick.glb`,rotY:0,tintNodes:[`Object_2`]},wallpind:{url:Vh+`wallbrick.glb`,rotY:0,tintNodes:[`Object_2`],gain:1.3},chain:{url:Vh+`chainlink.glb`,lowFrom:2,rotY:0},pallet:{url:Vh+`pallet.glb`,lowFrom:2,tintNodes:[`*`]},opensacks:{url:Vh+`opensacks.glb`,tintNodes:[`*`]},grain:{url:$+`sandheap.glb`,tintNodes:[`*`],gain:1.75},block:{url:Vh+`block.glb`,rotY:0},cabin:{url:$+`cabin.glb`,rotY:90},sacks:{url:$+`sacks.glb`,rotY:0,tintNodes:[`*`]},carton:{url:`assets-4df53a2c/models/cargo/carton.glb`,lowFrom:2},bale:{url:`assets-4df53a2c/models/cargo/gaanth.glb`,lowFrom:2,tintNodes:[`*`]},drum:{url:$+`drum.glb`,rotY:0},drumtint:{url:$+`drum.glb`,lowFrom:2,tintNodes:[`*`],gain:1.3},tyre:{url:$+`tyre.glb`,gain:2.2},tyreflat:{url:$+`tyre.glb`,rotX:90,gain:2.2},toolchest:{url:$+`toolchest.glb`},jerrycan:{url:$+`jerrycan.glb`,tintNodes:[`*`]},bucket:{url:`assets-4df53a2c/models/cargo/bucket.glb`},oiltin:{url:`assets-4df53a2c/models/cargo/oil-tin.glb`},doglie:{url:`assets-4df53a2c/models/fauna/dog-lying.glb`,tintNodes:[`*`],lamplit:1},tube:{url:`assets-4df53a2c/models/hill/tunnel-lamp.glb`,rotY:0},charpai:{url:$+`charpai.glb`,rotY:0,lamplit:2},chai:{url:$+`chai.glb`,rotY:0},tapri:{url:$+`tapri.glb`,rotY:0,lamplit:1,wear:{Faded_Blue_Wood:-.4,Rusty_Tin_Sheet:-1,Weathered_Wood:.4,Old_Red_Brick:.6}},dhaba:{url:$+`dhaba.glb`,rotY:0,lamplit:1},dhabakiosk:{url:$+`dhabakiosk.glb`,rotY:0,lamplit:2,wear:{material_6:.5}},rooftank:{url:$+`rooftank.glb`,rotY:0},house1:{url:$+`house1.glb`,gain:.86,tintNodes:[`house_01_flat_roof_wall_wall_0`],wear:Xh},house2:{url:$+`house2.glb`},house3:{url:$+`house3.glb`,gain:.86,plain:{sign:0x9a3f34},tintNodes:[`house_03_shop_house_wall_wall_0`],wear:Xh},house4:{url:$+`house4.glb`,gain:.86,wear:Xh},house5:{url:$+`house5.glb`,gain:.86,plain:{glass:9413546},tintNodes:[`house_05_tin_roof_basti_brick_brick_0`],wear:Xh},house5p:{url:$+`house5.glb`,gain:.86,plain:{glass:9413546,brick:0xe6e0d2},tintNodes:[`house_05_tin_roof_basti_brick_brick_0`],wear:Xh},house6:{url:$+`house6.glb`},house7:{url:$+`house7.glb`},shed:{url:$+`shed.glb`,rotY:180,doubleSided:!0},fuel:{url:$+`fuel.glb`,wear:{pillar:.45,floor:.6,Fuel_Metel:-.2,tile:.3},lamplit:1},fence:{url:$+`fence.glb`},tollcanopy:{url:$+`tollcanopy.glb`,rotY:90,wear:{M_Steel_Light:-.4,M_Roof_Metal:-.65},lamplit:2},tollcolumn:{url:$+`tollcolumn.glb`,rotY:0,wear:{M_Steel_Light:-.55,M_Steel_Dark:-.6},lamplit:2},tollunit:{url:$+`tollunit.glb`,rotY:90,wear:{M_Booth_Door:.4,M_Booth_Roof:-.4,M_Steel_Light:-.4,M_BoomBarrierCabinet:-.35},lamplit:2},tollboom:{url:$+`tollboom.glb`,rotY:90},chim:{url:$+`chimney.glb`},bricks:{url:$+`bricks.glb`,lowFrom:2,rough:!0},hay:{url:`assets-4df53a2c/fields/hay_toori.glb`},pillar:{url:$+`pillar.glb`},bump:{url:$+`bump.glb`},post:{url:$+`post.glb`,lowFrom:2,facet:!0,wear:{"*":-.75}}},Qh=new G(0,1,0),$h=new G(0,1,0),eg={trala:{pos:[1.4,.95,-.8],scale:2.3,girth:1.7,rot:[0,0,0],mirror:!1}};function tg(e){return new B().compose(new G(...e.pos),new fe().setFromEuler(new pe(We.degToRad(e.rot[0]),We.degToRad(e.rot[1]),We.degToRad(e.rot[2]))),new G(e.scale*(e.girth??1),e.scale,(e.mirror?-e.scale:e.scale)*(e.girth??1)))}function ng(e){let t=tg(e),n=Qh.clone().applyMatrix4(t),r=$h.clone().transformDirection(t);return{p:[n.x,n.y,n.z],dir:[r.x,r.y,r.z]}}var rg=null;function ig(){return rg??=(async()=>{try{let e=await nn(`assets-4df53a2c/models/fx/exhaust-stack.glb`),t=null;return e.scene.updateMatrixWorld(!0),e.scene.traverse(e=>{!t&&e.isMesh&&(t=e)}),t}catch(e){return console.warn(`exhaust stack model failed to load`,e),null}})()}function ag(e,t){e.updateWorldMatrix(!0,!1);let n=e.geometry.clone().applyMatrix4(e.matrixWorld),r=e.material.clone();r.metalness=0,r.color.multiplyScalar(1.8),r.roughness=.45,t.mirror&&(r.side=2);let i=new j(n,r);i.castShadow=!0;let a=new q;return a.add(i),a.name=`silencer`,a.applyMatrix4(tg(t)),a}var og=`/desi-trucker/assets-4df53a2c/`,sg=ng(eg.trala),cg={trala:{exhaust:sg.p,dir:sg.dir,tyres:[[0,.95],[0,-.95]]},baara:{exhaust:[3.9,3.1,1.15],tyres:[[0,1],[0,-1]]},das:{exhaust:[3.4,.7,-.8],tyres:[[0,1],[0,-1]]},tempo:{exhaust:[-.2,.4,.75],tyres:[[0,.8],[0,-.8]]},kisan:{exhaust:[1.56,2.2,.46],dir:[0,1,0],tyres:[[0,.66],[0,-.66]]},sardar:{exhaust:[1.8,2.2,-.14],dir:[0,1,0],tyres:[[0,.64],[0,-.64]]},shera:{exhaust:[1.3,2.2,-.63],dir:[0,1,0],tyres:[[0,.76],[0,-.76]]},tourvan:{exhaust:[-1.96,.34,.55],tyres:[[0,.748],[0,-.748]]},minibus:{exhaust:[-1.99,.36,.55],tyres:[[0,.735],[0,-.735]]}},lg={atta:0,aloo:0,basmati:0,cement:0,cotton:0,lassi:1,eggs:1,utensils:2,pulp:2,glass:3},ug=[{url:`models/fx/sack.glb`,size:.62},{url:`models/fx/crate.glb`,size:.6},{url:`models/fx/can.glb`,size:.62},{url:`models/fx/bottle.glb`,size:.5}],dg=[0,1,2,3],fg=[4,5,6];function pg(e,t){e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nattribute float aAlpha;\nvarying float vAlpha;${t?`
attribute vec2 aCell;`:``}`).replace(`#include <uv_vertex>`,`#include <uv_vertex>\nvAlpha = aAlpha;${t?`
#ifdef USE_MAP
vMapUv = (vMapUv + aCell) * 0.25;
#endif`:``}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vAlpha;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.a *= vAlpha;`)}}var mg=class{cap;mesh;alpha;cell;n=0;p;v;m;col;M=9;d=new F;qz=new fe;zAxis=new G(0,0,1);c=new W;limit;constructor(e,t){this.cap=t,this.limit=t;let n=new Tt({map:e,transparent:!0,depthWrite:!1});pg(n,!0),this.mesh=new U(new Ne(1,1),n,t),this.alpha=new L(new Float32Array(t),1).setUsage(P),this.cell=new L(new Float32Array(t*2),2).setUsage(P),this.mesh.geometry.setAttribute(`aAlpha`,this.alpha),this.mesh.geometry.setAttribute(`aCell`,this.cell),this.mesh.instanceMatrix.setUsage(P),this.mesh.instanceColor=new L(new Float32Array(t*3),3).setUsage(P),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.renderOrder=6,this.p=new Float32Array(t*4),this.v=new Float32Array(t*4),this.m=new Float32Array(t*this.M),this.col=new Float32Array(t*3)}emit(e){for(;this.n>=this.limit;)this.removeAt(0);let t=this.n++;this.p.set([e.x,e.y,e.z,Math.random()*6.28],t*4),this.v.set([e.vx,e.vy,e.vz,e.spin??(Math.random()-.5)*1.2],t*4),this.m.set([0,e.life,e.s0,e.s1,e.peak,e.drag??1,e.grav??0,e.aspect??1,e.flutter??0],t*this.M),this.c.setHex(e.color),this.col.set([this.c.r,this.c.g,this.c.b],t*3),this.cell.setXY(t,e.cell%4,3-Math.floor(e.cell/4))}removeAt(e){let t=this.n-1;e!==t&&(this.p.copyWithin(e*4,t*4,t*4+4),this.v.copyWithin(e*4,t*4,t*4+4),this.m.copyWithin(e*this.M,t*this.M,t*this.M+this.M),this.col.copyWithin(e*3,t*3,t*3+3),this.cell.setXY(e,this.cell.getX(t),this.cell.getY(t))),this.n=t}get count(){return this.n}update(e,t,n){let{p:r,v:i,m:a,M:o,d:s}=this;for(let t=0;t<this.n;){let n=t*o;if(a[n]+=e,a[n]>=a[n+1]){this.removeAt(t);continue}let s=Math.exp(-a[n+5]*e);i[t*4]*=s,i[t*4+2]*=s,i[t*4+1]=i[t*4+1]*s-a[n+6]*e,r[t*4]+=i[t*4]*e,r[t*4+1]+=i[t*4+1]*e,r[t*4+2]+=i[t*4+2]*e,r[t*4+3]+=i[t*4+3]*e,r[t*4+1]<.08&&a[n+6]>0&&(r[t*4+1]=.08,i[t*4+1]=0,i[t*4]*=.5,i[t*4+2]*=.5,i[t*4+3]=0),t++}for(let e=0;e<this.n;e++){let i=e*o,c=a[i]/a[i+1],l=a[i+2]+(a[i+3]-a[i+2])*Math.sqrt(c);s.position.set(r[e*4],r[e*4+1],r[e*4+2]),this.qz.setFromAxisAngle(this.zAxis,r[e*4+3]),s.quaternion.copy(t).multiply(this.qz);let u=a[i+8]>0?.25+.75*Math.abs(Math.cos(n*7+e*1.7)):1;s.scale.set(l*a[i+7]*u,l,1),s.updateMatrix(),this.mesh.setMatrixAt(e,s.matrix),this.alpha.setX(e,a[i+4]*Math.min(1,c*12)*(1-c)*(1-c*.3)),this.mesh.setColorAt(e,this.c.setRGB(this.col[e*3],this.col[e*3+1],this.col[e*3+2]))}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.alpha.needsUpdate=!0,this.cell.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},hg=class{acc=0;rev=0;lastThr=0;step(e,t,n){let r=n.throttle,{pay:i,speed:a,fx:o,fz:s}=n;this.rev=Math.max(0,this.rev-t*1.3),r-this.lastThr>0&&(this.rev=Math.min(1,this.rev+(r-this.lastThr)*1.2)),this.lastThr=r;let c=Math.min(1,r*(.3+.4*i+.3*n.lug)+this.rev*(.25+.35*i));for(this.acc+=t*(n.low?6:10)*(.5+c*1.5);this.acc>=1;){--this.acc;let t=n.at(),r=c>.55,i=n.dir,l=i?1.5+c*2.2:0,u=i?i[0]*l:0,d=i?i[2]*l:0,f=i?i[1]*l:0;e.emit({x:t.x,y:t.y,z:t.z,vx:(i?u+o*n.v*.25:-o*(.4+a*.2))+(Math.random()-.5)*.5,vy:i?f+.3+Math.random()*.4:1.2+Math.random()*.8,vz:(i?d+s*n.v*.25:-s*(.4+a*.2))+(Math.random()-.5)*.5,life:1.4+c*.9,s0:.35,s1:1.6+c*1.6,peak:r?.26+c*.2:.13+c*.1,cell:dg[Math.random()*4|0],color:r?4867907:9078916,drag:.7,grav:-.8})}}},gg=e=>new mg(an(`fx/particles.webp`,!0,{repeat:!1,anisotropy:1,after:jt()}).map,e),_g=class e{cap;mesh;alpha;born;head=0;used=0;acc=0;last=[];d=new F;static LIFE=32;static FADE=12;constructor(e,t){this.cap=t;let n=new Tt({map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});pg(n,!1),this.mesh=new U(new Ne(1,1).rotateX(-Math.PI/2),n,t),this.alpha=new L(new Float32Array(t),1).setUsage(P),this.mesh.geometry.setAttribute(`aAlpha`,this.alpha),this.mesh.instanceMatrix.setUsage(P),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.renderOrder=3,this.born=new Float32Array(t)}lay(e,t,n){t?(t.forEach((t,r)=>{let i=this.last[r];if(i){let a=t.x-i.x,o=t.z-i.z,s=Math.hypot(a,o);if(s>.9){let c=this.head;this.head=(this.head+1)%this.cap,this.used=Math.min(this.cap,this.used+1);let l=this.d;l.position.set((t.x+i.x)/2,(t.y+i.y)/2+.05,(t.z+i.z)/2),l.rotation.set(0,Math.atan2(-o,a),Math.atan((t.y-i.y)/s)),l.scale.set(s*1.06,1,.42),l.updateMatrix(),this.mesh.setMatrixAt(c,l.matrix),this.born[c]=e,this.alpha.setX(c,n),this.last[r]=t}}else this.last[r]=t}),this.mesh.count=this.used,this.mesh.instanceMatrix.needsUpdate=!0,this.alpha.needsUpdate=!0):this.last.length=0}fade(t){if(this.acc+=1,this.acc<15)return;this.acc=0;let n=!1;for(let r=0;r<this.used;r++){let i=t-this.born[r];i<e.LIFE-e.FADE||(this.alpha.setX(r,Math.max(0,1-(i-(e.LIFE-e.FADE))/e.FADE)),n=!0)}n&&(this.alpha.needsUpdate=!0)}},vg=class{group=new q;wear=new Pc;sprites;skids;debris=[];debrisReady=!1;parts=[];cargo=null;acc={dust:0,brake:0,hot:0};pipe=new hg;time=0;d=new F;low;constructor(e,t){this.low=t;let n=new ut,r=an(`fx/particles.webp`,!0,{repeat:!1,anisotropy:1,after:jt()}).map,i=n.load(`${og}fx/skid.webp`);i.colorSpace=Fe,i.anisotropy=t?1:4,i.wrapS=i.wrapT=Qe,this.sprites=new mg(r,420),this.skids=new _g(i,240),this.setLow(t),this.group.add(this.skids.mesh,this.sprites.mesh),e.add(this.group),this.loadDebris()}setLow(e){this.low=e,this.sprites&&(this.sprites.limit=e?120:420)}silencer=null;silencerTpl=null;mountSilencer(e,t){let n=eg[t];!e||!n?this.silencer&&=(this.silencer.removeFromParent(),null):this.silencer&&this.silencer.parent===e||(this.silencerTpl?(this.silencer?.removeFromParent(),this.silencer=ag(this.silencerTpl,n),e.add(this.silencer)):ig().then(e=>{this.silencerTpl=e}))}async loadDebris(){await At(),await Promise.all(ug.map(async(e,t)=>{try{let n=await nn(`assets-4df53a2c/${e.url}`);n.scene.updateMatrixWorld(!0);let r=null;n.scene.traverse(e=>{!r&&e.isMesh&&(r=e)});let i=r;if(!i)return;let a=i.geometry.clone().applyMatrix4(i.matrixWorld);a.computeBoundingBox();let o=a.boundingBox,s=o.getSize(new G),c=o.getCenter(new G),l=e.size/Math.max(s.x,s.y,s.z);a.translate(-c.x,-c.y,-c.z),a.scale(l,l,l);let u=i.material.clone();`metalness`in u&&(u.metalness=0),u.transmission&&(u.transmission=0,u.transparent=!0,u.opacity=Math.min(u.opacity,.55),u.depthWrite=!1,u.alphaTest=0,u.forceSinglePass=!0);let d=new U(a,Ym(u),14);d.count=0,d.visible=!1,d.frustumCulled=!1,d.castShadow=!1,this.debris[t]=d,this.group.add(d)}catch(t){console.warn(`debris model failed`,e.url,t)}})),this.debrisReady=!0}burst(e,t,n,r=this.cargo){let i=this.sprites,a=-n;if(e===`confetti`){let e=[0xff7a1a,0xe8398a,8044611,0xffc21a,0xd62f2f];for(let n=0;n<(this.low?10:22);n++){let r=Math.random()*6.28,o=2+Math.random()*5;i.emit({x:t+(Math.random()-.5)*6,y:2.5+Math.random()*2,z:a+(Math.random()-.5)*6,vx:Math.cos(r)*o,vy:3+Math.random()*5,vz:Math.sin(r)*o,life:2.4+Math.random()*1.4,s0:1.5,s1:4+Math.random()*3,peak:.4,cell:n%2?7:2,color:e[n%e.length],drag:1.6,grav:-.6})}let n=[0xff9d00,0xffb800,0xff7a00,0xffd23f,0xe0457b];for(let e=0;e<(this.low?40:110);e++){let r=Math.random()*6.28,o=2+Math.random()*7;i.emit({x:t+(Math.random()-.5)*8,y:3,z:a+(Math.random()-.5)*8,vx:Math.cos(r)*o,vy:7+Math.random()*10,vz:Math.sin(r)*o,life:2.8+Math.random()*1.2,s0:.8,s1:.8,peak:1,cell:7,color:n[e%n.length],drag:.9,grav:6,spin:(Math.random()-.5)*9,aspect:.55,flutter:1})}return}this.wear.hit(t,n);for(let e=0;e<6;e++)i.emit({x:t+(Math.random()-.5)*2,y:this.floor+.8,z:a+(Math.random()-.5)*2,vx:(Math.random()-.5)*6,vy:1+Math.random()*2,vz:(Math.random()-.5)*6,life:1.2+Math.random()*.6,s0:1,s1:4.5,peak:.5,cell:fg[e%3],color:0xcdb592,drag:2.2,grav:-.3});let o=(r?lg[r]:void 0)??1,s=this.low?4:9;for(let e=0;e<s;e++)this.parts.push({x:t,y:this.floor+1.4,z:a,vx:(Math.random()-.5)*14,vy:4+Math.random()*7,vz:(Math.random()-.5)*14,rx:Math.random()*6,ry:Math.random()*6,rz:Math.random()*6,wx:(Math.random()-.5)*12,wy:(Math.random()-.5)*12,wz:(Math.random()-.5)*12,life:3,model:o,s:.8+Math.random()*.5})}weather=null;spray=(e,t,n,r,i,a)=>{this.sprites.emit({x:e,y:t,z:n,vx:r+(Math.random()-.5)*.8,vy:.7+a*1.1+Math.random()*.4,vz:i+(Math.random()-.5)*.8,life:.55+a*.7*(.6+Math.random()*.6),s0:.45,s1:1.5+a*2.2,peak:.1+.17*a,cell:dg[Math.random()*4|0],color:0xcfd6da,drag:1.5,grav:.5})};update(e,t,n,r,i=null){this.time+=t,this.mountSilencer(i,e.truck.cls),this.wear.update(e,t),dl(e,t),t>0&&(this.emitTruck(e,t),this.weather?.tyres(e,t,this.low,this.spray)),this.sprites.update(t,r,n),this.skids.fade(this.time),this.stepDebris(t)}floor=0;emitTruck(e,t){let n=e.truck,i=cg[n.cls],a=this.sprites,c=Math.cos(n.th),l=Math.sin(n.th),u=Lt(e.world,n.x,n.y,n.th);this.floor=u.z;let d=Math.tan(u.pitch),f=(e,t,r)=>({x:n.x+e*c+r*l,y:t+u.z+e*d,z:-n.y-e*l+r*c}),p=c,m=-l,h=Math.abs(n.v),g=Math.min(1,n.throttle),_=e.load?Math.min(1.4,e.m.cargoKg/(o[n.cls].payloadT*1e3)):0,v=i.dir;this.pipe.step(a,t,{low:this.low,throttle:g,pay:_,lug:Math.max(e.life?.climbing??0,1-h/12,0),speed:h,v:n.v,fx:p,fz:m,at:()=>f(...i.exhaust),dir:v?[v[0]*c+v[2]*l,v[1],-v[0]*l+v[2]*c]:null});let y=Ma(e.world,n.x,n.y),b=y.x-w(e.world).yard,x=b>=s.x0&&b<=s.x1&&y.y>=s.y0&&y.y<=s.y1,S=e.offroad||n.rough||x,C=r[n.cls],T=!C.rigid&&n.hitched,E=Math.cos(n.phi),D=Math.sin(n.phi),O=C.trailerAxle;if(S&&h>1.5)for(this.acc.dust+=t*Math.min(26,5+h*1.8)*(this.low?.5:1);this.acc.dust>=1;){--this.acc.dust;let e=i.tyres[Math.random()*i.tyres.length|0],t=f(e[0]-.3,.25,e[1]);T&&Math.random()<.55&&(t.x=n.x-C.hitchBack*c-(O+.3)*E+e[1]*D,t.z=-n.y+C.hitchBack*l+(O+.3)*D+e[1]*E),a.emit({x:t.x,y:t.y,z:t.z,vx:-p*h*.15+(Math.random()-.5)*1.2,vy:.5+Math.random()*.9,vz:-m*h*.15+(Math.random()-.5)*1.2,life:1.1+Math.random()*.7,s0:.7,s1:2.6+Math.min(3,h*.15),peak:.55,cell:fg[Math.random()*3|0],color:x?0xe6d4b4:0xc9ad84,drag:1.4,grav:-.1}),Math.random()<.5&&a.emit({x:t.x,y:t.y,z:t.z,vx:(Math.random()-.5)*1.5,vy:.4,vz:(Math.random()-.5)*1.5,life:1.6,s0:.8,s1:3.2,peak:.22,cell:dg[Math.random()*4|0],color:0xcbb394,drag:1.2,grav:-.15})}let k=e.life?.brakeHeat??0;if(k>.45){let e=(k-.45)/.55;for(this.acc.hot+=t*(this.low?8:26)*(.1+.9*e);this.acc.hot>=1;){--this.acc.hot;let t=i.tyres[Math.random()*i.tyres.length|0],r=Math.random(),o=f(r<.35?C.wheelbase:0,.55,t[1]*1.12);T&&r>.65&&(o.x=n.x-C.hitchBack*c-O*E+t[1]*1.12*D,o.z=-n.y+C.hitchBack*l+O*D+t[1]*1.12*E),a.emit({x:o.x,y:o.y,z:o.z,vx:p*n.v*.2+(Math.random()-.5)*.5,vy:.5+Math.random()*.5,vz:m*n.v*.2+(Math.random()-.5)*.5,life:1.5+Math.random(),s0:.45,s1:1.6+2*e,peak:.08+.5*e,cell:dg[Math.random()*4|0],color:0xd5d9dd,drag:.9,grav:-.35})}}if(h>6.5&&(n.brakeAir>.5&&n.accLon<-4.2||Math.abs(n.accLat)>5.2)&&!e.offroad){let e=i.tyres.map(e=>f(e[0],0,e[1]));for(this.skids.lay(this.time,e,.85),this.acc.brake+=t*(this.low?10:22);this.acc.brake>=1;){--this.acc.brake;let t=e[Math.random()*e.length|0];a.emit({x:t.x,y:t.y+.3,z:t.z,vx:(Math.random()-.5)*1.5,vy:.5+Math.random()*.8,vz:(Math.random()-.5)*1.5,life:1.5+Math.random()*.8,s0:.7,s1:3.2,peak:.3,cell:dg[Math.random()*4|0],color:0xe6e3dd,drag:1.1,grav:-.2})}}else this.skids.lay(this.time,null,0)}stepDebris(e){if(!this.debrisReady)return;this.parts=this.parts.filter(e=>e.life>0);let t=[0,0,0,0],n=this.d;for(let r of this.parts){r.life-=e,r.vy-=16*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.y<this.floor+.25&&(r.y=this.floor+.25,r.vy*=-.3,r.vx*=.6,r.vz*=.6,r.wx*=.5,r.wy*=.5,r.wz*=.5),r.rx+=r.wx*e,r.ry+=r.wy*e,r.rz+=r.wz*e;let i=this.debris[r.model];if(!i)continue;let a=t[r.model];a>=i.instanceMatrix.count||(n.position.set(r.x,r.y,r.z),n.rotation.set(r.rx,r.ry,r.rz),n.scale.setScalar(r.s*Math.min(1,r.life*2)),n.updateMatrix(),i.setMatrixAt(a,n.matrix),t[r.model]++)}this.debris.forEach((e,n)=>{e&&(e.count=t[n],e.visible=t[n]>0,e.instanceMatrix.needsUpdate=!0)})}};export{Tf as $,Ps as $t,pp as A,Ka as An,Tl as At,lp as B,Hn as Bn,Rc as Bt,kp as C,io as Cn,Xl as Ct,Qf as D,za as Dn,Rl as Dt,Op as E,Ga as En,Ml as Et,Ep as F,Va as Fn,vl as Ft,Cp as G,bc as Gt,dp as H,ja as Hn,Pc as Ht,Gf as I,qa as In,xl as It,Rf as J,Nc as Jt,$f as K,xc as Kt,Wf as L,La as Ln,sl as Lt,hp as M,no as Mn,Cl as Mt,Zf as N,ro as Nn,Sl as Nt,cp as O,Wa as On,zl as Ot,ap as P,Ja as Pn,_l as Pt,Sf as Q,Rs as Qt,op as R,Na as Rn,rl as Rt,vp as S,fo as Sn,bu as St,Q as T,Ra as Tn,Bl as Tt,sp as U,jc as Ut,Uf as V,X as Vn,Oc as Vt,_p as W,Ac as Wt,jf as X,Bs as Xt,Lf as Y,Us as Yt,bf as Z,Vs as Zt,wm as _,Io as _n,Mu as _t,Zh as a,ys as an,Yd as at,Sm as b,po as bn,Du as bt,Ph as c,ws as cn,jd as ct,Rh as d,fs as dn,_d as dt,Is as en,gf as et,Qm as f,cs as fn,vd as ft,Hp as g,Lo as gn,Hu as gt,Tm as h,ho as hn,bd as ht,gg as i,Ns as in,Jd as it,Dp as j,Ia as jn,hl as jt,fp as k,Ua as kn,kl as kt,bh as l,ds as ln,Rd as lt,Nm as m,Ro as mn,md as mt,vg as n,Ms as nn,uf as nt,zh as o,Ts as on,Pd as ot,qm as p,os as pn,Sd as pt,jp as q,Ec as qt,pg as r,As as rn,sf as rt,Fh as s,Es as sn,Id as st,hg as t,js as tn,qd as tt,rh as u,ps as un,ld as ut,ym as v,Oo as vn,Nu as vt,Ap as w,Ya as wn,ql as wt,bm as x,mo as xn,_u as xt,gm as y,jo as yn,Vu as yt,mp as z,Ma as zn,Zc as zt};