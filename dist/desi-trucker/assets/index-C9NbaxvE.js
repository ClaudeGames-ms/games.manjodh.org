const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GLTFLoader-sfcG_YLl.js","assets/BufferGeometryUtils-BP08JThL.js","assets/SkeletonUtils-CHxfGqZJ.js","assets/canvas-gauges.min-dgN9A2cM.js","assets/rolldown-runtime-Dl_DZoUm.js","assets/punjab-Dxn8BRcm.js","assets/relief-BO0m_W37.js","assets/punjab.gen-Dxzyp-Uw.js","assets/stream-Xpu4og7s.js","assets/scene-C7oyNmA3.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{$ as t,$n as n,$t as r,A as i,An as a,Ar as o,At as s,Bt as c,C as l,Cr as u,Ct as d,D as f,Dr as p,Dt as m,E as h,Er as g,Et as _,F as v,Fn as y,G as b,Gn as x,Gt as S,H as C,Hn as w,I as T,In as E,It as D,J as O,Jt as k,Kn as A,L as j,Ln as M,Lt as N,M as P,Mn as ee,Mt as F,N as I,Nt as te,O as L,Or as ne,Ot as re,P as ie,Pn as ae,Pt as oe,Q as se,Qn as ce,Qt as le,R as ue,Rt as de,S as R,Sr as fe,St as pe,T as z,Tr as me,Tt as he,U as ge,Un as _e,V as ve,W as ye,Wn as be,Y as xe,Zn as Se,_ as Ce,_r as we,b as Te,br as Ee,bt as B,c as De,cr as Oe,d as ke,dr as Ae,dt as je,er as V,f as Me,fr as H,ft as Ne,gr as Pe,ht as Fe,ir as Ie,j as U,jn as Le,jt as W,k as Re,kn as ze,kr as Be,lr as Ve,mr as He,mt as Ue,nr as We,or as Ge,ot as Ke,p as qe,pr as G,pt as Je,q as Ye,rr as Xe,s as Ze,t as Qe,tr as $e,u as et,ur as tt,v as nt,vr as rt,vt as it,w as at,wr as ot,wt as st,x as ct,xr as lt,xt as ut,y as dt,yr as ft,yt as pt,z as mt,zt as ht}from"./BufferGeometryUtils-BP08JThL.js";import{$t as gt,Ct as _t,I as vt,Lt as yt,Nt as bt,O as xt,S as St,St as Ct,Xt as wt,Yt as Tt,_ as Et,_n as Dt,_t as Ot,b as kt,bn as At,c as jt,cn as Mt,d as Nt,en as Pt,fn as Ft,gn as It,hn as Lt,ht as Rt,i as zt,in as Bt,kt as Vt,lt as Ht,m as Ut,mn as Wt,mt as Gt,nn as Kt,on as qt,p as Jt,pn as Yt,qt as Xt,rn as Zt,sn as Qt,tn as $t,v as en,vn as tn,xn as nn,xt as rn,y as an,yn as on,zt as sn}from"./relief-BO0m_W37.js";import{$ as cn,A as ln,B as un,C as dn,D as fn,E as pn,Et as mn,F as hn,G as gn,H as _n,I as vn,J as yn,K as bn,L as xn,O as Sn,P as Cn,Q as wn,R as Tn,S as En,T as Dn,Tt as On,U as kn,V as An,W as jn,X as Mn,Y as Nn,Z as Pn,_ as Fn,_t as In,at as Ln,b as Rn,bt as zn,c as Bn,ct as Vn,d as Hn,dt as Un,et as Wn,ft as Gn,g as Kn,gt as qn,h as Jn,ht as Yn,i as Xn,it as Zn,k as Qn,lt as $n,m as er,mt as tr,n as nr,o as rr,ot as ir,pt as ar,q as or,s as sr,st as cr,u as lr,ut as ur,v as dr,vt as fr,w as pr,wt as mr,x as hr,xt as gr,y as _r,yt as vr,z as yr}from"./scene-C7oyNmA3.js";import{t as br}from"./SkeletonUtils-CHxfGqZJ.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function xr(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sr(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Cr={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},K={common:{diffuse:{value:new nt(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nt(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new nt(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},wr={basic:{uniforms:p([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:Cr.meshbasic_vert,fragmentShader:Cr.meshbasic_frag},lambert:{uniforms:p([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:Cr.meshlambert_vert,fragmentShader:Cr.meshlambert_frag},phong:{uniforms:p([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Cr.meshphong_vert,fragmentShader:Cr.meshphong_frag},standard:{uniforms:p([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Cr.meshphysical_vert,fragmentShader:Cr.meshphysical_frag},toon:{uniforms:p([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new nt(0)}}]),vertexShader:Cr.meshtoon_vert,fragmentShader:Cr.meshtoon_frag},matcap:{uniforms:p([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:Cr.meshmatcap_vert,fragmentShader:Cr.meshmatcap_frag},points:{uniforms:p([K.points,K.fog]),vertexShader:Cr.points_vert,fragmentShader:Cr.points_frag},dashed:{uniforms:p([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Cr.linedashed_vert,fragmentShader:Cr.linedashed_frag},depth:{uniforms:p([K.common,K.displacementmap]),vertexShader:Cr.depth_vert,fragmentShader:Cr.depth_frag},normal:{uniforms:p([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:Cr.meshnormal_vert,fragmentShader:Cr.meshnormal_frag},sprite:{uniforms:p([K.sprite,K.fog]),vertexShader:Cr.sprite_vert,fragmentShader:Cr.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Cr.background_vert,fragmentShader:Cr.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:Cr.backgroundCube_vert,fragmentShader:Cr.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Cr.cube_vert,fragmentShader:Cr.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Cr.equirect_vert,fragmentShader:Cr.equirect_frag},distance:{uniforms:p([K.common,K.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Cr.distance_vert,fragmentShader:Cr.distance_frag},shadow:{uniforms:p([K.lights,K.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Cr.shadow_vert,fragmentShader:Cr.shadow_frag}};wr.physical={uniforms:p([wr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:Cr.meshphysical_vert,fragmentShader:Cr.meshphysical_frag};var Tr={r:0,b:0,g:0},Er=new ut,Dr=new B;Dr.set(-1,0,0,0,1,0,0,0,1);function Or(e,t,n,r,i,a){let o=new nt(0),s=i===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&i.isCubeTexture?(u===void 0&&(u=new pe(new ke(1,1,1),new x({name:`BackgroundCubeMaterial`,uniforms:ft(wr.backgroundCube.uniforms),vertexShader:wr.backgroundCube.vertexShader,fragmentShader:wr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Er.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Dr),u.material.toneMapped=dt.getTransfer(i.colorSpace)!==_e,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new pe(new c(2,2),new x({name:`BackgroundMaterial`,uniforms:ft(wr.background.uniforms),vertexShader:wr.background.vertexShader,fragmentShader:wr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=dt.getTransfer(i.colorSpace)!==_e,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,r){t.getRGB(Tr,me(e)),n.buffers.color.setClear(Tr.r,Tr.g,Tr.b,r,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:h,addToRenderList:g,dispose:v}}function kr(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ar(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function jr(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Be(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Be(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Be(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Mr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ht,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Nr=class extends we{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new l(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ke(5,5,5),i=new x({name:`CubemapFromEquirect`,uniforms:ft(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new pe(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=je),new ct(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Pr=256,Fr=3,Ir=20,Lr=256,Rr=16,zr=3,Br=new G,Vr=new nt,Hr=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ct(1,10,null),this._boxMesh=new pe(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Br}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Vr));let h=new ct(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pr,u(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Pr:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ur(e,!1,!1),n=Math.log2(e)-Fr;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ur(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yr()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jr()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gr(),this._integrationMaterial=Kr());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Rr);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-zr)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Lr*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qr());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ur(e,t,n){return new Nr(e,{minFilter:Ne,generateMipmaps:t,type:O,colorSpace:Ue,depthBuffer:n})}function Wr(e,t,n){return new x({name:e,uniforms:t,vertexShader:Cr.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Gr(){return Wr(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lr}u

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
	`)}function Kr(){return Wr(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rr}},`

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
	`)}function qr(){return Wr(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ir}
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
	`)}function Jr(){return Wr(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Yr(){return Wr(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xr(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Nr(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Hr(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Hr(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Zr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&o(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Qr(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?We:$e)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function $r(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ei(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:fe(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ti(e,t,n){let r=new WeakMap,i=new He;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new h(g,p,m,u);_.type=C,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new H(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ni(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ri={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ii(e,t,n,r,i,a){let o=new we(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new qe;u.setAttribute(`position`,new ve([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ve([0,2,0,0,2,0],2));let d=new Le({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pe(u,d),p=new N(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new we(t,n,{type:O,depthBuffer:!1,stencilBuffer:!1}),c=new we(t,n,{type:O,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new I(t,n),a===!0&&(l.format=P,l.type=Ge)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},dt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ri[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ai=new n,oi=new I(1,1),si=new R(1),ci=new h,li=new z,ui=new l,di=[],fi=[],pi=new Float32Array(16),mi=new Float32Array(9),hi=new Float32Array(4);function gi(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=di[i];if(a===void 0&&(a=new Float32Array(i),di[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _i(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vi(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function yi(e,t){let n=fi[t];n===void 0&&(n=new Int32Array(t),fi[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_i(n,t))return;e.uniform2fv(this.addr,t),vi(n,t)}}function Si(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_i(n,t))return;e.uniform3fv(this.addr,t),vi(n,t)}}function Ci(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_i(n,t))return;e.uniform4fv(this.addr,t),vi(n,t)}}function wi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_i(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vi(n,t)}else{if(_i(n,r))return;hi.set(r),e.uniformMatrix2fv(this.addr,!1,hi),vi(n,r)}}function Ti(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_i(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vi(n,t)}else{if(_i(n,r))return;mi.set(r),e.uniformMatrix3fv(this.addr,!1,mi),vi(n,r)}}function Ei(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_i(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vi(n,t)}else{if(_i(n,r))return;pi.set(r),e.uniformMatrix4fv(this.addr,!1,pi),vi(n,r)}}function Di(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Oi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_i(n,t))return;e.uniform2iv(this.addr,t),vi(n,t)}}function ki(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_i(n,t))return;e.uniform3iv(this.addr,t),vi(n,t)}}function Ai(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_i(n,t))return;e.uniform4iv(this.addr,t),vi(n,t)}}function ji(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Mi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_i(n,t))return;e.uniform2uiv(this.addr,t),vi(n,t)}}function Ni(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_i(n,t))return;e.uniform3uiv(this.addr,t),vi(n,t)}}function Pi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_i(n,t))return;e.uniform4uiv(this.addr,t),vi(n,t)}}function Fi(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ii(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Fi(oi):ai,n.setTexture2D(t||a,i)}function Li(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||li,i)}function Ri(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Fi(si):ui,n.setTextureCube(t||a,i)}function zi(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ci,i)}function Bi(e){switch(e){case 5126:return bi;case 35664:return xi;case 35665:return Si;case 35666:return Ci;case 35674:return wi;case 35675:return Ti;case 35676:return Ei;case 5124:case 35670:return Di;case 35667:case 35671:return Oi;case 35668:case 35672:return ki;case 35669:case 35673:return Ai;case 5125:return ji;case 36294:return Mi;case 36295:return Ni;case 36296:return Pi;case 35678:case 36198:case 36298:case 36306:case 35682:return Ii;case 35679:case 36299:case 36307:return Li;case 35680:case 36300:case 36308:case 36293:return Ri;case 36289:case 36303:case 36311:case 36292:return zi}}function Vi(e,t){e.uniform1fv(this.addr,t)}function Hi(e,t){let n=gi(t,this.size,2);e.uniform2fv(this.addr,n)}function Ui(e,t){let n=gi(t,this.size,3);e.uniform3fv(this.addr,n)}function Wi(e,t){let n=gi(t,this.size,4);e.uniform4fv(this.addr,n)}function Gi(e,t){let n=gi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ki(e,t){let n=gi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function qi(e,t){let n=gi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ji(e,t){e.uniform1iv(this.addr,t)}function Yi(e,t){e.uniform2iv(this.addr,t)}function Xi(e,t){e.uniform3iv(this.addr,t)}function Zi(e,t){e.uniform4iv(this.addr,t)}function Qi(e,t){e.uniform1uiv(this.addr,t)}function $i(e,t){e.uniform2uiv(this.addr,t)}function ea(e,t){e.uniform3uiv(this.addr,t)}function ta(e,t){e.uniform4uiv(this.addr,t)}function na(e,t,n){let r=this.cache,i=t.length,a=yi(n,i);_i(r,a)||(e.uniform1iv(this.addr,a),vi(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Fi(oi):ai;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ra(e,t,n){let r=this.cache,i=t.length,a=yi(n,i);_i(r,a)||(e.uniform1iv(this.addr,a),vi(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||li,a[e])}function ia(e,t,n){let r=this.cache,i=t.length,a=yi(n,i);_i(r,a)||(e.uniform1iv(this.addr,a),vi(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Fi(si):ui;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function aa(e,t,n){let r=this.cache,i=t.length,a=yi(n,i);_i(r,a)||(e.uniform1iv(this.addr,a),vi(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ci,a[e])}function oa(e){switch(e){case 5126:return Vi;case 35664:return Hi;case 35665:return Ui;case 35666:return Wi;case 35674:return Gi;case 35675:return Ki;case 35676:return qi;case 5124:case 35670:return Ji;case 35667:case 35671:return Yi;case 35668:case 35672:return Xi;case 35669:case 35673:return Zi;case 5125:return Qi;case 36294:return $i;case 36295:return ea;case 36296:return ta;case 35678:case 36198:case 36298:case 36306:case 35682:return na;case 35679:case 36299:case 36307:return ra;case 35680:case 36300:case 36308:case 36293:return ia;case 36289:case 36303:case 36311:case 36292:return aa}}var sa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bi(t.type)}},ca=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oa(t.type)}},la=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ua=/(\w+)(\])?(\[|\.)?/g;function da(e,t){e.seq.push(t),e.map[t.id]=t}function fa(e,t,n){let r=e.name,i=r.length;for(ua.lastIndex=0;;){let a=ua.exec(r),o=ua.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){da(n,l===void 0?new sa(s,e,t):new ca(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new la(s),da(n,e)),n=e}}}var pa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fa(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ma(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ha=37297,ga=0;function _a(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var va=new B;function ya(e){dt._getMatrix(va,dt.workingColorSpace,e);let t=`mat3( ${va.elements.map(e=>e.toFixed(4))} )`;switch(dt.getTransfer(e)){case Fe:return[t,`LinearTransferOETF`];case _e:return[t,`sRGBTransferOETF`];default:return Be(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ba(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_a(e.getShaderSource(t),r)}return i}function xa(e,t){let n=ya(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Sa={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ca(e,t){let n=Sa[t];return n===void 0?(Be(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var wa=new G;function Ta(){return dt.getLuminanceCoefficients(wa),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${wa.x.toFixed(4)}, ${wa.y.toFixed(4)}, ${wa.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ea(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ka).join(`
`)}function Da(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Oa(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ka(e){return e!==``}function Aa(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ja(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ma=/^[ \t]*#include +<([\w\d./]+)>/gm;function Na(e){return e.replace(Ma,Pa)}function Pa(e,t){let n=Cr[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Na(n)}var Fa=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ia(e){return e.replace(Fa,La)}function La(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ra(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var za={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ba(e){return za[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Va={302:`ENVMAP_MODE_REFRACTION`};function Ha(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Va[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ua={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Wa(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ua[e.combine]||`ENVMAP_BLENDING_NONE`}function Ga(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ba(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Ha(n),d=Wa(n),f=Ea(n),p=Da(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ka).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ka).join(`
`),g.length>0&&(g+=`
`)):(h=[Ra(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ka).join(`
`),g=[Ra(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Cr.tonemapping_pars_fragment,n.toneMapping===0?``:Ca(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Cr.colorspace_pars_fragment,xa(`linearToOutputTexel`,n.outputColorSpace),Ta(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ka).join(`
`)),o=Na(o),o=Aa(o,n),o=ja(o,n),s=Na(s),s=Aa(s,n),s=ja(s,n),o=Ia(o),s=Ia(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ma(i,i.VERTEX_SHADER,v),x=ma(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ba(i,b,`vertex`),n=ba(i,x,`fragment`);fe(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Be(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new pa(i,m),w=Oa(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ha)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ga++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ka=0,qa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ja(e),t.set(e,n)),n}},Ja=class{constructor(e){this.id=Ka++,this.code=e,this.usedTimes=0}};function Ya(e){return e===1030||e===37490||e===36285}function Xa(e,t,n,r,i,a){let o=new Ke,s=new qa,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Be(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=wr[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,F=!!b,I=F&&b.isPMREMTexture===!0,te=!!i.aoMap,L=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,R=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,z=i.transmission>0,me=ce&&!!i.anisotropyMap,he=le&&!!i.clearcoatMap,ge=le&&!!i.clearcoatNormalMap,_e=le&&!!i.clearcoatRoughnessMap,ve=ue&&!!i.diffuseRoughnessMap,ye=fe&&!!i.iridescenceMap,be=fe&&!!i.iridescenceThicknessMap,xe=pe&&!!i.sheenColorMap,Se=pe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=z&&!!i.transmissionMap,B=z&&!!i.thicknessMap,De=!!i.gradientMap,Oe=!!i.alphaMap,ke=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,V=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(V=e.toneMapping);let Me=I?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,H={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:I,envMapMaxLod:I?Me.length-1:null,envMapSize:I?Me[0].width:null,aoMap:te,lightMap:L,bumpMap:ne,normalMap:re,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&Ya(i.normalMap.format),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:me,clearcoat:le,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ue,diffuseRoughnessMap:ve,dispersion:de,retroreflection:R,iridescence:fe,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:pe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:z,transmissionMap:Ee,thicknessMap:B,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ke,alphaHash:Ae,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:L&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:re&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:B&&p(i.thicknessMap.channel),alphaMapUv:Oe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(re||ce),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Oe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:V,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&dt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&dt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=wr[t];n=Xe.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ga(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Za(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Qa(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function $a(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function eo(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Qa),r.length>1&&r.sort(t||$a),i.length>1&&i.sort(t||$a)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function to(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new eo,e.set(t,[i])):n>=r.length?(i=new eo,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function no(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new nt};break;case`SpotLight`:n={position:new G,direction:new G,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new nt,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new nt,groundColor:new nt};break;case`RectAreaLight`:n={color:new nt,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function ro(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var io=0;function ao(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function oo(e){let t=new no,n=ro(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new ut,o=new ut;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ao);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=io++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function so(e){let t=new oo(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function co(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new so(e),t.set(n,[a])):r>=i.length?(a=new so(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var lo=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uo=`uniform sampler2D shadow_pass;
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
}`,fo=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],po=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],mo=new ut,ho=new G,go=new G;function _o(e,t,n){let r=new ye,i=new H,a=new H,o=new He,s=new st,c=new he,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new x({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:lo,fragmentShader:uo}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new qe;m.setAttribute(`position`,new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new pe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(Be(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){Be(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){Be(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new we(i.x,i.y,{format:ze,type:O,minFilter:je,magFilter:je,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new I(i.x,i.y,C),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=U,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F}else l.isPointLight?(d.map=new Nr(i.x),d.map.depthTexture=new R(i.x,Oe)):(d.map=new we(i.x,i.y),d.map.depthTexture=new I(i.x,i.y,Oe)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=U,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=je,d.map.depthTexture.magFilter=je):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=F,d.map.depthTexture.magFilter=F);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ho.setFromMatrixPosition(l.matrixWorld),e.position.copy(ho),go.copy(e.position),go.add(fo[t]),e.up.copy(po[t]),e.lookAt(go),e.updateMatrixWorld(),n.makeTranslation(-ho.x,-ho.y,-ho.z),mo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(mo,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new we(i.x,i.y,{format:ze,type:O}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function vo(e,t){function n(){let t=!1,n=new He,r=null,i=new He(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=E[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new nt(0,0,0),T=0,D=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,ee=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),P=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(F)[1]),P=ee>=1);let I=null,te={},L=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new He().fromArray(L),ie=new He().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),se(e.CULL_FACE),z(0);function se(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let R={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};R[103]=e.MIN,R[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function z(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(se(e.BLEND),g=!0),t!==5){if(t!==_||u!==D){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:fe(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:fe(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:fe(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:fe(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,D=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(R[n],R[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,D=!1}function me(t,n){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?z(0):z(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ge(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function _e(t){t!==A&&(P&&e.lineWidth(t),A=t)}function ve(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(j=n,M=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function ye(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+N-1),I!==t&&(e.activeTexture(t),I=t)}function xe(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+N-1:I);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function Se(){let t=te[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function B(){try{e.compressedTexSubImage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function je(){try{e.texImage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}}function V(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function H(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function Ne(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Fe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new nt(0,0,0),T=0,D=!1,O=null,k=null,A=null,j=null,M=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:se,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:z,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:Ae,texImage3D:je,pixelStorei:Me,getParameter:V,updateUBOMapping:Pe,uniformBlockBinding:Fe,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:B,compressedTexSubImage3D:De,scissor:H,viewport:Ne,reset:Ie}}function yo(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):lt(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Be(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Be(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.generateMipmaps}function x(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Be(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||Be(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Fe:dt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function w(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Be(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function T(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function D(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function O(e){A(e.target)}function k(e){j(e.target)}function A(e){e.removeEventListener(`dispose`,O),D(e),M(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function j(e){e.removeEventListener(`dispose`,k),D(e),ee(e)}function M(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ee(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&A(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let I=0;function L(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Be(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Be(`WebGLRenderer: Texture marked for update but image is incomplete`);else{R(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[y]:e.REPEAT,[Ce]:e.CLAMP_TO_EDGE,[W]:e.MIRRORED_REPEAT},ae={[F]:e.NEAREST,[oe]:e.NEAREST_MIPMAP_NEAREST,[te]:e.NEAREST_MIPMAP_LINEAR,[je]:e.LINEAR,[Je]:e.LINEAR_MIPMAP_NEAREST,[Ne]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Be(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,O),E(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=L(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function R(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=dt.getPrimaries(dt.workingColorSpace),r=o.colorSpace===``?null:dt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=C(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,S=u.dataReady,E=T(o,t);if(o.isDepthTexture)m=w(o.format===P,o.type),y&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&y&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(y&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),S&&de(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(S){if(o.layerUpdates.size>0){let t=ot(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else Be(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&y&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?Be(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),S){if(o.layerUpdates.size>0){let i=ot(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(y&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(y){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&y){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(y){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);b(o)&&o.mipmapsAutoUpdate===!0&&x(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=dt.getPrimaries(dt.workingColorSpace),r=o.colorSpace===``?null:dt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),y=C(o.internalFormat,g,_,o.normalized,o.colorSpace),S=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=T(o,h);ce(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(y=w(o.format===P,o.type),E){if(S)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h.width,h.height,0,g,_,null)}}else if(f){S&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,y,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,g,_,i.data):g===null?Be(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,S&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,y,t.width,t.height)}for(let t=0;t<6;t++)if(p){S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,g,_,i.data)}}else{S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,g,_,i.image[t])}}}b(o)&&o.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function z(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=C(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=C(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(dt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Be(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):fe(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=I;return e>=i.maxTextures&&Be(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?R(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?R(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&z(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,k),E(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=C(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)z(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);b(i)?x(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),z(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),b(a)&&x(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else z(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);b(i)?x(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(b(a)&&a.mipmapsAutoUpdate===!0){let t=S(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),x(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=z,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?j(t):A(t))}m.clear(),d.clear()}}function bo(e,t){function n(n,r=``){let i,a=dt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var xo=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,So=`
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

}`,Co=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ue(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new x({vertexShader:xo,fragmentShader:So,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pe(new c(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wo=class extends j{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Co,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new de;T.viewport=new He;let E=new de;E.viewport=new He;let D=[T,E],O=new De,A=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new rt,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new rt,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new rt,b[e]=t),t.getHandSpace()};function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}A=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Be(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Be(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?P:U,a=_.stencil?Ge:Oe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new we(d.textureWidth,d.textureHeight,{format:le,type:Ie,depthTexture:new I(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new we(f.framebufferWidth,f.framebufferHeight,{format:le,type:Ie,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(A!==O.near||j!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),A=O.near,j=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;F(O,i);for(let e=0;e<a.length;e++)F(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=k*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let L=null;function ne(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new de,o.layers.enable(n),o.viewport=new He,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ue,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let re=new xr;re.setAnimationLoop(ne),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},To=new ut,Eo=new B;Eo.set(-1,0,0,0,1,0,0,0,1);function Do(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,me(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(To.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Eo),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Oo(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Be(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Be(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var ko=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ao=null;function jo(){return Ao===null&&(Ao=new f(ko,16,16,ze,O),Ao.name=`DFG_LUT`,Ao.minFilter=je,Ao.magFilter=je,Ao.wrapS=Ce,Ao.wrapT=Ce,Ao.generateMipmaps=!1,Ao.needsUpdate=!0),Ao}var Mo=class{constructor(e={}){let{canvas:t=Ee(),context:n=null,depth:i=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Ie}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=s;let _=m,v=new Set([r,a,ae]),y=new Set([Ie,Oe,Ae,Ge,Ve,tt]),x=new Uint32Array(4),S=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},T=null,E=null,D=[],k=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,M=!1,N=null,P=null,ee=null,F=null;this._outputColorSpace=w;let I=0,te=0,L=null,re=-1,ie=null,oe=new He,se=new He,ce=null,le=new nt(0),ue=0,de=t.width,R=t.height,pe=1,z=null,me=null,he=new He(0,0,de,R),ge=new He(0,0,de,R),_e=!1,ve=new ye,be=new b,xe=!1,Se=!1,Ce=new ut,Te=new G,B=new He,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function je(){return L===null?pe:1}let V=n;function Me(e,n){return t.getContext(e,n)}let H,Fe,U,Le,W,Re,ze,Ue,We,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,rt,it,at,ot,st;try{let e={alpha:!0,depth:i,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ft,!1),t.addEventListener(`webglcontextrestored`,pt,!1),t.addEventListener(`webglcontextcreationerror`,mt,!1),V===null){let t=`webgl2`;if(V=Me(t,e),V===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),fe(`WebGLRenderer: `+e.message),e}function ct(){H=new Zr(V),H.init(),at=new bo(V,H),Fe=new jr(V,H,e,at),U=new vo(V,H),Fe.reversedDepthBuffer&&p&&U.buffers.depth.setReversed(!0),P=V.createFramebuffer(),ee=V.createFramebuffer(),F=V.createFramebuffer(),Le=new ei(V),W=new Za,Re=new yo(V,H,U,W,Fe,at,Le),ze=new Xr(j),Ue=new Sr(V),ot=new kr(V,Ue),We=new Qr(V,Ue,Le,ot),Ke=new ni(V,We,Ue,ot,Le),et=new ti(V,Fe,Re),Ze=new Mr(W),qe=new Xa(j,ze,H,Fe,ot,Ze),Je=new Do(j,W),Ye=new to,Xe=new co(H),$e=new Or(j,ze,U,Ke,h,l),Qe=new _o(j,Ke,Fe),st=new Oo(V,Le,Fe,U),rt=new Ar(V,H,Le),it=new $r(V,H,Le),Le.programs=qe.programs,j.capabilities=Fe,j.extensions=H,j.properties=W,j.renderLists=Ye,j.shadowMap=Qe,j.state=U,j.info=Le}_!==1009&&(A=new ii(_,t.width,t.height,c,i,o));let lt=new wo(j,V);this.xr=lt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=H.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=H.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&(pe=e,this.setSize(de,R,!1))},this.getSize=function(e){return e.set(de,R)},this.setSize=function(e,n,r=!0){lt.isPresenting?Be(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,R=n,t.width=Math.floor(e*pe),t.height=Math.floor(n*pe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*pe,R*pe).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,R=n,pe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(_===1009)fe(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Be(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),U.viewport(oe.copy(he).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),U.scissor(se.copy(ge).multiplyScalar(je()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){U.setScissorTest(_e=e)},this.setOpaqueSort=function(e){z=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=v.has(t)}if(e){let e=L.texture.type,t=y.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,V.clearBufferuiv(V.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,V.clearBufferiv(V.COLOR,0,S))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),$e.dispose(),Ye.dispose(),Xe.dispose(),Re.dispose(),W.dispose(),ze.dispose(),Ke.dispose(),We.dispose(),ot.dispose(),st.dispose(),qe.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,xt),lt.removeEventListener(`sessionend`,St),Ct.stop()};function ft(e){e.preventDefault(),g(`WebGLRenderer: Context Lost.`),M=!0}function pt(){g(`WebGLRenderer: Context Restored.`),M=!1;let e=Le.autoReset,t=Qe.enabled,n=Qe.autoUpdate,r=Qe.needsUpdate,i=Qe.type;ct(),Le.autoReset=e,Qe.enabled=t,Qe.autoUpdate=n,Qe.needsUpdate=r,Qe.type=i}function mt(e){fe(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ht(e){let t=e.target;t.removeEventListener(`dispose`,ht),gt(t)}function gt(e){_t(e),W.remove(e)}function _t(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=Ue.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*je()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*je()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(H.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function vt(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),xe===!0&&Ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,At(e,t,r),e.side=0,e.needsUpdate=!0,At(e,t,r),e.side=2):At(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),E=Xe.get(n),E.init(t),k.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),Se=this.localClippingEnabled,xe=Ze.init(this.clippingPlanes,Se),xe===!0&&Ze.setGlobalState(this.clippingPlanes,t),N!==null&&Qe.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),E=k.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}H.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(e){yt&&yt(e)}function xt(){Ct.stop()}function St(){Ct.start()}let Ct=new xr;Ct.setAnimationLoop(bt),typeof self<`u`&&Ct.setContext(self),this.setAnimationLoop=function(e){yt=e,lt.setAnimationLoop(e),e===null?Ct.stop():Ct.start()},lt.addEventListener(`sessionstart`,xt),lt.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){fe(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(M===!0)return;N!==null&&N.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=A!==null&&(L===null||n)&&A.begin(j,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,L),E=Xe.get(e,k.length),E.init(t),E.state.textureUnits=Re.getTextureUnits(),k.push(E),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?be.setFromArrayCamera(t):ve.setFromProjectionMatrix(Ce,Pe,t.reversedDepth),Se=this.localClippingEnabled,xe=Ze.init(this.clippingPlanes,Se),T=Ye.get(e,D.length),T.init(),D.push(T),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,j.sortObjects)}wt(e,t,0,j.sortObjects),T.finish(),N!==null&&N.updateLights(E.state.lightsArray),j.sortObjects===!0&&T.sort(z,me),ke=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ke&&$e.addToRenderList(T,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Ze.beginShadows();let i=E.state.shadowsArray;if(Qe.render(i,e,t),xe===!0&&Ze.endShadows(),(r&&A.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);ke&&$e.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(T,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),ke&&$e.render(e),Tt(T,e,t)}L!==null&&te===0&&(Re.updateMultisampleRenderTarget(L),Re.updateRenderTargetMipmap(L)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),ot.resetDefaultState(),re=-1,ie=null,k.pop(),k.length>0?(E=k[k.length-1],Re.setTextureUnits(E.state.textureUnits),xe===!0&&Ze.setGlobalState(j.clippingPlanes,E.state.camera)):E=null,D.pop(),T=D.length>0?D[D.length-1]:null,N!==null&&N.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?be:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&B.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=Ke.update(e),a=e.material;a.visible&&T.push(e,i,a,n,B.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?be:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),B.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),B.copy(e.boundingSphere.center)),B.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,B.z,s,t)}}else a.visible&&T.push(e,i,a,n,B.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),xe===!0&&Ze.setGlobalState(j.clippingPlanes,n),r&&U.viewport(oe.copy(r)),i.length>0&&Dt(i,t,n),a.length>0&&Dt(a,t,n),o.length>0&&Dt(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=H.has(`EXT_color_buffer_half_float`)||H.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new we(1,1,{generateMipmaps:!0,type:e?O:Ie,minFilter:Ne,samples:Math.max(4,Fe.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let i=E.state.transmissionRenderTarget[r.id],a=r.viewport||oe;i.setSize(a.z*j.transmissionResolutionScale,a.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(i),j.getClearColor(le),ue=j.getClearAlpha(),ue<1&&j.setClearColor(0xffffff,.5),j.clear(),ke&&$e.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),xe===!0&&Ze.setGlobalState(j.clippingPlanes,r),Dt(e,n,r),Re.updateMultisampleRenderTarget(i),Re.updateRenderTargetMipmap(i),H.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ot(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(i),Re.updateRenderTargetMipmap(i))}j.setRenderTarget(s,c,l),j.setClearColor(le,ue),d!==void 0&&(r.viewport=d),j.toneMapping=u}function Dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ot(o,t,n,s,l,c)}}function Ot(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function kt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function At(e,t,n){t.isScene!==!0&&(t=De);let r=W.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ht),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=qe.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,j),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ze.uniform),Nt(e,s),r.needsLights=It(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=kt(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=W.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=At(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=pa.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=De),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?j.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:dt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),y=E.state.lights;if(xe===!0&&(Se===!0||e!==ie)){let t=e===ie&&r.id===re;Ze.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ze.numPlanes||v.numIntersection!==Ze.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===kt(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?jt(r,t,i,s,h):At(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,S,v));let w=!1,T=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(U.useProgram(S.program)&&(w=!0,T=!0,D=!0),r.id!==re&&(re=r.id,T=!0),w||ie!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(V,`projectionMatrix`,e.projectionMatrix),O.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(V,Te.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&O.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,T=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(V,`sunShadowMap`,y.state.sunShadowMap,Re),y.state.directionalShadowMap.length>0&&O.setValue(V,`directionalShadowMap`,y.state.directionalShadowMap,Re),y.state.spotShadowMap.length>0&&O.setValue(V,`spotShadowMap`,y.state.spotShadowMap,Re),y.state.pointShadowMap.length>0&&O.setValue(V,`pointShadowMap`,y.state.pointShadowMap,Re)),i.isSkinnedMesh){O.setOptional(V,i,`bindMatrix`),O.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(V,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(O.setOptional(V,i,`batchingTexture`),O.setValue(V,`batchingTexture`,i._matricesTexture,Re),O.setOptional(V,i,`batchingIdTexture`),O.setValue(V,`batchingIdTexture`,i._indirectTexture,Re),O.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(V,`batchingColorTexture`,i._colorsTexture,Re));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&et.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=jo()),T){if(O.setValue(V,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&Ft(k,D),a&&r.fog===!0&&Je.refreshFogUniforms(k,a),Je.refreshMaterialUniforms(k,r,pe,R,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}pa.upload(V,Mt(v),k,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(pa.upload(V,Mt(v),k,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(V,`center`,i.center),O.setValue(V,`modelViewMatrix`,i.modelViewMatrix),O.setValue(V,`normalMatrix`,i.normalMatrix),O.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,S),st.bind(n,S)}}return S}function Ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function It(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,I=t,te=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest,U.viewport(oe),U.scissor(se),U.setScissorTest(ce),re=-1;return}if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest}else oe.copy(he).multiplyScalar(pe).floor(),se.copy(ge).multiplyScalar(pe).floor(),ce=_e;if(n!==0&&(r=P),U.bindFramebuffer(V.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(oe),U.scissor(se),U.setScissorTest(ce),i){let r=W.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}re=-1};function Lt(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){fe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){U.bindFramebuffer(V.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=Lt(o);if(u.__formatReadable===!1){fe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){fe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=L===null?null:W.get(L).__webglFramebuffer;U.bindFramebuffer(V.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){U.bindFramebuffer(V.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let d=Lt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,at.convert(l),at.convert(u),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let p=L===null?null:W.get(L).__webglFramebuffer;U.bindFramebuffer(V.FRAMEBUFFER,p);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ne(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(f),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Re.setTexture2D(e,0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(Re.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),v=V.TEXTURE_2D),U.activeTexture(V.TEXTURE0),U.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(V.UNPACK_ROW_LENGTH),b=U.getParameter(V.UNPACK_IMAGE_HEIGHT),x=U.getParameter(V.UNPACK_SKIP_PIXELS),S=U.getParameter(V.UNPACK_SKIP_ROWS),C=U.getParameter(V.UNPACK_SKIP_IMAGES);U.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(V.UNPACK_SKIP_PIXELS,l),U.pixelStorei(V.UNPACK_SKIP_ROWS,u),U.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);U.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);U.bindFramebuffer(V.READ_FRAMEBUFFER,null),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);U.bindFramebuffer(V.READ_FRAMEBUFFER,ee),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,F);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);U.bindFramebuffer(V.READ_FRAMEBUFFER,null),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(V.UNPACK_ROW_LENGTH,y),U.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(V.UNPACK_SKIP_PIXELS,x),U.pixelStorei(V.UNPACK_SKIP_ROWS,S),U.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){I=0,te=0,L=null,U.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Pe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}},No={wind:`amb_wind`,road:`amb_road`,gravel:`amb_gravel`,birds:`amb_birds`,crows:`amb_crows`,dogs:`amb_dogs`,dhaba:`amb_dhaba`,kitchen:`amb_kitchen`,tractor:`amb_tractor`,auto:`amb_auto`,bike:`amb_bike`,bell:`amb_bell`},Po={wind:{ls:1,le:16.602},road:{ls:1.5,le:14.5683},gravel:{ls:1.5,le:12.1635},birds:{ls:1.5,le:19.1049},crows:{ls:1.2,le:12.6056},dogs:{ls:1,le:18.2649},dhaba:{ls:1,le:11.3358},kitchen:{ls:1,le:17.8581},tractor:{ls:1,le:12.8341},auto:{ls:.4,le:3.0857},bike:{ls:.4,le:3.3785},bell:{ls:0,le:8.9}};function Fo(e){let t=[];e.villages.forEach(({x:e,y:n},r)=>{t.push({id:`dogs${r}`,key:`dogs`,x:e,y:n,range:150,gain:.9}),t.push({id:`crows${r}`,key:`crows`,x:e+30,y:n*.6,range:130,gain:.55})});for(let n=200,r=0;n<e.end;n+=330,r++)t.push({id:`birds${r}`,key:`birds`,x:n,y:r%2?55:-55,range:120,gain:.5});e.dhabas.forEach((e,n)=>{t.push({id:`dhaba${n}`,key:`dhaba`,x:e+12,y:30,range:90,gain:1}),t.push({id:`kitchen${n}`,key:`kitchen`,x:e+22,y:34,range:55,gain:.8})}),e.shrines.forEach(({x:e,y:n},r)=>t.push({id:`bell${r}`,key:`bell`,x:e,y:n,range:220,gain:.8,bell:!0}));for(let n=0;n*3100<e.end;n++)[[600,-75],[1420,80],[2180,-90],[2900,70]].forEach(([r,i],a)=>{r+n*3100<e.end&&t.push({id:`tractor${n*4+a}`,key:`tractor`,x:r+n*3100,y:i,range:130,gain:.7,rate:.9+a*.05,sway:[28,6,70+a*13]})});return t}var Io=new WeakMap,Lo=1.3,Ro=1,zo=8,Bo=5,Vo=85,Ho=343,Uo=2.5,Wo=class{c;synth;bufs={};vox=new Map;nextBell=0;lx=0;ly=0;sched;at=0;constructor(e,t){this.c=e,this.synth=t,this.sched=typeof OfflineAudioContext<`u`&&e instanceof OfflineAudioContext}addBeds(e){e.beds&&Object.assign(this.bufs,e.beds)}voices(){return[...this.vox.values()].map(e=>({bus:e.bus,id:e.id,gain:+e.gain.toFixed(3)}))}silence(){for(let e of[...this.vox.values()])this.drop(e)}drop(e){this.vox.delete(e.id);let t=this.sched?this.at:this.c.currentTime;e.g.gain.cancelScheduledValues(t),e.g.gain.setTargetAtTime(1e-4,t,.05);try{e.src.stop(t+.3)}catch{}window.setTimeout(()=>{try{e.p.disconnect()}catch{}},500)}put(e,t){this.sched?e.setValueAtTime(t,this.at):e.value=t}setListener(e,t,n){let r=this.c.listener,i=Math.cos(n),a=-Math.sin(n);r.positionX?(this.put(r.positionX,e),r.positionY.value=1.5,this.put(r.positionZ,-t),this.put(r.forwardX,i),r.forwardY.value=0,this.put(r.forwardZ,a),r.upX.value=0,r.upY.value=1,r.upZ.value=0):(r.setPosition(e,1.5,-t),r.setOrientation(i,0,a,0,1,0))}place(e,t,n){e.positionX?(this.put(e.positionX,t),e.positionY.value=1,this.put(e.positionZ,-n)):e.setPosition(t,1,-n)}make(e,t,n,r,i){let a=this.bufs[t];if(!a)return null;let o=this.c,s=Po[t],c=o.createBufferSource();c.buffer=a,c.loop=!0,c.loopStart=s.ls,c.loopEnd=Math.min(s.le,a.duration),c.playbackRate.value=r;let l=o.createBiquadFilter();l.type=`lowpass`,l.frequency.value=12e3,l.Q.value=.5;let u=o.createGain();u.gain.value=1e-4;let d=o.createPanner();d.panningModel=`equalpower`,d.distanceModel=`inverse`,d.refDistance=14,d.rolloffFactor=1.15,d.maxDistance=1e4,c.connect(l),l.connect(u),u.connect(d),d.connect(this.synth.ambBus),c.start(this.sched?this.at:o.currentTime,c.loopStart+Math.random()*(c.loopEnd-c.loopStart)*.95);let f={id:e,bus:`ambience`,src:c,g:u,lp:l,p:d,gain:n,key:t,car:i};return this.vox.set(e,f),f}update(e,t,n,r){this.lx=t.x,this.ly=t.y,this.at=e,this.setListener(t.x,t.y,t.th);let i=Math.cos(t.th)*t.v,a=Math.sin(t.th)*t.v,o=this.c,s=[],c=zn(r),l=Io.get(c);l||Io.set(c,l=Fo(c));for(let n of l){let i=n.x+(n.sway?Math.sin(e/n.sway[2]*2*Math.PI)*n.sway[0]:0),a=n.y+(n.sway?Math.cos(e/n.sway[2]*2*Math.PI)*n.sway[1]:0),{x:o,y:c}=fr(r,i,a),l=Math.hypot(o-t.x,c-t.y);if(l<n.range)s.push({s:n,x:o,y:c,d:l});else{let e=this.vox.get(n.id);e&&l>n.range*1.08&&this.drop(e)}}s.sort((e,t)=>e.d-t.d),s.forEach(({s:t,x:n,y:r,d:i},a)=>{if(t.bell){if(e>this.nextBell&&this.bufs.bell){this.nextBell=e+25+Math.random()*20;let a=o.createBufferSource();a.buffer=this.bufs.bell;let s=o.createGain();s.gain.value=Lo*t.gain*(1-(i/t.range)**1.5);let c=o.createPanner();c.panningModel=`equalpower`,c.distanceModel=`inverse`,c.refDistance=20,c.rolloffFactor=1,this.place(c,n,r),a.connect(s),s.connect(c),c.connect(this.synth.ambBus),a.start(e),a.onended=()=>{try{c.disconnect()}catch{}}}return}let s=this.vox.get(t.id);if(!s&&a<zo&&(s=this.make(t.id,t.key,t.gain,t.rate??1)??void 0),!s)return;let c=1-(i/t.range)**1.6;s.g.gain.setTargetAtTime(Math.max(1e-4,Lo*t.gain*c),e,.1),this.put(s.lp.frequency,14e3-11e3*(i/t.range)),this.place(s.p,n,r)});let u=[];for(let e of n){if(e.dead)continue;let n=Math.hypot(e.x-t.x,e.y-t.y);n<Vo&&u.push({car:e,d:n})}u.sort((e,t)=>e.d-t.d);let d=new Set;u.slice(0,Bo).forEach(({car:n,d:r})=>{let o=`car${n.id}`;d.add(o);let s=Go(n),c=this.vox.get(o);if(c||=this.make(o,s.key,s.gain,1,n.id)??void 0,!c)return;let l=n.x-t.x,u=n.y-t.y,f=Math.hypot(l,u)||1,p=Math.cos(n.th)*n.v,m=Math.sin(n.th)*n.v,h=-(((p-i)*l+(m-a)*u)/f),g=Math.max(.82,Math.min(1.2,1+Uo*h/Ho)),_=Math.abs(n.v);c.src.playbackRate.setTargetAtTime(s.rate(_)*g,e,.06),c.g.gain.setTargetAtTime(Math.max(1e-4,Ro*s.gain*s.level(_)*(1-(r/Vo)**1.4)),e,.08),this.put(c.lp.frequency,12e3-r/Vo*8500),this.place(c.p,n.x,n.y)});for(let e of[...this.vox.values()])e.car!==void 0&&!d.has(e.id)&&this.drop(e)}honk(e,t,n,r,i){let a=n-this.lx,o=r-this.ly,s=Math.hypot(a,o),c=this.c.listener,l=c.forwardX?c.forwardX.value:1,u=a*-(c.forwardZ?c.forwardZ.value:0)+-o*l,d=s>1?Math.max(-1,Math.min(1,u/Math.max(s,25))):0;t.ambientHonk(e,i,Math.min(1,s/170),d)}};function Go(e){let t=e.kind;return t===`auto`?{key:`auto`,gain:.9,rate:e=>.85+Math.min(1,e/14)*.45,level:e=>.5+Math.min(1,e/8)*.5}:t===`bike`?{key:`bike`,gain:.9,rate:e=>.85+Math.min(1,e/20)*.5,level:e=>.5+Math.min(1,e/8)*.5}:t===`tractor`?{key:`tractor`,gain:.9,rate:e=>.85+Math.min(1,e/9)*.3,level:()=>1}:t===`truck`||t===`bus`||t===`tempo`||t===`pickup`||t===`van`?{key:`tractor`,gain:t===`truck`||t===`bus`?1.1:.8,rate:e=>.6+Math.min(1,e/26)*.4,level:e=>.55+Math.min(1,e/14)*.45}:{key:`road`,gain:.9,rate:e=>.8+Math.min(1,e/30)*.5,level:e=>Math.min(1,e/10)}}var Ko={init(e){},playing(e){},loading(e){}},qo=[`idle`,`low`,`mid`,`high`],Jo={big:{idle:{file:`engine_idle`,end:4.369083,ref:568},low:{file:`engine_low`,end:4.953979,ref:846},mid:{file:`engine_mid`,end:5.100979,ref:1085},high:{file:`engine_high`,end:4.659708,ref:1694}},small:{idle:{file:`engine_s_idle`,end:6.8427,ref:542},low:{file:`engine_s_low`,end:4.8189,ref:930},mid:{file:`engine_s_mid`,end:5.6413,ref:1194},high:{file:`engine_s_high`,end:6.9499,ref:1468}},tractor:{idle:{file:`tractor_idle`,start:.2,end:7.2708,ref:880},high:{file:`tractor_load`,start:.3,end:12.0265,ref:2800}}},Yo=e=>qo.filter(t=>Jo[e][t]),Xo={tempo:`small`,das:`big`,baara:`big`,trala:`big`,kisan:`tractor`,sardar:`tractor`,shera:`tractor`},Zo={big:{idle:600,low:900,mid:1250,high:1800},small:{idle:600,low:900,mid:1250,high:1800},tractor:{idle:700,high:1800}},Qo=26,$o=3.2,es=.32,ts=[`honk_beep`,`honk_two`,`honk_truck`,`honk_horn`],ns={relayOn:`relay_on`,relayOff:`relay_off`,cow:`sfx_cow`,crash:`sfx_crash`,coin:`sfx_coin`,chime:`sfx_chime`,thud:`sfx_thud`,revBeep:`rev_beep`,shift:`fx_shift`,wastegate:`fx_wastegate`,turbo:`fx_turbo`,siren:`sfx_siren`,click:`sfx_click`,radio:`sfx_radio`,tow:`sfx_tow`,whoosh:`sfx_whoosh`,boom:`sfx_boom`},rs=Object.keys(ns),is=Object.keys(No),as=()=>`/desi-trucker/assets/audio/`;function os(e,t){let n=typeof document<`u`?document.createElement(`audio`):null,r=!n||n.canPlayType(`audio/webm; codecs="opus"`)!==``?[`webm`,`m4a`]:[`m4a`,`webm`];return async n=>{for(let i of r)try{let r=await fetch(`${t}${n}.${i}`);if(!r.ok)continue;return await e.decodeAudioData(await r.arrayBuffer())}catch{}}}async function ss(e,t,n=as()){let r=os(e,n);await Promise.all(Yo(`big`).map(async e=>[e,await r(Jo.big[e].file)])).then(e=>{let n={};for(let[t,r]of e)r&&(n[t]=r);t({loops:n})});let i=Object.keys(fs),a=await Promise.all(i.map(e=>r(fs[e].file))),o={};i.forEach((e,t)=>{let n=a[t];n&&(o[e]=n)}),t({horns:o});let[s,c,l,...u]=await Promise.all([r(`airbrake_psst`),r(`parking_hiss`),r(`amb_street`),...ts.map(r),...rs.map(e=>r(ns[e]))]),d={};rs.forEach((e,t)=>{let n=u[ts.length+t];n&&(d[e]=n)}),t({psst:s,hiss:c,amb:l,honks:u.slice(0,ts.length),fx:d})}async function cs(e,t,n,r=as()){let i=os(e,r),a=await Promise.all(Yo(t).map(async e=>[e,await i(Jo[t][e].file)])),o={};for(let[e,t]of a)t&&(o[e]=t);n(t===`big`?{loops:o}:t===`small`?{small:o}:{tractor:o})}async function ls(e,t,n=as()){let r=os(e,n),i=await Promise.all(is.map(async e=>[e,await r(No[e])])),a={};for(let[e,t]of i)t&&(a[e]=t);t({beds:a})}var us=e=>e<0?0:e>1?1:e;function ds(e,t=1,n=`big`){let r=Yo(n),i=r.map(e=>Zo[n][e]),a=0;if(e>=i[i.length-1])a=i.length-1;else if(e>i[0]){let t=0;for(;e>i[t+1];)t++;a=t+(e-i[t])/(i[t+1]-i[t])}let o={};return r.forEach((r,i)=>{let s=Math.abs(a-i);o[r]={w:s<1?Math.cos(s*Math.PI/2):0,rate:Math.max(.6,Math.min(2.4,t*e/Jo[n][r].ref))}}),o}var fs={air:{file:`horn_air`,kind:`hold`,dur:1.7832,ls:.27,le:1.6632,gain:.6},pressure:{file:`horn_pressure`,kind:`hold`,dur:2.0502,ls:.48,le:1.9302,gain:.6},bus:{file:`horn_bus`,kind:`hold`,dur:2.6177,ls:.4,le:2.4977,gain:.6},musical:{file:`horn_musical`,kind:`loop`,dur:3.7,gap:.35,gain:.7},cucaracha:{file:`horn_cucaracha`,kind:`loop`,dur:2.75,gap:.3,gain:.6},telolet:{file:`horn_telolet`,kind:`loop`,dur:3.37,gap:.3,gain:.6}},ps=e=>{let t=fs[e];return!t||t.kind===`hold`?0:t.dur},ms={tempo:{pitch:1,low:45,open:1.15,gain:.85},das:{pitch:1.12,low:80,open:1.1,gain:.95},baara:{pitch:1,low:55,open:1,gain:1},trala:{pitch:.92,low:32,open:.92,gain:1.06},kisan:{pitch:1,low:16,open:1,gain:1},sardar:{pitch:.97,low:16,open:.97,gain:1},shera:{pitch:.93,low:16,open:.93,gain:1.04}},hs=class{c;engineGain;engBus;ambBus;sfxBus;uiBus;duckG;eng=null;bank={loops:{},honks:[],horns:{},fx:{}};lastRpm=Mt.idle;lastCls=`trala`;phrase=null;lastBoost=0;lastThrottle=0;spoolT=-99;blowT=-99;buses;constructor(e,t,n=.32){this.c=e,this.engineGain=n;let r=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r};this.duckG=r(1,t),this.engBus=r(n,this.duckG),this.ambBus=r(1,this.duckG),this.sfxBus=r(1,t),this.uiBus=r(1,t),this.buses={engine:this.engBus,ambience:this.ambBus,sfx:this.sfxBus,ui:this.uiBus}}duck(e=3,t=.42,n=this.c.currentTime){let r=this.duckG.gain;r.cancelScheduledValues(n),r.setTargetAtTime(t,n,.12),r.setTargetAtTime(1,n+e,.35)}get duckLevel(){return this.duckG.gain.value}engineOn(e=this.c.currentTime){if(this.eng)return;let t=this.c.createGain();t.gain.value=1,t.connect(this.engBus),this.eng={smp:null,dip:t,street:null,road:null,gravel:null,wind:null},this.attachSamples(e),this.setEngine({rpm:Mt.idle,throttle:0,speed:0,boost:0,brake:0,rough:!1},e,.005)}engineOff(e=this.c.currentTime){let t=this.eng;if(!t)return;this.eng=null;let n=t=>{t.gain.cancelScheduledValues(e),t.gain.setTargetAtTime(1e-4,e,.03)},r=t=>{try{t.stop(e+.3)}catch{}};t.smp&&(n(t.smp.out),t.smp.srcs.forEach(r));for(let e of[t.street,t.road,t.gravel,t.wind])e&&(n(e.g),r(e.src))}addSamples(e){let t=this.bank;e.loops&&Object.assign(t.loops,e.loops),e.small&&(t.small={...t.small??{},...e.small}),e.tractor&&(t.tractor={...t.tractor??{},...e.tractor}),e.psst&&(t.psst=e.psst),e.hiss&&(t.hiss=e.hiss),e.amb&&(t.amb=e.amb),e.honks&&(t.honks=e.honks),e.horns&&Object.assign(t.horns,e.horns),e.fx&&Object.assign(t.fx,e.fx),e.beds&&(t.beds={...t.beds??{},...e.beds}),this.attachSamples(this.c.currentTime)}get sampled(){return!!this.eng?.smp}get engineSet(){return this.eng?.smp?.set??null}setBuffers(e){return e===`big`?this.bank.loops:e===`small`?this.bank.small:this.bank.tractor}hasSet(e){let t=this.setBuffers(e);return!!t&&Yo(e).every(e=>t[e])}attachSamples(e,t=Xo[this.lastCls]){let n=this.eng;if(!n)return;let r=this.c,i=this.bank,a=this.hasSet(t)?t:this.hasSet(`big`)?`big`:null;if(a&&n.smp&&n.smp.set!==a){n.smp.out.gain.cancelScheduledValues(e),n.smp.out.gain.setTargetAtTime(1e-4,e,.05);for(let t of n.smp.srcs)try{t.stop(e+.4)}catch{}n.smp=null}if(a&&!n.smp){let t=this.setBuffers(a),i={},o={},s=[],c=r.createBiquadFilter();c.type=`lowpass`,c.frequency.value=2200,c.Q.value=.5;let l=r.createGain();l.gain.value=1e-4,Yo(a).forEach((n,l)=>{let u=r.createBufferSource();u.buffer=t[n],u.loop=!0,u.loopStart=Jo[a][n].start??0,u.loopEnd=Math.min(Jo[a][n].end,u.buffer.duration),u.playbackRate.value=1;let d=r.createGain();d.gain.value=1e-4,u.connect(d),d.connect(c),i[n]=u,o[n]=d,s.push(u),u.start(e,u.loopStart+l*.37%(u.loopEnd-u.loopStart))});let u=r.createBiquadFilter();u.type=`highpass`,u.frequency.value=32,u.Q.value=.6,c.connect(u),u.connect(l),l.connect(n.dip),n.smp={set:a,src:i,g:o,lp:c,hp:u,out:l,srcs:s},this.setEngine({rpm:this.lastRpm,throttle:0,speed:0,boost:0,brake:0,rough:!1,cls:this.lastCls},e,.01)}let o=(t,n)=>{let a=t===`street`?i.amb:i.beds?.[t];if(!a)return null;let o=t===`street`?{ls:0,le:Qo}:Po[t],s=r.createBufferSource();s.buffer=a,s.loop=!0,s.loopStart=o.ls,s.loopEnd=Math.min(o.le,a.duration);let c=r.createGain();return c.gain.value=1e-4,s.connect(c),c.connect(n),s.start(e,s.loopStart+Math.random()*Math.max(.1,s.loopEnd-s.loopStart)*.9),{src:s,g:c}};n.street||=o(`street`,this.ambBus),!n.road&&i.beds?.road&&(n.road=o(`road`,this.engBus)),!n.gravel&&i.beds?.gravel&&(n.gravel=o(`gravel`,this.engBus)),!n.wind&&i.beds?.wind&&(n.wind=o(`wind`,this.engBus))}shot(e,t,n,r=0,i=1,a=18e3,o=this.sfxBus){let s=this.c,c=s.createBufferSource();c.buffer=e,c.playbackRate.value=i;let l=s.createGain();l.gain.value=n,c.connect(l);let u=l;if(a<17e3){let e=s.createBiquadFilter();e.type=`lowpass`,e.frequency.value=a,e.Q.value=.5,l.connect(e),u=e}if(typeof s.createStereoPanner==`function`&&r!==0){let e=s.createStereoPanner();e.pan.value=r,u.connect(e),e.connect(o)}else u.connect(o);c.start(t)}fx(e,t,n,r=1,i=0,a=18e3,o=this.sfxBus){let s=this.bank.fx[e];return s?(this.shot(s,t,n,i,r,a,o),!0):!1}setEngine(e,t=this.c.currentTime,n=.06){let r=this.eng;if(!r)return;e.cls&&(this.lastCls=e.cls);let i=Xo[this.lastCls];(r.smp&&r.smp.set!==i&&this.hasSet(i)||!r.smp&&this.hasSet(`big`))&&this.attachSamples(t,i);let a=Math.max(Mt.idle*.8,Math.min(Mt.redline,e.rpm)),o=(a-Mt.idle)/(Mt.redline-Mt.idle),s=e.throttle,c=(e,r,i=n)=>{e.setTargetAtTime(r,t,i)};this.lastRpm=a;let l=r.smp;if(l){let t=ms[this.lastCls],n=ds(a,t.pitch,l.set),r=us(e.load??s),i=.5+s*.38+o*.2-(e.brake>.3?.1:0),u=us((a-1250)/450);for(let e of Yo(l.set))c(l.src[e].playbackRate,n[e].rate,.05),c(l.g[e].gain,1e-4+(n[e].w+(e===`high`?r*u*.6:0))*.7);c(l.lp.frequency,(1300+s*3600+o*1500+r*1200)*t.open,.08),c(l.hp.frequency,t.low,.2),c(l.out.gain,$o*i*t.gain)}let u=Math.abs(e.speed),d=us(u/22);r.street&&c(r.street.g.gain,1e-4+es*(1-.65*d),.3);let f=e.rough?us(u/6):0;r.road&&(c(r.road.g.gain,1e-4+(1-f)*us(u/26)*.9,.15),c(r.road.src.playbackRate,.8+.4*us(u/26),.3)),r.gravel&&(c(r.gravel.g.gain,1e-4+f*1.1,.15),c(r.gravel.src.playbackRate,.8+.4*us(u/14),.3)),r.wind&&c(r.wind.g.gain,1e-4+us(u/30)**2*.7,.2),t-this.spoolT>9&&e.boost>.45&&this.lastBoost<=.45&&s>.5&&(this.spoolT=t,this.fx(`turbo`,t,.25+.3*e.boost,.92+.16*o,0,18e3,this.engBus)),t-this.blowT>4&&this.lastBoost>.5&&e.boost>.3&&s<.1&&this.lastThrottle>=.1&&(this.blowT=t,this.fx(`wastegate`,t+.03,.3+.3*e.boost,.95+.1*o,0,18e3,this.engBus)),this.lastBoost=e.boost,this.lastThrottle=s}shift(e=this.c.currentTime,t=!0,n=`trala`){let r=this.eng;r&&(r.dip.gain.cancelScheduledValues(e),r.dip.gain.setValueAtTime(1,e),r.dip.gain.linearRampToValueAtTime(gs[n].dip,e+.06),r.dip.gain.linearRampToValueAtTime(1,e+gs[n].len));let i=gs[n];this.fx(`shift`,e+.04,i.gain*(t?1:.7),i.rate*(t?1:1.1),0,18e3,this.engBus)}hiss(e=this.c.currentTime,t=1){let n=this.bank;n.psst&&n.hiss&&(t>=.8?this.shot(n.psst,e,.45+.35*t,0,.97+.06*t):this.shot(n.hiss,e,.5+.4*t,0,1))}bump(e=this.c.currentTime,t=1){this.fx(`thud`,e,.9*t,.8)&&this.fx(`thud`,e+.36,.55*t,.62)}tick(e=this.c.currentTime,t=!0,n=1){this.fx(t?`relayOn`:`relayOff`,e,.5*n)}hornPhrase(e,t=this.c.currentTime){let n=fs[e];if(!n||n.kind===`hold`)return 0;let r=this.bank.horns[e];if(r){let e=this.c,i=e.createBufferSource();i.buffer=r;let a=e.createGain();a.gain.value=n.gain,i.connect(a),a.connect(this.sfxBus),i.start(t),this.phrase={g:a,s:i}}return n.dur}stopPhrase(e=this.c.currentTime){let t=this.phrase;if(t){this.phrase=null,t.g.gain.cancelScheduledValues(e),t.g.gain.setValueAtTime(t.g.gain.value,e),t.g.gain.linearRampToValueAtTime(1e-4,e+.05);try{t.s.stop(e+.08)}catch{}}}hornHold(e,t=this.c.currentTime){let n=fs[e]?e:`air`,r=fs[n],i=this.bank.horns[n];if(i&&r.ls!==void 0&&r.le!==void 0){let e=this.c,n=e.createBufferSource();n.buffer=i,n.loop=!0,n.loopStart=r.ls,n.loopEnd=r.le;let a=e.createGain();return a.gain.setValueAtTime(r.gain,t),n.connect(a),a.connect(this.sfxBus),n.start(t),{stop:(t=e.currentTime)=>{a.gain.cancelScheduledValues(t),a.gain.setValueAtTime(r.gain,t),a.gain.linearRampToValueAtTime(1e-4,t+.08);try{n.stop(t+.12)}catch{}}}}return{stop:()=>{}}}hornTune(e,t=this.c.currentTime,n=1.2){let r=fs[e]??fs.air;if(r.kind===`hold`)return this.hornHold(e,t).stop(t+n),n+.2;if(r.kind===`loop`){let n=ps(e)+(r.gap??0);return this.hornPhrase(e,t),this.hornPhrase(e,t+n),n+ps(e)}return this.hornPhrase(e,t)}reverseStep(e,t){return this.fx(`revBeep`,t,.6),.65}ambientHonk(e=this.c.currentTime,t=1,n=.5,r){let i=this.bank.honks;if(!i.length)return;let a=i[t===0?0:t===1?n>.55?1:3:2]??i.find(e=>e);a&&this.shot(a,e,.55*(1-n*.6),r??Math.sin(e*12.9898+t)*.85,.94+e*7.7%1*.12,5200-n*3200,this.ambBus)}yardOn=!1;yardNext=0;yardBeepT=0;fork=null;yard(e,t,n){if(!t){this.yardOn&&(this.yardOn=!1,this.stopFork(e));return}let r=this.c;if(this.yardOn||(this.yardOn=!0,this.yardNext=e+.5,this.yardBeepT=e+2),e>=this.yardNext&&(this.yardNext=e+.8+Math.random()*1,this.fx(`thud`,e,.3+Math.random()*.25,.5+Math.random()*.15,Math.random()-.5,6e3)),n){let t=this.bank.small?.idle;if(!this.fork&&t){let n=r.createBufferSource();n.buffer=t,n.loop=!0,n.loopStart=0,n.loopEnd=Math.min(Jo.small.idle.end,t.duration),n.playbackRate.value=1.15;let i=r.createGain();i.gain.value=1e-4,i.gain.setTargetAtTime(.9,e,.4);let a=r.createBiquadFilter();if(a.type=`lowpass`,a.frequency.value=1500,n.connect(a),a.connect(i),typeof r.createStereoPanner==`function`){let e=r.createStereoPanner();e.pan.value=.45,i.connect(e),e.connect(this.engBus)}else i.connect(this.engBus);n.start(e),this.fork={src:n,g:i}}if(e>=this.yardBeepT){for(let t=0;t<3;t++)this.fx(`revBeep`,e+t*.65,.3,1,.45,5e3);this.yardBeepT=e+6+Math.random()*3}}else this.fork&&this.stopFork(e)}stopFork(e){let t=this.fork;if(t){this.fork=null,t.g.gain.cancelScheduledValues(e),t.g.gain.setTargetAtTime(1e-4,e,.15);try{t.src.stop(e+.8)}catch{}}}boom(e=this.c.currentTime,t=0){this.fx(`boom`,e,.6,1,t,9e3)}setCamDistance(e,t=this.c.currentTime){let n=e<=10?1:Math.max(.2,1/(1+(e-10)/22));this.engBus.gain.setTargetAtTime(this.engineGain*n,t,.15),this.sfxBus.gain.setTargetAtTime(n,t,.15)}play(e,t=0,n=this.c.currentTime){let r=this.uiBus;switch(e){case`near`:this.fx(`whoosh`,n,.35+.45*us(t),.95+t*.15);break;case`crunch`:this.fx(`crash`,n,.85);break;case`coin`:this.fx(`coin`,n,.5,1,0,18e3,r);break;case`total`:this.fx(`chime`,n,.45,.9,0,18e3,r);break;case`lost`:this.fx(`chime`,n,.4,.62,0,18e3,r);break;case`perfect`:this.fx(`chime`,n,.5,1,0,18e3,r);break;case`dock`:this.fx(`thud`,n,.8,.7)&&this.hiss(n+.15,.7);break;case`thunk`:this.fx(`thud`,n,.6,1);break;case`siren`:this.fx(`siren`,n,.5);break;case`click`:this.fx(`click`,n,.55,1,0,18e3,r);break;case`radio`:this.fx(`radio`,n,.7,1,0,18e3,r),this.duck(3.2,.42,n);break;case`moose`:this.fx(`cow`,n,.8,.9+n*3.7%1*.2);break;case`tow`:this.fx(`tow`,n,.6);break;case`slam`:this.fx(`thud`,n,.9,.75);break;case`unlock`:this.fx(`chime`,n,.5,1.12,0,18e3,r);break;case`bump`:this.bump(n,t||1);break;case`tick`:this.tick(n,!0);break;case`hiss`:this.hiss(n,t||1);break;case`shift`:this.shift(n,!0);break;case`honk`:this.ambientHonk(n,Math.floor(t)%3,.5)}}},gs={tempo:{dip:.35,len:.45,gain:.45,rate:1.12},das:{dip:.42,len:.42,gain:.5,rate:1.04},baara:{dip:.45,len:.42,gain:.55,rate:1},trala:{dip:.6,len:.34,gain:.4,rate:.9},kisan:{dip:.5,len:.38,gain:.12,rate:.8},sardar:{dip:.5,len:.38,gain:.12,rate:.8},shera:{dip:.5,len:.38,gain:.12,rate:.78}};function _s(e,t){let n=Math.max(0,Math.min(1,(e-900)/1300));return Math.min(1,t*(.25+.85*n))}function vs(e){let t=null,n=null,r=null,i=null,a=null,o=e,s=1,c=!1,l=null,u=0,d=!1,f=``,p=0,m=0,h=0,g=0,_=1,v=!1,y=-1,b=0,x=-1,S={core:!1,ambience:!1,small:!1,tractor:!1},C=!1,w=!1,T=!1,E={},D=.85,O=()=>t&&i&&t.state===`running`?{c:t,s:i}:null,k=e=>{i?.addSamples(e),a?.addBeds(e)},A=()=>{t&&t.state!==`running`&&t.resume().catch(()=>{})};return{unlock(){try{if(!t){t=new(window.AudioContext??window.webkitAudioContext),n=t.createGain(),n.gain.value=o?0:D,r=t.createGain(),r.gain.value=s;let e=t.createDynamicsCompressor();e.threshold.value=-16,e.knee.value=12,e.ratio.value=6,e.attack.value=.004,e.release.value=.22,r.connect(n),n.connect(e),e.connect(t.destination),i=new hs(t,r,.32);for(let[e,n]of Object.entries(i.buses)){let r=t.createAnalyser();r.fftSize=512,n.connect(r),E[e]=r}a=new Wo(t,i);let c=t.createBufferSource();c.buffer=t.createBuffer(1,1,22050),c.connect(t.destination),c.start(0),ss(t,k).then(()=>{S.core=!0}).catch(()=>{}),document.addEventListener(`visibilitychange`,()=>{document.hidden||A()}),t.addEventListener(`statechange`,()=>{t&&t.state===`interrupted`&&A()})}A()}catch{}},setMuted(e){o=e,n&&t&&n.gain.setTargetAtTime(e?0:D,t.currentTime,.02)},isMuted:()=>o,setVolume(e){s=us(e),r&&t&&r.gain.setTargetAtTime(s,t.currentTime,.02)},engine(e){let t=O();t&&(e&&!c?(t.s.engineOn(),c=!0,y=-1,b=0,x=-1,T||(T=!0,ls(t.c,k).then(()=>{S.ambience=!0}).catch(()=>{}))):!e&&c&&(t.s.engineOff(),a?.silence(),c=!1,y=-1,l&&=(l.stop(),null)))},setEngine(e,t,n){let r=O();if(!r||!c||x>r.c.currentTime-.2)return;let i=Math.abs(e),a=Mt.idle+Math.min(1,i/85)*1400+t*300+(n?100:0);r.s.setEngine({rpm:a,throttle:t,speed:i/3.6,boost:0,brake:0,rough:!1})},drive(e,t,n,r){let i=O();if(!i||!c)return;let{c:o,s}=i,l=o.currentTime;x=l,Xo[e.cls]===`small`&&!C&&(C=!0,cs(o,`small`,k).then(()=>{S.small=!0}).catch(()=>{})),Xo[e.cls]===`tractor`&&!w&&(w=!0,cs(o,`tractor`,k).then(()=>{S.tractor=!0}).catch(()=>{})),p+=(_s(e.rpm,e.throttle)-p)*.06;let u=e.throttle<.05&&e.v>4&&e.shiftT<=0?Math.min(1,Math.max(0,(e.rpm-1e3)/1200)):0,d=us(e.throttle*(e.hitched?1:.65)*(1-us(e.accLon/1.9)*.55));s.setEngine({rpm:e.rpm,throttle:e.throttle,speed:Math.abs(e.v),boost:p,brake:u,rough:t||e.rough,load:d,cls:e.cls}),e.shifts<m&&(m=e.shifts),e.shifts>m&&(m=e.shifts,s.shift(l,e.gearNo>=_,e.cls)),_=e.gearNo;let f=vt.zone,T=vr(r,e.x,e.y),E=Math.abs(T.y)<vt.edge&&zn(r).tolls.some(e=>T.x>f[0]+60+e-vt.x&&T.x<f[1]-40+e-vt.x);if(E&&!v&&s.boom(l,Math.max(-.7,Math.min(.7,-e.y/20))),v=E,e.hiss<h&&(h=e.hiss),e.hiss>h&&(h=e.hiss,s.hiss(l,Math.min(1,.5+e.brakeAir))),e.bump<g&&(g=e.bump),e.bump>g&&(g=e.bump,s.bump(l,Math.max(.3,e.bumpAmp))),e.v<-.3)for(y<0&&(y=l);y<l+.25;)y+=s.reverseStep(b++,y);else y=-1,b=0;a?.update(l,e,n??[],r)},horn(e,n){if(!n){d=!1,f=``,u++,l&&=(l.stop(),null);return}let r=O();if(!r)return;let a=fs[e]??fs.air;if(n){let n=r.c.currentTime;if(a.kind===`hold`)l||=r.s.hornHold(e,n);else{if(d&&f===e)return;let o=++u;f=e,d=a.kind===`loop`,r.s.stopPhrase(n);let s=()=>{if(o!==u||!t||!i)return;let n=i.hornPhrase(e,t.currentTime);window.setTimeout(()=>{o===u&&d&&s()},(n+(a.gap??0))*1e3)};s()}}else d=!1,f=``,u++,l&&=(l.stop(),null)},relay(e,t){let n=O();n&&n.s.tick(n.c.currentTime,e,t?1.8:.9)},play(e,t=0){let n=O();n&&n.s.play(e,t)},yard(e,t){let n=O();n&&(e&&t&&!C&&(C=!0,cs(n.c,`small`,k).then(()=>{S.small=!0}).catch(()=>{})),n.s.yard(n.c.currentTime,e!==null,t))},camDistance(e){let t=O();t&&t.s.setCamDistance(e)},honkAt(e,t,n){let r=O();r&&c&&a&&a.honk(r.c.currentTime,r.s,e,t,n)},debug(){let e={},n=new Float32Array(512);for(let[t,r]of Object.entries(E)){r.getFloatTimeDomainData(n);let i=0;for(let e of n)i+=e*e;e[t]=+Math.sqrt(i/n.length).toFixed(5)}let r=[...a?.voices()??[]];return i?.sampled&&r.unshift({bus:`engine`,id:`engine:`+i.engineSet,gain:1}),{state:t?.state??`none`,muted:o,volume:s,duck:+(i?.duckLevel??1).toFixed(3),engine:i?{set:i.engineSet??`none`,sampled:i.sampled}:null,voices:r,rms:e,loaded:{...S}}}}}var ys=[{id:`air`,name:`Air Horn`,short:`Air`,key:`1`,blurb:`One deep, loud blast`},{id:`pressure`,name:`Pressure Horn`,short:`Pressure`,key:`2`,blurb:`The loud truck and bus pressure horn`},{id:`musical`,name:`Musical Horn`,short:`Musical`,key:`3`,blurb:`The multi-trumpet tune horn of an Indian bus, repeats while held`},{id:`cucaracha`,name:`Musical Horn 2`,short:`Musical 2`,key:`4`,blurb:`A second tune horn, repeats while held`},{id:`bus`,name:`Bus Horn`,short:`Bus`,key:`5`,blurb:`A long Kerala bus horn`},{id:`telolet`,name:`Musical Horn 3`,short:`Musical 3`,key:`6`,blurb:`A bright bus tune horn, repeats while held`}],bs={dhol:`cucaracha`,train:`bus`,tutari:`telolet`},xs=e=>{let t=typeof e==`string`&&bs[e]||e;return ys.some(e=>e.id===t)?t:null};function Ss(e){return ys.find(t=>t.key===e)?.id??null}function Cs(e,t=1){return ys[(ys.findIndex(t=>t.id===e)+t+ys.length*4)%ys.length].id}function ws(e){if(!e.driving)return null;if(e.pulse)return e.pulse;for(let t=e.numKeys.length-1;t>=0;t--){let n=Ss(e.numKeys[t]);if(n)return n}return e.favHeld?e.fav:null}var Ts={gas:[`w`,`arrowup`],brake:[`s`,`arrowdown`],left:[`a`,`arrowleft`],right:[`d`,`arrowright`],handbrake:` `,horn:`h`,dipper:`l`,indL:`q`,indR:`e`,hazard:`z`,camera:`c`,cine:`v`,rear:`b`,autopilot:`t`,mute:`m`,pause:[`p`,`escape`],confirm:`enter`,help:[`?`,`f1`],perf:`f3`},Es={a:0,b:1,x:2,y:3,lb:4,lt:6,rt:7,rb:5,start:9,l3:10,r3:11,up:12,down:13,left:14,right:15},Ds=e=>ys.map(t=>({keys:e?[t.key]:[],text:`${t.name}: ${t.blurb}`}));function Os(e,t=`buttons`){return e===`keyboard`?[{title:`Driving`,rows:[{keys:[`W`,`↑`],text:`Gas. Hold for half pedal, double-tap and hold for full`},{keys:[`S`,`↓`],text:`Brake. Hold it at a standstill to reverse`},{keys:[`A`,`D`,`←`,`→`],text:`Steer left and right`},{keys:[`Space`],text:`Handbrake`},{keys:[`T`],text:`Autopilot: the truck drives itself. Any steer, gas or brake takes over again`}]},{title:`Horns & lights`,rows:[...Ds(!0),{keys:[`H`],text:`Your favourite horn (the last one you played with a number)`},{keys:[`L`],text:`Dipper: flash the high beam. Tap twice for the double flash: "I am overtaking, give way"`},{keys:[`Q`],text:`Left indicator (the left arrow above the speedometer). Press again to cancel`},{keys:[`E`],text:`Right indicator. Press again to cancel`},{keys:[`Z`],text:`Hazard lights (the triangle above the speedometer)`}]},{title:`Camera`,rows:[{keys:[`C`],text:`Change camera: chase, high, bonnet, cab (and Cinematic while the autopilot drives)`},{keys:[`V`],text:`Cinematic camera on or off (autopilot only). Your own camera stays unless you pick Cinematic`},{keys:[`B`],text:`Hold to look back (rear view)`},{keys:[`Drag`],text:`Look around with the mouse`}]},{title:`Game`,rows:[{keys:[`P`,`Esc`],text:`Pause`},{keys:[`M`],text:`Mute`},{keys:[`Enter`],text:`Confirm on screens`},{keys:[`1`,`2`,`3`],text:`Pick a load on the load board`},{keys:[`?`,`F1`],text:`This help`},{keys:[`F3`],text:`Performance meter on or off: FPS, CPU, GPU, memory (also in Settings)`}]}]:e===`touch`?[{title:`Driving`,rows:[t===`wheel`?{keys:[`Wheel`],text:`Drag the wheel round to steer`}:t===`tilt`?{keys:[`Tilt`],text:`Tilt the phone to steer (Settings can recalibrate)`}:{keys:[`◀`,`▶`],text:`Steer left and right, bottom left`},{keys:[`GAS`],text:`Gas, bottom right. The higher your finger on the pedal, the more gas`},{keys:[`BRAKE`],text:`Brake. Hold at a standstill to reverse`},{keys:[`HAND`],text:`Handbrake`},{keys:[`AUTO`],text:`Autopilot, top right: the truck drives itself. Touch GAS, BRAKE or the steering to take over`}]},{title:`Horns & lights`,rows:[{keys:[`HORN`],text:`Hold to honk: it sounds for as long as you hold it (your favourite horn)`},{keys:[`HORNS`],text:`The small button above HORN: pick one of the six horns. It plays once and becomes your favourite`},{keys:[`DIP`],text:`Dipper, next to the horn: flash the high beam. Tap twice to say "overtaking, give way"`},{keys:[`◀`,`▶`],text:`The indicator arrows, bottom right, directly above the speedometer. Tap to signal, tap again to cancel. They glow green while the lamp blinks`},{keys:[`⚠`],text:`The triangle between the arrows: hazard lights (pressing and holding an arrow does the same)`}]},{title:`Camera`,rows:[{keys:[`CAM`],text:`Change camera: its name shows for a moment (Cinematic joins the cycle while the autopilot drives)`},{keys:[`REAR`],text:`Rear view: tap to look back, tap again to return`},{keys:[`Drag`],text:`Drag on the road to look around`}]},{title:`Game`,rows:[{keys:[`II`],text:`Pause`},{keys:[`?`],text:`This help`},{keys:[`Settings`],text:`Performance meter: switch it on in Settings (FPS, CPU, GPU, memory)`}]}]:[{title:`Driving`,rows:[{keys:[`RT`],text:`Gas`},{keys:[`LT`],text:`Brake. Hold at a standstill to reverse`},{keys:[`Left stick`,`D-pad ←→`],text:`Steer`},{keys:[`B`],text:`Handbrake`},{keys:[`D-pad ↑`],text:`Autopilot on or off. Any stick, trigger or D-pad steer takes over`}]},{title:`Horns & lights`,rows:[{keys:[`A`],text:`Your favourite horn`},{keys:[`X`],text:`Cycle to the next horn (it becomes your favourite)`},{keys:[`L3`],text:`Dipper: flash the high beam (press the left stick in)`},{keys:[`LB`],text:`Left indicator`},{keys:[`RB`],text:`Right indicator`},{keys:[`D-pad ↓`],text:`Hazard lights`}]},{title:`Camera`,rows:[{keys:[`Y`],text:`Change camera (Cinematic joins the cycle while the autopilot drives)`},{keys:[`R3`],text:`Hold the right stick in to look back`}]},{title:`Game`,rows:[{keys:[`Start`],text:`Pause, or close this help`},{keys:[`B`],text:`Close this help`}]}]}var ks=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function As(e,t){let n=e=>`<section class="ctl-group"><h3>${ks(e.title)}</h3>${e.rows.map(e=>`<div class="ctl-row"><span class="ctl-keys">${e.keys.map(e=>`<kbd>${ks(e)}</kbd>`).join(``)}</span><span class="ctl-text">${ks(e.text)}</span></div>`).join(``)}</section>`,r=Os(e,t);return`<div class="ctl-col">${[r[0],r[2],r[3]].filter(e=>!!e).map(n).join(``)}</div><div class="ctl-col">${r[1]?n(r[1]):``}</div>`}var js={on:!1};function Ms(e,t){js.on=t,document.body.classList.toggle(`rot`,t),t?(e.classList.add(`rot`),e.style.width=window.innerHeight+`px`,e.style.height=window.innerWidth+`px`,e.style.transform=`translateX(${window.innerWidth}px) rotate(90deg)`):(e.classList.remove(`rot`),e.style.width=``,e.style.height=``,e.style.transform=``)}function Ns(e,t){return js.on?{x:t,y:-e}:{x:e,y:t}}function Ps(){try{let e=screen.orientation??null,t=()=>{try{e?.lock?.(`landscape`)?.catch?.(()=>void 0)}catch{}},n=document.documentElement;!document.fullscreenElement&&typeof n.requestFullscreen==`function`?n.requestFullscreen({navigationUI:`hide`}).then(t,t).catch(()=>void 0):t()}catch{}}function Fs(){try{screen.orientation?.unlock?.()}catch{}}var Is=e=>.65*e+.35*e*e*e,Ls=e=>Math.max(-1,Math.min(1,e)),Rs=3,zs=.5,Bs=320,Vs=1.8,Hs=class{keys=new Set;held={gas:!1,brake:!1,left:!1,right:!1,horn:!1,hand:!1,dip:!1};pointers=new Map;edges=[];steerAnalog=0;tSteer=0;lastT=0;lastGasDown=-1e9;fullGas=!1;kThr=0;touchGas=1;steerMode=`buttons`;sens=1;wheelV=0;tiltRoll=null;tiltNeutral=0;tiltOn=!1;tiltValue=0;padPrev={};padActive=!1;driving=!1;fav=`air`;numKeys=[];codeKey=new Map;pulse=null;hornNow=null;favDirty=!1;driveTap=!1;takeDriveTap(){let e=this.driveTap;return this.driveTap=!1,e}dipLatch=!1;rearOn=!1;rearToggle=!1;toggleRear(){this.rearToggle=!this.rearToggle}constructor(){window.addEventListener(`keydown`,e=>{if(e.repeat)return;let t=e.key.toLowerCase();if(this.codeKey.set(e.code,t),[`arrowup`,`arrowdown`,`arrowleft`,`arrowright`,` `].includes(t)&&e.preventDefault(),this.keys.add(t),[`w`,`a`,`s`,`d`,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`,` `].includes(t)&&(this.driveTap=!0),t===`w`||t===`arrowup`){let e=performance.now();e-this.lastGasDown<Bs&&(this.fullGas=!0),this.lastGasDown=e}t===Ts.camera&&this.edges.push(`camera`),t===Ts.cine&&this.edges.push(`cine`),Ts.pause.includes(t)&&this.edges.push(`pause`),t===Ts.mute&&this.edges.push(`mute`),t===Ts.confirm&&this.edges.push(`confirm`),t===Ts.perf&&(this.edges.push(`perf`),e.preventDefault()),Ts.help.includes(t)&&(this.edges.push(`help`),t===`f1`&&e.preventDefault()),e.ctrlKey||e.metaKey||e.altKey||(t===Ts.indL&&this.edges.push(`indL`),t===Ts.indR&&this.edges.push(`indR`),t===Ts.hazard&&this.edges.push(`hazard`),t===Ts.autopilot&&this.edges.push(`autopilot`),t===Ts.dipper&&this.driving&&(this.dipLatch=!0),Ss(t)&&(this.edges.push(`pick`+(Number(t)-1)),this.driving&&!this.numKeys.includes(t)&&this.numKeys.push(t)))}),window.addEventListener(`keyup`,e=>{let t=this.codeKey.get(e.code)??e.key.toLowerCase();this.codeKey.delete(e.code),e.key===`Meta`?(this.keys.clear(),this.fullGas=!1,this.numKeys=[],this.codeKey.clear()):(this.keys.delete(t),!this.keys.has(`w`)&&!this.keys.has(`arrowup`)&&(this.fullGas=!1),this.numKeys=this.numKeys.filter(e=>e!==t))});let e=()=>{this.keys.clear(),this.fullGas=!1,this.kThr=0,this.numKeys=[],this.pointers.clear(),this.wheelV=0,this.recompute()};window.addEventListener(`blur`,e),document.addEventListener(`visibilitychange`,()=>{document.hidden&&e()})}bind(e,t,n){let r=r=>{if(r.preventDefault(),e.setPointerCapture?.(r.pointerId),this.pointers.set(r.pointerId,t),e.classList.add(`down`),this.recompute(),t===`gas`&&i(r),t===`dip`&&(this.dipLatch=!0),n){let i=r.pointerId;window.setTimeout(()=>{this.pointers.get(i)===t&&(this.pointers.delete(i),e.classList.remove(`down`),this.recompute(),n())},350)}},i=t=>{let n=e.getBoundingClientRect();if(n.height<1)return;let r=js.on?(t.clientX-n.left)/n.width:(n.bottom-t.clientY)/n.height;this.touchGas=.25+.75*Math.max(0,Math.min(1,r))};t===`gas`&&e.addEventListener(`pointermove`,e=>{this.pointers.get(e.pointerId)===`gas`&&i(e)});let a=t=>{this.pointers.delete(t.pointerId),e.classList.remove(`down`),this.recompute()};e.addEventListener(`pointerdown`,r),e.addEventListener(`pointerup`,a),e.addEventListener(`pointercancel`,a),e.addEventListener(`lostpointercapture`,a),e.addEventListener(`contextmenu`,e=>e.preventDefault())}recompute(){let e={gas:!1,brake:!1,left:!1,right:!1,horn:!1,hand:!1,dip:!1};for(let t of this.pointers.values())e[t]=!0;this.held=e}setDriving(e){this.driving=e,e||(this.numKeys=[],this.pulse=null,this.rearToggle=!1,this.dipLatch=!1)}pulseHorn(e,t=900){this.pulse={id:e,until:performance.now()+t}}setWheel(e){this.wheelV=Ls(e)}onOrient=e=>{if(e.beta===null||e.gamma===null)return;let t=e.beta*Math.PI/180,n=e.gamma*Math.PI/180,r=-Math.sin(n)*Math.cos(t),i=Math.sin(t),a=((screen.orientation?.angle??window.orientation??0)%360+360)%360,[o,s,c,l]=a===90?[0,-1,1,0]:a===270?[0,1,-1,0]:a===180?[-1,0,0,-1]:[1,0,0,1];this.tiltRoll=Math.atan2(r*o+i*s,r*c+i*l)*180/Math.PI};async enableTilt(){if(typeof DeviceOrientationEvent>`u`)return!1;let e=DeviceOrientationEvent;try{if(typeof e.requestPermission==`function`&&await e.requestPermission()!==`granted`)return!1}catch{return!1}return this.tiltOn||=(window.addEventListener(`deviceorientation`,this.onOrient),!0),this.tiltRoll=null,this.calibrate(),!0}disableTilt(){this.tiltOn&&=(window.removeEventListener(`deviceorientation`,this.onOrient),!1),this.tiltRoll=null,this.tiltValue=0}calibrate(){if(this.tiltRoll!==null){this.tiltNeutral=this.tiltRoll;return}let e=()=>{this.tiltRoll!==null&&(this.tiltNeutral=this.tiltRoll),window.removeEventListener(`deviceorientation`,e)};window.addEventListener(`deviceorientation`,e)}tilt(){if(!this.tiltOn||this.tiltRoll===null)return 0;let e=this.tiltRoll-this.tiltNeutral;e>180?e-=360:e<-180&&(e+=360);let t=Math.abs(e),n=t<=Rs?0:Math.min(1,(t-Rs)/25);return Math.sign(e)*n}pad(){let e=navigator.getGamepads?.()??[];for(let t of e)if(t&&t.connected&&t.mapping===`standard`)return t;return null}pollPad(){let e=this.pad();if(this.padActive=!!e,!e){this.padPrev={};return}let t=[[`camera`,Es.y],[`pause`,Es.start],[`indL`,Es.lb],[`indR`,Es.rb],[`hazard`,Es.down],[`hornNext`,Es.x],[`back`,Es.b],[`autopilot`,Es.up]];for(let[n,r]of t){let t=!!e.buttons[r]?.pressed;t&&!this.padPrev[n]&&this.edges.push(n),this.padPrev[n]=t}}consume(){this.pollPad();let e=this.edges;return this.edges=[],e}cycleFav(){return this.fav=Cs(this.fav),this.fav}push(e){this.edges.push(e)}actions(){let e=this.keys,t=tr();this.pollPad();let n=this.pad(),r=n?n.buttons[7]?.value??0:0,i=n?n.buttons[6]?.value??0:0,a=e=>Math.abs(e)<.08?0:e;t.brake=e.has(`s`)||e.has(`arrowdown`)||this.held.brake?1:a(i);let o=(e.has(`a`)||e.has(`arrowleft`)?1:0)-(e.has(`d`)||e.has(`arrowright`)?1:0),s=performance.now(),c=Math.min(.1,Math.max(0,(s-this.lastT)/1e3));this.lastT=s;let l=e.has(`w`)||e.has(`arrowup`),u=l?this.fullGas?1:zs:0;this.kThr+=Math.max(-6*c,Math.min(Vs*c,u-this.kThr)),t.gas=this.held.gas?this.touchGas:l?this.kThr:a(r);let d=+!!this.held.left-!!this.held.right,f=(d===0||Math.sign(d)!==Math.sign(this.tSteer)?7:3.2)*c;this.tSteer+=Math.max(-f,Math.min(f,d-this.tSteer));let p=0;this.steerMode===`wheel`?p=this.wheelV:this.steerMode===`tilt`&&(p=this.tilt()),this.tiltValue=this.steerMode===`tilt`?p:0;let m=n?n.axes[0]??0:0,h=n?+!!n.buttons[14]?.pressed-!!n.buttons[15]?.pressed:0,g=h===0?Math.abs(m)<.12?0:-m:h,_=0;return _=o===0?Math.abs(g)>.001?Ls(Math.sign(g)*Is(Math.abs(g))*this.sens):this.steerMode!==`buttons`&&Math.abs(p)>.001?Ls(Math.sign(p)*Is(Math.abs(p))*this.sens):this.tSteer:o,t.steer=_,this.steerAnalog=_,this.pulse&&performance.now()>this.pulse.until&&(this.pulse=null),this.hornNow=ws({driving:this.driving,numKeys:this.numKeys,favHeld:e.has(Ts.horn)||this.held.horn||!!n?.buttons[Es.a]?.pressed,fav:this.fav,pulse:this.pulse?.id??null}),this.hornNow&&!this.pulse&&this.numKeys.length&&this.hornNow!==this.fav&&(this.fav=this.hornNow,this.favDirty=!0),t.horn=this.hornNow!==null,this.rearOn=this.driving&&(e.has(Ts.rear)||this.rearToggle||!!n?.buttons[Es.r3]?.pressed),t.dipper=this.driving&&(e.has(Ts.dipper)||this.held.dip||this.dipLatch||!!n?.buttons[Es.l3]?.pressed),this.dipLatch=!1,t.hand=e.has(` `)||this.held.hand||!!n?.buttons[Es.b]?.pressed,t}},Us=1.5,Ws=()=>({mode:`off`,armed:!1});function Gs(e,t){return e.mode===t?Ws():{mode:t,armed:!1}}function Ks(e,t){if(e.mode===`left`||e.mode===`right`){let n=e.mode===`left`?t:-t;if(!e.armed)return n>.3?{mode:e.mode,armed:!0}:e;if(n<.08)return Ws()}return e}var qs=e=>e*Us%1<.5,Js=class{s=Ws();t=0;press(e){let t=this.s.mode;this.s=Gs(this.s,e),(t===`off`||this.s.mode!==t)&&(this.t=0)}set(e){this.s.mode!==e&&(this.s={mode:e,armed:!1},this.t=0)}reset(){this.s=Ws(),this.t=0}update(e,t){this.s=Ks(this.s,e),this.s.mode!==`off`&&(this.t+=t)}get active(){return this.s.mode!==`off`}get signal(){return this.s.mode===`left`?-1:+(this.s.mode===`right`)}get lit(){return this.active&&qs(this.t)}get left(){return this.lit&&(this.s.mode===`left`||this.s.mode===`hazard`)}get right(){return this.lit&&(this.s.mode===`right`||this.s.mode===`hazard`)}};function Ys(e,t,n){let r=n.x-t.x,i=n.y-t.y,a=r*r+i*i,o=a<1e-9?0:Math.max(0,Math.min(1,((e.x-t.x)*r+(e.y-t.y)*i)/a));return{u:o,d:Math.hypot(t.x+r*o-e.x,t.y+i*o-e.y)}}function Xs(e,t,n,r=-1){if(e.length<2)return null;let i=e.length-1,a=(n,r)=>{let a={i:n,u:0,d:1/0};for(let o=Math.max(0,n);o<=Math.min(i-1,r);o++){let n=Ys(t,e[o],e[o+1]);n.d<a.d&&(a={i:o,u:n.u,d:n.d})}return a},o=r>=0?a(r-1,r+40):a(0,i-1);o.d>60&&(o=a(0,i-1));let s=o.i,c=e[s],l=e[s+1],u=c.x+(l.x-c.x)*o.u,d=c.y+(l.y-c.y)*o.u,f=n;for(;;){let t=e[s+1],n=Math.hypot(t.x-u,t.y-d);if(n>=f||s+1>=i){let e=n>1e-9?Math.min(1,f/n):0;u+=(t.x-u)*e,d+=(t.y-d)*e;break}f-=n,u=t.x,d=t.y,s++}let p=e[Math.min(i,s+1)],m=e[Math.min(i-1,s)];return{x:u,y:d,ang:Math.atan2(p.y-m.y,p.x-m.x),idx:o.i,off:o.d}}var Zs=class{geos=[];col(e,t,n=0){let r=new nt(t);n&&r.offsetHSL(0,0,(Math.random()-.5)*n);let i=e.getAttribute(`position`).count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a[e*3]=r.r,a[e*3+1]=r.g,a[e*3+2]=r.b;return e.setAttribute(`color`,new Me(a,3)),e.deleteAttribute(`uv`),e.index,this.geos.push(e),e}box(e,t,n,r,i,a,o,s=0,c=0){let l=new ke(e,t,n);return c&&l.rotateZ(c),s&&l.rotateY(s),l.translate(r,i,a),this.col(l,o),this}cyl(e,t,n,r,i,a,o,s=`y`,c=e){let l=new at(c,e,t,n);return s===`x`&&l.rotateZ(Math.PI/2),s===`z`&&l.rotateX(Math.PI/2),l.translate(r,i,a),this.col(l,o),this}sphere(e,t,n,r,i,a=1,o=1,s=1){let c=new Se(e,8,6);return c.scale(a,o,s),c.translate(t,n,r),this.col(c,i),this}ground(e,t,n,r,i,a=0,o=.03){let s=new c(n,r);return s.rotateX(-Math.PI/2),a&&s.rotateY(a),s.translate(e,o,t),this.col(s,i),this}geometry(){let e=Qe(this.geos.map(e=>(e.index,e)),!1);for(let e of this.geos)e.dispose();return this.geos=[],e}mesh(e){return new pe(this.geometry(),e??new _({vertexColors:!0}))}},Qs=(e,t={})=>new d({color:e,...t}),$s=class extends L{constructor(e){super(e),this.type=O}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=Re.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=Re.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=Re.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=Re.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case C:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=C;break;case O:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=O;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:Ue,minFilter:je,magFilter:je,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},ec=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},tc=new N(-1,1,1,-1,0,1),nc=new class extends qe{constructor(){super(),this.setAttribute(`position`,new ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new ve([0,2,0,0,2,0],2))}},rc=class{constructor(e){this._mesh=new pe(nc,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tc)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ic=1440,ac=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],oc=[11.5,15.5,19.5,5.75,8.5,17,21.5,6.5];function sc(e,t,n){return(7*(Math.max(1,e)-1)+Math.max(0,t))*ic+Math.round(oc[n%oc.length]*60)}function cc(e,t,n,r){let i=sc(e,t,n);for(;i<=r;)i+=ic;return i}var lc=e=>Math.floor(e/ic),uc=e=>ac[(lc(e)%7+7)%7],dc=e=>(e%ic+ic)%ic;function fc(e){let t=Math.floor(dc(e));return`${uc(e)} ${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}var pc=30.9,mc=75.85,hc=5.5,gc=Math.PI/180,_c=(e,t)=>2*Math.PI/365*(e-1+(t-12)/24);function vc(e){return 229.18*(75e-6+.001868*Math.cos(e)-.032077*Math.sin(e)-.014615*Math.cos(2*e)-.040849*Math.sin(2*e))}function yc(e){return .006918-.399912*Math.cos(e)+.070257*Math.sin(e)-.006758*Math.cos(2*e)+907e-6*Math.sin(2*e)-.002697*Math.cos(3*e)+.00148*Math.sin(3*e)}var bc=e=>((347+lc(e))%365+365)%365+1;function xc(e,t){let n=_c(e,t),r=yc(n),i=((t*60+vc(n)+4*mc-60*hc)/4-180)*gc,a=pc*gc,o=Math.min(1,Math.max(-1,Math.sin(a)*Math.sin(r)+Math.cos(a)*Math.cos(r)*Math.cos(i))),s=Math.acos(o),c=Math.sin(s),l;if(c<1e-6)l=180;else{let e=Math.min(1,Math.max(-1,(Math.sin(r)-Math.sin(a)*o)/(Math.cos(a)*c)));l=Math.acos(e)/gc,i>0&&(l=360-l)}return{elevation:90-s/gc,azimuth:l,declination:r/gc}}function Sc(e,t={x:0,y:0,z:0}){let n=e.azimuth*gc,r=e.elevation*gc,i=Math.cos(r);return t.x=Math.sin(n)*i,t.y=Math.sin(r),t.z=-Math.cos(n)*i,t}var Cc=[{id:`night`,file:`kloppenheim_02_puresky`},{id:`dawn`,file:`qwantani_dawn_puresky`},{id:`sunrise`,file:`kloppenheim_01_puresky`},{id:`morning`,file:`kloofendal_misty_morning_puresky`},{id:`midday`,file:`kloofendal_28d_misty_puresky`},{id:`sunset`,file:`qwantani_sunset_puresky`},{id:`dusk`,file:`qwantani_dusk_2_puresky`}],wc={night:0,dawn:1,sunrise:2,morning:3,midday:4,sunset:5,dusk:6},Tc=(e,t,n)=>[e,t,n],Ec=[{e:-20,sky:`night`,sun:0,sunCol:Tc(1,1,1),env:.1,hemi:.3,exp:1.6,expLow:1.3,skyGain:.4,skyPow:1.9,fog:Tc(.8,.9,1.1)},{e:-8,sky:`dawn`,sun:0,sunCol:Tc(1,.8,.6),env:.5,hemi:.8,exp:1.4,expLow:1.1,skyGain:1,skyPow:1,fog:Tc(.95,.97,1.05)},{e:.5,sky:`sunrise`,sun:1.6,sunCol:Tc(1,.62,.36),env:.8,hemi:1.3,exp:1.1,expLow:1,skyGain:3.2,skyPow:1,fog:Tc(1.05,.98,.92)},{e:12,sky:`morning`,sun:2.6,sunCol:Tc(1,.85,.66),env:.95,hemi:1.7,exp:1,expLow:1,skyGain:1.35,skyPow:1,fog:Tc(1,1,.98)},{e:30,sky:`midday`,sun:3,sunCol:Tc(1,.93,.82),env:.95,hemi:1.85,exp:.95,expLow:1,skyGain:2.5,skyPow:1,fog:Tc(1,1,.97)}],Dc=[Ec[4],{e:14,sky:`morning`,sun:2.6,sunCol:Tc(1,.84,.62),env:.95,hemi:1.7,exp:1,expLow:1,skyGain:1.35,skyPow:1,fog:Tc(1.02,.99,.94)},{e:3,sky:`sunset`,sun:1.7,sunCol:Tc(1,.56,.28),env:.8,hemi:1.3,exp:1.1,expLow:1,skyGain:1.5,skyPow:1,fog:Tc(1.05,.95,.85)},{e:-4,sky:`dusk`,sun:0,sunCol:Tc(1,.7,.55),env:.4,hemi:.9,exp:1.4,expLow:1.1,skyGain:1,skyPow:1,fog:Tc(.95,.9,1)},{e:-14,sky:`night`,sun:0,sunCol:Tc(1,1,1),env:.1,hemi:.3,exp:1.6,expLow:1.3,skyGain:.4,skyPow:1.9,fog:Tc(.8,.9,1.1)}],Oc={intensity:.22,col:Tc(.55,.65,1),elevation:20},kc=(e,t,n)=>Math.min(n,Math.max(t,e)),Ac=e=>{let t=kc(e,0,1);return t*t*(3-2*t)},jc=(e,t,n)=>Ac((n-e)/(t-e)),Mc=(e,t,n)=>e+(t-e)*n,Nc=(e,t,n)=>[Mc(e[0],t[0],n),Mc(e[1],t[1],n),Mc(e[2],t[2],n)],Pc=[[0,380],[3,260],[5,210],[6.5,170],[8,230],[9.5,420],[11,1e3],[13,2800],[15,3200],[16.5,2e3],[18,1e3],[20,650],[22,480],[24,380]],Fc=e=>{let t=(Math.imul(e+11,0x9e3779b1)^0x9e3779b9)>>>0;return t=Math.imul(t^t>>>15,0x85ebca6b)>>>0,.6+.8*((t>>>8)%1e3)/999};function Ic(e,t){let n=Pc[Pc.length-1][1];for(let t=0;t+1<Pc.length;t++){let[r,i]=Pc[t],[a,o]=Pc[t+1];if(e>=r&&e<=a){n=Math.exp(Mc(Math.log(i),Math.log(o),Ac((e-r)/(a-r))));break}}let r=jc(2400,600,n);return Math.max(150,n*Mc(1,Fc(t),r))}function Lc(e,t=`clock`,n=null){let r=lc(e),i=dc(e)/60;n===null?t===`day`?i=12.4:t===`night`&&(i=23.5):i=(n%24+24)%24;let a=xc(bc(e)||348,i),o=a.elevation,s=a.azimuth<=180,c=s?Ec:Dc,l=0,u=e=>s?o>=c[e].e:o<=c[e].e;for(;l<c.length-2&&u(l+1);)l++;let d=c[l],f=c[l+1],p=Ac((o-d.e)/(f.e-d.e)),m=e=>Mc(d[e],f[e],p),h=Nc(d.sunCol,f.sunCol,p),g=Ic(i,r),_=jc(1500,260,g),v=jc(-3,2,o),y=jc(-6,-14,o),b=m(`sun`)*v*(1-.65*_),x=Oc.intensity*y*(1-v),S=Sc(a),C=[S.x,S.y,S.z],w=Math.max(o,9)*Math.PI/180,T=a.azimuth*Math.PI/180,E=[Math.sin(T)*Math.cos(w),Math.sin(w),-Math.cos(T)*Math.cos(w)],D=Oc.elevation*Math.PI/180,O=(a.azimuth+180)%360*Math.PI/180,k=[Math.sin(O)*Math.cos(D),Math.sin(D),-Math.cos(O)*Math.cos(D)],A=b/Math.max(1e-6,b+x),j=[Mc(k[0],E[0],A),Mc(k[1],E[1],A),Mc(k[2],E[2],A)],M=Math.hypot(j[0],j[1],j[2])||1,N=Nc(Oc.col,h,A),P=jc(4,-3,o),ee=Math.max(jc(3,-5,o),.9*jc(420,220,g));return{hour:i,day:r,sun:a,sunDir:C,lightDir:[j[0]/M,j[1]/M,j[2]/M],lightIntensity:b+x,lightCol:N,castShadow:b>.35,a:wc[d.sky],b:wc[f.sky],t:p,env:m(`env`)*(1+.25*_),hemi:m(`hemi`),exposure:m(`exp`),exposureLow:m(`expLow`),skyGain:m(`skyGain`),skyPow:m(`skyPow`),ambient:kc((b*.8+m(`env`)*.9)/2.9,.08,1),fogTint:Nc(d.fog,f.fog,p),visibility:g,fogK:_,dark:P,lamps:ee}}var Rc=`/desi-trucker/assets/sky/`,zc=[36,37,36,5,-11,36,37].map(e=>e*Math.PI/180),Bc=e=>`${Rc}${Cc[e].file}_${e===0?`4k`:`2k`}.webp`,Vc=e=>`${Rc}${Cc[e].file}_1k.hdr`,Hc=`
  #define PI 3.14159265359
  vec2 skyUv(vec3 d, float azTarget, float azGlow) {
    float phi = atan(d.z, d.x) - azTarget + azGlow;
    return vec2(fract(phi / (2.0 * PI) + 0.5), asin(clamp(d.y, -1.0, 1.0)) / PI + 0.5);
  }`,Uc=`varying vec3 vDir; void main() { vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }`,Wc=`
  uniform sampler2D tA; uniform sampler2D tB; uniform float t; uniform float azTA; uniform float azTB; uniform float azGA; uniform float azGB;
  uniform float gain; uniform float skyPow; uniform float ready; uniform vec3 fogCol; uniform float haze0; uniform float fogK;
  varying vec3 vDir;
  ${Hc}
  void main() {
    vec3 d = normalize(vDir);
    vec3 a = texture2D(tA, skyUv(d, azTA, azGA)).rgb;
    vec3 b = texture2D(tB, skyUv(d, azTB, azGB)).rgb;
    vec3 col = pow(mix(a, b, t), vec3(skyPow)) * gain;
    col = mix(fogCol, col, ready);
    // winter haze: the horizon is the pale, milky part of the sky; fog pulls the whole dome toward the fog colour
    float up = max(d.y, 0.0);
    float wash = clamp(haze0 + (1.0 - haze0) * fogK, 0.0, 1.0) * exp(-up * mix(2.6, 1.0, fogK));
    if (d.y < 0.0) wash = 1.0;
    col = mix(col, fogCol, wash);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,Gc=`
  uniform sampler2D tA; uniform sampler2D tB; uniform float t; uniform float azTA; uniform float azTB; uniform float azGA; uniform float azGB; uniform float clampMax;
  varying vec2 vUv;
  ${Hc}
  void main() {
    float phi = (vUv.x - 0.5) * 2.0 * PI; float th = (vUv.y - 0.5) * PI;
    vec3 d = vec3(cos(th) * cos(phi), sin(th), cos(th) * sin(phi));
    vec3 a = texture2D(tA, skyUv(d, azTA, azGA)).rgb;
    vec3 b = texture2D(tB, skyUv(d, azTB, azGB)).rgb;
    // the sun and moon discs in the pictures reach tens of thousands: the directional light is the sun, so the probe keeps only the sky
    gl_FragColor = vec4(min(mix(a, b, t), vec3(clampMax)), 1.0);
  }`,Kc=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;function qc(e){let t=document.createElement(`canvas`);t.width=256,t.height=128;let n=t.getContext(`2d`,{willReadFrequently:!0});n.drawImage(e,0,0,256,128);let r=n.getImageData(0,58,256,6).data,i=0,a=0,o=0;for(let e=0;e<r.length;e+=4)i+=r[e],a+=r[e+1],o+=r[e+2];let s=r.length/4;return new nt().setRGB(i/s/255,a/s/255,o/s/255,w)}var Jc=new f(new Uint8Array([255,255,255,255]),1,1);Jc.needsUpdate=!0;var Yc=class{mesh;mat;tex=Cc.map(()=>null);loading=new Set;tl=new V;horizon=Cc.map(()=>new nt(.7,.72,.74));readyK=0;constructor(){this.mat=new x({uniforms:{tA:{value:Jc},tB:{value:Jc},t:{value:0},azTA:{value:0},azTB:{value:0},azGA:{value:0},azGB:{value:0},gain:{value:1},skyPow:{value:1},ready:{value:0},fogCol:{value:new nt(.7,.72,.74)},haze0:{value:.5},fogK:{value:0}},vertexShader:Uc,fragmentShader:Wc,side:1,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!0}),this.mesh=new pe(new Se(600,48,24),this.mat),this.mesh.renderOrder=-10,this.mesh.frustumCulled=!1}load(e){this.tex[e]||this.loading.has(e)||(this.loading.add(e),this.tl.loadAsync(Bc(e)).then(t=>{t.colorSpace=w,t.generateMipmaps=!1,t.minFilter=je,t.magFilter=je,t.wrapS=y,t.wrapT=Ce,t.anisotropy=1,this.tex[e]=t,this.horizon[e].copy(qc(t.image))}).catch(t=>{console.warn(`sky picture failed`,Bc(e),t)}).finally(()=>this.loading.delete(e)))}get loaded(){return this.readyK>.5}update(e,t,n,r){this.mesh.position.copy(t.position);for(let t of[e.a,e.b])this.load(t);let i=this.tex[e.a],a=this.tex[e.b],o=this.mat.uniforms,s=i??a,c=a??i;this.readyK=s&&c?1:0,o.tA.value=s??Jc,o.tB.value=c??Jc,o.t.value=i&&a?e.t:+!i,o.azTA.value=n+(e.a===0?Math.PI:0),o.azTB.value=n+(e.b===0?Math.PI:0),o.azGA.value=zc[e.a]+(e.a===0?Math.PI:0),o.azGB.value=zc[e.b]+(e.b===0?Math.PI:0),o.gain.value=e.skyGain,o.skyPow.value=e.skyPow,o.ready.value=this.readyK,o.fogCol.value.copy(r),o.fogK.value=e.fogK,e.t>.6?e.b:e.a}horizonAt(e,t){return t.copy(this.horizon[e.a]).lerp(this.horizon[e.b],e.t)}loadedIds(){return this.tex.flatMap((e,t)=>e?[t]:[])}dispose(){this.mat.dispose(),this.mesh.geometry.dispose(),this.tex.forEach(e=>e?.dispose())}},Xc=class{renderer;texture=null;pm;rt=new we(512,256,{type:O,depthBuffer:!1});target=null;quad=new rc;mat;hdr=Cc.map(()=>null);loading=new Set;last={a:-1,b:-1,t:-9,az:-9,at:-99};clock=0;constructor(e){this.renderer=e,this.pm=new Hr(e),this.rt.texture.mapping=303,this.mat=new x({uniforms:{tA:{value:Jc},tB:{value:Jc},t:{value:0},azTA:{value:0},azTB:{value:0},azGA:{value:0},azGB:{value:0},clampMax:{value:6}},vertexShader:Kc,fragmentShader:Gc,depthTest:!1,depthWrite:!1})}load(e){this.hdr[e]||this.loading.has(e)||(this.loading.add(e),new $s().setDataType(O).loadAsync(Vc(e)).then(t=>{t.minFilter=je,t.magFilter=je,t.generateMipmaps=!1,t.wrapS=y,this.hdr[e]=t}).catch(t=>{console.warn(`sky HDR failed`,Vc(e),t)}).finally(()=>this.loading.delete(e)))}invalidate(){this.last={a:-1,b:-1,t:-9,az:-9,at:-99}}update(e,t,n){this.clock+=n,this.load(e.a),this.load(e.b);let r=this.hdr[e.a],i=this.hdr[e.b];if(!r&&!i)return!1;let a=r??i,o=i??r,s=r&&i?e.t:+!r,c=this.last;if(!(c.a!==e.a||c.b!==e.b||Math.abs(c.t-s)>.03||Math.abs(c.az-t)>.03)||this.clock-c.at<1.5&&this.texture)return!1;Object.assign(c,{a:e.a,b:e.b,t:s,az:t,at:this.clock});let l=this.mat.uniforms;l.tA.value=a,l.tB.value=o,l.t.value=s,l.azTA.value=t+(e.a===0?Math.PI:0),l.azTB.value=t+(e.b===0?Math.PI:0),l.azGA.value=zc[e.a]+(e.a===0?Math.PI:0),l.azGB.value=zc[e.b]+(e.b===0?Math.PI:0);let u=this.renderer,d=u.getRenderTarget();this.quad.material=this.mat,u.setRenderTarget(this.rt),this.quad.render(u),u.setRenderTarget(d);let f=this.target;return this.target=this.pm.fromEquirectangular(this.rt.texture),this.texture=this.target.texture,f?.dispose(),!0}dispose(){this.target?.dispose(),this.rt.dispose(),this.pm.dispose(),this.mat.dispose(),this.quad.dispose(),this.hdr.forEach(e=>e?.dispose())}},Zc=new G(.5,.5,.7).normalize(),Qc=new G(.5,.6,.6).normalize(),$c=/(^|_)lamp(_|$)|tyer|tyre|(^|_)wheel(_|$)/i,el=class{dome=new Yc;hemi;sun;fog;high=!1;postOn=!1;state=null;fogColor=new nt(.8,.8,.78);shadowed=[];scene;renderer;sweepT=0;half;ahead;mapSize;low;tmpC=new nt;tmpD=new G;constructor(e,t,n){e.toneMapping=4,e.toneMappingExposure=1,e.outputColorSpace=w,e.shadowMap.enabled=!0,e.shadowMap.type=1,this.scene=t,this.renderer=e,this.low=n;let r=typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches;this.mapSize=2048,this.half=r?45:60,this.ahead=r?22:34,this.fog=new ge(0xd8d6cf,120,n?680:1060),t.fog=this.fog,t.background=null,this.hemi=new xe(0xd6e6f2,0xb59d72,1.85),this.sun=new ie(0xffd8a0,3.1),this.sun.shadow.mapSize.set(this.mapSize,this.mapSize);let i=this.sun.shadow.camera,a=this.half;i.left=-a,i.right=a,i.top=a,i.bottom=-a,i.near=1,i.far=480,this.sun.shadow.bias=-2e-4,this.sun.shadow.normalBias=.04,this.sun.shadow.radius=2.2,this.sun.castShadow=!n,t.add(this.dome.mesh,this.hemi,this.sun,this.sun.target)}setLow(e){this.low=e,this.sun.castShadow=!e&&!!this.state?.castShadow}apply(e){this.state=e,Zc.set(e.sunDir[0],e.sunDir[1],e.sunDir[2]),this.tmpD.set(e.lightDir[0],e.lightDir[1],e.lightDir[2]),this.tmpD.angleTo(Qc)>.007&&Qc.copy(this.tmpD),this.sun.color.setRGB(e.lightCol[0],e.lightCol[1],e.lightCol[2]),this.sun.intensity=e.lightIntensity*(this.high?1:.9),this.sun.castShadow=!this.low&&e.castShadow;let t=this.tmpC.setRGB(.55,.5,.4);this.hemi.groundColor.copy(t).multiplyScalar(.6+.4*(1-e.dark)),this.hemi.intensity=this.high?.12+.12*(1-e.dark):e.hemi,this.dome.horizonAt(e,this.fogColor);let n=e.skyPow;this.fogColor.r=this.fogColor.r**+n*e.fogTint[0]*e.skyGain,this.fogColor.g=this.fogColor.g**+n*e.fogTint[1]*e.skyGain,this.fogColor.b=this.fogColor.b**+n*e.fogTint[2]*e.skyGain;let r=this.fogColor.r*.2126+this.fogColor.g*.7152+this.fogColor.b*.0722,i=this.tmpC.setRGB(r,r*1.01,r*1.03);this.fogColor.lerp(i,.6*e.fogK),this.fog.color.copy(this.fogColor);let a=this.low?680:1060;this.postOn?(this.fog.near=Math.max(700,e.visibility*.9),this.fog.far=Math.max(1700,e.visibility*2)):(this.fog.near=Math.min(120,e.visibility*.1),this.fog.far=Math.min(a,e.visibility*1.15)),this.renderer.toneMapping=this.high?7:4,this.renderer.toneMappingExposure=this.high?e.exposure:e.exposureLow}castFrom(e){this.shadowed=e;for(let t of e)t.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!(t.userData.noShadow||$c.test(t.name)),t.receiveShadow=!0)})}update(e,t){this.state&&this.dome.update(this.state,e,Math.atan2(Zc.z,Zc.x),this.fogColor),e.getWorldDirection(this.fwd),this.fwd.y=0,this.fwd.lengthSq()<1e-4?this.fwd.set(1,0,0):this.fwd.normalize(),this.ctr.set(t.x+this.fwd.x*this.ahead,t.y,t.z+this.fwd.z*this.ahead);let n=Qc;this.right.set(0,1,0).cross(n).normalize(),this.upL.copy(n).cross(this.right);let r=2*this.half/this.mapSize,i=this.ctr.dot(this.right),a=this.ctr.dot(this.upL);this.ctr.addScaledVector(this.right,Math.round(i/r)*r-i).addScaledVector(this.upL,Math.round(a/r)*r-a),this.sun.target.position.copy(this.ctr),this.sun.position.copy(this.ctr).addScaledVector(n,240),this.shadowed,this.sweepT-=1/60,this.sweepT<=0&&this.sun.castShadow&&(this.sweepT=1.2,this.markCasters(this.scene))}fwd=new G;ctr=new G;right=new G;upL=new G;markCasters(e){e.traverse(e=>{let t=e;if(!t.isMesh||t.userData.shadowSet||t.layers.mask===0)return;let n=t.material;if(Array.isArray(n)||!n||(t.userData.shadowSet=!0,t.userData.noShadow||$c.test(t.name))||!(!n.transparent&&n.blending===1&&!n.isMeshBasicMaterial&&t.renderOrder>=0&&!/band|sky|glow|decal/i.test(t.name)))return;t.receiveShadow=!0;let r=t.geometry;r.boundingSphere||r.computeBoundingSphere(),!t.castShadow&&(r.boundingSphere?.radius??0)<60&&!t.name.startsWith(`shrub`)&&(t.castShadow=!0)})}},tl=`/desi-trucker/assets/`,nl={hwy:[`asphalt_02`,{scale:3.2,color:.75,normal:.9,rough:1,ao:.6}],ribbons:[`asphalt_02`,{scale:3.2,color:.75,normal:.9,rough:1,ao:.6}],ground:[`withered_grass`,{scale:4.5,color:1,normal:1,rough:1,ao:.8}],fields:[`farm_soil`,{scale:2.6,color:.55,normal:1,rough:1,ao:.7}],bank:[`withered_grass`,{scale:4.5,color:1,normal:.8,rough:1,ao:.8,slope:!0}],pads:[`gravel_road`,{scale:3.5,color:.85,normal:1,rough:1,ao:.7}]},rl=class{scene;atmos;active=!1;ready=!1;matCache=new WeakMap;details=new Map;probe;sweepT=0;aniso;constructor(e,t,n){this.scene=t,this.atmos=n,this.aniso=Math.min(8,e.capabilities.getMaxAnisotropy()),this.probe=new Xc(e)}load(){return this.loading??=this.doLoad()}loading=null;async doLoad(){try{let e=new V,t=(t,n)=>e.loadAsync(tl+t).then(e=>(e.wrapS=e.wrapT=y,e.anisotropy=this.aniso,e.colorSpace=n?w:``,e)),n=[...new Set(Object.values(nl).map(([e])=>e))],r=await Promise.all(n.flatMap(e=>[t(`tex/${e}_diff_1k.webp`,!0),t(`tex/${e}_nor_gl_1k.webp`,!1),t(`tex/${e}_arm_1k.webp`,!1)]));n.forEach((e,t)=>{let n=r[t*3];this.details.set(e,{map:n,nor:r[t*3+1],arm:r[t*3+2],mean:al(n.image)})}),this.ready=!0}catch(e){console.warn(`realism assets did not load; keeping the simple look`,e)}}restoreGpu(){this.probe.invalidate()}setActive(e){if(this.active=e,this.atmos.high=e&&this.ready,!this.ready)return;let t=this.scene;e?(t.environment=this.probe.texture,this.sweep(t)):t.environment=null}tick(e){if(!this.active||!this.ready)return;this.atmos.high=!0;let t=this.atmos.state;t&&(this.probe.update(t,Math.atan2(Zc.z,Zc.x),e),this.scene.environment!==this.probe.texture&&(this.scene.environment=this.probe.texture),this.scene.environmentIntensity=t.env),this.sweepT-=e,this.sweepT<=0&&(this.sweepT=1,this.sweep(this.scene))}sweep(e){this.ready&&e.traverse(e=>{let t=e;t.isMesh&&t.material&&(t.material=Array.isArray(t.material)?t.material.map(e=>this.upgrade(e,t.name)):this.upgrade(t.material,t.name))})}upgrade(e,t){if(!(e instanceof _)&&!(e instanceof re)||e.userData.noUpgrade||Object.prototype.hasOwnProperty.call(e,`onBeforeCompile`))return e;let n=nl[t]?t:``,r=this.matCache.get(e);r||this.matCache.set(e,r=new Map);let i=r.get(n);if(i)return i;let a=e instanceof re?e.shininess:0,o=new s({name:e.name,color:e.color,map:e.map,vertexColors:e.vertexColors,emissive:e.emissive,emissiveMap:e.emissiveMap,emissiveIntensity:e.emissiveIntensity,normalMap:e.normalMap,aoMap:e.aoMap,alphaMap:e.alphaMap,transparent:e.transparent,opacity:e.opacity,alphaTest:e.alphaTest,side:e.side,depthWrite:e.depthWrite,depthTest:e.depthTest,fog:e.fog,polygonOffset:e.polygonOffset,polygonOffsetFactor:e.polygonOffsetFactor,polygonOffsetUnits:e.polygonOffsetUnits,roughness:a>40?.35:a>0?.55:.88,metalness:0}),c=nl[t];if(c){let e=this.details.get(c[0]);e&&il(o,e,c[1])}return r.set(n,o),e.dispose(),o}};function il(e,t,n){e.onBeforeCompile=e=>{Object.assign(e.uniforms,{detMap:{value:t.map},detNor:{value:t.nor},detArm:{value:t.arm},detMean:{value:t.mean},detScale:{value:1/n.scale},detK:{value:new He(n.color,n.normal,n.rough,n.ao)}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vDetUv;
uniform float detScale;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 detW = modelMatrix * vec4(transformed, 1.0);
vDetUv = vec2(detW.x, -detW.z) * detScale;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vDetUv;
uniform sampler2D detMap, detNor, detArm;
uniform vec3 detMean;
uniform vec4 detK;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        // two scales averaged so the tile does not repeat visibly down a 2 km road
        vec3 detC = 0.5 * (texture2D(detMap, vDetUv).rgb + texture2D(detMap, vDetUv * 0.237 + vec2(0.31, 0.67)).rgb);
        vec3 detA = texture2D(detArm, vDetUv).rgb;
        diffuseColor.rgb *= mix(vec3(1.0), detC / max(detMean, vec3(0.02)), detK.x);
        diffuseColor.rgb *= mix(1.0, detA.r, detK.w);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, texture2D(detArm, vDetUv).g, detK.z);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec3 tn = texture2D(detNor, vDetUv).xyz * 2.0 - 1.0;
          tn.xy *= detK.y;
          // tangent +x, bitangent -z, normal +y in world space (ground is flat)
          vec3 wn = normalize(vec3(tn.x, tn.z, -tn.y));
          normal = normalize(${n.slope?`normal + (viewMatrix * vec4(wn - vec3(0.0, 1.0, 0.0), 0.0)).xyz`:`(viewMatrix * vec4(wn, 0.0)).xyz`});
        }`)},e.customProgramCacheKey=()=>`det-${n.scale}-${n.color}-${n.normal}${n.slope?`-s`:``}`}function al(e){let t=document.createElement(`canvas`);t.width=t.height=32;let n=t.getContext(`2d`,{willReadFrequently:!0});n.drawImage(e,0,0,32,32);let r=n.getImageData(0,0,32,32).data,i=new G,a=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};for(let e=0;e<r.length;e+=4)i.add(new G(a(r[e]),a(r[e+1]),a(r[e+2])));return i.multiplyScalar(1/1024)}var ol={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new H},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ut},cameraProjectionMatrixInverse:{value:new ut},cameraWorldMatrix:{value:new ut},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new G(-1,-1,-1)},sceneBoxMax:{value:new G(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},sl={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},cl={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function ll(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=ul(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new G(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new f(i,t,t);return a.wrapS=y,a.wrapT=y,a.needsUpdate=!0,a}function ul(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var dl={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:fl(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new H},cameraProjectionMatrixInverse:{value:new ut},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function fl(e,t,n){let r=pl(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function pl(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new G(Math.cos(a),Math.sin(a),o))}return r}var ml={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},hl=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,j=g-1+3*d,M=_-1+3*d,N=v-1+3*d,P=c&255,ee=l&255,F=u&255,I=this.perm[P+this.perm[ee+this.perm[F]]]%12,te=this.perm[P+y+this.perm[ee+b+this.perm[F+x]]]%12,L=this.perm[P+S+this.perm[ee+C+this.perm[F+w]]]%12,ne=this.perm[P+1+this.perm[ee+1+this.perm[F+1]]]%12,re=.6-g*g-_*_-v*v;re<0?r=0:(re*=re,r=re*re*this._dot3(this.grad3[I],g,_,v));let ie=.6-T*T-E*E-D*D;ie<0?i=0:(ie*=ie,i=ie*ie*this._dot3(this.grad3[te],T,E,D));let ae=.6-O*O-k*k-A*A;ae<0?a=0:(ae*=ae,a=ae*ae*this._dot3(this.grad3[L],O,k,A));let oe=.6-j*j-M*M-N*N;return oe<0?o=0:(oe*=oe,o=oe*oe*this._dot3(this.grad3[ne],j,M,N)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,j=w>D?4:0,M=T>D?2:0,N=+(E>D),P=O+k+A+j+M+N,ee=+(a[P][0]>=3),F=+(a[P][1]>=3),I=+(a[P][2]>=3),te=+(a[P][3]>=3),L=+(a[P][0]>=2),ne=+(a[P][1]>=2),re=+(a[P][2]>=2),ie=+(a[P][3]>=2),ae=+(a[P][0]>=1),oe=+(a[P][1]>=1),se=+(a[P][2]>=1),ce=+(a[P][3]>=1),le=w-ee+c,ue=T-F+c,de=E-I+c,R=D-te+c,fe=w-L+2*c,pe=T-ne+2*c,z=E-re+2*c,me=D-ie+2*c,he=w-ae+3*c,ge=T-oe+3*c,_e=E-se+3*c,ve=D-ce+3*c,ye=w-1+4*c,be=T-1+4*c,xe=E-1+4*c,Se=D-1+4*c,Ce=h&255,we=g&255,Te=_&255,Ee=v&255,B=o[Ce+o[we+o[Te+o[Ee]]]]%32,De=o[Ce+ee+o[we+F+o[Te+I+o[Ee+te]]]]%32,Oe=o[Ce+L+o[we+ne+o[Te+re+o[Ee+ie]]]]%32,ke=o[Ce+ae+o[we+oe+o[Te+se+o[Ee+ce]]]]%32,Ae=o[Ce+1+o[we+1+o[Te+1+o[Ee+1]]]]%32,je=.6-w*w-T*T-E*E-D*D;je<0?l=0:(je*=je,l=je*je*this._dot4(i[B],w,T,E,D));let V=.6-le*le-ue*ue-de*de-R*R;V<0?u=0:(V*=V,u=V*V*this._dot4(i[De],le,ue,de,R));let Me=.6-fe*fe-pe*pe-z*z-me*me;Me<0?d=0:(Me*=Me,d=Me*Me*this._dot4(i[Oe],fe,pe,z,me));let H=.6-he*he-ge*ge-_e*_e-ve*ve;H<0?f=0:(H*=H,f=H*H*this._dot4(i[ke],he,ge,_e,ve));let Ne=.6-ye*ye-be*be-xe*xe-Se*Se;return Ne<0?p=0:(Ne*=Ne,p=Ne*Ne*this._dot4(i[Ae],ye,be,xe,Se)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},gl=class e extends ec{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ll(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new we(this.width,this.height,{type:O,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new x({defines:Object.assign({},ol.defines),uniforms:Xe.clone(ol.uniforms),vertexShader:ol.vertexShader,fragmentShader:ol.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new m,this.normalMaterial.blending=0,this.pdMaterial=new x({defines:Object.assign({},dl.defines),uniforms:Xe.clone(dl.uniforms),vertexShader:dl.vertexShader,fragmentShader:dl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new x({defines:Object.assign({},sl.defines),uniforms:Xe.clone(sl.uniforms),vertexShader:sl.vertexShader,fragmentShader:sl.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new x({uniforms:Xe.clone(ml.uniforms),vertexShader:ml.vertexShader,fragmentShader:ml.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new x({uniforms:Xe.clone(cl.uniforms),vertexShader:cl.vertexShader,fragmentShader:cl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new rc(null),this._originalClearColor=new nt,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new I;e.format=P,e.type=Ge,this.normalRenderTarget=new we(this.width,this.height,{minFilter:F,magFilter:F,type:O,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=fl(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new hl,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new f(r,e,e,le,Ie);return i.wrapS=y,i.wrapT=y,i.needsUpdate=!0,i}};gl.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var _l={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},vl=class extends ec{constructor(){super(),this.isOutputPass=!0,this.uniforms=Xe.clone(_l.uniforms),this.material=new Le({name:_l.name,uniforms:this.uniforms,vertexShader:_l.vertexShader,fragmentShader:_l.fragmentShader}),this._fsQuad=new rc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},yl={name:`SMAAEdgesShader`,defines:{SMAA_THRESHOLD:`0.1`},uniforms:{tDiffuse:{value:null},resolution:{value:new H(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},bl={name:`SMAAWeightsShader`,defines:{SMAA_MAX_SEARCH_STEPS:`8`,SMAA_AREATEX_MAX_DISTANCE:`16`,SMAA_AREATEX_PIXEL_SIZE:`( 1.0 / vec2( 160.0, 560.0 ) )`,SMAA_AREATEX_SUBTEX_SIZE:`( 1.0 / 7.0 )`},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new H(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},xl={name:`SMAABlendShader`,uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new H(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`},Sl=class extends ec{constructor(){super(),this._edgesRT=new we(1,1,{depthBuffer:!1,type:O}),this._edgesRT.texture.name=`SMAAPass.edges`,this._weightsRT=new we(1,1,{depthBuffer:!1,type:O}),this._weightsRT.texture.name=`SMAAPass.weights`;let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new n,this._areaTexture.name=`SMAAPass.area`,this._areaTexture.image=t,this._areaTexture.minFilter=je,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let r=new Image;r.src=this._getSearchTexture(),r.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new n,this._searchTexture.name=`SMAAPass.search`,this._searchTexture.image=r,this._searchTexture.magFilter=F,this._searchTexture.minFilter=F,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Xe.clone(yl.uniforms),this._materialEdges=new x({defines:Object.assign({},yl.defines),uniforms:this._uniformsEdges,vertexShader:yl.vertexShader,fragmentShader:yl.fragmentShader}),this._uniformsWeights=Xe.clone(bl.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new x({defines:Object.assign({},bl.defines),uniforms:this._uniformsWeights,vertexShader:bl.vertexShader,fragmentShader:bl.fragmentShader}),this._uniformsBlend=Xe.clone(xl.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new x({uniforms:this._uniformsBlend,vertexShader:xl.vertexShader,fragmentShader:xl.fragmentShader}),this._fsQuad=new rc(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return`data:image/png;base64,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`}_getSearchTexture(){return`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII=`}},Cl=`
  uniform sampler2D tDiffuse; uniform sampler2D tDepth;
  uniform mat4 projInv; uniform mat4 camWorld;
  uniform vec3 hazeColor; uniform vec3 sunDir; uniform vec3 sunTint;
  uniform float beta; uniform float hazeAmount; uniform float sunWarm;
  varying vec2 vUv;
  void main() {
    vec4 c = texture2D(tDiffuse, vUv);
    float d = texture2D(tDepth, vUv).x;
    if (d < 0.99999) {
      vec4 v = projInv * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
      vec3 vp = v.xyz / v.w;
      float dist = length(vp);
      vec3 dir = normalize((camWorld * vec4(vp, 0.0)).xyz);
      // aerial perspective, Koschmieder: transmittance exp(-beta d), beta = 3.912 / visibility (the distance at which contrast falls to 2 per cent)
      float f = 1.0 - exp(-dist * beta);
      f *= hazeAmount;
      float sunK = pow(max(dot(dir, sunDir), 0.0), 6.0);
      vec3 hc = mix(hazeColor, hazeColor * sunTint, sunK * 0.2 * sunWarm); // a faint warm cast toward the sun, not a glow
      c.rgb = mix(c.rgb, hc, clamp(f, 0.0, 1.0));
    }
    gl_FragColor = c;
  }`,wl=`
  uniform sampler2D tDiffuse;
  uniform vec3 gain; uniform float sat; uniform float contrast; uniform float vig; uniform vec2 aspect;
  varying vec2 vUv;
  void main() {
    vec4 c = texture2D(tDiffuse, vUv);
    vec3 col = c.rgb;                                       // display-referred (sRGB) after OutputPass
    col *= gain;                                            // warm winter-morning cast
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(vec3(l), col, sat);                           // gentle saturation
    col = mix(col, col * col * (3.0 - 2.0 * col), contrast); // light S-curve on the mid tones only
    vec2 q = (vUv - 0.5) * aspect;
    col *= 1.0 - vig * smoothstep(0.35, 1.05, length(q));   // faint vignette
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a);
  }`,Tl=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,El=class e{renderer;scene;camera;tier=`off`;sceneRT;rtA;rtB;gtao=null;bloom=null;output;smaa=null;hazeMat;gradeMat;quad=new rc;w=1;h=1;pr=1;override;constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n;let r=typeof location<`u`?new URLSearchParams(location.search).get(`post`):null;this.override=r===`off`||r===`lite`||r===`full`?r:null;let i={type:O,depthBuffer:!1};this.sceneRT=new we(1,1,{type:O,samples:4,depthTexture:new I(1,1)}),this.rtA=new we(1,1,i),this.rtB=new we(1,1,i),this.output=new vl,this.hazeMat=new x({uniforms:{tDiffuse:{value:null},tDepth:{value:this.sceneRT.depthTexture},projInv:{value:new ut},camWorld:{value:new ut},hazeColor:{value:new nt},sunDir:{value:Zc},sunTint:{value:new nt(1.5,1.1,.7)},beta:{value:.001304},hazeAmount:{value:1},sunWarm:{value:1}},vertexShader:Tl,fragmentShader:Cl,depthTest:!1,depthWrite:!1}),this.gradeMat=new x({uniforms:{tDiffuse:{value:null},gain:{value:new G(1.03,1.005,.955)},sat:{value:1.06},contrast:{value:.22},vig:{value:.16},aspect:{value:new H(1,1)}},vertexShader:Tl,fragmentShader:wl,depthTest:!1,depthWrite:!1})}static defaultTier(){return typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches?`lite`:`full`}setLow(t){this.setTier(t?`off`:this.override??e.defaultTier())}setTier(e){e!==this.tier&&(this.tier=e,e===`off`?(this.renderer.info.autoReset=!0,this.sceneRT.setSize(1,1),this.rtA.setSize(1,1),this.rtB.setSize(1,1),this.gtao?.setSize(1,1),this.bloom?.setSize(1,1),this.smaa?.setSize(1,1)):(this.renderer.info.autoReset=!1,this.buildPasses(),this.setSize(this.w,this.h,this.pr)))}buildPasses(){this.tier===`full`&&!this.gtao&&(this.gtao=new gl(this.scene,this.camera,1,1,{depthTexture:this.sceneRT.depthTexture}),this.gtao.updateGtaoMaterial({radius:.45,distanceExponent:1.3,thickness:1.5,scale:2.2,samples:12,distanceFallOff:1,screenSpaceRadius:!0}),this.gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),this.gtao.blendIntensity=1,this.smaa=new Sl)}setHaze(e,t){this.hazeMat.uniforms.beta.value=3.912/Math.max(50,e),this.hazeMat.uniforms.sunWarm.value=Math.min(1,Math.max(0,t/10))}setSize(e,t,n){if(this.w=e,this.h=t,this.pr=n,this.tier===`off`)return;let r=Math.max(1,Math.floor(e*n)),i=Math.max(1,Math.floor(t*n));this.sceneRT.setSize(r,i),this.rtA.setSize(r,i),this.rtB.setSize(r,i),this.gtao?.setSize(Math.max(1,r>>1),Math.max(1,i>>1)),this.bloom?.setSize(Math.max(1,r>>1),Math.max(1,i>>1)),this.smaa?.setSize(r,i),this.gradeMat.uniforms.aspect.value.set(r/i,1)}sync(){let e=this.scene.fog;e&&this.hazeMat.uniforms.hazeColor.value.copy(e.color),this.hazeMat.uniforms.projInv.value.copy(this.camera.projectionMatrixInverse),this.hazeMat.uniforms.camWorld.value.copy(this.camera.matrixWorld)}pass(e,t,n){e.uniforms.tDiffuse.value=t.texture,this.quad.material=e,this.renderer.setRenderTarget(n),this.quad.render(this.renderer)}render(){let e=this.renderer;if(this.tier===`off`){e.render(this.scene,this.camera);return}e.info.reset(),this.sync(),e.setRenderTarget(this.sceneRT),e.render(this.scene,this.camera);let t=this.sceneRT;this.gtao&&(this.gtao.render(e,this.rtA,t,0,!1),t=this.rtA);let n=t===this.rtB?this.rtA:this.rtB;this.pass(this.hazeMat,t,n),t=n,this.bloom&&this.bloom.render(e,t,t,0,!1);let r=t===this.rtA?this.rtB:this.rtA;this.output.render(e,r,t,0,!1),t=r;let i=t===this.rtA?this.rtB:this.rtA;this.smaa?(this.pass(this.gradeMat,t,i),this.smaa.renderToScreen=!0,this.smaa.render(e,null,i,0,!1)):this.pass(this.gradeMat,t,null)}dispose(){this.sceneRT.dispose(),this.rtA.dispose(),this.rtB.dispose(),this.gtao?.dispose(),this.bloom?.dispose(),this.smaa?.dispose(),this.output.dispose(),this.quad.dispose()}},Dl=Math.PI/180,Ol=(e,t,n)=>Math.max(t,Math.min(n,e)),kl=class{hz;zeta;x=0;v=0;constructor(e,t){this.hz=e,this.zeta=t}step(e,t){let n=2*Math.PI*this.hz,r=n*n,i=2*this.zeta*n,a=Math.max(1,Math.ceil(t/.008)),o=t/a;for(let t=0;t<a;t++)this.v+=(r*(e-this.x)-i*this.v)*o,this.x+=this.v*o;return this.x}kick(e){this.v+=e}reset(){this.x=0,this.v=0}},Al=class{roll=new kl(1.9,.38);pitch=new kl(2.2,.4);bounceS=new kl(2.6,.3);tRoll=new kl(1.5,.3);tSway=new kl(1.1,.22);tBounce=new kl(2.2,.3);accLon=0;accLat=0;lastBump=-1;pending=[];clock=0;lastGamma=0;shake=0;cabRoll=0;cabPitch=0;cabBounce=0;trRoll=0;trSway=0;trBounce=0;reset(){for(let e of[this.roll,this.pitch,this.bounceS,this.tRoll,this.tSway,this.tBounce])e.reset();this.accLon=0,this.accLat=0,this.lastBump=-1,this.pending.length=0,this.shake=0,this.clock=0}update(e,t){t=Math.min(t,.05),this.clock+=t,this.lastBump<0&&(this.lastBump=e.bump);let n=1-Math.exp(-t/.12);this.accLon+=(e.accLon-this.accLon)*n,this.accLat+=(e.accLat-this.accLat)*n;let r=Math.abs(e.v),i=Ol(this.accLat*1.2,-4.2,4.2)*Dl;this.cabRoll=this.roll.step(i,t);let a=Ol(this.accLon*.36,-1.7,1.4)*Dl;for(this.cabPitch=this.pitch.step(a,t);this.lastBump<e.bump;)this.lastBump++,this.roll.kick((Math.random()-.5)*.6*e.bumpAmp),this.bounceS.kick(1.4*e.bumpAmp),this.pitch.kick(-.5*e.bumpAmp),this.pending.push({at:this.clock+.38,amp:e.bumpAmp}),this.shake=Math.max(this.shake,.55*e.bumpAmp);for(let e=this.pending.length-1;e>=0;e--)this.pending[e].at<=this.clock&&(this.tBounce.kick(1.3*this.pending[e].amp),this.tRoll.kick(.25*this.pending[e].amp),this.pending.splice(e,1));let o=e.rough?Ol(r/8,.2,1):Ol((r-12)/60,0,.12),s=this.clock,c=Math.sin(s*23.1)*.6+Math.sin(s*37.7+1.3)*.4;this.bounceS.kick(c*o*.07),this.roll.kick(Math.sin(s*17.3+.4)*o*.012),this.cabBounce=this.bounceS.step(0,t)*.09,this.trRoll=this.tRoll.step(Ol(this.accLat*1.05,-4.6,4.6)*Dl,t);let l=e.hitched?jl(e.th-e.phi):0,u=(l-this.lastGamma)/Math.max(t,.001);this.lastGamma=l,this.trSway=this.tSway.step(Ol(-u*.12+Math.sin(s*1.7)*.004*Ol(r/20,0,1),-.03,.03),t),this.trBounce=this.tBounce.step(0,t)*.09,this.shake=Math.max(0,this.shake-t*2.2);let d=Ol((-this.accLon-2.4)/2.5,0,1)*Ol(r/8,0,1);this.shake=Math.max(this.shake,d*.22,e.rough?Ol(r/8,0,1)*.3:0)}applyCab(e){e.rotation.order=`YXZ`,e.rotation.x=this.cabRoll,e.rotation.z=this.cabPitch,e.position.y=(e.userData.baseY??=e.position.y)+this.cabBounce}applyTrailer(e){e.rotation.order=`YXZ`,e.rotation.x=this.trRoll,e.rotation.z=-this.cabPitch*.7,e.rotation.y+=this.trSway,e.position.y=(e.userData.baseY??=e.position.y)+this.trBounce}};function jl(e){for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e}var Ml=e=>e===`tempo`||e===`das`||e===`baara`,Nl={sackflat:{file:`sackflat`,l:.8,h:.17,w:.5,pitch:.16},gaanth:{file:`gaanth`,l:1.05,h:.75,w:.75},tarp:{file:`tarp`,l:1,h:1,w:1},eggstack:{file:`eggstack`,l:.32,h:.52,w:.27},bottlecrate:{file:`bottlecrate`,l:.4,h:.3,w:.3,pitch:.27},tin:{file:`tin`,l:.22,h:.36,w:.2},carton:{file:`carton`,l:.5,h:.32,w:.36},bucket:{file:`bucket`,l:.36,h:.36,w:.36},pan:{file:`pan`,l:.42,h:.24,w:.34},crate:{file:`crate`,l:.5,h:.3,w:.34},kinnow:{file:`kinnow`,l:.5,h:.33,w:.34}},Pl={tempo:{x0:-1.37,x1:2.37,hw:.97,floor0:1.03,floor1:1.02,wall:1.37,gate:1.43},das:{x0:-2.52,x1:3.84,hw:1.03,floor0:1.52,floor1:1.49,wall:2.3,gate:2.33},baara:{x0:-2.44,x1:4.03,hw:1.11,floor0:1.18,floor1:1.14,wall:2.93,gate:2.33}},Fl=(e,t)=>e.floor0+(e.floor1-e.floor0)*(t-e.x0)/(e.x1-e.x0),Il={atta:{prop:`sackflat`,pattern:`cross`,height:{tempo:1.45,das:2.3,baara:3},tint:0xf2e4c4,wobble:.1,tarp:{color:3037864,cover:.72}},basmati:{prop:`sackflat`,pattern:`cross`,height:{tempo:1.3,das:2.1,baara:2.9},tint:0xf6f4ee,wobble:.05,tarp:{color:3108170,cover:.55}},aloo:{prop:`sackflat`,pattern:`across`,height:{tempo:1.2,das:1.95,baara:2.7},tint:0xb98a62,wobble:.14,tarp:{color:3816768,cover:.7}},cement:{prop:`sackflat`,pattern:`cross`,height:{tempo:.9,das:1.3,baara:2.3},scale:[.78,.72,.82],tint:0x9d9c96,wobble:.1},cotton:{prop:`gaanth`,pattern:`along`,height:{tempo:1.5,das:2.25,baara:3},tint:0xf1ead8,wobble:.08,tarp:{color:0xd9d6cc,cover:.7}},pulp:{prop:`carton`,pattern:`cross`,height:{tempo:.96,das:1.6,baara:2.5},tint:0xffffff,wobble:.12,top:{props:[`tin`],layers:1,fill:.9}},eggs:{prop:`eggstack`,pattern:`along`,height:{tempo:1.04,das:1.56,baara:2.6},tint:0xffffff,wobble:.05,tarp:{color:2833203,cover:.8}},lassi:{prop:`crate`,pattern:`along`,height:{tempo:1.2,das:1.8,baara:2.7},tint:0xffffff,wobble:.08,top:{props:[`kinnow`],layers:1,fill:1}},glass:{prop:`bottlecrate`,pattern:`along`,height:{tempo:1.08,das:1.62,baara:2.5},tint:0xffffff,wobble:.05,tarp:{color:0xd0702a,cover:.8}},utensils:{prop:`carton`,pattern:`cross`,height:{tempo:.96,das:1.6,baara:2.5},tint:0xffffff,wobble:.12,top:{props:[`bucket`,`pan`],layers:1,fill:.85},tarp:{color:4870232,cover:.8}}};function Ll(e){return!e.load||e.phase===`board`||e.phase===`payout`?0:e.phase===`load`||e.phase===`unload`?Math.max(0,Math.min(1,e.m.cargoFrac)):+!!e.m.loaded}function Rl(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var zl=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},Bl=(e,t)=>{let n=Math.min(255,Math.round((e>>16&255)*t)),r=Math.min(255,Math.round((e>>8&255)*t)),i=Math.min(255,Math.round((e&255)*t));return n<<16|r<<8|i};function Vl(e,t,n=!1,r=0){let i=Il[e];if(!i)return[];let a=Pl[t],o=Rl(zl(e+t)^r),s=[],c=i.scale??[1,1,1],l=Nl[i.prop],u=(l.pitch??l.h)*c[1],d=i.height[t]*(n?.88:1),f=Math.max(1,Math.round(d/u)),p=Math.max(a.floor0,a.floor1),m=a.wall-p,h=a.gate-p,g=a.x1-a.x0,_=a.x0+.02,v=i.tarp?a.x1-i.tarp.cover*g-.02:a.x1-.02,y=-a.hw+.02,b=a.hw-.02,x=i.top?.layers??0,S=0,C=0;for(let e=0;e<f;e++){let t=e>=f-x,n=t?i.top.props[Math.floor(o()*i.top.props.length)]:i.prop,r=Nl[n],l=t?[1,1,1]:c,d=r.h*l[1],p=S,g=p+d;S=t?p+d:p+u,C=g;let w=g<=m-.02,T=i.pattern===`cross`?e%2?`across`:`along`:i.pattern,E=!i.tarp&&p>=m&&e>=f-2?.1*(e-(f-3)):0,D=_+(E?.1:0),O=v-E,k=y+E,A=b-E,j=r.l*l[0],M=r.w*l[2],N=T===`along`?j:M,P=T===`along`?M:j,ee=.03,F=Math.floor((O-D)/(N+ee)),I=Math.floor((A-k)/(P+ee));if(F<1||I<1)continue;let te=(O-D)/F,L=(A-k)/I,ne=Math.min(1.18,te/(N+ee)),re=Math.min(1.18,L/(P+ee)),ie=N*ne,ae=P*re;for(let r=0;r<F;r++)for(let c=0;c<I;c++){let u=r===0||c===0||r===F-1||c===I-1,d=r===0,m=e>=f-1,_=x>0&&e===f-x-1;if(!u&&!m&&!_&&!(t&&x>1)||w&&!(d&&g>h-.02)||t&&o()>i.top.fill)continue;let v=(o()-.5)*.08,y=Math.max(0,te-ie-.04*ae-.01),b=Math.max(0,L-ae-.04*ie-.01),S=D+(r+.5)*te+(o()-.5)*y*.8,C=k+(c+.5)*L+(o()-.5)*b*.8,E=(T===`across`?Math.PI/2:0)+(y>.012?v:0);s.push({prop:n,x:S,y:Fl(a,S)+p,z:C,ry:E,sx:T===`along`?ne*l[0]:re*l[0],sy:l[1],sz:T===`along`?re*l[2]:ne*l[2],tint:Bl(i.tint,1-(i.wobble??0)*o())})}}if(i.tarp){let e=v+.02,t=a.x1-.02,n=p+C+.12,r=Math.min(a.floor0,a.floor1);s.push({prop:`tarp`,x:(e+t)/2,y:r,z:0,ry:0,sx:t-e,sy:n-r,sz:2*(a.hw-.04),tint:i.tarp.color})}return s}var Hl=`assets/models/trailers/`,Ul=e=>({glb:Hl+`load-tarp.glb`,tint:{mats:[`ld_tarp`],color:e}}),Wl=e=>({glb:Hl+`load-sacks.glb`,tint:{mats:[`ld_sack`],color:e}}),Gl=e=>({glb:Hl+`load-bales.glb`,tint:{mats:[`ld_bale`],color:e}}),Kl=e=>({glb:Hl+`load-cement.glb`,dz:e}),ql={utensils:{trailer:`container`,box:4156239},glass:{trailer:`container`,box:3104655},atta:{trailer:`flatbed`,loads:[Ul(3037864),Wl(0xf2e4c4)]},basmati:{trailer:`flatbed`,loads:[Ul(3108170),Wl(0xf6f4ee)]},aloo:{trailer:`flatbed`,loads:[Ul(3816768),Wl(0xb98a62)]},cotton:{trailer:`flatbed`,loads:[Ul(0xd9d6cc),Gl(0xf1ead8)]},cement:{trailer:`flatbed`,loads:[Kl(0),Kl(3.1),Kl(6.2)]},pulp:{trailer:`tanker`},eggs:{trailer:`reefer`},lassi:{trailer:`reefer`}};function Jl(e){return(e?ql[e]:void 0)??{trailer:`container`}}function Yl(e){let t=Jl(e);return t.trailer+(t.box??``)+(t.loads??[]).map(e=>`:`+e.glb+`:`+(e.tint?.color??``)+(e.dz??``)).join(``)}var Xl={x0:-5.78,x1:-2.32,hw:.99,floor:.97,wall:1.6},Zl=`traffic/`,Ql={bricks:{glb:Zl+`load-bricks`,len:3.25,wid:1.9,h:1.2,pile:{len:1.6}},patthe:{glb:Zl+`load-cane`,tint:6265400,len:3.5,wid:2.1,h:1.25,copies:3,dx:.05,pile:{len:2.4}},ganna:{glb:Zl+`load-cane`,tint:0xb6b45a,len:5.2,wid:2.5,h:1.75,copies:3,dx:-.7,pile:{len:3.2}},toori:{glb:Zl+`load-bales`,tint:0xc4a95e,len:3.3,wid:2,h:1.75,pile:{len:1.2}},aloo:{glb:Zl+`load-sack`,tint:0xb98a62,len:3.3,wid:1.9,h:1.25,pile:{len:.8}},sand:{glb:`props/sandheap`,tint:0xcdb88a,len:3.4,wid:1.95,h:1.2,pile:{len:3.4,heap:!0}},manure:{glb:`props/sandheap`,tint:5521455,len:3.4,wid:1.95,h:1.15,pile:{len:3.4,heap:!0}}},$l=new Map;function eu(e,t){let n=new qe;for(let t of[`position`,`normal`,`uv`]){let r=e.getAttribute(t);if(!r)continue;let i=r.itemSize,a=new Float32Array(r.count*i);for(let e=0;e<r.count;e++)a[e*i]=r.getX(e),a[e*i+1]=r.getY(e),i>2&&(a[e*i+2]=r.getZ(e));n.setAttribute(t,new Me(a,i))}return e.index&&n.setIndex(new Me(new Uint32Array(Array.from(e.index.array)),1)),n.applyMatrix4(t),n}function tu(e){let t=$l.get(e);return t||(t=(async()=>{let[{GLTFLoader:t},{MeshoptDecoder:n}]=await Promise.all([En(()=>import(`./GLTFLoader-sfcG_YLl.js`),__vite__mapDeps([0,1,2])),En(()=>import(`./meshopt_decoder.module-DXTYc6wn.js`),[])]),r=new t;r.setMeshoptDecoder(n);let i=await r.loadAsync(`/desi-trucker/assets/models/cargo/${Nl[e].file}.glb`);i.scene.updateMatrixWorld(!0);let a=[];return i.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material[0]:t.material;n.side=2,n.metalness=Math.min(n.metalness,.3),a.push({geo:eu(t.geometry,t.matrixWorld),mat:n})}),a})(),t.catch(()=>$l.delete(e)),$l.set(e,t)),t}var nu=class{low;group=new Ye;key=``;cargo=``;seq=0;meshes=[];constructor(e=!1){this.low=e,this.group.name=`cargo`}setLow(e){e!==this.low&&(this.low=e,this.key=`\0`)}detach(){this.group.removeFromParent()}update(e,t,n){let r=n&&Ml(t)&&e.load&&e.phase!==`board`&&e.phase!==`payout`?`${t}|${e.load.cargo}|${e.load.id}|${+!!this.low}`:``;r!==this.key&&(this.key=r,this.rebuild(r?e.load.cargo:``,t)),this.fill(Ll(e)),n&&this.group.parent!==n&&n.add(this.group),n||this.detach()}fill(e){let t=Il[this.cargo],n=new Set(t?.top?.props??[]);for(let t of this.meshes){let r=t.userData.prop,i=t.userData.total,a=r===`tarp`?+(e>=.97):n.has(r)?Math.max(0,(e-.85)/.15):e;t.count=a>=1?i:Math.floor(i*a),t.visible=t.count>0}}clear(){for(let e of this.meshes)this.group.remove(e),e.dispose();this.meshes=[]}rebuild(e,n){this.clear(),this.cargo=e;let r=++this.seq;if(!e||!Ml(n))return;let i=Vl(e,n,this.low,ru(this.key)),a=new Map;for(let e of i){let t=a.get(e.prop);t?t.push(e):a.set(e.prop,[e])}for(let[e,n]of a)tu(e).then(i=>{if(r!==this.seq)return;let a=new S,o=new T,s=new ut,c=new nt;for(let r of i){let i=new t(r.geo,r.mat,n.length);n.forEach((e,t)=>{a.setFromEuler(o.set(0,e.ry,0)),s.compose(new G(e.x,e.y,e.z),a,new G(e.sx,e.sy,e.sz)),i.setMatrixAt(t,s),i.setColorAt(t,c.setHex(e.tint))}),i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.userData={prop:e,total:n.length},i.castShadow=!0,i.receiveShadow=!1,i.frustumCulled=!1,this.group.add(i),this.meshes.push(i)}}).catch(t=>console.warn(`cargo prop failed to load`,e,t))}},ru=e=>{let t=0;for(let n=0;n<e.length;n++)t=Math.imul(t,31)+e.charCodeAt(n)|0;return t>>>0},iu=new Map;function au(e){let t=iu.get(e);return t||(t=(async()=>{try{let[{GLTFLoader:t},{MeshoptDecoder:n}]=await Promise.all([En(()=>import(`./GLTFLoader-sfcG_YLl.js`),__vite__mapDeps([0,1,2])),En(()=>import(`./meshopt_decoder.module-DXTYc6wn.js`),[])]),r=new t;r.setMeshoptDecoder(n);let i=await r.loadAsync(`/desi-trucker/assets/models/${e}.glb`);return i.scene.updateMatrixWorld(!0),{scene:i.scene,box:new et().setFromObject(i.scene,!0)}}catch(t){return console.warn(`trolley load model failed`,e,t),null}})(),iu.set(e,t)),t}var ou=class{group=new Ye;key=``;seq=0;body=new Ye;mats=[];constructor(){this.group.name=`trolley-load`,this.group.add(this.body)}detach(){this.group.removeFromParent()}update(e,t,n){let r=e.load?Ql[e.load.cargo]:void 0,i=n&&nn(t)&&r&&e.phase!==`board`&&e.phase!==`payout`?`${e.load.cargo}|${e.load.id}`:``;i!==this.key&&(this.key=i,this.rebuild(i?e.load.cargo:``));let a=Ll(e);this.body.visible=a>.001,this.body.scale.y=Math.max(.001,a),n&&this.group.parent!==n&&n.add(this.group),n||this.detach()}clear(){for(let e of[...this.body.children])this.body.remove(e);for(let e of this.mats)e.dispose();this.mats=[]}rebuild(e){this.clear();let t=++this.seq,n=Ql[e];n&&au(n.glb).then(e=>{if(!e||t!==this.seq)return;let r=e.box.getSize(new G),i=e.box.getCenter(new G),a=n.len/Math.max(.01,r.x),o=n.wid/Math.max(.01,r.z),s=n.h/Math.max(.01,r.y),c=n.copies??1;for(let t=0;t<c;t++){let r=e.scene.clone(!0);r.traverse(e=>{let r=e;if(!r.isMesh)return;let i=r.material.clone();i.metalness=0,n.tint!==void 0&&i.color.multiply(new nt(n.tint)),i.side=2,t>0&&i.color.multiplyScalar(1-.07*t),r.material=i,this.mats.push(i),r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!1});let l=new Ye;l.add(r),r.position.set(-i.x,-e.box.min.y,-i.z);let u=c>1?(t-(c-1)/2)*.1:0;l.rotation.y=u,l.scale.set(a,s*(c>1?1-.18*t:1),o*(c>1?1-.1*t:1)),l.position.set((Xl.x0+Xl.x1)/2+(n.dx??0)+(c>1?(t-1)*.12:0),Xl.floor+(c>1?t*.22:0),0),this.body.add(l)}this.body.position.set(0,0,0)})}},su=Qn.trala,cu=[`FlatBedTrailer_TrailerFlatBed_0`],lu=[`fb_lamp_brake_L`,`fb_lamp_brake_R`,`fb_lamp_ind_L`,`fb_lamp_ind_R`,`fb_lamp_rev_L`,`fb_lamp_rev_R`],uu=[`fb_wheel_RL`,`fb_wheel_RR`,`fb_wheel_FL`,`fb_wheel_FR`],du=e=>({brake:[`${e}_lamp_brake_L`,`${e}_lamp_brake_R`],reverse:[`${e}_lamp_rev_L`,`${e}_lamp_rev_R`],left:[`${e}_lamp_ind_L`],right:[`${e}_lamp_ind_R`]}),fu=e=>[`brake_L`,`brake_R`,`ind_L`,`ind_R`,`rev_L`,`rev_R`].map(t=>`${e}_lamp_${t}`),pu=e=>[`RL`,`RR`,`FL`,`FR`].map(t=>`${e}_wheel_${t}`),mu={container:{drop:[],cargo:[`FlatBedTrailer_TrailerFlatBed_0`,`cargo_container`,...lu],trailerWheels:uu,lampNodes:su.lampNodes,paint:su.paint.filter(e=>e.use===`trailer`),tail:{x:-12.735,slogans:!0}},flatbed:{drop:[`cargo_container`],cargo:[`FlatBedTrailer_TrailerFlatBed_0`,...lu],trailerWheels:uu,lampNodes:su.lampNodes,paint:[],tail:{x:-12.735,slogans:!1}},tanker:{drop:[...cu,`cargo_container`,...lu,...uu],glb:`assets/models/trailers/tanker.glb`,cargo:[`tk_body`,`tk_chassis`,...fu(`tk`)],trailerWheels:pu(`tk`),lampNodes:du(`tk`),paint:[{mats:[`tk_tank`],mode:`multiply`,use:`trailer`}],tail:{x:-12.725,slogans:!1}},reefer:{drop:[...cu,`cargo_container`,...lu,...uu],glb:`assets/models/trailers/reefer.glb`,cargo:[`rf_body`,...fu(`rf`)],trailerWheels:pu(`rf`),lampNodes:du(`rf`),paint:[],tail:{x:-12.605,slogans:!0}}},hu,gu=e=>hr(e,hu),_u=dr,vu=e=>[su.url,mu[e.trailer].glb,...(e.loads??[]).map(e=>e.glb)].filter(e=>!!e);function yu(e,t){t&&(hu=t);for(let t of vu(Jl(e)))gu(t)}async function bu(e,t,n){n&&(hu=n);let r=Jl(t),i=mu[r.trailer],[a,o,...s]=await Promise.all([gu(su.url),i.glb?gu(i.glb):null,...(r.loads??[]).map(e=>gu(e.glb))]),c=_u(a);for(let e of i.drop)c.getObjectByName(e)?.removeFromParent();let l=[...i.cargo],u=[{src:o},...s.map((e,t)=>({src:e,tint:r.loads[t].tint,dz:r.loads[t].dz}))],d=0;for(let{src:e,tint:t,dz:n}of u){if(!e)continue;let r=_u(e);if(t){let e=new nt(t.color);r.traverse(n=>{let r=n;if(r.isMesh)for(let n of Array.isArray(r.material)?r.material:[r.material])t.mats.includes(n.name)&&n.color.multiply(e)})}d++,r.traverse(e=>{e.name.startsWith(`ld_`)&&e.isMesh&&(e.name+=`#`+d,l.push(e.name))});for(let e of[...r.children])n&&(e.position.z+=n),c.add(e)}r.box!==void 0&&e.paint===Vn[0].id&&Fn(c,i.paint,{...Vn[0],id:`cargo`,trailer:`#`+r.box.toString(16).padStart(6,`0`)});let f={...su,roles:{...su.roles,cargo:l,trailerWheels:i.trailerWheels},lampNodes:i.lampNodes,paint:[...su.paint.filter(e=>e.use!==`trailer`),...i.paint],plates:{front:su.plates.front,rear:su.plates.rear.map(e=>({...e,p:[i.tail.x,e.p[1],e.p[2]]}))},decals:su.decals.filter(e=>e.kind===`door`||i.tail.slogans).map(e=>e.kind===`door`?e:{...e,p:[i.tail.x+.015,e.p[1],e.p[2]]})};return Kn(c,f,`trala`,e,await _r())}var xu=1.33;function Su(e,t){e.trailer.traverse(e=>{if(!e.name.startsWith(`ld_`))return;let n=e.userData.baseY??=e.position.y,r=Math.max(0,Math.min(1,t));e.visible=r>.02,e.scale.y=Math.max(r,.02),e.position.y=xu+(n-xu)*e.scale.y})}function Cu(e){e.traverse(e=>{let t=e;if(e.isInstancedMesh&&e.dispose(),t.geometry&&!t.geometry.userData.shared&&t.geometry.dispose(),t.material)for(let e of Array.isArray(t.material)?t.material:[t.material])wu(e)})}function wu(e){for(let t of Object.values(e))t instanceof n&&!t.userData.shared&&t.dispose();e.dispose()}var Tu={tempo:{wheelR:.4,rail:.7,deck:.98,side:.55,head:1.3,cabX0:1.5,cabX1:3.62,cabY0:.98,cabY1:2.5,front:[2.9],frontZ:.82,rear:[0],rearZ:[-.82,-.5,.5,.82],tarp:!1,crown:!1,small:!0},das:{wheelR:.55,rail:.86,deck:1.25,side:1.3,head:2.15,cabX0:4.2,cabX1:6.45,cabY0:1.3,cabY1:3.4,front:[5.5],frontZ:.98,rear:[.65,-.65],rearZ:[-1.02,-.68,.68,1.02],tarp:!0,crown:!0,small:!1},baara:{wheelR:.55,rail:.86,deck:1.25,side:1.3,head:2.15,cabX0:6.4,cabX1:8.15,cabY0:1.3,cabY1:3.4,front:[7.1,5.7],frontZ:.98,rear:[.65,-.65],rearZ:[-1.02,-.68,.68,1.02],tarp:!0,crown:!0,small:!1}};function Eu(e,t){let n=Lt[t],r=Tu[t],i=Vn.find(t=>t.id===e.paint)??Vn[0],a=e.acc.includes(`chrome`),o=Dn(i.cab),s=Dn(i.trim),l=Dn(i.accent),u=n.trailerLen,f=n.trailerWid,p=n.cabWid,m=-n.hitchBack-u/2,h=[],g=[],v=e=>(g.push(e),e),y=Ln(i,a),b=cr(i,{sideLen:u,small:r.small});h.push(y.tex,b.tex);let x=v(new _({map:y.tex,vertexColors:!0,side:2,alphaTest:.5})),S=v(new _({map:b.tex,vertexColors:!0,side:2,alphaTest:.5})),C=v(new _({vertexColors:!0,side:2})),w=v(new _({vertexColors:!0})),T=v(new d({vertexColors:!0})),E=v(new re({vertexColors:!0,shininess:a?110:30,specular:a?0xffffff:3355443})),D=(e,t=!0)=>(e.castShadow=t,e),O=e=>v(new d({color:e})),k=O(8014341),j=O(8014341),M=O(7016978),N=O(0xa8aaa6),P=(e,t,n)=>{let r=new dn(null);for(let[e,t,i,a,o,s]of n)r.box(e,t,i,a,o,s,0xffffff);let i=new pe(r.geometry(),t);return e.add(i),i},ee=1842466,F=r.cabX1+.17,I=m-u/2,te=1.1,L=new Ye,ne=new Ye;ne.position.set(m,te,0);let ie=new Ye;ie.position.set(-m,-1.1,0),ne.add(ie),L.add(ne);let ae=new dn(null),oe=F-.1-(I+.3),se=(F-.1+I+.3)/2;for(let e of[.55,-.55].map(e=>f/2.5*e))ae.box(oe,.22,.14,se,r.rail,e,ee);for(let e=I+.6;e<F-.4;e+=1.5)ae.box(.14,.14,f*.46,e,r.rail+.02,0,ee);let ce=(Math.min(...r.front)+Math.max(...r.rear))/2;if(ae.cyl(r.small?.2:.3,r.small?.7:1.1,12,ce,r.rail-.2,f/2-.3,a?0xdfe3e8:0xaab0b8,`x`),ae.box(.06,.5,.06,ce,r.rail-.2,f/2-.02,3355443),!r.small)for(let e of[r.rail-.36,r.rail+.02])ae.cyl(.16,.9,10,ce-1.3,e,-(f/2-.4),0x9aa0a8,`x`);ae.box(.5,.34,.5,ce+1.2,r.rail-.25,-(f/2-.3),2303016);let le=r.cabX0-.12,ue=r.small?r.cabY1-.6:r.cabY1+.3;ae.cyl(.085,ue-r.rail,10,le,(ue+r.rail)/2,p/2+.12,0xc8ccd2),ae.box(.22,.1,.2,le,ue+.04,p/2+.12,6711922,{rot:[0,0,.5]});for(let e of r.rear)ae.cyl(.2,.55,10,e,r.wheelR,0,3816256,`z`);ae.box(.1,.2,f-.3,I+.2,r.rail-.1,0,0xc9ccd1),r.small||(ae.cyl(.42,.26,14,I+1.4,r.rail-.42,0,1579036,`z`),ae.cyl(.22,.28,10,I+1.4,r.rail-.42,0,0x9ca1a9,`z`));let de=r.wheelR+.17;for(let e of r.rear)for(let t of[r.rearZ[3]-.2,-(r.rearZ[3]-.2)])ae.fender(e,r.wheelR,de,t-.4,t+.4,o);L.add(D(ae.mesh(C)));let R=new dn(y),{cabX0:fe,cabX1:z,cabY0:me,cabY1:he}=r;{let e=new A;[[fe,me],[z,me],[z,he-.2],[z-.14,he],[fe+.1,he],[fe,he-.1]].forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n));let t=new mt(e,{depth:p,bevelEnabled:!1});t.translate(0,0,-p/2);let n=t.getAttribute(`position`),r=t.getAttribute(`normal`),i=new Float32Array(n.count*2),a=[],s=[];for(let e=0;e<n.count;e++){let t=n.getX(e),c=n.getY(e),l=n.getZ(e),u=r.getX(e),d=r.getY(e),f=r.getZ(e),m=0,h=0,g,_=o;Math.abs(f)>.9?(g=y.r.door,m=(t-fe)/(z-fe),f<0&&(m=1-m),h=(c-me)/(he-me)):u>.5?(g=y.r.front,m=.5-l/p,h=(c-me)/(he-me)):d>.5?_=pn(o,.08):u<-.5&&(_=pn(o,-.06)),i[e*2]=Math.min(1,Math.max(0,m)),i[e*2+1]=Math.min(1,Math.max(0,h)),a.push(g),s.push(_)}t.setAttribute(`uv`,new Me(i,2)),R.add(t,o,void 0,void 0,e=>s[e],e=>a[e]),t.dispose()}R.box(.46,.07,p+.04,z+.18,he-.2,0,s,{rot:[0,0,-.16]}),R.box(.1,.07,p,fe+.1,he+.03,0,s),R.box(.2,.22,p-.02,z-.02,me-.1,0,1381657);let ge=z-.28,_e=he,ye=he+1.15,be=p/2+.05;if(r.crown){R.quad([ge,_e,be],[ge,_e,-be],[ge,ye,-be],[ge,ye,be],y.r.crown),R.quad([ge-.04,_e,-be],[ge-.04,_e,be],[ge-.04,ye,be],[ge-.04,ye,-be],y.r.crown);for(let e of[.85,0,-.85])R.box(.06,.3,.06,ge-.02,he+.1,e,2303018)}for(let e of[1,-1]){let t=0xe6e9ee,n=e*(p/2+.42),i=me+(r.small?.85:1.45);R.box(.035,.035,.34,z-.06,i+.4,e*(p/2+.25),t),R.box(.035,.035,.34,z-.06,i-.35,e*(p/2+.25),t),R.box(.035,.8,.035,z-.06,i,n,t);for(let[e,r,a]of[[i+.4,.46,.24],[i-.35,.26,.2]])R.box(.02,r-.04,a-.04,z-.1,e,n,0xb4ccd8),R.box(.05,.03,a,z-.08,e+r/2,n,t),R.box(.05,.03,a,z-.08,e-r/2,n,t),R.box(.05,r,.03,z-.08,e,n+a/2,t),R.box(.05,r,.03,z-.08,e,n-a/2,t);for(let t=0;t<4;t++)R.box(.03,.3+t%2*.1,.03,z-.16,i-.12,e*(p/2+.3+t*.06),723725)}let xe=Math.round(p/.115)-1;for(let e=0;e<xe;e++)R.box(.035,.2,.035,z+.4,he-.3,-p/2+.1+e*.115,[0xe63946,0xffd23f,3065014,0xffffff][e%4]);ie.add(D(R.mesh(x)));let Se=new dn(null);for(let e of r.front)for(let t of[r.frontZ,-r.frontZ])Se.fender(e,r.wheelR,de,t-.22,t+.22,o);ie.add(D(Se.mesh(C)));let Ce=new dn(null),we=a?0xf6f8fa:0xaeb3bb,Te=p*.33,Ee=me+(r.small?.52:.62)+(r.small?0:.3);Ce.box(.26,.3,p+.1,F,me-.55,0,we),Ce.box(.2,.12,p+.1,F+.02,me-.3,0,we);for(let e of[1,-1])Ce.box(.2,.6,.14,F-.02,me-.45,e*(p/2+.03),we);for(let e of[Te,-Te])Ce.cyl(.235,.05,20,z+.03,Ee,e,we,`x`);if(Ce.box(.07,.07,p-.1,z+.03,he-1.2,0,we),a)for(let e of[1,-1])Ce.box(.07,he-me,.06,z+.03,(he+me)/2,e*(p/2-.05),we);ie.add(D(Ce.mesh(E)));let B=new dn(null);for(let e of[Te,-Te])B.cyl(.2,.06,20,z+.05,Ee,e,0xfff3c0,`x`),B.cyl(.09,.07,12,z+.07,Ee,e,0xffffff,`x`),B.cyl(.07,.05,10,z+.1,me-.2,e,0xffe9a0,`x`);let De=r.small?3:7;for(let e=0;e<De;e++)B.box(.1,.1,.16,z-.02,he-.12,(e-(De-1)/2)*(p*.7)/Math.max(1,De-1),0xffb000);for(let e of[1,-1])for(let t=0;t<3;t++)B.sphere(.05,fe+.4+t*.5,me+.02,e*(p/2+.01),0xffb000);ie.add(B.mesh(T)),P(ie,k,[[.1,.22,.3,z+.06,me+.25,-(p/2-.12)]]),P(ie,j,[[.1,.22,.3,z+.06,me+.25,p/2-.12]]);let Oe=new Ye;Oe.position.set(z+.42,he-.28,0),Oe.visible=e.acc.includes(`tassels`);let ke=[],Ae=[0xe63946,0xffd23f,3065014,0xff7f11,8116567,0xffffff],je=Math.round(p/.098)-1;for(let[e,t,n]of[[0,0,.5],[1,-.07,.34]]){let r=new dn(null);for(let i=0;i<je;i++){let a=-p/2+.06+i*.098+(e?.05:0),o=Ae[(i+e*2)%Ae.length];r.box(.04,n,.04,t,-n/2,a,o),r.sphere(.07,t,-n,a,o,1,1.3,1),r.sphere(.035,t,-n-.1,a,0xffffff)}let i=new Ye;i.add(D(r.mesh(C))),Oe.add(i),ke.push(i)}ie.add(Oe);let V=new Ye;V.position.set(F+.12,me-.38,-.3);{let e=new dn(null);e.cyl(.01,.34,4,0,-.17,0,2236962),e.cyl(.22,.05,20,.02,-.5,0,723770,`x`),e.cyl(.17,.06,20,.04,-.5,0,0xffffff,`x`),e.cyl(.115,.07,18,.06,-.5,0,2784214,`x`),e.cyl(.055,.08,14,.08,-.5,0,328976,`x`),V.add(e.mesh(C))}let H=new Ye;H.position.set(F+.12,me-.38,.3);{let e=new dn(null);e.cyl(.01,.2,4,0,-.1,0,2236962),e.sphere(.09,0,-.27,0,0xf4e04d,1,1.15,1);for(let t=0;t<7;t++)e.box(.025,.2,.025,.03,-.45-t%2*.03,-.12+t*.04,t%3?2989370:0xd62828);H.add(e.mesh(C))}ie.add(V,H);let Ne=null;if(e.acc.includes(`bobble`)){let e=new dn(null);e.cyl(.14,.1,8,0,0,0,3355443),e.sphere(.17,0,.3,0,0xf2c9a0),e.box(.36,.14,.36,0,.5,0,0xe85d04),e.sphere(.03,.14,.32,.07,1118481),e.sphere(.03,.14,.32,-.07,1118481),Ne=D(e.mesh(C)),Ne.position.set(z-.9,he+.02,0),ie.add(Ne)}let Pe=[],Fe=[];for(let e of r.front)for(let t of[r.frontZ,-r.frontZ]){let n=new Ye;n.position.set(e,r.wheelR,t);let i=D(fn([t],a,w,!1,r.wheelR));i.position.z=-t,n.add(i),L.add(n),Fe.push(n),Pe.push(i)}for(let e of r.rear){let t=D(fn(r.rearZ,a,w,!0,r.wheelR));t.position.set(e,r.wheelR,0),L.add(t),Pe.push(t)}let Ie=new Ye;Ie.position.set(m,0,0);let U=new Ye;U.position.set(0,te,0);let Le=new Ye;Le.position.set(0,-1.1,0),U.add(Le),Ie.add(U);let W=new dn(b),Re=8014370,ze=4926482,Be=u/2,Ve=-u/2,He=r.deck,Ue=r.side;W.box(u,.15,f,0,He-.075,0,Re,{face:{py:0x9a6a38}});for(let e of[1,-1]){let t=e>0?{pz:b.r.side}:{nz:b.r.side};W.box(u-.1,Ue,.12,0,He+Ue/2,e*(f/2-.06),Re,{tex:t,face:{py:s,px:ze,nx:ze,[e>0?`nz`:`pz`]:ze}}),W.box(u,.1,.24,0,He+Ue+.03,e*(f/2-.02),s);for(let t of[Be-.12,Ve+.12])W.box(.2,Ue+.15,.12,t,He+Ue/2+.03,e*(f/2+.06),s,{face:{pz:l,nz:l}})}W.box(.12,Ue,f,Ve+.06,He+Ue/2,0,ze),W.box(.14,r.head,f,Be-.15,He+r.head/2,0,o,{tex:{px:b.r.head},face:{py:s}}),W.box(.24,.1,f+.1,Be-.15,He+r.head+.04,0,s);let We=Ve-.03;if(r.small){let e=b.r.rear,t=[e[0]+50,e[1],924,231];W.quad([We,He,-f/2],[We,He,f/2],[We,He+Ue,f/2],[We,He+Ue,-f/2],t)}else W.quad([We,He-.45,-f/2],[We,He-.45,f/2],[We,He+Ue,f/2],[We,He+Ue,-f/2],b.r.rear);if(r.tarp){let e=[],t=[],n=[],r=u/2-.35,i=f/2+.05,a=1.05,o=He+Ue+.05;for(let n=0;n<=48;n++){let s=n/48,c=(s*2-1)*r,l=Math.abs(s*2-1),u=l<.9?1:1-.1*((l-.9)/.1)**2,d=1+.07*Math.sin(c*1.9)+.045*Math.sin(c*4.3+1.3);for(let r=0;r<=24;r++){let l=(r/24*2-1)*(Math.PI/2+.15),f=1+.025*Math.sin(r*1.7+n*.9);e.push(c,o+u*a*d*f*Math.cos(l),u*i*Math.sin(l)),t.push(s,r/24)}}for(let e=0;e<48;e++)for(let t=0;t<24;t++){let r=e*25+t,i=r+1,a=r+25,o=a+1;n.push(r,a,i,i,a,o)}let s=new qe;s.setAttribute(`position`,new ve(e,3)),s.setAttribute(`uv`,new ve(t,2)),s.setIndex(n),s.computeVertexNormals(),W.add(s,0xffffff,void 0,b.r.tarp),s.dispose();for(let e of[1,-1]){let t=[],n=[],s=e*r,c=.9;for(let e=0;e<24;e++){let r=(e/24*2-1)*(Math.PI/2+.15),l=((e+1)/24*2-1)*(Math.PI/2+.15);t.push(s,o,0,s,o+c*a*Math.cos(r),c*i*Math.sin(r),s,o+c*a*Math.cos(l),c*i*Math.sin(l)),n.push(.05,.5,.05,.5,.05,.5)}let l=new qe;l.setAttribute(`position`,new ve(t,3)),l.setAttribute(`uv`,new ve(n,2)),l.computeVertexNormals(),W.add(l,0xffffff,void 0,b.r.tarp),l.dispose()}}if(Le.add(D(W.mesh(S))),!r.tarp){let e=new dn(null),t=[0xd8c79a,0xc9b783,0xe0d2a8],n=0;for(let r=0;r<3;r++)for(let i=0;i<3;i++)for(let a=0;a<2;a++){let o=-u/2+.55+r*.95+(a?.18:0),s=(i-1)*.62;e.box(.86,.36,.52,o,He+.18+a*.37,s,t[n++%3],{rot:[0,((r+i+a)%3-1)*.05,0]})}Le.add(D(e.mesh(C)))}let Ge=new dn(null),Ke=Math.max(3,Math.round(u/1.6));for(let e of[1,-1])for(let t=0;t<Ke;t++)Ge.box(.14,.08,.06,Ve+.5+t*(u-1)/(Ke-1),He+Ue+.04,e*(f/2+.14),0xffb000);Le.add(Ge.mesh(T));let G=Ve-.07,Je=He-.25,Xe=f/2-.15,Ze=r.small?.42:.56,Qe=f/2-.4,$e=P(Le,M,[[.1,.3,.3,G,Je,Xe],[.1,.3,.3,G,Je,-Xe],[.1,.1,.5,G,He+Ue+.12,0]]);P(Le,N,[[.1,.16,.16,G,Je,Ze],[.1,.16,.16,G,Je,-Ze]]),P(Le,k,[[.1,.18,.26,G,Je,-Qe]]),P(Le,j,[[.1,.18,.26,G,Je,Qe]]);let et=ir();h.push(et);let tt=v(new d({map:et,color:0xff3030,transparent:!0,depthWrite:!1,blending:2,side:2})),nt=[];for(let e of[Xe,-Xe]){let t=new pe(new c(1,1),tt);t.rotation.y=-Math.PI/2,t.position.set(G-.1,Je,e),t.visible=!1,Le.add(t),nt.push(t)}let rt=new dn(b);{let t=r.rear[r.rear.length-1]-r.wheelR-.28-m,n=e.acc.includes(`mudflap`)?b.r.flapArt:b.r.flapPlain,i=r.small?.7:.98,a=r.small?.3:.36;for(let e of[f/2-.3,-(f/2-.3)]){rt.quad([t,.1,e-a],[t,.1,e+a],[t,i,e+a],[t,i,e-a],n),rt.quad([t+.02,.1,e+a],[t+.02,.1,e-a],[t+.02,i,e-a],[t+.02,i,e+a],n);for(let n=0;n<4;n++)rt.sphere(.035,t,.1,e-a*.75+n*a*.5,0xdddddd)}}Ie.add(rt.mesh(S));let it={brake:!1,reverse:!1,left:!1,right:!1},at=0,ot=()=>{M.color.setHex(it.brake?0xff3434:7016978),N.color.setHex(it.reverse?0xffffff:0xa8aaa6),k.color.setHex(it.left?0xffc21a:8014341),j.color.setHex(it.right?0xffc21a:8014341),nt[0].visible=nt[1].visible=it.brake};return ot(),{wheelR:r.wheelR,cab:L,trailer:Ie,cabBody:ne,trailerBody:U,frontWheels:Fe,wheels:Pe,bobble:Ne,brake:$e,tassels:Oe,setBrake(e){it.brake=e,ot()},setLights(e){Object.assign(it,e),ot()},spin(e){at+=e/r.wheelR;for(let e of Pe)e.rotation.z=-at},update(e){ot(),ke.forEach((t,n)=>{t.rotation.z=Math.sin(e*2.2+n)*.08,t.rotation.x=Math.cos(e*1.7+n*2)*.05}),V.rotation.z=Math.sin(e*2.6)*.14,V.rotation.x=Math.cos(e*2.1)*.1,H.rotation.z=Math.sin(e*2.9+1)*.14,H.rotation.x=Math.cos(e*2.3+1)*.1},dispose(){for(let e of[L,Ie])e.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose()});g.forEach(e=>e.dispose());for(let e of[L,Ie])e.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])e.dispose()});h.forEach(e=>e.dispose())}}}function Du(e,t=`trala`){if(Lt[t].rigid)return Eu(e,t);let n=Vn.find(t=>t.id===e.paint)??Vn[0],r=e.acc.includes(`chrome`),i=Dn(n.cab),a=Dn(n.trim),o=Dn(n.accent),s=tn.trailerLen,l=tn.trailerWid,u=[],f=[],p=e=>(f.push(e),e),m=Ln(n,r),h=cr(n);u.push(m.tex,h.tex);let g=p(new _({map:m.tex,vertexColors:!0,side:2,alphaTest:.5})),v=p(new _({map:h.tex,vertexColors:!0,side:2,alphaTest:.5})),y=p(new _({vertexColors:!0,side:2})),b=p(new _({vertexColors:!0})),x=p(new d({vertexColors:!0})),S=p(new re({vertexColors:!0,shininess:r?110:30,specular:r?0xffffff:3355443})),C=(e,t=!0)=>(e.castShadow=t,e),w=e=>p(new d({color:e})),T=w(8014341),E=w(8014341),D=w(7016978),O=w(0xa8aaa6),k=(e,t,n)=>{let r=new dn(null);for(let[e,t,i,a,o,s]of n)r.box(e,t,i,a,o,s,0xffffff);let i=new pe(r.geometry(),t);return e.add(i),i},j=new Ye,M=new Ye;M.position.set(3.2,1.2,0);let N=new Ye;N.position.set(-3.2,-1.2,0),M.add(N),j.add(M);let P=1842466,ee=new dn(null);for(let e of[.55,-.55])ee.box(6.1,.22,.14,1.85,.86,e,P);for(let e of[-1,.2,1.4,2.6])ee.box(.14,.14,1.2,e,.88,0,P);ee.box(1,.12,1.4,-.8,1.06,0,2829362),ee.box(.6,.05,.4,-.45,1.13,0,1118484),ee.cyl(.33,1.15,12,1.15,.62,.85,r?0xdfe3e8:0xaab0b8,`x`),ee.box(.06,.7,.06,1.15,.62,1.2,3355443);for(let e of[.5,.88])ee.cyl(.16,.9,10,1,e,-.85,0x9aa0a8,`x`);ee.box(.5,.34,.5,1.95,.6,-.9,2303016),ee.cyl(.085,2.9,10,1.45,2.4,1,0xc8ccd2),ee.cyl(.14,.4,10,1.45,1.1,1,0x9ea3ab),ee.box(.22,.1,.2,1.45,3.88,1,6711922,{rot:[0,0,.5]});for(let e of[.88,-.88])ee.fender(.6,.55,.72,e-.4,e+.4,i),ee.fender(-.6,.55,.72,e-.4,e+.4,i);j.add(C(ee.mesh(y)));let F=new dn(m),I=1.6,te=1.15,L=3.7,ne=3.5,ie=(e,t)=>{let n=new A;e.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t));let r=new mt(n,{depth:2.4,bevelEnabled:!1});r.translate(0,0,-1.2);let a=r.getAttribute(`position`),o=r.getAttribute(`normal`),s=new Float32Array(a.count*2),c=[],l=[],u=t?3:I,d=t?5:3,f=t?L:ne;for(let e=0;e<a.count;e++){let n=a.getX(e),r=a.getY(e),p=a.getZ(e),h=o.getX(e),g=o.getY(e),_=o.getZ(e),v=0,y=0,b,x=i;Math.abs(_)>.9?(b=t?m.r.door:m.r.sleeper,v=(n-u)/(d-u),_<0&&(v=1-v),y=(r-te)/(f-te)):t&&h>.5?(b=m.r.front,v=.5-p/2.4,y=(r-te)/2.5500000000000003):g>.5?x=pn(i,.08):h<-.5&&(x=pn(i,-.06)),s[e*2]=Math.min(1,Math.max(0,v)),s[e*2+1]=Math.min(1,Math.max(0,y)),c.push(b),l.push(x)}r.setAttribute(`uv`,new Me(s,2)),F.add(r,i,void 0,void 0,e=>l[e],e=>c[e]),r.dispose()};ie([[3,te],[5,te],[5,3.48],[4.86,L],[3.1,L],[3,3.6]],!0),ie([[I,te],[3,te],[3,ne],[1.7400000000000002,ne],[I,3.36]],!1),F.box(.46,.07,2.44,5.18,3.5,0,a,{rot:[0,0,-.16]}),F.box(.1,.07,2.4,3.2,3.73,0,a),F.box(.2,.22,2.38,4.98,1,0,1381657);let ae=1.25,oe=3.7,se=4.85,ce=4.72;F.quad([ce,oe,ae],[ce,oe,-1.25],[ce,se,-1.25],[ce,se,ae],m.r.crown),F.quad([4.68,oe,-1.25],[4.68,oe,ae],[4.68,se,ae],[4.68,se,-1.25],m.r.crown);for(let e of[.9,0,-.9])F.box(.06,.3,.06,4.7,3.8,e,2303018);for(let e of[1,-1]){let t=0xe6e9ee;F.box(.035,.035,.34,4.64,2.95,e*1.62,t),F.box(.035,.035,.34,4.64,2.14,e*1.62,t),F.box(.035,.88,.035,4.64,2.55,e*1.79,t);for(let[n,r,i]of[[2.95,.5,.26],[2.16,.28,.2]]){let a=e*1.79;F.box(.02,r-.04,i-.04,4.585,n,a,0xb4ccd8),F.box(.05,.03,i,4.6,n+r/2,a,t),F.box(.05,.03,i,4.6,n-r/2,a,t),F.box(.05,r,.03,4.6,n,a+i/2,t),F.box(.05,r,.03,4.6,n,a-i/2,t)}for(let t=0;t<5;t++)F.box(.03,.32+t%2*.1,.03,4.56,2.62-t%2*.05-.1,e*(1.66+t*.06),723725),F.sphere(.03,4.56,2.43-t%2*.1,e*(1.66+t*.06),723725)}for(let e=0;e<21;e++)F.box(.035,.2,.035,5.4,3.38,-1.15+e*.115,[0xe63946,0xffd23f,3065014,0xffffff][e%4]);for(let e of[1,-1])F.box(.6,.06,.25,4,.95,e*1.25,2763568),F.box(.6,.06,.25,4,.7,e*1.25,2763568);N.add(C(F.mesh(g)));let le=new dn(null);for(let e of[.98,-.98])le.fender(tn.wheelbase,.55,.72,e-.22,e+.22,i);N.add(C(le.mesh(y)));let ue=new dn(null),de=r?0xf6f8fa:0xaeb3bb;ue.box(.26,.3,2.5,5.14,.74,0,de),ue.box(.2,.12,2.5,5.16,.98,0,de),ue.box(.2,.7,.14,5.12,.85,1.2,de),ue.box(.2,.7,.14,5.12,.85,-1.2,de);for(let e of[.78,-.78])ue.cyl(.255,.05,20,5.03,1.78,e,de,`x`);if(ue.box(.07,.07,2.4,5.03,2.46,0,de),ue.box(.07,.07,2.4,5.03,1.2,0,de),r){for(let e of[1,-1])ue.box(2,.07,.04,4,2.5,e*1.22,de),ue.box(.07,2.4,.06,5.03,2.3,e*1.2,de);ue.box(.07,.07,2.5,4.74,4.86,0,de)}N.add(C(ue.mesh(S)));let R=new dn(null);for(let e of[.78,-.78])R.cyl(.22,.06,20,5.05,1.78,e,0xfff3c0,`x`),R.cyl(.1,.07,12,5.07,1.78,e,0xffffff,`x`),R.cyl(.07,.05,10,5.1,1.3,e,0xffe9a0,`x`);for(let e=0;e<9;e++)R.box(.1,.1,.16,4.93,3.6,-1+e*.25,0xffb000);for(let e=0;e<5;e++)R.box(.06,.07,.1,4.76,4.83,-.9+e*.45,0xffb000);for(let e of[1,-1])for(let t=0;t<3;t++)R.sphere(.05,3.2+t*.5,1.2,e*1.21,0xffb000);N.add(R.mesh(x)),k(N,T,[[.1,.22,.3,5.06,1.52,-1.08]]),k(N,E,[[.1,.22,.3,5.06,1.52,1.08]]);let fe=new Ye;fe.position.set(5.4,3.42,0),fe.visible=e.acc.includes(`tassels`);let z=[],me=[0xe63946,0xffd23f,3065014,0xff7f11,8116567,0xffffff];for(let[e,t,n]of[[0,0,.52],[1,-.07,.36]]){let r=new dn(null);for(let i=0;i<25;i++){let a=-1.18+i*.098+(e?.05:0),o=me[(i+e*2)%me.length];r.box(.04,n,.04,t,-n/2,a,o),r.sphere(.07,t,-n,a,o,1,1.3,1),r.sphere(.035,t,-n-.1,a,0xffffff)}let i=new Ye;i.add(C(r.mesh(y))),fe.add(i),z.push(i)}N.add(fe);let he=new Ye;he.position.set(5.26,.92,-.35);{let e=new dn(null);e.cyl(.01,.34,4,0,-.17,0,2236962),e.cyl(.22,.05,20,.02,-.5,0,723770,`x`),e.cyl(.17,.06,20,.04,-.5,0,0xffffff,`x`),e.cyl(.115,.07,18,.06,-.5,0,2784214,`x`),e.cyl(.055,.08,14,.08,-.5,0,328976,`x`),he.add(e.mesh(y))}let ge=new Ye;ge.position.set(5.26,.92,.35);{let e=new dn(null);e.cyl(.01,.2,4,0,-.1,0,2236962),e.sphere(.09,0,-.27,0,0xf4e04d,1,1.15,1);for(let t=0;t<7;t++)e.box(.025,.2,.025,.03,-.45-t%2*.03,-.12+t*.04,t%3?2989370:0xd62828);ge.add(e.mesh(y))}N.add(he,ge);let _e=null;if(e.acc.includes(`bobble`)){let e=new dn(null);e.cyl(.14,.1,8,0,0,0,3355443),e.sphere(.17,0,.3,0,0xf2c9a0),e.box(.36,.14,.36,0,.5,0,0xe85d04),e.sphere(.03,.14,.32,.07,1118481),e.sphere(.03,.14,.32,-.07,1118481),_e=C(e.mesh(y)),_e.position.set(4.3,3.72,0),N.add(_e)}let ye=[],be=[];for(let e of[.98,-.98]){let t=new Ye;t.position.set(tn.wheelbase,pr,e);let n=C(fn([e],r,b,!1));n.position.z=-e,t.add(n),j.add(t),be.push(t),ye.push(n)}for(let e of[.6,-.6]){let t=C(fn([-1.02,-.68,.68,1.02],r,b,!0));t.position.set(e,pr,0),j.add(t),ye.push(t)}let xe=(e,t,n)=>{for(let r of[.95,-.95]){e.quad([t,.1,r-.36],[t,.1,r+.36],[t,.98,r+.36],[t,.98,r-.36],n),e.quad([t+.02,.1,r+.36],[t+.02,.1,r-.36],[t+.02,.98,r-.36],[t+.02,.98,r+.36],n);for(let n=0;n<4;n++)e.sphere(.035,t,.1,r-.27+n*.18,0xdddddd)}},Se=new dn(m);xe(Se,-1.35,e.acc.includes(`mudflap`)?m.r.flapArt:m.r.flapPlain),j.add(Se.mesh(g));let Ce=new Ye,we=new Ye;we.position.set(0,1.1,0);let Te=new Ye;Te.position.set(0,-1.1,0),we.add(Te),Ce.add(we);let Ee=new dn(h),B=8014370,De=4926482,Oe=s/2,ke=-s/2;Ee.box(s,.15,l,0,1.175,0,B,{face:{py:0x9a6a38}});for(let e of[1,-1]){let t=e>0?{pz:h.r.side}:{nz:h.r.side};Ee.box(s-.1,1.3,.12,0,1.9,e*(l/2-.06),B,{tex:t,face:{py:a,px:De,nx:De,[e>0?`nz`:`pz`]:De}}),Ee.box(s,.1,.24,0,2.58,e*(l/2-.02),a);for(let t=0;t<9;t++)(t<3||t>5)&&Ee.box(.2,1.5,.12,-5.4+t*1.35,1.95,e*(l/2+.06),a,{face:{pz:o,nz:o}})}Ee.box(.12,1.3,l,ke+.06,1.9,0,De),Ee.box(.14,2.15,l,Oe-.15,2.325,0,i,{tex:{px:h.r.head},face:{py:a}}),Ee.box(.24,.1,l+.1,Oe-.15,3.42,0,a);let Ae=ke-.03;Ee.quad([Ae,.8,-l/2],[Ae,.8,l/2],[Ae,2.55,l/2],[Ae,2.55,-l/2],h.r.rear);{let e=[],t=[],n=[],r=1.3,i=1.05,a=2.6;for(let n=0;n<=48;n++){let o=n/48,s=(o*2-1)*6,c=Math.abs(o*2-1),l=c<.9?1:1-.1*((c-.9)/.1)**2,u=1+.07*Math.sin(s*1.9)+.045*Math.sin(s*4.3+1.3);for(let c=0;c<=24;c++){let d=(c/24*2-1)*(Math.PI/2+.15),f=1+.025*Math.sin(c*1.7+n*.9);e.push(s,a+l*i*u*f*Math.cos(d),l*r*Math.sin(d)),t.push(o,c/24)}}for(let e=0;e<48;e++)for(let t=0;t<24;t++){let r=e*25+t,i=r+1,a=r+25,o=a+1;n.push(r,a,i,i,a,o)}let o=new qe;o.setAttribute(`position`,new ve(e,3)),o.setAttribute(`uv`,new ve(t,2)),o.setIndex(n),o.computeVertexNormals(),Ee.add(o,0xffffff,void 0,h.r.tarp),o.dispose();for(let e of[1,-1]){let t=[],n=[],o=e*6,s=.9;for(let e=0;e<24;e++){let c=(e/24*2-1)*(Math.PI/2+.15),l=((e+1)/24*2-1)*(Math.PI/2+.15);t.push(o,a,0,o,a+s*i*Math.cos(c),s*r*Math.sin(c),o,a+s*i*Math.cos(l),s*r*Math.sin(l)),n.push(.05,.5,.05,.5,.05,.5)}let c=new qe;c.setAttribute(`position`,new ve(t,3)),c.setAttribute(`uv`,new ve(n,2)),c.computeVertexNormals(),Ee.add(c,0xffffff,void 0,h.r.tarp),c.dispose()}}Te.add(C(Ee.mesh(v)));let je=new dn(null);for(let e of[1,-1])for(let t=0;t<7;t++)je.box(.14,.08,.06,-5.4+t*1.8,2.57,e*(l/2+.14),0xffb000);Te.add(je.mesh(x));let V=ke-.07,H=k(Te,D,[[.1,.3,.3,V,1,1.1],[.1,.3,.3,V,1,-1.1],[.1,.1,.5,V,2.66,0]]);k(Te,O,[[.1,.16,.16,V,1,.56],[.1,.16,.16,V,1,-.56]]),k(Te,T,[[.1,.18,.26,V,1,-.84]]),k(Te,E,[[.1,.18,.26,V,1,.84]]);let Ne=ir();u.push(Ne);let Pe=p(new d({map:Ne,color:0xff3030,transparent:!0,depthWrite:!1,blending:2,side:2})),Fe=[];for(let e of[1.1,-1.1]){let t=new pe(new c(1.1,1.1),Pe);t.rotation.y=-Math.PI/2,t.position.set(V-.1,1,e),t.visible=!1,Te.add(t),Fe.push(t)}let Ie=new dn(null);for(let e of[.55,-.55])Ie.box(s-.4,.2,.14,0,1.01,e,P);for(let e=0;e<8;e++)Ie.box(.14,.12,1.3,-5.2+e*1.5,1.02,0,P);for(let e of[.8,-.8])Ie.box(.2,.9,.2,3.5,.62,e,5593183);Ie.box(.1,.2,2.3,ke+.25,.78,0,0xc9ccd1),Ie.cyl(.25,.1,10,Oe-tn.kingpinFromFront,1,0,7829367);for(let e of[.9,-.9])Ie.fender(-4.8,.55,.72,e-.4,e+.4,a),Ie.fender(-3.5,.55,.72,e-.4,e+.4,a);Ie.cyl(.48,.28,14,.5,.65,0,1579036,`z`),Ie.cyl(.26,.3,10,.5,.65,0,0x9ca1a9,`z`),Ce.add(C(Ie.mesh(y)));for(let e of[-4.8,-3.5]){let t=C(fn([-1.02,-.68,.68,1.02],r,b,!0));t.position.set(e,pr,0),Ce.add(t),ye.push(t)}let U=new dn(h);xe(U,-5.5,e.acc.includes(`mudflap`)?h.r.flapArt:h.r.flapPlain),Ce.add(U.mesh(v));let Le={brake:!1,reverse:!1,left:!1,right:!1},W=0,Re=()=>{D.color.setHex(Le.brake?0xff3434:7016978),O.color.setHex(Le.reverse?0xffffff:0xa8aaa6),T.color.setHex(Le.left?0xffc21a:8014341),E.color.setHex(Le.right?0xffc21a:8014341),Fe[0].visible=Fe[1].visible=Le.brake};return Re(),{wheelR:pr,cab:j,trailer:Ce,cabBody:M,trailerBody:we,frontWheels:be,wheels:ye,bobble:_e,brake:H,tassels:fe,setBrake(e){Le.brake=e,Re()},setLights(e){Object.assign(Le,e),Re()},spin(e){W+=e/pr;for(let e of ye)e.rotation.z=-W},update(e){Re(),z.forEach((t,n)=>{t.rotation.z=Math.sin(e*2.2+n)*.08,t.rotation.x=Math.cos(e*1.7+n*2)*.05}),he.rotation.z=Math.sin(e*2.6)*.14,he.rotation.x=Math.cos(e*2.1)*.1,ge.rotation.z=Math.sin(e*2.9+1)*.14,ge.rotation.x=Math.cos(e*2.3+1)*.1},dispose(){for(let e of[j,Ce])e.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose()});f.forEach(e=>e.dispose());for(let e of[j,Ce])e.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])e.dispose()});u.forEach(e=>e.dispose())}}}var Ou=40,ku=64,Au=`/desi-trucker/assets/models/traffic/`,ju=0xf4f4f0,Mu=[0xb59d68,0xa8905a,0x9c8a62,0xbaa574],Nu=[0xb9b45e,0xa6ad55,0xc0b868],Pu=[3104158,3046735,9080724,0xc7692a,4869973,8003359],Fu=[0xf0e4c4,0xd9c79a,0xe8dcc0,0xc9b88a],Iu=[5981744,7232062,4015696,4864556,5922662],Lu=[ju,ju,0xc62828,3108789,0xf2c230,3055189],Ru=[ju,0xefe6cc,ju,0xd3e0e8,0xe9ecdf],zu=[ju,3108789,3055189,0xc4c8cc,0xf2c230],Bu={hatch:[{body:`hatch`,lo:!0}],sedan:[{body:`sedan-kiri`,lo:!0},{body:`sedan-kiri94`,w:.7}],suv:[{body:`suv`,lo:!0}],pickup:[{body:`pickup`,palette:zu,lo:!0}],van:[{body:`van`,palette:zu,lo:!0}],tempo:[{body:`tempo`,lo:!0},{body:`tanker`}],auto:[{body:`auto`,lo:!0}],tractor:[{body:`tractor`,load:`load-cane`,loadPalette:Nu,lo:!0},{body:`tractor`,load:`load-bales`,loadPalette:Mu,lo:!0},{body:`tractor`,load:`load-bricks`},{body:`tractor`,load:`load-cane`,loadPalette:Nu,w:.6},{body:`tractor`,load:`load-bales`,loadPalette:Mu,w:.6},{body:`tractor`,w:.3}],bus:[{body:`bus-town`,palette:Ru,lo:!0},{body:`bus-town-blue`,palette:Ru}],bike:[{body:`bike`,lo:!0},{body:`bike-pulsar`}],truck:[{body:`truck`,load:`load-tarp`,loadPalette:Pu,palette:Iu,lo:!0},{body:`truck`,load:`load-sack`,loadPalette:Fu,palette:Iu},{body:`truck`,load:`load-tarp`,loadPalette:Pu,palette:Iu,w:.7}],cycle:[{body:`bike`,lo:!0}],mini:[{body:`mini-kei`,load:`load-mini-sack`,loadPalette:Fu,palette:Lu,lo:!0},{body:`mini-kei`,load:`load-mini-bales`,loadPalette:Mu,palette:Lu},{body:`mini-kei`,palette:Lu,w:.5}],hay:[{body:`hay`,load:`load-hay`,loadPalette:Mu,lo:!0}]},Vu=Object.fromEntries(Object.keys(Bu).map(e=>[e,[...new Set(Bu[e].flatMap(e=>e.load?[e.body,e.load]:[e.body]))]])),Hu=new Set([`bus`,`truck`,`auto`,`tractor`,`bike`,`tempo`,`mini`,`hay`]),Uu=new Set([`bike`,`auto`,`cycle`]),Wu=120,Gu=30,Ku=14;function qu(e,t=!1){let n=Bu[e.kind],r=t?n.filter(e=>e.lo):n,i=r.length?r:n,a=0;for(let e of i)a+=e.w??1;let o=kn(e)/100*a;for(let e of i)if(o-=e.w??1,o<0)return e;return i[0]}var Ju=(e,t)=>{let n=t.palette;return n?n[(e.id*5+(e.id>>3))%n.length]:e.color},Yu=(e,t)=>{let n=t.loadPalette;return n?n[(e.id*3+(e.id>>2))%n.length]:0xffffff},Xu=`attribute vec2 aMask; attribute vec3 iTint; attribute vec3 iLa; attribute vec3 iLb; varying vec3 vLampE; varying vec4 vLampC;
`,Zu=`
  vColor.rgb *= mix(vec3(1.0), iTint, aMask.x);
  int lid = int(aMask.y * 8.0 + 0.5);
  float lst = 0.0;
  if (lid == 1) lst = iLa.x; else if (lid == 2) lst = iLa.y; else if (lid == 3) lst = iLa.z;
  else if (lid == 4) lst = iLb.x; else if (lid == 5) lst = iLb.y; else if (lid == 6) lst = iLb.z;
  vLampE = vec3(0.0); vLampC = vec4(0.0);
  if (lid > 0 && lst > 0.5) {
    if (lst < 1.5) { vLampE = vec3(1.0, 0.05, 0.03) * 1.1; vLampC = vec4(1.0, 0.1, 0.06, 0.6); }
    else if (lst < 2.5) { vLampE = vec3(1.0, 0.55, 0.05) * 1.3; vLampC = vec4(1.0, 0.6, 0.08, 0.85); }
    else if (lst > 3.5) { vLampE = vec3(1.0, 0.04, 0.02) * 0.45; vLampC = vec4(0.9, 0.08, 0.05, 0.5); } // running tail lamp: dim red, on at night and in fog
    else { vLampE = vec3(1.0, 0.9, 0.65) * 0.9; vLampC = vec4(1.0, 0.95, 0.8, 0.6); }
  }
`;function Qu(e,t=!1){let n=Array.isArray(e)?e[0]:e,r=t&&!n.map,i=r?new s({vertexColors:!0,roughness:.85,metalness:0,side:n.side}):new _({map:n.map??null,vertexColors:!0,side:n.side});return i.map&&(i.map.colorSpace=w,i.map.anisotropy=4),i.onBeforeCompile=e=>{e.vertexShader=Xu+(r?`varying float vGloss;
`:``)+e.vertexShader.replace(`#include <color_vertex>`,`#include <color_vertex>
`+Zu+(r?`  vGloss = uv.x;
`:``)),r&&(e.fragmentShader=`varying float vGloss;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
  roughnessFactor = mix(0.85, 0.12, clamp(vGloss, 0.0, 1.0)); // [I] paint about 0.27, glass 0.12`)),e.fragmentShader=`varying vec3 vLampE; varying vec4 vLampC;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
  diffuseColor.rgb = mix(diffuseColor.rgb, vLampC.rgb, vLampC.a);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance += vLampE;`)},i.customProgramCacheKey=()=>r?`traffic-gloss`:`traffic`,i.userData.noUpgrade=!0,i}var $u={z:0,pitch:0},ed=class{group=new Ye;low=!1;shadowFor(e,t){if(e.userData.wantCast===void 0){if(e.userData.shadowSet)e.userData.wantCast=e.castShadow;else{e.castShadow=!1;return}}e.castShadow=!!e.userData.wantCast&&t}focus={x:0,y:0};pin={};kinds=new Map;loading=new Map;failed=new Set;seats=new Map;shadows;brake=new Map;seen=new Set;active=new Set;d=new D;m4=new ut;col=new nt;stats={keys:0,calls:0};constructor(){this.shadows=new t(new c(1,1).rotateX(-Math.PI/2),new d({color:0,transparent:!0,opacity:.22,depthWrite:!1}),ku),this.shadows.frustumCulled=!1,this.shadows.count=0,this.group.add(this.shadows)}load(e){let t=this.loading.get(e);return t||(t=this.fetch(e).catch(t=>{this.failed.add(e),console.warn(`traffic model ${e} not available`,t)}),this.loading.set(e,t)),t}idle(){return Promise.all([...this.loading.values()]).then(()=>void 0)}loadAll(){return Promise.all(Object.values(Vu).flat().map(e=>this.load(e)))}has(e){return this.kinds.has(e)}seatWorld(e,t,n=new G){let r=this.pin[e.kind],i=this.seats.get((r===void 0?qu(e,this.low):Bu[e.kind][r]).body)?.[t];return i?n.copy(i).applyAxisAngle(new G(0,1,0),e.th).add(new G(e.x,this.world?jt(this.world,e.x,e.y).z:0,-e.y)):null}async fetch(e){let[{GLTFLoader:n},{MeshoptDecoder:r}]=await Promise.all([En(()=>import(`./GLTFLoader-sfcG_YLl.js`),__vite__mapDeps([0,1,2])),En(()=>import(`./meshopt_decoder.module-DXTYc6wn.js`),[])]),i=new n;i.setMeshoptDecoder(r);let a=await i.loadAsync(`${Au}${e}.glb`),o=new se(new Float32Array(120),3);o.setUsage(v);let s=new se(new Float32Array(120),3);s.setUsage(v);let c=new se(new Float32Array(120),3);c.setUsage(v);let l=[];a.scene.updateMatrixWorld(!0);let u={};a.scene.traverse(n=>{if(n.name.startsWith(`seat_`)){u[n.name.slice(5)]=n.getWorldPosition(new G);return}let r=n;if(!r.isMesh)return;let i=r.geometry.clone(),d=i.getAttribute(`uv1`);if(!d){console.warn(`traffic model ${e}: no TEXCOORD_1 mask`);return}i.setAttribute(`aMask`,d),i.deleteAttribute(`uv1`),i.setAttribute(`iTint`,o),i.setAttribute(`iLa`,s),i.setAttribute(`iLb`,c);let f=new t(i,Qu(r.material,!this.low&&!!a.scene.userData.gloss),Ou);f.frustumCulled=!1,f.count=0,f.visible=!1,this.group.add(f),l.push(f)}),Object.keys(u).length&&this.seats.set(e,u),this.kinds.set(e,{meshes:l,tint:o,la:s,lb:c,n:0,near:!1})}resolve(e){let t=this.low?Ku:Gu,n=this.pin[e.kind],r=n===void 0?qu(e,this.low):Bu[e.kind][n],i=Bu[e.kind][0];if(!(e=>{for(let n of e.load?[e.body,e.load]:[e.body]){if(this.failed.has(n))return!1;if(!this.kinds.has(n))return this.load(n),!1;if(!this.active.has(n)&&this.active.size>=t)return!1}return!0})(r)){if(r=i,!this.kinds.has(i.body)||i.load&&!this.kinds.has(i.load))return this.load(i.body),i.load&&this.load(i.load),null;if(this.failed.has(i.body))return null}let a=this.kinds.get(r.body),o=r.load?this.kinds.get(r.load)??null:null;return a.n>=Ou||o&&o.n>=Ou?null:(this.active.add(r.body),r.load&&this.active.add(r.load),{look:r,body:a,load:o})}world=null;update(e,t,n,r=0){for(let e of this.kinds.values())e.n=0,e.near=!1;this.active.clear();let i=0,a=this.d;a.rotation.order=`YXZ`,this.seen.clear();let o=Math.floor(n*3.2)%2==0;for(let s of e){if(i>=ku)break;let e=this.resolve(s);if(!e)continue;let{look:c,body:l,load:u}=e;this.seen.add(s.id);let d=this.brake.get(s.id)??0;d=s.acc<-.8||s.v<1.5&&s.spin<=0?.35:Math.max(0,d-t),this.brake.set(s.id,d);let f=Math.sin(n*1.7+s.id*1.3),p=Uu.has(s.kind),m=Math.min(1,s.v/5),h=p?f*.12*m:0,g=s.spin>0,_=g?Math.abs(Math.sin(s.spin*5))*1.2:0,v=g?Math.sin(s.spin*4)*.3:s.kind===`bike`||s.kind===`cycle`?f*.1*m:0,y=this.world?.structures?jt(this.world,s.x,s.y,s.th):$u;a.position.set(s.x,y.z+_,-(s.y+h*s.dir)),a.rotation.set(v,s.th+(p?Math.cos(n*1.7+s.id*1.3)*.03*m:0),y.pitch);let b=s.len<5.2&&s.kind!==`cycle`&&s.kind!==`bike`?.975+kn({id:s.id+31})/100*.05:1;a.scale.set(b,b,b),a.updateMatrix();let x=l.n++;Math.hypot(s.x-this.focus.x,s.y-this.focus.y)<Wu&&(l.near=!0,u&&(u.near=!0));for(let e of l.meshes)e.setMatrixAt(x,a.matrix);this.col.setHex(Ju(s,c)),l.tint.setXYZ(x,this.col.r,this.col.g,this.col.b);let S=s.sig!==0&&o,C=d>0,w=r>.5?4:0,T=s.sig===-1?S?2:w:C?1:w,E=s.sig===1?S?2:w:C?1:w,D=s.honk>0&&Math.floor(n*8)%2==0,O=Hu.has(s.kind)||D||r>.5?3:0;if(l.la.setXYZ(x,T,E,O),l.lb.setXYZ(x,O,s.sig===-1&&S?2:0,s.sig===1&&S?2:0),u){let e=u.n++,t=kn({id:s.id+7})/100,n=kn({id:s.id+19})/100;this.m4.copy(a.matrix).scale(new G(1,.88+t*.22,.95+n*.08));for(let t of u.meshes)t.setMatrixAt(e,this.m4);this.col.setHex(Yu(s,c)),u.tint.setXYZ(e,this.col.r,this.col.g,this.col.b),u.la.setXYZ(e,0,0,0),u.lb.setXYZ(e,0,0,0)}a.position.set(s.x,y.z+.07,-s.y),a.rotation.set(0,s.th,y.pitch),a.scale.set(s.len+.2,1,s.wid+.3),a.updateMatrix(),this.shadows.setMatrixAt(i++,a.matrix)}a.scale.set(1,1,1);for(let e of this.brake.keys())this.seen.has(e)||this.brake.delete(e);let s=0;for(let e of this.kinds.values()){for(let t of e.meshes)t.count=e.n,t.visible=e.n>0,t.instanceMatrix.needsUpdate=!0,e.n>0&&s++,this.shadowFor(t,e.near);e.tint.needsUpdate=!0,e.la.needsUpdate=!0,e.lb.needsUpdate=!0}this.stats.keys=this.active.size,this.stats.calls=s+ +(i>0),this.shadows.count=i,this.shadows.visible=i>0,this.shadows.instanceMatrix.needsUpdate=!0}},td={tractor:[{x:1.75,y:1.05,z:0,pose:`drive`,h:1.7,p:1}],auto:[{x:.3,y:.42,z:0,pose:`drive`,h:1.6,p:1},{x:-.42,y:.5,z:.2,pose:`sit`,h:1.62,p:.45}],bike:[{x:-.62,y:.62,z:0,pose:`sit`,h:1.6,p:.4}]},nd=[0xb98660,0xa97c56,9725506,0xc29470,9067837,0xb07a52],rd=[0xf2efe6,9418710,0xd9b36a,0xb5655a,8032166,5208666,0xcfc3a0,4149103],id=[0xf0ede4,0xcfd3d6,9146260,2764864],ad=[1916794,1710618,0xf2efe6,0xe9892a,8004658],od=(e,t)=>{let n=(Math.imul(e+1,0x9e3779b1)^Math.imul(t+7,0x85ebca6b))>>>0;return n=Math.imul(n^n>>>15,739982445)>>>0,((n^n>>>12)>>>0)/4294967296},sd=(e,t)=>e[Math.min(e.length-1,Math.floor(t*e.length))];function cd(e,t,n){for(let r of t){let t=td[r.kind];if(!t||r.spin>0)continue;let i=Math.cos(r.th),a=Math.sin(r.th),o=n?.structures?jt(n,r.x,r.y).z:0;t.forEach((t,n)=>{if(od(r.id,31+n)>=t.p)return;let s=sd([`casual`,`hoodie`,`casual`,`hoodie`],od(r.id,11+n)),c={top:sd(rd,od(r.id,13+n)),bot:sd(id,od(r.id,17+n)),skin:sd(nd,od(r.id,19+n)),hat:sd(ad,od(r.id,23+n)),hair:1380622},l=t.x*i+t.z*a,u=-t.x*a+t.z*i;e.addDynamic({model:s,look:c,hat:od(r.id,29+n)<.7?`pagg`:void 0,x:r.x+l,y:r.y-u,yaw:r.th+Math.PI/2,pose:t.pose,h:t.h,lift:t.y+o,phase:od(r.id,3+n)})})}}var ld={kisan:{x:.36,y:.88,z:0,h:1.4,model:`casual`,look:{top:0xcfc3a0,bot:0xf0ede4,skin:0xa97c56,hat:1916794,hair:1380622}},sardar:{x:.41,y:.9,z:0,h:1.35,model:`hoodie`,look:{top:9418710,bot:0xcfd3d6,skin:9725506,hat:0xf2efe6,hair:1380622}},shera:{x:.7,y:.93,z:0,h:1.33,model:`casual`,look:{top:0xb5655a,bot:2764864,skin:0xb98660,hat:8004658,hair:1380622}}};function ud(e,t,n=0){let r=ld[t.cls];if(!r)return;let i=Math.cos(t.th),a=Math.sin(t.th),o=r.x*i+r.z*a,s=-r.x*a+r.z*i;e.addDynamic({model:r.model,look:r.look,hat:`pagg`,x:t.x+o,y:t.y-s,yaw:t.th+Math.PI/2,pose:`drive`,h:r.h,lift:r.y+n,always:!0})}var dd=class{spec;group=new Ye;slots=[];template=null;clips=[];_count=0;visible=!0;instanceMatrix={needsUpdate:!1};instanceColor=null;pending=[];last=-1;constructor(e){this.spec=e,this.group.name=`animals`}loading=null;loaded(){return this.loading??Promise.resolve()}load(){return this.loading??=this.fetch().catch(e=>console.warn(`animal model ${this.spec.url} not available`,e)),this.loading}async fetch(){let[{GLTFLoader:e},{MeshoptDecoder:t}]=await Promise.all([En(()=>import(`./GLTFLoader-sfcG_YLl.js`),__vite__mapDeps([0,1,2])),En(()=>import(`./meshopt_decoder.module-DXTYc6wn.js`),[])]),n=new e;n.setMeshoptDecoder(t);let r=await n.loadAsync(`/desi-trucker/${this.spec.url}`);this.template=this.normalise(r.scene),this.clips=r.animations,this.template.userData.ready=!0;for(let e of this.pending)this.setMatrixAt(e.i,e.m,e.walking);this.pending.length=0,this.applyCount()}normalise(e){this.spec.yaw&&(e.rotation.y=pt.degToRad(this.spec.yaw)),e.updateMatrixWorld(!0);let t=new et,n=new G;e.traverse(e=>{let r=e;if(!r.isSkinnedMesh)return;r.skeleton.update();let i=r.geometry.getAttribute(`position`);for(let e=0;e<i.count;e++)r.getVertexPosition(e,n),n.applyMatrix4(r.matrixWorld),t.expandByPoint(n)});let r=t.getSize(new G),i=t.getCenter(new G),a=this.spec.height?this.spec.height/r.y:this.spec.length/r.z,o=new Ye;e.position.set(-i.x,-t.min.y,-i.z),o.add(e),o.scale.setScalar(a),e.traverse(e=>{e.frustumCulled=!1});let s=new Ye;return s.rotation.y=Math.PI/2,s.add(o),s}ensure(e){if(!this.template||e>=this.spec.max)return null;for(;this.slots.length<=e;){let e=new Ye;e.matrixAutoUpdate=!1,e.visible=!1;let t=br(this.template);e.add(t);let n=new Ze(t),r=this.spec.idle<0,i=r?n.clipAction(this.clips[this.spec.walk]).play():n.clipAction(this.clips[this.spec.idle]).play(),a=r?n.clipAction(this.clips[this.spec.walk].clone()).play():n.clipAction(this.clips[this.spec.walk]).play();a.timeScale=this.spec.walkRate,r&&(i.time=this.spec.idleAt??0,i.paused=!0),i.setEffectiveWeight(1),a.setEffectiveWeight(0);let o=this.slots.length*.37;n.update(r?0:o),this.group.add(e),this.slots.push({root:e,mixer:n,idle:i,walk:a,w:0,walking:!1,seed:o})}return this.slots[e]}setMatrixAt(e,t,n=!1){this.load();let r=this.ensure(e);r?(r.root.matrix.copy(t),r.root.matrixWorldNeedsUpdate=!0,r.walking=n):!this.template&&this.pending.length<this.spec.max&&this.pending.push({i:e,m:t.clone(),walking:n})}setColorAt(){}get count(){return this._count}set count(e){this._count=e,this.applyCount()}applyCount(){this.slots.forEach((e,t)=>{e.root.visible=this.visible&&t<this._count}),this.group.visible=this.visible}tick(e){let t=this.last<0?0:Math.min(.1,Math.max(0,e-this.last));this.last=e,this.applyCount();for(let e=0;e<this._count;e++){let n=this.slots[e];n&&(n.w+=(+!!n.walking-n.w)*Math.min(1,t*6),n.walk.setEffectiveWeight(n.w),n.idle.setEffectiveWeight(1-n.w),n.mixer.update(t),this.spec.idle<0&&(n.idle.time=this.spec.idleAt??0))}}},fd={url:`assets/models/fauna/cow.glb`,idle:0,walk:1,length:2.2,walkRate:1,max:8},pd={url:`assets/models/fauna/buffalo.glb`,idle:0,walk:1,length:1.95,walkRate:1,max:8},md={url:`assets/models/fauna/cow-white.glb`,idle:-1,walk:0,idleAt:1.35,length:2,walkRate:.6,max:8},hd={url:`assets/models/fauna/cow-pied.glb`,idle:-1,walk:0,idleAt:1.35,length:2,walkRate:.6,max:8},gd=12,_d=-Math.PI/2,vd=class{group=new Ye;zebu=new dd(fd);white=new dd(md);pied=new dd(hd);buffalo=new dd(pd);d=new D;constructor(){this.group.add(this.zebu.group,this.white.group,this.pied.group,this.buffalo.group)}get ready(){return Promise.all([this.zebu,this.white,this.pied,this.buffalo].map(e=>e.loaded())).then(()=>void 0)}update(e,t){let n=this.d,r=0,i=0,a=0,o=0,s=0;for(let t of e){if(!t.active)continue;let e=t.state===1||t.state===3;if(bn(t)){for(let r=-1;r<=1&&!(o>=gd);r++)n.position.set(t.x+(r===0?.25:-.1*r),0,-(t.y+r*1.85)),n.rotation.set(0,_d,0),n.scale.setScalar(r===0?.96:.88),n.updateMatrix(),this.buffalo.setMatrixAt(o++,n.matrix,e);s<4&&(s++,sr.current?.addDynamic({model:`hoodie`,look:{top:0xe8e0c8,bot:0xe6e1d2,skin:9067837,hat:0xf2efe6,hair:0xb8b2a6},x:t.x-.9,y:t.y+4.3,yaw:0,pose:e?`walk`:`idle`,h:1.66,phase:s*.37%1}))}else n.position.set(t.x,0,-t.y),n.rotation.set(0,_d,0),n.scale.setScalar(t.bump>0?1.06:1),n.updateMatrix(),jn(t)===1?a<gd&&this.pied.setMatrixAt(a++,n.matrix,e):or(t.x+17)<40?r<gd&&this.zebu.setMatrixAt(r++,n.matrix,e):i<gd&&this.white.setMatrixAt(i++,n.matrix,e)}let c=[[this.zebu,r],[this.white,i],[this.pied,a],[this.buffalo,o]];for(let[e,n]of c)e.count=n,e.tick(t)}},yd=class{group=new Ye;fleet=new ed;cars;last=0;constructor(e){this.group.add(this.fleet.group),this.cars=e.map((e,t)=>({id:9e3+t,kind:`suv`,dir:-1,lane:2,x:e.x,y:e.y,v:0,th:Math.PI+(e.h??0),len:4.4,wid:1.8,color:0xf2f2ee,spin:0,acc:0,sig:0,honk:1})),this.fleet.pin={suv:0},this.fleet.load(`suv`)}update(e){let t=Math.min(.1,Math.max(0,e-this.last));this.last=e,this.fleet.update(this.cars,t,e)}},bd=2,xd=4,Sd=200,Cd=45,wd=110,Td=.46,Ed=.8,Dd=1,Od=class{scene;lights=[];boost=1;tmp=new G;on=!1;constructor(e,t){if(this.scene=e,!t)for(let t=0;t<6;t++){let n=new ce(0xfff0d0,0,wd,Td,Ed,Dd);n.castShadow=!1,n.visible=!1,n.name=t<bd?`head-player`:`head-traffic`,e.add(n,n.target),this.lights.push(n)}}get count(){return this.lights.length}get lit(){return this.lights.filter(e=>e.visible&&e.intensity>.01).length}update(e,t,n){if(!this.lights.length)return;let r=e.lamps>.001||e.sun.elevation<10;if(r!==this.on){this.on=r;for(let e of this.lights)e.visible=r}if(!r)return;let i=e.lamps,a=t.truck,o=Lt[a.cls],s=Math.cos(a.th),c=Math.sin(a.th),l=o.cabCenter+o.cabLen/2-.2,u=Math.min(.75,o.cabWid*.3);for(let e=0;e<bd;e++){let n=this.lights[e],r=e===0?-1:1,o=jt(t.world,a.x,a.y,a.th);n.position.set(a.x+s*l+c*r*u,o.z+1,-a.y-c*l+s*r*u),n.target.position.set(n.position.x+s*40,o.z+40*Math.tan(o.pitch),n.position.z-c*40),n.intensity=Sd*i*this.boost}let d=t.cars.filter(e=>!e.dead).map(e=>({q:e,d:Math.hypot(e.x-a.x,e.y-a.y)})).filter(e=>e.d<120).sort((e,t)=>e.d-t.d).slice(0,xd);for(let e=0;e<xd;e++){let n=this.lights[bd+e],r=d[e];if(!r){n.intensity=0;continue}let a=r.q,o=Math.cos(a.th),s=Math.sin(a.th),c=jt(t.world,a.x,a.y,a.th);n.position.set(a.x+o*(a.len/2-.2),c.z+(a.kind===`bike`?.8:.9),-(a.y+s*(a.len/2-.2))),n.target.position.set(n.position.x+o*30,c.z+30*Math.tan(c.pitch),n.position.z-s*30),n.intensity=Cd*i*(a.kind===`bike`?.5:1)}this.tmp}dispose(){for(let e of this.lights)this.scene.remove(e,e.target),e.dispose();this.lights.length=0}},kd=`assets/models/`,Ad={atta:{url:kd+`cargo/sack-cc0.glb`,len:.8},basmati:{url:kd+`cargo/sack-cc0.glb`,len:.8,tint:0xfff3dc},aloo:{url:kd+`cargo/sack-cc0.glb`,len:.8,tint:0xd2a577},cement:{url:kd+`cargo/cement-bag.glb`,len:.7,rot:[0,0,90]},utensils:{url:kd+`cargo/carton-box.glb`,len:.6},pulp:{url:kd+`cargo/oil-tin.glb`,len:.45},eggs:{url:kd+`cargo/egg-carton.glb`,len:.5},lassi:{url:kd+`fx/crate.glb`,len:.65},glass:{url:kd+`cargo/bottle-box.glb`,len:.6},cotton:{url:kd+`cargo/hay-bale.glb`,len:1.2,tint:0xf3f0e8},bricks:{url:kd+`props/bricks.glb`,len:.5},patthe:{url:kd+`cargo/hay-bale.glb`,len:.95,tint:6986298},ganna:{url:kd+`traffic/load-cane.glb`,len:2.1,tint:0xb6b45a},toori:{url:kd+`cargo/hay-bale.glb`,len:1,tint:0xb59d68},sand:{url:kd+`props/sandheap.glb`,len:.7,tint:0xcdb88a},manure:{url:kd+`props/sandheap.glb`,len:.7,tint:5521455}},jd=kd+`cargo/forklift.glb`,Md=new Map;async function Nd(e,t,n){let r=e+t+(n??``),i=Md.get(r);if(i)return i;let a=(async()=>{try{let[{GLTFLoader:r},{MeshoptDecoder:i}]=await Promise.all([En(()=>import(`./GLTFLoader-sfcG_YLl.js`),__vite__mapDeps([0,1,2])),En(()=>import(`./meshopt_decoder.module-DXTYc6wn.js`),[])]),a=new r;a.setMeshoptDecoder(i);let o=await a.loadAsync(`/desi-trucker/${e}`);n&&o.scene.rotation.set(pt.degToRad(n[0]),pt.degToRad(n[1]),pt.degToRad(n[2])),o.scene.updateMatrixWorld(!0);let s=[],c=new et;o.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=lr(t.geometry);n.applyMatrix4(t.matrixWorld),n.getAttribute(`normal`)||n.computeVertexNormals(),n.computeBoundingBox(),c.union(n.boundingBox);let r=(Array.isArray(t.material)?t.material[0]:t.material).clone();r.metalness=0,r.roughness<.6&&(r.roughness=.8),s.push({geo:n,mat:r})});let l=c.getSize(new G),u=c.getCenter(new G),d=t/Math.max(l.x,l.y,l.z),f=new ut().makeScale(d,d,d).multiply(new ut().makeTranslation(-u.x,-c.min.y,-u.z));for(let e of s)e.geo.applyMatrix4(f);return{parts:s,h:l.y*d,w:l.x*d,d:l.z*d}}catch(t){return console.warn(`cargo-yard: model failed`,e,t),null}})();return Md.set(r,a),a}var Pd=class{tpl;max;group=new Ye;meshes=[];constructor(e,n,r){this.tpl=e,this.max=n;for(let i of e.parts){let e=i.mat.clone();r!==void 0&&e.color?.multiply(new nt(r));let a=new t(i.geo,e,n);a.count=0,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!0,this.meshes.push(a),this.group.add(a)}}set(e,t){for(let n of this.meshes)n.setMatrixAt(e,t)}commit(e){for(let t of this.meshes)t.count=e,t.instanceMatrix.needsUpdate=!0}get h(){return this.tpl.h}get w(){return this.tpl.w}get d(){return this.tpl.d}dispose(){for(let e of this.meshes)e.material instanceof it&&e.material.dispose()}},Fd=1.9,Id=[{model:`hoodie`,h:1.72,look:{top:0xb5655a,bot:0xe6e1d2,skin:0xa97c56,hat:1916794,hair:1380622}},{model:`worker`,h:1.66,look:{top:9418710,bot:9146260,skin:9725506,hat:0xf2efe6,hair:1774608}},{model:`casual`,h:1.78,look:{top:0xcfc3a0,bot:0xcfd3d6,skin:0xb98660,hat:0,hair:2365972}},{model:`worker`,h:1.74,look:{top:5208666,bot:0xf0ede4,skin:9067837,hat:0xe9892a,hair:1380622}},{model:`hoodie`,h:1.62,look:{top:0xd9b36a,bot:2764864,skin:0xc29470,hat:8004658,hair:1774608}},{model:`hoodie`,h:1.7,look:{top:8032166,bot:0xe6e1d2,skin:0xb07a52,hat:0,hair:0xb8b2a6}}],Ld=class{group=new Ye;active=!1;pile=null;carry=null;cargo=``;loadingKey=``;fork=null;forkItems=null;slots=[];frame={pile:new H,door:new H,edge:new H,yaw:0};m4=new ut;q=new S;v=new G;one=new G(1,1,1);eul=new T;cam={pos:new G,look:new G};constructor(){this.group.name=`cargo-yard`,this.group.visible=!1}clearCargo(){this.pile&&(this.group.remove(this.pile.group),this.pile.dispose()),this.carry&&(this.group.remove(this.carry.group),this.carry.dispose()),this.forkItems&&(this.group.remove(this.forkItems.group),this.forkItems.dispose()),this.pile=this.carry=this.forkItems=null}place(e){let t=e.truck,n=this.frame,r=In(t),i=(t.hitched||t.cls,t.phi),a=Math.cos(i),o=Math.sin(i);if(e.phase===`unload`&&e.load){let t=e.world.places.get(e.load.dest).dock,{u:i}=t;n.pile.set(t.bx+i.y*11.5-i.x*5.5,t.by-i.x*11.5-i.y*5.5),n.yaw=Math.atan2(-i.x,i.y),n.door.set(r.x+i.y*3.4-i.x*.6,r.y-i.x*3.4-i.y*.6),n.edge.set(n.pile.x-i.y*1.9,n.pile.y+i.x*1.9)}else n.pile.set(r.x-a*8.5-o*4,r.y-o*8.5+a*4),n.yaw=i,n.door.set(r.x-a*.5-o*1.6,r.y-o*.5+a*1.6),n.edge.set(n.pile.x+a*2+o*.2,n.pile.y+o*2-a*.2)}buildSlots(e,t){let n=t.d>t.w?t.d*1.04:t.w*1.04,r=Math.max(t.w,t.d)*.78;this.slots=[];for(let i=0;this.slots.length<e;i++)for(let a=0;a<4&&this.slots.length<e;a++)for(let o=0;o<5&&this.slots.length<e;o++){let e=i%2?.5:0;this.slots.push({x:(o-2+e*.5)*n,y:(a-1.5)*r,z:i*t.h*.92,yaw:((o*7+a*3+i)%5-2)*.08})}}update(e,t,n){let r=!!e.load&&(e.phase===`load`||e.phase===`unload`);if(this.active=r,this.group.visible=r,!r){this.fork&&(this.fork.visible=!1);return}let i=e.load,a=Ad[i.cargo]??Ad.atta;if(this.cargo!==i.cargo){this.cargo=i.cargo,this.clearCargo();let t=i.cargo;this.loadingKey=t,Nd(a.url,a.len,a.rot).then(n=>{n&&this.loadingKey===t&&(this.pile=new Pd(n,64,a.tint),this.carry=new Pd(n,8,a.tint),this.forkItems=new Pd(n,8,a.tint),this.group.add(this.pile.group,this.carry.group,this.forkItems.group),this.buildSlots(Math.max(20,Math.round(20+44*Math.min(1,e.m.payloadKg/3e4))),this.pile))})}this.place(e);let o=this.frame,s=e.m,c=1-s.cargoFrac;if(this.pile&&this.slots.length){let e=Math.ceil(this.slots.length*c-1e-6),t=Math.cos(o.yaw),n=Math.sin(o.yaw);for(let r=0;r<e;r++){let e=this.slots[r];this.v.set(o.pile.x+e.x*t-e.y*n,e.z,-(o.pile.y+e.x*n+e.y*t)),this.q.setFromEuler(this.eul.set(0,o.yaw+e.yaw,0)),this.m4.compose(this.v,this.q,this.one),this.pile.set(r,this.m4)}this.pile.commit(e)}let l=i.dest===`coop`,u=l?2:Math.min(6,2+Math.ceil(s.payloadKg/8e3)),d=e.phase===`load`,f=o.edge.x,p=o.edge.y,m=o.door.x,h=o.door.y,g=Math.hypot(m-f,h-p)||1,_=(m-f)/g,v=(h-p)/g,y=3+g/1.35*2,b=0;for(let e=0;e<u;e++){let t=(n+e*y/u)%y/y,r=g/1.35/y,i,a=!0,o=!0;t<r?i=t/r:t<.5?(i=1,o=!1):t<.5+r?(i=1-(t-.5)/r,a=!1):(i=0,o=!1,a=!1);let s=(e-(u-1)/2)*.75,c=f+_*g*i-v*s,l=p+v*g*i+_*s,m=Math.atan2(a?v:-v,a?_:-_);this.v.set(c,0,-l),this.q.setFromEuler(this.eul.set(0,m,0)),this.m4.compose(this.v,this.q,this.one);let h=sr.current,x=Id[e%Id.length];h?.addDynamic({model:x.model,look:x.look,x:c,y:l,yaw:rr(a?_:-_,a?v:-v),pose:o?`walk`:`talk`,h:x.h,phase:e*.37,always:!0}),(d?a&&o:!a&&o)&&this.carry&&b<8&&(this.v.set(c,1.72,-l),this.q.setFromEuler(this.eul.set(0,m+Math.PI/2,0)),this.m4.compose(this.v,this.q,this.one),this.carry.set(b++,this.m4))}this.carry?.commit(b),this.updateForklift(l,d,o,n);let x=(o.pile.x+o.door.x)/2,S=(o.pile.y+o.door.y)/2,C=qn(e.truck),w=Math.atan2(S-C.y,x-C.x);e.phase===`unload`?this.cam.pos.set(x+7,5.2,-(S-11)):this.cam.pos.set(x+Math.cos(w+.55)*15,6.4,-(S+Math.sin(w+.55)*15)),this.cam.look.set(e.phase===`unload`?x-2.5:x,1.1,-S)}async ensureFork(){if(this.fork)return;this.fork=new Ye,this.fork.visible=!1,this.group.add(this.fork);let e=await Nd(jd,3.1);if(e)for(let t of e.parts){let e=new pe(t.geo,t.mat);e.castShadow=!1,this.fork.add(e)}}updateForklift(e,t,n,r){if(!e){this.fork&&(this.fork.visible=!1);return}if(this.ensureFork(),!this.fork)return;this.fork.visible=this.fork.children.length>0;let i=n.edge.x-(n.door.y-n.edge.y)*0+0,a=Math.hypot(n.door.x-i,n.door.y-n.edge.y)||1,o=a/Fd*2+3,s=r%o/o,c=a/Fd/o,l,u=!0;s<c?l=s/c:s<.5?l=1:s<.5+c?(l=1-(s-.5)/c,u=!1):l=0;let d=(n.door.x-n.edge.x)/a,f=(n.door.y-n.edge.y)/a,p=1.8,m=n.edge.x+d*a*l-f*p,h=n.edge.y+f*a*l+d*p,g=Math.atan2(u?f:-f,u?d:-d);this.fork.position.set(m,0,-h),this.fork.rotation.y=g+this.forkYaw;let _=t?u&&l>0&&l<1:!u&&l>0&&l<1;if(this.forkItems){let e=0;if(_)for(let t=0;t<4;t++)this.v.set(m+Math.cos(g)*1.9,.5+Math.floor(t/2)*this.forkItems.h*.95,-(h+Math.sin(g)*1.9)+(t%2?.28:-.28)),this.q.setFromEuler(this.eul.set(0,g,0)),this.m4.compose(this.v,this.q,this.one),this.forkItems.set(e++,this.m4);this.forkItems.commit(e)}}forkYaw=0},Rd=`assets/models/cab/nazar.glb`,zd={trala:{url:`assets/models/cab/cab-das.glb`,lat:.6,mirrorScale:1.25,mirrorIn:.12,mirrorInL:1.05,paint:0xdcdcd6,dress:[{url:Rd,at:[.05,-.07,-.85],size:.07,rotX:-1.05}]},das:{url:`assets/models/cab/cab-das.glb`,lat:.62,mirrorScale:1.25,mirrorIn:.12,mirrorInL:1.05,paint:2772876,dress:[{url:Rd,at:[.05,-.07,-.85],size:.07,rotX:-1.05}]},baara:{url:`assets/models/cab/cab-das.glb`,lat:.64,mirrorScale:1.25,mirrorIn:.12,mirrorInL:1.05,paint:0xb5471e,dress:[{url:Rd,at:[.05,-.07,-.85],size:.07,rotX:-1.05}]},tempo:{url:`assets/models/cab/cab-tempo.glb`,lat:.43,mirrorScale:1.4,mirrorIn:0,mirrorInL:.55,paint:2062968,dress:[{url:Rd,at:[.12,-.14,-.95],size:.07,rotX:-1.05}]}},Bd=120,Vd=4e3,Hd=270*Math.PI/180,Ud=1.3;function Wd(){let e=new Ye;e.name=`cabInterior`,e.visible=!1;let t=new Map,n=new Map,r=new Map,i=null,a=null,o=new S,s=new G(0,0,1),c=0,l=(e,t,n)=>{o.setFromAxisAngle(s,n),t?e.quaternion.copy(t).multiply(o):e.quaternion.copy(o)},u=null,d=async e=>{if(!u){let[{GLTFLoader:e},{MeshoptDecoder:t}]=await Promise.all([En(()=>import(`./GLTFLoader-sfcG_YLl.js`),__vite__mapDeps([0,1,2])),En(()=>import(`./meshopt_decoder.module-DXTYc6wn.js`),[])]);u=new e,u.setMeshoptDecoder(t)}let n=t.get(e);return n||(n=u.loadAsync(`/desi-trucker/${e}`),t.set(e,n)),n},f=e=>{e.traverse(e=>{e.frustumCulled=!1;let t=e;if(!t.isMesh)return;t.castShadow=t.receiveShadow=!1,t.material=t.material.clone();let n=t.material;n.fog=!1,n.userData.noUpgrade=!0})},p=new et,m=new G,h=new G,g=t=>{let i=n.get(t);if(i)return i;let a=zd[t];if(!a)return Promise.resolve(null);let o=(async()=>{let[n,...i]=await Promise.all([d(a.url),...a.dress.map(e=>d(e.url))]),o=n.scene.clone(!0);f(o);let s={root:o,wheel:null,wheelBase:new S,nSpeed:null,nRpm:null,lampL:null,lampR:null,lampBeam:null,lit:[]};o.traverse(e=>{let t=e;if(!t.isMesh)return;let n=t.material;t.name===`lampL`||t.name===`lampR`?(n.emissive.setRGB(.25,1,.4),n.emissiveMap=n.map,n.emissiveIntensity=0,n.needsUpdate=!0,t.name===`lampL`?s.lampL=n:s.lampR=n):n.map&&!s.lit.includes(n)&&s.lit.push(n),a.paint!==void 0&&/^cab_VarBody/.test(t.name)&&n.color.set(a.paint)});let c=[];o.traverse(e=>{let t=e;t.isMesh&&t.material.name===`Panel_blinn8`&&c.push(t)});for(let e of c){let t=Sn(e,o,(e,t)=>t.x>.325&&t.x<.43&&t.y>.03&&t.y<.18&&e.x>-.21&&e.x<-.155);if(!t)continue;let n=t.material;n.emissive.setRGB(.3,.55,1),n.emissiveMap=n.map,n.emissiveIntensity=0,n.needsUpdate=!0,s.lampBeam=n}s.wheel=o.getObjectByName(`wheelPivot`)??null,s.wheel&&s.wheelBase.copy(s.wheel.quaternion),s.nSpeed=o.getObjectByName(`needleSpeedPivot`)??null,s.nRpm=o.getObjectByName(`needleRpmPivot`)??null;for(let e of[`L`,`R`]){let t=o.getObjectByName(`mirror${e}Pivot`);t&&(t.userData.anchor=t.position.clone(),t.scale.setScalar(a.mirrorScale),t.position.x+=e===`R`?-a.mirrorIn:a.mirrorInL)}return a.dress.forEach((e,t)=>{let n=i[t].scene.clone(!0);f(n),p.setFromObject(n),p.getSize(m),p.getCenter(h);let r=e.size/Math.max(m.x,m.y,m.z,1e-6),a=new Ye;n.scale.setScalar(r),n.position.set(-h.x*r,(e.hang?-p.max.y:-p.min.y)*r,-h.z*r),a.add(n),a.position.set(...e.at),a.rotation.set(e.rotX??0,e.rotY??0,0),o.add(a)}),o.visible=!1,e.add(o),r.set(t,s),_(s),s})().catch(e=>(console.warn(`cab interior failed to load`,e),null));return n.set(t,o),o},_=e=>{for(let t of e.lit)t.emissiveMap||(t.emissiveMap=t.map,t.needsUpdate=!0),t.emissive.setRGB(1,.8,.5),t.emissiveIntensity=.7*c},v=e=>{for(let[t,n]of r)n.root.visible=t===e;i=r.get(e)??null};return{group:e,ensure:async e=>{a=e,await g(e),a===e&&v(e)},active:()=>i?.root??null,setNight(e){c=e;for(let e of r.values())_(e)},update(e,t,n,r,a){let o=i;o&&(o.wheel&&l(o.wheel,o.wheelBase,n*Ud),o.nSpeed&&l(o.nSpeed,null,-(Math.min(Bd,Math.abs(e))/Bd)*Hd),o.nRpm&&l(o.nRpm,null,-(Math.min(Vd,t)/Vd)*Hd),o.lampL&&(o.lampL.emissiveIntensity=r?.left?3:0),o.lampR&&(o.lampR.emissiveIntensity=r?.right?3:0),o.lampBeam&&(o.lampBeam.emissiveIntensity=a?3:0))}}}var Gd=256,Kd=160,qd=.16,Jd=2,Yd=class{cam=new de(46,.67,.3,Kd);sides=[];frame=0;v=new G;d=new G;r=new G;bind(e){if(this.release(),e)for(let[t,n]of[[`mirrorL`,-1],[`mirrorR`,1]]){let r=e.getObjectByName(t);r?.isMesh&&this.sides.push({mesh:r,rt:null,mat:null,out:n})}}release(){for(let e of this.sides)e.rt?.dispose(),e.mat?.dispose();this.sides=[]}render(e,t,n,r,i,a=[]){if(!this.sides.length||(this.frame++,this.frame%Jd))return;let o=this.sides[this.frame/Jd%this.sides.length];if(!o)return;if(!o.rt){o.mesh.geometry.computeBoundingBox();let e=o.mesh.geometry.boundingBox.getSize(this.v),t=Math.max(.4,Math.min(1.6,e.x/Math.max(.01,e.y))),n=Math.max(64,Math.round(Gd*t/2)*2);o.rt=new we(n,Gd,{type:O,depthBuffer:!0,samples:0}),o.mat=new d({map:o.rt.texture,color:0xf2f2f2,fog:!1,side:2}),o.mat.userData.noUpgrade=!0,o.mesh.material=o.mat}n.updateMatrixWorld(!0);let s=o.mesh.parent?.userData.anchor;s?r.localToWorld(this.v.copy(s)):o.mesh.getWorldPosition(this.v),this.d.set(-Math.cos(i),0,Math.sin(i)),this.r.set(Math.sin(i),0,Math.cos(i)),this.d.addScaledVector(this.r,o.out*qd).normalize(),this.cam.aspect=o.rt.width/o.rt.height,this.cam.fov=pt.radToDeg(2*Math.atan(Math.tan(pt.degToRad(15))/this.cam.aspect)),this.cam.updateProjectionMatrix(),this.cam.position.copy(this.v),this.cam.lookAt(this.v.x+this.d.x,this.v.y+this.d.y,this.v.z+this.d.z),this.cam.updateMatrixWorld(!0);let c=a.map(e=>e.visible);for(let e of a)e.visible=!1;let l=r.visible;r.visible=!1;let u=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1;let f=e.getRenderTarget(),p=e.info.autoReset;e.info.autoReset=!1,e.setRenderTarget(o.rt),e.clear(),e.render(t,this.cam),e.setRenderTarget(f),e.info.autoReset=p,e.shadowMap.autoUpdate=u,r.visible=l,a.forEach((e,t)=>{e.visible=c[t]})}dispose(){this.release()}},Xd=(e,t,n)=>({x:e,y:t,z:n}),Zd={tv:`Trackside TV`,wheel:`Wheel level`,orbit:`Orbit`,drone:`Drone`,hero:`Hero`,mirror:`Mirror`,tele:`Telephoto`,dock:`Bay view`,yard:`Yard view`},Qd=()=>({statics:[],trees:[],zones:[],solids:[]}),$d={building:10,trailer:4.2,fence:2.4,rail:1,cruiser:2.3,prop:3,median:1.3},ef={z0:5.2,z1:7.4,hy:18,hx:2.2};function tf(e,t,n,r){let i=e-n.x,a=t-n.y,o=Math.cos(n.h),s=Math.sin(n.h);return Math.abs(i*o+a*s)<n.hl+r&&Math.abs(-i*s+a*o)<n.hw+r}function nf(e,t,n,r){let i=r?.9:.15;if(n.z<.3)return r;for(let t of e.statics)if(n.z<$d[t.kind]+(r?.5:0)&&tf(n.x,n.y,t,i))return!0;let a=vr(t.world,n.x,n.y);for(let t of e.trees){let e=a.x-t.x;if(e>5||e<-5)continue;let r=a.y-t.y,o=e*e+r*r,s=.6*t.sc+i,c=2.6*t.sc+i;if(o<s*s&&n.z<11*t.sc||o<c*c&&n.z>2.6&&n.z<11*t.sc)return!0}for(let t of e.solids)if(Math.abs(a.x-t.x)<t.hl+i&&Math.abs(a.y-t.y)<t.hw+i&&n.z<t.ht)return!0;for(let t of e.fobs??xt){let e=Math.abs(a.x-t),r=Math.abs(a.y);if(e<ef.hx+i&&r<ef.hy&&n.z>ef.z0-i&&n.z<ef.z1+i||e<11.4+i&&r>15.2-i&&r<19.5&&n.z<7.5||e<1.2+i&&r<.9+i&&n.z<6.4)return!0}for(let e of t.cars){if(e.dead)continue;let t=e.len>7?3.9:e.kind===`bike`?1.5:1.8;if(n.z<t+(r?.4:0)&&tf(n.x,n.y,{x:e.x,y:e.y,h:e.th,hl:e.len/2,hw:e.wid/2},i))return!0}for(let e of t.cones){let t=n.x-e.x,r=n.y-e.y;if(n.z<.85&&t*t+r*r<(.45+i)*(.45+i))return!0}if(r){for(let t of e.zones)if(a.x>t[0]-i&&a.x<t[2]+i&&a.y>t[1]-i&&a.y<t[3]+i&&n.z<9)return!0}return!1}function rf(e,t,n,r){if(nf(e,t,n,!0))return!0;let i=Math.hypot(n.x-r.x,n.y-r.y,n.z-r.z),a=Math.min(120,Math.ceil(i/1.5));for(let i=1;i<a;i++){let o=i/a;if(nf(e,t,{x:r.x+(n.x-r.x)*o,y:r.y+(n.y-r.y)*o,z:r.z+(n.z-r.z)*o},!1))return!0}return!1}var af=[[1,0],[.8,.6],[.62,1.4],[.46,2.4],[.3,5],[.2,16]];function of(e,t,n,r,i){for(let a of af){let o=Xd(r.x+(n.x-r.x)*a[0],r.y+(n.y-r.y)*a[0],n.z+a[1]);if(!rf(e,t,o,r)&&!(i&&i(o,r)))return a}return af[af.length-1]}function sf(e){let t=e.truck,n=Lt[t.cls],r=ur(t),i=Math.cos(t.th),a=Math.sin(t.th),o=t.hitched?In(t):{x:r.x-i*n.cabLen/2,y:r.y-a*n.cabLen/2},s={x:r.x+i*n.cabLen/2,y:r.y+a*n.cabLen/2};return{cx:(s.x+o.x)/2,cy:(s.y+o.y)/2,cabX:r.x,cabY:r.y,rx:o.x,ry:o.y,fx:i,fy:a,lx:-a,ly:i,halfLen:Math.hypot(s.x-o.x,s.y-o.y)/2,halfWid:Math.max(n.cabWid,n.trailerWid)/2,cabLen:n.cabLen,cabWid:n.cabWid,speed:Math.abs(t.v)}}function cf(e,t){let n=e.truck,r=e.route?.path;if(!r||r.length<2)return{x:n.x+Math.cos(n.th)*t,y:n.y+Math.sin(n.th)*t,tx:Math.cos(n.th),ty:Math.sin(n.th)};let i=1/0,a=0,o=0;for(let e=0;e<r.length-1;e++){let t=r[e],s=r[e+1],c=s.x-t.x,l=s.y-t.y,u=c*c+l*l||1,d=Math.max(0,Math.min(1,((n.x-t.x)*c+(n.y-t.y)*l)/u)),f=Math.hypot(t.x+c*d-n.x,t.y+l*d-n.y);Math.cos(Math.atan2(l,c)-n.th)<0&&(f+=60),f<i&&(i=f,a=e,o=d)}let s=t,c={x:r[a].x+(r[a+1].x-r[a].x)*o,y:r[a].y+(r[a+1].y-r[a].y)*o};for(let e=a;e<r.length-1;e++){let t=r[e+1],n=Math.hypot(t.x-c.x,t.y-c.y)||1e-6;if(s<=n){let e=s/n;return{x:c.x+(t.x-c.x)*e,y:c.y+(t.y-c.y)*e,tx:(t.x-c.x)/n,ty:(t.y-c.y)/n}}s-=n,c=t}let l=r[r.length-1],u=r[r.length-2],d=Math.hypot(l.x-u.x,l.y-u.y)||1;return{x:l.x,y:l.y,tx:(l.x-u.x)/d,ty:(l.y-u.y)/d}}var lf=(e,t,n)=>t>=Yt.start+30&&t<=zn(e).end-30&&Math.abs(n)<=Yt.shoulderEdge+.3;function uf(e,t,n){if(lf(e,t,n))return!0;let r=(e,r)=>{for(let i=0;i+1<e.length;i++)if(Rt(t,n,e[i].x,e[i].y,e[i+1].x,e[i+1].y)<r)return!0;return!1};return zn(e).links.some((e,t)=>r(e,t?5:5.5))}function df(e,t,n){if(e.phase===`dock`||e.phase===`docked`)return`dock`;if(!e.truck.hitched||e.phase===`hitch`)return`yard`;let r=vr(e.world,e.truck.x,e.truck.y),i=zn(e.world);if(!lf(e.world,r.x,r.y))return`wide`;let a=e.load&&i.exits.get(e.load.dest)||1e9;if(r.x>a-140)return`wide`;for(let e of[...i.tolls,...i.dhabas,...i.fuels])if(r.x>e-120&&r.x<e+30)return`wide`;for(let e of n??xt)if(Math.abs(r.x-e)<40)return`wide`;return`highway`}var ff={yard:[`yard`,`drone`,`orbit`],dock:[`dock`],wide:[`tele`,`drone`,`orbit`,`tv`,`hero`],highway:[`tv`,`wheel`,`orbit`,`drone`,`hero`,`mirror`,`tele`]},pf=(e,t,n)=>e+(t-e)*n,mf=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),hf=class{obs;seed;rng;sh=null;bags={};last=null;lastT=-1;seen={};force=null;constructor(e=Qd(),t=49582){this.obs=e,this.seed=t,this.rng=Mn(t)}reset(){this.rng=Mn(this.seed),this.sh=null,this.bags={},this.last=null,this.lastT=-1}get shot(){return this.sh?.kind??null}update(e,t,n){let r=sf(e),i=df(e,r,this.obs.fobs),a=this.lastT<0?0:Math.max(0,Math.min(.5,e.t-this.lastT));this.lastT=e.t;let o=!1,s=!!this.sh&&i!==this.sh.ctx&&(i===`dock`||i===`yard`||this.sh.ctx===`dock`||this.sh.ctx===`yard`),c=!this.sh||this.sh.dead||s;(c||e.t>=this.sh.retryAt&&this.ended(this.sh,e,r))&&(o=this.cutTo(e,r,i,n,c));let l=this.sh,u=this.pose(l,e,r);if(!o&&this.ahead(l,e,r,l.kind===`tv`||l.kind===`tele`?l.anchor:l.pos)&&(this.cutTo(e,r,i,n,!0),o=!0,l=this.sh,u=this.pose(l,e,r)),!o&&e.t-l.lastCheck>=.1){l.lastCheck=e.t;let t=this.blocked(l,e,r);t?t===1&&l.nudge<3?(l.nudge++,l.clear=0):(this.cutTo(e,r,i,n,!0),o=!0,l=this.sh,u=this.pose(l,e,r)):++l.clear>=6&&l.nudge>0&&(l.nudge--,l.clear=0)}if(l.nudgeS=mf(l.nudgeS,l.nudge,2.5,a),l.nudgeS>.01&&l.kind!==`tv`&&l.kind!==`tele`&&l.kind!==`mirror`){let e=1-.2*l.nudgeS;u.pos=Xd(u.look.x+(u.pos.x-u.look.x)*e,u.look.y+(u.pos.y-u.look.y)*e,u.pos.z+2.2*l.nudgeS)}l.kind!==`tv`&&l.kind!==`tele`&&l.kind!==`mirror`&&(u.pos=this.steerClear(u.pos));let d=this.rate(l.kind);return o?(l.pos={...u.pos},l.look={...u.look}):(l.pos=Xd(mf(l.pos.x,u.pos.x,d.pos,a),mf(l.pos.y,u.pos.y,d.pos,a),mf(l.pos.z,u.pos.z,d.pos,a)),l.look=Xd(mf(l.look.x,u.look.x,d.look,a),mf(l.look.y,u.look.y,d.look,a),mf(l.look.z,u.look.z,d.look,a))),{pos:{...l.pos},look:{...l.look},fov:u.fov,shot:l.kind,cut:o}}rate(e){switch(e){case`tv`:return{pos:1e3,look:9};case`tele`:return{pos:1e3,look:8};case`wheel`:return{pos:14,look:14};case`orbit`:return{pos:10,look:8};case`drone`:return{pos:2.4,look:4};case`hero`:return{pos:10,look:12};case`mirror`:return{pos:40,look:10};case`dock`:return{pos:1.6,look:2.4};case`yard`:return{pos:2,look:3}}}ended(e,t,n){let r=t.t-e.t0;return e.kind===`dock`?!1:r>=e.dur?!0:e.kind===`tv`?(n.cx-e.anchor.x)*e.tan.x+(n.cy-e.anchor.y)*e.tan.y>14:e.kind===`tele`&&Math.hypot(n.cx-e.anchor.x,n.cy-e.anchor.y)<36&&r>2}sweepOk(e,t,n,r){if(e.kind!==`wheel`&&e.kind!==`hero`&&e.kind!==`drone`&&e.kind!==`orbit`||n.speed<1)return!0;let i=Math.min(e.dur,7);for(let a=.5;a<=i;a+=.5){let i=Math.min(150,n.speed*a),o=n.fx*i,s=n.fy*i,c=Xd(r.x+o,r.y+s,r.z);if(e.kind===`orbit`){let t=e.ang0+e.spin*.2*a;c=Xd(n.cx+o+Math.cos(t)*e.R,n.cy+s+Math.sin(t)*e.R,pf(4.2,6.6,a/e.dur))}if(nf(this.obs,t,c,!0)||rf(this.obs,t,c,Xd(n.cx+o,n.cy+s,1.8)))return!1}return!0}steerClear(e){let t=e.x,n=e.y;for(let r of this.obs.solids){if(e.z>=r.ht+.5)continue;let i=t-r.x,a=n-r.y,o=r.hl+1.6,s=r.hw+1.6;Math.abs(i)>=o||Math.abs(a)>=s||((s-Math.abs(a))/s<(o-Math.abs(i))/o?n=r.y+Math.sign(a||(r.y>0?-1:1))*s:t=r.x+Math.sign(i||1)*o)}return Xd(t,n,e.z)}ahead(e,t,n,r){if(e.kind===`mirror`||e.kind===`tv`||e.kind===`tele`)return!1;for(let e of[0,.3,.6,1])if(nf(this.obs,t,Xd(r.x+n.fx*n.speed*e,r.y+n.fy*n.speed*e,r.z),!0))return!0;return!1}blocked(e,t,n){if(e.kind===`mirror`)return 0;let r=e.kind===`tv`||e.kind===`tele`?e.anchor:e.pos;if(this.ahead(e,t,n,r))return 2;let i=Xd(n.cabX,n.cabY,2),a=Xd(n.cx,n.cy,1.8);return rf(this.obs,t,r,a)||rf(this.obs,t,r,i)?1:0}refill(e){let t=ff[e].slice();for(let e=t.length-1;e>0;e--){let n=Math.floor(Pn(this.rng)*(e+1)),r=t[e];t[e]=t[n],t[n]=r}return t}nextKind(e){if(this.force&&(e===`highway`||e===`wide`))return this.force;let t=this.bags[e];t&&t.length!==0||(t=this.bags[e]=this.refill(e));let n=t.pop();if(n===this.last&&ff[e].length>1){t.length===0&&t.push(...this.refill(e).filter(e=>e!==n));let r=t.pop();t.unshift(n),n=r}return n}cutTo(e,t,n,r,i){let a=[],o=null;for(let i=0;i<ff[n].length&&!o;i++){let i=this.nextKind(n);if(!a.includes(i)){a.push(i);for(let a=0;a<3&&!o;a++){let a=this.make(i,n,e,t);if(!a)break;let s=this.pose(a,e,t);a.pos=s.pos,a.look=s.look;let c=i===`tv`||i===`tele`?a.anchor:s.pos;if(!this.sweepOk(a,e,t,c))break;if(i===`mirror`||!(this.ahead(a,e,t,c)||rf(this.obs,e,c,Xd(t.cx,t.cy,1.8))||r&&r(c,Xd(t.cx,t.cy,1.8))))o=a;else if(i!==`tv`&&i!==`tele`)break}}}if(!o){let r=this.sh;if(!i&&r&&e.t-r.t0<8.5)return r.retryAt=e.t+.5,r.dur=Math.max(r.dur,e.t-r.t0+1),!1;let a=n===`dock`?`dock`:n===`yard`&&this.last!==`yard`?`yard`:this.last===`drone`?`orbit`:`drone`;o=this.make(a,n,e,t),o.nudge=3,o.nudgeS=3}return this.sh=o,this.last=o.kind,this.seen[o.kind]=(this.seen[o.kind]??0)+1,!0}make(e,t,n,r){let i=this.rng,a=t===`wide`,o=e===`dock`?1e9:cn(i,6,10),s={kind:e,t0:n.t,dur:o,ctx:t,fov:55,wide:a,ang0:0,spin:Pn(i)<.5?-1:1,R:0,anchor:Xd(0,0,0),tan:{x:1,y:0},pos:Xd(0,0,0),look:Xd(0,0,0),nudge:0,nudgeS:0,clear:0,dead:!1,lastCheck:n.t,retryAt:0};if(e===`tv`||e===`tele`){if(r.speed<7)return null;let t=r.speed,c=cf(n,e===`tv`?Math.max(26,Math.min(110,t*o*.5-6))*(a?1.15:1):cn(i,105,150)),l={x:-c.ty,y:c.tx},u,d,f=vr(n.world,c.x,c.y),p=lf(n.world,f.x,f.y);if(p){let e=l.y*Math.cos(f.h)-l.x*Math.sin(f.h),t=fr(n.world,f.x,Math.sign(e||1)*(13.1+Pn(i)*1.3));u=t.x,d=t.y}else{let e=(a?10:8.5)+Pn(i)*2;u=c.x+l.x*e,d=c.y+l.y*e}let m=vr(n.world,u,d);if(uf(n.world,m.x,m.y))return null;s.anchor=Xd(u,d,p?e===`tv`?cn(i,1.3,2.4):cn(i,1.8,3):cn(i,3.4,4.6)),s.tan={x:c.tx,y:c.ty},s.fov=e===`tele`?cn(i,11,15):a?52:cn(i,40,48);for(let[e,t]of[[0,0],[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]])if(nf(this.obs,n,Xd(u+e,d+t,s.anchor.z),!0))return null}else if(e===`orbit`)s.R=Math.max(13,r.halfLen+8)*(a?1.45:1),s.ang0=Math.atan2(r.fy,r.fx)+s.spin*cn(i,.5,1.1),s.fov=a?46:50;else if(e===`hero`){if(r.speed<1.5)return null;let e=vr(n.world,r.cx,r.cy).y;if(e>0&&e<14&&e+5.2>12.4)return null;s.fov=50}else if(e===`mirror`)s.fov=66;else if(e===`wheel`){let e=vr(n.world,r.cx,r.cy).y;if(e>0&&e<14&&e+r.halfWid+1.9>12.4)return null;s.fov=60}else e===`drone`?s.fov=55:e===`dock`?s.fov=58:e===`yard`&&(s.fov=55);return s}pose(e,t,n){let r=t.t-e.t0,i=Math.max(0,Math.min(1,r/(e.dur>1e6?10:e.dur))),a=Xd(n.cx,n.cy,1.8),o=(e,t,r,i=n)=>Xd(i.cx+i.fx*e+i.lx*t,i.cy+i.fy*e+i.ly*t,r);switch(e.kind){case`tv`:case`tele`:return{pos:e.anchor,look:a,fov:e.fov};case`wheel`:{let t=pf(n.halfLen*.5,-n.halfLen*.45,i);return{pos:o(t,n.halfWid+1.9,pf(.55,1,i)),look:o(t-2.5,1.2,.9),fov:e.fov}}case`orbit`:{let t=e.ang0+e.spin*.2*r;return{pos:Xd(n.cx+Math.cos(t)*e.R,n.cy+Math.sin(t)*e.R,pf(4.2,6.6,i)),look:a,fov:e.fov}}case`drone`:return{pos:o(-17,1.5,21),look:o(5,0,1),fov:e.fov};case`hero`:return{pos:Xd(n.cabX+n.fx*(n.cabLen/2+9.5)+n.lx*pf(3.2,5,i),n.cabY+n.fy*(n.cabLen/2+9.5)+n.ly*pf(3.2,5,i),pf(1.4,2.2,i)),look:Xd(n.cabX,n.cabY,2.1),fov:e.fov};case`mirror`:{let t=-n.lx,r=-n.ly;return{pos:Xd(n.cabX+n.fx*(n.cabLen/2-1.1)+t*(n.cabWid/2+.55),n.cabY+n.fy*(n.cabLen/2-1.1)+r*(n.cabWid/2+.55),2.7),look:Xd(n.cabX-n.fx*24+t*3.5,n.cabY-n.fy*24+r*3.5,1.6),fov:e.fov}}case`dock`:{let r=t.world.places.get(t.load?.dest??`warehouse`).dock,{u:i}=r,a={x:pf(n.cx,r.mouth.x+i.x*4,.4),y:pf(n.cy,r.mouth.y+i.y*4,.4)};return{pos:Xd(a.x+i.y*8-i.x*20,a.y-i.x*8-i.y*20,33),look:Xd(a.x+i.x,a.y+i.y,0),fov:e.fov}}case`yard`:{let r=t.truck,i={x:(n.cabX+r.kx)/2,y:(n.cabY+r.ky)/2};return{pos:Xd(i.x-11,i.y-13,15),look:Xd(i.x,i.y,.8),fov:e.fov}}}}},gf=.15,_f=120,vf=class e{canvas;map;make;renderer;scene=new be;camera=new de(62,1,1.2,Jn(!1));look={paint:`pindan`,acc:[],horn:`air`};truck;truckCls=null;ind={left:!1,right:!1};lookBack=!1;backBlend=0;world;cones;conesReady=!1;cargo=new Ld;fleet=new ed;fauna=new vd;patrol;arrow;slot;chev;blob;blob2;fx;lamps;shake=0;camPos=new G;camInit=!1;camLook=new G;camSpeed=0;camModes=5;static CINE=4;cine=new hf;cineOk=!1;cineWorld=null;ray=new ee;cineMs=0;shotName=``;motion=new Al;camFov=Kt.fov;cabDash;dash;mirrors=new Yd;mirrorRoot=null;inCabNow=!1;thNow=0;drag={on:!1,yaw:0,pitch:0,idle:9,x:0,y:0,id:-1};camMode=0;revBlend=0;garage=!1;orbit=0;garageZoom=1;titleSide=!1;slide=0;spin=0;workCam=!1;bayMats=[];low;atmos;contextLost=!1;onContext=null;ready=!1;worldSeq=0;async worldReady(){for(;;){let e=this.world;for(await(e.userData.ready??Promise.resolve()),await this.fleet.idle();this.modelPending;)await new Promise(e=>setTimeout(e,50));if(await new Promise(e=>setTimeout(e,0)),e===this.world)return}}coreIn=!1;worldRev=0;watchWorld(){let e=this.world.userData.rev??0;e!==this.worldRev&&(this.worldRev=e,this.collectBay(),this.mirrorSkipFor=null,this.cineWorld=null)}get driveReady(){return this.coreIn&&!this.modelPending&&(this.world.userData.here?.()??!0)}trackReady(){let e=++this.worldSeq;this.ready=!1,this.coreIn=!1,this.worldRev=0,this.world.userData.onStretch=e=>{this.real.active&&this.real.sweep(e)};let t=()=>{e===this.worldSeq&&(this.coreIn=!0)};(this.world.userData.core??Promise.resolve()).then(t,t),this.worldReady().then(()=>{e===this.worldSeq&&(this.ready=!0)})}wt=510;todMode=`clock`;hourOverride=null;tod=Lc(510);real;post;dummy=new D;lookCache=``;cls=`trala`;modelPending=!1;modelSeq=0;rigidCargo;trolleyCargo=new ou;bayLines=[];bayGlows=[];collectBay(){this.bayMats=[],this.bayLines=[],this.bayGlows=[],this.world.traverse(e=>{e.name.startsWith(`bay-`)?(this.bayMats.push(e.material),this.bayGlows.push(e)):e.name.startsWith(`baylines-`)&&this.bayLines.push(e)}),this.applyBayClass()}applyBayClass(){for(let e of this.bayLines)e.visible=e.name.endsWith(`-`+this.cls);for(let e of this.bayGlows)e.scale.x=Ht(this.cls)-.3}constructor(e,n=!1,r=St(),i=nr){this.canvas=e,this.map=r,this.make=i,this.low=n,this.rigidCargo=new nu(n),this.renderer=new Mo({canvas:e,antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1});let a=this.renderer.getContext(),o=a.getExtension(`WEBGL_debug_renderer_info`);o&&/swiftshader|llvmpipe|software/i.test(String(a.getParameter(o.UNMASKED_RENDERER_WEBGL)))&&(n=!0,this.low=!0),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,n?1:1.5)),this.atmos=new el(this.renderer,this.scene,n),this.world=this.make(n,this.map.plan),this.scene.add(this.world),this.collectBay(),this.real=new rl(this.renderer,this.scene,this.atmos),this.post=new El(this.renderer,this.scene,this.camera),this.post.setLow(n),e.addEventListener(`pointerdown`,e=>{this.drag.on||(this.drag={...this.drag,on:!0,x:e.clientX,y:e.clientY,id:e.pointerId})}),window.addEventListener(`pointermove`,e=>{let t=this.drag;if(!t.on||e.pointerId!==t.id)return;let n=this.canvas.clientWidth||1,r=Ns(e.clientX-t.x,e.clientY-t.y);t.yaw=Gt(t.yaw-r.x/n*4.5,-Math.PI,Math.PI),t.pitch=Gt(t.pitch+r.y/n*2.5,-.5,.9),t.x=e.clientX,t.y=e.clientY,t.idle=0});let s=e=>{e.pointerId===this.drag.id&&(this.drag.on=!1,this.drag.idle=0)};window.addEventListener(`pointerup`,s),window.addEventListener(`pointercancel`,s),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.contextLost=!0,this.onContext?.(!0)}),e.addEventListener(`webglcontextrestored`,()=>{this.real.restoreGpu(),this.contextLost=!1,this.onContext?.(!1)}),!n&&!new URLSearchParams(location.search).has(`flat`)&&this.real.load().then(()=>this.real.setActive(!this.low));let l=an(this.map);this.patrol=new yd(l.cruisers.map(e=>{let t=en(l,e.x,e.y);return{x:t.x,y:t.y,h:t.hdg}})),this.fleet.low=this.low,this.scene.add(this.cargo.group,this.fleet.group,this.fauna.group,this.patrol.group),this.cones=new t(new qe,new d,_f),this.cones.frustumCulled=!1,this.cones.count=0,er(`cone`,n).then(e=>{e&&(this.cones.geometry=e.geometry,this.cones.material=e.material,this.conesReady=!0)}),this.scene.add(this.cones);let u=new Zs;u.box(2.4,.3,.7,-1.2,0,0,0xffd23f).box(.01,.3,.01,0,0,0,0xffd23f);let f=new Te(1.1,1.8,3);f.rotateZ(-Math.PI/2),f.rotateX(0),this.arrow=new pe(u.geometry(),Qs(0xffd23f,{fog:!1}));let p=new pe(f,Qs(0xffd23f,{fog:!1}));p.position.x=.9,p.scale.set(1,.25,1.3),this.arrow.add(p),this.arrow.renderOrder=5,this.arrow.visible=!1,this.scene.add(this.arrow);let m=new d({color:0xffe14a,transparent:!0,opacity:.55,depthWrite:!1,blending:2,fog:!1});this.slot=new pe(new c(3.6,2.6).rotateX(-Math.PI/2),m);let h=new pe(new M(.9,1.15,28).rotateX(-Math.PI/2),new d({color:0xffffff,transparent:!0,opacity:.9,depthWrite:!1,fog:!1}));h.position.y=.02,this.slot.add(h),this.slot.renderOrder=4,this.slot.visible=!1,this.scene.add(this.slot),this.chev=new pe(new Te(1.1,1.8,4).rotateX(Math.PI),Qs(0xffd23f,{fog:!1})),this.chev.renderOrder=5,this.chev.visible=!1,this.scene.add(this.chev),this.blob=new pe(new c(1,1).rotateX(-Math.PI/2),new d({color:0,transparent:!0,opacity:.3,depthWrite:!1})),this.blob2=this.blob.clone(),this.scene.add(this.blob,this.blob2),this.buildDash(),this.scene.add(this.camera),this.fx=new Xn(this.scene,n),this.lamps=new Od(this.scene,n),this.setLook(this.look,!0),this.camera.far=Jn(this.low),this.camera.updateProjectionMatrix(),this.trackReady(),this.resize()}setLook(e,t=!1){let n=e.paint+`|`+e.acc.slice().sort().join(`,`);!t&&n===this.lookCache?this.look=e:(this.lookCache=n,this.look=e,this.truck&&ln(this.cls)||(this.truck&&(this.rigidCargo.detach(),this.trolleyCargo.detach(),this.scene.remove(this.truck.cab,this.truck.trailer),this.truck.dispose()),this.truck=Du(e,this.cls),this.truckCls=this.cls,this.scene.add(this.truck.cab,this.truck.trailer),this.atmos.castFrom([this.truck.cab,this.truck.trailer]),this.modelPending=!!ln(this.cls)),this.upgradeModel())}async upgradeModel(){let e=++this.modelSeq,t=this.cls,n=null,r=this.trailerKey;try{n=t===`trala`?await bu(this.look,this.cargoNow,this.renderer):await Rn(t,this.look,this.renderer)}catch(e){console.warn(`truck model failed to load, keeping the placeholder`,e)}n?e!==this.modelSeq||t!==this.cls?n.dispose():(this.rigidCargo.detach(),this.trolleyCargo.detach(),this.scene.remove(this.truck.cab,this.truck.trailer),this.truck.dispose(),this.truck=n,this.truckCls=t,this.modelPending=!1,this.builtKey=r,this.scene.add(n.cab,n.trailer),this.real.active&&this.real.sweep(n.cab),this.atmos.castFrom([n.cab,n.trailer])):e===this.modelSeq&&(this.modelPending=!1,ln(t)&&this.truckCls!==t&&(this.scene.remove(this.truck.cab,this.truck.trailer),this.truck.dispose(),this.truck=Du(this.look,t),this.truckCls=t,this.scene.add(this.truck.cab,this.truck.trailer),this.atmos.castFrom([this.truck.cab,this.truck.trailer])))}trailerKey=Yl(null);builtKey=``;cargoNow=null;syncTrailer(e){e.load&&(this.cargoNow=e.load.cargo,this.trailerKey=Yl(e.load.cargo)),this.cls===`trala`&&!this.modelPending&&this.builtKey!==this.trailerKey&&(this.builtKey=this.trailerKey,this.upgradeModel())}prefetchCargo(e){for(let t of e)yu(t,this.renderer)}resize(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),this.post?.setSize(e,t,this.renderer.getPixelRatio()),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}burst(e,t,n){this.fx.burst(e,t,n)}update(e,t,n){let r=e.truck,i=Lt[r.cls];r.cls!==this.cls&&(this.cls=r.cls,this.applyBayClass(),this.setLook(this.look,!0)),this.syncTrailer(e),this.cls===`trala`&&!this.modelPending&&Su(this.truck,e.load?e.m.cargoFrac:0);let a=this.truck.cab,o=this.truck.trailer,s=jt(this.map,r.x,r.y,r.th);a.position.set(r.x,s.z,-r.y),a.rotation.y=r.th,a.rotation.z=s.pitch;let c=qn(r),l=jt(this.map,c.x,c.y,r.phi);o.position.set(c.x,l.z,-c.y),o.rotation.y=r.phi,o.rotation.z=l.pitch,this.truck.frontWheels.forEach(e=>{e.rotation.y=r.steer}),this.spin+=r.v*t/this.truck.wheelR;for(let e of this.truck.wheels)e.rotation.z=-this.spin*(e.userData.rK??1);this.truck.setLights({brake:(r.brakeAir>.05||r.accLon<-1.2)&&r.v>.3,reverse:r.v<-.3,left:this.ind.left,right:this.ind.right,dipper:e.flashT>0,head:this.tod.lamps>.5,tail:this.tod.lamps>.3}),this.truck.update(n,t),this.motion.update(r,t),this.motion.applyCab(this.truck.cabBody),this.truck.trailerBody.rotation.y=0,i.rigid?this.motion.applyCab(this.truck.trailerBody):this.motion.applyTrailer(this.truck.trailerBody),this.truck.bobble&&(this.truck.bobble.rotation.z=Math.sin(n*6)*.12+r.v*-.01,this.truck.bobble.rotation.x=Math.cos(n*5)*.08),o.visible=!0;let u=ur(r);this.blob.position.set(u.x,jt(this.map,u.x,u.y).z+.06,-u.y),this.blob.rotation.y=r.th,this.blob.rotation.z=s.pitch,this.blob.scale.set(i.cabLen+1,1,i.cabWid+.8),this.blob2.position.set(c.x,l.z+.06,-c.y),this.blob2.rotation.y=r.phi,this.blob2.rotation.z=l.pitch,this.blob2.scale.set(i.trailerLen+1,1,i.trailerWid+.9),this.cargo.update(e,t,n);let d=this.dummy;this.fleet.world=this.map,this.fleet.focus.x=r.x,this.fleet.focus.y=r.y,this.fleet.update(e.cars,t,n,this.tod.lamps),this.lamps.boost=e.flashT>0?1.8:1,this.lamps.update(this.tod,e,this.camera),sr.current&&(cd(sr.current,e.cars,this.map),!this.modelPending&&!this.inCabNow&&ud(sr.current,r,s.z)),this.fauna.update(e.moose,n),this.patrol.update(n);let f=0;for(let t of e.cones){if(f>=_f)break;d.position.set(t.x,t.z+jt(this.map,t.x,t.y).z,-t.y),d.rotation.set(t.hit?t.rot:0,0,t.hit?t.rot*.6:0),d.scale.set(1,1,1),d.updateMatrix(),this.cones.setMatrixAt(f++,d.matrix)}this.cones.count=this.conesReady?f:0,this.cones.instanceMatrix.needsUpdate=!0;let p=.22+.12*Math.sin(n*4);this.bayMats.forEach(e=>{e.opacity=p}),this.updateArrow(e,n),this.camera.position.y-=this.raised,this.raised=0,this.updateCamera(e,t,n),this.raiseCamera(),this.fx.cargo=e.load?.cargo??null,this.rigidCargo.setLow(this.low),this.rigidCargo.update(e,this.cls,this.modelPending?void 0:this.truck.cargoMount),this.trolleyCargo.update(e,this.cls,this.modelPending?void 0:this.truck.cargoMount),this.fx.update(e,t,n,this.camera.quaternion,this.modelPending||!ln(this.cls)?null:this.truck.cab)}aim(e){let t=e.truck;if(!e.load||!e.route)return null;if(!t.hitched)return{x:t.kx,y:t.ky};let n=e.world.places.get(e.load.dest).dock;if(e.phase===`dock`||e.phase===`docked`)return n.mouth;let r=e.route.path,i=0,a=1e9;for(let e=0;e<r.length;e++){let n=r[e],o=Math.hypot(n.x-t.x,n.y-t.y);o<a&&(a=o,i=e)}let o=r[Math.min(r.length-1,i+(a<30?2:1))],s=r[Math.min(r.length-1,i+4)];return Math.hypot(o.x-t.x,o.y-t.y)<60?s:o}arrowIdx=-1;updateArrow(e,t){let n=this.aim(e),r=e.truck,i=!!e.load&&!r.hitched&&e.phase===`hitch`&&!this.garage;this.slot.visible=i,this.chev.visible=i,i&&(this.slot.position.set(r.kx-Math.cos(r.phi)*.3,.12,-(r.ky-Math.sin(r.phi)*.3)),this.slot.rotation.y=r.phi,this.slot.material.opacity=.4+.25*Math.sin(t*6),this.chev.position.set(r.kx-Math.cos(r.phi)*2.5,5.2+Math.sin(t*4)*.4,-(r.ky-Math.sin(r.phi)*2.5)),this.chev.rotation.y=t*1.5);let a=!!n&&e.phase!==`docked`&&e.phase!==`board`&&!this.garage&&!i&&r.hitched;if(this.arrow.visible=a,!a||!n)return;let o=n.x,s=n.y,c=Math.atan2(n.y-r.y,n.x-r.x);if(e.route&&e.phase!==`dock`&&e.phase!==`docked`&&r.hitched){let t=Xs(e.route.path,r,26,this.arrowIdx);t&&(this.arrowIdx=t.idx,o=t.x,s=t.y,c=t.ang)}else{this.arrowIdx=-1;let e=Math.hypot(n.x-r.x,n.y-r.y);e>30&&(o=r.x+(n.x-r.x)*26/e,s=r.y+(n.y-r.y)*26/e)}this.arrow.position.set(o,jt(this.map,o,s).z+1.1+Math.sin(t*3)*.12,-s),this.arrow.rotation.y=c,this.arrow.scale.setScalar(.55);let l=Gn(r)>.75&&r.v<.5;for(let e of[this.arrow,...this.arrow.children])e.material.color.setHex(l?0xff3b30:0xffd23f)}setCamMode(t){this.camMode=t,t===e.CINE&&(this.cine.reset(),this.snapCamera())}nextCamMode(){let e=this.cineOk?this.camModes:this.camModes-1;return(this.camMode+1)%e}setLow(e){if(e===this.low)return;this.low=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1:1.5)),this.scene.remove(this.world);let t=this.world.userData.dispose;t?t():Cu(this.world),this.world=this.make(e,this.map.plan),this.scene.add(this.world),this.bayMats=[],this.collectBay(),this.atmos.setLow(e),this.fx.setLow(e),this.fleet.low=e,this.lamps.dispose(),this.lamps=new Od(this.scene,e),this.post.setLow(e),this.camera.far=Jn(e),this.camera.updateProjectionMatrix(),this.trackReady(),this.real.setActive(!e),e||this.real.load().then(()=>this.real.setActive(!this.low)),this.resize()}raised=0;side=new G;ahead=new G;raiseCamera(){if(!this.map.structures)return;let e=this.camera,t=zt(this.map,e.position.x,-e.position.z),n=e.getWorldDirection(this.ahead),r=Math.hypot(n.x,n.z);if(r>.001){let i=zt(this.map,e.position.x+n.x/r*20,-(e.position.z+n.z/r*20));i!==t&&(this.side.set(-n.z/r,0,n.x/r),e.quaternion.premultiply(this.tilt.setFromAxisAngle(this.side,Math.atan((i-t)/20))))}this.raised=t,e.position.y+=t,e.updateMatrixWorld()}tilt=new S;updateCamera(t,n,r){let i=t.truck,a=this.camera,o=ar(i.v),s=ur(i),c=new G,l=new G,u=0;t.load&&!this.garage&&(i.hitched?(t.phase===`dock`||t.phase===`docked`)&&(u=i.v<1.2?1:.2):Math.hypot(i.x-i.kx,i.y-i.ky)<30&&i.v<.6&&(u=1),i.v<-.2&&t.phase===`drive`&&(u=Math.max(u,.5))),this.revBlend+=(u-this.revBlend)*Math.min(1,n*2.2);let d=this.lookBack&&!this.garage&&this.revBlend<.3;this.backBlend=Gt(this.backBlend+(d?1:-1)*n/.15,0,1);let f=this.camMode===3&&!this.garage&&this.revBlend<.12&&u===0&&this.backBlend<.01&&!d,p=!!zd[i.cls];if(this.truck.cab.visible=(!f||!p)&&!this.modelPending,this.truck.trailer.visible=!this.modelPending,this.cabDash.visible=f&&p&&this.cabDash.children.length>0,f&&p){this.dash.ensure(i.cls);let e=this.dash.active();e!==this.mirrorRoot&&(this.mirrorRoot=e,this.mirrors.bind(e))}this.inCabNow=f,this.thNow=i.th;let m=f?.12:this.camMode===e.CINE&&this.cineOk?.3:1.2;if(a.near!==m&&(a.near=m,a.updateProjectionMatrix()),this.garage){this.orbit+=n*.35;let e=Lt[i.cls],r=e.cabCenter+e.cabLen/2,o=-e.hitchBack-e.trailerLen,u=e.rigid||e.kind===`tractor`,d=this.titleSide&&(this.canvas.clientWidth||1)>900,f=(d?21:17)*this.garageZoom*(u?Gt((r-o)/11.5,.72,1):1),p=u?(r+o)/2-e.cabCenter:-3;c.set(s.x+Math.cos(i.th)*(p/2)+Math.cos(this.orbit)*f,5.5,-s.y-Math.sin(i.th)*(p/2)+Math.sin(this.orbit)*f*.9),l.set(s.x+Math.cos(i.th)*p,1.8,-s.y-Math.sin(i.th)*p),this.camInit=!1,(t.phase===`payout`||t.phase===`failed`)&&(c.set(s.x+8,34,-(s.y-21)),l.set(s.x,.6,-s.y)),this.springArm(t,n,c,!0,l),a.translateX(-this.slide),this.slide=0,a.position.lerp(c,.2),a.lookAt(l),a.fov=45;let m=this.canvas.clientWidth||1,h=this.canvas.clientHeight||1;d&&(this.slide=-.3*a.position.distanceTo(l)*Math.tan(a.fov*Math.PI/360)*(m/h),a.translateX(this.slide)),a.setViewOffset(m,h,0,h*(d?.12:.3),m,h),a.updateProjectionMatrix();return}if(this.slide=0,a.view&&a.view.enabled&&(a.clearViewOffset(),a.updateProjectionMatrix()),this.cargo.active){this.workCam||(a.position.copy(this.cargo.cam.pos),this.camLook.copy(this.cargo.cam.look)),this.workCam=!0,a.position.lerp(this.cargo.cam.pos,1-Math.exp(-4*n)),this.camLook.lerp(this.cargo.cam.look,1-Math.exp(-6*n)),a.lookAt(this.camLook),a.fov=50,a.updateProjectionMatrix(),this.camInit=!1,this.truck.cab.visible=!this.modelPending,this.cabDash.visible=!1;return}if(this.workCam=!1,this.camMode===e.CINE&&this.cineOk){this.cinematic(t,n);return}this.shotName=``;let h=i.v>1?i.accLat/i.v:0;if(f){let e=Math.cos(i.th),o=Math.sin(i.th),s=i.x+e*Lt[i.cls].eyeX+o*(zd[i.cls]?.lat??0),c=-i.y+-o*Lt[i.cls].eyeX+e*(zd[i.cls]?.lat??0),l=Lt[i.cls].eyeY+gf+this.motion.cabBounce+this.motion.cabPitch*1.5;a.position.set(s,l,c);let u=Gt(this.drag.yaw*.8,-1.5,1.5),d=Gt(this.drag.pitch,-.5,.9);this.cabDash.rotation.set(d*.5,-u,0);let f=i.th+Gt(h*.5,-.4,.4)-this.motion.cabRoll*.25+u;this.camPos.copy(a.position),this.camInit=!1,this.camLook.set(s+Math.cos(f)*40,l+this.motion.cabPitch*40-.6-d*20,c-Math.sin(f)*40),a.lookAt(this.camLook),a.rotateZ(-this.motion.cabRoll);let p=this.motion.shake*.05+this.shake*.3;a.position.x+=Math.sin(r*47)*p,a.position.y+=Math.sin(r*53+1)*p,a.fov=76,a.updateProjectionMatrix(),this.dash.update(ar(i.v),i.rpm,i.wheel,this.ind,t.flashT>0),this.dash.setNight(this.tod.dark),this.shake=Math.max(0,this.shake-n*2.5);return}let g=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),_=Kt.byClass[i.cls],v=this.camMode===2,y=this.camMode===1;this.camSpeed+=(Gt(o/100,0,1)-this.camSpeed)*(1-Math.exp(-Kt.speedTau*n));let b=this.camSpeed,x=(_.max+(y?6:0))*(1+Kt.speedStretch*b),S=x*Kt.minRatio,C=_.h+(y?11:0)+Kt.speedLift*b,w=Lt[i.cls].rigid?0:Lt[i.cls].hitchBack,T=i.x-Math.cos(i.th)*w,E=-(i.y-Math.sin(i.th)*w),D=i.hitched?i.th+g(i.phi,i.th)*.45:i.th,O=Math.min(14,Math.abs(i.v)*.45)*Math.sign(i.v||1),k=this.camPos.x-T,A=-(this.camPos.z-E);if(!this.camInit||Math.hypot(k,A)>x*3||v)k=-Math.cos(D)*x,A=-Math.sin(D)*x,this.camInit=!v;else{let e=Math.atan2(A,k),t=Math.hypot(k,A),r=e+g(D+Math.PI,e)*(1-Math.exp(-Kt.realign*n));k=Math.cos(r)*t,A=Math.sin(r)*t}let j=Math.hypot(k,A)||1e-6,M=Gt(j,S,x);if(k*=M/j,A*=M/j,!this.drag.on&&(this.drag.idle+=n,this.drag.idle>1.2)){let e=Math.min(1,n*2.5);this.drag.yaw-=this.drag.yaw*e,this.drag.pitch-=this.drag.pitch*e}let N=Math.cos(this.drag.yaw),P=Math.sin(this.drag.yaw),ee=i.th+Gt(h*.8,-.35,.35),F=1+Gt(this.drag.pitch,-.5,.9);if(this.camPos.set(T+k,C,E-A),v){let e=Math.cos(i.th),t=Math.sin(i.th);c=new G(s.x-e*2.2,5.3+this.motion.cabBounce,-s.y+t*2.2);let n=ee+this.drag.yaw;l.set(s.x+Math.cos(n)*30,2.2-this.drag.pitch*20,-s.y-Math.sin(n)*30)}else c=new G(T+k*N-A*P,C*F,E-(k*P+A*N)),l.set(T+Math.cos(ee)*(O+9)-(i.hitched?Math.cos(i.th)*3:0),2.4,E-Math.sin(ee)*(O+9)+(i.hitched?Math.sin(i.th)*3:0));if(i.hitched){let e=qn(i),t=c.x-e.x,n=-c.z-e.y,r=t*Math.cos(e.h)+n*Math.sin(e.h),a=-t*Math.sin(e.h)+n*Math.cos(e.h);Math.abs(r)<e.hl+2&&Math.abs(a)<e.hw+2&&(c.y=Math.max(c.y,6.2))}let I=(v?64:Kt.fov)+Kt.fovSpeed*b;if(this.revBlend>.01){let e=In(i),t=i.hitched?i.phi:Math.atan2(i.ky-i.y,i.kx-i.x)+Math.PI,n=Math.cos(t+Math.PI),r=Math.sin(t+Math.PI),a=i.hitched?s.x:i.x,o=i.hitched?s.y:i.y,u=new G(a+Math.cos(t)*19,19,-(o+Math.sin(t)*19)),d=new G(e.x+n*4,0,-(e.y+r*4));i.hitched||d.set(i.kx+n*2,0,-(i.ky+r*2)),c.lerp(u,this.revBlend),l.lerp(d,this.revBlend),I+=8*this.revBlend}this.camMode!==2&&this.springArm(t,n,c,u>.3||t.phase===`docked`||t.phase===`payout`),a.position.copy(c),this.shake=Math.max(0,this.shake-n*2.5),this.shake>0&&a.position.add(new G((Math.random()-.5)*this.shake*1.4,(Math.random()-.5)*this.shake,(Math.random()-.5)*this.shake*1.4));let te=this.motion.shake*.28;te>.001&&a.position.add(new G(Math.sin(r*47)*te,Math.sin(r*53+1)*te*.8,Math.sin(r*41+2)*te)),this.camLook.lerp(l,v&&this.revBlend<.05?1:1-Math.exp(-8*n)),r<.05&&this.camLook.copy(l),a.lookAt(this.camLook),this.camFov+=(I-this.camFov)*(1-Math.exp(-4*n)),Math.abs(a.fov-this.camFov)>.01&&(a.fov=this.camFov,a.updateProjectionMatrix()),this.backBlend>.001&&this.applyLookBack(i,s,this.backBlend)}arm={f:1,lift:0,gf:1,gl:0,t:0};springArm(e,t,n,r,i){let a=this.arm,o=ur(e.truck),s=i?i.clone().setY(Math.max(1.5,i.y)):new G(o.x,1.8,-o.y);if(a.t-=t,a.t<=0){a.t=r?.5:.1;let[e,t]=of({...this.cineObstacles(),zones:[]},{cars:[],cones:[]},{x:n.x,y:-n.z,z:n.y},{x:s.x,y:-s.z,z:s.y});a.gf=e,a.gl=t}let c=1-Math.exp(-(a.gf<a.f?12:1.2)*t);a.f+=(a.gf-a.f)*c,a.lift+=(a.gl-a.lift)*c,a.f>.999&&a.lift<.01||n.set(s.x+(n.x-s.x)*a.f,n.y+a.lift,s.z+(n.z-s.z)*a.f)}cineObstacles(){return this.cineWorld!==this.world&&(this.cineWorld=this.world,this.cine.obs={statics:this.map.statics,trees:this.world.userData.trees??[],zones:this.map.scenery?[]:Bn,solids:this.world.userData.solids??[],...this.world.userData.obstacles?.()}),this.cine.obs}sceneBlocked=(e,t)=>{let n=performance.now(),r=zt(this.map,t.x,t.y),i=new G(t.x,t.z+r,-t.y),a=new G(e.x,e.z+zt(this.map,e.x,e.y),-e.y).sub(i),o=a.length();this.ray.camera=this.camera,this.ray.set(i,a.divideScalar(o)),this.ray.far=o;let s=!1,c=this.world.children.filter(e=>!e.name.startsWith(`fields`));c.push(this.fleet.group);for(let e of this.ray.intersectObjects(c,!0))if(e.distance>.8&&e.point.y>r+1.2&&e.distance<o-.2){s=!0;break}return this.cineMs=this.cineMs*.9+(performance.now()-n)*.1,s};cinematic(e,t){let n=this.camera;this.cineObstacles();let r=this.cine.update(e,t,this.low?void 0:this.sceneBlocked);this.shotName=Zd[r.shot],n.position.set(r.pos.x,r.pos.z,-r.pos.y),this.camLook.set(r.look.x,r.look.z,-r.look.y),n.lookAt(this.camLook),this.camPos.copy(n.position),n.near!==.3&&(n.near=.3,n.updateProjectionMatrix()),this.camFov=r.cut?r.fov:this.camFov+(r.fov-this.camFov)*(1-Math.exp(-4*t)),Math.abs(n.fov-this.camFov)>.01&&(n.fov=this.camFov,n.updateProjectionMatrix()),this.shake=0}applyLookBack(e,t,n){let r=this.camera,i=Math.cos(e.th),a=Math.sin(e.th),o=new G(t.x+i*1,5.5,-(t.y+a*1)),s=e.hitched?In(e):{x:t.x-i*3,y:t.y-a*3},c=e.hitched?e.phi:e.th,l=new G(s.x-Math.cos(c)*35,1.5,-(s.y-Math.sin(c)*35)),u=this.camLook.clone().lerp(l,n);r.position.lerp(o,n),r.lookAt(u);let d=r.fov+(70-r.fov)*n;Math.abs(r.fov-d)>.01&&(r.fov=d,r.updateProjectionMatrix()),this.camFov=r.fov}snapCamera(){this.camInit=!1,this.camLook.set(0,0,0),this.revBlend=0,this.camSpeed=0,this.motion.reset()}buildDash(){this.dash=Wd(),this.cabDash=this.dash.group,this.cabDash.position.y=-.15,this.camera.add(this.cabDash)}mirrorSkipFor=null;mirrorSkipList=[];mirrorSkip(){if(this.mirrorSkipFor!==this.world||!this.ready){this.mirrorSkipFor=this.world,this.mirrorSkipList=[];let e=this.world.userData.people?.group;e&&this.mirrorSkipList.push(e),this.world.traverse(e=>{(e.name===`horizon`||e.name===`toori`||e.name.startsWith(`crops-`))&&this.mirrorSkipList.push(e)})}return this.mirrorSkipList}render(){if(this.contextLost)return;this.tod=Lc(this.wt,this.todMode,this.hourOverride),this.atmos.postOn=this.post.tier!==`off`,this.atmos.apply(this.tod),this.post.setHaze(this.tod.visibility,this.tod.sun.elevation),this.atmos.update(this.camera,this.truck.cab.position),this.dimUnlit(this.tod.ambient,1/60),Hn(this.tod.dark),Zn(this.tod.dark),this.real.tick(1/60),this.blob.visible=this.blob2.visible=this.low,this.world.userData.tick?.(performance.now()/1e3,this.camera),this.watchWorld();let e=0,t=0;if(this.inCabNow&&!this.low){let n=this.scene.fog,r=n.near,i=n.far;this.atmos.postOn&&(n.near=Math.min(120,this.tod.visibility*.1),n.far=this.tod.visibility*1.15),this.renderer.info.reset(),this.mirrors.render(this.renderer,this.scene,this.camera,this.cabDash,this.thNow,this.mirrorSkip()),e=this.renderer.info.render.calls,t=this.renderer.info.render.triangles,n.near=r,n.far=i}this.post.render(),this.frameCalls=e+this.renderer.info.render.calls,this.frameTris=t+this.renderer.info.render.triangles}unlit=[];unlitT=0;dimUnlit(e,t){if(this.unlitT-=t,this.unlitT<=0){this.unlitT=2;let e=new Set;this.unlit=[];let t=new Set([this.truck.cab,this.truck.trailer,this.atmos.dome.mesh,this.arrow,this.slot,this.chev,this.camera]),n=r=>{if(t.has(r))return;let i=r;if(i.isMesh&&!r.name.startsWith(`bay-`))for(let t of Array.isArray(i.material)?i.material:[i.material]){let n=t;n.isMeshBasicMaterial&&n.blending!==2&&!n.userData.aid&&!e.has(t)&&(e.add(t),this.unlit.push({m:n,base:n.userData.base??(n.userData.base=n.color.clone())}))}for(let e of r.children)n(e)};n(this.scene)}for(let t of this.unlit)t.m.color.copy(t.base).multiplyScalar(e)}drawCalls(){return this.renderer.info.render.calls}frameCalls=0;frameTris=0},yf=[{id:`acc:tassels`,kind:`acc`,name:`Jhalar Tassels kit`,blurb:`Jhalar tassels dangling from the visor`,cost:160},{id:`paint:rabb`,kind:`paint`,name:`"Rabb Rakha" paint`,blurb:`Emerald cab, cream trailer`,cost:415},{id:`acc:chrome`,kind:`acc`,name:`Chrome trims`,blurb:`Shiny grille, bumper and sidelines`,cost:670},{id:`paint:hornplease`,kind:`paint`,name:`"Sher-e-Punjab" paint`,blurb:`Blue cab, sunny trailer`,cost:925},{id:`acc:bobble`,kind:`acc`,name:`Bobblehead on the roof`,blurb:`Nods at every bump`,cost:1180},{id:`paint:buri`,kind:`paint`,name:`"Buri Nazar" paint`,blurb:`Purple and orange, protected`,cost:1435},{id:`acc:mudflap`,kind:`acc`,name:`Mudflap art`,blurb:`Painted, tasselled flaps behind the wheels`,cost:1690},{id:`paint:gulabi`,kind:`paint`,name:`"Jatt Di Gaddi" paint`,blurb:`Pink cab, flowers all over`,cost:1945},{id:`paint:neela`,kind:`paint`,name:`"Neela Taara" paint`,blurb:`Midnight blue with stars`,cost:2200},{id:`paint:sona`,kind:`paint`,name:`"Sona Truck" gold paint`,blurb:`Gold reward for paying off the whole truck`,cost:1e9}],bf=Object.fromEntries(yf.map(e=>[e.id,e])),xf=`pindan`;function Sf(e,t){let n=0;for(let r of yf){if(r.cost>=1e9)break;if(!t.includes(r.id)){let t=Math.max(0,Math.min(1,(e-n)/(r.cost-n)));return{u:r,have:e,short:Math.max(0,r.cost-e),progress:t}}n=r.cost}return null}var Cf=[{id:`atta`,name:`Gehun bori`,mult:1,fragile:!1,minLoads:0},{id:`utensils`,name:`Steel thali sets`,mult:1.06,fragile:!1,minLoads:0},{id:`aloo`,name:`Aloo bori`,mult:.96,fragile:!1,minLoads:0,for:`both`},{id:`basmati`,name:`Basmati bori`,mult:1.1,fragile:!1,minLoads:1},{id:`cotton`,name:`Cotton gaanth`,mult:1.04,fragile:!1,minLoads:1},{id:`pulp`,name:`Sarson tel tins`,mult:1.12,fragile:!1,minLoads:2},{id:`cement`,name:`Cement bags`,mult:1.08,fragile:!1,minLoads:2},{id:`eggs`,name:`Ande trays`,mult:1.2,fragile:!0,minLoads:3},{id:`lassi`,name:`Kinnow crates`,mult:1.15,fragile:!1,minLoads:4},{id:`glass`,name:`Glass bottles`,mult:1.32,fragile:!0,minLoads:6},{id:`bricks`,name:`Itaan (bricks)`,mult:1,fragile:!1,minLoads:0,for:`tractor`},{id:`patthe`,name:`Patthe (green fodder)`,mult:.92,fragile:!1,minLoads:0,for:`tractor`},{id:`toori`,name:`Toori (wheat straw)`,mult:.96,fragile:!1,minLoads:0,for:`tractor`},{id:`manure`,name:`Khaad (manure)`,mult:.9,fragile:!1,minLoads:1,for:`tractor`},{id:`ganna`,name:`Ganna (sugarcane)`,mult:1.12,fragile:!1,minLoads:2,for:`tractor`},{id:`sand`,name:`Reta (sand)`,mult:1.04,fragile:!1,minLoads:2,for:`tractor`}],wf=e=>Cf.filter(t=>(t.for??`truck`)===`both`||(t.for??`truck`)===(Lt[e].kind===`tractor`?`tractor`:`truck`));function Tf(){return{version:2,cash:Qt.startCash,rp:45,loan:Qt.loan,tier:1,wt:sc(1,0,0),week:1,loadsInWeek:0,arrears:0,fees:0,streak:0,bestStreak:0,totalLoads:0,missed:0,unlocked:[],equipped:{paint:`pindan`,horn:`air`,acc:[]},bestDock:{warehouse:0,coop:0},bestPay:{warehouse:0,coop:0},upgrades:{engine:0,brakes:0,tank:0},mute:!1,low:!1,hist:[],active:null,lastLoad:null,introSeen:!1,seed:1,truckClass:`trala`,odoKm:0,owned:[]}}var Ef={engine:{name:`Engine`,unit:`km/h top speed`,costs:[18e3,32e3,5e4],read:(e,t=`trala`)=>Math.round((Lt[t].vmax+e*At.vmax)*3.6)},brakes:{name:`Brakes`,unit:`m/s² braking`,costs:[12e3,24e3,38e3],read:(e,t=`trala`)=>+(Lt[t].brake+e*At.brake).toFixed(1)},tank:{name:`Fuel tank`,unit:`litres`,costs:[9e3,18e3,28e3],read:(e,t=`trala`)=>Math.round(Lt[t].tank*(1+e*.25))}};function Df(e){let t=$n(e.truckClass);return t.vmax+=e.upgrades.engine*At.vmax,t.accel0*=1+e.upgrades.engine*At.accelPct,t.brake+=e.upgrades.brakes*At.brake,t.tank=Math.round(t.tank*(1+e.upgrades.tank*.25)),t}var Of=(e,t)=>!nn(t)||Lt[t].price===0||(e.owned??[]).includes(t);function kf(e,t){let n=Lt[t];if(Of(e,t))return`You already have it.`;if(e.totalLoads<n.unlockLoads){let t=n.unlockLoads-e.totalLoads;return`You need ${t} more load${t>1?`s`:``} delivered before this tractor opens.`}return e.arrears>0?`The finance company froze purchases: clear the kist you are behind on first.`:e.cash<n.price?`You need ${n.price-e.cash} more rupees for this tractor.`:``}function Af(e,t){return!nn(t)||kf(e,t)?!1:(e.cash-=Lt[t].price,e.owned=[...e.owned??[],t],!0)}function jf(e,t){return!on.includes(t)||e.active||!Of(e,t)?!1:(e.truckClass=t,!0)}function Mf(e,t){let n=e.upgrades[t],r=Ef[t];if(n>=r.costs.length||e.arrears>0)return!1;let i=r.costs[n];return e.cash<i?!1:(e.cash-=i,e.upgrades[t]=n+1,!0)}var Nf=new WeakMap,Pf=(e,t,n)=>{let r=Nf.get(e);r||(r=new Map,Nf.set(e,r));let i=`${t}>${n}`,a=r.get(i);if(a===void 0){let o=mn(e,t,n).path;a=0;for(let e=1;e<o.length;e++)a+=Math.hypot(o[e].x-o[e-1].x,o[e].y-o[e-1].y);r.set(i,a)}return a},Ff=(e,t,n)=>Pf(e,t,n)/1e3,If=e=>Pf(St(),mr(St()),e);If(`warehouse`),If(`coop`);var Lf=(e,t=`trala`,n=St(),r=mr(n))=>Math.round((Pf(n,r,e)/Lt[t].pace+Lt[t].overhead)*Zt.gameMinPerSec),Rf=(e,t,n)=>e.places.get(t)?.accepts.includes(n)??!1;function zf(e,t=St()){let n=Mn(e.seed*131+e.totalLoads*977+11),r=mr(t),i=[...t.places.values()].filter(e=>e.dock&&e.id!==r).map(e=>e.id),a=wf(e.truckClass),o=n=>a.filter(r=>Rf(t,n,r.id)&&r.minLoads<=e.totalLoads).length,s=()=>{if(i.length===1)return[i[0],i[0],i[0]];if(i.length===2){let[e,t]=i,r=Pn(n)<.5?e:t,a=n=>n===e?t:e;return Wn(n,[e,t,o(r)<2&&o(a(r))>=2?a(r):r])}let e=e=>o(e)>0?0:a.some(n=>Rf(t,e,n.id))?1:2,r=Wn(n,i.slice());return[0,1,2].flatMap(t=>r.filter(n=>e(n)===t)).slice(0,3)},c=[];return s().map((i,o)=>{let s=a.filter(e=>Rf(t,i,e.id)),l=s.filter(t=>t.minLoads<=e.totalLoads),u=l.filter(e=>!c.includes(e.id)),d=Wn(n,(u.length?u:l.length?l:s.filter(e=>e.minLoads===Math.min(...s.map(e=>e.minLoads)))).slice())[0]??wn(n,a);c.push(d.id);let f=e.totalLoads>=5&&o===2,p=!f&&!d.fragile&&e.totalLoads>=3&&Pn(n)<.3,m=gt(d.id,e.truckClass).kg/1e3,h=Math.round(Tt(Ff(t,r,i),m)*d.mult*cn(n,.95,1.07)*(f?1.4:p?1.12:1)/100)*100,g=Lf(i,e.truckClass,t),_=nn(e.truckClass)?Math.round(g+(f?Bt.urgent:p?Bt.rush:Bt.easy)):Math.round(g*(f?1:p?1.07:1.17)),v=f?`Urgent`:d.fragile?`Fragile`:p?`Rush`:`Easy`;return{id:`L${e.totalLoads}-${o}`,cargo:d.id,cargoName:d.name,fragile:d.fragile,dest:i,base:h,deadlineMin:_,risk:v,urgent:f,cls:e.truckClass}})}function Bf(e,t,n=St()){if(!e.cls||e.cls===t)return e.cls?e:{...e,cls:t};let r=e.from??mr(n),i=t=>Lf(e.dest,t,n,r);if(!wf(t).some(t=>t.id===e.cargo)){let a=wf(t).find(t=>Rf(n,e.dest,t.id)&&t.minLoads===0)??wf(t).find(t=>Rf(n,e.dest,t.id))??wf(t)[0],o=Math.round(Tt(Ff(n,r,e.dest),gt(a.id,t).kg/1e3)*a.mult/100)*100,s=Math.max(5,nn(t)?Math.round(i(t)+Bt.easy):Math.round(i(t)*1.17));return{...e,cargo:a.id,cargoName:a.name,fragile:a.fragile,base:o,deadlineMin:s,cls:t,risk:`Easy`,urgent:!1}}let a=Ff(n,r,e.dest),o=gt(e.cargo,e.cls).kg/1e3,s=gt(e.cargo,t).kg/1e3,c=Math.round(e.base*Tt(a,s)/Tt(a,o)/100)*100,l=Math.max(5,Math.round(e.deadlineMin*i(t)/i(e.cls)));return{...e,base:c,deadlineMin:l,cls:t}}var Vf=e=>e.min-(e.autoCredit??0);function Hf(e,t,n,r,i){let a=[],o=Math.max(0,Vf(t)-e.deadlineMin),s=o<=0;if(r||!n){let e=-Qt.wreckFee;return a.push({id:`wreck`,label:`Wreck: crane, repairs and the lost load (flat fee)`,amount:e,kind:`minus`}),a.push({id:`total`,label:`Total`,amount:e,kind:`total`}),{lines:a,net:e,mult:1,stars:0,rpGain:5,onTime:!1,lateMin:o,failed:!0}}a.push({id:`base`,label:`Base pay, ${e.cargoName}`,amount:e.base,kind:`plus`});let c=0;if(s){let t=Math.round(e.base*Qt.onTimeRate);c+=t,a.push({id:`ontime`,label:`On-time bonus`,amount:t,kind:`plus`})}else{let t=-Math.round(e.base*Math.min(Qt.lateMaxRate,o*Qt.lateRatePerMin));a.push({id:`late`,label:`Late by ${Math.ceil(o)} game min`,amount:t,kind:`minus`})}let l=t.autoDocked?0:n.stars,u=l*Qt.starBonus;c+=u,a.push({id:`dock`,label:t.autoDocked?`Dock by autopilot (no stars)`:`Dock ${`★`.repeat(l)}${`☆`.repeat(3-l)}`,amount:u,kind:`plus`}),t.nearCount>0&&a.push({id:`near`,label:`Close shaves x${t.nearCount}`,amount:Math.round(t.nearBank),kind:`plus`});let d=Ft.mults[Math.max(0,Math.min(Ft.mults.length-1,t.nearPeak))],f=0;d>1&&(f=Math.round(c*(d-1)),a.push({id:`mult`,label:`Combo x${d} on bonuses`,amount:f,kind:`mult`}));let p=e.base+(s?Math.round(e.base*Qt.onTimeRate):0),m=Math.round(p*Math.min(1,Math.max(0,t.cargoDmg)/100)*Qt.cargoLoss);m>0&&a.push({id:`cargo`,label:`Cargo condition ${Math.max(0,Math.round(100-t.cargoDmg))}%`,amount:-m,kind:`minus`});let h=Math.round(t.fuelUsed*Qt.fuelPrice);a.push({id:`fuel`,label:`Fuel`,amount:-h,kind:`minus`});let g=Math.round(t.truckDmg*Qt.damageRate);g>0&&a.push({id:`damage`,label:`Truck repairs`,amount:-g,kind:`minus`}),t.tickets>0&&a.push({id:`tickets`,label:`Challan x${t.tickets}`,amount:-t.tickets*Qt.ticketFee,kind:`minus`}),t.towFees>0&&a.push({id:`tow`,label:`Tow fee`,amount:-t.towFees,kind:`minus`});let _=a.reduce((e,t)=>e+t.amount,0);a.push({id:`total`,label:`Total`,amount:_,kind:`total`});let v=Math.round(20+40*l+Math.min(8,t.nearCount)*12+(s?30:0)+Math.min(5,i)*10-t.truckDmg*.3);return{lines:a,net:_,mult:d,stars:l,rpGain:Math.max(15,v),onTime:s,lateMin:o,failed:!1}}function Uf(e,t=0){let n=Math.round(e.fuelUsed*Qt.fuelPrice),r=Math.round(e.truckDmg*Qt.damageRate),i=e.tickets*Qt.ticketFee,a=e.towFees,o=Math.round(t*Math.min(1,Math.max(0,e.cargoDmg??0)/100)*Qt.cargoLoss);return{fuel:n,repair:r,tickets:i,tow:a,cargo:o,total:n+r+i+a+o}}var Wf=(e,t=0)=>Uf(e,t).total,Gf=(e,t=0)=>Uf(e,t).total+Qt.abandonFee,Kf=-5e4;function qf(e,t){e.cash=Math.max(Kf,e.cash-Math.round(t))}var Jf=e=>e.week===1?Qt.kistWeek1:Qt.kist,Yf=e=>Math.min(Jf(e)+e.arrears,e.loan+e.fees);function Xf(e,t,n,r=0){let i={kistPartial:0,grace:!1,lateFee:0,owedAfter:0,kistPaid:0,kistMissed:!1,kistDue:Yf(e),unlocked:[],truckPaid:!1,newBestDock:!1,newBestPay:!1,prevBestPay:e.bestPay[n.dest]??0,prevBestDock:e.bestDock[n.dest]??0,weekEnded:!1};if(e.cash=Math.max(Kf,e.cash+t.net),e.rp+=t.rpGain,e.totalLoads++,e.loadsInWeek++,t.failed||(t.stars>(e.bestDock[n.dest]??0)&&(e.bestDock[n.dest]=t.stars,i.newBestDock=!0),t.net>(e.bestPay[n.dest]??0)&&(e.bestPay[n.dest]=t.net,i.newBestPay=!0)),e.loadsInWeek>=Qt.loadsPerWeek){i.weekEnded=!0;let t=Yf(e);i.kistDue=t;let n=e.cash>=t?t:Math.max(0,Math.floor(e.cash-Qt.kistCushion));if(n>=t)e.cash-=t,i.kistPaid=t,e.loan=Math.max(0,e.loan-(t-e.fees)),e.arrears=0,e.fees=0,e.streak++,e.bestStreak=Math.max(e.bestStreak,e.streak),e.missed=0;else{i.kistMissed=!0,e.cash-=n,i.kistPartial=n;let r=Math.min(e.fees,n);e.fees-=r,e.loan=Math.max(0,e.loan-(n-r));let a=e.missed===0,o=a?0:Math.round(Jf(e)*Qt.lateFeeRate);i.grace=a,i.lateFee=o,e.fees+=o,e.arrears=t-n+o,e.missed++,e.streak=0}i.owedAfter=e.arrears,e.loadsInWeek=0,e.week++,e.loan<=0&&(i.truckPaid=!0,e.unlocked.includes(`paint:sona`)||(e.unlocked.push(`paint:sona`),i.unlocked.push(`paint:sona`)),e.tier++,e.loan=Math.round(Qt.loan*(1+.5*(e.tier-1))))}e.wt=cc(e.week,e.loadsInWeek,e.totalLoads,e.wt+r);for(let t of yf)e.rp>=t.cost&&!e.unlocked.includes(t.id)&&(e.unlocked.push(t.id),i.unlocked.push(t.id));return i}var Zf=[`pindan`,`rabb`,`hornplease`,`buri`,`gulabi`,`neela`,`sona`],Qf={1:e=>{let t=e=>typeof e==`number`&&Number.isFinite(e)?e*10:e,n=e=>$f(e)?{...e,base:t(e.base)}:e,r={...e,version:2};for(let n of[`cash`,`loan`,`arrears`,`fees`])r[n]=t(e[n]);return $f(e.bestPay)&&(r.bestPay={warehouse:t(e.bestPay.warehouse),coop:t(e.bestPay.coop)}),r.lastLoad=n(e.lastLoad),$f(e.active)&&(r.active={...e.active,load:n(e.active.load),towFees:t(e.active.towFees),nearBank:t(e.active.nearBank)}),r}},$f=e=>typeof e==`object`&&!!e&&!Array.isArray(e),ep=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,tp=(e,t,n,r)=>Math.floor(ep(e,t,n,r)),np=(e,t)=>Array.isArray(e)?e.filter(e=>typeof e==`string`&&t(e)).slice(0,64):[],rp=(e,t,n)=>{try{return mn(e,t??mr(e),n).cps.length-1}catch{return-1}};function ip(e,t){if(!$f(e))return null;let n=typeof e.dest==`string`&&t.places.get(e.dest)?.dock?e.dest:null;if(!n)return null;let r=typeof e.from==`string`&&e.from!==n&&t.places.has(e.from)&&rp(t,e.from,n)>=0?e.from:void 0;if(rp(t,r,n)<0)return null;let i=Cf.find(t=>t.id===e.cargo)??Cf[0];return{id:typeof e.id==`string`?e.id.slice(0,24):`L0`,cargo:i.id,cargoName:i.name,fragile:i.fragile,dest:n,base:tp(e.base,1e3,4e5,14e3),deadlineMin:tp(e.deadlineMin,5,400,60),risk:typeof e.risk==`string`?e.risk.slice(0,12):`Easy`,urgent:e.urgent===!0,cls:on.includes(e.cls)?e.cls:void 0,...r?{from:r}:{}}}function ap(e,t){if(!$f(e))return null;let n=ip(e.load,t);if(!n)return null;let r=rp(t,n.from,n.dest);return{load:n,cp:tp(e.cp,0,r,0),min:ep(e.min,0,2e3,0),truckDmg:ep(e.truckDmg,0,99,0),cargoDmg:ep(e.cargoDmg,0,100,0),tickets:tp(e.tickets,0,50,0),towFees:tp(e.towFees,0,1e6,0),towCount:tp(e.towCount,0,50,0),nearPeak:tp(e.nearPeak,0,4,0),nearBank:ep(e.nearBank,0,1e6,0),nearCount:tp(e.nearCount,0,1e3,0),nearClosest:ep(e.nearClosest,0,99,9),fuelUsed:ep(e.fuelUsed,0,1e3,0),hitchedOnce:e.hitchedOnce===!0,loaded:typeof e.loaded==`boolean`?e.loaded:tp(e.cp,0,r,0)>=1,tripKm:typeof e.tripKm==`number`&&Number.isFinite(e.tripKm)?ep(e.tripKm,0,99999,0):void 0,fuel:typeof e.fuel==`number`&&Number.isFinite(e.fuel)?ep(e.fuel,0,2e3,0):void 0,trapDone:Array.isArray(e.trapDone)?e.trapDone.filter(e=>Number.isInteger(e)&&e>=0&&e<16).slice(0,16):void 0,autoDocked:e.autoDocked===!0||void 0,autoCredit:e.autoCredit===void 0?void 0:ep(e.autoCredit,0,2e3,0)}}function op(e,t=St()){let n=Tf();if(!$f(e))return n;let r=e,i=typeof r.version==`number`&&Number.isFinite(r.version)?Math.floor(r.version):0;if(i<1)return n;for(;i<2;){let e=Qf[i];if(!e)return n;r=e(r),i++}let a=$f(r.equipped)?r.equipped:{},o=Array.isArray(r.owned)?r.owned.filter(e=>It.includes(e)):[],s=np(r.unlocked,e=>yf.some(t=>t.id===e)),c=new Set(s),l=typeof a.paint==`string`&&Zf.includes(a.paint)&&(a.paint===`pindan`||c.has(`paint:`+a.paint))?a.paint:xf,u=np(a.acc,e=>c.has(`acc:`+e)),d=$f(r.bestDock)?r.bestDock:{},f=$f(r.bestPay)?r.bestPay:{},p=$f(r.upgrades)?r.upgrades:{},m=[...t.places.values()].filter(e=>e.dock).map(e=>e.id),h=(e,t,n)=>Object.fromEntries(m.map(r=>[r,tp(e[r],t,n,0)]));return{version:2,cash:tp(r.cash,Kf,1e9,n.cash),rp:tp(r.rp,0,1e7,n.rp),loan:tp(r.loan,0,1e8,n.loan),tier:tp(r.tier,1,99,1),wt:tp(r.wt,0,0x601eea0,sc(tp(r.week,1,9999,1),tp(r.loadsInWeek,0,3,0),tp(r.totalLoads,0,1e6,0))),week:tp(r.week,1,9999,1),loadsInWeek:tp(r.loadsInWeek,0,3,0),arrears:tp(r.arrears,0,1e8,0),fees:tp(r.fees,0,1e8,0),missed:tp(r.missed,0,99,0),streak:tp(r.streak,0,9999,0),bestStreak:tp(r.bestStreak,0,9999,0),totalLoads:tp(r.totalLoads,0,1e6,0),unlocked:s,equipped:{paint:l,horn:`air`,acc:u},bestDock:h(d,0,3),bestPay:h(f,-1e6,1e8),upgrades:{engine:tp(p.engine,0,3,0),brakes:tp(p.brakes,0,3,0),tank:tp(p.tank,0,3,0)},mute:r.mute===!0,low:r.low===!0,hist:np(r.hist,()=>!0).slice(-8),active:ap(r.active,t),lastLoad:ip(r.lastLoad,t),introSeen:r.introSeen===!0,seed:tp(r.seed,1,1e9,1),truckClass:on.includes(r.truckClass)&&Of({owned:o},r.truckClass)?r.truckClass:`trala`,owned:o,odoKm:Math.round(ep(r.odoKm,0,9999999,0)*10)/10}}var sp=e=>e.id===St().id?Wt:`${Wt}:${e.id}`;function cp(e=typeof localStorage<`u`?localStorage:null,t=St()){try{let n=e?.getItem(sp(t));return n?op(JSON.parse(n),t):Tf()}catch{return Tf()}}function lp(e,t=typeof localStorage<`u`?localStorage:null,n=St()){try{t?.setItem(sp(n),JSON.stringify(e))}catch{}}var up={decel:1.5,accel:1,jerkUp:1,jerkDown:1.5,jerkEmergency:4,latAccel:.8,minCurve:2.74,curveChord:20,horizon:200,marginKmh:6,cruiseRpm:1650,greenLo:1300,greenHi:1700,bumpV:10/3.6,tollV:20/3.6,frontV:40/3.6,workV:40/3.6,yardV:30/3.6,localV:12,cowV:30/3.6,cowStop:9,dockV:6},dp={careful:up,brisk:{...up,marginKmh:-1.5,cruiseRpm:1750,bumpV:22/3.6,frontV:50/3.6,workV:50/3.6,localV:15,cowV:40/3.6,latAccel:1.3,dockV:8,decel:2.2,accel:2,jerkUp:2,jerkDown:2.2}};function fp(e,t,n,r=0){let i=t,a=`cruise`,o=!1;for(let t of e){let e=Math.max(0,t.d-r),s=Math.sqrt(t.v*t.v+2*n*e);s<i&&(i=s,a=t.why,o=e>0)}return{v:i,why:a,ramp:o}}function pp(e,t=up){return Math.min((Yt.limitKmh-t.marginKmh)/3.6,t.cruiseRpm/Mt.governor*e)}function mp(e,t=45,n=up){let r=e.map(e=>e.x).sort((e,t)=>e-t),i=[];for(let e of r){let r=i[i.length-1];r&&e-r.x1<=t?r.x1=e:i.push({x0:e,x1:e,v:n.bumpV,why:`speed breaker`})}return i}function hp(e,t=up){return[...e.tolls.map(e=>({x0:e.s-e.half-10,x1:e.s+e.half+10,v:t.tollV,why:`toll plaza`})),...e.fronts.map(e=>({x0:e.s-60,x1:e.s+60,v:t.frontV,why:e.kind===`fuel`?`fuel station`:`dhaba`}))]}function gp(e,t,n,r,i,a=150,o=up){let s=i+.3+.5,c=e.filter(e=>!e.hit&&e.x>t&&e.x<n&&Math.abs(e.y)<Yt.shoulderEdge).sort((e,t)=>e.x-t.x),l=[];for(let e of c){let t=l[l.length-1],n=Math.abs(e.y-r)<s;t&&e.x-t.x1<=a?(t.x1=e.x,t.closed=t.closed||n):l.push({x0:e.x,x1:e.x,v:o.workV,why:`work zone`,closed:n})}return l}function _p(e){let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+Math.hypot(e[n].x-e[n-1].x,e[n].y-e[n-1].y));return t}function vp(e,t,n,r,i,a){let o=1/0,s=t[Math.max(0,n)];for(let c=Math.max(0,n);c<Math.min(e.length-1,r+1);c++){let n=e[c],r=e[c+1],l=r.x-n.x,u=r.y-n.y,d=l*l+u*u||1,f=Gt(((i-n.x)*l+(a-n.y)*u)/d,0,1),p=Math.hypot(n.x+l*f-i,n.y+u*f-a);p<o&&(o=p,s=t[c]+f*Math.sqrt(d))}return s}function yp(e,t,n){let r=e.length;if(n<=0){let t=Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y)||1;return{x:e[0].x,y:e[0].y,ux:(e[1].x-e[0].x)/t,uy:(e[1].y-e[0].y)/t}}let i=0,a=r-1;for(;a-i>1;){let e=i+a>>1;t[e]<=n?i=e:a=e}let o=e[i],s=e[Math.min(r-1,i+1)],c=t[Math.min(r-1,i+1)]-t[i]||1,l=Gt((n-t[i])/c,0,1);return{x:o.x+(s.x-o.x)*l,y:o.y+(s.y-o.y)*l,ux:(s.x-o.x)/c,uy:(s.y-o.y)/c}}function bp(e,t,n,r,i=up.horizon,a=10,o=up){let s=[],c=o.curveChord;for(let l=a;l<=i;l+=a){let i=n+l;if(i+c*.5>r)break;let a=yp(e,t,i-c),u=yp(e,t,i),d=yp(e,t,i+c),f=u.x-a.x,p=u.y-a.y,m=d.x-u.x,h=d.y-u.y,g=Math.abs(f*h-p*m),_=Math.hypot(f,p),v=Math.hypot(m,h),y=Math.hypot(d.x-a.x,d.y-a.y);if(g<1e-6||_*v*y<1e-6)continue;let b=2*g/(_*v*y);s.push({d:l,v:Math.max(o.minCurve,Math.sqrt(o.latAccel/b)),why:`curve`})}return s}function xp(e,t,n){return t<e.x0?{d:e.x0-t,v:e.v,why:e.why}:n<=e.x1?{d:0,v:e.v,why:e.why}:null}var Sp=()=>({wp:0,mode:`hitch`,pullT:0,signal:0,lastSig:0,stopId:0,stopT:0,aCmd:0,lane:0,lc:null,sigT:0,off:0,plan:{v:0,why:``}}),Cp=[Yt.laneEast[0],Yt.laneEast[1]];function wp(e,t){t.pullT=0,t.aCmd=0,t.lc=null,t.sigT=0,t.off=0,t.signal=0,t.lastSig=0,t.lane=+(Math.abs(Jt(an(e.world),e.truck).t-Cp[1])<1.8);let n=e.truck;if(!e.load||!e.route)return t.mode=`hitch`,t.wp=0,t;if(e.phase===`unload`)return t.mode=`reverse`,t.wp=e.route.path.length-1,t;if(!n.hitched)return t.mode=`hitch`,t.wp=0,t;if(e.phase===`dock`||e.phase===`docked`)return t.mode=`reverse`,t.wp=e.route.path.length-1,t;let r=e.route.path,i=1/0,a=0;for(let e=0;e<r.length-1;e++){let t=r[e],o=r[e+1],s=o.x-t.x,c=o.y-t.y,l=s*s+c*c||1,u=Gt(((n.x-t.x)*s+(n.y-t.y)*c)/l,0,1),d=Math.hypot(t.x+s*u-n.x,t.y+c*u-n.y);Math.cos(Ot(Math.atan2(c,s)-n.th))<0&&(d+=60),d<i&&(i=d,a=e)}return t.mode=`follow`,t.wp=Math.min(r.length-1,a+1),t}function Tp(e,t,n=qt){e.phase===`dock`&&(e.m.autoDocked=!0),xn(e),e.m.autoOn=!0,yr(e,Ep(e,t),n),e.m.autoOn=!1}function Ep(e,t){let n=e.truck,r={gas:0,brake:0,steer:0,horn:!1,hand:!1};if(!e.load||!e.route)return r;if(e.m.towCount>(t.tows??0)&&wp(e,t),t.tows=e.m.towCount,e.phase===`load`||e.phase===`unload`||e.phase===`docked`||e.phase===`payout`)return{...r,brake:1,hand:!0};if(!n.hitched){t.mode=`hitch`;let e=n.kx,i=n.ky,a=n.x-Lt[n.cls].hitchBack*Math.cos(n.th),o=n.y-Lt[n.cls].hitchBack*Math.sin(n.th),[s,c]=kt(a-e,o-i,-n.phi),l=Gt(Math.atan2(c,Math.max(4,s))*1.5,-.4,.4),u=Ot(n.th-n.phi-l),d=s>8?-2.4:-1.3;return n.v>d?r.brake=n.revLock?0:.6:r.gas=.5,r.steer=Gt(u*4,-1,1),r}t.mode===`hitch`&&(t.mode=`follow`,t.wp=0);let i=e.route,a=e.world.places.get(e.load.dest).dock;if(t.mode===`follow`){let a=i.path;for(;t.wp<a.length-1&&Math.hypot(a[t.wp].x-n.x,a[t.wp].y-n.y)<14;)t.wp++;let o=Lt[n.cls],s=dp[t.profile??`careful`],c=Np(e.world,i),{k:l,entry:u,exit:d}=c;yn(l,e);let f=Jt(l,n),p=t.wp>=a.length-12,m={x:n.x+Math.cos(n.th)*(o.cabCenter+o.cabLen/2),y:n.y+Math.sin(n.th)*(o.cabCenter+o.cabLen/2)},h=n.hitched?In(n):{x:n.x,y:n.y},g=vp(a,c.cum,t.wp-2,t.wp+3,m.x,m.y),_=vp(a,c.cum,t.wp-4,t.wp+2,h.x,h.y),v=Et(l,m.x,m.y,f.s),y={x:v.s,y:v.t},b=Et(l,h.x,h.y,f.s),x={x:b.s,y:b.t},S=Math.max(o.cabWid,o.trailerWid)/2,C=n.v,w=u?u.x1+10:-1/0,T=d.x0-5,E=g<c.sHwEnd&&y.x>w,D=e=>c.sHwEnd-(T-e),O=[];for(let e of c.zones(s))e.x0>w&&e.x1<T-20&&O.push(e);let k=gp(e.cones.map(e=>{let t=Jt(l,e);return{x:t.s,y:t.t,hit:e.hit}}),w,T-40,Cp[0],S,150,s);for(let e of k)O.push({x0:e.x0-Ap.lead,x1:e.x1+15,v:e.v,why:e.why});let A=k.filter(e=>e.closed);if(E){let n=null;for(let t of e.cars)t.dir===1&&t.spin<=0&&Math.abs(t.t-Cp[0])<2.2&&t.s-t.len/2>y.x&&t.s<y.x+220&&t.v<.8&&(!n||t.s<n.s)&&(n=t);if(n&&n.id===t.stopId?t.stopT+=qt:(t.stopId=n?n.id:0,t.stopT=0),n&&t.stopT>3){let e={x0:n.s-n.len/2,x1:n.s+n.len/2,v:s.workV,why:`stopped vehicle`,closed:!0};A.unshift(e),A.sort((e,t)=>e.x0-t.x0),O.push({x0:e.x0-Ap.lead,x1:e.x1+15,v:e.v,why:e.why})}}else t.stopId=0,t.stopT=0;let j=[];for(let e of O){let t=xp({...e,x0:D(e.x0),x1:D(e.x1)},g,_);t&&j.push(t)}t.pass=e.world.longRoad&&E&&!p?Bp(e,t,y,x,T,pp(e.tune.vmax,s)):!1,e.world.longRoad&&E&&t.lane===1&&!t.lc&&!A.some(e=>x.x<=e.x1+10)&&j.push({d:Math.max(0,T-zp.back/2-y.x),v:0,why:`back to the slow lane`}),p?t.signal=0:Vp(e,t,f.s,A,y,x,E,d.x0,d.xN,j),!p&&u&&y.x>u.xN+60&&y.x<u.x1+15&&f.t>Cp[0]+.6&&(t.signal=1),t.signal!==t.lastSig&&(e.playerSignal=t.signal,t.lastSig=t.signal),u&&g<c.sYard&&y.x<u.xN&&j.push({d:0,v:s.localV,why:`ramp`}),c.yards.some(e=>rn(e,m.x,m.y))&&j.push({d:0,v:up.yardV,why:`yard`}),j.push(g<c.sExit?{d:c.sExit-g,v:s.localV,why:`exit`}:{d:0,v:s.localV,why:`exit`}),g<c.sDock&&(j.push({d:c.sDock-g,v:6,why:`apron`}),j.push(...bp(a,c.cum,g,c.sDock,s.horizon,10,s)));let M=1e9,N=0,P=Ut(l,ur(n),f.s);for(let t of e.cars){if(t.dir!==1||t.spin>0||Math.abs(t.t-f.t)>3&&!(e.world.longRoad&&Math.abs(t.toY-f.t)<1.8&&Math.abs(t.t-t.toY)<4))continue;let n=t.s-t.len/2-(P.x+P.hl);n>0&&n<M&&(M=n,N=t.v)}let ee=u?u.xN+170:0;if(u&&y.x>u.xN+60&&y.x<ee){let t=ee-8,r=Math.max(0,t-y.x)/Math.max(3,n.v);e.cars.some(e=>{if(e.dir!==1||e.spin>0||Math.abs(e.t-Cp[0])>3)return!1;let n=e.s+e.v*r;return e.s<y.x+6+e.len/2&&e.s+e.len/2>x.x-4||n>t-30-e.len/2&&n<t+6+e.len/2&&e.s<t})&&j.push({d:Math.max(0,t-y.x),v:0,why:`give way`})}for(let t of e.moose){let n=Jt(l,t),i={x:n.s,y:n.t,active:t.active,state:t.state};!i.active||i.state===3&&i.y<-12||i.x<y.x-25||i.x>y.x+300||(j.push({d:Math.max(0,i.x-y.x-60),v:s.cowV,why:`cattle`}),Math.abs(i.y-f.t)<3.5&&i.x>f.s&&(j.push({d:Math.max(0,i.x-1-y.x-s.cowStop),v:0,why:`cow in lane`}),i.x-y.x<70&&(r.horn=e.t%3<.2)))}M<110+C*1.5&&(j.push({d:Math.max(0,M-10-C),v:N,why:`vehicle ahead`}),M<50&&N<C+2&&(r.horn=e.t%3<.2));let F=Math.max(6,5+Math.abs(C)*1.1),I=Dp(a,t.wp,n.x,n.y,F),te=Et(l,I.x,I.y,f.s);if(!p&&te.s>w&&te.s<T+1&&Math.abs(te.t-Cp[0])<.01+50*Math.abs(Nt(l,te.s))){let e=en(l,te.s,Lp(t,te.s));I.x=e.x,I.y=e.y}else if(!p){let r=vp(a,c.cum,t.wp-2,t.wp+4,I.x,I.y);t.off=Wp(e,l,u?u.xN+90:-1/0,a,c.cum,t.wp,r,Math.hypot(m.x-h.x,m.y-h.y),S,F);let i=yp(a,c.cum,r),o=0;if(g>c.sExit+5&&r<c.sDock-30){let e=c.link,r=Fp(e.poly,e.cum,n.x,n.y,F);I.x=r.x,I.y=r.y,o=Pp(r.s,c,e),I.x+=-r.uy*(t.off+o),I.y+=r.ux*(t.off+o)}else I.x+=-i.uy*t.off,I.y+=i.ux*t.off}let L=Math.atan2(I.y-n.y,I.x-n.x);if(r.steer=Gt(Ot(L-n.th)*3,-1,1),p){let e=s.dockV;return t.wp>=a.length-1&&(e=0,Math.abs(C)<.4&&(t.mode=`reverse`)),M<110+C*1.5&&(e=Math.min(e,N+Math.sqrt(Math.max(0,3.2*(M-12))))),C<e?r.gas=Gt((e-C)*.5,0,1):C>e+1&&(r.brake=Gt((C-e)*.25,0,1)),t.plan={v:e,why:`dock`},t.aCmd=0,r}let ne=Math.max(0,C)*(o.brakeTau+s.decel/s.jerkDown/2),re=pp(e.tune.vmax,s),ie=Math.min(re,Math.max(re*gn(e.visibility),_n));if(Number.isFinite(e.visibility)){let t=1/(2*s.decel);ie=Math.min(ie,(-1.5+Math.sqrt(2.25+4*t*.8*e.visibility))/(2*t))}let ae=fp(j,ie,s.decel,ne),oe=ae.v;return u&&y.x>u.xN+120&&y.x<u.x1+10&&[`work zone`,`speed breaker`,`toll plaza`,`dhaba`,`fuel station`,`curve`,`cruise`].includes(ae.why)&&(oe=Math.max(oe,Math.min(13,pp(e.tune.vmax,s)))),t.plan={v:oe,why:ae.why},Gp(n,e.tune,s,t,oe,ae.ramp,r),r}let o=An(n,a);In(n),-a.u.y,a.u.x;let s=Math.atan2(-a.u.y,-a.u.x),c=o.lat,l=s-Gt(c*.07,-.25,.25),u=Ot(l-n.phi);if(Lt[n.cls].rigid){let e=s-Gt(c*.1,-.3,.3);return r.steer=Gt(Ot(n.th-e)*3,-1,1),r.brake=n.revLock?0:o.depth>9?.22:.3,Math.abs(n.v)>2.2&&(r.brake=0),r}let d=Gt(u*2.2*Op,-.9,.9),f=Ot(n.th-n.phi);if(r.steer=Gt((d-f)*3*kp,-1,1),Math.abs(f)>1.05||t.pullT>0)return t.pullT=Math.abs(f)<.25?0:1,r.gas=.5,r.steer=Gt(Ot(n.phi-n.th)*3,-1,1),r;let p=o.depth>9?.22:.3;return r.brake=n.revLock?0:p,Math.abs(n.v)>2.2&&(r.brake=0),r}function Dp(e,t,n,r,i){let a=Math.max(0,t-1),o=1/0,s=a,c=0;for(let i=a;i<Math.min(e.length-1,t+3);i++){let t=e[i],a=e[i+1],l=a.x-t.x,u=a.y-t.y,d=l*l+u*u||1,f=Gt(((n-t.x)*l+(r-t.y)*u)/d,0,1),p=Math.hypot(t.x+l*f-n,t.y+u*f-r);p<o&&(o=p,s=i,c=f)}let l=i,u=s,d=e[u],f=e[Math.min(e.length-1,u+1)],p=d.x+(f.x-d.x)*c,m=d.y+(f.y-d.y)*c;for(;;){let t=Math.hypot(f.x-p,f.y-m);if(t>=l||u>=e.length-2){let e=t>0?Math.min(1,l/t):0;return{x:p+(f.x-p)*e,y:m+(f.y-m)*e}}l-=t,u++,p=e[u].x,m=e[u].y,d=e[u],f=e[u+1]}}var Op=-1,kp=-1,Ap={lead:110,signalS:3},jp=bt+yt+sn/2,Mp=new WeakMap;function Np(e,t){let n=an(e),r=Mp.get(t);if(!r||r.k!==n){let i=_p(t.path),a=t.path.length,o=e=>{let r=t.events.find(t=>t.kind===e);if(!r)return null;let i=Jt(n,r).s,a=n.slips.find(([e,t])=>i>=e-1&&i<=t+1);if(!a)throw Error(`autopilot: the ${e} at ${i.toFixed(0)} m has no speed-change lane`);return a},s=o(`merge`),c=o(`exit`);if(!c)throw Error(`autopilot: the route never leaves the highway`);let l=(e,r)=>{let o=en(n,e,r);return vp(t.path,i,0,a,o.x,o.y)},u=e.edges.get(e.places.get(t.dest).edge),d=u.line.src??Array.from(u.line.lut.s,(e,t)=>({x:u.line.lut.x[t],y:u.line.lut.y[t]})),f=new Map;r={cum:i,sExit:l(c[1],jp),sHwEnd:l(c[0]-5,Cp[0]),sYard:s?l(s[0],jp):0,sDock:i[a-12],k:n,entry:s?{xN:s[0],x1:s[1]}:null,exit:{x0:c[0],xN:c[1]},link:{poly:d,cum:_p(d),w:2*u.sections[0].left.find(e=>e.kind===`drive`).width[0]},yards:e.pads.filter(e=>e.kind===`yard`),zones:e=>{let t=f.get(e);return t||(t=[...mp(n.bumps.map(e=>({x:e.s})),45,e),...hp(n,e)],f.set(e,t)),t}},Mp.set(t,r)}return r}function Pp(e,t,n){let r=Gt(e/40,0,1)*Gt((t.sDock-t.sExit-e)/40,0,1),i=yp(n.poly,n.cum,e-15),a=yp(n.poly,n.cum,e+15),o=Math.abs(Ot(Math.atan2(a.uy,a.ux)-Math.atan2(i.uy,i.ux)));return r*(n.w/5)*(1-.5*Gt(o/.3,0,1))}function Fp(e,t,n,r,i){let a=vp(e,t,0,e.length,n,r);return{...yp(e,t,Math.min(t[t.length-1],a+i)),s:Math.min(t[t.length-1],a+i)}}var Ip=e=>{let t=Gt(e,0,1);return t*t*(3-2*t)};function Lp(e,t){let n=e.lc;return n?n.y0+(n.y1-n.y0)*Ip((t-n.x0)/n.len):Cp[e.lane]}function Rp(e,t,n,r,i,a=0){for(let o of e.cars){if(o.dir!==1||o.spin>0||o.dead||Math.abs(o.t-r)>2.8&&Math.abs(o.toY-r)>2)continue;let e=o.s-o.len/2,s=o.s+o.len/2,c=o.v<1.5&&a>6?3.5:.5;if(s>n.x+c&&e<t.x-.5)return!1;if(e>=t.x){if(e-t.x<12+3*Math.max(0,i-o.v))return!1;continue}let l=n.x-s,u=Dt.drive[o.kind],d=Nn(o.v,Math.max(o.vDes,o.v),l,i,{...u,T:u.T*.85});if(l<(o.v<1.5?a>6?-c:1.5:4)+3*Math.max(0,o.v-i)||d<-3&&!(o.v<1.5&&a>6))return!1}return!0}var zp={slow:.7,see:90,room:15,back:300};function Bp(e,t,n,r,i,a){for(let o of e.cars){if(o.dir!==1||o.spin>0||o.dead||o.lane===2||Math.abs(o.t-Cp[0])>1.8||o.vDes>zp.slow*a)continue;let e=o.s-o.len/2-n.x;if(o.s+o.len/2<r.x-zp.room||e>zp.see)continue;let s=(Math.max(0,e)+o.len+n.x-r.x+zp.room)*a/Math.max(1,a-o.vDes)+160;if(t.lane===1||t.lc?n.x<i-zp.back:n.x+s<i-zp.back)return!0}return!1}function Vp(e,t,n,r,i,a,o,s,c,l){let u=e.truck.v,d=n>s-50&&n<c+60;if(!o){t.signal=!t.lc&&d?-1:0,t.lc||(t.sigT=0);return}if(t.lc){n>=t.lc.x0+t.lc.len&&(t.lane=t.lc.to,t.lc=null,t.signal=0,t.sigT=0);return}let f;for(let e of r)if(a.x<=e.x1+10){f=e;break}let p=t.pass||f&&i.x>=f.x0-Ap.lead-8-Ap.signalS*Math.max(u,8)?1:0;if(p===t.lane)t.signal=d?-1:0,t.sigT=0;else if(t.signal=p===1?1:-1,t.sigT+=qt,p===1&&f&&l.push({d:Math.max(0,f.x0-85-i.x),v:0,why:`lane closed`}),t.sigT>=Ap.signalS&&Rp(e,i,a,Cp[p],u,t.sigT)){let e=Gt(4*Math.max(u,6),30,80);t.lc={x0:n+Math.max(6,5+Math.abs(u)*1.1),len:e,y0:Cp[t.lane],y1:Cp[p],to:p}}}var Hp=.12,Up=4.4;function Wp(e,t,n,r,i,a,o,s,c,l){let u=c+.3+.15,d=[];for(let c of e.cones){if(c.hit)continue;let e=Jt(t,c);if(e.s>n&&Math.abs(e.t)<Yt.shoulderEdge)continue;let f=vp(r,i,a-4,a+12,c.x,c.y);if(f<o-60||f>o+60)continue;let p=yp(r,i,f),m=(c.x-p.x)*-p.uy+(c.y-p.y)*p.ux;Math.abs(m)>u+Up||d.push({s0:f-4-l*.5,s1:f+4+Math.min(s,6)+l,left:m+u,right:m-u})}if(!d.length)return 0;let f=(e,t)=>Math.max(0,e.s0-t,t-e.s1),p=(e,t)=>{let n=-1/0,r=1/0;for(let i of d)e(i)===`l`?n=Math.max(n,i.left-Hp*f(i,t)):r=Math.min(r,i.right+Hp*f(i,t));return{lo:n,hi:r}},m=[()=>`l`,()=>`r`,e=>Math.abs(e.left)<=Math.abs(e.right)?`l`:`r`],h=Math.min(...d.map(e=>e.s0))-8,g=Math.max(...d.map(e=>e.s1))+8,_=null,v=1/0;for(let e of m){let t=0,n=!0;for(let r=h;r<=g;r+=2){let{lo:i,hi:a}=p(e,r);if(i>a+1e-6){n=!1;break}t=Math.max(t,Math.abs(Gt(0,i,a)))}n&&t<=Up&&t<v-.05&&(_=e,v=t)}if(!_)return 0;let{lo:y,hi:b}=p(_,o);return Gt(0,y,b)}function Gp(e,t,n,r,i,a,o){let s=Math.max(0,e.v),c=Gt((a?-n.decel:0)+.6*(i-s),-t.brake*.8,n.accel),l=c<-n.decel*1.4?n.jerkEmergency:n.jerkDown;if(r.aCmd+=Gt(c-r.aCmd,-l*qt,n.jerkUp*qt),i<.3&&s<1.2){s<.4?o.hand=!0:o.brake=.6,r.aCmd=Math.min(r.aCmd,0);return}let u=Un(e,t);if(r.aCmd>-u*.5){let n=Yn(e,r.aCmd,t);n>.01&&(o.gas=n)}else-r.aCmd>u&&(o.brake=Gt((-r.aCmd-u)/t.brake,.02,1))}var Kp=[[`mike`,`board`,`Ustaad ji, teen load desk pe hain aur ek thandi chai. Jaldi chuno, chai load se pehle khatam ho jayegi.`,`Boss, three loads are on the desk and one cold chai. Choose fast, the chai will finish before the load does.`],[`mike`,`board`,`Sat Sri Akal, ustaad! Kist sir pe hai, to jo load zyada de wahi chuno. Ya usse bhi zyada wala.`,`Sat Sri Akal, boss! The kist is on your head, so pick the load that pays more. Or even more than that.`],[`mike`,`board`,`Load bhi hain, bahi khata bhi hai. Inme se sirf ek aapki madad karega.`,`There are loads, and there is the ledger too. Only one of them will help you.`],[`mike`,`board`,`Ustaad, sabse badhiya load maine upar rakha hai. Badhiya matlab jo mujhe pasand hai.`,`Boss, I kept the best load on top. Best meaning the one I like.`],[`mike`,`board`,`Munshi ji bol raha hoon. Mujhse 'jaldi' mat bolo, mujhe sirf 'dheere dheere' sunai deta hai.`,`Munshi ji speaking. Do not say "hurry" to me, I only hear "slowly, slowly".`],[`mike`,`board`,`Taaza load, taaza chai, wahi purana truck. Chalo ustaad, Transport Nagar ka naam roshan karo!`,`Fresh load, fresh chai, same old truck. Come on boss, make Transport Nagar proud!`],[`mike`,`board`,`Do load acche hain, ek meri massi ka ladka dekar gaya hai. Batao kaunsa?`,`Two loads are good, and one was dropped off by my aunt's son. Which one?`],[`mike`,`board`,`Chuno bhai, speaker pe laga diya hai. Poora yard aapka faisla sunega.`,`Choose, brother, I have put you on speaker. The whole yard will hear your decision.`],[`mike`,`board`,`Roz ka kaam: roz ek naya trala. Chuno, aur rab traffic pe meharbaan rakhe.`,`Same routine: a new trailer every day. Choose, and may God keep the traffic kind.`],[`mike`,`board`,`Parathe aur chai pehle, load baad mein. Par load abhi chuno, ustaad!`,`Parathas and chai first, load later. But choose the load now, boss!`],[`mike`,`accept`,`{cargo}, {dest} ke liye. Aasan kaam hai. Main har cheez ko aasan bolta hoon, aankhein khuli rakhna.`,`{cargo} for {dest}. Easy job. I call everything easy, so keep your eyes open.`],[`mike`,`accept`,`Pakka! Load aapka. {dest} wale {mins} minute mein maang rahe hain. Unki baat hai, meri nahi.`,`Done! The load is yours. {dest} wants it in {mins} minutes. That is their word, not mine.`],[`mike`,`accept`,`Gaadi yard mein khadi hai. Aaram se chalana, jaise saahab ki gaadi ke paas lagate ho.`,`The truck is parked in the yard. Drive gently, like you park next to the boss's car.`],[`mike`,`accept`,`Badhiya chunav, ustaad. {cargo} ko kuch na hone dena, maine apni kalam se sign kiya hai.`,`Good choice, boss. Do not let anything happen to the {cargo}, I signed for it with my own pen.`],[`mike`,`accept`,`{dest}, hum aa gaye! Matlab aap jao, main yahan chai ke saath ruka hoon.`,`{dest}, here we come! Meaning you go, and I stay here with the chai.`],[`mike`,`accept`,`Load {dest} ka, maal {cargo}. Overloading mat karna, RTO sab dekhta hai.`,`Load for {dest}, cargo {cargo}. Do not overload, the RTO sees everything.`],[`mike`,`hitch`,`Khadak! Yeh paison ki awaaz hai. Chalo ustaad.`,`Clunk! That is the sound of money. Off you go, boss.`],[`mike`,`hitch`,`Trala lag gaya! Pehli baar mein? Main sabko bataunga, aur bolunga ki meri salaah thi.`,`Trailer hitched! First time? I will tell everyone, and say it was my advice.`],[`mike`,`hitch`,`Trala lag gaya. Yard ka gate dheere se nikalna, uski bhi apni raay hai.`,`Trailer hitched. Take the yard gate slowly, it has its own opinion.`],[`mike`,`hitch`,`Badhiya hitch. Ab chalo, {cargo} ghabra gaya hai.`,`Good hitch. Now go, the {cargo} is getting nervous.`],[`mike`,`hitch`,`Load bhi, kaagaz bhi theek. Zyadatar. Chalo!`,`Load fine, papers fine. Mostly. Go!`],[`mike`,`hitch`,`Fit! GT Road udhar hai. Hamesha udhar hi hoti hai.`,`Fit! GT Road is over there. It is always over there.`],[`mike`,`near`,`BAAL BAAL BACHE! Mera dil bhangra pa gaya!`,`Hair's-breadth escape! My heart just did a bhangra.`],[`mike`,`near`,`Oye hoye! Paint ki ek parat ka fasla tha. Phir karke dikhao, main challenge deta hoon.`,`Oye hoye! One layer of paint was all that was between you. Do it again, I dare you.`],[`mike`,`near`,`Dono mirror ek doosre ko 'Sat Sri Akal' bol gaye.`,`The two mirrors said "Sat Sri Akal" to each other.`],[`mike`,`near`,`Radio se bhi mehsoos hua. Sundar bhi, dara dene wala bhi.`,`I felt it even over the radio. Beautiful, and frightening too.`],[`mike`,`near`,`Seedha nikal gaye, jaise meri bua sui mein dhaaga daalti hain. Dheere, aur commentary ke saath.`,`You went straight through, like my aunt threading a needle. Slowly, and with commentary.`],[`mike`,`near`,`Tang jagah! Chalte raho, multiplier bhookha hai.`,`Tight spot! Keep moving, the multiplier is hungry.`],[`mike`,`near`,`Us gaadi wale ne apni vasiyat badal li hogi. Shabaash, ustaad!`,`That driver must have rewritten his will. Well done, boss!`],[`mike`,`near`,`Khatre ka bhatta hona chahiye. Main likh leta hoon.`,`There should be danger pay. I am writing it down.`],[`mike`,`near`,`Ek aur! Pehle wale mein to meri saans ruk gayi thi.`,`One more! In the last one my breath stopped.`],[`mike`,`near`,`Thande lassi jaisa dimaag. Agla!`,`A mind like cold lassi. Next one!`],[`mike`,`near`,`Bach ke, ustaad! Rab Rakha.`,`Escaped, boss! God protect you.`],[`mike`,`nearBig`,`{mult} guna! Ustaad, yeh lottery wali kamai hai. Palak mat jhapkana!`,`{mult} times! Boss, this is lottery money. Do not blink!`],[`mike`,`nearBig`,`Radio hil raha hai. {mult} guna! Kisi ko mat thokna!`,`The radio is shaking. {mult} times! Do not hit anyone!`],[`mike`,`nearBig`,`{mult} guna, aur main chai ke saath paseene mein hoon. Saaf rakho!`,`{mult} times, and I am sweating over my chai. Keep it clean!`],[`mike`,`nearBig`,`Aag laga di! {mult} guna. Ek bhi cone ko haath mat lagana.`,`You set it on fire! {mult} times. Do not touch a single cone.`],[`mike`,`nearBig`,`{mult} guna! Taali bajata, par radio pakda hua hai.`,`{mult} times! I would clap, but I am holding the radio.`],[`mike`,`comboLost`,`Combo gaya! Dimaag mein dhol ki jagah udaas shehnai baj rahi hai.`,`Combo gone! A sad shehnai is playing in my head instead of a dhol.`],[`mike`,`comboLost`,`Oh ho. Poora multiplier gaya, meri pichli tankhwah ki tarah.`,`Oh ho. The whole multiplier is gone, like my last salary.`],[`mike`,`comboLost`,`Ustaad, combo chhodkar chala gaya.`,`Boss, the combo left and went away.`],[`mike`,`comboLost`,`Thoda laalach ho gaya. Himmat badhiya thi, laalach bhi badhiya.`,`A little greed crept in. The courage was good, and so was the greed.`],[`mike`,`comboLost`,`Khadak! Aur multiplier gaya. Dheere dheere phir shuru karo.`,`Clunk! And the multiplier is gone. Start again, slowly.`],[`mike`,`comboLost`,`Gehri saans lo. Agla close shave bas ek lane door hai.`,`Take a deep breath. The next close shave is only one lane away.`],[`mike`,`comboLost`,`Multiplier bas aaram kar raha tha. Jaake jagao.`,`The multiplier was only resting. Go and wake it up.`],[`mike`,`comboLost`,`Combo khatam! Jitna chala, badhiya chala.`,`Combo over! It ran well while it lasted.`],[`mike`,`comboLost`,`Maine multiplier ko bola tha aap dhyan se chaloge. Usne maana nahi.`,`I told the multiplier you would drive carefully. It did not believe me.`],[`mike`,`crash`,`Sab theek hai, bas gaadi lattu ki tarah ghoom gayi. Aaram se, ustaad.`,`All fine, the truck just spun like a top. Easy, boss.`],[`mike`,`crash`,`Yeh to bahut bada 'oops' tha, ustaad.`,`That was a very big "oops", boss.`],[`mike`,`crash`,`Khadak ki awaaz aayi. Lagta hai kuch toota hai.`,`I heard a bang. It seems something broke.`],[`mike`,`crash`,`Bumper wapas ug aata hai. Shayad. Mistri se poochta hoon.`,`A bumper grows back. Maybe. I will ask the mechanic.`],[`mike`,`crash`,`Oye, aaram se! Truck bumper car nahi hai, bumper truck hai.`,`Hey, easy! A truck is not a bumper car. It is a bumper truck.`],[`mike`,`crash`,`Kisi ko kuch nahi hua, kuch jala nahi. Achchi khabron mein jod lo.`,`Nobody was hurt and nothing burned. Count it among the good news.`],[`mike`,`crash`,`Mistri ka bill uthkar muskuraya.`,`The mechanic picked up the bill and smiled.`],[`mike`,`crash`,`Thok! Meri chai cup se kood gayi.`,`Thud! My chai jumped out of the cup.`],[`mike`,`crash`,`Woh divider aapse pehle yahan tha, baad mein bhi rahega. Izzat karo.`,`That divider was here before you and will be here after you. Respect it.`],[`mike`,`crash`,`Ustaad, steering wheel gol cheez hoti hai. Zyada istemal karo.`,`Boss, the steering wheel is a round thing. Use it more.`],[`mike`,`crash`,`Hai rabba! Kisi dhaba wale ne dekh liya hoga.`,`Oh God! Some dhaba owner must have seen that.`],[`mike`,`loaded`,`Maal chadh gaya: {load}. Tarpal bandh diya, ab rassi tight rakhna ustaad.`,`Cargo is on: {load}. Tarpaulin tied, now keep the rope tight, boss.`],[`mike`,`loadedFarm`,`Trolley bhar gayi: {load}. Rassi kas di, ab dheere dheere chalna ustaad.`,`The trolley is full: {load}. Rope pulled tight, now go slowly, boss.`],[`mike`,`loadedFarm`,`Maal chadh gaya: {load}. Trolley ka dhakka toot na jaye, gaddhe wali sadak pe haule chalna.`,`Cargo is on: {load}. Do not let the trolley's tailgate break, go easy on the bad stretches.`],[`mike`,`loaded`,`Palledaron ne {cargo} chadha diya. Ginti poori, ab sirf delivery baaki.`,`The loaders put the {cargo} on. The count is complete, only the delivery is left.`],[`mike`,`loaded`,`{load}. Weight kaanta se tulwaya hai, RTO ka chalaan nahi katega. Shayad.`,`{load}. Weighed on the scale, so no RTO challan. Maybe.`],[`mike`,`loaded`,`Truck bhaari hai ab, brake pehle lagana aur gas baad mein. Seedhi si baat.`,`The truck is heavy now: brake first, gas later. Simple.`],[`mike`,`unloaded`,`Palledaron ne saara maal utaar diya. Truck khali, dil bhaari. Chai pi lo ustaad.`,`The loaders took everything off. Empty truck, heavy heart. Have some chai, boss.`],[`mike`,`unloaded`,`Maal utar gaya, bilti pe sign ho gaye. Ab wapas khaali gaadi, halki chalegi.`,`The cargo is off and the bill is signed. Now back with an empty truck, it will run light.`],[`mike`,`unloaded`,`Dhaaga dhaaga ginke utaara, ek bori bhi kam nahi. Shabaash.`,`Counted off thread by thread, not one sack short. Well done.`],[`mike`,`unloaded`,`Khali truck mein brake kam, gas zyada lagta hai. Tab bhi aaram se chalana.`,`An empty truck brakes less and accelerates more. Still, drive gently.`],[`mike`,`jolt`,`Oye! Speed breaker pe maal hil gaya. Dheere, ustaad, {cargo} kaanch ka dil hai.`,`Oye! The cargo shook on the speed breaker. Gently, boss, the {cargo} has a glass heart.`],[`mike`,`jolt`,`Khadak! Maal ne halla maara. Breaker pe pair brake pe rakhte hain, gas pe nahi.`,`Clunk! The cargo made a fuss. On a breaker keep your foot on the brake, not the gas.`],[`mike`,`jolt`,`Ande ya kaanch ka maal ho to breaker pe 20 se zyada nahi. Mera dil toot gaya, ustaad.`,`With eggs or glass, no more than 20 on a breaker. My heart broke, boss.`],[`mike`,`jolt`,`Piche se chhan chhan ki awaaz aayi. Kuch tuta hoga. Cargo ka paisa katega.`,`A tinkling sound came from behind. Something must be broken. The cargo pay will be cut.`],[`mike`,`harsh`,`Itni zor ka brake! Peeche {cargo} aage ko chal pada. Pehle se pair uthao, ustaad.`,`Such a hard brake! The {cargo} behind slid forward. Lift your foot earlier, boss.`],[`mike`,`harsh`,`Brake dheere dheere, jaise chai mein cheeni. Nazuk maal hai peeche.`,`Brake slowly, like sugar into chai. There is delicate cargo behind.`],[`mike`,`harsh`,`Sudden brake ki awaaz mere cabin tak aayi. Cargo condition ka paisa katega.`,`I heard the sudden brake in my cabin. The cargo condition pay will be cut.`],[`mike`,`harsh`,`Hard brake? Maal ne seat belt nahi pehna, ustaad.`,`Hard brake? The cargo is not wearing a seat belt, boss.`],[`mike`,`lateWarn`,`Paanch minute bache hain, ustaad. Ghadi chai break nahi leti.`,`Five minutes left, boss. The clock does not take chai breaks.`],[`mike`,`lateWarn`,`Customer ghadi dekh raha hai. Phir meri, phir aapki.`,`The customer is watching the clock. Then me, then you.`],[`mike`,`lateWarn`,`Jaldi karo, par itni nahi ki mujhe crash samjhana pade. Paanch minute!`,`Hurry, but not so much that I have to explain a crash. Five minutes!`],[`mike`,`lateWarn`,`Tick tick tick. Yeh main hoon, engine nahi.`,`Tick tick tick. That is me, not the engine.`],[`mike`,`lateWarn`,`Paanch minute! Maths bolta hai tez chalo, safety bolti hai dheere. Main bolta hoon dono.`,`Five minutes! Maths says go fast, safety says go slow. I say both.`],[`mike`,`late`,`Late ho gaye, ustaad. Pay har minute ghat rahi hai, meri sabr ki tarah.`,`We are late, boss. The pay drops every minute, like my patience.`],[`mike`,`late`,`Late! Customer thandi saans le raha hai. Mujhe yahan tak sunai de raha hai.`,`Late! The customer is taking a cold breath. I can hear it from here.`],[`mike`,`late`,`Deadline to nikal gayi. Bas pahunch jao, ustaad.`,`The deadline has gone. Just get there, boss.`],[`mike`,`late`,`Har late minute ka nuksaan hai. Chalo, chalo, par dhyan se bhi.`,`Every late minute costs us. Go, go, but carefully too.`],[`mike`,`late`,`Theek hai, late ho gaye. Ab crash karke aur late mat karo.`,`Fine, we are late. Now do not make it later by crashing.`],[`mike`,`ticket`,`Siren! Traffic police ne pakad liya. {kmh} km/h, {limit} ki limit mein. Challan kat gaya, ustaad.`,`Siren! The traffic police got you. {kmh} km/h in a {limit} limit. Challan issued, boss.`],[`mike`,`ticket`,`Chirp-chirp, challan aapke naam. Khadi gaadiyon ke paas dheere, ustaad.`,`Chirp-chirp, the challan is in your name. Slow near parked vehicles, boss.`],[`mike`,`ticket`,`Patrol ki jeep board ke peeche chhupi thi. Chalaaki, par kanooni.`,`The patrol jeep was hiding behind the sign. Sneaky, but legal.`],[`mike`,`ticket`,`Challan! Maine suna nahi, par bank ne sun liya.`,`Challan! I did not hear it, but the bank did.`],[`mike`,`ticket`,`Limit {limit} hai. 'Limit aur thodi si' nahi, ustaad.`,`The limit is {limit}. It is not "the limit and a little bit", boss.`],[`mike`,`ticket`,`Patrol ki jeep kabhi khali nahi khadi hoti. Dhyan rakho!`,`A patrol jeep is never parked empty. Watch out!`],[`mike`,`moose`,`Gau mata road pe baithi hain, horn se nahi uthengi.`,`A cow is sitting on the road, she will not get up for a horn.`],[`mike`,`moose`,`Gaay lane mein! Brake maaro aur haath jodkar nikal jao.`,`A cow in the lane! Hit the brake and pass with folded hands.`],[`mike`,`moose`,`Aage gaay hai. Road pe uska haq aapse purana hai.`,`There is a cow ahead. Her claim on the road is older than yours.`],[`mike`,`moose`,`Dhyan se, gaay khadi hai. Horn bajao, par woh gaay hai.`,`Careful, a cow is standing there. Sound the horn, but she is a cow.`],[`mike`,`moose`,`Bhains road paar kar rahi hain. Poora parivar saath. Dheere ji, dheere.`,`Buffaloes are crossing the road. The whole family together. Slowly, ji, slowly.`],[`mike`,`moose`,`Gaay ko chhoo diya! Kisi ko kuch nahi hua, bas usne aapko bahut udaas hokar dekha.`,`You touched the cow! Nobody was hurt, she just gave you a very sad look.`],[`mike`,`moose`,`Gaay dikh gayi. Woh apni marzi se chalegi, pehle nahi.`,`A cow in sight. She will move at her own will, not before.`],[`mike`,`moose`,`Is gaay mein mere makaan malik se zyada sabr hai.`,`This cow has more patience than my landlord.`],[`mike`,`moose`,`Gaay zaroori sair pe hain. Guzarne do.`,`The cow is out on an important walk. Let her pass.`],[`mike`,`moose`,`Bhains ka jhund aa gaya. Gwala haath mein danda liye hai, ruk jao.`,`A herd of buffaloes has come. The herder has a stick in hand, so stop.`],[`mike`,`honkBack`,`Us gaadi ne horn ka jawab diya. Lagta hai lane uski hai.`,`That vehicle answered your horn. It looks like the lane is his.`],[`mike`,`honkBack`,`Horn ka muqabla! Kisne shuru kiya, main nahi bataunga. Aapne.`,`A horn contest! Who started it, I will not say. You did.`],[`mike`,`honkBack`,`Usne bhi horn maara. Izzat se, par woh hil nahi raha.`,`He honked back too. Politely, but he is not moving.`],[`mike`,`honkBack`,`Tempo wale hamesha horn ka jawab dete hain. Highway ka kanoon hai.`,`Tempo drivers always answer a horn. It is the law of the highway.`],[`mike`,`honkBack`,`Gussa mat karo. Nikal jao, close shave kamao.`,`Do not get angry. Pass him and earn a close shave.`],[`mike`,`tow`,`Diesel khatam! Crane aa rahi hai. Paise bhi jayenge, izzat bhi.`,`Out of diesel! The crane is coming. The money will go, and the pride too.`],[`mike`,`tow`,`Tank khali, ustaad. Time bhi gaya, paise bhi. Agli baar fuel bar dekho.`,`Tank empty, boss. Time gone, money gone. Watch the fuel bar next time.`],[`mike`,`tow`,`Kheench ke laye hain! Maine kaha tha diesel daalo. Matlab, kehna tha.`,`They had to drag us in! I told you to put diesel in. I mean, I should have told you.`],[`mike`,`tow`,`Crane wala hello bol raha hai. Aur kehta hai: 'Tank bharo, ustaad.'`,`The crane man says hello. And he says: "Fill the tank, boss."`],[`mike`,`lowFuel`,`Diesel kam hai, ustaad. Aaram se chalo, aakhri boondein chal jayengi.`,`Diesel is low, boss. Drive gently, the last drops will carry us.`],[`mike`,`lowFuel`,`Needle khali ke paas hai. Main pedal poora na dabata.`,`The needle is near empty. I would not press the pedal all the way.`],[`mike`,`lowFuel`,`Fuel kam! Dheere chalo, hero mat bano, warna crane aayegi.`,`Low fuel! Go slow, do not be a hero, or the crane will come.`],[`mike`,`dockPerfect`,`EKDUM PERFECT! Poore yard ko bataunga. Khaaskar chai wale ko.`,`Absolutely perfect! I will tell the whole yard. Especially the chai man.`],[`mike`,`dockPerfect`,`Teen taare! Aap forklift to nahi ho?`,`Three stars! You are not a forklift, are you?`],[`mike`,`dockPerfect`,`Jabardast! Yeh bay frame karwa lena chahiye.`,`Fantastic! This bay should be framed.`],[`mike`,`dockPerfect`,`Perfect! Na kharonch, na khadak. Wah ustaad!`,`Perfect! Not a scratch, not a bang. Wah, boss!`],[`mike`,`dockPerfect`,`Seedha nishana! Customer taali baja raha hai, mujhe sunai de raha hai.`,`Right on target! The customer is clapping, and I can hear it.`],[`mike`,`dockPerfect`,`Truck aise ghusa jaise samosa chutney mein. Perfect!`,`The truck went in like a samosa into chutney. Perfect!`],[`mike`,`dockGood`,`Badhiya dock, ustaad. Thoda hila, par ise style bol lete hain.`,`Good dock, boss. A little wobble, but we call that style.`],[`mike`,`dockGood`,`Dock ho gaya! Do taare. Teesra taara sharma raha hai.`,`Docked! Two stars. The third star is shy.`],[`mike`,`dockGood`,`Customer ke liye theek, mere liye thoda chhota. Phir bhi badhiya!`,`Fine for the customer, a bit small for me. Still good!`],[`mike`,`dockGood`,`Bay mein bhi, aur bach ke bhi. Khush hoon.`,`In the bay, and safe too. I am happy.`],[`mike`,`dockGood`,`Pakka dock. Agli baar bilkul beech mein lagao.`,`Solid dock. Next time put it right in the middle.`],[`mike`,`dockGood`,`Saaf hua. Do-chaar inch aur, to perfect.`,`Clean. A few more inches and it would be perfect.`],[`mike`,`dockGood`,`Do taare, ek bhi aansu nahi. Mujhe naaz hai.`,`Two stars, not a single tear. I am proud.`],[`mike`,`dockGood`,`Pro ki tarah back kiya, thoda wiggle swaad ke liye.`,`Backed in like a pro, with a little wiggle for flavour.`],[`mike`,`dockGood`,`Customer dhanyavaad bol raha hai. Main zor se bolta hoon.`,`The customer is saying thank you. I say it louder.`],[`mike`,`dockBad`,`Dock ho gaya. Shayad. Yeh bay hai ya saath wala khet?`,`Docked. Maybe. Is this the bay or the field next to it?`],[`mike`,`dockBad`,`Ek taara! Bay naraaz hai. Agli baar beech mein lagana.`,`One star! The bay is upset. Next time put it in the middle.`],[`mike`,`dockBad`,`Yeh to creative parking thi. Achchi nahi, par creative.`,`That was creative parking. Not good, but creative.`],[`mike`,`dockBad`,`Andar aa gaye! Angle tedha hai, par aa gaye.`,`You are in! The angle is crooked, but you are in.`],[`mike`,`dockBad`,`Ustaad, bay ki lakeerein suggestion nahi hain, lakeerein hain.`,`Boss, the bay lines are not suggestions, they are lines.`],[`mike`,`dockBad`,`Gina jayega, mushkil se. Saans lo, seedha karo, dheere jao.`,`It will count, just barely. Breathe, straighten up, go slowly.`],[`mike`,`dockBad`,`Trala bay mein hai, zyadatar. Zyadatar bhi shuruaat hai.`,`The trailer is in the bay, mostly. Mostly is also a start.`],[`mike`,`dockBad`,`Chhoti bay ke liye bahut steering ho gayi.`,`That was too much steering for such a small bay.`],[`mike`,`dockBad`,`Ek taara. Forklift wala chhup gaya.`,`One star. The forklift man hid.`],[`mike`,`payoutOk`,`Paise bank mein, ustaad! Agla load?`,`Money in the bank, boss! Next load?`],[`mike`,`payoutOk`,`Customer khush, main khush, chai bhi khush. Agla load?`,`Customer happy, I am happy, even the chai is happy. Next load?`],[`mike`,`payoutOk`,`Badhiya run! Chai thandi hone se pehle ek aur?`,`Great run! One more before the chai gets cold?`],[`mike`,`payoutOk`,`Aise hota hai kaam. Ek aur, ustaad?`,`This is how work is done. One more, boss?`],[`mike`,`payoutOk`,`Wah! Kist thodi paas aa gayi. Chalo phir.`,`Wah! The kist came a little closer. Let us go again.`],[`mike`,`payoutOk`,`Aap form mein ho. Ab mat ruko.`,`You are in form. Do not stop now.`],[`mike`,`payoutBad`,`Khair. Run ho gaya. Phir ek baar, thoda shaant hokar?`,`Well. The run is done. Once more, a bit calmer?`],[`mike`,`payoutBad`,`Kamayi kam hui, par gaadi hamari hai. Agla!`,`We earned little, but the truck is ours. Next!`],[`mike`,`payoutBad`,`Hamara sabse achcha nahi, ustaad. Agla load meharbaan hoga.`,`Not our best, boss. The next load will be kinder.`],[`mike`,`payoutBad`,`Kharche ne kamayi kha li. Hota hai. Naya load?`,`Costs ate the earnings. It happens. New load?`],[`mike`,`payoutBad`,`Din bura tha, driver nahi. Phir chalo.`,`The day was bad, not the driver. Let us go again.`],[`mike`,`kistPaid`,`Kist time pe! Lagataar {streak} hafte. Saini Motor Finance ne thank-you bheja hai.`,`Kist on time! {streak} weeks in a row. Saini Motor Finance sent a thank-you.`],[`mike`,`kistPaid`,`Kist bhar di, ustaad. Streak {streak}. Aaj neend badhiya aayegi.`,`Kist paid, boss. Streak {streak}. You will sleep well tonight.`],[`mike`,`kistPaid`,`Kist clear! {streak} hafte lagataar. Chai meri taraf se.`,`Kist cleared! {streak} weeks in a row. Chai is on me.`],[`mike`,`kistPaid`,`Phir time pe. {streak} hafte! Truck aap pe naaz karta hai.`,`On time again. {streak} weeks! The truck is proud of you.`],[`mike`,`kistLate`,`Kist kam padi, ustaad. *aah* Saini ji ko main samjhaunga. Dheere dheere.`,`The kist fell short, boss. *sigh* I will have to talk Saini ji round. Slowly.`],[`mike`,`kistLate`,`Kist miss ho gayi. Fikar mat karo, truck koi nahi le ja raha. Par agle hafte bharni padegi.`,`Kist missed. Do not worry, nobody is taking the truck away. But it must be paid next week.`],[`mike`,`kistLate`,`Finance wale ka phone aaya tha. Maine kaha aap bahaduri mein busy ho. Jo cash thi, woh le gaye.`,`Someone from finance called. I said you are busy being brave. Whatever cash there was, they took it.`],[`mike`,`kistLate`,`Phir kam... *aah*. Agle hafte pakad lenge, vaada.`,`Short again... *sigh*. We will catch up next week, promise.`],[`mike`,`truckPaid`,`TRUCK AAPKA HAI, ustaad! Yeh loan poora chuk gaya! Main chai mein ro raha hoon.`,`THE TRUCK IS YOURS, boss! This loan is fully cleared! I am crying into my chai.`],[`mike`,`truckPaid`,`Poora paid! Yeh truck ab officially aapka hai. Ab naye truck ka time.`,`Fully paid! This truck is officially yours now. Time for a new truck.`],[`mike`,`wreck`,`Truck ab truck nahi, kachumbar hai. Crane aur repair ka bill aapke khaate mein chadh gaya.`,`The truck is not a truck now, it is a salad. The crane and repair bill went on your account.`],[`mike`,`wreck`,`Ustaad, gaadi haar gayi. Gehri saans lo. Theek karwa ke phir chalenge.`,`Boss, the truck gave up. Take a deep breath. We will get it fixed and go again.`],[`mike`,`wreck`,`Wreck ho gaya! Koi zakhmi nahi, par truck ko lambi chai break chahiye.`,`Wrecked! Nobody hurt, but the truck needs a long chai break.`],[`mike`,`unlock`,`Nayi cheez khuli! Garage jao, ustaad. Truck ko sundar banao.`,`A new item unlocked! Go to the garage, boss. Make the truck beautiful.`],[`mike`,`unlock`,`Garage mein nayi look intezaar kar rahi hai. Aapka truck haqdaar hai.`,`A new look is waiting in the garage. Your truck deserves it.`],[`mike`,`unlock`,`Khul gaya! Main apni desk paint karta, par saahab dekh rahe hain.`,`Unlocked! I would paint my desk too, but the boss is watching.`],[`biji`,`biji`,`Puttar, roti khaadi?`,`Son, did you eat?`],[`biji`,`biji`,`Hauli hauli chala, puttar. Pind wich koi jaldi nahi.`,`Drive slowly, son. There is no hurry in the village.`],[`biji`,`biji`,`Rab tera bhala kare, puttar.`,`May God bless you, son.`],[`biji`,`biji`,`Ghar aake lassi pee jaayi, tere layi rakhi hai.`,`When you come home, drink the lassi I kept for you.`],[`biji`,`biji`,`Thakk gaya hovenga, puttar. Thoda aaram kar lai.`,`You must be tired, son. Take some rest.`],[`biji`,`biji`,`Tere layi ladoo bana ke rakhe ne.`,`I made ladoos for you.`],[`biji`,`biji`,`Seat belt laga lai, puttar.`,`Put your seat belt on, son.`],[`biji`,`biji`,`Paani peeta ke nahi?`,`Did you drink water or not?`],[`biji`,`biji`,`Aaj tere nanke yaad kar rahe si. Fone kar lainda.`,`Your maternal grandparents were remembering you. Give them a call.`],[`biji`,`biji`,`Gaddi da dhyan rakhi, te apna vi.`,`Take care of the truck, and yourself too.`],[`biji`,`biji`,`Mainu pata hai tu changa driver hain.`,`I know you are a good driver.`],[`biji`,`biji`,`Kalle na khaayi, sab nu puchh ke khaayi.`,`Do not eat alone, ask everyone and eat together.`],[`biji`,`biji`,`Rab Rakha, puttar. Chalda reh.`,`God protect you, son. Keep going.`],[`biji`,`biji`,`Pind wich sab theek ne. Tu chinta na kar.`,`Everyone in the village is fine. Do not worry.`],[`biji`,`biji`,`Neend poori kari? Akhan laal ho gaiyan hongiyan.`,`Did you sleep enough? Your eyes must be red.`],[`biji`,`biji`,`Tu jithe vi hove, biji di dua tere naal hai.`,`Wherever you are, Biji's blessings are with you.`],[`biji`,`biji`,`Dhaabe de parathe kha laine, par ghar di roti da jawab nahi.`,`Eat parathas at the dhaba if you must, but nothing beats home roti.`],[`biji`,`biji`,`Toll layi khulle paise rakhi, puttar. Munshi kolon na mangi.`,`Keep change ready for the toll, son. Do not borrow it from the munshi.`],[`biji`,`biji`,`Nimbu mirchi taangi hai? Buri nazar ton bacha ke rakhi.`,`Did you hang the nimbu-mirchi? Keep the evil eye away.`],[`biji`,`biji`,`Chaa peeni hove te ik kappi mere layi vi.`,`If you are having chai, one cup for me too.`],[`biji`,`bijiEnd`,`Shabaash puttar! Biji nu pata si tu kar lainda.`,`Well done, son! Biji knew you could do it.`],[`biji`,`bijiEnd`,`Aaj di kamayi da ladoo mera hissa.`,`My share of today's earnings is a ladoo.`],[`biji`,`bijiEnd`,`Vadhai ho, puttar. Rab sab theek rakhe.`,`Congratulations, son. May God keep everything well.`],[`biji`,`bijiEnd`,`Thoda roti shoti kha ke agla kam kari.`,`Eat something before the next job.`]].map(([e,t,n,r],i)=>({id:`${t}-${i}`,who:e,cat:t,t:n,en:r})),qp={};for(let e of Kp)(qp[e.cat]??=[]).push(e);var Jp=(e,t)=>e.replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??``));function Yp(e,t,n,r){let i=qp[e];if(!i||i.length===0)return null;let a=r.slice(-8),o=i.filter(e=>!a.includes(e.id));if(o.length===0){let e=i[0],t=-1;for(let n of i){let r=a.length-a.lastIndexOf(n.id);r>t&&(t=r,e=n)}o=[e]}let s=o[Math.min(o.length-1,Math.floor(Pn(t)*o.length))];for(r.push(s.id);r.length>8;)r.shift();return{who:s.who,text:Jp(s.t,n),en:s.en?Jp(s.en,n):void 0,id:s.id}}var Xp=on.reduce((e,t)=>Lt[t].pay>Lt[e].pay?t:e),Zp=Qt.kist/Qt.loadsPerWeek*.8,Qp=Qt.kist/Qt.loadsPerWeek*.75,$p=1.06,em=e=>Qt.loadsPerWeek-e.loadsInWeek,tm=(e,t)=>Mn(e.seed*7919+e.totalLoads*104729+t*13+5);function nm(e,t,n){let r=Lf(e.dest,t,n,e.from)*$p,i=Math.max(0,r*(1-$t.credit)-e.deadlineMin),a=e.base*(i>0?1-Math.min(Qt.lateMaxRate,i*Qt.lateRatePerMin):1+Qt.onTimeRate);return{net:a,minutes:r,late:i,rate:a/r}}function rm(e,t,n=[],r){let i=n[n.length-1]??(e.lastLoad?{dest:e.lastLoad.dest,cargo:e.lastLoad.cargo}:null),a=t.map(t=>nm(t,e.truckClass,r)),o=em(e),s=(Yf(e)-e.cash)/Math.max(1,o);if(s>Qp){let e=0;return a.forEach((t,n)=>{t.net>a[e].net&&(e=n)}),{index:e,why:`kist squeeze, biggest cheque (need ${Math.round(s)} a load)`}}let c=t.map((e,t)=>{let r=a[t].rate;return i&&e.dest===i.dest&&(r*=.82),i&&e.cargo===i.cargo&&(r*=.9),n.length>1&&n[n.length-2].dest===e.dest&&i&&i.dest===e.dest&&(r*=.9),r}).map((e,t)=>({s:e,i:t})).sort((e,t)=>t.s-e.s),l=Pn(tm(e,1));if(c.length>1&&l<.28){let t=c.slice(1).filter(e=>a[e.i].net>=Math.max(0,s)*.9);if(t.length)return{index:t[Math.floor(Pn(tm(e,2))*t.length)].i,why:`variety, not the top rate`}}return{index:c[0].i,why:`best pay per minute`}}function im(e,t,n=0){let r=e.cash-t+em(e)*Zp-n;return e.cash-t>=3e3&&r>=Yf(e)+3e3}var am=e=>[`pindan`,...yf.filter(t=>t.kind===`paint`&&e.unlocked.includes(t.id)).map(e=>e.id.split(`:`)[1])],om=e=>yf.filter(t=>t.kind===`acc`&&e.unlocked.includes(t.id)).map(e=>e.id.split(`:`)[1]);function sm(e){let t=[];if(e.active)return t;let n=tm(e,3),r=e=>(1-Lt[e].pay)*Zp;if(e.truckClass!==Xp)(!im(e,0,r(e.truckClass))||Pn(n)<.5)&&t.push({do:`truck:`+Xp,why:`back to the main truck`});else if(e.totalLoads>=4&&Pn(n)<.45){let i=on.filter(t=>t!==Xp&&Of(e,t)&&im(e,0,r(t)));i.length&&t.push({do:`truck:`+i[Math.floor(Pn(n)*i.length)],why:`a change of truck, surplus covers it`})}let i=t.length?t[0].do.split(`:`)[1]:e.truckClass,a=Object.keys(Ef).map(t=>({k:t,cost:e.upgrades[t]>=Ef[t].costs.length?1/0:Ef[t].costs[e.upgrades[t]]})).sort((e,t)=>e.cost-t.cost)[0];a&&a.cost<1/0&&Pn(n)<.6&&im(e,a.cost,i===e.truckClass?0:r(i))&&t.push({do:`buy:`+a.k,why:`Upgrading ${a.k} for ₹${a.cost.toLocaleString(`en-IN`)}`});let o=am(e).filter(t=>t!==e.equipped.paint);o.length&&Pn(n)<.4&&t.push({do:`paint:`+o[Math.floor(Pn(n)*o.length)],why:`a new paint`});let s=om(e);if(s.length&&Pn(n)<.3){let r=s[Math.floor(Pn(n)*s.length)];t.push({do:`acc:`+r,why:e.equipped.acc.includes(r)?`take a trim off`:`put a trim on`})}return t}var cm=e=>Math.max(300,e.deadlineMin/Zt.gameMinPerSec*6),lm=class{x=0;y=0;since=0;lastT=-1;jackT=0;overBudget=0;stalls=0;reset(e,t=!1){this.x=e.truck.x,this.y=e.truck.y,this.since=e.t,this.lastT=e.t,this.jackT=0,this.overBudget=0,t||(this.stalls=0)}check(e){if(!e.load||e.phase===`docked`||e.phase===`load`||e.phase===`unload`||e.phase===`payout`||e.phase===`failed`||e.phase===`board`)return this.reset(e,!0),`ok`;e.t<this.lastT&&this.reset(e,!0);let t=e.t-this.lastT;this.lastT=e.t,Math.hypot(e.truck.x-this.x,e.truck.y-this.y)>4&&(this.x=e.truck.x,this.y=e.truck.y,this.since=e.t),this.jackT=e.truck.jack?this.jackT+t:0;let n=cm(e.load),r=e.t>n*(1+this.overBudget);if(e.t-this.since<60&&this.jackT<12&&!r)return`ok`;r&&this.overBudget++,this.since=e.t,this.jackT=0,this.stalls++;let i=e.truck.hitched&&e.phase!==`hitch`;return this.stalls<=2?i?`tow`:`retry`:this.stalls===3?`retry`:`abandon`}},um=()=>({loads:0,failed:0,kistPaid:0,kistMissed:0,net:0,minCash:1/0,trucks:[],upgrades:[],paints:[],towed:0,retried:0,abandoned:0,events:{},picks:[]}),dm=class{h;on=!1;speed=1;hold=!1;stats=um();wd=new lm;wait=0;simWait=0;lastMode=``;garaged=!1;queue=[];sub=``;applied=!1;scrolled=!1;recent=[];current=null;constructor(e){this.h=e}start(e=1){this.on=!0,this.speed=e,this.lastMode=``,this.wait=1.2,this.stats=um(),this.stats.trucks=[this.h.P().truckClass]}stop(){this.on=!1,this.queue=[]}setSpeed(e){this.speed=Math.max(1,e)}note(e){this.on&&(this.stats.events[e]=(this.stats.events[e]??0)+1)}info(){let e=this.h.P();return`Load ${e.totalLoads+1} · Week ${e.week} · ₹${Math.round(e.cash).toLocaleString(`en-IN`)}`}onPayout(e,t){let n=this.stats;n.loads++,n.net+=e.net,e.failed&&n.failed++,t.weekEnded&&(t.kistMissed?n.kistMissed++:n.kistPaid++),n.minCash=Math.min(n.minCash,this.h.P().cash),this.current&&this.recent.push({dest:this.current.dest,cargo:this.current.cargo}),this.recent.length>6&&this.recent.shift()}q(e){return this.h.root.querySelector(e)}click(e){let t=this.q(e);return!t||t.disabled?!1:(t.click(),!0)}tick(e){if(!this.on||this.hold)return;let t=this.h;this.wait-=e*Math.max(1,this.speed/2);let n=t.mode();if(n!==this.lastMode){let e=this.lastMode;this.lastMode=n,this.enter(n,e)}switch(n){case`title`:this.wait<=0&&(t.P().active?t.resumeActive():t.startBoard(),this.wait=1);break;case`board`:this.board();break;case`garage`:this.garage();break;case`play`:this.play();break;case`pause`:this.wait<=0&&!t.hidden()&&(this.click(`#b-resume`),this.wait=.5);break;case`payout`:this.payout()}}enter(e,t){this.sub=``,e===`board`?this.wait=t===`garage`?1.2:3.5:e===`garage`?this.wait=2.2:e===`play`?(this.wait=.6,this.simWait=.6,this.wd.reset(this.h.S)):e===`payout`?this.wait=0:e===`title`&&(this.wait=1),e!==`board`&&e!==`garage`&&(this.garaged=!1)}board(){if(this.wait>0)return;let e=this.h,t=e.P();if(!this.garaged){this.garaged=!0;let e=sm(t);if(e.length&&this.click(`[data-do="garage"]`)){this.queue=e,this.wait=.4;return}}let n=e.offers();if(!n.length)return;let r=rm(t,n,this.recent,e.S.world),i=n[r.index];this.current=i,this.stats.picks.push(`${i.cargoName} to ${i.dest} (${i.risk}): ${r.why}`),this.click(`#offer-`+r.index)&&(e.setHurry(!1),this.garaged=!1),this.wait=1}garage(){if(this.wait>0)return;let e=this.h.P(),t=this.queue[0];if(t){if(!this.scrolled){this.q(`[data-do="${t.do}"]`)?.scrollIntoView({block:`center`,behavior:`smooth`}),this.scrolled=!0,this.wait=1.2;return}this.scrolled=!1,this.queue.shift();let n=JSON.stringify([e.cash,e.truckClass,e.upgrades,e.equipped]);if(this.click(`[data-do="${t.do}"]`),JSON.stringify([e.cash,e.truckClass,e.upgrades,e.equipped])!==n){let[n]=t.do.split(`:`);n===`buy`?this.stats.upgrades.push(t.do.slice(4)+` (`+t.why+`)`):n===`truck`?this.stats.trucks.push(e.truckClass):this.stats.paints.push(t.do),this.h.toast(t.why,`good`)}this.wait=2.2}else this.click(`#b-close`),this.wait=1}simStep(e){if(!this.on||this.hold)return;let t=this.h;this.simWait=Math.max(0,this.simWait-e),!t.auto()&&this.simWait<=0&&(t.engage(),this.simWait=.5);let n=this.wd.check(t.S);n===`tow`?(this.stats.towed++,t.toast(`Stuck: crane bula li`,`bad`),t.tow(),t.resumeBot(),this.wd.reset(t.S,!0)):n===`retry`?(this.stats.retried++,t.toast(`Stuck: load dobara shuru`,`bad`),t.retry()):n===`abandon`&&(this.stats.abandoned++,t.abandon())}play(){}payout(){if(this.q(`#b-ok`)){if(this.sub!==`reveal`){this.sub=`reveal`,this.applied=!1,this.wait=2.2;return}if(this.wait>0)return;let e=Pn(Mn(this.h.P().totalLoads*31+this.h.P().rp));if(!this.applied&&e<.7&&this.click(`#b-apply`)){this.applied=!0,this.wait=2;return}this.click(`#b-ok`),this.sub=``,this.wait=.5}else this.sub===``&&this.q(`#after:not(.hidden)`)?(this.sub=`read`,this.wait=5):this.sub===`read`&&this.wait<=0&&(this.click(`#b-next`),this.sub=``,this.wait=.5)}};function fm(e,t){return e.phase===`load`||e.phase===`unload`?``:e.phase===`docked`?`Bay mein lag gaya!`:e.hitched?e.phase===`dock`?`Bay mein reverse karo. ${e.cls===`trala`?`Trailer`:e.cls===`kisan`||e.cls===`sardar`||e.cls===`shera`?`Trolley`:`Gaadi`} ko lines ke beech rakho.`:e.y>30&&e.x>t.exitX+60?e.y>t.by-130?`Yard mein gaadi ghumao, phir bay mein reverse karo.`:`Road pakdo: ${t.name} ki taraf.`:e.x<t.exitX-450||e.y<30?`NH-44 pakdo, phir ${t.town} wala exit lo.`:`${t.town} wala exit lo (left lane).`:e.cls===`kisan`||e.cls===`sardar`||e.cls===`shera`?`Trolley ke aage reverse karo. Peele slot se line up karo.`:`Trala ke neeche reverse karo. Peele slot se line up karo.`}var pm=[`●`,`▲`,`■`],mm=[60,75,90,120,144,165,240];function hm(e){let t=60;for(let n of mm)Math.abs(n-e)<Math.abs(t-e)&&(t=n);return Math.max(60,t)}function gm(e,t=60){return e>=55/60*t?0:e>=t*.5?1:2}function _m(e,t=60){let n=1e3/t;return e<=n/2?0:e<=n+.1?1:2}var vm=(e,t)=>e<=t?0:e<=t*1.5?1:2,ym={high:250,lite:250,low:120},bm={high:2e6,lite:2e6,low:6e5};function xm(e,t){return vm(e,ym[t]??250)}function Sm(e,t){return vm(e,bm[t]??2e6)}function Cm(e,t){let n=t===`low`?200:300;return e<=n?0:e<=n*2?1:2}var wm=(e,t)=>`<em class="s${e}"><u aria-hidden="true">${pm[e]}</u>${t}</em>`,Tm=250,Em=e=>{if(!e.length)return 0;let t=0;for(let n of e)t+=n;return t/e.length},Dm=(e,t=1)=>e.toFixed(t),Om=e=>e>=1e6?Dm(e/1e6,2)+`M`:e>=1e4?Dm(e/1e3,0)+`k`:e>=1e3?Dm(e/1e3,1)+`k`:String(Math.round(e)),km=class{el;on=!1;stats=null;loading=!1;src=null;rows=[];cache=[];lastText=0;simT0=0;sim=0;simAvg=0;peak=0;peakAt=0;constructor(e){this.el=e,e.innerHTML=[`fps`,`cpu`,`gpu`,`heap`,`objs`,`draw`,`tier`].map(e=>`<div class="pf-row pf-${e}"><i></i><b></b></div>`).join(``)+`<div class="pf-key" aria-hidden="true"><em class="s0"><u>${pm[0]}</u>ok</em><em class="s1"><u>${pm[1]}</u>watch</em><em class="s2"><u>${pm[2]}</u>over</em></div>`,this.rows=[...e.querySelectorAll(`.pf-row`)];let t=[`FPS`,`CPU`,`GPU`,`Heap`,`Objects`,`Draw`,`Tier`];this.rows.forEach((e,n)=>{e.firstElementChild.textContent=t[n]}),e.classList.add(`hidden`)}setOn(e,t){this.src=t,e!==this.on&&(this.on=e,this.el.classList.toggle(`hidden`,!e),e?this.loading||(this.loading=!0,En(async()=>{let{default:e}=await import(`./main-CAAUcdVd.js`);return{default:e}},[]).then(async({default:e})=>{let n=new e({trackGPU:!0,logsPerSecond:4,samplesLog:30,samplesGraph:30});await n.init(t.renderer.getContext()),this.loading=!1,this.on?this.stats=n:n.dispose()}).catch(()=>{this.loading=!1})):(this.stats?.dispose(),this.stats=null,this.cache=[]))}toggle(e){return this.setOn(!this.on,e),this.on}simBegin(){this.on&&(this.simT0=performance.now())}simEnd(){this.on&&(this.sim=performance.now()-this.simT0)}simNone(){this.on&&(this.sim=0)}begin(){this.on&&this.stats&&this.stats.begin()}end(){let e=this.stats;if(!e||!this.src)return;e.end(),e.update(),this.simAvg+=(this.sim-this.simAvg)*.1;let t=performance.now();t-this.lastText<Tm||(this.lastText=t,this.paint(e,this.src))}paint(e,t){let n=Em(e.averageFps.logs.slice(-8)),r=Em(e.averageCpu.logs),i=!!e.ext,a=Em(e.averageGpu.logs),o=performance.memory,s=t.renderer.info,c=t.frame(),l=t.renderer.getPixelRatio(),u=performance.now(),d=t.tier();(n>=this.peak||u-this.peakAt>1e4)&&(this.peak=n,this.peakAt=u);let f=hm(this.peak),p=o?o.usedJSHeapSize/1048576:0,m=[wm(gm(n,f),Dm(n,0))+(f>60?` <small>of ${f}</small>`:``),wm(_m(r+this.simAvg,f),`${Dm(r+this.simAvg)} ms`)+`  <small>sim ${Dm(this.simAvg)} · draw ${Dm(r)}</small>`,i?a>0?wm(_m(a,f),`${Dm(a)} ms`):`…`:`n/a`,o?wm(Cm(p,d),`${Dm(p,0)} MB`):`n/a`,`${s.memory.geometries} geo · ${s.memory.textures} tex`,`${wm(xm(c.calls,d),String(c.calls))} calls · ${wm(Sm(c.tris,d),Om(c.tris))} tris`,`${d} · DPR ${Dm(l,2).replace(/0$/,``).replace(/\.$/,``)}`];for(let e=0;e<m.length;e++)this.cache[e]!==m[e]&&(this.cache[e]=m[e],this.rows[e].lastElementChild.innerHTML=m[e]);this.rows[2].classList.toggle(`na`,!i),this.rows[3].classList.toggle(`na`,!o)}},Am=`desi-trucker:settings:v1`,jm=()=>({steerMode:`buttons`,sens:1,gfx:`auto`,fav:`air`,helpSeen:!1,volume:1,tod:`clock`,dockTipSeen:!1,perf:!1});function Mm(){let e=jm();try{let t=localStorage.getItem(Am);if(!t)return e;let n=JSON.parse(t);(n.steerMode===`buttons`||n.steerMode===`wheel`||n.steerMode===`tilt`)&&(e.steerMode=n.steerMode),typeof n.sens==`number`&&isFinite(n.sens)&&(e.sens=Math.min(1.5,Math.max(.5,n.sens))),(n.gfx===`auto`||n.gfx===`high`||n.gfx===`low`)&&(e.gfx=n.gfx),e.fav=xs(n.fav)??e.fav,n.helpSeen===!0&&(e.helpSeen=!0),n.dockTipSeen===!0&&(e.dockTipSeen=!0),n.perf===!0&&(e.perf=!0),(n.tod===`clock`||n.tod===`day`||n.tod===`night`)&&(e.tod=n.tod),typeof n.volume==`number`&&isFinite(n.volume)&&(e.volume=Math.min(1,Math.max(0,n.volume)))}catch{}return e}function Nm(e){try{localStorage.setItem(Am,JSON.stringify(e))}catch{}}var Pm=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Fm=e=>e.replace(/`/g,``).replace(/\[([^\]]*)\]\([^)]*\)/g,`$1`).replace(/\*{1,2}/g,``).trim(),Im=e=>/\((https?:\/\/[^)\s]+)\)/.exec(e)?.[1]??/(https?:\/\/[^\s|)>]+)/.exec(e)?.[0]??``;function Lm(e){let t=[],n=e.split(/\r?\n/);for(let e=0;e<n.length;e++){let r=n[e].trim();if(!r.startsWith(`|`)||!/^\|[\s:|-]+\|?$/.test((n[e+1]??``).trim()))continue;let i=e=>e.trim().replace(/^\|/,``).replace(/\|$/,``).replace(/\\\|/g,``).split(`|`).map(e=>e.trim().replace(/\u0001/g,`|`)),a=i(r).map(e=>e.toLowerCase()),o=e=>a.findIndex(t=>e.test(t)),s=Math.max(0,o(/file|asset|name|item/)),c=o(/author|creator|by/),l=o(/licen[cs]e/),u=o(/source|link|url|from/);for(e+=2;e<n.length&&n[e].trim().startsWith(`|`);e++){let r=i(n[e]);if(r.every(e=>!e))continue;let a=l>=0?Fm(r[l]??``):``;t.push({asset:Fm(r[s]??``),author:c>=0?Fm(r[c]??``):``,licence:a.replace(/\s*\(.*$/,``).trim()||a,title:/credit:\s*"([^"]+)"/.exec(a)?.[1]??``,link:Im(u>=0?r[u]??``:r.join(` `))})}e--}return t}async function Rm(e){try{let t=await fetch(e,{cache:`no-cache`});if(!t.ok)return null;let n=await t.text();return/^\s*<(!doctype|html)/i.test(n)?null:n}catch{return null}}var zm=e=>/cc0|public domain|mit|apache|bsd|zlib/i.test(e)?`free`:/by/i.test(e)?`by`:``,Bm=[[`Trucks and vehicles`,/^models\/(trala|traffic|trailers|cab)\b/],[`Cargo`,/^models\/cargo\b/],[`Buildings, roadside and scenery`,/^models\/(dest|props|furniture|horizon)\b/],[`Trees, animals and people`,/^models\/(trees|fauna|people)\b/],[`Effects`,/^(models\/)?fx\b/],[`Sky`,/^sky\b/],[`Ground and road textures`,/^tex\b/],[`Signs, posters and fonts`,/^signs\b/],[`Code libraries`,/^src\/vendor\b/],[`Sound`,/^audio\b/]],Vm=e=>Bm.find(([,t])=>t.test(e))?.[0]??`Other`;function Hm(e){let t=e.split(/\s*,\s*/).filter(Boolean),n=((t[0]??e).split(`/`).pop()??e).replace(/\.[a-z0-9]+$/i,``).replace(/[*_\-.]+$/g,``).replace(/[_-]+/g,` `).replace(/\s+/g,` `).trim(),r=n?n.charAt(0).toUpperCase()+n.slice(1):e;return t.length>1?`${r} (+${t.length-1} more)`:r}function Um(e,t){let n=new Map;for(let e of t){let t=`${e.author}|${e.licence}`;n.set(t,[...n.get(t)??[],e])}let r=[...n.entries()].map(([,e])=>{let t=e[0],n=new Set,r=e.map(e=>{let t=Pm(e.title||Hm(e.asset)),r=t+`|`+e.link;return n.has(r)?``:(n.add(r),`<li>${e.link?`<a href="${Pm(e.link)}" target="_blank" rel="noopener noreferrer">${t}</a>`:`<span>${t}</span>`}</li>`)}).join(``);return`<div class="c-block"><div class="c-head"><b>${Pm(t.author||`Unknown author`)}</b>${t.licence?`<span class="lic ${zm(t.licence)}">${Pm(t.licence)}</span>`:``}</div><ul class="credits-list">${r}</ul></div>`}).join(``);return`<details class="c-cat"><summary>${Pm(e)} <small>${t.length}</small></summary>${r}</details>`}function Wm(e,t){let n=[...e.map(e=>({r:e,cat:Vm(e.asset)})),...t.map(e=>({r:e,cat:`Sound`}))];return[...Bm.map(([e])=>e),`Other`].map(e=>{let t=n.filter(t=>t.cat===e).map(e=>e.r);return t.length?Um(e,t):``}).join(``)}async function Gm(e){let[t,n]=await Promise.all([Rm(`${e}assets/CREDITS.md`),Rm(`${e}assets/audio/SOURCES.md`)]);return t===null&&n===null?`<p class="sub">No credits file found.</p>`:Wm(t===null?[]:Lm(t),n===null?[]:Lm(n))}var Km=e=>Math.abs(e)<1.5?0:Math.round(Math.abs(e)),qm=25,Jm=e=>e?50:1e3/30,Ym=e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],Xm=(e,t,n)=>{let r=Ym(e),i=Ym(t);return`#`+[0,1,2].map(e=>Math.round(r[e]+(i[e]-r[e])*n).toString(16).padStart(2,`0`)).join(``)};function Zm(e){let t=Math.max(0,Math.min(3,e))/3;return{plate:Xm(`#141c28`,`#05080c`,t),plateEnd:Xm(`#1d2838`,`#0a0f15`,t),num:Xm(`#f4f7fb`,`#ffcf70`,t),major:Xm(`#e9eef4`,`#ffcf70`,t),minor:Xm(`#8d99aa`,`#a8802f`,t),needle:Xm(`#ff5a3c`,`#ff9a3c`,t),hub:Xm(`#2b3442`,`#171108`,t),ink:Xm(`#ffffff`,`#ffd98a`,t)}}function Qm(e,t=0){let n=e*3;return Math.abs(n-t)<.65?t:Math.max(0,Math.min(3,Math.round(n)))}var $m=e=>e.toFixed(1),eh=e=>{let t=e<=50?10:20,n=[];for(let r=0;r<=e+.01;r+=t)n.push(String(r));return n},th=e=>String(Math.floor(Math.max(0,e))).replace(/\B(?=(\d{3})+(?!\d))/g,` `);function nh(){return`<div class="cluster" id="gauge">
    <div class="cl-dials">
      <div class="cl-spd"><canvas id="c-spd" aria-hidden="true"></canvas>
        <div class="g-center"><b id="h-spd">0</b><span>km/h</span><em id="h-gear">D1</em></div></div>
      <div class="cl-side">
        <div class="cl-rpm"><canvas id="c-rpm" aria-hidden="true"></canvas><span class="cl-tag">RPM x100</span></div>
        <div class="cl-bars">
          <div class="brow" id="h-fuel-row"><small>Fuel</small><div class="bar fuel"><i id="h-fuel"></i></div></div>
          <div class="brow" id="h-dmg-row"><small>Truck</small><div class="bar dmg"><i id="h-dmg"></i></div></div>
          <div class="brow" id="h-cargo-wrap"><small>Cargo</small><div class="bar"><i id="h-cargo"></i></div></div>
        </div>
      </div>
    </div>
    <div class="odo" id="g-odo" aria-label="Odometer and trip meter"><span>ODO <b id="g-odo-v">0</b> km</span><span>TRIP <b id="g-trip-v">0.0</b> km</span></div>
  </div>`}var rh=class{box;num;gear;odoV;tripV;cSpd;cRpm;dialSpd;dialRpm;spd=null;rpm=null;v=-1;g=``;over=!1;odoS=``;tripS=``;ds=0;dr=0;shownS=-99;shownR=-99;tDraw=0;level=0;lowT=!1;vmax=120;sizeS=0;sizeR=0;ro=null;dead=!1;constructor(e){this.box=e.querySelector(`#gauge`),this.num=e.querySelector(`#h-spd`),this.gear=e.querySelector(`#h-gear`),this.odoV=e.querySelector(`#g-odo-v`),this.tripV=e.querySelector(`#g-trip-v`),this.cSpd=e.querySelector(`#c-spd`),this.cRpm=e.querySelector(`#c-rpm`),this.dialSpd=e.querySelector(`.cl-spd`),this.dialRpm=e.querySelector(`.cl-rpm`),this.applyInk(0)}loaded=!1;loading=!1;load(){this.loading||(this.loading=!0,window.GAUGES_NO_AUTO_INIT=!0,En(()=>import(`./canvas-gauges.min-dgN9A2cM.js`).then(t=>e(t.default,1)).then(e=>{let t=e,n=window.RadialGauge??t.default?.RadialGauge??t.RadialGauge;n&&(window.RadialGauge=n),this.loaded=!!n}),__vite__mapDeps([3,4])).catch(()=>{this.loading=!1}))}dim(e,t){return Math.max(t,Math.round(e.clientWidth))}make(){if(this.spd||!this.loaded||this.dead||!this.dialSpd.clientWidth)return;let e=Math.min(2,window.devicePixelRatio||1),t=this.dim(this.dialSpd,40),n=this.dim(this.dialRpm,30);this.spd=new window.RadialGauge({...this.common(),...this.speedOpts(),renderTo:this.cSpd,width:t,height:t,ratio:e}).draw(),this.rpm=new window.RadialGauge({...this.common(),...this.rpmOpts(),renderTo:this.cRpm,width:n,height:n,ratio:e}).draw(),this.sizeS=t,this.sizeR=n,this.shownS=-99,this.shownR=-99,typeof ResizeObserver<`u`&&(this.ro=new ResizeObserver(()=>this.fit()),this.ro.observe(this.dialSpd),this.ro.observe(this.dialRpm))}fit(){let e=this.dim(this.dialSpd,40),t=this.dim(this.dialRpm,30);this.dialSpd.clientWidth&&(this.spd&&e!==this.sizeS&&(this.sizeS=e,this.spd.update({width:e,height:e}),this.shownS=-99),this.rpm&&t!==this.sizeR&&(this.sizeR=t,this.rpm.update({width:t,height:t}),this.shownR=-99))}common(){let e=Zm(this.level);return{minValue:0,ticksAngle:270,startAngle:45,strokeTicks:!1,valueBox:!1,animation:!1,title:!1,units:!1,borders:!0,borderOuterWidth:4,borderMiddleWidth:3,borderInnerWidth:2,borderShadowWidth:0,colorBorderOuter:`#59636f`,colorBorderOuterEnd:`#242b34`,colorBorderMiddle:`#0b0f14`,colorBorderMiddleEnd:`#0b0f14`,colorBorderInner:`#2a323d`,colorBorderInnerEnd:`#12171d`,colorPlate:e.plate,colorPlateEnd:e.plateEnd,colorNumbers:e.num,colorMajorTicks:e.major,colorMinorTicks:e.minor,needleType:`arrow`,needleWidth:3,needleShadow:!1,needleStart:0,needleEnd:74,colorNeedle:e.needle,colorNeedleEnd:e.needle,needleCircleSize:9,needleCircleInner:!1,needleCircleOuter:!0,colorNeedleCircleOuter:e.hub,colorNeedleCircleOuterEnd:e.hub,fontNumbers:`Rajdhani, "Trebuchet MS", sans-serif`,fontNumbersWeight:`bold`,majorTicksDec:0}}speedOpts(){return{maxValue:this.vmax,majorTicks:eh(this.vmax),minorTicks:this.vmax<=50?1:4,fontNumbersSize:22,numbersMargin:4,highlights:this.vmax>Yt.limitKmh?[{from:Yt.limitKmh,to:this.vmax,color:`rgba(230,57,70,.9)`}]:[],highlightsWidth:7}}rpmOpts(){return{maxValue:qm,majorTicks:[`0`,`5`,`10`,`15`,`20`,`25`],minorTicks:1,fontNumbersSize:30,numbersMargin:3,needleEnd:70,needleCircleSize:12,highlights:[{from:up.greenLo/100,to:up.greenHi/100,color:`rgba(74,222,128,.95)`},{from:Mt.governor/100,to:qm,color:`rgba(230,57,70,.9)`}],highlightsWidth:9}}applyInk(e){this.box.style.setProperty(`--dash-ink`,Zm(e).ink),this.box.dataset.dark=String(e)}restyle(e){this.level=e,this.applyInk(e);let t=Zm(e),n={colorPlate:t.plate,colorPlateEnd:t.plateEnd,colorNumbers:t.num,colorMajorTicks:t.major,colorMinorTicks:t.minor,colorNeedle:t.needle,colorNeedleEnd:t.needle,colorNeedleCircleOuter:t.hub,colorNeedleCircleOuterEnd:t.hub};this.spd?.update(n),this.rpm?.update(n),this.shownS=-99,this.shownR=-99}update(e,t,n,r={}){r.vmax!==void 0&&r.vmax!==this.vmax&&(this.vmax=r.vmax,this.spd?.update(this.speedOpts()),this.shownS=-99);let i=Km(e);if(i!==this.v){this.v=i,this.num.textContent=String(i);let e=i>Yt.limitKmh;e!==this.over&&(this.over=e,this.box.classList.toggle(`over`,e))}if(n!==this.g&&(this.g=n,this.gear.textContent=n),r.odo!==void 0){let e=th(r.odo);e!==this.odoS&&(this.odoS=e,this.odoV.textContent=e)}if(r.trip!==void 0){let e=$m(Math.max(0,r.trip));e!==this.tripS&&(this.tripS=e,this.tripV.textContent=e)}if(r.low!==void 0&&(this.lowT=r.low),r.dark!==void 0){let e=Qm(r.dark,this.level);e!==this.level&&this.restyle(e)}if(this.spd&&this.rpm||(this.load(),this.make()),!this.spd||!this.rpm)return;let a=performance.now(),o=a-this.tDraw;if(o<Jm(this.lowT)-1)return;let s=Math.min(.25,o/1e3);this.tDraw=a;let c=1-Math.exp(-s*14);this.ds+=(i-this.ds)*c,this.dr+=(Math.max(0,t)/100-this.dr)*c,Math.abs(this.ds-i)<.12&&(this.ds=i),(Math.abs(this.ds-this.shownS)>=.25||this.shownS===-99)&&(this.shownS=this.ds,this.spd.value=this.ds),(Math.abs(this.dr-this.shownR)>=.04||this.shownR===-99)&&(this.shownR=this.dr,this.rpm.value=this.dr)}dispose(){this.dead=!0,this.ro?.disconnect(),this.spd?.destroy(),this.rpm?.destroy()}};function ih(e,t){if(e.length<3)return e;let n=Array(e.length).fill(!1);n[0]=!0,n[e.length-1]=!0;let r=[[0,e.length-1]];for(;r.length;){let[i,a]=r.pop(),o=-1,s=t;for(let t=i+1;t<a;t++){let n=lh(e[t].x,e[t].y,e[i],e[a]);n>s&&(s=n,o=t)}o>=0&&(n[o]=!0,r.push([i,o],[o,a]))}return e.filter((e,t)=>n[t])}function ah(e){let t=e.line,n=t.src??Array.from(t.lut.s,(e,n)=>({x:t.lut.x[n],y:t.lut.y[n]}));return{pts:t.src?n:ih(n,.5),w:_t(e,0,1)+_t(e,0,-1),median:!!e.furniture.median}}var oh=new WeakMap,sh=e=>{let t=oh.get(e);return t||(t={strips:[...e.edges.values()].map(ah),pads:e.pads.filter(e=>e.kind!==`forecourt`).map(Ct)},oh.set(e,t)),t},ch=class{cv;ctx;size=0;zoom=.3;seg=0;last=0;constructor(e){this.cv=e,this.ctx=e.getContext(`2d`)}fit(){let e=this.cv.clientWidth||150,t=Math.min(2,window.devicePixelRatio||1),n=Math.round(e*t);n!==this.cv.width&&(this.cv.width=n,this.cv.height=n),this.size=e}draw(e,t){if(t-this.last<66)return;this.last=t,this.size||this.fit();let n=this.size,r=this.cv.width/n,i=this.ctx,a=e.close?1.7:.55;this.zoom+=(a-this.zoom)*.2;let o=this.zoom;i.setTransform(r,0,0,r,0,0),i.clearRect(0,0,n,n),i.save(),i.beginPath(),i.arc(n/2,n/2,n/2-1,0,Math.PI*2),i.clip(),i.fillStyle=`#26301f`,i.fillRect(0,0,n,n);let s=n/2,c=n*.62,l=Math.sin(e.th),u=Math.cos(e.th);i.translate(s,c),i.transform(o*l,-o*u,-o*u,-o*l,0,0),i.translate(-e.x,-e.y),i.lineCap=`round`,i.lineJoin=`round`;let d=1/o,f=(e,t,n)=>{i.strokeStyle=n,i.lineWidth=Math.max(t,3*d),i.beginPath(),e.forEach((e,t)=>t?i.lineTo(e.x,e.y):i.moveTo(e.x,e.y)),i.stroke()},{strips:p,pads:m}=sh(e.world);for(let e of p)f(e.pts,e.w+2*d,`#0d1117`);for(let e of m)i.fillStyle=`#3a4150`,i.beginPath(),e.forEach((e,t)=>t?i.lineTo(e.x,e.y):i.moveTo(e.x,e.y)),i.fill();for(let e of p)f(e.pts,e.w,`#586070`);for(let e of p)e.median&&f(e.pts,.8*Math.max(1,2*d),`#c9a227`);if(e.path&&e.path.length>1){let t=e.path,n=n=>lh(e.x,e.y,t[n],t[n+1]);if(this.seg>=t.length-1||n(this.seg)>80){let e=0,r=1/0;for(let i=0;i<t.length-1;i++){let t=n(i);t<r&&(r=t,e=i)}this.seg=e}for(let e=this.seg+1;e<Math.min(t.length-1,this.seg+6);e++)n(e)<n(this.seg)&&(this.seg=e);let r=[{x:e.x,y:e.y},...t.slice(this.seg+1)];e.target&&r.push(e.target),f(r,5.5*d,`#06222a`),f(r,3.2*d,`#3fe0ff`)}else if(e.target){let t=[{x:e.x,y:e.y},e.target];f(t,5.5*d,`#06222a`),f(t,3.2*d,`#3fe0ff`)}if(i.restore(),e.target){let t=e.target.x-e.x,r=e.target.y-e.y,i=o*(t*l-r*u),a=-o*(t*u+r*l),d=n/2-12,f=s+i-n/2,p=c+a-n/2,m=Math.hypot(f,p),h=m>d;h&&(f*=d/m,p*=d/m),this.pin(n/2+f,n/2+p,h)}i.save(),i.translate(s,c),i.fillStyle=`#ffd23f`,i.strokeStyle=`#101820`,i.lineWidth=2,i.lineJoin=`round`,i.beginPath(),i.moveTo(0,-11),i.lineTo(8,9),i.lineTo(0,4.5),i.lineTo(-8,9),i.closePath(),i.fill(),i.stroke(),i.restore();let h=-Math.cos(e.th),g=-Math.sin(e.th),_=n/2-9;i.fillStyle=`rgba(10,16,26,.8)`,i.beginPath(),i.arc(n/2+h*_,n/2+g*_,8,0,Math.PI*2),i.fill(),i.fillStyle=`#fff`,i.font=`700 10px Trebuchet MS, system-ui, sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(`N`,n/2+h*_,n/2+g*_+.5)}pin(e,t,n){let r=this.ctx;r.save(),r.translate(e,t),r.fillStyle=`#e63946`,r.strokeStyle=`#fff`,r.lineWidth=2,n?(r.beginPath(),r.arc(0,0,6,0,Math.PI*2),r.fill(),r.stroke()):(r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-11,-12,-8,-21,0,-21),r.bezierCurveTo(8,-21,11,-12,0,0),r.fill(),r.stroke(),r.fillStyle=`#fff`,r.beginPath(),r.arc(0,-13,3.2,0,Math.PI*2),r.fill()),r.restore()}};function lh(e,t,n,r){let i=r.x-n.x,a=r.y-n.y,o=i*i+a*a,s=o?Math.max(0,Math.min(1,((e-n.x)*i+(t-n.y)*a)/o)):0;return Math.hypot(e-(n.x+s*i),t-(n.y+s*a))}var uh=130,dh=class{el;rim;out;deg=0;vel=0;drag=null;raf=0;constructor(e,t,n){this.el=e,this.rim=t,this.out=n,e.addEventListener(`pointerdown`,t=>{t.preventDefault(),e.setPointerCapture?.(t.pointerId),cancelAnimationFrame(this.raf),this.drag={id:t.pointerId,last:this.angleOf(t)},e.classList.add(`down`)}),e.addEventListener(`pointermove`,e=>{if(!this.drag||e.pointerId!==this.drag.id)return;let t=this.angleOf(e),n=t-this.drag.last;n>180?n-=360:n<-180&&(n+=360),this.drag.last=t,this.deg=Math.max(-130,Math.min(uh,this.deg+n)),this.apply()});let r=e=>{this.drag&&e.pointerId===this.drag.id&&this.release()};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,r),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`blur`,()=>this.release())}angleOf(e){let t=this.el.getBoundingClientRect();return Math.atan2(e.clientY-(t.top+t.height/2),e.clientX-(t.left+t.width/2))*180/Math.PI}apply(){this.rim.style.transform=`rotate(${this.deg.toFixed(1)}deg)`,this.out(-this.deg/uh)}release(){if(!this.drag&&Math.abs(this.deg)<.01)return;this.drag=null,this.el.classList.remove(`down`),this.vel=0;let e=performance.now(),t=n=>{let r=Math.min(.05,(n-e)/1e3);e=n,this.vel+=(-this.deg*260-this.vel*24)*r,this.deg+=this.vel*r,Math.abs(this.deg)<.4&&Math.abs(this.vel)<8?(this.deg=0,this.apply()):(this.apply(),this.raf=requestAnimationFrame(t))};this.raf=requestAnimationFrame(t)}reset(){cancelAnimationFrame(this.raf),this.drag=null,this.deg=0,this.vel=0,this.el.classList.remove(`down`),this.apply()}},fh=()=>`<svg viewBox="0 0 200 200" aria-hidden="true">
  <circle cx="100" cy="100" r="92" class="w-rim"/><circle cx="100" cy="100" r="76" class="w-in"/>
  <path d="M24 100H176M100 100V176" class="w-spoke"/><circle cx="100" cy="100" r="22" class="w-hub"/>
  <path d="M92 10h16l-8 14z" class="w-mark"/></svg>`,q=e=>(e<0?`-₹`:`₹`)+Math.abs(Math.round(e)).toLocaleString(`en-IN`),ph=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),mh=e=>`★`.repeat(e)+`☆`.repeat(Math.max(0,3-e)),hh=class{h;onBind;root;hud;screen;toasts;radio;comboEl;timers=[];lastCombo=-1;shaveUntil=0;flashShave(e){this.shaveUntil=performance.now()+1300;let t=this.comboEl.querySelector(`#h-shave`);t&&(t.textContent=e),this.comboEl.classList.remove(`pop`),this.comboEl.offsetWidth,this.comboEl.classList.add(`pop`)}radioT=0;lastAssist=``;site=!1;road=null;world=St();place(e){return this.world.places.get(e)??{name:e,town:e}}portal=!1;touch=!1;canTilt=!1;hasPad=!1;cfg={steerMode:`buttons`,sens:1,gfx:`auto`,fav:`air`,helpSeen:!1,volume:1,tod:`clock`,dockTipSeen:!1,perf:!1};gauge;map;wheel;loadP=null;tiltSeen=0;constructor(e,t,n){this.h=t,this.onBind=n,this.root=e,e.innerHTML=`
      <div class="hud hidden" id="hud">
        <div class="hud-top">
          <div class="hud-slot" id="hud-top-left" data-slot="top-left">
            <div class="glass chip" id="h-clock"><b id="h-time">Mon 06:00</b><span id="h-due"></span></div>
            <div class="glass chip ap hidden" id="h-ap"><b>AUTOPILOT</b><span>ON</span><span id="h-ap-allow"></span></div>
            <div class="glass chip cam hidden" id="h-cam"><b>CINEMATIC</b><span id="h-shot"></span></div>
            <div class="glass chip load st-empty" id="h-load"><small id="h-load-st">Empty</small><b id="h-load-txt"></b></div>
            <div class="glass chip" id="h-kist"><small>Kist</small><b id="h-kist-amt">&#8377;0</b><span id="h-kist-days"></span></div>
          </div>
          <div class="hud-slot" id="hud-top-center" data-slot="top-center">
            <div class="loadscene glass hidden" id="h-loadscene"><div class="ls-t" id="h-ls-t">Loading</div><div class="ls-sub" id="h-ls-sub"></div><div class="bar"><i id="h-ls-bar"></i></div><button class="btn small" id="h-ls-skip">Skip</button></div>
            <div class="hint glass" id="h-hint"></div>
            <div class="rearlabel hidden" id="h-rear">REAR VIEW</div>
            <div class="assist glass hidden" id="assist"></div>
            <div class="radio hidden" id="radio"><div class="face" id="r-face">MJ</div><div><b id="r-who">Munshi ji</b><span id="r-txt"></span><div id="r-en"></div></div></div>
          </div>
          <div class="hud-slot" id="hud-top-right" data-slot="top-right">
            <div class="hud-slot hud-btns" id="hud-buttons" data-slot="buttons">
              <button class="hbtn auto" id="h-auto" aria-label="Autopilot" title="Autopilot (T)">AUTO</button>
              <button class="hbtn" id="h-help" aria-label="Controls" title="Controls (?)">?</button>
              <div class="tbtn cam" id="t-cam" role="button" aria-label="Change camera">CAM</div><div class="tbtn pause" id="t-pause" role="button" aria-label="Pause">II</div>
              <div class="tbtn rear" id="t-rear" role="button" aria-label="Rear view"><svg viewBox="0 0 32 22" width="22" height="15" aria-hidden="true"><rect x="3" y="2" width="26" height="12" rx="4" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M7 11 L13 6 L18 10 L22 7 L26 11" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M16 14 V20 M11 20 H21" stroke="#fff" stroke-width="2.5"/></svg><small>REAR</small></div>
            </div>
            <div class="minimap glass" id="minimap"><canvas id="h-map"></canvas></div>
          </div>
        </div>
        <div class="perf glass hidden" id="h-perf" data-slot="perf" aria-hidden="true"></div>
        <div class="combo" id="h-combo"><b id="h-mult">x1.2</b><span id="h-shave">COMBO</span><div class="meter"><i id="h-meter"></i></div></div>
        <div class="hud-strip hud-slot" id="h-strip" data-slot="bottom-center">
          <span class="hbeam hidden" id="h-beam" aria-label="High beam flash"><svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true"><path d="M3 6h5a4 4 0 0 1 0 8H3z" fill="#7dd3fc"/><path d="M12 4l12-2M12 10l13 0M12 16l12 2" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/></svg><b>HIGH BEAM</b></span>
          <div class="hornstrip" id="h-horns">${ys.map(e=>`<span class="hchip" data-h="${e.id}"><b>${e.key}</b>${e.short}</span>`).join(``)}</div>
        </div>
        <div class="gauge-wrap">
          <div class="ind-row" id="h-inds" role="group" aria-label="Indicators">
            <div class="indb il" id="h-indl" data-ind="left" role="button" aria-label="Left indicator (hold for hazard lights)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 4 3 12l10 8v-5h8V9h-8z"/></svg></div>
            <div class="indb ih" id="h-indh" data-ind="hazard" role="button" aria-label="Hazard lights"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 1.5 21h21zm0 5.2 6.2 10.8H5.8z"/><path d="M11 11h2v4h-2zm0 5h2v2h-2z"/></svg></div>
            <div class="indb ir" id="h-indr" data-ind="right" role="button" aria-label="Right indicator (hold for hazard lights)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m11 4 10 8-10 8v-5H3V9h8z"/></svg></div>
          </div>
          ${nh()}
        </div>
      </div>
      <div class="touch" id="touch">
        <div class="tbtn left" data-a="left" role="button" aria-label="Steer left">&#9664;</div><div class="tbtn right" data-a="right" role="button" aria-label="Steer right">&#9654;</div>
        <div class="wheel" id="t-wheel"><div class="wheel-rim" id="t-wheel-rim">${fh()}</div></div>
        <div class="tilt" id="t-tilt"><div class="tilt-bar"><i id="t-tilt-i"></i></div><div class="tbtn tilt-cal" id="t-cal">Reset<br>tilt</div></div>
        <div class="tbtn brake" data-a="brake" role="button" aria-label="Brake and reverse"><span>BRAKE<br>REV</span></div><div class="tbtn gas" data-a="gas" role="button" aria-label="Gas"><span>GAS</span></div>
        <div class="hpicker hidden" id="h-picker">${ys.map(e=>`<button class="hp" data-h="${e.id}"><b>${e.key}</b>${e.short}</button>`).join(``)}</div>
        <div class="tbtn horn" data-a="horn" role="button" aria-label="Horn (hold to honk)">HORN</div><div class="tbtn hornpick" id="t-hornpick" role="button" aria-label="Choose a horn"><span>&#9835;</span><small>HORNS</small></div><div class="tbtn dip" data-a="dip" role="button" aria-label="Dipper: flash the high beam">DIP</div><div class="tbtn hand" data-a="hand" role="button" aria-label="Handbrake">HAND<br>BRAKE</div>
      </div>
      <div class="sp-badge hidden" id="sp-badge"><b>DEMO <small>your save is safe</small></b><span id="sp-info"></span>
        <span class="sp-speed" id="sp-speed"><button data-sp="1" aria-label="Speed 1x">1x</button><button data-sp="2" aria-label="Speed 2x">2x</button><button data-sp="4" aria-label="Speed 4x">4x</button></span>
        <button class="sp-stop" id="sp-stop" aria-label="Exit the demo and go back to the title">Exit demo</button></div>
      <div class="flash" id="flash"></div>
      <div class="glass chip wclock hidden" id="wclock" title="Game clock"><b id="wclock-t">Mon 11:30</b></div>
      <div id="screen"></div>
      <div class="toasts" id="toasts" role="status" aria-live="polite"></div>
      <div class="fade" id="fade"></div>
`,this.hud=e.querySelector(`#hud`),this.screen=e.querySelector(`#screen`),this.toasts=e.querySelector(`#toasts`),this.radio=e.querySelector(`#radio`),this.comboEl=e.querySelector(`#h-combo`),this.gauge=new rh(e),this.map=new ch(e.querySelector(`#h-map`)),this.wheel=new dh(e.querySelector(`#t-wheel`),e.querySelector(`#t-wheel-rim`),e=>this.h.wheel(e)),e.querySelectorAll(`.tbtn[data-a]`).forEach(e=>this.onBind(e,e.dataset.a)),e.querySelector(`#h-help`).addEventListener(`click`,e=>{e.currentTarget.blur(),this.h.help()}),e.querySelector(`#h-auto`).addEventListener(`click`,e=>{e.currentTarget.blur(),this.h.autopilot()}),e.querySelector(`#sp-stop`).addEventListener(`click`,()=>this.h.spStop()),e.querySelectorAll(`#sp-speed button`).forEach(e=>e.addEventListener(`click`,()=>this.h.spSpeed(Number(e.dataset.sp)))),e.querySelector(`#h-ls-skip`).addEventListener(`click`,()=>this.h.skipLoad()),e.querySelectorAll(`[data-ind]`).forEach(e=>this.bindInd(e));let r=e.querySelector(`#h-picker`);r.querySelectorAll(`.hp`).forEach(e=>e.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),r.classList.add(`hidden`),this.h.hornPick(e.dataset.h)})),e.querySelector(`#t-hornpick`).addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),r.classList.contains(`hidden`)?this.hornPicker(this.cfg.fav):r.classList.add(`hidden`)}),window.addEventListener(`pointerdown`,e=>{r.classList.contains(`hidden`)||r.contains(e.target)||e.target.closest?.(`#t-hornpick`)||r.contains(e.target)||r.classList.add(`hidden`)},!0),e.querySelector(`#t-rear`).addEventListener(`pointerdown`,()=>this.h.rear()),e.querySelector(`#t-cam`).addEventListener(`pointerdown`,()=>this.h.camera()),e.querySelector(`#t-pause`).addEventListener(`pointerdown`,()=>this.h.pause()),e.querySelector(`#t-cal`).addEventListener(`pointerdown`,()=>this.h.calibrateTilt()),window.addEventListener(`resize`,()=>this.map.fit()),this.setTouchVisible(!1),this.applySteerMode()}q(e){return this.root.querySelector(e)}textCache=new Map;text(e,t){this.textCache.get(e)!==t&&(this.textCache.set(e,t),this.q(e).textContent=t)}beamUntil=0;beamSeen=!1;setBeam(e){let t=performance.now();e&&(this.beamUntil=t+350);let n=t<this.beamUntil;n!==this.beamSeen&&(this.beamSeen=n,this.q(`#h-beam`).classList.toggle(`hidden`,!n),this.q(`#h-strip`).classList.toggle(`beam`,n))}clearSay(){this.radio.classList.add(`hidden`),this.radioT=0}setHudInert(e){this.hud.inert=e,this.q(`#touch`).inert=e}setScale(e){this.root.style.setProperty(`--ui-scale`,e.toFixed(3))}guard(e=450){this.root.classList.add(`swallow`),window.setTimeout(()=>this.root.classList.remove(`swallow`),e)}slot(e){return e===`touch-extra`?this.q(`#touch`):this.q(`[data-slot="${e}"]`)}addToSlot(e,t,n=50){t.style.order=String(n),this.slot(e).appendChild(t)}bindInd(e){let t=0,n=!1;e.addEventListener(`pointerdown`,r=>{r.preventDefault(),n=!1,e.classList.add(`down`),e.dataset.ind!==`hazard`&&(t=window.setTimeout(()=>{n=!0,this.h.indicator(`hazard`)},350))});let r=r=>{clearTimeout(t),e.classList.remove(`down`),r&&!n&&this.h.indicator(e.dataset.ind)};e.addEventListener(`pointerup`,()=>r(!0)),e.addEventListener(`pointercancel`,()=>r(!1)),e.addEventListener(`pointerleave`,()=>r(!1)),e.addEventListener(`contextmenu`,e=>e.preventDefault())}hornPicker(e){let t=this.q(`#h-picker`);t.classList.remove(`hidden`),t.querySelectorAll(`.hp`).forEach(t=>t.classList.toggle(`fav`,t.dataset.h===e))}setRear(e){this.q(`#h-rear`).classList.toggle(`hidden`,!e),this.q(`#t-rear`).classList.toggle(`lit`,e)}setAuto(e){this.q(`#h-ap`).classList.toggle(`hidden`,!e),this.q(`#h-auto`).classList.toggle(`lit`,e)}setSelfplay(e){this.q(`#sp-badge`).classList.toggle(`hidden`,!e),document.body.classList.toggle(`selfplay`,e)}setSpInfo(e){let t=this.q(`#sp-info`);t.textContent!==e&&(t.textContent=e)}setSpSpeed(e){this.root.querySelectorAll(`#sp-speed button`).forEach(t=>t.classList.toggle(`on`,Number(t.dataset.sp)===e))}shotSeen=null;setShot(e){e!==this.shotSeen&&(this.shotSeen=e,this.q(`#h-cam`).classList.toggle(`hidden`,e===null),this.q(`#h-shot`).textContent=e??``,document.body.classList.toggle(`cine`,e!==null))}hornSeen=``;indSeen=``;hornShowUntil=0;camSeen=-1;setHorn(e,t){let n=(e??`-`)+t;n!==this.hornSeen&&((e||this.hornSeen!==``)&&(this.hornShowUntil=performance.now()+(e?2600:1800)),this.hornSeen=n,this.root.querySelectorAll(`#h-horns .hchip`).forEach(n=>{n.classList.toggle(`on`,n.dataset.h===e),n.classList.toggle(`fav`,n.dataset.h===t)}))}setInd(e,t,n){let r=`${+e}${+t}${+n}`;r!==this.indSeen&&(this.indSeen=r,this.q(`#h-indl`).classList.toggle(`lit`,e),this.q(`#h-indr`).classList.toggle(`lit`,t),this.q(`#h-strip`).classList.toggle(`sig`,n),this.q(`#h-indh`).classList.toggle(`lit`,e&&t),this.q(`#h-inds`).classList.toggle(`armed`,n))}setTouchVisible(e){this.q(`#touch`).classList.toggle(`hidden`,!e),e||this.wheel.reset()}showHud(e){this.hud.classList.toggle(`hidden`,!e),e&&this.map.fit()}applySteerMode(){let e=this.q(`#touch`);e.classList.remove(`steer-buttons`,`steer-wheel`,`steer-tilt`),e.classList.add(`steer-`+this.cfg.steerMode),this.wheel.reset()}setHold(e){let t=this.root.querySelector(`#hold`);e?t||(t=document.createElement(`div`),t.id=`hold`,t.className=`hold`,t.setAttribute(`role`,`status`),t.innerHTML=`<span>Loading your truck and the yard...</span><div class="hbar"><i></i></div>`,this.root.appendChild(t),this.loadP!==null&&(t.querySelector(`i`).style.width=Math.round(this.loadP*100)+`%`)):t?.remove()}setLoading(e){this.loadP=e===null?null:Math.max(0,Math.min(1,e));let t=this.root.querySelector(`#hold i`);t&&this.loadP!==null&&(t.style.width=Math.round(this.loadP*100)+`%`);let n=this.root.querySelector(`#t-loading`);n&&(n.classList.toggle(`off`,this.loadP===null),n.querySelector(`i`).style.width=Math.round((this.loadP??0)*100)+`%`)}setTilt(e){Math.abs(e-this.tiltSeen)>.01&&(this.tiltSeen=e,this.q(`#t-tilt-i`).style.transform=`translateX(${(-e*50).toFixed(1)}%)`)}update(e,t=1/60){this.gauge.update(e.kmh,e.rpm,e.gear,{dark:e.dark,odo:e.odo,trip:e.trip,low:e.low,vmax:e.speedMax}),e.cam!==void 0&&e.cam!==this.camSeen&&(this.camSeen=e.cam,document.body.classList.toggle(`cam-cab`,e.cam===3)),this.q(`#h-strip`).classList.toggle(`horns-on`,performance.now()<this.hornShowUntil),this.q(`#h-fuel`).style.width=Math.round(e.fuel*100)+`%`,this.q(`#h-fuel-row`).classList.toggle(`low`,e.lowFuel||e.fuel<.15);let n=Math.max(0,1-e.dmg);this.q(`#h-dmg`).style.width=Math.round(n*100)+`%`,this.q(`#h-dmg-row`).classList.toggle(`low`,n<.3),this.q(`#h-cargo-wrap`).classList.toggle(`hidden`,!e.fragile),this.q(`#h-cargo`).style.width=Math.round(Math.max(0,e.cargo)*100)+`%`;let r=this.q(`#h-load`),i=`glass chip load st-`+e.load.state;r.className!==i&&(r.className=i),this.text(`#h-load-st`,e.load.state===`loaded`?`Loaded`:e.load.state===`empty`?`Empty`:e.load.state===`loading`?`Loading`:`Unloading`),this.text(`#h-load-txt`,e.load.text);let a=this.q(`#h-loadscene`),o=e.load.state===`loading`||e.load.state===`unloading`;a.classList.toggle(`hidden`,!o),o&&(this.text(`#h-ls-t`,(e.load.state===`loading`?`Loading `:`Unloading `)+e.load.text),this.text(`#h-ls-sub`,this.touch?`Tap Skip, palledar jaldi karenge.`:`Space ya Skip dabao, palledar jaldi karenge.`),this.q(`#h-ls-bar`).style.width=Math.round(e.load.prog*100)+`%`),this.text(`#h-time`,e.clock),this.q(`#h-due`),this.text(`#h-due`,e.late?`LATE`:`${Math.max(0,Math.ceil(e.due))} min left`),this.text(`#h-ap-allow`,e.allow>=.5?`+${Math.round(e.allow)} min allowance`:`Munshi adds time`),this.q(`#h-clock`).classList.toggle(`late`,e.late||e.due<5),this.text(`#h-kist-amt`,q(e.kistDue)),this.text(`#h-kist-days`,e.daysLeft<=0?`due now`:`${e.daysLeft} load${e.daysLeft===1?``:`s`} left`),this.text(`#h-hint`,e.hint),this.q(`#h-hint`).classList.toggle(`hidden`,!e.hint),this.comboEl.classList.toggle(`show`,e.comboIdx>0),e.comboIdx>0&&(this.q(`#h-mult`).textContent=`x`+e.comboMult,this.q(`#h-meter`).style.width=Math.round(e.comboMeter*100)+`%`,this.shaveUntil&&performance.now()>this.shaveUntil&&(this.shaveUntil=0,this.q(`#h-shave`).textContent=`COMBO`)),this.lastCombo;let s=this.q(`#assist`);s.classList.toggle(`hidden`,!e.assist),e.assist&&e.assist!==this.lastAssist&&(s.innerHTML=e.assist,this.lastAssist=e.assist),e.map&&this.map.draw(e.map,performance.now()),this.radioT-=t,this.radioT<0&&this.radio.classList.add(`hidden`)}confirm(e,t,n,r=!0){this.root.querySelector(`#confirm`)?.remove();let i=document.createElement(`div`);i.id=`confirm`,i.className=`confirm`,i.innerHTML=`<div class="panel"><p>${ph(e)}</p><div class="row center"><button class="btn ${r?`danger`:`go`}" id="c-yes">${ph(t)}</button><button class="btn primary" id="c-no">Cancel</button></div></div>`,i.addEventListener(`pointerdown`,e=>{e.target===i&&(e.preventDefault(),a())});let a=()=>{i.remove(),document.removeEventListener(`keydown`,o,!0)},o=e=>{e.key===`Escape`&&(e.stopPropagation(),a())};document.addEventListener(`keydown`,o,!0),i.querySelector(`#c-yes`).addEventListener(`click`,()=>{a(),n()}),i.querySelector(`#c-no`).addEventListener(`click`,a),this.root.appendChild(i),i.querySelector(`#c-no`).focus()}toast(e,t=``,n=!1,r=0){let i=document.createElement(`div`);i.className=`toast `+t+(n?` big`:``),i.textContent=e;let a=r||Math.min(6500,Math.max(1700,1300+e.length*55));for(i.style.animationDuration=(a/1e3).toFixed(2)+`s`,t.includes(`coach`)&&(i.style.pointerEvents=`auto`,i.addEventListener(`pointerdown`,()=>i.remove())),this.toasts.appendChild(i),setTimeout(()=>i.remove(),a);this.toasts.children.length>(this.root.clientHeight<=500?2:3);)this.toasts.firstElementChild.remove()}say(e){this.q(`#r-who`).textContent=e.who===`mike`?`Munshi ji, Jaggi & Sons`:`Biji`,this.q(`#r-face`).textContent=e.who===`mike`?`MJ`:`B`,this.radio.classList.toggle(`biji`,e.who===`biji`),this.q(`#r-txt`).textContent=e.text,this.q(`#r-en`).textContent=e.en?`(`+e.en+`)`:``,this.radio.classList.remove(`hidden`),this.radioT=e.en?6.5:5}flash(){let e=this.q(`#flash`);e.classList.remove(`on`),e.offsetWidth,e.classList.add(`on`)}fade(e){this.q(`#fade`).classList.toggle(`on`,e)}setWorldClock(e){this.q(`#wclock`).classList.toggle(`hidden`,e===null),e!==null&&(this.q(`#wclock-t`).textContent=e)}clearScreen(){this.timers.forEach(e=>clearTimeout(e)),this.timers=[],this.screen.innerHTML=``}panel(e,t=``){this.clearScreen();let n=document.createElement(`div`);return n.className=`screen `+t,n.innerHTML=e,this.screen.appendChild(n),n}bind(e,t){e.querySelectorAll(`[data-do]`).forEach(e=>e.addEventListener(`click`,()=>{t[e.dataset.do]?.()}))}title(e,t){let n=this.site?`<a class="link" href="../">&larr; All games</a>`:``,r=this.touch?`Left thumb steers, right thumb drives (GAS and BRAKE). Tap ? during a drive for every control.`:`W/S or arrows to drive, A/D to steer, hold S to reverse, H horn, Space handbrake. Press ? for every control.`,i=this.panel(`${n}<div class="panel title-art" style="max-width:460px">
      <h1>Desi Trucker</h1><div style="font-size:24px;font-weight:900;margin-top:-6px">Pindan Wale</div>
      <p class="tagline">Pick your truck. Haul the load down GT Road. Shave past the traffic. Back it into the bay. Chalo, Pindan Wale!</p>
      <div class="loading off" id="t-loading"><span>Loading truck models...</span><div class="bar"><i></i></div></div>
      <div class="btns">
        <button class="btn primary" data-do="play" id="b-play">${t?`Continue your load`:`Play`}${t?`<small>from your last checkpoint</small>`:``}</button>
        ${t?`<button class="btn" data-do="board">Load board</button>`:``}
        <button class="btn" data-do="garage" id="b-garage">Garage</button>
        <button class="btn" data-do="settings" id="b-settings">Settings</button>
        <button class="btn" data-do="help" id="b-help">Controls</button>
        <button class="btn" data-do="credits" id="b-credits">Credits</button>
      </div>
      ${this.road?`<button class="btn demo" data-do="road" id="b-road"><span>${this.road===`punjab`?`Back to the first road`:`New: drive to Amritsar`}</span><small>${this.road===`punjab`?`Ludhiana, Khanna and Phagwara. Your progress there is waiting.`:`Ludhiana to Amritsar, over the Sutlej and the Beas. It has its own separate save.`}</small></button>`:``}
      <button class="btn demo" data-do="watch" id="b-watch"><span>Watch a demo run</span><small>The game plays itself on a separate practice save. Your own save is not touched.</small></button>
      <p class="sub" style="margin-top:12px">${r}</p>
      <p class="sub">Truck loan left: ${q(e.loan)}. Kists paid on time in a row: ${e.streak}.</p>
    </div>`,`left`);this.bind(i,{play:()=>this.h.play(),board:()=>this.h.board(),watch:()=>this.h.watch(),garage:()=>this.h.garage(),settings:()=>this.h.settings(),credits:()=>this.h.credits(),help:()=>this.h.help(),road:()=>this.h.road()}),this.setLoading(this.loadP)}settingsScreen(e){let t=(e,t,n)=>`<div class="seg" data-key="${e}">${n.map(([n,r])=>`<button class="${n===t?`on`:``}" data-v="${n}" id="s-${e}-${n}">${r}</button>`).join(``)}</div>`,n=this.cfg,r=[[`buttons`,`Buttons`],[`wheel`,`Wheel`]];(this.canTilt||n.steerMode===`tilt`)&&r.push([`tilt`,`Tilt`]);let i=this.touch||this.hasPad?`<div class="set-row"><label>Steering sensitivity <b id="s-sens-v">${n.sens.toFixed(2)}</b></label><input type="range" id="s-sens" min="0.5" max="1.5" step="0.05" value="${n.sens}" aria-label="Steering sensitivity"></div>`:``,a=(this.touch?`<div class="set-row"><label>Steering (touch)</label>${t(`steerMode`,n.steerMode,r)}</div>
      <p class="sub hidden" id="s-note"></p>
      <div class="set-row" id="s-cal-row"><label>Tilt neutral</label><button class="btn small" id="s-cal">Calibrate here</button></div>`:``)+i,o=this.panel(`<div class="panel settings" style="max-width:560px"><h2>Settings</h2>
      ${a}
      <div class="set-row"><label>Graphics</label>${t(`gfx`,n.gfx,[[`auto`,`Auto`],[`high`,`High`],[`low`,`Low`]])}</div>
      <div class="set-row"><label>Time of day</label>${t(`tod`,n.tod,[[`clock`,`Follow clock`],[`day`,`Always day`],[`night`,`Always night`]])}</div>
      <div class="set-row"><label>Performance meter<small class="sub-inline">FPS, CPU, GPU and memory on the game screen (F3).</small></label>${t(`perf`,n.perf?`on`:`off`,[[`off`,`Off`],[`on`,`On`]])}</div>
      <div class="set-row"><label>Volume <b id="s-vol-v">${e.mute?`muted`:Math.round(n.volume*100)+`%`}</b></label><input type="range" id="s-vol" min="0" max="1" step="0.05" value="${n.volume}" aria-label="Volume"><button class="btn small ${e.mute?`danger`:``}" id="s-mute" aria-pressed="${e.mute}">${e.mute?`Sound off`:`Sound on`}</button></div>
      <div class="set-row"><label>Progress<small class="sub-inline">Wipes your cash, loan, unlocks and the load in progress.</small></label><button class="btn small danger" id="s-reset">Reset progress</button></div>
      <div class="row end sticky-foot"><button class="btn go" id="b-settings-back" data-do="back">Back</button></div>
    </div>`),s=o.querySelector(`#s-note`),c=o.querySelector(`#s-cal-row`),l=()=>c?.classList.toggle(`hidden`,this.cfg.steerMode!==`tilt`);l();let u=(e,t)=>o.querySelectorAll(`.seg[data-key="${e}"] button`).forEach(e=>e.classList.toggle(`on`,e.dataset.v===t));o.querySelectorAll(`.seg button`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.parentElement.dataset.key,n=e.dataset.v;t===`steerMode`?(s?.classList.add(`hidden`),this.h.setSteerMode(n).then(e=>{u(`steerMode`,e),l(),this.applySteerMode(),e!==n&&s&&(s.textContent=`Tilt is not available on this device or was not allowed. Using buttons.`,s.classList.remove(`hidden`))})):t===`gfx`?(u(`gfx`,n),this.h.setSettings({gfx:n})):t===`tod`?(u(`tod`,n),this.h.setSettings({tod:n})):t===`perf`&&(u(`perf`,n),this.h.setSettings({perf:n===`on`}))}));let d=()=>{o.querySelector(`#s-vol-v`).textContent=e.mute?`muted`:Math.round(this.cfg.volume*100)+`%`};o.querySelector(`#s-sens`)?.addEventListener(`input`,e=>{let t=Number(e.target.value);o.querySelector(`#s-sens-v`).textContent=t.toFixed(2),this.h.setSettings({sens:t})});let f=o.querySelector(`#s-vol`);f.addEventListener(`input`,()=>{let e=Number(f.value);this.h.setSettings({volume:e}),d()});let p=o.querySelector(`#s-mute`);p.addEventListener(`click`,()=>{this.h.mute();let t=e.mute;p.textContent=t?`Sound off`:`Sound on`,p.classList.toggle(`danger`,t),p.setAttribute(`aria-pressed`,String(t)),d()}),o.querySelector(`#s-cal`)?.addEventListener(`click`,()=>this.h.calibrateTilt()),o.querySelector(`#s-reset`).addEventListener(`click`,()=>this.h.resetProgress()),this.bind(o,{back:()=>this.h.closeOverlay()})}credits(e){let t=this.panel(`<div class="panel credits" style="max-width:640px"><h2>Credits</h2>
      <p class="sub">Desi Trucker is built on open assets. Thank you to every artist and library author below. Tap a group to open it, tap a name to visit its source.</p>
      <div class="credits-body" id="credits-body"><p class="sub">Loading...</p></div>
      <div class="row end" style="margin-top:10px"><button class="btn go" id="b-credits-back" data-do="back">Back</button></div></div>`);this.bind(t,{back:()=>this.h.closeOverlay()}),Gm(e).then(e=>{let n=t.querySelector(`#credits-body`);n&&(n.innerHTML=e)})}help(e,t){let n=this.panel(`<div class="panel help" style="max-width:760px"><h2>Controls</h2>
      <div class="seg help-tabs">${[[`keyboard`,`Keyboard`],[`touch`,`Touch`],[`gamepad`,`Gamepad`]].map(([t,n])=>`<button data-v="${t}" id="help-tab-${t}" class="${t===e?`on`:``}">${n}</button>`).join(``)}</div>
      <div class="ctl-body" id="help-body"></div>
      <div class="row end" style="margin-top:10px"><button class="btn go" id="b-help-close" data-do="back">Close</button></div></div>`),r=n.querySelector(`#help-body`),i=e=>{r.innerHTML=As(e,t),n.querySelectorAll(`.help-tabs button`).forEach(t=>t.classList.toggle(`on`,t.dataset.v===e))};n.querySelectorAll(`.help-tabs button`).forEach(e=>e.addEventListener(`click`,()=>i(e.dataset.v))),i(e),this.bind(n,{back:()=>this.h.closeOverlay()})}board(e,t,n,r,i){let a=Yf(e),o=e.cash>0?Math.min(1,e.cash/a):0,s=Qt.loadsPerWeek-e.loadsInWeek,c=t.map((t,n)=>{let r=this.place(t.dest),a=Math.max(1,Math.round(t.deadlineMin/(Zt.gameMinPerSec*60)));return`<button class="card" data-do="pick${n}" id="offer-${n}"><h3>${ph(t.cargoName)}</h3>
        <div class="pay">${q(t.base)}</div>
        <div class="meta"><b>${ph(Pt(gt(t.cargo,e.truckClass).kg))}</b> &middot; ${gt(t.cargo,e.truckClass).units} ${ph(gt(t.cargo,e.truckClass).unitsName)}<br>${ph(Xt(t.cargo,e.truckClass))}<br>To <b>${ph(r.name)}</b><br>Time limit <b>${t.deadlineMin} game min</b> <span class="real">(~${a} min real)</span><br><span class="tag ${t.risk.toLowerCase()}">${ph(t.risk)}</span> ${ph(i(t.dest))}</div></button>`}).join(``),l=n?`<div class="kist"><b>Next unlock:</b> ${ph(n.u.name)} &middot; ${n.short} Rang Points (RP) to go<div class="bar unlock" style="background:#ddd;height:10px"><i style="width:${Math.round(n.progress*100)}%"></i></div></div>`:``,u=e.week===1?` <span class="note">First week is lighter. From week 2 the kist is ${q(Qt.kist)}.</span>`:``,d=e.arrears>0?`<div class="warn">You are ${q(e.arrears)} behind on the kist${e.fees>0?` (includes `+q(e.fees)+` of late fees)`:``}. Upgrades are frozen until it is cleared. Whatever cash you have is taken at the end of the week.</div>`:``,f=e.cash<0?`you are ${q(-e.cash)} in debt: earn it back before the kist`:`you have ${q(e.cash)}`,p=e.totalLoads===0&&!e.active&&e.truckClass!==`tempo`?`<div class="kist tip"><b>First time?</b> The 18-wheeler is the hardest to back in. The ${ph(Lt.tempo.name)} is one piece, no trailer to hitch. <button class="btn small" data-do="tempo" id="b-tempo">Start with the ${ph(Lt.tempo.name)}</button></div>`:``,m=this.panel(`<div class="panel">
      <h2>Load board &middot; Jaggi &amp; Sons Transport Co.</h2>
      <p class="sub">${r?ph(r.text)+(r.en?` (`+ph(r.en)+`)`:``):`Ustaad, pick a load.`}</p>
      <div class="board-info"><div>
      <div class="kist${e.cash<0?` debt`:``}"><b>Kist</b><span class="long"> (EMI to Saini Motor Finance)</span> ${q(a)} &middot; ${s} load${s===1?``:`s`} left &middot; ${f}${u}
        <div class="bar"><i style="width:${Math.round(o*100)}%"></i></div>
        <small>Truck loan left ${q(e.loan)} &middot; kists paid on time in a row: ${e.streak}</small>${d}</div></div>
      <div>${p||l}</div></div>
      <div class="offers">${c}</div>
      <div class="row end" style="margin-top:10px"><button class="btn small" data-do="watch" id="b-watch2" title="Watch a demo run on a separate practice save">Watch a demo run</button><button class="btn small" data-do="garage">Garage</button><button class="btn small" data-do="title">Menu</button></div>
    </div>`),h={garage:()=>this.h.garage(),title:()=>this.h.resume(),watch:()=>this.h.watch(),tempo:()=>this.h.useTempo()};t.forEach((e,t)=>{h[`pick`+t]=()=>this.h.pick(t)}),this.bind(m,h)}payout(e,t,n,r,i,a,o,s,c={ended:``,next:``},l=!1){let u=t.failed?``:r.newBestPay?r.prevBestPay>0?`New best! Beat your old ${q(r.prevBestPay)} at ${ph(this.place(n.dest).town)}`:`New best!`:`Your best at ${ph(this.place(n.dest).town)}: ${q(r.prevBestPay)} ${mh(r.prevBestDock)} &middot; this run ${q(t.net)} (${q(t.net-r.prevBestPay)})`,d=Qt.loadsPerWeek-e.loadsInWeek,f=e.arrears,p;p=r.weekEnded&&r.kistMissed?`<b>Kist missed.</b> ${q(r.kistDue)} was due. ${r.kistPartial>0?`Munshi paid ${q(r.kistPartial)} from your cash and kept ${q(Qt.kistCushion)} for diesel. `:`There was no cash to take. `}${r.grace?`Grace week: no late fee this time, but you are ${q(f)} behind. `:`A late fee of ${q(r.lateFee)} was added, and you are ${q(f)} behind. `}Next week's kist is ${q(Yf(e))}. Upgrades stay frozen until you catch up.`:r.weekEnded?`<b>Kist paid:</b> ${q(r.kistPaid)} on time!${e.week===2?` Next week the kist is ${q(Qt.kist)} (week 1 was lighter).`:``}`:`<b>Kist:</b> ${d} load${d===1?``:`s`} left, then ${q(Yf(e))} is due.`;let m=e.cash<0?` &middot; <b>in debt ${q(-e.cash)}</b>: earn it back before the kist`:``,h=r.truckPaid?0:e.loan,g=this.panel(`<div class="panel payout" style="max-width:640px"><h2>${t.failed?`Truck wrecked`:`Delivered to `+ph(this.place(n.dest).name)}</h2>
      <p class="sub" id="p-load" style="margin:0 0 6px">${t.failed?`Load not delivered`:`Delivered: `+ph(wt(n,e.truckClass))}</p>
      <div class="cols"><div class="lines" id="lines"></div>
      <div id="after" class="hidden">
        <p class="sub" style="font-style:italic">${ph(s)}</p>
        <div class="stat-row"><span>${u}</span></div>
        <div class="kist${r.kistMissed?` warn-box`:``}${e.cash<0?` debt`:``}">${p} &middot; cash ${q(e.cash)}${m}
          <div class="bar"><i style="width:${Math.round((e.cash>0?Math.min(1,e.cash/Yf(e)):0)*100)}%"></i></div><small>Truck loan left ${q(h)}</small></div>
        ${c.ended?`<div class="stat-row"><span>Delivered ${ph(c.ended)} &middot; next dispatch ${ph(c.next)}</span></div>`:``}
        ${i?`<div class="kist"><b>+${t.rpGain} Rang Points (RP).</b> Next unlock: ${ph(i.u.name)} &middot; <b>${i.short} RP to go</b><div class="bar unlock" style="background:#ddd;height:10px"><i id="unl-fill" style="width:${l?Math.round(i.progress*100):0}%"></i></div></div>`:``}
        ${r.truckPaid?`<div class="kist" style="background:#fff2b3"><b>TRUCK HUNN APNA!</b> The loan is paid off: ${q(0)} left. A new tier starts with a bigger truck loan of ${q(e.loan)}, and the gold Sona Truck paint is waiting in the garage.</div>`:``}
        <div class="row center" style="margin-top:8px"><button class="btn go" data-do="next" id="b-next">Next load</button><button class="btn primary" data-do="again" id="b-again">Run it again</button>${t.failed||this.portal?``:`<button class="btn small" data-do="share" id="b-share">Share</button>`}<button class="btn small" data-do="garage">Garage</button><span class="share-msg" id="share-msg"></span></div>
      </div></div></div>`);this.bind(g,{next:()=>this.h.next(),again:()=>this.h.again(),share:()=>this.h.share(),garage:()=>this.h.garage()});let _=g.querySelector(`#lines`),v=(e,t,n=!1)=>{let r=document.createElement(`div`);r.className=`ln `+(e.kind===`minus`||e.amount<0?`neg `:``)+(e.kind===`mult`?`mult `:``)+(e.kind===`total`?`total `:``)+(n?`still `:``),r.innerHTML=`<span>${ph(e.label)}</span><b>${e.kind===`total`?q(e.amount):(e.amount>=0?`+`:``)+q(e.amount)}</b>`,_.appendChild(r),n||a(e.kind,t)};if(l){t.lines.forEach((e,t)=>v(e,t,!0)),g.querySelector(`#after`).classList.remove(`hidden`);return}let y=350;t.lines.forEach((e,t)=>{this.timers.push(window.setTimeout(()=>v(e,t),y)),y+=e.kind===`mult`?700:e.kind===`total`?500:360}),this.timers.push(window.setTimeout(()=>{g.querySelector(`#after`).classList.remove(`hidden`);let e=g.querySelector(`#unl-fill`);e&&i&&(e.style.transition=`width .9s ease-out`,requestAnimationFrame(()=>{e.style.width=Math.round(i.progress*100)+`%`})),o()},y+1e3))}unlockReveal(e,t,n){let r=e.filter(e=>bf[e]);if(!r.length){n();return}let i=r.length>1,a=r.map((e,t)=>{let n=bf[e];return`<div class="u-row"><div><b>${ph(n.name)}</b><small>${ph(n.blurb)}</small></div>${i?`<button class="btn small" data-do="apply${t}" id="b-apply-${t}">Apply</button>`:``}</div>`}).join(``),o=this.panel(`<div class="panel unlock-pop" style="max-width:460px"><div class="big">&#127881;</div><h2>${i?r.length+` new unlocks`:`Unlocked: `+ph(bf[r[0]].name)}</h2>
      ${i?a:`<p class="sub">${ph(bf[r[0]].blurb)}</p>`}
      <p class="sub">Apply puts it on your truck. You can change it any time in the Garage.</p>
      <div class="row center"><button class="btn go" data-do="apply" id="b-apply">${i?`Apply all`:`Apply now`}</button><button class="btn" data-do="ok" id="b-ok">Continue</button></div></div>`,`reveal`),s=new Set,c=e=>{if(s.has(e))return;s.add(e),t(r[e]);let n=o.querySelector(`#b-apply-`+e);n&&(n.textContent=`Applied`,n.disabled=!0)},l={apply:()=>{r.forEach((e,t)=>c(t));let e=o.querySelector(`#b-apply`);e.textContent=`Applied!`,e.disabled=!0},ok:n};r.forEach((e,t)=>{l[`apply`+t]=()=>c(t)}),this.bind(o,l)}garage(e,t){let n=this.screen.querySelector(`.overlay-garage .panel`)?.scrollTop??0,r=t=>e.unlocked.includes(t),i=t=>`Needs ${t} Rang Points (RP), you have ${e.rp}. Deliver loads to earn RP.`,a=(e,t,n,r=``)=>`<button class="item ${e} ${r?`locked`:``}" data-do="${t}" ${r?`aria-disabled="true" data-lock="${ph(r)}"`:``}>${n}</button>`,o=Vn.map(t=>{let n=t.id===`pindan`||r(`paint:`+t.id),o=e.equipped.paint===t.id,s=bf[`paint:`+t.id],c=n?``:s&&s.cost<1e9?i(s.cost):`Pay off the truck loan to unlock this paint.`;return a(o?`on`:``,`paint:`+t.id,`<span class="swatch" style="background:${t.cab}"></span><span class="swatch" style="background:${t.trailer}"></span>${ph(t.name)}<small>${n?o?`Applied`:`Tap to apply`:`Locked: `+(s&&s.cost<1e9?s.cost+` RP`:`pay off the truck`)}</small>`,c)}).join(``),s=yf.filter(e=>e.kind===`acc`).map(t=>{let n=t.id.split(`:`)[1],o=r(t.id),s=e.equipped.acc.includes(n);return a(s?`on`:``,`acc:`+n,`${ph(t.name)}<small>${o?s?`On`:`Off`:`Locked: `+t.cost+` RP`}</small>`,o?``:i(t.cost))}).join(``),c=Object.keys(Ef).map(t=>{let n=Ef[t],r=e.upgrades[t],i=r>=n.costs.length,o=i?0:n.costs[r],s=n.read(r,e.truckClass),c=i?s:n.read(r+1,e.truckClass),l=i?`Already at the top level.`:e.arrears>0?`The finance company froze upgrades: clear the ${q(e.arrears)} you are behind on the kist first.`:e.cash<o?`You need ${q(o-e.cash)} more for this upgrade.`:``;return a(``,`buy:`+t,`${n.name} L${r}<small>${s} &rarr; ${c} ${n.unit}</small><small>${i?`Maxed`:q(o)}</small>`,l)}).join(``),l=!!e.active,u=on.map(t=>{let n=Lt[t],r=e.truckClass===t,i=Of(e,t),o=nn(t),s=o?`${n.hp} HP &middot; ${n.fourWd?`4x4`:`4x2`} &middot; tractor and trolley &middot; pays &times;${n.pay}`:`${n.wheels} wheels &middot; pays &times;${n.pay} &middot; ${n.rigid?`one piece`:`hitch and trailer`}`,c=i?``:kf(e,t),u=r?`Driving this one`:l&&i?`Abandon or finish your load to change truck`:i?o&&n.price===0?`Tap to drive it, free`:o?`Yours. Tap to drive it`:`Tap to drive it, free`:e.totalLoads<n.unlockLoads?`Opens after ${n.unlockLoads} loads (you have ${e.totalLoads})`:`Price ${q(n.price)}${c?``:`. Tap to buy it`}`;return a(`truck `+(r?`on`:``),`truck:`+t,`<span class="tname">${ph(n.name)}</span><small>${s}</small><small>${ph(n.note)}</small><small>${u}</small>`,c||(l&&!r?`Abandon or finish your load to change truck.`:``))}).join(``),d=this.panel(`<div class="overlay-garage"><div class="panel" style="width:min(96cqw,1000px)">
      <div class="garage-head"><h2 style="margin:0">Garage</h2><span class="g-cash">Cash ${q(e.cash)} &middot; <abbr title="Rang Points: earned on every delivery, they unlock paints and decals">${e.rp} RP</abbr></span><button class="btn go" data-do="close" id="b-close">Done</button>
      <div class="g-jump"><button data-jump="g-truck">Truck</button><button data-jump="g-paint">Paint</button><button data-jump="g-acc">Decals</button><button data-jump="g-up">Upgrades</button></div></div>
      <p class="sub">${ph(t)}</p>
      <b id="g-truck">Truck</b> <small>(free to switch between loads; a tractor is bought once you have delivered enough)</small><div class="garage-grid trucks">${u}</div>
      <b id="g-paint">Paint</b> <small>(Rang Points, RP, unlock new ones)</small><div class="garage-grid">${o}</div>
      <b id="g-acc">Decals and trims</b><div class="garage-grid">${s}</div>
      <b id="g-up">Upgrades</b> <small>(paid from your cash, so mind the kist)</small><div class="garage-grid">${c}</div>
    </div></div>`);d.style.background=`none`,d.style.display=`block`,d.style.pointerEvents=`none`;let f=d.querySelector(`.panel`);f.scrollTop=n,d.querySelectorAll(`[data-jump]`).forEach(e=>e.addEventListener(`click`,()=>d.querySelector(`#${e.dataset.jump}`)?.scrollIntoView({block:`start`})));let p={close:()=>this.h.closeGarage()};d.querySelectorAll(`[data-do]`).forEach(e=>{let t=e.dataset.do;if(!t.includes(`:`))return;if(e.dataset.lock){let n=e.dataset.lock;p[t]=()=>this.toast(n,`bad`);return}let[n,r]=t.split(`:`);p[t]=()=>n===`buy`?this.h.buy(r):n===`truck`?this.h.pickTruck(r):this.h.equip(n,r)}),this.bind(d,p)}pause(e){let t=this.panel(`<div class="panel" style="max-width:420px"><h2>Paused</h2>
      <div class="row"><button class="btn go" data-do="resume" id="b-resume">Resume</button><button class="btn" data-do="menuexit" id="b-menuexit">Save and exit to menu<small>Your load is saved. Continue it from the title.</small></button>
      <button class="btn" data-do="settings" id="b-pause-settings">Settings</button><button class="btn" data-do="help" id="b-pause-help">Controls</button>
      <button class="btn" data-do="restart">Restart load</button><button class="btn" data-do="abandon">Abandon load<small>-${q(Qt.abandonFee)} and the costs so far</small></button></div></div>`);this.bind(t,{help:()=>this.h.help(),resume:()=>this.h.resume(),restart:()=>this.h.restart(),abandon:()=>this.h.abandon(),settings:()=>this.h.settings(),menuexit:()=>this.h.menuExit()}),t.querySelector(`#b-resume`)?.focus()}},gh=new URLSearchParams(location.search),_h=!1,vh=!0,yh=document.getElementById(`game`),bh=document.getElementById(`ui`),xh=gh.get(`world`),Sh=xh===`punjab`?(await En(async()=>{let{punjabWorld:e}=await import(`./punjab-Dxn8BRcm.js`);return{punjabWorld:e}},__vite__mapDeps([5,6,7]))).punjabWorld():St(),Ch=Sh.scenery?await En(()=>import(`./stream-Xpu4og7s.js`).then(e=>t=>e.streamWorld(Sh,t)),__vite__mapDeps([8,1,6,9,7])):void 0,J=cp(void 0,Sh),wh=null,Th=()=>{wh||lp(J,void 0,Sh)},Eh=Mm(),Dh=gh.get(`hour`),Oh=Dh!==null&&Number.isFinite(Number(Dh))?Number(Dh):null;Eh.gfx===`high`?J.low=!1:Eh.gfx===`low`&&(J.low=!0);var kh=_h,Ah=ln(J.truckClass),jh=Ah?Promise.race([Promise.all([hr(Ah.url),_r()]).catch(()=>void 0),new Promise(e=>setTimeout(e,1500))]):null;await Promise.all([Cn(),jh]);var Y=new vf(yh,J.low||kh,Sh,Ch),Mh=document.createElement(`div`);Mh.id=`gl-lost`,Mh.setAttribute(`role`,`alert`),Mh.style.cssText=`position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;padding:24px;text-align:center;background:rgba(12,12,12,.86);color:#fff;font:600 20px/1.4 system-ui,sans-serif`,Mh.textContent=`The browser reset the graphics (the device ran short of memory). Getting the picture back...`,document.body.appendChild(Mh),Y.onContext=e=>{Mh.style.display=e?`flex`:`none`,e&&Q===`play`&&r_(!0)};var Nh=new Hs;Nh.steerMode=Eh.steerMode,Nh.sens=Eh.sens,Nh.fav=Eh.fav;var Ph=!1,X=vs(J.mute),Fh=()=>X.setMuted(J.mute||Ph);Ko.init(e=>{Ph=e,Fh()}),Ko.loading(!0),X.setVolume(Eh.volume);var Z=hn(J.seed,J.truckClass,Sh),Ih=Sp(),Lh=Mn(Date.now()&65535),Rh=_h,zh=!1,Bh=!1,Q=`title`,Vh=`title`,Hh=[],Uh=1,Wh=null,Gh=-99,Kh=0,qh=!1,Jh=0,Yh=0,Xh=70+Math.random()*40,Zh=null,Qh=[],$h=new Set,eg=0,tg=null,ng=!1,rg=new Js,ig=null,ag=!1,og=!1,sg=0,cg=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,lg=`ontouchstart`in window||navigator.maxTouchPoints>0||_h,ug=typeof matchMedia==`function`&&(matchMedia(`(pointer: coarse)`).matches||_h),$=new hh(bh,{play:()=>{X.unlock(),J.active?Yg():Ig()},board:()=>{X.unlock(),Ig()},garage:()=>Lg(),mute:()=>{J.mute=!J.mute,Fh(),Th(),Tg()},pick:e=>{let t=Hh[e];t&&n_(t)},next:()=>E_(()=>Ig()),again:()=>E_(()=>Xg()),share:()=>D_(),closeGarage:()=>Rg(),resume:()=>{Q===`pause`?i_():Fg()},pause:()=>r_(),watch:()=>S_(),spSpeed:e=>{b_.setSpeed(e),$.setSpSpeed(e)},spStop:()=>C_(),menuExit:()=>{Hg(),Fg()},resetProgress:()=>kg(),useTempo:()=>{jf(J,`tempo`)&&(Th(),xg(),Ig())},abandon:()=>e_(),restart:()=>$g(),equip:(e,t)=>zg(e,t),pickTruck:e=>{if(!Of(J,e)){if(!Af(J,e)){$.toast(kf(J,e),`bad`);return}X.play(`click`),$.toast(`${Lt[e].name} is yours`,`good`)}jf(J,e)?(X.play(`click`),Th(),Tn(Z,null,0,vg(),!1,J.seed),xg(),Lg(!0)):$.toast(`Finish or abandon your load before changing trucks`,`bad`)},buy:e=>{Mf(J,e)&&(X.play(`coin`),Th(),$.toast(`${Ef[e].name} L${J.upgrades[e]} fitted`,`good`),Lg(!0))},camera:()=>c_(),settings:()=>{tg=`settings`,Tg()},credits:()=>{tg=`credits`,Tg()},road:()=>{location.search=xh===`punjab`?``:`?world=punjab`},closeOverlay:()=>Og(),help:()=>Dg(),rear:()=>{Q===`play`&&Nh.toggleRear()},autopilot:()=>p_(),skipLoad:()=>xn(Z),indicator:e=>{Q===`play`&&rg.press(e)},hornPick:e=>{Ag(e),Nh.pulseHorn(e)},setSettings:e=>{Object.assign(Eh,e),e.sens!==void 0&&(Nh.sens=Eh.sens),e.gfx!==void 0&&Cg(),e.volume!==void 0&&X.setVolume(Eh.volume),e.perf!==void 0&&(dg=!1,mg()),Nm(Eh)},setSteerMode:e=>wg(e),calibrateTilt:()=>Nh.calibrate(),wheel:e=>Nh.setWheel(e)},(e,t)=>Nh.bind(e,t));$.cfg=Eh,$.world=Sh;var dg=gh.has(`perf`),fg=new km($.slot(`perf`)),pg={renderer:Y.renderer,tier:()=>Y.low?`low`:Y.post.tier===`lite`?`lite`:`high`,frame:()=>({calls:Y.frameCalls,tris:Y.frameTris})};function mg(){fg.setOn(Eh.perf||dg,pg)}mg(),$.site=vh,$.road=xh===`punjab`?`punjab`:`today`,$.portal=!1,$.touch=lg,$.canTilt=lg&&typeof DeviceOrientationEvent<`u`,$.setTouchVisible(!1),i.onProgress=(e,t,n)=>$.setLoading(n?t/n:null),i.onLoad=()=>{$.setLoading(null),Ko.loading(!1)},lg&&document.body.classList.add(`touch-on`);var hg=()=>{X.unlock()};window.addEventListener(`pointerdown`,hg,{passive:!0}),window.addEventListener(`keydown`,hg);var gg=e=>Sh.places.get(e);function _g(e){if(Object.hasOwn(gr,e))return gr[e];let t=gg(e),n=t.exit?Vt(Sh.edges.get(t.exit.edge).line,t.exit.s):null;return{name:t.name,town:t.town,by:vr(Sh,t.dock.bx,t.dock.by).y,exitX:n?vr(Sh,n.x,n.y).x:1e9}}var vg=()=>Df(J),yg=()=>J.totalLoads<2;function bg(){return{paint:J.equipped.paint,acc:J.equipped.acc,horn:J.equipped.horn}}function xg(){Y.setLook(bg())}function Sg(e,t={},n=!1){let r=Z.load?{cargo:Z.load.cargoName,dest:gg(Z.load.dest).town,mins:Z.load.deadlineMin}:{},i=Yp(e,Lh,{limit:Yt.limitKmh,...r,...t},J.hist);return i?(Q===`play`&&(n||Kh-Gh>4.2)&&($.say(i),X.play(`radio`),Gh=Kh),i):null}function Cg(){Eh.gfx===`high`?J.low=!1:Eh.gfx===`low`?J.low=!0:(H_.done=!1,H_.frames=0,H_.sum=0,H_.bad=0),Eh.gfx!==`auto`&&(qh=!1),Y.setLow(J.low||qh||kh),Th()}async function wg(e){let t=e;return e===`tilt`?(X.unlock(),await Nh.enableTilt()||(t=`buttons`)):Nh.disableTilt(),Eh.steerMode=t,Nh.steerMode=t,$.applySteerMode(),Nm(Eh),t}function Tg(){tg===`settings`?($.hasPad=Nh.padActive,$.settingsScreen(J)):tg===`credits`?$.credits(`/desi-trucker/`):tg===`help`?$.help(Eg(),Eh.steerMode):Q===`title`?Fg():Q===`pause`&&$.pause(J)}var Eg=()=>document.body.classList.contains(`touch-on`)?`touch`:Nh.padActive?`gamepad`:`keyboard`;function Dg(){if(tg!==`help`){if(Q===`play`)ng=!0,r_(!1);else if(Q!==`title`&&Q!==`pause`)return;tg=`help`,Tg()}}function Og(){let e=tg===`help`;tg=null,e&&ng?(ng=!1,$.pause(J)):Tg()}function kg(){$.confirm(`Reset all progress? Your cash, loan, unlocks, upgrades, best scores and any load in progress are wiped. Settings stay.`,`Reset everything`,()=>{let e={mute:J.mute,low:J.low};J=Tf(),J.mute=e.mute,J.low=e.low,Eh.helpSeen=!1,Eh.dockTipSeen=!1,Nm(Eh),Th(),xg(),tg=null,Zh=null,Qh=[],Fg(),$.toast(`Progress reset. A fresh start, Pindan Wale!`,`good`)})}function Ag(e){Nh.fav=e,Eh.fav=e,Nm(Eh)}function jg(){return Sf(J.rp,J.unlocked)}var Mg=()=>Q===`play`||Q===`pause`?J.wt+Z.m.min:Q===`payout`&&Zh?Zh.endedWt:J.wt;function Ng(){return fc(Mg())}var Pg=e=>{let t=J.bestDock[e]??0;return t>0?`Your best: ${`★`.repeat(t)}${`☆`.repeat(3-t)}`:`No best yet`};function Fg(){Q=`title`,tg=null,ng=!1,Nh.setDriving(!1),rg.reset(),o_(),a_(),Tn(Z,null,0,vg(),!1,J.seed),xg(),Y.garage=!0,Y.snapCamera(),$.showHud(!1),$.setTouchVisible(!1),X.engine(!1),Fs(),og=!1,$.title(J,!!J.active)}function Ig(){Q=`board`,Nh.setDriving(!1),rg.reset(),o_(),a_(),Hh=zf(J,Sh),Y.prefetchCargo(Hh.map(e=>e.cargo)),Tn(Z,null,0,vg(),!1,J.seed),Y.garage=!0,$.showHud(!1),$.setTouchVisible(!1),X.engine(!1);let e=Yp(`board`,Lh,{},J.hist);$.board(J,Hh,jg(),e,Pg),X.play(`click`)}function Lg(e=!1){e||(Vh=Q===`play`?`title`:Q);let t=Q;Q=`garage`,Nh.setDriving(!1),rg.reset(),o_(),a_(),t!==`garage`&&t!==`payout`&&Tn(Z,null,0,vg(),!1,J.seed),Y.garage=!0,$.showHud(!1),$.garage(J,`Tap a paint, decal or trim. Your truck updates live, Pindan Wale style.`)}function Rg(){Th(),Vh===`board`?Ig():Vh===`payout`&&Zh?(Q=`payout`,T_()):Fg()}function zg(e,t){if(e===`paint`)J.equipped.paint=t;else{let e=J.equipped.acc.indexOf(t);e>=0?J.equipped.acc.splice(e,1):J.equipped.acc.push(t)}X.play(`click`),xg(),Th(),Lg(!0)}var Bg=0;function Vg(){let e=Z.m;return{load:Z.load,cp:e.cp,min:e.min,truckDmg:e.truckDmg,cargoDmg:e.cargoDmg,tickets:e.tickets,towFees:e.towFees,towCount:e.towCount,nearPeak:e.near.peak,nearBank:e.near.bank,nearCount:e.near.count,nearClosest:e.near.closest,fuelUsed:e.fuelUsed,hitchedOnce:e.hitchedOnce,loaded:e.loaded,fuel:Z.truck.fuel,trapDone:e.trapDone.slice(),autoDocked:e.autoDocked,autoCredit:e.autoCredit,tripKm:Math.round(Bg*10)/10}}function Hg(){Z.load&&Z.phase!==`docked`&&Z.phase!==`unload`&&Z.phase!==`payout`&&Z.phase!==`failed`&&(J.active=Vg(),Th())}var Ug=45,Wg=null;function Gg(){Wg!==null&&(Wg=null,B_=0,$.setHold(!1))}function Kg(){Q=`play`,f_(!1),Object.assign(Ih,Sp()),Y.garage=!1,Y.snapCamera(),$.clearScreen(),$.showHud(!0),$.setTouchVisible(lg),Nh.setDriving(!0),rg.reset(),ag=!1,o_(),X.unlock(),X.engine(!0),$.clearSay(),ug&&!b_.on&&(sg=performance.now()+3500,Ps()),ug&&(og=!0),$h=new Set,Gh=-99,Xh=60+Math.random()*40,b_.on&&x_(),Y.driveReady?Gg():(Wg=Kh,$.setHold(!0))}function qg(e){Bg=0,J.lastLoad=e,Tn(Z,e,0,vg(),yg(),J.seed+J.totalLoads,!0),J.active=Vg(),Th(),xg(),Kg(),Jg={cargo:e.cargoName,dest:gg(e.dest).town,mins:e.deadlineMin,load:wt(e,Z.tune.cls)}}var Jg=null;function Yg(){let e=J.active;if(!e)return Ig();Tn(Z,e.load,e.cp,vg(),yg(),J.seed+J.totalLoads,!(e.loaded??e.cp>=1));let t=Z.m;Bg=e.tripKm??0,t.min=e.min,t.truckDmg=e.truckDmg,t.cargoDmg=e.cargoDmg,t.tickets=e.tickets,t.towFees=e.towFees,t.towCount=e.towCount,t.near.peak=e.nearPeak,t.near.bank=e.nearBank,t.near.count=e.nearCount,t.near.closest=e.nearClosest,t.fuelUsed=e.fuelUsed,t.hitchedOnce=e.hitchedOnce,e.fuel!==void 0&&(Z.truck.fuel=Math.min(e.fuel,Z.tune.tank)),e.trapDone&&(t.trapDone=e.trapDone.slice()),t.autoDocked=!!e.autoDocked,t.autoCredit=e.autoCredit??0,xg(),Kg();let n=[`the yard gate`,`the first checkpoint`,`the second checkpoint`,`the third checkpoint`][Math.min(3,e.cp)]??`the last checkpoint`;$.toast(`Chalo, wapas road pe. Back at ${n}: the game saves at checkpoints. Your clock and damage carried over.`,`good`)}function Xg(e=0,t=0){let n=J.lastLoad??Z.load;if(!n)return Ig();let r=Bf(n,J.truckClass,Sh);J.lastLoad=r,e||(Bg=0),vn(Z,r,vg(),yg(),J.seed+J.totalLoads+7,e,t),J.active=Vg(),Th(),xg(),Kg(),$.toast(`Ek baar phir!`,`good`)}var Zg=()=>!!Z.load&&(Z.phase===`load`||Z.phase===`hitch`||Z.phase===`drive`||Z.phase===`dock`),Qg=50;function $g(){if(!Zg()){$.toast(`Already docked: finish the delivery`,`bad`);return}let e=Wf(Z.m,Z.load?.base??0),t=()=>{qf(J,e);let t=Z.m.min,n=Z.m.autoCredit;$.clearScreen(),Xg(t,n),$.toast(e>0?`Workshop bill -${q(e)}`:`Restarted, no charge`,e>0?`bad`:`good`)};e>=Qg?$.confirm(`Restart this load? The costs so far (${q(e)}) are charged now and the time already spent stays on the clock.`,`Restart`,t):t()}function e_(){if(!Zg()){Z.load&&$.toast(`Already docked: finish the delivery`,`bad`);return}let e=Gf(Z.m,Z.load?.base??0);$.confirm(`Abandon this load? It costs ${q(e)} (${q(Qt.abandonFee)} fee plus ${q(e-Qt.abandonFee)} of costs so far).`,`Abandon`,t_)}function t_(){if(!Zg())return;let e=Gf(Z.m,Z.load?.base??0);qf(J,e),J.active=null,Th(),$.toast(`Load chhod diya, -${q(e)}`,`bad`),Fg()}function n_(e){if(!J.active){qg(e);return}let t=Gf(J.active,J.active.load.base);$.confirm(`You still have a load in progress. Abandon it (${q(t)}) and take this one?`,`Abandon and take it`,()=>{qf(J,t),J.active=null,$.toast(`Load chhod diya, -${q(t)}`,`bad`),qg(e)})}function r_(e=!0){Q===`play`?(f_(!1),Y.lookBack=!1,$.setRear(!1),Q=`pause`,Nh.setDriving(!1),rg.reset(),o_(),$.applySteerMode(),e&&$.pause(J),X.engine(!1),a_(),Hg()):Q===`pause`&&i_()}function i_(){Q=`play`,tg=null,ng=!1,Nh.setDriving(!0),$.clearScreen(),X.engine(!0)}function a_(){ig&&X.horn(ig,!1),ig=null,$.setHorn(null,Nh.fav)}function o_(){Z.playerSignal=rg.signal,Y.ind.left=rg.left,Y.ind.right=rg.right,$.setInd(rg.left,rg.right,rg.active)}var s_=[`Chase camera`,`High camera`,`Roof camera`,`Cab view`,`Cinematic camera`];function c_(){let e=Y.nextCamMode();e===vf.CINE&&(l_=Y.camMode),Y.setCamMode(e),$.toast(s_[e]??`Camera`,`good`)}var l_=0;function u_(){let e=zh||Rh;e!==Y.cineOk&&(Y.cineOk=e,e?(b_.on||Rh)&&Y.camMode!==vf.CINE&&(l_=Y.camMode,Y.setCamMode(vf.CINE)):Y.camMode===vf.CINE&&(Y.setCamMode(l_),Y.snapCamera()))}function d_(){Y.cineOk?Y.camMode===vf.CINE?(Y.setCamMode(l_),Y.snapCamera()):(l_=Y.camMode,Y.setCamMode(vf.CINE)):$.toast(`Cinematic camera runs with the autopilot (T)`,`good`)}function f_(e,t=``){e!==zh&&(zh=e,Bh=!1,$.setAuto(e),e?(wp(Z,Ih),Z.m.autoDocked=Z.m.autoDocked||Z.phase===`dock`,b_.on||$.toast(lg?`Autopilot ON. Touch GAS, BRAKE or the steering to take over`:`Autopilot ON. Steer, gas or brake to take over`,`good`)):(__(),t&&!b_.on&&$.toast(t,`bad`)))}function p_(){zh?f_(!1,`Autopilot off. Aapka truck!`):Q!==`play`||tg||!Z.load||!Z.route||Z.phase!==`load`&&Z.phase!==`hitch`&&Z.phase!==`drive`&&Z.phase!==`dock`||Z.truck.jack||f_(!0)}var m_=!1,h_=0;function g_(){let e=Z.truck;Z.phase===`drive`&&(Ih.signal===h_?m_||h_!==0||e.v<3||rg.active||(e.wheel>.4?rg.press(`left`):e.wheel<-.4&&rg.press(`right`)):(h_=Ih.signal,h_===0?m_&&=((rg.s.mode===`left`||rg.s.mode===`right`)&&rg.reset(),!1):(rg.set(h_>0?`right`:`left`),m_=!0)))}function __(){m_&&(rg.s.mode===`left`||rg.s.mode===`right`)&&rg.reset(),m_=!1,h_=0,Ih.signal=0,Ih.lastSig=0,Ih.lc=null}var v_=(()=>{let e=Number(gh.get(`speed`));return e>=1?Math.min(4,e):1})(),y_=0,b_=new dm({root:bh,S:Z,mode:()=>Q,P:()=>J,offers:()=>Hh,auto:()=>zh,engage:()=>{Q===`play`&&!tg&&Z.load&&Z.route&&(Z.phase===`load`||Z.phase===`hitch`||Z.phase===`drive`||Z.phase===`dock`||Z.phase===`unload`)&&f_(!0)},setHurry:e=>{Ih.hurry=e},resumeBot:()=>{wp(Z,Ih)},tow:()=>un(Z),retry:()=>Xg(),abandon:()=>t_(),startBoard:()=>Ig(),resumeActive:()=>Yg(),hidden:()=>document.hidden,toast:(e,t)=>$.toast(e,t)});function x_(){let e=vf.CINE;Y.setCamMode(typeof e==`number`?e:1)}function S_(){if(b_.on)return;X.unlock();let e=Tf();e.mute=J.mute,e.low=J.low,e.seed=1+Math.floor(Math.random()*1e6),wh=J,J=e,ug&&window.innerHeight>window.innerWidth&&(og=!0),Zh=null,Qh=[],tg=null,Hh=[],$.guard(1100),$.setHudInert(!1),b_.start(v_),y_=Y.camMode,$.setSelfplay(!0),$.setSpSpeed(b_.speed),$.toast(`Demo run on a practice save. Your own save is safe.`,`good`),xg(),Q===`board`||Q===`garage`||Q===`payout`?Ig():Q===`play`&&(x_(),f_(!0))}function C_(e=`Demo over. Your own save was not touched.`){b_.on&&(b_.stop(),$.setSelfplay(!1),f_(!1),$.root.querySelector(`#confirm`)?.remove(),wh&&=(wh.mute=J.mute,J=wh,null),Zh=null,Qh=[],tg=null,Hh=[],Th(),Y.setCamMode(y_),$.guard(),Fg(),e&&$.toast(e,`good`))}function w_(e){if(!Z.load)return;f_(!1);let t=Z.load,n=Z.m,r=Hf(t,{min:n.min,truckDmg:n.truckDmg,cargoDmg:n.cargoDmg,tickets:n.tickets,towFees:n.towFees,nearBank:n.near.bank,nearCount:n.near.count,nearPeak:n.near.peak,fuelUsed:n.fuelUsed,autoDocked:n.autoDocked,autoCredit:n.autoCredit},n.dock.result,e,J.streak),i=J.wt+n.min,a=Xf(J,r,t,n.min);J.active=null,J.lastLoad=t,Th(),Zh={po:r,res:a,load:t,endedWt:i,nextWt:J.wt},b_.onPayout(r,a),Qh=a.unlocked.filter(e=>bf[e]),Q=`payout`,$.showHud(!1),$.setTouchVisible(!1),X.engine(!1),Nh.setDriving(!1),rg.reset(),o_(),a_(),T_()}function T_(){if(!Zh)return;let{po:e,res:t,load:n}=Zh,r=Zh.shown;Zh.shown=!0;let i=Zh.quote===void 0?Zh.quote=(!t.truckPaid&&Math.random()<.3?Yp(`bijiEnd`,Lh,{},J.hist):null)??Yp(t.truckPaid?`truckPaid`:t.kistMissed?`kistLate`:t.weekEnded&&t.kistPaid?`kistPaid`:e.failed?`wreck`:e.net>18e3?`payoutOk`:`payoutBad`,Lh,{streak:J.streak},J.hist):Zh.quote;Y.garage=!0,$.payout(J,e,n,t,jg(),e=>{X.play(e===`mult`?`slam`:e===`total`?`total`:`coin`)},()=>{X.play(`click`),Qh.length&&$.toast(`New unlock!`,`good`)},i?(i.who===`biji`?`Biji: `:`Munshi ji: `)+i.text+(i.en?` (`+i.en+`)`:``):``,{ended:fc(Zh.endedWt),next:fc(Zh.nextWt)},r)}function E_(e){if(Qh.length){let t=Qh.slice();Qh=[],X.play(`unlock`),$.unlockReveal(t,e=>{let[t,n]=e.split(`:`);t===`paint`?J.equipped.paint=n:t===`acc`&&!J.equipped.acc.includes(n)&&J.equipped.acc.push(n),xg(),Th()},e)}else e()}function D_(){if(!Zh)return;let{po:e,load:t}=Zh,n=gg(t.dest),r=`${e.stars===3?`Ekdum perfect dock`:`Docked`} ${`★`.repeat(e.stars)}${e.mult>1?` + x`+e.mult+` combo`:``}, ${q(e.net)} load to ${n.town}, Desi Trucker: Pindan Wale!`,i=location.href.split(`?`)[0],a=document.getElementById(`share-msg`),o=navigator;o.share?o.share({text:r,url:i}).catch(()=>void 0):(window.open(`https://wa.me/?text=`+encodeURIComponent(r+` `+i),`_blank`),a&&(a.textContent=`Opening WhatsApp`))}function O_(e,t){Wh={scale:e,left:t}}function k_(e){switch(Z.m.near,b_.note(e.k),e.k){case`near`:{let t=e.n??1;X.play(`near`,t/4),$.flashShave(t>=3?`BAAL BAAL BACHE!!`:`BAAL BAAL BACHE!`),cg||(Y.shake=Math.max(Y.shake,(e.m??1)<Ft.perfectGap?.5:.2),(e.m??1)<Ft.perfectGap&&O_(.35,.08)),t>=3?Sg(`nearBig`,{mult:Ft.mults[t]}):Math.random()<.45&&Sg(`near`);break}case`comboLost`:X.play(`lost`),$.toast(`Combo toot gaya!`,`bad`),Sg(`comboLost`);break;case`crash`:zh&&!b_.on&&f_(!1,`Autopilot off: crash!`),X.play(`crunch`),cg||(Y.shake=1,$.flash()),Y.burst(`crash`,e.x??Z.truck.x,e.y??Z.truck.y),e.s===`car`&&$.toast(`Khadak!`,`bad`),Sg(`crash`);break;case`hitched`:X.play(`thunk`),$.toast(`Trala lag gaya!`,`good`),Sg(`hitch`,{},!0),Hg();break;case`cp`:Hg(),e.n===1&&J.totalLoads<3&&!b_.on&&$.toast(lg?`Overtake close for a combo. Hold HORN to move slow traffic over.`:`Overtake close for a combo. Hold H to honk slow traffic over.`,`good`,!1,4500);break;case`dockZone`:break;case`docked`:{let t=e.n??1;if(X.play(`dock`),Z.m.autoDocked)$.toast(`Docked by autopilot (no stars)`,`good`,!0);else if(t===3){cg||O_(.25,.6),X.play(`perfect`),X.horn(Nh.fav,!0),setTimeout(()=>X.horn(Nh.fav,!1),1100),$.toast(`EKDUM PERFECT!`,`good`,!0);let e=Z.world.places.get(Z.load.dest).dock;Y.burst(`confetti`,e.bx-e.u.x*10,e.by-e.u.y*10),Sg(`dockPerfect`,{},!0)}else $.toast(`Docked `+`★`.repeat(t),`good`,!0),Sg(t===2?`dockGood`:`dockBad`,{},!0);break}case`ticket`:X.play(`siren`),$.toast(`Challan! -`+q(Qt.ticketFee),`bad`,!0),cg||$.flash(),Sg(`ticket`,{kmh:e.n??0},!0);break;case`tow`:X.play(`tow`),$.toast((e.s===`can`?`Diesel ka can aaya! -`:`Crane aayi! -`)+q(e.n??Qt.towFee)+(e.m?` · +`+e.m+` min`:``),`bad`,!0),Sg(`tow`,{},!0),cg||($.fade(!0),setTimeout(()=>$.fade(!1),700)),Hg();break;case`lateWarn`:Sg(`lateWarn`),$.toast(`Sirf 5 game-minute bache`,`bad`);break;case`late`:Sg(`late`),$.toast(`Late ho rahe ho`,`bad`);break;case`carHonk`:X.honkAt(e.x??Z.truck.x,e.y??Z.truck.y,e.n??1);break;case`honkBack`:$.toast(`Horn ka jawab!`,`bad`),X.play(`moose`,0),Sg(`honkBack`);break;case`moose`:X.play(`moose`),Sg(`moose`,{},!0);break;case`lowFuel`:$.toast(`Diesel kam hai`,`bad`),Sg(`lowFuel`);break;case`cone`:Kh-eg>.15&&(X.play(`thunk`),eg=Kh);break;case`wreck`:f_(!1),$.toast(`Truck toot gaya!`,`bad`,!0),X.play(`crunch`),Sg(`wreck`,{},!0),setTimeout(()=>{Q===`play`&&w_(!0)},1600);break;case`loaded`:X.play(`thunk`),$.toast(`Loaded: ${Z.load?wt(Z.load,Z.tune.cls):``}`,`good`,!0),Jg?(Sg(`accept`,Jg,!0),Jg=null):Sg(nn(Z.tune.cls)?`loadedFarm`:`loaded`,{load:Z.load?wt(Z.load,Z.tune.cls):``},!0),Hg(),M_();break;case`unloaded`:$.toast(`Unloaded. Truck khali`,`good`),Sg(`unloaded`,{},!0);break;case`jolt`:$.toast(`Maal hil gaya!`,`bad`),Sg(`jolt`,{},!0);break;case`harsh`:$.toast(`Hard brake: kaanch ka maal hai`,`bad`),Sg(`harsh`,{},!0);break;case`finaleDone`:w_(!1)}}function A_(){let e=Z.truck,t=Z.load,n=t?_g(t.dest):null,r=t?Z.world.places.get(t.dest).dock:null,i=vr(Z.world,e.x,e.y),a=Z.route?On(Z.route,`exit`):void 0,o=t&&n?fm({hitched:e.hitched,phase:Z.phase,x:i.x,y:i.y,cargo:t.cargoName,cls:Z.tune.cls,touch:lg},{...n,exitX:a?vr(Z.world,a.x,a.y).x:n.exitX}):``,s=null;if(Z.phase===`dock`&&t&&r){let t=An(e,r),n=In(e),i=Math.cos(e.phi+Math.PI),a={x:Math.sin(e.phi+Math.PI),y:-i},{u:o}=r,c=((r.bx-n.x)*o.y-(r.by-n.y)*o.x)*(a.x*o.y-a.y*o.x);s=`<span class="arrow">${c>.15?`&rarr;`:c<-.15?`&larr;`:`&#10003;`}</span><span>Offset ${Math.abs(t.lat).toFixed(1)} m</span><span>Angle ${t.angDeg.toFixed(0)}&deg;</span><span>${Math.max(0,t.depth).toFixed(0)} m in</span>`}let c=null;if(t&&r){let t=e.hitched?{x:r.mouth.x,y:r.mouth.y}:{x:e.kx,y:e.ky},n=Math.hypot(t.x-e.x,t.y-e.y)<(e.hitched?160:120);c={world:Z.world,x:e.x,y:e.y,th:e.th,path:e.hitched?Z.route?.path??null:null,target:t,close:Z.phase===`dock`||n}}return{kmh:ar(e.v),rpm:e.rpm,speedMax:nn(e.cls)?40:120,gear:e.v<-.1?`R`:Math.abs(e.v)<.1&&e.rpm<700?`N`:`D`+e.gearNo,fuel:e.fuel/Z.tune.tank,dmg:Z.m.truckDmg/100,clock:Ng(),due:t?t.deadlineMin-(Z.m.min-Z.m.autoCredit):0,late:t?Z.m.min-Z.m.autoCredit>t.deadlineMin:!1,allow:Z.m.autoCredit,hint:o,lowFuel:Z.m.lowFuel,kistDue:Yf(J),daysLeft:Qt.loadsPerWeek-J.loadsInWeek,map:c,comboMult:Ft.mults[Z.m.near.idx],comboIdx:Z.m.near.idx,comboMeter:Z.m.near.idx>0?Math.max(0,Z.m.near.meter/Ft.bleed):0,cargo:1-Z.m.cargoDmg/100,fragile:!!t?.fragile,assist:s,showHud:!0,cam:Y.camMode,odo:J.odoKm,trip:Bg,dark:Y.tod.dark,low:Y.low,load:{state:Z.phase===`load`?`loading`:Z.phase===`unload`?`unloading`:Z.m.loaded?`loaded`:`empty`,text:t&&(Z.m.loaded||Z.phase===`load`||Z.phase===`unload`)?`${Pt(Z.m.payloadKg)} ${t.cargoName}`:``,prog:Z.phase===`load`||Z.phase===`unload`?Z.m.loadT:-1}}}var j_=``;function M_(){Eh.helpSeen||b_.on||Rh||(Eh.helpSeen=!0,Nm(Eh),window.setTimeout(()=>{Q===`play`&&$.toast(lg?`Lost? Tap ? at the top right for all controls`:`Lost? Press ? for all controls`,`good`,!1,5e3)},4500))}function N_(){Eh.dockTipSeen=!0,Nm(Eh);let e=lg?`Hold BRAKE/REV to reverse`:`Hold S to reverse`,t=Z.tune.cls===`trala`?`the trailer`:nn(Z.tune.cls)?`the trolley`:`the back of the truck`;$.toast(`Docking: ${e} slowly and keep ${t} between the white lines. In the reverse camera left and right are flipped for you. Stuck? AUTO parks it. Tap to close.`,`coach`,!1,12e3)}var P_=window.innerHeight>window.innerWidth,F_=``,I_=document.getElementById(`stage`);function L_(){let e=window.innerHeight>window.innerWidth;e!==P_&&(P_=e,ug&&Q===`play`&&performance.now()>sg&&r_());let t=ug&&e&&(og||Q===`play`||Q===`pause`),n=`${t}|${window.innerWidth}|${window.innerHeight}`;if(n!==F_){F_=n,(t!==js.on||t)&&Ms(I_,t);let e=Math.min(1.5,Math.max(1,Math.min(I_.clientHeight/760,I_.clientWidth/1100)));$.setScale(e)}let r=Q!==`play`;document.body.classList.contains(`in-menu`)!==r&&(document.body.classList.toggle(`in-menu`,r),$.setHudInert(r))}new ResizeObserver(()=>Y.resize()).observe(yh);var R_=!1;function z_(){let e=Nh.actions();return Math.abs(e.steer)<.05&&(R_=Y.revBlend>.55&&Z.truck.v<-.1),R_&&(e.steer=-e.steer),e}var B_=0,V_=performance.now(),H_={frames:0,sum:0,done:!1,bad:0};function U_(e){if(H_.done||J.low||Eh.gfx!==`auto`)return;if(H_.frames++,!Y.ready){H_.frames=0,H_.sum=0,H_.bad=0;return}if(H_.frames<=240||(H_.sum+=e,H_.frames<360))return;let t=H_.sum/120;H_.frames=240,H_.sum=0,t>1/38?H_.bad++:H_.bad=0,H_.bad>=3&&(H_.done=!0,qh=!0,Y.setLow(!0),$.toast(`Quality set to low for a smoother drive. Change it in Settings.`,`good`))}function W_(e){let t=Math.min(.1,(e-V_)/1e3);V_=e,Kh+=t;for(let e of Nh.consume())if(e===`camera`&&Q===`play`)c_();else if(e===`cine`&&Q===`play`)d_();else if(e===`pause`)b_.on?C_():tg?Og():r_();else if(e===`help`)tg===`help`?Og():Dg();else if(e===`back`)tg===`help`&&Og();else if(e===`autopilot`)p_();else if(e===`indL`||e===`indR`||e===`hazard`)Q===`play`&&!tg&&rg.press(e===`indL`?`left`:e===`indR`?`right`:`hazard`);else if(e===`hornNext`){if(Q===`play`){let e=ys.find(e=>e.id===Cs(Nh.fav));Ag(e.id),$.toast(e.name,`good`)}}else if(e.startsWith(`pick`)&&Q===`board`&&!b_.on){let t=Hh[Number(e.slice(4))];t&&n_(t)}else if(e===`perf`)dg?(dg=!1,Eh.perf=!1):Eh.perf=!Eh.perf,mg(),Nm(Eh),tg===`settings`&&Tg();else if(e===`mute`)J.mute=!J.mute,Fh(),Th(),tg===`settings`&&Tg();else if(e===`confirm`&&b_.on)continue;else if(e===`confirm`&&Q===`play`&&(Z.phase===`load`||Z.phase===`unload`))xn(Z);else if(e===`confirm`){if(bh.querySelector(`#confirm`))continue;bh.querySelector(`#b-play,#b-next,#b-apply,#b-resume`)?.click()}if(u_(),L_(),Wg!==null&&(Y.driveReady||Kh-Wg>Ug||Q!==`play`&&Q!==`pause`)&&Gg(),Ko.playing(Q===`play`&&!b_.on&&Wg===null),b_.on&&(b_.tick(t),$.setSpInfo(b_.info())),Wh&&(Uh=Wh.scale,Wh.left-=t,Wh.left<=0&&(Wh=null,Uh=1)),fg.simNone(),Q===`play`&&Wg===null){U_(t),B_+=t*Uh;let e=b_.on?b_.speed:1,n=Nh.takeDriveTap();if(zh){let e=Nh.actions();e.gas>.05||e.brake>.05||Math.abs(e.steer)>.05||e.hand||n?Bh&&(b_.on?C_():f_(!1,`Autopilot off. Aapka truck!`)):Bh=!0}let r=0;fg.simBegin();let i=0;for(;B_>=.016666666666666666&&r<6;){for(let t=0;t<e;t++)b_.on&&b_.simStep(qt),zh?Tp(Z,Ih,qt):yr(Z,z_(),qt),i+=Math.abs(Z.truck.v)*qt;B_-=qt,r++}i>0&&Z.phase!==`payout`&&(J.odoKm+=i/1e3,Bg+=i/1e3),zh&&(Z.truck.jack&&!b_.on||Z.phase===`failed`||Z.phase===`docked`||Z.phase===`payout`?f_(!1,Z.truck.jack?`Autopilot off: jackknife!`:``):g_()),fg.simEnd(),r===6&&(B_=0),X.engine(!0),X.yard(Z.phase===`load`||Z.phase===`unload`?Z.phase:null,Z.load?.dest===`coop`);let a=Nh.actions();Nh.hornNow!==ig&&(ig&&X.horn(ig,!1),Nh.hornNow&&X.horn(Nh.hornNow,!0),ig=Nh.hornNow,$.setHorn(ig,Nh.fav)),Y.lookBack=Nh.rearOn,$.setRear(Nh.rearOn),$.setBeam(!!a.dipper),Z.phase!==`dock`||j_===`dock`||Eh.dockTipSeen||b_.on||zh||N_(),j_=Z.phase,Nh.favDirty&&(Nh.favDirty=!1,Eh.fav=Nh.fav,Nm(Eh)),rg.update(Z.truck.wheel,t),o_(),rg.active&&rg.lit!==ag&&X.relay(rg.lit,Y.camMode===3),ag=rg.lit,X.setEngine(ar(Z.truck.v),a.gas,Z.truck.v<-.1),X.drive(Z.truck,Z.offroad,Z.cars,Z.world);for(let e of Z.events.splice(0))k_(e);if(Z.moose.forEach((e,t)=>{e.active&&!$h.has(t)&&($h.add(t),b_.note(bn(e)?`buffaloHerd`:`cow`),Sg(`moose`,{},!0),X.play(`moose`))}),Yh+=t,Xh-=t,Yh>30&&(Yh=0,Hg()),Xh<0&&Z.phase===`drive`){Xh=70+Math.random()*50;let e=Yp(`biji`,Lh,{},J.hist);e&&($.say(e),Gh=Kh,X.play(`radio`))}$.update(A_(),t),$.setShot(Y.camMode===vf.CINE&&Y.cineOk?Y.shotName:null),Eh.steerMode===`tilt`&&$.setTilt(Nh.tiltValue)}else Q===`play`?$.update(A_(),t):(Q===`title`||Q===`board`||Q===`garage`||Q===`payout`)&&(Z.events.length=0);Q!==`play`&&(Y.lookBack=!1,f_(!1)),$.setWorldClock(Q===`play`||Q===`pause`?null:fc(Mg())),Y.wt=Mg(),Y.todMode=Eh.tod,Y.hourOverride=Oh,Z.visibility=Y.tod.visibility,Y.titleSide=Q===`title`&&!tg;let n=Q===`pause`?0:t;Jh+=n,Y.update(Z,n,Jh);{let e=Y.camera.position,t=Z.truck;X.camDistance(Y.camMode===vf.CINE&&Q===`play`?Math.hypot(e.x-t.x,e.y,e.z+t.y):0)}fg.begin(),Y.render(),fg.end(),requestAnimationFrame(W_)}window.addEventListener(`resize`,()=>Y.resize()),window.addEventListener(`beforeunload`,()=>{Q===`play`&&Hg()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Q===`play`&&r_()});async function G_(){xg(),Fg(),gh.has(`selfplay`)&&S_(),requestAnimationFrame(W_)}Eh.steerMode===`tilt`&&window.addEventListener(`pointerdown`,()=>{wg(`tilt`)},{once:!0}),G_();