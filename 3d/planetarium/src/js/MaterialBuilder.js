/*
 * (MIT License)
 * Copyright © 2018-2022  Douglas N. Hoover
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */

import {
	Color,
	DoubleSide,
	FrontSide,
	Matrix3,
	ShaderChunk,
	ShaderMaterial,
	UniformsLib,
	UniformsUtils,
	Vector3
} from '../../js/three.js/three.module.js';
import Utils from './Utils.js';

const vertexShader = ShaderChunk.meshphysical_vert;


const fragmentShader = `
#define STANDARD

#ifdef PHYSICAL
	#define REFLECTIVITY
	#define CLEARCOAT
	#define TRANSPARENCY
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
uniform float sunRadius;
#if NUM_SHADOW_PLANETS > 0
	uniform vec3 sPlanetCenters[NUM_SHADOW_PLANETS];
	uniform float sPlanetRadii[NUM_SHADOW_PLANETS];
#endif // NUM_SHADOW_PLANETS > 0
#ifdef HAS_RINGS
	uniform vec3 ringNormal;
	uniform vec3 ringCenter;
	uniform float ringInnerRadius;
	uniform float ringOuterRadius;
	uniform sampler2D ringAlphaMap;
	uniform float cosTheta;
#endif // HAS_RINGS
#ifdef FWD_SCATTER
	uniform vec3 ringCenter;
	uniform float ringInnerRadius;
	uniform float ringOuterRadius;
	uniform bool ringAlphaPremult;
	uniform float cosTheta;
	uniform float fwdScatterFF;
#endif // FWD_SCATTER
#ifdef HAS_OPP_SURGE
	uniform float oppSurgeRadians;
	uniform float oppSurgeAmount;
#endif // HAS_OPP_SURGE

uniform float brightnessFactor;
float lightFraction;

#ifdef TRANSPARENCY
	uniform float transparency;
#endif

#ifdef REFLECTIVITY
	uniform float reflectivity;
#endif

#ifdef CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif

#ifdef USE_SHEEN
	uniform vec3 sheen;
#endif

#ifdef SHINE_BACK
	uniform vec3 shinebackCenter;
	uniform float shinebackRadius;
	uniform vec3 shinebackColor;
	uniform float shinebackEclipsed;
	uniform float sunIntensity;
#endif

varying vec3 vViewPosition;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <bsdfs>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

float distanceSqFromLine( in vec3 p, in vec3 q, in vec3 r, float radiusSq ) {

	vec3 u = q - p;
	vec3 v = r - p;
	float d = dot(u, v);
	if ( d <= 0.0 ) return 1.0;

	float dotSq = d * d;
	float uSq = dot(u, u);
	float vSq = dot(v, v);
	float distSq = vSq - dotSq / uSq;

	if ( distSq < radiusSq )
		return 0.0;
	else
		return 1.0;
}


// Return t such that dot( ( 1 - t ) * start + t * end, normal ) = c.
float planeIntersectionParam( in vec3 normal, in float c, in vec3 start, in vec3 end ) {

	vec3 direction = end - start;
	float denom = dot( normal, direction );

	if ( denom == 0.0 ) return 0.0;  // no solution
	return ( c - dot( normal, start ) ) / denom;

}

// Given angle alpha, 0 <= alpha < 2*PI and radius r, return the area above an arc
// subtended by angle alpha.
float areaAboveArc( in float r, in float alpha, in float x, in float y ) {

	float sectionArea = (alpha / 2.0) * r * r;
	float triangleArea = x * y;

	return sectionArea - triangleArea;

}

// Find the area of overlap of two circles of radii r1 and r2 with centers distance dist apart.
float overlap( in float r1, in float r2, in float dist ) {

	if ( r1 + r2 <= dist ) return 0.0;
	if ( r1 >= r2 + dist - 0.05 || r2 >= r1 + dist - 0.05 ) return 1.0;

	float s1 = ( dist * dist + r1 * r1 - r2 * r2 ) / ( 2.0 * dist * r1 );
	float s2 = ( dist * dist + r2 * r2 - r1 * r1 ) / ( 2.0 * dist * r2 );
	float s3 =
		( - dist + r1 + r2 ) *
		( dist - r1 + r2 ) *
		( dist + r1 - r2 ) *
		( dist + r1 + r2 );

	float t1 = r1 * r1 * acos( clamp( s1, - 1.0, 1.0 ) );
	float t2 = r2 * r2 * acos( clamp( s2, - 1.0, 1.0 ) );
	float t3 = 0.5 * sqrt( max( 0.0, s3 ) );

	float A = t1 + t2 - t3;
	return A;

}

#if NUM_SHADOW_PLANETS > 0
// Find the proportion of the sun disk eclipsed by the planet disk.
// We assume that the planet is much closer than the sun so that
// the whole disk of the planet is closer and the proportion of overlap
// is the proportion of eclipse.
float proportionEclipsed( in vec3 pos, in vec3 sunCenter, in float sunRadius,
						  in vec3[NUM_SHADOW_PLANETS] planetCenters,
						  in float[NUM_SHADOW_PLANETS] planetRadii ) {

	float eclipsed = 0.0;

	// First reduce to a plane orthogonal to the line from pos to sunCenter, with const 1.
	sunCenter = sunCenter - pos;
	float sunDist = length( sunCenter );
	vec3 normal = sunCenter / sunDist;

	for (int idx = 0; idx < NUM_SHADOW_PLANETS; idx++) {

		vec3 planetCenter = planetCenters[idx];
		float planetRadius = planetRadii[idx];

		if (planetRadius > 0.0 ) {

			planetCenter -= pos;

			float t = planeIntersectionParam( normal, sunDist, vec3( 0.0 ), planetCenter);
			// unless planet and sun are in the same direction, there can't be any eclipse.
			if ( t <= 0.0 ) continue;

			planetCenter *= t;
			planetRadius *= t;

			float dist = length( sunCenter - planetCenter );

			eclipsed += overlap( sunRadius, planetRadius, dist );
		}
	}
	eclipsed /= PI * sunRadius * sunRadius;

	return clamp( eclipsed , 0.0, 1.0 );

}
#endif	// NUM_SHADOW_PLANETS > 0

#ifdef HAS_RINGS

// discard intersection if it is on the other side of the planet.
vec3 linePlaneIntersection( in vec3 normal, in vec3 pos, in vec3 lightPos ) {

	vec3 direction = lightPos - pos;
	//pos = pos - center;
	//lightPos = lightPos - center;
	if ( dot( lightPos, pos ) <= 0.0 )
		 return vec3( 0.0 ); // sun on other side of planet

	float denom = dot( normal, direction );
	if ( denom == 0.0 ) return vec3( 0.0 );

	float t = - dot( normal, pos ) / denom;

	vec3 intersection = direction * t + pos;

	if ( dot( lightPos, intersection ) < 0.0 ) return vec3( 0.0 );

	return intersection;

}

float computeLightFraction( in vec3 normal, in vec3 center, in vec3 pos, in vec3 lightPos,
					 float ringInner, float ringOuter ) {

	pos -= center;
	lightPos -= center;
	vec3 intersection = linePlaneIntersection( normal, pos, lightPos );
	float radius = length( intersection );
	if ( radius < ringInner || radius > ringOuter ) return 1.0;
	float u = ( radius - ringInner ) / ( ringOuter - ringInner );

	vec4 texelColor = texture2D( ringAlphaMap, vec2( 0.5, u ) );
	texelColor = mapTexelToLinear( texelColor );

	float scatterCoeff = cosTheta < 0.001
		? 0.0 : pow( 1.0 - texelColor.g, 1.0 / ( 2.0 * cosTheta ) );
	return scatterCoeff;

}

#endif // HAS_RINGS

// Height of center of disk is r0
float getDiskComScalar( float r0 ) {

	return ( 1.0 + r0 ) / 2.0;

}

float proportionAboveHorizonAndCom(
	const in float c,
	const in vec3 normal,
	const in vec3 sunCenter,
	float radius,
	out vec3 com
) {

	float offset = dot( normal, sunCenter ) - c;
	com = sunCenter;

	if ( offset >= radius ) return 1.0;
	if ( offset <= - radius ) return 0.0;

	float cos_alpha = - offset / radius;
	float alpha = acos( cos_alpha );
	float proportion = ( alpha - cos_alpha * sin( alpha ) ) / PI;
	float comScalar = getDiskComScalar( cos_alpha );

	com += normal * radius * comScalar;
	return clamp( proportion, 0.0, 1.0 );

}

void getPointDirectLightIrradianceWithPos( const in PointLight pointLight,
		  const in GeometricContext geometry,
		  const in vec3 lightPos,
		  out IncidentLight directLight ) {

		vec3 lVector = lightPos - geometry.position;
		directLight.direction = normalize( lVector );

		float lightDistance = length( lVector );

		directLight.color = pointLight.color;
		directLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );
		directLight.visible = ( directLight.color != vec3( 0.0 ) );

	}

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	//#include <lights_physical_fragment>
	PhysicalMaterial material;
	//#include <lights_fragment_begin>
GeometricContext geometry;

geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = normalize( vViewPosition );

#ifdef CLEARCOAT

	geometry.clearcoatNormal = clearcoatNormal;

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	vec3 com;
	float proportion;

#ifdef FWD_SCATTER
	vec4 alphaTexelColor = texture2D( alphaMap, vec2( 0.5, vUv ) );
	alphaTexelColor = mapTexelToLinear( alphaTexelColor );
	vec4 fwdScatterTexelColor = texture2D( map, vec2( 0.5, vUv ) );
	//fwdScatterTexelColor = mapTexelToLinear( fwdScatterTexelColor );
	//fwdScatterTexelColor /= alphaTexelColor.g * alphaTexelColor.g;
	material.diffuseColor = diffuseColor.rgb;
	if ( ringAlphaPremult ) material.diffuseColor /= alphaTexelColor.g;
#else
	material.diffuseColor = diffuseColor.rgb;
#endif // FWD_SCATTER

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		lightFraction = 1.0;

#if NUM_SHADOW_PLANETS > 0
		// Must compute light fraction with original pointLight.position.
		lightFraction -= proportionEclipsed(geometry.position,
											pointLight.position, sunRadius,
											sPlanetCenters, sPlanetRadii);
		lightFraction = clamp( lightFraction, 0.0, 1.0 );
#endif // NUM_SHADOW_PLANETS;

		float c = 1.0;
#ifdef FWD_SCATTER
		vec3 diff = pointLight.position - geometry.position;
		c = dot( geometry.normal, diff );
		float d = dot( normalize( geometry.position ), normalize( diff ) );
		if ( c < 0.0 ) {

			diff = diff - 2.0 * c * geometry.normal;
			pointLight.position = geometry.position + diff;

			float scatterCoeff = cosTheta < 0.001
				? 0.0 : pow( 1.0 - alphaTexelColor.g, 1.0 / ( fwdScatterFF * cosTheta ) );

			pointLight.color *= scatterCoeff;

		}
#ifdef DUST_RING
	if ( c > 0.0 ) {

		material.diffuseColor *= 0.0;
		diffuseColor *= 0.0;

	} else {
		float radius = length( geometry.position - ringCenter );
		float uu =
			( radius - ringInnerRadius ) / ( ringOuterRadius - ringInnerRadius );
		uu -= 0.5;
		diffuseColor.a = d * ALPHA_FF * ( 0.25 - uu * uu );
	}
#endif // DUST_RING
#endif // FWD_SCATTER

#ifdef HAS_RINGS
		// It seems like this should be up with proportionEclipsed(), but if it
		// is, we don't get any ring shadows on Saturn.
		lightFraction *= computeLightFraction(ringNormal, ringCenter, geometry.position,
											 pointLight.position, ringInnerRadius, ringOuterRadius );
		// The division is a hack because I haven't figured out why things come out
		//	too bright with a ShaderMaterial that imitates MeshStandardMaterial.

#endif // HAS_RINGS

		// The division is a hack because I haven't figured out why things come out
		//	too bright with a ShaderMaterial that imitates MeshStandardMaterial.
		pointLight.color *= lightFraction / brightnessFactor;

		proportion = proportionAboveHorizonAndCom(
			dot( geometry.normal, geometry.position ),
			geometry.normal,
			pointLight.position,
			sunRadius,
			com );

		pointLight.color *= proportion;
		pointLight.position = com;

#ifdef HAS_OPP_SURGE
		if ( c > 0.0 ) {  // Rings should have surge only on front side.
			vec3 incidentDir = normalize( pointLight.position - geometry.position );
			float angle = acos( dot( geometry.viewDir, incidentDir ) );
			if ( angle < oppSurgeRadians ) {
				float proportion = 1.0 - angle / oppSurgeRadians;
				float boost = proportion * oppSurgeAmount;
				pointLight.color *= ( 1.0 + boost );
			}
		}
#endif // HAS_OPP_SURGE

		//getPointDirectLightIrradianceWithPos(
		getPointDirectLightIrradiance(
			pointLight,
			geometry,
			//com,
			directLight
		);

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		directLight.color *= all( bvec3( pointLight.shadow, directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );
#ifdef FWD_SCATTER
		geometry.normal *= - 1.0;
#endif // FWD_SCATTER
	}

#ifdef SHINE_BACK

	// Treat "shineback" from a planet as a pointlight from
	// the center of that planet.

	PointLight shinebackLight;

	vec3 toPlanet = shinebackCenter - geometry.position;
	float planetDist = length( toPlanet );
	vec3 toSun = pointLight.position - geometry.position;
	float sunDist = length( toSun );

	float angle = acos( dot( toPlanet, toSun ) / ( sunDist * planetDist ) );
	shinebackLight.position = shinebackCenter;

	// The shineback fudge factor is to make old-moon-in-the-new-moon's-arms
	// look about right.  The Earth equivalent is barely visible.
	// The angle business is a rough estimate of what proportion of the visible
	// side of the shineback planet is visible.
	float horizonAngle = asin( min( 1.0, shinebackRadius / planetDist ) );
	angle = max( 0.0, angle - horizonAngle );
	shinebackLight.color = shinebackColor * ( angle / PI ) * ( 1.0 - shinebackEclipsed ) *
					   shinebackRadius * shinebackRadius * sunIntensity * SHINE_BACK_FF;
	// PointLight.distance is cutoff distance, not distance of light.  0.0 = infinite.
	shinebackLight.distance = 0.0;
	shinebackLight.decay = 1.0;
	getPointDirectLightIrradiance( shinebackLight, geometry, directLight );
	RE_Direct( directLight, geometry, material, reflectedLight );
#endif // SHINE_BACK

#endif // ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )


#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotDirectLightIrradiance( spotLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		directLight.color *= all( bvec3( spotLight.shadow, directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}

#endif // ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directLight.color *= all( bvec3( directionalLight.shadow, directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}

#endif // ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

	}

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	irradiance += getLightProbeIrradiance( lightProbe, geometry );

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );

		}

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif

	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	// this is a stub for the transparency model
	#ifdef TRANSPARENCY
		diffuseColor.a *= saturate( 1. - transparency + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) );
	#endif

	gl_FragColor = vec4( outgoingLight, diffuseColor.a );

	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;

function vec3Array( len ) {

	let array = [];
	for ( let idx = 0; idx < len; idx ++ ) {

		array.push( new Vector3() );

	}

	return array;

}

function scalarArray( len ) {

	return Array( len ).fill( 0 );

}

class MaterialBuilder {

	constructor() {

		this.defines = {
			DISTANCE: '',
			NUM_POINT_LIGHTS: '1',
			USE_LOGDEPTHBUF: '',
			NUM_SHADOW_PLANETS: '0',
		};

		this.myUniforms = {
			emissive: { value: Utils.black },
			diffuse: { value: new Color( 0xffffff ) },
			opacity: { value: 1.0 },
			roughness: { value: 0.0 },
			metalness: { value: 1.0 },
			uvTransform: { value: new Matrix3() },
			sunRadius: { value: 0.0 },
			brightnessFactor: { value: 3.0 },
		};

		this.materialParams = {
			defines: this.defines,
			side: FrontSide,
			lights: true,
			opacity: 1.0,

			vertexShader: vertexShader,
			fragmentShader: fragmentShader,

			// debugging
			//wireframe: true,
		};

		this.mapUpdatesNeeded = [];

	}

	addMap( map, color ) {

		this.myUniforms.map = { value: map };
		this.mapUpdatesNeeded.push( 'map' );

		this.myUniforms.diffuse = {
			value: color || Utils.white,
		};

	}

	addNormalMap( normalMap ) {

		this.myUniforms.normalMap = { value: normalMap };
		this.mapUpdatesNeeded.push( 'normalMap' );

	}

	setShineback( color, shinebackFF ) {

		this.defines.SHINE_BACK = '';
		this.defines.SHINE_BACK_FF = shinebackFF;

		this.myUniforms.shinebackCenter = { value: new Vector3() };
		this.myUniforms.shinebackRadius = { value: 0.0 };

		this.myUniforms.shinebackColor = { value: new Color( color ) };
		this.myUniforms.shinebackEclipsed = { value: 0.0 };
		this.myUniforms.sunIntensity = { value: 1.0 };

	}

	setFwdScatter( fwdScatterFF ) {

		if ( fwdScatterFF ) {

			this.defines.FWD_SCATTER = '';
			this.myUniforms.ringAlphaPremult = { value: false };
			this.myUniforms.cosTheta = { value: 0 };
			this.myUniforms.fwdScatterFF = { value: fwdScatterFF };

		}

	}

	setDustRing( dusty, alphaFF ) {

		if ( dusty ) {

			this.defines.DUST_RING = '';
			this.defines.ALPHA_FF = alphaFF;

		}

	}

	setRingMaterial( map, alphaMap, color, brightnessFactor ) {

		color = color || Utils.white;
		this.materialParams.transparent = true;
		this.materialParams.side = DoubleSide;

		this.defines.DOUBLE_SIDED = '';

		this.myUniforms.map = { value: map };
		this.mapUpdatesNeeded.push( 'map' );

		if ( alphaMap ) {

			this.defines.USE_ALPHAMAP = '';
			this.myUniforms.alphaMap = { value: alphaMap };
			this.mapUpdatesNeeded.push( 'alphaMap' );

		}

		this.myUniforms.diffuse = { value: color };
		this.myUniforms.uvTransform = { value: new Matrix3() };

		this.myUniforms.brightnessFactor.value = brightnessFactor || 5.0;
		this.myUniforms.ringCenter = { value: new Vector3() };
		this.myUniforms.ringInnerRadius = { value: 1.0 };
		this.myUniforms.ringOuterRadius = { value: 1.0 };

	}

	addShadowPlanets( numShadows ) {

		if ( numShadows > 0 ) {

			this.defines.NUM_SHADOW_PLANETS = '' + numShadows;
			this.myUniforms.sPlanetCenters =
				{ type: 'v3v', value: vec3Array( numShadows ) };
			this.myUniforms.sPlanetRadii =
				{ type: 'fv', value: scalarArray( numShadows ) };

		}

	}

	addRing( ringAlphaMap ) {

		this.myUniforms.ringCenter = { value: new Vector3() };
		this.myUniforms.ringNormal = { value: new Vector3() };
		this.myUniforms.ringAlphaMap = { value: ringAlphaMap };
		this.myUniforms.ringInnerRadius = { value: 1.0 };
		this.myUniforms.ringOuterRadius = { value: 1.0 };
		this.myUniforms.cosTheta = { value: 0 };

		this.defines.HAS_RINGS = '';

		this.mapUpdatesNeeded.push( 'ringAlphaMap' );

	}

	setOppositionSurge( radians, amount ) {

		this.myUniforms.oppSurgeRadians = { value: radians };
		this.myUniforms.oppSurgeAmount = { value: amount };
		this.defines.HAS_OPP_SURGE = '';

	}

	build() {

		let uniforms =
			UniformsUtils.merge(
				[
					UniformsLib.specularmap,
					UniformsLib.envmap,
					UniformsLib.aomap,
					UniformsLib.lightmap,
					UniformsLib.emissivemap,
					UniformsLib.bumpmap,
					UniformsLib.normalmap,
					UniformsLib.displacementmap,
					UniformsLib.roughnessmap,
					UniformsLib.metalnessmap,
					UniformsLib.fog,
					UniformsLib.lights,
					this.myUniforms,
				]
			);

		let len = this.mapUpdatesNeeded.length;
		for ( let idx = 0; idx < len; idx ++ ) {

			if ( this.mapUpdatesNeeded[ idx ] )
				uniforms[ this.mapUpdatesNeeded[ idx ] ].value.needsUpdate = true;

		}

		this.materialParams.uniforms = uniforms;

		let material = new ShaderMaterial( this.materialParams );
		if ( this.myUniforms.map ) {

			material.map = this.myUniforms.map.value;

		}

		return material;

	}

}

export default MaterialBuilder;
