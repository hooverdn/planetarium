

class StarData {

	static getLetter( starDatum ) {

		let bayer = starDatum[ StarData.bayer ];
		if ( ! bayer )
			return undefined;

		bayer = StarData.greekAlphaMap[ bayer ];
		let superscript = starDatum[ StarData.superscript ];

		return superscript ? bayer + '^' + superscript : bayer;

	}

	static getCommonId( starDatum ) {

		let letter = StarData.getLetter( starDatum );
		if ( letter ) return letter;

		let otherName = starDatum[ StarData.otherName ];
		if ( otherName ) {

			console.error( 'otherName', otherName );
			return otherName;

		}

		let variableStarName = starDatum[ StarData.variableStarName ];
		return variableStarName ? variableStarName : '';

		let flamsteed = starDatum[ StarData.flamsteed ];
		if ( flamsteed ) return '' + flamsteed;

	}

}

let ct = 0;
StarData.hr = ct ++;
StarData.flamsteed = ct ++;
StarData.bayer = ct ++;
StarData.superscript = ct ++;
StarData.otherName = ct ++;
StarData.constell = ct ++;
StarData.variableStarName = ct ++;
StarData.ra = ct ++;
StarData.dec = ct ++;
StarData.mag = ct ++;
StarData.b_v = ct ++;
StarData.main = ct ++;
StarData.labelDegrees = ct ++;
StarData.minZoom = ct ++;

StarData.greekAlphaMap = {
	Alp: 'alpha',
	Bet: 'beta',
	Gam: 'gamma',
	Del: 'delta',
	Eps: 'epsilon',
	Zet: 'zeta',
	Eta: 'eta',
	The: 'theta',
	Iot: 'iota',
	Kap: 'kappa',
	Lam: 'lambda',
	Mu: 'mu',
	Nu: 'nu',
	Xi: 'xi',
	Omi: 'omicron',
	Pi: 'pi',
	Rho: 'rho',
	Sig: 'sigma',
	Tau: 'tau',
	Ups: 'upsilon',
	Phi: 'phi',
	Chi: 'chi',
	Psi: 'psi',
	Ome: 'omega',
};

StarData.starTypes = {
	457: 'F0IV',
	545: 'B9V',
	595: 'A3m',
	717: 'F0III',
	1065: 'A2V',
	1342: 'A3V',
	1589: 'A1V',
	1683: 'A0V',
	1949: 'B0III',
	2092: 'F2III',
	2257: 'A3V',
	2285: 'A4V',
	2358: 'B3e',
	2402: 'A2V',
	2632: 'K1',
	2784: 'B8V',
	2910: 'F6',
	2949: 'B5IVn',
	3686: 'A8V',
	4058: 'G7IIIFe-1',
	4062: 'F0IV',
	4374: 'G0V',
	4407: 'K0III',
	4502: 'A0V',
	4800: 'M4IIIe',
	4826: 'F0V',
	4859: 'A9V',
	4969: 'F5V',
	5477: 'A2III',
	5505: 'A2V',
	5514: 'A0IIIp',
	5606: 'B5IV',
	5636: 'G8III',
	5818: 'A2V',
	5894: 'M7IIIe',
	5977: 'F5IV',
	6034: 'A3V',
	6113: 'B2V',
	6369: 'F7V',
	6407: 'G5III+F2V',
	6484: 'A0Vn',
	6655: 'A9V',
	6733: 'F5V',
	6750: 'A5V',
	7054: 'F0Vn',
	7544: 'G2III:+A1V',
	7641: 'F0',
	8435: 'F2',
	8558: 'F6IV',
	8643: 'G9III',
	8844: 'A0V',
};

StarData.starTypeToBV = {
	A0V: 0.00,
	A1V: 0.04,
	A2V: 0.07,
	A3V: 0.10,
	A4V: 0.14,
	A5V: 0.16,
	A6V: 0.19,
	A7V: 0.21,
	A8V: 0.25,
	A9V: 0.27,
	B0V: - 0.301,
	B1V: - 0.278,
	B2V: - 0.215,
	B3V: - 0.178,
	B4V: - 0.165,
	B5V: - 0.156,
	B6V: - 0.140,
	B7V: - 0.128,
	B8V: - 0.109,
	B9V: - 0.070,
	F0V: 0.30,
	F1V: 0.33,
	F2V: 0.37,
	F3V: 0.39,
	F4V: 0.41,
	F5V: 0.44,
	F6V: 0.49,
	F7V: 0.50,
	F8V: 0.53,
	F9V: 0.56,
	G0V: 0.60,
	G1V: 0.62,
	G2V: 0.65,
	G3V: 0.66,
	G4V: 0.67,
	G5V: 0.68,
	G6V: 0.70,
	G7V: 0.71,
	G8V: 0.73,
	G9V: 0.78,
	K0V: 0.82,
	K1V: 0.86,
	K2V: 0.88,
	K3V: 0.99,
	K4V: 1.09,
	K5V: 1.15,
	K6V: 1.24,
	K7V: 1.34,
	K8V: 1.36,
	K9V: 1.40,
	M0V: 1.42,
	M1V: 1.49,
	M2V: 1.51,
	M3V: 1.53,
	M4V: 1.65,
	M5V: 1.83,
	M6V: 2.01,
	M7V: 2.12,
	M8V: 2.15,
	M9V: 2.17,
};

StarData.getBVUsingType = function ( hrn ) {

	if ( StarData.starTypes[ hrn ] === undefined ) {

		console.log( 'No starType', hrn );
		return undefined;

	}

	const starType = StarData.starTypes[ hrn ].substring( 0, 2 ) + 'V';
	console.log( 'hrn', hrn, 'bv', starType, StarData.starTypeToBV[ starType ] );
	return StarData.starTypeToBV[ starType ];

};

export default StarData;
