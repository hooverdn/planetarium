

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

export default StarData;
