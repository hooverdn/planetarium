/*
 * (MIT License)
 * Copyright © 2018-2024  Douglas N. Hoover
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
	DataTexture,
	DoubleSide,
	FrontSide,
	Matrix3,
	NearestFilter,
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
	#define IOR
	#define SPECULAR
#endif

uniform vec3 diffuse;
uniform float roughness;
uniform float metalness;
uniform float opacity;

uniform float sunRadius;
uniform float colorMax;

#if NUM_SHADOW_PLANETS > 0
	uniform vec3 sPlanetCenters[NUM_SHADOW_PLANETS];
	uniform float sPlanetRadii[NUM_SHADOW_PLANETS];
#endif // NUM_SHADOW_PLANETS > 0

#if NUM_IRREGULAR_SHADOWS > 0
	uniform int activeIrregularShadows;
	struct IrregularShadow {
		vec3 position;
		vec3 normal;
		vec3 u;
		vec3 v;
		float radiusIncrem;
		//int layers;
		sampler2D shadeMap;
	};
	uniform IrregularShadow irregularShadows[NUM_IRREGULAR_SHADOWS];
#endif // NUM_IRREGULAR_SHADOWS > 0

#ifdef HAS_RINGS
	uniform vec3 ringNormal;
	uniform vec3 ringCenter;
	uniform float ringInnerRadius;
	uniform float ringOuterRadius;
	uniform sampler2D ringAlphaMap;
	uniform float ringAlphaFF;
	uniform float cosTheta;
#endif // HAS_RINGS
#ifdef FWD_SCATTER
	uniform vec3 ringCenter;
	uniform float ringInnerRadius;
	uniform float ringOuterRadius;
	uniform bool ringAlphaPremult;
	uniform float cosTheta;
	uniform float fwdScatterFF;
	uniform float ringLuminosityFF;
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

// Use for position of current vertex.
varying vec3 vViewPosition;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <bsdfs>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

#if NUM_IRREGULAR_SHADOWS > 0

float getIndex( float ct, float theta ) {

	if ( ct <= 1.1 ) return 0.0;
	float angleIncrem = PI / ct;
	theta -= angleIncrem;
	if ( theta < 0.0 ) theta += 2.0 * PI;

	if (isnan(theta/(2.0*angleIncrem))) return 0.0;
	return theta / (2.0 * angleIncrem );
}

float getSamplerValue( sampler2D sampler, float kdx ) {

	// For debugging/finding a shadow easily
	//return 1.0;

	float idx = floor( kdx / 40.0 );
	float j = kdx - idx * 40.0;
	float jdx = floor( j / 4.0 );
	float rem = j - jdx * 4.0;

	float u = (idx + 0.1) / 40.0;
	float v = (jdx + 0.1) / 10.0;

	if ( u < 0.0 || u >= 1.0 || v < 0.0 || v  >= 1.0 ) return 0.0;
	vec4 texelColor = texture( sampler, vec2( v, u ) );

	float color = 0.0;
	if ( rem >= 2.5 ) color = texelColor.a;
	else if ( rem >= 1.5 ) color = texelColor.b;
	else if ( rem >= 0.5 ) color = texelColor.g;
	else color = texelColor.r;

	return color;

}

float getLerpValue( float theta, sampler2D texture, float start, float ct ) {

	if (isnan(theta) ) return 0.5;

	float kdx = getIndex( ct, theta );
	float kdxFloor = floor( kdx );
	float kdxCeil = kdx == kdxFloor ? kdxFloor : kdxFloor + 1.0;
	if (kdxCeil == ct ) kdxCeil = 0.0;

	float t = kdx - kdxFloor;

	return (1.0 - t) * getSamplerValue( texture, start + kdxFloor ) +
			 t * getSamplerValue( texture, start + kdxCeil );

}

float getShadowValue( const float layer, const float theta, const sampler2D shade ) {

	const float layerCt = 40.0; // ??
	if (layer >= layerCt) return 0.0;
	float layer1 = floor( layer );
	float start1 = layer1 * layer1;
	float ct1 = 2.0 * layer1 + 1.0;

	float val1 = getLerpValue( theta, shade, start1, ct1 );

	float t = layer - layer1;
	if (t == 0.0) return val1;

	float layer2 = layer1 + 1.0;
	float start2 = layer2 * layer2;
	float ct2 = 2.0 * layer2 + 1.0;

	float val2 = getLerpValue( theta, shade, start2, ct2 );

	return (1.0 - t) * val1 + t * val2;

}

float getShadowAtPoint(vec3 ctr, vec3 normal, vec3 u, vec3 v, float radiusIncrem,
						vec3 pt, sampler2D shade ) {

	vec3 offset = ctr - pt;
	offset -= normal * dot( normal, offset );
	float r = length( offset );
	float layer = r / radiusIncrem;

	float theta = r == 0.0 ? 0.0 : acos( dot( offset, v ) / r );

	vec3 cr = cross( offset, v );
	if ( dot(cr, normal ) < 0.0 ) theta = 2.0 * PI - theta;

	return getShadowValue( layer, theta, shade );

}

#endif // NUM_IRREGULAR_SHADOWS > 0


// Return t such that dot( ( 1 - t ) * start + t * end, normal ) = c.
float planeIntersectionParam( in vec3 normal, in float c, in vec3 start, in vec3 end ) {

	vec3 direction = end - start;
	float denom = dot( normal, direction );

	if ( denom == 0.0 ) return 0.0;  // no solution
	return ( c - dot( normal, start ) ) / denom;

}

float smin = 0.5;
float smax = 1.0 / ( 1.0 + exp( - 1.0 ) );
float sigmoid( float x ) {
	if ( x == 0.0 || x == 1.0 ) return x;
	return ( 1.0 / ( 1.0 + exp( - x ) ) - smin ) / (smax - smin);
}

// Find the area of overlap of two circles of radii r1 and r2 with centers
// distance dist apart.
// Wolfram algorithm.
float overlap( in float r1, in float r2, in float dist ) {

	if ( r1 + r2 <= dist ) return 0.0;

	// The margin is to remove a glittering edge-of-night that we get otherwise.
	float margin = 0.999;
	if ( r1 / ( r2 + dist ) >= margin ) {

		return PI * r2 * r2  * min( 1.0, r1 / ( r2 + dist ) ); ;;

	} else if ( r2 / ( r1 + dist ) >= margin ) {

		return PI * r1 * r1 * min( 1.0, r2 / ( r1 + dist ) ); ;

	}

	float d1 = ( dist * dist + r1 * r1 - r2 * r2 ) / ( 2.0 * dist );
	float A1 = r1 * r1 * acos( clamp( d1 / r1, -1.0, 1.0 ) ) - d1 * sqrt( max( 0.0, r1 * r1 - d1 * d1 ) );

	float d2 = ( dist * dist + r2 * r2 - r1 * r1 ) / ( 2.0 * dist );
	float A2 = r2 * r2 * acos( clamp( d2 / r2, -1.0, 1.0 ) ) - d2 * sqrt( max( 0.0, r2 * r2 - d2 * d2 ) );

	return A1 + A2;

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
	sunCenter -= pos;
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

			// Bringing sun to planet, instead of the other way around,
			// seems to reduce artifacts.
			float sunRadius2 = sunRadius / t;
			vec3 sunCenter2 = sunCenter / t;
			float sunArea = PI * sunRadius2 * sunRadius2;

			float dist = length( sunCenter2 - planetCenter );

			eclipsed += overlap( sunRadius2, planetRadius, dist ) / sunArea;
		}
	}

#if NUM_IRREGULAR_SHADOWS > 0

	for (int kdx = 0; kdx < activeIrregularShadows; kdx++) {

		//IrregularShadow irregularShadow = irregularShadows[kdx];

		eclipsed += getShadowAtPoint(
			irregularShadows[kdx].position,
			irregularShadows[kdx].normal,
			irregularShadows[kdx].u,
			irregularShadows[kdx].v,
			irregularShadows[kdx].radiusIncrem,
			pos,
			irregularShadows[kdx].shadeMap
		);
	}

#endif // NUM_IRREGULAR_SHADOWS > 0

	return clamp( eclipsed , 0.0, 1.0 );

}
#endif	// NUM_SHADOW_PLANETS > 0

#ifdef HAS_RINGS

// discard intersection if it is on the other side of the planet.
vec3 linePlaneIntersection( in vec3 normal, in vec3 pos, in vec3 lightPos ) {

	vec3 direction = lightPos - pos;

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

	float texelColorG = texture( ringAlphaMap, vec2( 0.5, u ) ).g / ringAlphaFF;

	float scatterCoeff = cosTheta < 0.001
		? 0.0 : pow( 1.0 - texelColorG, 1.0 / ( 2.0 * cosTheta ) );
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


void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>

	// accumulation
	#include <lights_physical_fragment>

	// Replaces
	//#include <lights_fragment_begin

	vec3 radiance = vec3( 0.0 );;
	vec3 iblIrradiance = vec3( 0.0 );;
	vec3 clearcoatRadiance = vec3( 0.0 );

	GeometricContext geometry;
	geometry.position = - vViewPosition;
	geometry.normal = normal;
	geometry.viewDir = normalize( vViewPosition );

	IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	vec3 com;
	float proportion;

#ifdef FWD_SCATTER
	vec4 alphaTexelColor = texture( alphaMap, vec2( 0.5, vUv ) );
	material.diffuseColor = diffuseColor.rgb;
	if ( ringAlphaPremult ) material.diffuseColor /= alphaTexelColor.g;
#else
	material.diffuseColor = diffuseColor.rgb;
#endif // FWD_SCATTER

	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		lightFraction = 1.0;

#if NUM_SHADOW_PLANETS > 0 || NUM_IRREGULAR_SHADOWS > 0
		// Must compute light fraction with original pointLight.position.
		lightFraction *= 1.0 -  proportionEclipsed(geometry.position,
											pointLight.position, sunRadius,
											sPlanetCenters, sPlanetRadii);
		lightFraction = clamp( lightFraction, 0.0, 1.0 );
#endif // NUM_SHADOW_PLANETS;

		float c = 1.0;
#ifdef FWD_SCATTER
		vec3 diff = pointLight.position - geometry.position;
		vec3 diffDir = normalize( diff );
		c = dot( geometry.normal, diff );
		float d = dot( normalize( geometry.position ), diffDir );
		float cameraDot = dot( diffDir, normalize( cameraPosition - geometry.position ) );

		if ( c <= 0.0 ) {

			pointLight.position -= 2.0 * c * geometry.normal;

			float scatterCoeff = cosTheta < 0.001
				? 0.0 : 1.3 * pow( 1.0 - alphaTexelColor.g, 1.0 / ( fwdScatterFF * cosTheta ) );

			material.diffuseColor *= ( 1.0 - alphaTexelColor.g ) * fwdScatterFF * cosTheta;
			pointLight.color *= scatterCoeff;

		} else {

			pointLight.color *= ringLuminosityFF;

		}

#ifdef DUST_RING
		if ( c > 0.0 ) { // || cameraDot <= 0.0 ) {

			material.diffuseColor *= 0.0;
			diffuseColor *= 0.0;

		} else {
			float radius = length( geometry.position - ringCenter );
			float uu =
				( radius - ringInnerRadius ) / ( ringOuterRadius - ringInnerRadius );
			uu -= 0.5;
			//diffuseColor *= vec4( vec3( d * ALPHA_FF * ( 0.25 - uu * uu ) ), diffuseColor.a );
			diffuseColor.a = abs( cameraDot ) * d * ALPHA_FF * ( 0.25 - uu * uu );
			material.diffuseColor *= diffuseColor.rgb;

			// For "reverse opp surge" seen in some photos.
			// So far, doesn't look good.
			// vec3 incidentDir = normalize( geometry.position - lightPos );
			// float angle = acos( dot( geometry.viewDir, incidentDir ) );
			// if ( angle < 0.01 ) {
			// 	float proportion = 1.0 - angle / 0.01;
			// 	float boost = proportion * 5.0;
			// 	diffuseColor.a *= ( 1.0 + boost );
			// }

		}

#endif // DUST_RING
#endif // FWD_SCATTER
	//vec3 totalEmissiveRadiance = emissive;

#ifdef HAS_RINGS
		// It seems like this should be up with proportionEclipsed(), but if it
		// is, we don't get any ring shadows on Saturn.
		lightFraction *= computeLightFraction(ringNormal, ringCenter, geometry.position,
											 pointLight.position, ringInnerRadius, ringOuterRadius );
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

		getPointLightInfo( pointLight, geometry, directLight );

		// Adjust pointLight
		float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
		if (dotNL > 0.0) {
			float maxColor = max(directLight.color.r,
								 max(directLight.color.g,directLight.color.b));
			float factor = maxColor*dotNL;
			const float margin = 0.12;
			if (factor > (1.0 + margin) * colorMax) {
				directLight.color *= colorMax / factor;
			} else if (factor > (1.0 - margin) * colorMax) {

				directLight.color *=
					(1.0 - margin) * colorMax / ((factor + (1.0 - margin) * colorMax)/2.0);
			}
		}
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
	//shinebackLight.color = shinebackColor * ( angle / PI ) * ( 1.0 - shinebackEclipsed ) *
	//				   shinebackRadius * shinebackRadius * sunIntensity * 7.0 * SHINE_BACK_FF;
	shinebackLight.color = shinebackColor * ( angle / PI ) * ( 1.0 - shinebackEclipsed ) *
					   shinebackRadius * shinebackRadius * min(sunIntensity, colorMax) * 7.0 * SHINE_BACK_FF;
	// PointLight.distance is cutoff distance, not distance of light.  0.0 = infinite.
	shinebackLight.distance = 0.0;
	shinebackLight.decay = 2.0;
	getPointLightInfo( shinebackLight, geometry, directLight );
	RE_Direct( directLight, geometry, material, reflectedLight );
#endif // SHINE_BACK

#endif // ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

// From lights_fragment_begin - compiler errors if we don't include them.
#if defined( RE_IndirectDiffuse )

	//vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );

#endif // RE_IndirectDiffuse
#if defined( RE_IndirectSpecular )

	//vec3 radiance = vec3( 0.0 );
	//vec3 clearcoatRadiance = vec3( 0.0 );

#endif // RE_IndirectSpecular

	//#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	//#include <aomap_fragment>

	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;

	vec3 outgoingLight = totalDiffuse; // + totalEmissiveRadiance;

	#include <output_fragment>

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
			// needed for rings
			opacity: { value: 1.0 },
			roughness: { value: 0.0 },
			metalness: { value: 1.1 },
			uvTransform: { value: new Matrix3() },
			sunRadius: { value: 0.0 },
			brightnessFactor: { value: 3.2 },
			colorMax: { value: 3.0 },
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

	setColorMax( colorMax ) {

		this.myUniforms.colorMax.value = colorMax;

	}

	setFwdScatter( fwdScatterFF, ringLuminosityFF ) {

		if ( fwdScatterFF ) {

			this.defines.FWD_SCATTER = '';
			this.myUniforms.ringAlphaPremult = { value: false };
			this.myUniforms.cosTheta = { value: 0 };
			this.myUniforms.fwdScatterFF = { value: fwdScatterFF };
			this.myUniforms.ringLuminosityFF =
				{ value: ringLuminosityFF || fwdScatterFF };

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

	addShadowPlanets( numShadows, numIrregular ) {

		this.defines.NUM_SHADOW_PLANETS = '' + numShadows;
		if ( numShadows > 0 ) {

			this.myUniforms.sPlanetCenters =
				{ type: 'v3v', value: vec3Array( numShadows ) };
			this.myUniforms.sPlanetRadii =
				{ type: 'fv', value: scalarArray( numShadows ) };

		}

		this.defines.NUM_IRREGULAR_SHADOWS = '' + ( numIrregular || 0 );
		if ( numIrregular > 0 ) {

			this.myUniforms.activeIrregularShadows = { value: 0 };
			this.myUniforms.irregularShadows = { value: [] };

			for ( let idx = 0; idx < numIrregular; idx ++ ) {

				const data = new Uint8ClampedArray( 40 * 40 );
				const irreg = {
					position: new Vector3(),
					normal: new Vector3(),
					u: new Vector3(),
					v: new Vector3(),
					radiusIncrem: 0.1,
					shadeMap: new DataTexture( data, 10, 40 ),
				};
				irreg.shadeMap.magFilter = NearestFilter;
				irreg.shadeMap.minFilter = NearestFilter;

				this.myUniforms.irregularShadows.value.push( irreg );

			}

		}

	}

	addRing( ringAlphaMap, ringAlphaFF ) {

		this.myUniforms.ringCenter = { value: new Vector3() };
		this.myUniforms.ringNormal = { value: new Vector3() };
		this.myUniforms.ringAlphaMap = { value: ringAlphaMap };
		this.myUniforms.ringAlphaFF = { value: ringAlphaFF };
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
