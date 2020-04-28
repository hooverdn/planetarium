import { ShaderChunk, Vector3 } from 'three';

const vertexShader = ShaderChunk.meshphysical_vert;


const ringFragmentShader = `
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
#endif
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
    uniform vec3 planetColor;
	uniform float[NUM_SHADOW_PLANETS] shadowingEclipsed;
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
#include <clearcoat_normalmap_pars_fragment>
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


// Return t such that dot( ( 1 - t ) * start + t * end ), normal ) = c.
float planeIntersectionParam( in vec3 normal, in float c, in vec3 start, in vec3 end ) {

	//vec3 direction = end - start;
    //float denom = dot( normal, direction );

    //if ( denom == 0.0 ) return 0.0;  // no solution unless dot( normal, start ) == c
    return ( c - dot( normal, start ) ) / dot( normal, end - start);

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

	// Imagine that circle 1 has center at vec2( 0, 0 ) and circle 2 has origin at
	// vec2( dist, 0 ).
	if ( r2 - dist >= r1 ) return PI * r1 * r1;
    else if ( r1 - dist >= r2 ) return PI * r2 * r2;

    float x = 0.5 * ( dist + ( r1 * r1 - r2 * r2 ) / dist );
    if ( x < - r1 || x > r1 || ( dist - x ) < -r2 || ( dist - x ) > r2 ) return 0.0;

	float y = sqrt( r1 * r1 - x * x );
	float alpha = acos( x / r1 );
	float beta = acos( ( dist - x ) / r2 );

	return areaAboveArc( r1, 2.0 * alpha, x, y ) + areaAboveArc( r2, 2.0 * beta, dist - x, y );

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

	// First reduce to a plant orthogonal to the line from pos to sunCenter, with const 1.
	sunCenter = sunCenter - pos;
	float sunDist = length( sunCenter );
	sunCenter = sunCenter / sunDist;
	sunRadius = sunRadius / sunDist;

    for (int idx = 0; idx < NUM_SHADOW_PLANETS; idx++) {

	    vec3 planetCenter = planetCenters[idx];
		float planetRadius = planetRadii[idx];

        if (planetRadius != 0.0 ) {

			 planetCenter -= pos;

	        float t = planeIntersectionParam( sunCenter, 1.0, vec3( 0.0 ), planetCenter);
    	    // unless planet and sun are in the same direction, there can't be any eclipse.
        	if ( t < 0.0 ) return 0.0;

			planetCenter = t * planetCenter;
			planetRadius *= t;

			float dist = length( sunCenter - planetCenter );

		    eclipsed += overlap( sunRadius, planetRadius, dist ) / ( PI * sunRadius * sunRadius );
		}
	}
	return eclipsed;

}
#endif

// Height of center of disk is r0
float getDiskComScalar( float r0 ) {

    return ( 1.0 + r0 ) / 2.0;

}

float proportionAndComAboveHorizon(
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
    return proportion;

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
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_physical_fragment>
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

	#pragma unroll_loop
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];
#if NUM_SHADOW_PLANETS == 0
        lightFraction = 1.0;
#else
        lightFraction = 1.0 - proportionEclipsed( geometry.position,
                                           pointLight.position, sunRadius,
                                           sPlanetCenters, sPlanetRadii);
#endif
		// The division is a hack because I haven't figured out why things come out
		//  too bright with a ShaderMaterial that imitates MeshStandardMaterial.
        pointLight.color *= lightFraction / brightnessFactor;

        proportion = proportionAndComAboveHorizon(
            dot( geometry.normal, geometry.position ),
            geometry.normal,
            pointLight.position,
            sunRadius,
            com );

        pointLight.color *= proportion;
        pointLight.position = com;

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

#ifdef SHINE_BACK
	    // Treat "shineback" from shadowing planet as a pointlight from
		// the center of that planet.
		vec3 toPlanet = planetCenter - geometry.position;
		float planetDist = length( toPlanet );
		vec3 toSun = pointLight.position - geometry.position;
		float sunDist = length( toSun );

		float angle = acos( dot( toPlanet, toSun ) / ( sunDist * planetDist ) );
    	pointLight.position = planetCenter;
		// The 50M is a fudge factor to make old-moon-in-the-new-moon's-arms
		// look about right.  The Earth equivalent is barely visible.
		// We assume default sunIntensity of 3.0.
	    pointLight.color = planetColor * ( angle / PI ) * ( 1.0 - shadowingEclipsed ) *
						   planetRadius * planetRadius * sunIntensity * 50000000.0;
	    pointLight.distance = 0.0;
    	pointLight.decay = 1.0;
		getPointDirectLightIrradiance( pointLight, geometry, directLight );
		RE_Direct( directLight, geometry, material, reflectedLight );
#endif
	}

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;

	#pragma unroll_loop
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotDirectLightIrradiance( spotLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		directLight.color *= all( bvec3( spotLight.shadow, directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;

	#pragma unroll_loop
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directLight.color *= all( bvec3( directionalLight.shadow, directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop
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

		#pragma unroll_loop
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


function createRingMaterial( map, alphaMap, color, num_shadows ) {

	let uniforms = THREE.UniformsUtils.merge( [
		THREE.UniformsLib.specularmap,
		THREE.UniformsLib.envmap,
		THREE.UniformsLib.aomap,
		THREE.UniformsLib.lightmap,
		THREE.UniformsLib.emissivemap,
		THREE.UniformsLib.bumpmap,
		THREE.UniformsLib.normalmap,
		THREE.UniformsLib.displacementmap,
		THREE.UniformsLib.roughnessmap,
		THREE.UniformsLib.metalnessmap,
		THREE.UniformsLib.fog,
		THREE.UniformsLib.lights,
		{
			map: { value: map },
			alphaMap: { value: alphaMap },
			color: { value: color },
			emissive: { value: new THREE.Color( 0x000000 ) },
			diffuse: { value: new THREE.Color( 0xffffff ) },
			opacity: { value: 1.0 },
			roughness: { value: 1.0 },
			metalness: { value: 0.0 },
			uvTransform: { value: new THREE.Matrix3() },
			sunRadius: { value: 0.0 },
			sPlanetCenters: { type: 'v3v', value: vec3Array( num_shadows ) },
			sPlanetRadii: { type: 'fv', value: scalarArray( num_shadows ) },
			brightnessFactor: { value: 5.0 }, // fudge factor because things come out too bright.
		}
	] );
	uniforms.map.value.needsUpdate = true;
	uniforms.alphaMap.value.needsUpdate = true;


	let defines = {
		USE_UV: '',
		USE_MAP: '',
		USE_ALPHAMAP: '',
		DISTANCE: '',
		NUM_POINT_LIGHTS: '1',
		NUM_SHADOW_PLANETS: '' + num_shadows,
		//FLAT_SHADED: '',
		//PHYSICAL: '',
		//TRANSPARENCY: '',
		USE_LOGDEPTHBUF: '',
		DOUBLE_SIDED: '',
		//FLIP_SIDED: '',
		//USE_LOGDEPTHBUF_EXT: '',
	};

	const ringMaterial = new THREE.ShaderMaterial( {

		defines: defines,
		uniforms: uniforms,
		side: THREE.DoubleSide,
		lights: true,
		transparent: true,
		opacity: 1.0,

		vertexShader: vertexShader,
		fragmentShader: ringFragmentShader

	} );

	return ringMaterial;

}

const ringedPlanetFragmentShader = `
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
uniform vec3 ringNormal;
uniform vec3 ringCenter;
uniform float ringInnerRadius;
uniform float ringOuterRadius;
uniform sampler2D ringAlphaMap;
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
#include <clearcoat_normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

