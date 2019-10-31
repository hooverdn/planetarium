
const ringVertexShader = `
#define STANDARD

varying vec3 vViewPosition;
varying vec3 vWorldPosition;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif

#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

#ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
    vWorldPosition = worldPosition.xyz;

	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`;

// ***************************************

const ringFragmentShader = `
//#extension GL_OES_standard_derivatives : enable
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
varying vec3 vWorldPosition;
uniform vec3 planetCenter;
uniform vec3 sunCenter;
uniform float planetRadiusSq;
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

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( 1.0, 1.0, 1.0, /*diffuse,*/ opacity );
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

		getPointDirectLightIrradiance( pointLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		directLight.color *= all( bvec3( pointLight.shadow, directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
		#endif
        lightFraction = distanceSqFromLine(vWorldPosition, sunCenter,
		/*pointLights[ i ].position,*/
                                           planetCenter, planetRadiusSq);
        directLight.color *= lightFraction;
		//directLight.color = vec3( 0.0, 1.0, 0.0 );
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


function createRingMaterial( map, alphaMap, color ) {

	let uniforms = THREE.UniformsUtils.merge( [
		THREE.UniformsLib.specularmap,
		THREE.UniformsLib.envmap,
		THREE.UniformsLib.aomap,
		THREE.UniformsLib.lightmap,
		THREE.UniformsLib.emissivemap,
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
			sunCenter: { value: new THREE.Vector3() },
			planetCenter: { value: new THREE.Vector3() },
			planetRadiusSq: { value: 0.0 },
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

		vertexShader: ringVertexShader,
		fragmentShader: ringFragmentShader

	} );

	return ringMaterial;

}

const ringedPlanetFragmentShader = `
//#extension GL_OES_standard_derivatives : enable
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
varying vec3 vWorldPosition;
uniform vec3 planetNorthPole;
uniform vec3 planetCenter;
uniform vec3 sunCenter;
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

float computeLightFraction( in vec3 pole, in vec3 center, in vec3 pos, in vec3 lightPos,
                     float ringInner, float ringOuter ) {

    vec3 intersection = linePlaneIntersection( pole, center, pos, lightPos );
    float radius = length( intersection );
    if ( radius < ringInner || radius > ringOuter ) return 1.0;
    //if ( dot( pole, pos - center ) > radius ) return 1.0;
	//return 0.0;
    float u = ( radius - ringInner ) / ( ringOuter - ringInner );
	//return saturate( u / 2.0 );

	vec4 texelColor = texture2D( ringAlphaMap, vec2( 0.5, u ) );
	texelColor = mapTexelToLinear( texelColor );

    return 1.0 - texelColor.g;

}

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( 1.0, 1.0, 1.0, /*diffuse,*/ opacity );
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

		getPointDirectLightIrradiance( pointLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		directLight.color *= all( bvec3( pointLight.shadow, directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
		#endif
        lightFraction = computeLightFraction(planetNorthPole, planetCenter, vWorldPosition,
											 sunCenter, ringInnerRadius, ringOuterRadius );
        directLight.color *= lightFraction;
		//directLight.color = vec3( 0.0, 1.0, 0.0 );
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
		THREE.UniformsLib.fog,
		THREE.UniformsLib.lights,
		{
			map: { value: map },
			ringAlphaMap: { value: ringAlphaMap },
			color: { value: new THREE.Color( 0 ) }, //color },
			emissive: { value: new THREE.Color( 0x000000 ) },
			diffuse: { value: new THREE.Color( 0xffffff ) },
			transparent: true,
			opacity: { value: 1.0 },
			roughness: { value: 1.0 },
			metalness: { value: 0.0 },
			uvTransform: { value: new THREE.Matrix3() },
			sunCenter: { value: new THREE.Vector3() },
			planetCenter: { value: new THREE.Vector3() },
			planetNorthPole: { value: new THREE.Vector3() },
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
		//FLAT_SHADED: '',
		//PHYSICAL: '',
		//TRANSPARENCY: '',
		USE_LOGDEPTHBUF: '',
		//USE_LOGDEPTHBUF_EXT: '',
	};

	const ringMaterial = new THREE.ShaderMaterial( {

		defines: defines,
		uniforms: uniforms,
		side: THREE.FrontSide,
		lights: true,

		vertexShader: ringVertexShader,
		fragmentShader: ringedPlanetFragmentShader

	} );

	return ringMaterial;

}

export {
	createRingMaterial,
	createRingedPlanetMaterial,
};