// discard intersection if it is on the other side of the planet.
vec3 linePlaneIntersection( in vec3 normal, in vec3 center, in vec3 pos, in vec3 lightPos ) {

	vec3 direction = lightPos - pos;
    pos = pos - center;
    lightPos = lightPos - center;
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

    vec3 intersection = linePlaneIntersection( normal, center, pos, lightPos );
    float radius = length( intersection );
    if ( radius < ringInner || radius > ringOuter ) return 1.0;
    float u = ( radius - ringInner ) / ( ringOuter - ringInner );

	vec4 texelColor = texture2D( ringAlphaMap, vec2( 0.5, u ) );
	texelColor = mapTexelToLinear( texelColor );

    return 1.0 - texelColor.g;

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
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_physical_fragment>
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

	#pragma unroll_loop
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];
        lightFraction = computeLightFraction(ringNormal, ringCenter, geometry.position,
											 pointLight.position, ringInnerRadius, ringOuterRadius );
		// The division is a hack because I haven't figured out why things come out
		//  too bright with a ShaderMaterial that imitates MeshStandardMaterial.
        pointLight.color *= lightFraction / 3.3;

		getPointDirectLightIrradiance( pointLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		directLight.color *= all( bvec3( pointLight.shadow, directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;

	#pragma unroll_loop
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotDirectLightIrradiance( spotLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		directLight.color *= all( bvec3( spotLight.shadow, directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;

	#pragma unroll_loop
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directLight.color *= all( bvec3( directionalLight.shadow, directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop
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

		#pragma unroll_loop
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

function createRingedPlanetMaterial( map, color, ringAlphaMap, normalMap ) {

	let uniforms = THREE.UniformsUtils.merge( [
		THREE.UniformsLib.specularmap,
		THREE.UniformsLib.envmap,
		THREE.UniformsLib.aomap,
		THREE.UniformsLib.lightmap,
		THREE.UniformsLib.emissivemap,
		THREE.UniformsLib.bumpmap,
		THREE.UniformsLib.normalmap,
		THREE.UniformsLib.displacementmap,
		THREE.UniformsLib.roughnessmap,
		THREE.UniformsLib.metalnessmap,
		THREE.UniformsLib.fog,
		THREE.UniformsLib.lights,
		{
			map: { value: map },
			color: { value: new THREE.Color( 0 ) }, //color },
			emissive: { value: new THREE.Color( 0x000000 ) },
			diffuse: { value: new THREE.Color( 0xffffff ) },
			//transparent: true,
			opacity: { value: 1.0 },
			roughness: { value: 1.0 },
			metalness: { value: 0.5 },
			uvTransform: { value: new THREE.Matrix3() },
			ringCenter: { value: new THREE.Vector3() },
			ringNormal: { value: new THREE.Vector3() },
			ringAlphaMap: { value: ringAlphaMap },
			ringInnerRadius: { value: 1.0 },
			ringOuterRadius: { value: 1.0 },
		}
	] );
	uniforms.map.value.needsUpdate = true;
	uniforms.ringAlphaMap.value.needsUpdate = true;


	let defines = {
		USE_UV: '',
		USE_MAP: '',
		DISTANCE: '',
		NUM_POINT_LIGHTS: '1',
		NUM_SHADOW_PLANETS: 0,
		//FLAT_SHADED: '',
		//PHYSICAL: '',
		//TRANSPARENCY: '',
		USE_LOGDEPTHBUF: '',
		//USE_LOGDEPTHBUF_EXT: '',
	};

	const ringedPlanetMaterial = new THREE.ShaderMaterial( {

		defines: defines,
		uniforms: uniforms,
		side: THREE.FrontSide,
		lights: true,

		vertexShader: vertexShader,
		fragmentShader: ringedPlanetFragmentShader

	} );

	return ringedPlanetMaterial;

}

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

function createShadowedPlanetMaterial( map, color, num_shadows ) {

	let uniforms = THREE.UniformsUtils.merge( [
		THREE.UniformsLib.specularmap,
		THREE.UniformsLib.envmap,
		THREE.UniformsLib.aomap,
		THREE.UniformsLib.lightmap,
		THREE.UniformsLib.emissivemap,
		THREE.UniformsLib.bumpmap,
		THREE.UniformsLib.normalmap,
		THREE.UniformsLib.displacementmap,
		THREE.UniformsLib.roughnessmap,
		THREE.UniformsLib.metalnessmap,
		THREE.UniformsLib.fog,
		THREE.UniformsLib.lights,
		{
			map: { value: map },
			color: { value: color },
			emissive: { value: new THREE.Color( 0x000000 ) },
			diffuse: { value: new THREE.Color( 0xffffff ) },
			opacity: { value: 1.0 },
			roughness: { value: 1.0 },
			metalness: { value: 0.0 },
			uvTransform: { value: new THREE.Matrix3() },
			sunRadius: { value: 0.0 },
			sPlanetCenters: { type: 'v3v', value: vec3Array( num_shadows ) },
			sPlanetRadii: { type: 'fv', value: scalarArray( num_shadows ) },
			brightnessFactor: { value: 3.0 }, // fudge factor because things come out too bright.

			// shineback uniforms
			//planetColor: { value: color },
			//shadowingEclipsed: 0.0,
			//sunIntensity: 1.0,
		}
	] );
	uniforms.map.value.needsUpdate = true;

	let defines = {
		USE_UV: '',
		USE_MAP: '',
		//DISTANCE: '',
		NUM_POINT_LIGHTS: '1',
		NUM_SHADOW_PLANETS: '' + ( num_shadows || 0 ),
		//   SHINE_BACK: '',
		//FLAT_SHADED: '',
		//PHYSICAL: '',
		//TRANSPARENCY: '',
		USE_LOGDEPTHBUF: '',
		//USE_LOGDEPTHBUF_EXT: '',
	};

	const material = new THREE.ShaderMaterial( {

		defines: defines,
		uniforms: uniforms,
		side: THREE.FrontSide,
		lights: true,
		//transparent: true,
		opacity: 1.0,

		vertexShader: vertexShader,
		fragmentShader: ringFragmentShader

	} );

	return material;

}


export {
	createRingMaterial,
	createRingedPlanetMaterial,
	createShadowedPlanetMaterial,
};
