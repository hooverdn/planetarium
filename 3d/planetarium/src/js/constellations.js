// From "Conservative 7-Color Palette" in http://mkweb.bcgsc.ca/colorblind/
// but with the orange more orange, sky blue lighter.
let colors = [

	'rgb(0,114,178)', // blue
	'rgb(230,100,0)', // orange
	'rgb(96,190,243)', // sky blue
	'rgb(204,121,167)', // reddish purple
	'rgb(240,228,66)', // yellow
	'rgb(0,158,115)', // bluish green
	'green', // for planets
	'grey', // for stars without constellation

];

let constellations =
{
	'And': {
		'abbr': 'And',
		'nom': 'Andromeda',
		'gen': 'Andromedae',
		'labelPos': [
			{
				'latitude': 36.5,
				'longitude': - 2
			}
		],
		'neighbors': [
			'Cas',
			'Lac',
			'Peg',
			'Per',
			'Psc',
			'Tri'
		],
		'explan': '&AElig;thiopian Princess<br>To be Eaten by Cetus',
		'color': 3,
		'stars': [
			56,
			58,
			61,
			225,
			317,
			336,
			411,
			440,
			559,
			570,
			604,
			669,
			694,
			735,
			746,
			799,
			902,
			914,
			1059,
			1071,
			1127,
			1148,
			1233,
			1316,
			1467
		],
		'box': {
			'min': {
				'x': 2765639230.0682635,
				'y': 1994682959.5135384
			},
			'max': {
				'x': 4454136523.611826,
				'y': 3757255969.2288876
			}
		}
	},
	'Ant': {
		'abbr': 'Ant',
		'nom': 'Antlia',
		'gen': 'Antliae',
		'labelPos': [
			{
				'latitude': - 31.5,
				'longitude': 147
			}
		],
		'explan': 'Ship\'s Pump',
		'neighbors': [
			'Crt',
			'Hya',
			'Pyx',
			'Vel'
		],
		'color': 5,
		'stars': [
			691,
			901,
			946,
			1028,
			1268,
			1416
		],
		'box': {
			'min': {
				'x': - 3951644788.2401485,
				'y': - 3025240924.5033665
			},
			'max': {
				'x': - 3207683228.385484,
				'y': - 2335818130.4780874
			}
		}
	},
	'Aps': {
		'abbr': 'Aps',
		'nom': 'Apus',
		'gen': 'Apodis',
		'labelPos': [
			{
				'latitude': - 80,
				'longitude': - 90
			}
		],
		'explan': 'Bird of Paradise',
		'neighbors': [
			'Ara',
			'Cha',
			'Cir',
			'Mus',
			'Oct',
			'Pav',
			'Psc',
			'TrA'
		],
		'color': 2,
		'stars': [
			417,
			444,
			650,
			980,
			1355,
			1360,
			1427
		],
		'box': {
			'min': {
				'x': - 964871312.0767547,
				'y': - 4910082780.895108
			},
			'max': {
				'x': - 265309690.70585945,
				'y': - 4702604101.845918
			}
		}
	},
	'Aqr': {
		'abbr': 'Aqr',
		'nom': 'Aquarius',
		'gen': 'Aquarii',
		'labelPos': [
			{
				'latitude': - 15,
				'longitude': 351
			}
		],
		'explan': 'Water Bearer',
		'neighbors': [
			'Aql',
			'Cap',
			'Cet',
			'Del',
			'Peg',
			'Psc',
			'PsA',
			'Scl'
		],
		'color': 2,
		'stars': [
			156,
			164,
			227,
			339,
			350,
			375,
			397,
			442,
			493,
			534,
			543,
			610,
			639,
			651,
			695,
			781,
			803,
			823,
			876,
			885,
			899,
			979,
			1006,
			1039,
			1055,
			1140,
			1161,
			1212,
			1260,
			1277,
			1278,
			1402
		],
		'box': {
			'min': {
				'x': 3310370869.3289375,
				'y': - 2005613568.4410412
			},
			'max': {
				'x': 4878442131.200668,
				'y': 127977090.22178088
			}
		}
	},
	'Aql': {
		'abbr': 'Aql',
		'nom': 'Aquila',
		'gen': 'Aquilae',
		'labelPos': [
			{
				'latitude': 5,
				'longitude': 303
			}
		],
		'explan': 'Eagle',
		'neighbors': [
			'Aqr',
			'Cap',
			'Del',
			'Equ',
			'Her',
			'Oph',
			'Sct',
			'Ser',
			'Sge',
			'Sgr'
		],
		'color': 3,
		'stars': [
			11,
			117,
			171,
			219,
			248,
			268,
			365,
			448,
			523,
			526,
			715,
			765,
			844,
			1094,
			1102,
			1113,
			1154,
			1238,
			1301,
			1333,
			1350,
			1425
		],
		'box': {
			'min': {
				'x': 1257932441.573596,
				'y': - 929859321.1375039
			},
			'max': {
				'x': 3200694855.681703,
				'y': 1315322411.9049454
			}
		}
	},
	'Ara': {
		'abbr': 'Ara',
		'nom': 'Ara',
		'gen': 'Arae',
		'labelPos': [
			{
				'latitude': - 58,
				'longitude': 266
			}
		],
		'explan': 'Altar',
		'neighbors': [
			'Aps',
			'CrA',
			'Nor',
			'Pav',
			'Sco',
			'Tel',
			'TrA'
		],
		'color': 4,
		'stars': [
			140,
			141,
			194,
			233,
			325,
			340,
			392,
			552,
			1208
		],
		'box': {
			'min': {
				'x': - 763032058.6599082,
				'y': - 4360188990.961968
			},
			'max': {
				'x': 111865565.44796576,
				'y': - 3823943167.4716654
			}
		}
	},
	'Ari': {
		'abbr': 'Ari',
		'nom': 'Aries',
		'gen': 'Arietis',
		'labelPos': [
			{
				'latitude': 20,
				'longitude': 35
			}
		],
		'neighbors': [
			'Cet',
			'Per',
			'Psc',
			'Tau',
			'Tri'
		],
		'color': 1,
		'stars': [
			49,
			104,
			330,
			759,
			964,
			1070,
			1296,
			1386,
			1418
		],
		'box': {
			'min': {
				'x': 2961213590.9288926,
				'y': 1307018105.9645355
			},
			'max': {
				'x': 4089420866.9471674,
				'y': 2330436728.950121
			}
		}
	},
	'Aur': {
		'abbr': 'Aur',
		'nom': 'Auriga',
		'gen': 'Aurigae',
		'labelPos': [
			{
				'latitude': 46,
				'longitude': 97
			}
		],
		'explan': 'Charioteer',
		'neighbors': [
			'Cam',
			'Gem',
			'Lyn',
			'Per',
			'Tau'
		],
		'color': 2,
		'stars': [
			5,
			41,
			107,
			112,
			181,
			206,
			357,
			369,
			500,
			704,
			721,
			983,
			994,
			1051,
			1089,
			1097,
			1124,
			1264,
			1271,
			1276,
			1389
		],
		'box': {
			'min': {
				'x': - 1380584926.0528045,
				'y': 2461363157.10958
			},
			'max': {
				'x': 1115774648.7545671,
				'y': 4130936812.8478236
			}
		}
	},
	'Boo': {
		'abbr': 'Boo',
		'nom': 'Boötes',
		'gen': 'Boötis',
		'labelPos': [
			{
				'latitude': 32,
				'longitude': 212
			}
		],
		'explan': 'Ploughman',
		'neighbors': [
			'Com',
			'CrB',
			'CVn',
			'Dra',
			'Her',
			'Ser',
			'UMa',
			'Vir'
		],
		'color': 1,
		'stars': [
			2,
			81,
			109,
			183,
			272,
			280,
			311,
			399,
			535,
			538,
			615,
			718,
			871,
			897,
			910,
			1016,
			1041,
			1054,
			1108,
			1162,
			1216,
			1285,
			1354,
			1358,
			1362
		],
		'box': {
			'min': {
				'x': - 4266230577.504822,
				'y': 1118308429.7108912
			},
			'max': {
				'x': - 2208346210.784242,
				'y': 3927687793.868626
			}
		}
	},
	'Cae': {
		'abbr': 'Cae',
		'nom': 'Caelum',
		'gen': 'Caeli',
		'labelPos': [
			{
				'latitude': - 42.4,
				'longitude': 76
			}
		],
		'explan': 'Sky',
		'neighbors': [
			'Col',
			'Dor',
			'Eri',
			'For',
			'Hor',
			'Lep',
			'Pic'
		],
		'color': 1,
		'stars': [
			834,
			1163,
			1180
		],
		'box': {
			'min': {
				'x': 1256996702.4296243,
				'y': - 3530412169.0243793
			},
			'max': {
				'x': 1335350785.3716762,
				'y': - 3016819274.836862
			}
		}
	},
	'Cam': {
		'abbr': 'Cam',
		'nom': 'Camelopardalis',
		'gen': 'Camelopardalis',
		'labelPos': [
			{
				'latitude': 75,
				'longitude': 85
			}
		],
		'explan': 'Giraffe',
		'neighbors': [
			'Aur',
			'Cas',
			'Cep',
			'Dra',
			'Lyn',
			'Per',
			'UMa',
			'UMi'
		],
		'color': 4,
		'stars': [
			528,
			668,
			784,
			821,
			940,
			1169,
			1202,
			1306,
			1339,
			1371
		],
		'box': {
			'min': {
				'x': - 432946543.8516856,
				'y': 4033678314.006494
			},
			'max': {
				'x': 1260038162.675379,
				'y': 4738402895.566244
			}
		}
	},
	'Cnc': {
		'abbr': 'Cnc',
		'nom': 'Cancer',
		'gen': 'Cancri',
		'labelPos': [
			{
				'latitude': 14,
				'longitude': 127
			}
		],
		'neighbors': [
			'CMi',
			'Gem',
			'Hya',
			'Leo',
			'LMi',
			'Lyn'
		],
		'color': 4,
		'stars': [
			296,
			482,
			533,
			672,
			971,
			1215,
			1230,
			1272,
			1273,
			1325
		],
		'box': {
			'min': {
				'x': - 3604533739.96232,
				'y': 793424725.015444
			},
			'max': {
				'x': - 2569524788.6932087,
				'y': 2675413273.520367
			}
		}
	},
	'CVn': {
		'abbr': 'CVn',
		'nom': 'Canes Venatici',
		'gen': 'Canum Venaticorum',
		'labelPos': [
			{
				'latitude': 48,
				'longitude': 198
			}
		],
		'explan': 'Hunting Dogs',
		'neighbors': [
			'Boo',
			'Com',
			'UMa'
		],
		'color': 4,
		'stars': [
			154,
			658,
			1003,
			1092,
			1147,
			1254,
			1300,
			1365
		],
		'box': {
			'min': {
				'x': - 3890132700.2964454,
				'y': 2918105588.467712
			},
			'max': {
				'x': - 3274362689.8155093,
				'y': 3767091381.6056633
			}
		}
	},
	'CMa': {
		'abbr': 'CMa',
		'nom': 'Canis Major',
		'gen': 'Canis Majoris',
		'labelPos': [
			{
				'latitude': - 19,
				'longitude': 110
			}
		],
		'explan': 'Orion\'s Larger Hunting Dog',
		'neighbors': [
			'Col',
			'Lep',
			'Mon',
			'Ori',
			'Pup'
		],
		'color': 2,
		'stars': [
			0,
			22,
			37,
			47,
			88,
			179,
			180,
			284,
			286,
			457,
			485,
			521,
			558,
			574,
			744,
			772,
			775,
			814,
			819,
			860,
			919
		],
		'box': {
			'min': {
				'x': - 1576016592.712486,
				'y': - 2693267057.8853574
			},
			'max': {
				'x': - 395643747.32343996,
				'y': - 1044823775.2703589
			}
		}
	},
	'CMi': {
		'abbr': 'CMi',
		'nom': 'Canis Minor',
		'gen': 'Canis Minoris',
		'labelPos': [
			{
				'latitude': 7,
				'longitude': 107
			}
		],
		'explan': 'Orion\'s Smaller Hunting Dog',
		'neighbors': [
			'Cnc',
			'Gem',
			'Hya',
			'Mon'
		],
		'color': 0,
		'stars': [
			7,
			153,
			731,
			927,
			1209,
			1282
		],
		'box': {
			'min': {
				'x': - 2357976216.8219743,
				'y': 150172991.7824693
			},
			'max': {
				'x': - 1855608671.497127,
				'y': 1036928460.2101957
			}
		}
	},
	'Cap': {
		'abbr': 'Cap',
		'nom': 'Capri- cornus',
		'gen': 'Capricorni',
		'labelPos': [
			{
				'latitude': - 21,
				'longitude': - 32
			}
		],
		'neighbors': [
			'Aqr',
			'Aql',
			'Mic',
			'PsA',
			'Sgr'
		],
		'color': 5,
		'stars': [
			143,
			184,
			314,
			354,
			387,
			561,
			588,
			595,
			692,
			703,
			884,
			896,
			1185,
			1224,
			1450
		],
		'box': {
			'min': {
				'x': 2776224154.0107465,
				'y': - 2258480645.7977977
			},
			'max': {
				'x': 4148711643.5224805,
				'y': - 1078200295.2530942
			}
		}
	},
	'Car': {
		'abbr': 'Car',
		'nom': 'Carina',
		'gen': 'Carinae',
		'labelPos': [
			{
				'latitude': - 57,
				'longitude': 115
			}
		],
		'explan': 'Keel',
		'neighbors': [
			'Cen',
			'Cha',
			'Mus',
			'Pic',
			'Pup',
			'Vel',
			'Vol'
		],
		'color': 1,
		'stars': [
			1,
			28,
			40,
			65,
			120,
			160,
			228,
			232,
			252,
			269,
			273,
			356,
			475,
			719,
			805,
			893,
			1104,
			1221,
			1463
		],
		'box': {
			'min': {
				'x': - 2507435138.807383,
				'y': - 4702192184.8323345
			},
			'max': {
				'x': - 321142931.8809287,
				'y': - 3977683820.0524616
			}
		}
	},
	'Cas': {
		'abbr': 'Cas',
		'nom': 'Cassiopeia',
		'gen': 'Cassiopeiae',
		'labelPos': [
			{
				'latitude': 67.5,
				'longitude': 7
			}
		],
		'neighbors': [
			'And',
			'Cam',
			'Cep',
			'Lac',
			'Per'
		],
		'explan': '&AElig;thiopian Queen<br>Andromeda\'s Mother',
		'main': [
			'alpha',
			'beta',
			'gamma',
			'delta',
			'epsilon'
		],
		'color': 0,
		'stars': [
			63,
			72,
			74,
			108,
			244,
			271,
			352,
			486,
			609,
			738,
			855,
			878,
			904,
			1001,
			1118,
			1123,
			1198,
			1243,
			1302
		],
		'box': {
			'min': {
				'x': 1285150661.7131271,
				'y': 3737822830.1184015
			},
			'max': {
				'x': 3255131477.583401,
				'y': 4784795680.525747
			}
		}
	},
	'Cen': {
		'abbr': 'Cen',
		'nom': 'Cen- taurus',
		'gen': 'Centauri',
		'labelPos': [
			{
				'latitude': - 55.5,
				'longitude': 215
			},
			{
				'latitude': - 44,
				'longitude': 196
			}
		],
		'neighbors': [
			'Ant',
			'Car',
			'Cir',
			'Cru',
			'Hya',
			'Lib',
			'Lup',
			'Mus',
			'Vel'
		],
		'color': 5,
		'stars': [
			3,
			10,
			20,
			53,
			64,
			75,
			79,
			95,
			98,
			122,
			190,
			198,
			259,
			276,
			418,
			435,
			447,
			461,
			467,
			501,
			542,
			618,
			645,
			681,
			741,
			767,
			802,
			1143,
			1430,
			1456
		],
		'box': {
			'min': {
				'x': - 3752439986.3421125,
				'y': - 4459654418.267701
			},
			'max': {
				'x': - 1856854001.0624502,
				'y': - 2732829837.287404
			}
		}
	},
	'Cep': {
		'abbr': 'Cep',
		'nom': 'Cepheus',
		'gen': 'Cephei',
		'labelPos': [
			{
				'latitude': 67,
				'longitude': - 48
			}
		],
		'neighbors': [
			'Cam',
			'Cas',
			'Cyg',
			'Dra',
			'Lac',
			'UMi'
		],
		'main': [
			'alpha',
			'beta',
			'gamma',
			'delta',
			'epsilon',
			'zeta',
			'iota'
		],
		'explan': '&AElig;thiopian King<br>Andromeda\'s Father',
		'color': 5,
		'stars': [
			89,
			212,
			217,
			254,
			262,
			285,
			554,
			613,
			625,
			646,
			659,
			674,
			780,
			804,
			929,
			1019,
			1035,
			1165,
			1167,
			1179,
			1190,
			1251,
			1295,
			1384,
			1431
		],
		'box': {
			'min': {
				'x': - 119764749.1957587,
				'y': 4178778970.964412
			},
			'max': {
				'x': 2437309915.893088,
				'y': 4993053235.224957
			}
		}
	},
	'Cet': {
		'abbr': 'Cet',
		'nom': 'Cetus',
		'gen': 'Ceti',
		'labelPos': [
			{
				'latitude': - 15,
				'longitude': 16
			}
		],
		'explan': 'Sea Monster<br>Coming to Eat Andromeda',
		'neighbors': [
			'Aqr',
			'Ari',
			'Eri',
			'For',
			'Psc',
			'Scl',
			'Tau'
		],
		'color': 3,
		'stars': [
			51,
			93,
			274,
			275,
			279,
			306,
			322,
			376,
			506,
			563,
			653,
			683,
			709,
			761,
			830,
			928,
			967,
			991,
			1012,
			1027,
			1060,
			1072,
			1077,
			1183,
			1204,
			1240,
			1413,
			1458
		],
		'box': {
			'min': {
				'x': 3203474611.648912,
				'y': - 1835712032.6125362
			},
			'max': {
				'x': 4922710617.074367,
				'y': 884327999.801083
			}
		}
	},
	'Cha': {
		'abbr': 'Cha',
		'nom': 'Chamae- leon',
		'gen': 'Chamaeleontis',
		'labelPos': [
			{
				'latitude': - 75,
				'longitude': 140
			}
		],
		'neighbors': [
			'Aps',
			'Car',
			'Men',
			'Mus',
			'Oct',
			'Vol'
		],
		'color': 5,
		'stars': [
			540,
			580,
			652,
			742,
			846,
			1391
		],
		'box': {
			'min': {
				'x': - 915678476.6997281,
				'y': - 4933333099.643914
			},
			'max': {
				'x': - 614004095.6368452,
				'y': - 4871357909.028405
			}
		}
	},
	'Cir': {
		'abbr': 'Cir',
		'nom': 'Circinus',
		'gen': 'Circini',
		'labelPos': [
			{
				'latitude': - 56,
				'longitude': 234
			}
		],
		'explan': 'Compasses',
		'neighbors': [
			'Aps',
			'Cen',
			'Lup',
			'Mus',
			'Nor',
			'TrA'
		],
		'color': 1,
		'stars': [
			207,
			555,
			873
		],
		'box': {
			'min': {
				'x': - 1671290844.8437688,
				'y': - 4533390296.266253
			},
			'max': {
				'x': - 1592140464.7819924,
				'y': - 4279765522.535107
			}
		}
	},
	'Col': {
		'abbr': 'Col',
		'nom': 'Columba',
		'gen': 'Columbae',
		'labelPos': [
			{
				'latitude': - 30,
				'longitude': 89
			}
		],
		'explan': 'Dove',
		'neighbors': [
			'Cae',
			'CMa',
			'Lep',
			'Pic',
			'Pup'
		],
		'color': 3,
		'stars': [
			106,
			197,
			438,
			443,
			491,
			768,
			776,
			1046
		],
		'box': {
			'min': {
				'x': - 413519770.2055973,
				'y': - 3398173651.3565726
			},
			'max': {
				'x': 745444389.5679513,
				'y': - 2755767709.263004
			}
		}
	},
	'Com': {
		'abbr': 'Com',
		'nom': 'Coma Berenices',
		'gen': 'Comae Berenices',
		'labelPos': [
			{
				'latitude': 23,
				'longitude': 195
			}
		],
		'explan': 'Berenice\'s Hair',
		'neighbors': [
			'Boo',
			'CVn',
			'Leo',
			'UMa',
			'Vir'
		],
		'color': 0,
		'stars': [
			648,
			751,
			1031,
			1038,
			1107,
			1153
		],
		'box': {
			'min': {
				'x': - 4689188602.643612,
				'y': 1568377312.8823962
			},
			'max': {
				'x': - 4202714382.894524,
				'y': 2360557820.9070807
			}
		}
	},
	'CrA': {
		'abbr': 'CrA',
		'nom': 'Corona Australis',
		'gen': 'Coronae Australis',
		'labelPos': [
			{
				'latitude': - 38,
				'longitude': 281
			}
		],
		'explan': 'Southern Crown',
		'neighbors': [
			'Ara',
			'Sco',
			'Sgr',
			'Tel'
		],
		'color': 2,
		'stars': [
			573,
			581,
			952,
			1392
		],
		'box': {
			'min': {
				'x': 558633440.430604,
				'y': - 3451841874.9414315
			},
			'max': {
				'x': 1197641918.6801329,
				'y': - 3069748601.9593806
			}
		}
	},
	'CrB': {
		'abbr': 'CrB',
		'nom': 'Corona Borealis',
		'gen': 'Coronae Borealis',
		'labelPos': [
			{
				'latitude': 31,
				'longitude': 242
			}
		],
		'explan': 'Northern Crown',
		'main': [
			'alpha',
			'beta',
			'gamma',
			'delta',
			'epsilon',
			'theta'
		],
		'neighbors': [
			'Boo',
			'Her',
			'Ser'
		],
		'color': 3,
		'stars': [
			67,
			344,
			410,
			597,
			598,
			942,
			1005,
			1033,
			1465
		],
		'box': {
			'min': {
				'x': - 2682852657.2856927,
				'y': 2181767025.877927
			},
			'max': {
				'x': - 1863202542.9920871,
				'y': 2970435765.0013614
			}
		}
	},
	'Crv': {
		'abbr': 'Crv',
		'nom': 'Corvus',
		'gen': 'Corvi',
		'labelPos': [
			{
				'latitude': - 28,
				'longitude': 187
			}
		],
		'explan': 'Crow or Raven',
		'neighbors': [
			'Crt',
			'Hya',
			'Vir'
		],
		'color': 0,
		'stars': [
			100,
			105,
			163,
			178,
			525,
			711
		],
		'box': {
			'min': {
				'x': - 4752278476.517847,
				'y': - 2099354877.384781
			},
			'max': {
				'x': - 4531225020.649239,
				'y': - 1402731414.1562026
			}
		}
	},
	'Crt': {
		'abbr': 'Crt',
		'nom': 'Crater',
		'gen': 'Crateris',
		'labelPos': [
			{
				'latitude': - 13.5,
				'longitude': 175
			}
		],
		'explan': 'Cup',
		'neighbors': [
			'Crv',
			'Hya',
			'Leo',
			'Sex',
			'Vir'
		],
		'color': 2,
		'stars': [
			309,
			549,
			565,
			853,
			989,
			995,
			1241,
			1443
		],
		'box': {
			'min': {
				'x': - 4902001754.609177,
				'y': - 1947365259.0905886
			},
			'max': {
				'x': - 4506733224.585921,
				'y': - 629288738.5276163
			}
		}
	},
	'Cru': {
		'abbr': 'Cru',
		'nom': 'Crux',
		'gen': 'Crucis',
		'labelPos': [
			{
				'latitude': - 62.5,
				'longitude': 197
			}
		],
		'explan': 'Cross',
		'neighbors': [
			'Cen',
			'Mus',
			'Vel'
		],
		'color': 3,
		'stars': [
			12,
			18,
			24,
			130,
			320,
			530,
			546,
			599,
			725
		],
		'box': {
			'min': {
				'x': - 2681138212.4125977,
				'y': - 4520846437.997736
			},
			'max': {
				'x': - 2134656000.2480915,
				'y': - 4203366600.266388
			}
		}
	},
	'Cyg': {
		'abbr': 'Cyg',
		'nom': 'Cygnus',
		'gen': 'Cygni',
		'labelPos': [
			{
				'latitude': 55,
				'longitude': 315
			}
		],
		'explan': 'Swan',
		'main': [
			'alpha',
			'beta',
			'gamma',
			'delta',
			'epsilon',
			'eta'
		],
		'neighbors': [
			'Cep',
			'Dra',
			'Lac',
			'Lyr',
			'Peg',
			'Sge',
			'Vul'
		],
		'color': 4,
		'stars': [
			19,
			70,
			91,
			146,
			185,
			213,
			367,
			377,
			385,
			404,
			405,
			456,
			481,
			489,
			505,
			514,
			633,
			635,
			647,
			687,
			808,
			827,
			883,
			917,
			1009,
			1013,
			1025,
			1045,
			1081,
			1105,
			1160,
			1197,
			1252,
			1265,
			1421,
			1435,
			1438,
			1441,
			1448,
			1464
		],
		'box': {
			'min': {
				'x': 989038145.690682,
				'y': 2347148472.922069
			},
			'max': {
				'x': 3229273590.9070435,
				'y': 4175288202.708353
			}
		}
	},
	'Del': {
		'abbr': 'Del',
		'nom': 'Delphinus',
		'gen': 'Delphini',
		'labelPos': [
			{
				'latitude': 15,
				'longitude': 316.5
			}
		],
		'explan': 'Dolphin',
		'neighbors': [
			'Aqr',
			'Aql',
			'Equ',
			'Peg',
			'Sge',
			'Vul'
		],
		'color': 4,
		'stars': [
			338,
			391,
			531,
			680,
			828,
			1184
		],
		'box': {
			'min': {
				'x': 3052370982.7036257,
				'y': 881035318.1924126
			},
			'max': {
				'x': 3204745164.0683756,
				'y': 1393980605.8547757
			}
		}
	},
	'Dor': {
		'abbr': 'Dor',
		'nom': 'Dorado',
		'gen': 'Doradus',
		'labelPos': [
			{
				'latitude': - 66,
				'longitude': 98
			}
		],
		'neighbors': [
			'Cae',
			'Hor',
			'Hyi',
			'Men',
			'Pic',
			'Ret',
			'Vol'
		],
		'color': 4,
		'stars': [
			231,
			383,
			670,
			747,
			998,
			1043,
			1170,
			1423
		],
		'box': {
			'min': {
				'x': - 67886630.90926298,
				'y': - 4663108225.968432
			},
			'max': {
				'x': 1360218093.951752,
				'y': - 3909953185.034402
			}
		}
	},
	'Dra': {
		'abbr': 'Dra',
		'nom': 'Draco',
		'gen': 'Draconis',
		'labelPos': [
			{
				'latitude': 63,
				'longitude': - 75.5
			},
			{
				'latitude': 69,
				'longitude': 210
			}
		],
		'explan': 'Dragon',
		'main': [
			'alpha',
			'beta',
			'gamma',
			'delta',
			'epsilon',
			'zeta',
			'xi',
			'theta',
			'eta',
			'iota',
			'kappa',
			'lambda',
			'omicron',
			'phi',
			'chi',
			'tau',
			'nu^1',
			'omega'
		],
		'neighbors': [
			'Boo',
			'Cam',
			'Cep',
			'Cyg',
			'Her',
			'Lyr',
			'UMa',
			'UMi'
		],
		'color': 2,
		'stars': [
			71,
			118,
			129,
			188,
			202,
			230,
			304,
			347,
			372,
			412,
			423,
			437,
			520,
			638,
			848,
			935,
			939,
			957,
			975,
			1024,
			1056,
			1065,
			1083,
			1110,
			1122,
			1137,
			1150,
			1178,
			1245,
			1269,
			1318,
			1343
		],
		'box': {
			'min': {
				'x': - 2023532878.6211572,
				'y': 3912369457.739056
			},
			'max': {
				'x': 792667963.0186477,
				'y': 4871062712.404648
			}
		}
	},
	'Equ': {
		'abbr': 'Equ',
		'nom': 'Equuleus',
		'gen': 'Equulei',
		'labelPos': [
			{
				'latitude': 6,
				'longitude': 315
			}
		],
		'explan': 'Foal',
		'neighbors': [
			'Aql',
			'Del',
			'Peg'
		],
		'color': 1,
		'stars': [
			470,
			867,
			986
		],
		'box': {
			'min': {
				'x': 3645338442.7922854,
				'y': 463688248.8489345
			},
			'max': {
				'x': 3767228397.832151,
				'y': 885664047.6296228
			}
		}
	},
	'Eri': {
		'abbr': 'Eri',
		'nom': 'Eridanus',
		'gen': 'Eridani',
		'labelPos': [
			{
				'latitude': - 19,
				'longitude': 65
			},
			{
				'latitude': - 44,
				'longitude': 44
			}
		],
		'neighbors': [
			'Cae',
			'Cet',
			'For',
			'Hor',
			'Hyi',
			'Lep',
			'Ori',
			'Phe',
			'Ret',
			'Scl',
			'Tau',
			'Tuc'
		],
		'explan': 'Mythical River',
		'color': 5,
		'stars': [
			8,
			126,
			152,
			167,
			290,
			305,
			307,
			355,
			360,
			370,
			409,
			445,
			459,
			478,
			495,
			519,
			536,
			566,
			577,
			632,
			657,
			662,
			673,
			726,
			762,
			822,
			825,
			870,
			888,
			1008,
			1018,
			1036,
			1242,
			1274,
			1275,
			1299
		],
		'box': {
			'min': {
				'x': 1069970280.9317547,
				'y': - 4200397273.57188
			},
			'max': {
				'x': 3552383036.1226044,
				'y': - 96762963.30306052
			}
		}
	},
	'For': {
		'abbr': 'For',
		'nom': 'Fornax',
		'gen': 'Fornacis',
		'labelPos': [
			{
				'latitude': - 35,
				'longitude': 52
			}
		],
		'explan': 'Furnace',
		'neighbors': [
			'Cae',
			'Cet',
			'Eri',
			'Hor',
			'Phe',
			'Scl'
		],
		'color': 0,
		'stars': [
			406,
			849,
			981,
			1139,
			1248,
			1298
		],
		'box': {
			'min': {
				'x': 2390306612.558905,
				'y': - 2674204927.850266
			},
			'max': {
				'x': 3728160065.7817082,
				'y': - 2012716786.9374013
			}
		}
	},
	'Gem': {
		'abbr': 'Gem',
		'nom': 'Gemini',
		'gen': 'Geminorum',
		'labelPos': [
			{
				'latitude': 29,
				'longitude': 103
			}
		],
		'neighbors': [
			'Aur',
			'Cnc',
			'CMi',
			'Lyn',
			'Mon',
			'Ori',
			'Tau'
		],
		'color': 3,
		'stars': [
			16,
			23,
			43,
			150,
			187,
			234,
			245,
			287,
			310,
			315,
			324,
			396,
			516,
			551,
			593,
			606,
			607,
			643,
			809,
			886,
			1084,
			1114,
			1128,
			1176,
			1220,
			1256,
			1433
		],
		'box': {
			'min': {
				'x': - 2288901408.490865,
				'y': 1114149734.349768
			},
			'max': {
				'x': - 103915780.59551921,
				'y': 2791527183.622843
			}
		}
	},
	'Gru': {
		'abbr': 'Gru',
		'nom': 'Grus',
		'gen': 'Gruis',
		'labelPos': [
			{
				'latitude': - 49,
				'longitude': - 14
			}
		],
		'explan': 'Crane',
		'neighbors': [
			'Ind',
			'Mic',
			'Phe',
			'PsA',
			'Scl',
			'Tuc'
		],
		'color': 0,
		'stars': [
			30,
			55,
			176,
			282,
			453,
			499,
			578,
			585,
			688,
			863,
			1395
		],
		'box': {
			'min': {
				'x': 2935809629.3380876,
				'y': - 3975259087.125598
			},
			'max': {
				'x': 3585660077.162255,
				'y': - 3028675237.370496
			}
		}
	},
	'Her': {
		'abbr': 'Her',
		'nom': 'Hercules',
		'gen': 'Herculis',
		'labelPos': [
			{
				'latitude': 43,
				'longitude': 258
			}
		],
		'neighbors': [
			'Aql',
			'Boo',
			'CrB',
			'Dra',
			'Lyr',
			'Oph',
			'Ser',
			'Sge',
			'Vul'
		],
		'color': 4,
		'stars': [
			127,
			128,
			132,
			196,
			201,
			266,
			278,
			358,
			378,
			416,
			426,
			434,
			439,
			468,
			469,
			617,
			623,
			649,
			734,
			777,
			806,
			807,
			937,
			945,
			972,
			1067,
			1080,
			1142,
			1146,
			1158,
			1294,
			1328,
			1352,
			1398,
			1429
		],
		'box': {
			'min': {
				'x': - 2228796302.154855,
				'y': 1100770264.2978587
			},
			'max': {
				'x': 983384691.2071823,
				'y': 3767521711.2646747
			}
		}
	},
	'Hor': {
		'abbr': 'Hor',
		'nom': 'Horo- logium',
		'gen': 'Horologii',
		'labelPos': [
			{
				'latitude': - 50,
				'longitude': 53
			}
		],
		'explan': 'Clock',
		'neighbors': [
			'Cae',
			'Dor',
			'Eri',
			'For',
			'Hyi',
			'Ret'
		],
		'color': 2,
		'stars': [
			431,
			1207,
			1257,
			1340,
			1428,
			1462
		],
		'box': {
			'min': {
				'x': 1642935312.624685,
				'y': - 4340316955.552185
			},
			'max': {
				'x': 2335605579.42503,
				'y': - 3361966362.9129786
			}
		}
	},
	'Hya': {
		'abbr': 'Hya',
		'nom': 'Hydra',
		'gen': 'Hydrae',
		'labelPos': [
			{
				'latitude': - 2.5,
				'longitude': 140
			},
			{
				'latitude': - 25.5,
				'longitude': 163
			}
		],
		'neighbors': [
			'Ant',
			'Cnc',
			'CMi',
			'Cen',
			'Crv',
			'Crt',
			'Leo',
			'Lib',
			'Lup',
			'Mon',
			'Pup',
			'Sex',
			'Vir'
		],
		'explan': 'Many-Headed<br>Swamp Serpent',
		'color': 1,
		'stars': [
			48,
			169,
			191,
			192,
			221,
			251,
			299,
			329,
			419,
			458,
			462,
			579,
			600,
			698,
			713,
			724,
			757,
			816,
			845,
			947,
			988,
			1098,
			1130,
			1131,
			1182,
			1192,
			1200,
			1255,
			1270,
			1310
		],
		'box': {
			'min': {
				'x': - 4580334449.108047,
				'y': - 2856558579.491676
			},
			'max': {
				'x': - 3151197912.799524,
				'y': 553322619.8767488
			}
		}
	},
	'Hyi': {
		'abbr': 'Hyi',
		'nom': 'Hydrus',
		'gen': 'Hydri',
		'labelPos': [
			{
				'latitude': - 78,
				'longitude': 28
			}
		],
		'explan': 'Water Snake',
		'neighbors': [
			'Dor',
			'Eri',
			'Hor',
			'Men',
			'Oct',
			'Phe',
			'Ret',
			'Tuc'
		],
		'color': 3,
		'stars': [
			135,
			147,
			224,
			564,
			583,
			976,
			1196,
			1291,
			1414,
			1437
		],
		'box': {
			'min': {
				'x': 747205442.7006415,
				'y': - 4908690721.601072
			},
			'max': {
				'x': 2070671879.9770923,
				'y': - 4393481172.502069
			}
		}
	},
	'Ind': {
		'abbr': 'Ind',
		'nom': 'Indus',
		'gen': 'Indi',
		'labelPos': [
			{
				'latitude': - 57,
				'longitude': 322
			}
		],
		'neighbors': [
			'Gru',
			'Mic',
			'Oct',
			'Pav',
			'Sgr',
			'Tel',
			'Tuc'
		],
		'color': 1,
		'stars': [
			193,
			346,
			795,
			797,
			903,
			985,
			1417
		],
		'box': {
			'min': {
				'x': 1482673855.0318425,
				'y': - 4684803429.711691
			},
			'max': {
				'x': 2483634159.0306597,
				'y': - 3670385550.6649694
			}
		}
	},
	'Lac': {
		'abbr': 'Lac',
		'nom': 'Lacerta',
		'gen': 'Lacertae',
		'labelPos': [
			{
				'latitude': 45,
				'longitude': 331
			}
		],
		'explan': 'Lizard',
		'neighbors': [
			'And',
			'Cas',
			'Cep',
			'Cyg',
			'Peg'
		],
		'color': 1,
		'stars': [
			381,
			602,
			736,
			817,
			890,
			906,
			1082,
			1203
		],
		'box': {
			'min': {
				'x': 2793571312.8915453,
				'y': 3067049944.7683773
			},
			'max': {
				'x': 3644366104.559645,
				'y': 3957044477.870981
			}
		}
	},
	'Leo': {
		'abbr': 'Leo',
		'nom': 'Leo',
		'gen': 'Leonis',
		'labelPos': [
			{
				'latitude': 14.5,
				'longitude': 162
			}
		],
		'neighbors': [
			'Cnc',
			'Com',
			'Crt',
			'Hya',
			'LMi',
			'Lyn',
			'Sex',
			'UMa',
			'Vir'
		],
		'color': 3,
		'stars': [
			21,
			50,
			62,
			96,
			166,
			242,
			267,
			277,
			295,
			427,
			455,
			512,
			541,
			706,
			707,
			727,
			787,
			818,
			847,
			862,
			898,
			955,
			982,
			1061,
			1116,
			1138,
			1320,
			1338,
			1370,
			1410,
			1420,
			1466
		],
		'box': {
			'min': {
				'x': - 4976023373.700085,
				'y': - 326798600.38937116
			},
			'max': {
				'x': - 3509813719.284007,
				'y': 2200179150.776356
			}
		}
	},
	'LMi': {
		'abbr': 'LMi',
		'nom': 'Leo Minor',
		'gen': 'Leonis Minoris',
		'labelPos': [
			{
				'latitude': 29,
				'longitude': 156
			}
		],
		'explan': 'Lesser Lion',
		'neighbors': [
			'Cnc',
			'Leo',
			'Lyn',
			'UMa'
		],
		'color': 1,
		'stars': [
			402,
			624,
			880,
			923,
			977,
			1189,
			1205,
			1336,
			1342
		],
		'box': {
			'min': {
				'x': - 4351046358.038039,
				'y': 1961399639.58333
			},
			'max': {
				'x': - 3251913661.0297813,
				'y': 3278416941.1886373
			}
		}
	},
	'Lep': {
		'abbr': 'Lep',
		'nom': 'Lepus',
		'gen': 'Leporis',
		'labelPos': [
			{
				'latitude': - 16,
				'longitude': 75
			}
		],
		'explan': 'Hare',
		'neighbors': [
			'Cae',
			'CMa',
			'Col',
			'Eri',
			'Mon',
			'Ori'
		],
		'color': 0,
		'stars': [
			99,
			133,
			210,
			229,
			303,
			318,
			362,
			382,
			700,
			769,
			843,
			1096
		],
		'box': {
			'min': {
				'x': - 120624120.09158088,
				'y': - 1908873772.8509407
			},
			'max': {
				'x': 1075565677.6205199,
				'y': - 1026705589.2523016
			}
		}
	},
	'Lib': {
		'abbr': 'Lib',
		'nom': 'Libra',
		'gen': 'Librae',
		'labelPos': [
			{
				'latitude': - 15.5,
				'longitude': 228
			}
		],
		'neighbors': [
			'Cen',
			'Hya',
			'Lup',
			'Oph',
			'Sco',
			'Ser',
			'Vir'
		],
		'color': 4,
		'stars': [
			102,
			124,
			220,
			326,
			345,
			464,
			592,
			861,
			925,
			950,
			1015,
			1091,
			1119,
			1164,
			1225,
			1396,
			1400
		],
		'box': {
			'min': {
				'x': - 3554144043.5153327,
				'y': - 2487461671.1571083
			},
			'max': {
				'x': - 2372224811.722481,
				'y': - 385046048.9202687
			}
		}
	},
	'Lup': {
		'abbr': 'Lup',
		'nom': 'Lupus',
		'gen': 'Lupi',
		'labelPos': [
			{
				'latitude': - 37,
				'longitude': - 125
			}
		],
		'explan': 'Wolf',
		'neighbors': [
			'Cen',
			'Cir',
			'Hya',
			'Lib',
			'Nor',
			'Sco'
		],
		'color': 0,
		'stars': [
			78,
			110,
			131,
			214,
			249,
			258,
			264,
			302,
			312,
			452,
			496,
			545,
			553,
			630,
			679,
			728,
			732,
			743,
			755,
			837,
			921,
			931,
			1093
		],
		'box': {
			'min': {
				'x': - 2833434835.618112,
				'y': - 3948880466.391568
			},
			'max': {
				'x': - 1882317033.1740658,
				'y': - 2516005586.8267136
			}
		}
	},
	'Lyn': {
		'abbr': 'Lyn',
		'nom': 'Lynx',
		'gen': 'Lyncis',
		'labelPos': [
			{
				'latitude': 40,
				'longitude': 133
			}
		],
		'neighbors': [
			'Aur',
			'Cam',
			'Cnc',
			'Gem',
			'Leo',
			'LMi',
			'UMa'
		],
		'color': 0,
		'stars': [
			199,
			414,
			661,
			754,
			832,
			1030,
			1106,
			1313,
			1332,
			1397
		],
		'box': {
			'min': {
				'x': - 3187867686.388871,
				'y': 2818897337.853175
			},
			'max': {
				'x': - 237482128.27790797,
				'y': 4285957435.2056923
			}
		}
	},
	'Lyr': {
		'abbr': 'Lyr',
		'nom': 'Lyra',
		'gen': 'Lyrae',
		'labelPos': [
			{
				'latitude': 35,
				'longitude': 278
			}
		],
		'neighbors': [
			'Cyg',
			'Dra',
			'Her',
			'Vul'
		],
		'main': [
			'alpha',
			'beta',
			'gamma',
			'delta^2',
			'zeta^1'
		],
		'color': 0,
		'stars': [
			4,
			223,
			294,
			557,
			640,
			729,
			740,
			750,
			826,
			1286
		],
		'box': {
			'min': {
				'x': 360568294.0837267,
				'y': 2702267658.5064993
			},
			'max': {
				'x': 1295680730.8294704,
				'y': 3471415091.8925214
			}
		}
	},
	'Men': {
		'abbr': 'Men',
		'nom': 'Mensa',
		'gen': 'Mensae',
		'labelPos': [
			{
				'latitude': - 73,
				'longitude': 83
			}
		],
		'explan': 'Table',
		'neighbors': [
			'Cha',
			'Dor',
			'Hyi',
			'Oct',
			'Ret',
			'Vol'
		],
		'color': 1,
		'stars': [
			1191,
			1246,
			1394
		],
		'box': {
			'min': {
				'x': - 55721835.699074045,
				'y': - 4858323127.809721
			},
			'max': {
				'x': 365921977.6803181,
				'y': - 4824137498.073335
			}
		}
	},
	'Mic': {
		'abbr': 'Mic',
		'nom': 'Micro- scopium',
		'gen': 'Microscopii',
		'labelPos': [
			{
				'latitude': - 42,
				'longitude': 309
			}
		],
		'neighbors': [
			'Cap',
			'Gru',
			'Ind',
			'PsA',
			'Sgr',
			'Tel'
		],
		'color': 2,
		'stars': [
			973,
			996,
			1040,
			1206,
			1322
		],
		'box': {
			'min': {
				'x': 2429142090.0150676,
				'y': - 3468500449.347921
			},
			'max': {
				'x': 3232760526.749738,
				'y': - 2656875001.3165693
			}
		}
	},
	'Mon': {
		'abbr': 'Mon',
		'nom': 'Mono- ceros',
		'gen': 'Monocerotis',
		'labelPos': [
			{
				'latitude': - 8.5,
				'longitude': 112
			}
		],
		'explan': 'One-Horned Rhino',
		'neighbors': [
			'CMa',
			'CMi',
			'Gem',
			'Hya',
			'Lep',
			'Ori',
			'Pup'
		],
		'color': 4,
		'stars': [
			484,
			510,
			605,
			771,
			786,
			865,
			879,
			970,
			1090,
			1101,
			1173,
			1219,
			1292,
			1454
		],
		'box': {
			'min': {
				'x': - 2673049064.0196776,
				'y': - 833247863.4893094
			},
			'max': {
				'x': - 340415358.78966284,
				'y': 857784537.0750576
			}
		}
	},
	'Mus': {
		'abbr': 'Mus',
		'nom': 'Musca',
		'gen': 'Muscae',
		'labelPos': [
			{
				'latitude': - 71,
				'longitude': 176
			}
		],
		'explan': 'Fly',
		'neighbors': [
			'Aps',
			'Car',
			'Cen',
			'Cha',
			'Cir',
			'Cru',
			'TrA'
		],
		'color': 0,
		'stars': [
			113,
			182,
			327,
			337,
			428,
			550,
			1034
		],
		'box': {
			'min': {
				'x': - 1964199841.3595128,
				'y': - 4761441345.816703
			},
			'max': {
				'x': - 1509725259.372326,
				'y': - 4596573518.43469
			}
		}
	},
	'Nor': {
		'abbr': 'Nor',
		'nom': 'Norma',
		'gen': 'Normae',
		'labelPos': [
			{
				'latitude': - 50,
				'longitude': 238
			}
		],
		'explan': 'Set Square',
		'neighbors': [
			'Ara',
			'Cir',
			'Lup',
			'Sco',
			'TrA'
		],
		'color': 2,
		'stars': [
			515,
			857,
			1004,
			1121
		],
		'box': {
			'min': {
				'x': - 1657091867.8923724,
				'y': - 4079378965.0132937
			},
			'max': {
				'x': - 1280232723.015061,
				'y': - 3549039158.467012
			}
		}
	},
	'Oct': {
		'abbr': 'Oct',
		'nom': 'Octans',
		'gen': 'Octantis',
		'labelPos': [
			{
				'latitude': - 83,
				'longitude': - 50
			}
		],
		'neighbors': [
			'Aps',
			'Cha',
			'Hyi',
			'Ind',
			'Men',
			'Pav',
			'Tuc'
		],
		'color': 4,
		'stars': [
			373,
			594,
			717,
			1029,
			1194,
			1217,
			1305,
			1369,
			1381,
			1382,
			1409
		],
		'box': {
			'min': {
				'x': - 432255083.34137356,
				'y': - 4999059480.605247
			},
			'max': {
				'x': 1127313554.818841,
				'y': - 4870975182.622167
			}
		}
	},
	'Oph': {
		'abbr': 'Oph',
		'nom': 'Ophiuchus',
		'gen': 'Ophiuchi',
		'labelPos': [
			{
				'latitude': - 5,
				'longitude': - 95
			}
		],
		'explan': 'Snake Handler',
		'neighbors': [
			'Aql',
			'Her',
			'Lib',
			'Sco',
			'Ser',
			'Sgr'
		],
		'color': 1,
		'stars': [
			59,
			86,
			94,
			119,
			125,
			211,
			216,
			226,
			240,
			364,
			380,
			413,
			472,
			529,
			608,
			636,
			690,
			702,
			739,
			788,
			793,
			815,
			839,
			874,
			960,
			1049,
			1063,
			1066
		],
		'box': {
			'min': {
				'x': - 2201567462.559423,
				'y': - 2491035599.961436
			},
			'max': {
				'x': 472792402.1053396,
				'y': 1086341416.9108434
			}
		}
	},
	'Ori': {
		'abbr': 'Ori',
		'nom': 'Orion',
		'gen': 'Orionis',
		'labelPos': [
			{
				'latitude': - 3,
				'longitude': 90
			}
		],
		'explan': 'Hunter',
		'neighbors': [
			'Eri',
			'Gem',
			'Lep',
			'Mon',
			'Tau'
		],
		'color': 1,
		'stars': [
			6,
			9,
			26,
			29,
			31,
			57,
			73,
			123,
			208,
			246,
			255,
			316,
			348,
			363,
			390,
			548,
			568,
			589,
			590,
			622,
			753,
			785,
			789,
			811,
			850,
			856,
			868,
			959,
			963,
			993,
			1000,
			1159,
			1262,
			1373,
			1460
		],
		'box': {
			'min': {
				'x': - 371154900.6747619,
				'y': - 839413863.105511
			},
			'max': {
				'x': 1475996524.446872,
				'y': 1732862787.6106818
			}
		}
	},
	'Pav': {
		'abbr': 'Pav',
		'nom': 'Pavo',
		'gen': 'Pavonis',
		'labelPos': [
			{
				'latitude': - 69,
				'longitude': - 62
			}
		],
		'explan': 'Peacock',
		'neighbors': [
			'Aps',
			'Ara',
			'Ind',
			'Tel',
			'TrA',
			'Tuc'
		],
		'color': 0,
		'stars': [
			45,
			265,
			301,
			328,
			498,
			517,
			629,
			634,
			730,
			760,
			798,
			1172
		],
		'box': {
			'min': {
				'x': - 116792358.45117787,
				'y': - 4777997075.7157545
			},
			'max': {
				'x': 1646567381.0201383,
				'y': - 4177966836.7737265
			}
		}
	},
	'Peg': {
		'abbr': 'Peg',
		'nom': 'Pegasus',
		'gen': 'Pegasi',
		'labelPos': [
			{
				'latitude': 20,
				'longitude': - 5
			}
		],
		'explan': 'Flying Horse in Another Myth',
		'neighbors': [
			'And',
			'Aqr',
			'Cyg',
			'Del',
			'Equ',
			'Lac',
			'Psc',
			'Vul'
		],
		'color': 0,
		'stars': [
			82,
			87,
			92,
			138,
			161,
			260,
			289,
			292,
			388,
			503,
			562,
			596,
			619,
			686,
			737,
			813,
			908,
			922,
			924,
			938,
			956,
			1032,
			1053,
			1175,
			1177,
			1193,
			1227,
			1312,
			1390
		],
		'box': {
			'min': {
				'x': 3639886419.8230767,
				'y': 547323349.4599098
			},
			'max': {
				'x': 4905434069.3279505,
				'y': 2742545966.037149
			}
		}
	},
	'Per': {
		'abbr': 'Per',
		'nom': 'Perseus',
		'gen': 'Persei',
		'labelPos': [
			{
				'latitude': 56,
				'longitude': 55
			}
		],
		'neighbors': [
			'And',
			'Ari',
			'Aur',
			'Cam',
			'Cas',
			'Tau',
			'Tri'
		],
		'explan': 'Andromeda\'s Rescuer',
		'color': 5,
		'stars': [
			35,
			60,
			142,
			157,
			159,
			177,
			237,
			389,
			393,
			403,
			421,
			477,
			487,
			504,
			522,
			539,
			572,
			587,
			641,
			663,
			665,
			720,
			766,
			1103,
			1111,
			1133,
			1235,
			1368
		],
		'box': {
			'min': {
				'x': 1316943438.09848,
				'y': 2644727790.624574
			},
			'max': {
				'x': 2885279247.7452517,
				'y': 4143582389.156424
			}
		}
	},
	'Phe': {
		'abbr': 'Phe',
		'nom': 'Phoenix',
		'gen': 'Phoenicis',
		'labelPos': [
			{
				'latitude': - 54.5,
				'longitude': 7
			}
		],
		'neighbors': [
			'Eri',
			'For',
			'Gru',
			'Hyi',
			'Scl',
			'Tuc'
		],
		'color': 4,
		'stars': [
			84,
			236,
			257,
			454,
			474,
			476,
			480,
			770,
			783,
			944,
			984,
			1021,
			1211,
			1213,
			1259
		],
		'box': {
			'min': {
				'x': 2646427070.809631,
				'y': - 4210728616.934166
			},
			'max': {
				'x': 3677445725.4295044,
				'y': - 3306165889.609824
			}
		}
	},
	'Pic': {
		'abbr': 'Pic',
		'nom': 'Pictor',
		'gen': 'Pictoris',
		'labelPos': [
			{
				'latitude': - 53.5,
				'longitude': 87
			}
		],
		'explan': 'Painter',
		'neighbors': [
			'Cae',
			'Car',
			'Col',
			'Dor',
			'Pup',
			'Vol'
		],
		'color': 2,
		'stars': [
			218,
			436,
			895,
			1002,
			1166,
			1377
		],
		'box': {
			'min': {
				'x': - 492386890.37441576,
				'y': - 4413129740.216965
			},
			'max': {
				'x': 765163189.0955572,
				'y': - 3805137087.508556
			}
		}
	},
	'Psc': {
		'abbr': 'Psc',
		'nom': 'Pisces',
		'gen': 'Piscium',
		'labelPos': [
			{
				'latitude': 0.5,
				'longitude': 25
			}
		],
		'explan': 'Fishes',
		'neighbors': [
			'And',
			'Aql',
			'Ari',
			'Cet',
			'Peg',
			'Tri'
		],
		'color': 5,
		'stars': [
			333,
			359,
			415,
			532,
			591,
			667,
			678,
			682,
			778,
			831,
			841,
			872,
			887,
			900,
			948,
			949,
			968,
			1014,
			1078,
			1117,
			1181,
			1218,
			1261,
			1348,
			1378,
			1405,
			1411
		],
		'box': {
			'min': {
				'x': 4106934118.6614056,
				'y': - 515434541.18607837
			},
			'max': {
				'x': 4990892855.408853,
				'y': 2513763800.4263735
			}
		}
	},
	'PsA': {
		'abbr': 'PsA',
		'nom': 'Piscis Austrinus',
		'gen': 'Piscis Austrini',
		'labelPos': [
			{
				'latitude': - 37,
				'longitude': 338
			}
		],
		'explan': 'Southern Fish',
		'neighbors': [
			'Aqr',
			'Cap',
			'Gru',
			'Mic',
			'Scl'
		],
		'color': 4,
		'stars': [
			17,
			614,
			621,
			696,
			752,
			852,
			892,
			1210,
			1385
		],
		'box': {
			'min': {
				'x': 3498811126.834769,
				'y': - 2843133993.2770486
			},
			'max': {
				'x': 4198827615.8520255,
				'y': - 2266219674.0286565
			}
		}
	},
	'Pup': {
		'abbr': 'Pup',
		'nom': 'Puppis',
		'gen': 'Puppis',
		'labelPos': [
			{
				'latitude': - 32,
				'longitude': 122
			}
		],
		'explan': 'Poopdeck',
		'neighbors': [
			'CMa',
			'Car',
			'Col',
			'Hya',
			'Mon',
			'Pic',
			'Pyx',
			'Vel'
		],
		'color': 0,
		'stars': [
			66,
			115,
			137,
			162,
			204,
			222,
			243,
			483,
			620,
			796,
			800,
			810,
			835,
			866,
			881,
			882,
			1136,
			1152,
			1455,
			1461
		],
		'box': {
			'min': {
				'x': - 2657264424.7501407,
				'y': - 3865675050.554519
			},
			'max': {
				'x': - 606108019.6014386,
				'y': - 1260982666.5471976
			}
		}
	},
	'Pyx': {
		'abbr': 'Pyx',
		'nom': 'Pyxis',
		'gen': 'Pyxidis',
		'labelPos': [
			{
				'latitude': - 38,
				'longitude': 138
			}
		],
		'explan': 'Compass',
		'neighbors': [
			'Ant',
			'Hya',
			'Pup',
			'Vel'
		],
		'color': 3,
		'stars': [
			351,
			497,
			524,
			997
		],
		'box': {
			'min': {
				'x': - 3469810126.2493997,
				'y': - 2894356319.7761526
			},
			'max': {
				'x': - 2631441530.2884154,
				'y': - 2195040532.5158744
			}
		}
	},
	'Ret': {
		'abbr': 'Ret',
		'nom': 'Reti- culum',
		'gen': 'Reticuli',
		'labelPos': [
			{
				'latitude': - 69,
				'longitude': 62
			}
		],
		'explan': 'Crosshairs',
		'neighbors': [
			'Dor',
			'Eri',
			'Hor',
			'Hyi',
			'Men'
		],
		'color': 0,
		'stars': [
			241,
			422,
			838,
			891,
			932,
			992,
			1280
		],
		'box': {
			'min': {
				'x': 929458116.7252333,
				'y': - 4522367491.131734
			},
			'max': {
				'x': 1390168217.7357998,
				'y': - 4297511555.167087
			}
		}
	},
	'Sge': {
		'abbr': 'Sge',
		'nom': 'Sagitta',
		'gen': 'Sagittae',
		'labelPos': [
			{
				'latitude': 14,
				'longitude': 300
			}
		],
		'explan': 'Arrow',
		'neighbors': [
			'Aql',
			'Cyg',
			'Del',
			'Her',
			'Vul'
		],
		'color': 2,
		'stars': [
			288,
			349,
			791,
			794,
			1446
		],
		'box': {
			'min': {
				'x': 2025539321.353907,
				'y': 1504988418.668847
			},
			'max': {
				'x': 2347732710.204673,
				'y': 1672373362.6063986
			}
		}
	},
	'Sgr': {
		'abbr': 'Sgr',
		'nom': 'Sagit- tarius',
		'gen': 'Sagittarii',
		'labelPos': [
			{
				'latitude': - 22,
				'longitude': 293
			}
		],
		'explan': 'Archer',
		'neighbors': [
			'Aql',
			'Cap',
			'CrA',
			'Ind',
			'Mic',
			'Oph',
			'Sco',
			'Sct',
			'Ser',
			'Sco',
			'Tel'
		],
		'color': 4,
		'stars': [
			34,
			52,
			101,
			116,
			134,
			151,
			168,
			189,
			205,
			235,
			291,
			384,
			429,
			471,
			492,
			494,
			586,
			684,
			774,
			824,
			911,
			915,
			943,
			966,
			1069,
			1073,
			1144,
			1174,
			1307,
			1321
		],
		'box': {
			'min': {
				'x': - 218620450.65176025,
				'y': - 3521027385.031225
			},
			'max': {
				'x': 2390434554.73056,
				'y': - 1331475372.941806
			}
		}
	},
	'Sco': {
		'abbr': 'Sco',
		'nom': 'Scorpius',
		'gen': 'Scorpii',
		'labelPos': [
			{
				'latitude': - 30,
				'longitude': 255
			}
		],
		'neighbors': [
			'Ara',
			'CrA',
			'Lib',
			'Lup',
			'Nor',
			'Oph',
			'Sgr',
			'Tel'
		],
		'color': 5,
		'stars': [
			15,
			25,
			39,
			76,
			77,
			83,
			97,
			114,
			136,
			155,
			158,
			170,
			172,
			239,
			308,
			334,
			450,
			473,
			513,
			716,
			1086
		],
		'box': {
			'min': {
				'x': - 2282895171.9359255,
				'y': - 3426592682.662334
			},
			'max': {
				'x': - 186577198.10539395,
				'y': - 1669448933.6464465
			}
		}
	},
	'Scl': {
		'abbr': 'Scl',
		'nom': 'Sculptor',
		'gen': 'Sculptoris',
		'labelPos': [
			{
				'latitude': - 31,
				'longitude': 2
			}
		],
		'neighbors': [
			'Aqr',
			'Cet',
			'Eri',
			'For',
			'Gru',
			'Phe',
			'PsA'
		],
		'color': 1,
		'stars': [
			712,
			779,
			801,
			941,
			1279,
			1287,
			1303,
			1314,
			1363,
			1407
		],
		'box': {
			'min': {
				'x': 3809725729.4423285,
				'y': - 3059117950.641266
			},
			'max': {
				'x': 4420334760.808344,
				'y': - 2110392902.8860674
			}
		}
	},
	'Sct': {
		'abbr': 'Sct',
		'nom': 'Scutum',
		'gen': 'Scuti',
		'labelPos': [
			{
				'latitude': - 14,
				'longitude': 283
			}
		],
		'explan': 'Shield',
		'neighbors': [
			'Aql',
			'Sgr',
			'Ser'
		],
		'color': 2,
		'stars': [
			433,
			637,
			974,
			987,
			1075,
			1349
		],
		'box': {
			'min': {
				'x': 635774300.0833274,
				'y': - 1256407953.7925205
			},
			'max': {
				'x': 1043293676.7071136,
				'y': - 412109236.3256107
			}
		}
	},
	'Ser': {
		'abbr': 'Ser',
		'nom': 'Serpens',
		'gen': 'Serpentis',
		'labelPos': [
			{
				'latitude': 9,
				'longitude': 243
			},
			{
				'latitude': 2,
				'longitude': 280
			},
			{
				'latitude': - 15,
				'longitude': 269
			}
		],
		'explan': 'Serpent',
		'neighbors': [
			'Aql',
			'Boo',
			'CrB',
			'Her',
			'Lib',
			'Oph',
			'Sgr',
			'Sct',
			'Vir',
			'Vul'
		],
		'color': 0,
		'stars': [
			103,
			215,
			298,
			300,
			341,
			361,
			407,
			430,
			567,
			655,
			723,
			820,
			954,
			1050,
			1234,
			1319,
			1347
		],
		'box': {
			'min': {
				'x': - 3267449316.835421,
				'y': - 1328460970.855878
			},
			'max': {
				'x': 1229318075.220128,
				'y': 1552440535.133793
			}
		}
	},
	'Sex': {
		'abbr': 'Sex',
		'nom': 'Sextans',
		'gen': 'Sextantis',
		'labelPos': [
			{
				'latitude': - 6.5,
				'longitude': 160
			}
		],
		'neighbors': [
			'Crt',
			'Hya',
			'Leo'
		],
		'color': 0,
		'stars': [
			877,
			1250,
			1283
		],
		'box': {
			'min': {
				'x': - 4616828110.970741,
				'y': - 709426994.1751325
			},
			'max': {
				'x': - 4423111661.577264,
				'y': - 39948302.195737824
			}
		}
	},
	'Tau': {
		'abbr': 'Tau',
		'nom': 'Taurus',
		'gen': 'Tauri',
		'neighbors': [
			'Ari',
			'Aur',
			'Cet',
			'Eri',
			'Gem',
			'Ori',
			'Per'
		],
		'labelPos': [
			{
				'latitude': 28,
				'longitude': 75
			}
		],
		'explan': 'Bull, Protecting<br>Pleiades from Orion',
		'color': 4,
		'stars': [
			13,
			27,
			144,
			165,
			256,
			261,
			297,
			331,
			335,
			342,
			368,
			371,
			395,
			424,
			449,
			465,
			601,
			603,
			626,
			666,
			676,
			677,
			685,
			693,
			699,
			708,
			714,
			722,
			763,
			875,
			933,
			953,
			962,
			1188,
			1331,
			1356,
			1359,
			1399,
			1415,
			1422,
			1426,
			1453
		],
		'box': {
			'min': {
				'x': 107697528.53971148,
				'y': 39802862.42589022
			},
			'max': {
				'x': 3077595267.059268,
				'y': 2395038860.891601
			}
		}
	},
	'Tel': {
		'abbr': 'Tel',
		'nom': 'Tele- scopium',
		'gen': 'Telescopii',
		'labelPos': [
			{
				'latitude': - 57.7,
				'longitude': 287
			}
		],
		'neighbors': [
			'Ara',
			'CrA',
			'Ind',
			'Mic',
			'Pav',
			'Sco',
			'Sgr'
		],
		'color': 3,
		'stars': [
			283,
			569,
			912,
			1064,
			1074,
			1099,
			1326
		],
		'box': {
			'min': {
				'x': 189947232.9978765,
				'y': - 4160693292.930192
			},
			'max': {
				'x': 1608894270.7693765,
				'y': - 3593640092.3090515
			}
		}
	},
	'Tri': {
		'abbr': 'Tri',
		'nom': 'Triangulum',
		'gen': 'Trianguli',
		'labelPos': [
			{
				'latitude': 34.5,
				'longitude': 27
			}
		],
		'main': [
			'alpha',
			'beta',
			'gamma'
		],
		'neighbors': [
			'And',
			'Ari',
			'Per',
			'Psc'
		],
		'color': 2,
		'stars': [
			173,
			263,
			527,
			1226,
			1304
		],
		'box': {
			'min': {
				'x': 3165711239.6115994,
				'y': 2474518362.7842746
			},
			'max': {
				'x': 3817472136.0541825,
				'y': 2954716260.0137777
			}
		}
	},
	'TrA': {
		'abbr': 'TrA',
		'nom': 'Triangulum Australe',
		'gen': 'Trianguli Austalis',
		'labelPos': [
			{
				'latitude': - 73,
				'longitude': 240
			}
		],
		'explan': 'Southern Triangle',
		'neighbors': [
			'Aps',
			'Ara',
			'Cir',
			'Nor'
		],
		'color': 3,
		'stars': [
			42,
			139,
			148,
			441,
			582,
			1085
		],
		'box': {
			'min': {
				'x': - 1161800541.893291,
				'y': - 4702085041.148923
			},
			'max': {
				'x': - 533447626.8244962,
				'y': - 4474009953.1833725
			}
		}
	},
	'Tuc': {
		'abbr': 'Tuc',
		'nom': 'Tucana',
		'gen': 'Tucanae',
		'labelPos': [
			{
				'latitude': - 65,
				'longitude': 347
			}
		],
		'neighbors': [
			'Eri',
			'Gru',
			'Hyi',
			'Ind',
			'Oct',
			'Phe'
		],
		'color': 2,
		'stars': [
			149,
			508,
			642,
			764,
			889,
			905,
			1335,
			1379
		],
		'box': {
			'min': {
				'x': 1704998224.6072142,
				'y': - 4681312683.476717
			},
			'max': {
				'x': 2595997739.970414,
				'y': - 4246684903.7972
			}
		}
	},
	'UMa': {
		'abbr': 'UMa',
		'nom': 'Ursa Major',
		'gen': 'Ursae Majoris',
		'labelPos': [
			{
				'latitude': 50,
				'longitude': 155
			}
		],
		'explan': 'Greater Bear',
		'neighbors': [
			'Boo',
			'Cam',
			'CVn',
			'Com',
			'Dra',
			'Leo',
			'LMi',
			'Lyn'
		],
		'color': 5,
		'stars': [
			33,
			36,
			38,
			68,
			80,
			85,
			174,
			186,
			195,
			203,
			238,
			247,
			270,
			281,
			313,
			343,
			353,
			401,
			507,
			851,
			869,
			920,
			1011,
			1022,
			1048,
			1109,
			1156,
			1231,
			1317,
			1346
		],
		'box': {
			'min': {
				'x': - 4127863604.926723,
				'y': 2723098970.7207837
			},
			'max': {
				'x': - 1373504211.4346642,
				'y': 4691033179.045548
			}
		}
	},
	'UMi': {
		'abbr': 'UMi',
		'nom': 'Ursa Minor',
		'gen': 'Ursae Minoris',
		'labelPos': [
			{
				'latitude': 83,
				'longitude': 210
			}
		],
		'explan': 'Lesser Bear, Little Dipper',
		'neighbors': [
			'Cam',
			'Cep',
			'Dra'
		],
		'main': [
			'alpha',
			'beta',
			'gamma',
			'delta',
			'epsilon',
			'zeta',
			'eta'
		],
		'color': 1,
		'stars': [
			46,
			54,
			175,
			628,
			664,
			701,
			758,
			958,
			1042,
			1120,
			1401
		],
		'box': {
			'min': {
				'x': - 1459144606.5381937,
				'y': 4562862601.253566
			},
			'max': {
				'x': 41967826.73756032,
				'y': 4999676317.166277
			}
		}
	},
	'Vel': {
		'abbr': 'Vel',
		'nom': 'Vela',
		'gen': 'Velorum',
		'labelPos': [
			{
				'latitude': - 51,
				'longitude': 140
			}
		],
		'explan': 'Sails',
		'neighbors': [
			'Ant',
			'Car',
			'Cen',
			'Pup',
			'Pyx'
		],
		'color': 2,
		'stars': [
			32,
			44,
			69,
			90,
			111,
			293,
			321,
			323
		],
		'box': {
			'min': {
				'x': - 3085412677.4098325,
				'y': - 4100060124.5549626
			},
			'max': {
				'x': - 1819705734.9026806,
				'y': - 3250176585.882421
			}
		}
	},
	'Vir': {
		'abbr': 'Vir',
		'nom': 'Virgo',
		'gen': 'Virginis',
		'labelPos': [
			{
				'latitude': - 5.5,
				'longitude': 203.5
			}
		],
		'neighbors': [
			'Boo',
			'Com',
			'Crv',
			'Crt',
			'Hya',
			'Leo',
			'Lib',
			'Ser'
		],
		'color': 5,
		'stars': [
			14,
			121,
			145,
			250,
			253,
			319,
			374,
			446,
			460,
			537,
			556,
			584,
			612,
			644,
			782,
			792,
			907,
			961,
			969,
			1010,
			1023,
			1026,
			1047,
			1076,
			1095,
			1125,
			1126,
			1129,
			1157,
			1267,
			1297
		],
		'box': {
			'min': {
				'x': - 4994544863.119093,
				'y': - 1578915367.6635463
			},
			'max': {
				'x': - 3474477086.0364647,
				'y': 1182991958.3433788
			}
		}
	},
	'Vol': {
		'abbr': 'Vol',
		'nom': 'Volans',
		'gen': 'Volantis',
		'labelPos': [
			{
				'latitude': - 76,
				'longitude': 107
			}
		],
		'explan': 'Flying Fish',
		'neighbors': [
			'Car',
			'Cha',
			'Dor',
			'Men',
			'Pic'
		],
		'color': 0,
		'stars': [
			394,
			398,
			479,
			502,
			511,
			749,
			1364
		],
		'box': {
			'min': {
				'x': - 1428355726.0555725,
				'y': - 4772456348.469699
			},
			'max': {
				'x': - 361232506.8034971,
				'y': - 4574650959.344818
			}
		}
	},
	'Vul': {
		'abbr': 'Vul',
		'nom': 'Vulpecula',
		'gen': 'Vulpeculae',
		'labelPos': [
			{
				'latitude': 24,
				'longitude': 307
			}
		],
		'explan': 'Fox Cub',
		'neighbors': [
			'Cyg',
			'Del',
			'Her',
			'Lyr',
			'Peg',
			'Sge'
		],
		'color': 5,
		'stars': [
			833,
			965,
			1044,
			1155,
			1308,
			1309,
			1412
		],
		'box': {
			'min': {
				'x': 1727957325.4600263,
				'y': 1813278209.2872565
			},
			'max': {
				'x': 3255394466.468545,
				'y': 2356988398.0973563
			}
		}
	},
	'': {
		'abbr': '',
		'nom': '',
		'gen': '',
		'color': 6,
		'stars': [
			200,
			209,
			332,
			366,
			379,
			386,
			400,
			408,
			420,
			425,
			432,
			451,
			463,
			466,
			488,
			490,
			509,
			518,
			544,
			547,
			560,
			571,
			575,
			576,
			611,
			616,
			627,
			631,
			654,
			656,
			660,
			671,
			675,
			689,
			697,
			705,
			710,
			733,
			745,
			748,
			756,
			773,
			790,
			812,
			829,
			836,
			840,
			842,
			854,
			858,
			859,
			864,
			894,
			909,
			913,
			916,
			918,
			926,
			930,
			934,
			936,
			951,
			978,
			990,
			999,
			1007,
			1017,
			1020,
			1037,
			1052,
			1057,
			1058,
			1062,
			1068,
			1079,
			1087,
			1088,
			1100,
			1112,
			1115,
			1132,
			1134,
			1135,
			1141,
			1145,
			1149,
			1151,
			1168,
			1171,
			1186,
			1187,
			1195,
			1199,
			1201,
			1214,
			1222,
			1223,
			1228,
			1229,
			1232,
			1236,
			1237,
			1239,
			1244,
			1247,
			1249,
			1253,
			1258,
			1263,
			1266,
			1281,
			1284,
			1288,
			1289,
			1290,
			1293,
			1311,
			1315,
			1323,
			1324,
			1327,
			1329,
			1330,
			1334,
			1337,
			1341,
			1344,
			1345,
			1351,
			1353,
			1357,
			1361,
			1366,
			1367,
			1372,
			1374,
			1375,
			1376,
			1380,
			1383,
			1387,
			1388,
			1393,
			1403,
			1404,
			1406,
			1408,
			1419,
			1424,
			1432,
			1434,
			1436,
			1439,
			1440,
			1442,
			1444,
			1445,
			1447,
			1449,
			1451,
			1452,
			1457,
			1459
		],
		'box': {
			'min': {
				'x': - 4313143125.110174,
				'y': - 4809213920.17315
			},
			'max': {
				'x': 4943611345.851839,
				'y': 4989867746.463536
			}
		}
	}
};

let allStars =
[
	{
		'longitude': 101.47833333333334,
		'latitude': - 16.741666666666667,
		'magnitude': - 1.44,
		'b_v': 0.01,
		'letter': 'alpha',
		'constell': 'CMa',
		'desigNo': '9',
		'bsNo': '2491',
		'serialNo': 0,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5177856926499628,
				'y': 0.7826921974367592,
				'z': - 0.34538514814423554
			},
			'orthogVtr': {
				'x': - 0.8340167303810303,
				'y': 0.5517391534452998,
				'z': - 5.551115123125783e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8340167303810303,
				'y': 0.5517391534452997,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5177856926499627,
				'y': - 0.7826921974367593,
				'z': 0.34538514814423554
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 96.085,
		'latitude': - 52.70583333333334,
		'magnitude': - 0.62,
		'b_v': 0.16,
		'letter': 'alpha',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '2326',
		'serialNo': 1,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.42623680271240627,
				'y': 0.5240299539059254,
				'z': - 0.7373701888623237
			},
			'orthogVtr': {
				'x': - 0.9023285949180696,
				'y': 0.30416508021869465,
				'z': - 0.3054287327163855
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.33664773473588167,
				'y': - 0.5856223247745429,
				'z': 0.737370188862324
			},
			'orthogVtr': {
				'x': 0.9394376019143114,
				'y': 0.15546794312896486,
				'z': - 0.305428732716385
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 214.115,
		'latitude': 19.091944444444444,
		'magnitude': - 0.05,
		'b_v': 1.24,
		'letter': 'alpha',
		'constell': 'Boo',
		'desigNo': '16',
		'bsNo': '5340',
		'serialNo': 2,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.38571622283384277,
				'y': - 0.9226174697255592,
				'z': 1.0384931285033378e-16
			},
			'orthogVtr': {
				'x': - 0.4889926456473739,
				'y': 0.2044318501022283,
				'z': - 0.8479939924118342
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.1692259395961265,
				'y': 0.9306200786986621,
				'z': - 0.3245132516411372
			},
			'orthogVtr': {
				'x': 0.599377504935106,
				'y': 0.16420001797170783,
				'z': 0.7834442932818249
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 220.20125,
		'latitude': - 60.907222222222224,
		'magnitude': - 0.01,
		'b_v': 0.71,
		'letter': 'alpha^1',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5459',
		'serialNo': 3,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.12275532113755516,
				'y': 0.2888431959968333,
				'z': 0.949473927635062
			},
			'orthogVtr': {
				'x': 0.9203344020221023,
				'y': - 0.39113244362315397,
				'z': 4.163336342344337e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.12275532113755516,
				'y': 0.2888431959968333,
				'z': 0.949473927635062
			},
			'orthogVtr': {
				'x': 0.9203344020221023,
				'y': - 0.39113244362315397,
				'z': 4.163336342344337e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 279.3829166666667,
		'latitude': 38.80083333333333,
		'magnitude': 0.03,
		'b_v': 0,
		'letter': 'alpha',
		'constell': 'Lyr',
		'desigNo': '3',
		'bsNo': '7001',
		'main': true,
		'serialNo': 4,
		'letterLabel': {
			'vtr': {
				'x': - 0.5849607238167182,
				'y': 0.6733692489966772,
				'z': - 0.4521004380637916
			},
			'orthogVtr': {
				'x': 0.8010479891874414,
				'y': 0.39233571456252186,
				'z': - 0.4521004380637917
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2338854460658506,
				'y': 0.7722524448587224,
				'z': - 0.590697688778536
			},
			'orthogVtr': {
				'x': 0.9639266193585485,
				'y': 0.10478368110235352,
				'z': - 0.24467499395451164
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 79.49625,
		'latitude': 46.013888888888886,
		'magnitude': 0.08,
		'b_v': 0.8,
		'letter': 'alpha',
		'constell': 'Aur',
		'desigNo': '13',
		'bsNo': '1708',
		'serialNo': 5,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.48622092257217064,
				'y': 0.5550046222063754,
				'z': 0.6749511714062179
			},
			'orthogVtr': {
				'x': - 0.8646158420256655,
				'y': 0.4174660032453817,
				'z': 0.279573929136063
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.48622092257217064,
				'y': 0.5550046222063754,
				'z': 0.6749511714062179
			},
			'orthogVtr': {
				'x': - 0.8646158420256655,
				'y': 0.4174660032453817,
				'z': 0.279573929136063
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 78.845,
		'latitude': - 8.1825,
		'magnitude': 0.18,
		'b_v': - 0.03,
		'letter': 'beta',
		'constell': 'Ori',
		'desigNo': '19',
		'bsNo': '1713',
		'serialNo': 6,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.2528455426781549,
				'y': - 0.9631886486997387,
				'z': 0.091305851749824
			},
			'orthogVtr': {
				'x': 0.9483665162671843,
				'y': - 0.22805867902309876,
				'z': 0.2204318256184523
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7794166135679937,
				'y': - 0.5792950838605107,
				'z': 0.23859368874562586
			},
			'orthogVtr': {
				'x': 0.596522975352305,
				'y': 0.8025960004116848,
				'z': - 1.3877787807814457e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 115.05458333333333,
		'latitude': 5.1786111111111115,
		'magnitude': 0.4,
		'b_v': 0.43,
		'letter': 'alpha',
		'constell': 'CMi',
		'desigNo': '10',
		'bsNo': '2943',
		'serialNo': 7,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7349877478918159,
				'y': 0.5486463925728573,
				'z': 0.39847226549122167
			},
			'orthogVtr': {
				'x': - 0.5309590478835403,
				'y': - 0.8311679272117155,
				'z': 0.16505261659599674
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.20927456283175572,
				'y': - 0.9778569206952403,
				'z': 5.281941717621689e-17
			},
			'orthogVtr': {
				'x': 0.8822293678131877,
				'y': - 0.18880897742705904,
				'z': - 0.4313032722005385
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 24.590833333333332,
		'latitude': - 57.14833333333333,
		'magnitude': 0.45,
		'b_v': - 0.16,
		'letter': 'alpha',
		'constell': 'Eri',
		'desigNo': '',
		'bsNo': '472',
		'serialNo': 8,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8623366148143511,
				'y': - 0.5063354251388356,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.11429977980988158,
				'y': - 0.19466322185190346,
				'z': 0.9741877593121611
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.11429977980988155,
				'y': - 0.19466322185190355,
				'z': 0.9741877593121613
			},
			'orthogVtr': {
				'x': 0.8623366148143512,
				'y': 0.5063354251388357,
				'z': 9.71445146547012e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 89.03,
		'latitude': 7.408888888888889,
		'magnitude': 0.45,
		'b_v': 1.5,
		'letter': 'alpha',
		'constell': 'Ori',
		'desigNo': '58',
		'bsNo': '2061',
		'serialNo': 9,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.991631887281961,
				'y': - 0.129097637955216,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.12800147786747246,
				'y': 0.9832120020401461,
				'z': 0.1300376126663005
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9651324493434718,
				'y': - 0.2569882782808983,
				'z': - 0.04976323995170194
			},
			'orthogVtr': {
				'x': 0.2612231487347783,
				'y': - 0.9577729720072644,
				'z': - 0.1201390887990255
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 211.26833333333335,
		'latitude': - 60.45666666666667,
		'magnitude': 0.61,
		'b_v': - 0.23,
		'letter': 'beta',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5267',
		'serialNo': 10,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8741516333783161,
				'y': 0.31465024047406087,
				'z': - 0.3699380326914733
			},
			'orthogVtr': {
				'x': - 0.24131059812962552,
				'y': 0.37963767819948885,
				'z': 0.8931094157613744
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8999563703478544,
				'y': 0.4359799668222333,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.11158142487874675,
				'y': 0.2303280466394993,
				'z': 0.9666946656278087
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 297.9091666666667,
		'latitude': 8.915555555555557,
		'magnitude': 0.76,
		'b_v': 0.22,
		'letter': 'alpha',
		'constell': 'Aql',
		'desigNo': '53',
		'bsNo': '7557',
		'serialNo': 11,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6431437070790649,
				'y': 0.619153627486864,
				'z': - 0.4505718118285431
			},
			'orthogVtr': {
				'x': 0.6103586840439983,
				'y': - 0.7698249260803629,
				'z': - 0.18663295528240093
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8277614636175791,
				'y': 0.2774241188825961,
				'z': - 0.4876954147948274
			},
			'orthogVtr': {
				'x': 0.3177774543497486,
				'y': - 0.9481653281506309,
				'z': - 8.326672684688674e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 186.89625,
		'latitude': - 63.19583333333333,
		'magnitude': 0.77,
		'b_v': - 0.24,
		'letter': 'alpha^1',
		'constell': 'Cru',
		'desigNo': '',
		'bsNo': '4730',
		'serialNo': 12,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.3644946559614686,
				'y': - 0.12685679988168275,
				'z': 0.9225242533935405
			},
			'orthogVtr': {
				'x': 0.816533090315231,
				'y': - 0.4327313782113974,
				'z': - 0.3821220573737181
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6492228379940503,
				'y': - 0.2827995300765803,
				'z': 0.7060694954573639
			},
			'orthogVtr': {
				'x': 0.6148921437383648,
				'y': - 0.351245667807337,
				'z': - 0.7060694954573636
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 69.23166666666667,
		'latitude': 16.543055555555558,
		'magnitude': 0.87,
		'b_v': 1.54,
		'letter': 'alpha',
		'constell': 'Tau',
		'desigNo': '87',
		'bsNo': '1457',
		'serialNo': 13,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8562078776686302,
				'y': 0.48796976284998317,
				'z': - 0.16968671357036597
			},
			'orthogVtr': {
				'x': - 0.3890599785296475,
				'y': - 0.8251127474308493,
				'z': - 0.4096599652560964
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8562078776686302,
				'y': 0.48796976284998317,
				'z': - 0.16968671357036597
			},
			'orthogVtr': {
				'x': - 0.3890599785296475,
				'y': - 0.8251127474308493,
				'z': - 0.4096599652560964
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 201.52916666666667,
		'latitude': - 11.252222222222223,
		'magnitude': 0.98,
		'b_v': - 0.24,
		'letter': 'alpha',
		'constell': 'Vir',
		'desigNo': '67',
		'bsNo': '5056',
		'serialNo': 14,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.209144629905962,
				'y': 0.9778847190653395,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.35196096942694083,
				'y': 0.07527548519471515,
				'z': 0.9329828923022907
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4052057207295213,
				'y': 0.30467480067804215,
				'z': - 0.8619637983812686
			},
			'orthogVtr': {
				'x': - 0.058534811065920025,
				'y': 0.9322543581472778,
				'z': 0.3570370955641497
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 247.62083333333334,
		'latitude': - 26.46944444444444,
		'magnitude': 1.06,
		'b_v': 1.87,
		'letter': 'alpha',
		'constell': 'Sco',
		'desigNo': '21',
		'bsNo': '6134',
		'serialNo': 15,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.502797086959536,
				'y': 0.6575471554378558,
				'z': 0.5610943126788841
			},
			'orthogVtr': {
				'x': 0.794377122608559,
				'y': - 0.6074248818381962,
				'z': - 2.7755575615628914e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.502797086959536,
				'y': 0.6575471554378558,
				'z': 0.5610943126788841
			},
			'orthogVtr': {
				'x': 0.794377122608559,
				'y': - 0.6074248818381962,
				'z': - 2.7755575615628914e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 116.59625,
		'latitude': 27.982499999999998,
		'magnitude': 1.16,
		'b_v': 0.99,
		'letter': 'beta',
		'constell': 'Gem',
		'desigNo': '78',
		'bsNo': '2990',
		'serialNo': 16,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7627341623783899,
				'y': 0.31130009438216333,
				'z': 0.5668587555807817
			},
			'orthogVtr': {
				'x': - 0.5117878658245567,
				'y': - 0.8264029682351136,
				'z': - 0.23480058451149513
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7627341623783899,
				'y': 0.31130009438216333,
				'z': 0.5668587555807817
			},
			'orthogVtr': {
				'x': - 0.5117878658245567,
				'y': - 0.8264029682351136,
				'z': - 0.23480058451149513
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 344.6533333333333,
		'latitude': - 29.529166666666665,
		'magnitude': 1.17,
		'b_v': 0.15,
		'letter': 'alpha',
		'constell': 'PsA',
		'desigNo': '24',
		'bsNo': '8728',
		'serialNo': 17,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.49853764724708005,
				'y': 0.5272331762151268,
				'z': - 0.688102748269076
			},
			'orthogVtr': {
				'x': - 0.2177311888940094,
				'y': - 0.6921760882949843,
				'z': - 0.6881027482690762
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.19856015090243406,
				'y': - 0.11663225164032369,
				'z': - 0.9731242389083272
			},
			'orthogVtr': {
				'x': - 0.5064785511879604,
				'y': - 0.8622525599768,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 192.18875,
		'latitude': - 59.784166666666664,
		'magnitude': 1.25,
		'b_v': - 0.24,
		'letter': 'beta',
		'constell': 'Cru',
		'desigNo': '',
		'bsNo': '4853',
		'serialNo': 18,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.651684563375797,
				'y': - 0.2845210645143725,
				'z': 0.703103828538364
			},
			'orthogVtr': {
				'x': 0.5773455278252012,
				'y': - 0.41511100659333916,
				'z': - 0.7031038285383637
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2840088308126339,
				'y': 0.2746310651632146,
				'z': 0.9186494228310161
			},
			'orthogVtr': {
				'x': 0.8230185980052361,
				'y': - 0.4217192928888186,
				'z': 0.3805170500028229
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 310.50708333333336,
		'latitude': 45.343611111111116,
		'magnitude': 1.25,
		'b_v': 0.09,
		'letter': 'alpha',
		'constell': 'Cyg',
		'desigNo': '50',
		'bsNo': '7924',
		'main': true,
		'serialNo': 19,
		'letterLabel': {
			'vtr': {
				'x': 0.05538951036407663,
				'y': - 0.6222033491605079,
				'z': 0.7808937151975774
			},
			'orthogVtr': {
				'x': - 0.8879807028521233,
				'y': 0.3269036415392806,
				'z': 0.32345676760674974
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3909887381826076,
				'y': 0.6999415469462658,
				'z': - 0.5976701744882715
			},
			'orthogVtr': {
				'x': 0.7991905486869169,
				'y': - 0.06391267023575023,
				'z': - 0.5976701744882716
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 220.19958333333332,
		'latitude': - 60.906388888888884,
		'magnitude': 1.35,
		'b_v': 0.9,
		'letter': 'alpha^2',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5460',
		'serialNo': 20,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.5639641157791319,
				'y': 0.4808256343213414,
				'z': 0.6713800603927269
			},
			'orthogVtr': {
				'x': 0.7375735661154108,
				'y': - 0.0723467281558349,
				'z': 0.6713800603927269
			}
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5639641157791319,
				'y': 0.4808256343213414,
				'z': 0.6713800603927269
			},
			'orthogVtr': {
				'x': 0.7375735661154108,
				'y': - 0.0723467281558349,
				'z': 0.6713800603927269
			}
		}
	},
	{
		'longitude': 152.32541666666665,
		'latitude': 11.881111111111112,
		'magnitude': 1.36,
		'b_v': - 0.09,
		'letter': 'alpha',
		'constell': 'Leo',
		'desigNo': '32',
		'bsNo': '3982',
		'serialNo': 21,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.23113360347965745,
				'y': 0.972922020175568,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.44219237568363295,
				'y': 0.10505006064570839,
				'z': 0.8907470952215325
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.0443199094381492,
				'y': - 0.9390636589478011,
				'z': - 0.3408741557686094
			},
			'orthogVtr': {
				'x': 0.4969834860411571,
				'y': 0.2752675371847241,
				'z': - 0.8229430099190562
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 104.82833333333333,
		'latitude': - 28.996944444444445,
		'magnitude': 1.5,
		'b_v': - 0.21,
		'letter': 'epsilon',
		'constell': 'CMa',
		'desigNo': '21',
		'bsNo': '2618',
		'serialNo': 22,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.8926113178893993,
				'y': 0.2463629421154413,
				'z': - 0.3775583874422257
			},
			'orthogVtr': {
				'x': - 0.39133043163709735,
				'y': 0.8392318853253549,
				'z': - 0.3775583874422258
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8926113178893993,
				'y': 0.2463629421154413,
				'z': - 0.3775583874422257
			},
			'orthogVtr': {
				'x': - 0.39133043163709735,
				'y': 0.8392318853253549,
				'z': - 0.3775583874422258
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 113.9275,
		'latitude': 31.847777777777775,
		'magnitude': 1.58,
		'b_v': 0.03,
		'letter': 'alpha^1',
		'constell': 'Gem',
		'desigNo': '66',
		'bsNo': '2891',
		'serialNo': 23,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.2919193687943641,
				'y': 0.84629826554588,
				'z': 0.4456033301679145
			},
			'orthogVtr': {
				'x': - 0.8922376708886309,
				'y': 0.07314103356185073,
				'z': 0.44560333016791454
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.07174624440836758,
				'y': 0.8098675077078197,
				'z': 0.5822088082229773
			},
			'orthogVtr': {
				'x': - 0.9360328282936254,
				'y': - 0.2562908211692045,
				'z': 0.24115878449903358
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 188.03666666666666,
		'latitude': - 57.211111111111116,
		'magnitude': 1.59,
		'b_v': 1.6,
		'letter': 'gamma',
		'constell': 'Cru',
		'desigNo': '',
		'bsNo': '4763',
		'serialNo': 24,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8430915220659108,
				'y': 0.5377701046177501,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.04071548863900437,
				'y': 0.06383189209209617,
				'z': 0.9971297501011742
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8430915220659108,
				'y': 0.5377701046177501,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.04071548863900437,
				'y': 0.06383189209209617,
				'z': 0.9971297501011742
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 263.69958333333335,
		'latitude': - 37.115,
		'magnitude': 1.62,
		'b_v': - 0.23,
		'letter': 'lambda',
		'constell': 'Sco',
		'desigNo': '35',
		'bsNo': '6527',
		'serialNo': 25,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.27362235166867993,
				'y': 0.7796187015269305,
				'z': 0.5633165086314836
			},
			'orthogVtr': {
				'x': 0.957847940155863,
				'y': 0.16757946478561025,
				'z': 0.23333333778382123
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.27362235166867993,
				'y': 0.7796187015269305,
				'z': 0.5633165086314836
			},
			'orthogVtr': {
				'x': 0.957847940155863,
				'y': 0.16757946478561025,
				'z': 0.23333333778382123
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 81.5175,
		'latitude': 6.364166666666667,
		'magnitude': 1.64,
		'b_v': - 0.22,
		'letter': 'gamma',
		'constell': 'Ori',
		'desigNo': '24',
		'bsNo': '1790',
		'serialNo': 26,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7840595585506133,
				'y': 0.5928510776773523,
				'z': 0.18378848805684136
			},
			'orthogVtr': {
				'x': - 0.603124817956998,
				'y': 0.7976468228259538,
				'z': - 1.3877787807814457e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7840595585506133,
				'y': 0.5928510776773523,
				'z': 0.18378848805684136
			},
			'orthogVtr': {
				'x': - 0.603124817956998,
				'y': 0.7976468228259538,
				'z': - 1.3877787807814457e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 81.85,
		'latitude': 28.620555555555555,
		'magnitude': 1.65,
		'b_v': - 0.13,
		'letter': 'beta',
		'constell': 'Tau',
		'desigNo': '112',
		'bsNo': '1791',
		'serialNo': 27,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9678710818555144,
				'y': - 0.2514469504842647,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.21849371408176246,
				'y': 0.8410272903277016,
				'z': 0.4949076619237178
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8105823581808602,
				'y': - 0.5541539012401073,
				'z': - 0.1893929627687501
			},
			'orthogVtr': {
				'x': 0.5722500981138949,
				'y': 0.6807833177481377,
				'z': 0.45723505933433833
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 138.34625,
		'latitude': - 69.78944444444444,
		'magnitude': 1.67,
		'b_v': 0.07,
		'letter': 'beta',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '3685',
		'serialNo': 28,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9140989300607877,
				'y': 0.16030372087025024,
				'z': 0.37245921003094556
			},
			'orthogVtr': {
				'x': 0.31271940238510204,
				'y': - 0.3060277630560813,
				'z': 0.8991960762874779
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9641898264455184,
				'y': 0.2652130814627382,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.06089546079416138,
				'y': - 0.22138720854420454,
				'z': 0.9732828195070905
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 84.27541666666667,
		'latitude': - 1.1919444444444445,
		'magnitude': 1.69,
		'b_v': - 0.18,
		'letter': 'epsilon',
		'constell': 'Ori',
		'desigNo': '46',
		'bsNo': '1903',
		'serialNo': 29,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.5442177388207441,
				'y': 0.8358457673548697,
				'z': - 0.07203406102522217
			},
			'orthogVtr': {
				'x': - 0.8329957731043711,
				'y': - 0.5485700830727698,
				'z': - 0.07203406102522217
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5442177388207441,
				'y': 0.8358457673548697,
				'z': - 0.07203406102522217
			},
			'orthogVtr': {
				'x': - 0.8329957731043711,
				'y': - 0.5485700830727698,
				'z': - 0.07203406102522217
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 332.33208333333334,
		'latitude': - 46.87555555555556,
		'magnitude': 1.73,
		'b_v': - 0.07,
		'letter': 'alpha',
		'constell': 'Gru',
		'desigNo': '',
		'bsNo': '8425',
		'serialNo': 30,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7696744219845948,
				'y': - 0.6384365936744851,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.20265266706271162,
				'y': 0.24431020391142505,
				'z': 0.9482849892290439
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7696744219845948,
				'y': - 0.6384365936744851,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.20265266706271162,
				'y': 0.24431020391142505,
				'z': 0.9482849892290439
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 85.41083333333333,
		'latitude': - 1.9344444444444444,
		'magnitude': 1.74,
		'b_v': - 0.2,
		'letter': 'zeta',
		'constell': 'Ori',
		'desigNo': '50',
		'bsNo': '1948',
		'serialNo': 31,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6991105335360983,
				'y': 0.7105025837968222,
				'z': - 0.08019064980976022
			},
			'orthogVtr': {
				'x': - 0.7105280315063804,
				'y': - 0.702884492752586,
				'z': - 0.0332160547267142
			},
			'minZoom': 1.6
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6991105335360983,
				'y': 0.7105025837968222,
				'z': - 0.08019064980976022
			},
			'orthogVtr': {
				'x': - 0.7105280315063804,
				'y': - 0.702884492752586,
				'z': - 0.0332160547267142
			},
			'minZoom': 1.6
		}
	},
	{
		'longitude': 122.51791666666666,
		'latitude': - 47.388888888888886,
		'magnitude': 1.75,
		'b_v': - 0.15,
		'letter': 'gamma^2',
		'constell': 'Vel',
		'desigNo': '',
		'bsNo': '3207',
		'serialNo': 32,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7313152035021235,
				'y': 0.6053582925976994,
				'z': - 0.3141964524144821
			},
			'orthogVtr': {
				'x': - 0.5768235817580487,
				'y': - 0.30314297684028996,
				'z': 0.758537336668554
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8963879764662336,
				'y': 0.4432703414923798,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.25305328883914463,
				'y': - 0.5117281809492451,
				'z': 0.8210348968406088
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 193.69875,
		'latitude': 55.865,
		'magnitude': 1.76,
		'b_v': - 0.02,
		'letter': 'epsilon',
		'constell': 'UMa',
		'desigNo': '77',
		'bsNo': '4905',
		'serialNo': 33,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7435814281916949,
				'y': - 0.5506597913996377,
				'z': 0.3792894063694726
			},
			'orthogVtr': {
				'x': - 0.3871209558689353,
				'y': - 0.10796848852113372,
				'z': - 0.9156856289216208
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8351244383941967,
				'y': 0.5500610624255982,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.07309683455018093,
				'y': - 0.11097850233740253,
				'z': 0.9911309826645976
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 276.3333333333333,
		'latitude': - 34.374722222222225,
		'magnitude': 1.79,
		'b_v': - 0.03,
		'letter': 'epsilon',
		'constell': 'Sgr',
		'desigNo': '20',
		'bsNo': '6879',
		'serialNo': 34,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.79043529141133,
				'y': 0.4600858202675471,
				'z': 0.4043922453265199
			},
			'orthogVtr': {
				'x': 0.6057411462795363,
				'y': 0.6852332271743171,
				'z': 0.4043922453265199
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.79043529141133,
				'y': 0.4600858202675471,
				'z': 0.4043922453265199
			},
			'orthogVtr': {
				'x': 0.6057411462795363,
				'y': 0.6852332271743171,
				'z': 0.4043922453265199
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 51.39541666666667,
		'latitude': 49.92194444444444,
		'magnitude': 1.79,
		'b_v': 0.48,
		'letter': 'alpha',
		'constell': 'Per',
		'desigNo': '33',
		'bsNo': '1017',
		'serialNo': 35,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7285013924957011,
				'y': 0.5999260499543396,
				'z': 0.3307180910050246
			},
			'orthogVtr': {
				'x': - 0.5548985128135876,
				'y': - 0.2336805426561698,
				'z': - 0.7984241006264696
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8853979934305373,
				'y': - 0.4648337264325582,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.2338739652464231,
				'y': 0.445474430467923,
				'z': 0.8642080190435601
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 166.19833333333332,
		'latitude': 61.656388888888884,
		'magnitude': 1.81,
		'b_v': 1.06,
		'letter': 'alpha',
		'constell': 'UMa',
		'desigNo': '50',
		'bsNo': '4301',
		'serialNo': 36,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.8858160418042801,
				'y': 0.46403657192316017,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.05255638269708576,
				'y': 0.10032676239146202,
				'z': 0.9935654821831548
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8858160418042801,
				'y': 0.46403657192316017,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.05255638269708576,
				'y': 0.10032676239146202,
				'z': 0.9935654821831548
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 107.27583333333334,
		'latitude': - 26.421944444444446,
		'magnitude': 1.83,
		'b_v': 0.67,
		'letter': 'delta',
		'constell': 'CMa',
		'desigNo': '25',
		'bsNo': '2693',
		'serialNo': 37,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.43870860128348177,
				'y': 0.7340294994315335,
				'z': - 0.5183970072484828
			},
			'orthogVtr': {
				'x': - 0.8583734096879645,
				'y': 0.5130254277720141,
				'z': - 1.3877787807814457e-16
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8583734096879644,
				'y': 0.5130254277720139,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4387086012834815,
				'y': - 0.7340294994315335,
				'z': 0.5183970072484827
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 207.05708333333334,
		'latitude': 49.22638888888889,
		'magnitude': 1.85,
		'b_v': - 0.1,
		'letter': 'eta',
		'constell': 'UMa',
		'desigNo': '85',
		'bsNo': '5191',
		'serialNo': 38,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7930993457414803,
				'y': 0.6090922982475117,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.180941841275561,
				'y': - 0.2356044500083161,
				'z': 0.9548563207164147
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7930993457414803,
				'y': 0.6090922982475117,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.180941841275561,
				'y': - 0.2356044500083161,
				'z': 0.9548563207164147
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 264.64458333333334,
		'latitude': - 43.007222222222225,
		'magnitude': 1.86,
		'b_v': 0.41,
		'letter': 'theta',
		'constell': 'Sco',
		'desigNo': '',
		'bsNo': '6553',
		'serialNo': 39,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6523341177182842,
				'y': - 0.5826725378674489,
				'z': - 0.48471941623563447
			},
			'orthogVtr': {
				'x': - 0.7548522257010812,
				'y': - 0.44186559594328,
				'z': - 0.4847194162356346
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6523341177182842,
				'y': - 0.5826725378674489,
				'z': - 0.48471941623563447
			},
			'orthogVtr': {
				'x': - 0.7548522257010812,
				'y': - 0.44186559594328,
				'z': - 0.4847194162356346
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 125.71791666666667,
		'latitude': - 59.566111111111105,
		'magnitude': 1.86,
		'b_v': 1.2,
		'letter': 'epsilon',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '3307',
		'serialNo': 40,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.23871731649352307,
				'y': 0.4835583144894152,
				'z': - 0.8421314620023925
			},
			'orthogVtr': {
				'x': - 0.9249675750608093,
				'y': 0.15085757203794653,
				'z': 0.348822272862474
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9459117728760037,
				'y': 0.32442397866769274,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1334237236862995,
				'y': - 0.38901893606668153,
				'z': 0.9115165260922203
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 90.20333333333333,
		'latitude': 44.947222222222216,
		'magnitude': 1.9,
		'b_v': 0.08,
		'letter': 'beta',
		'constell': 'Aur',
		'desigNo': '34',
		'bsNo': '2088',
		'serialNo': 41,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9999936797223832,
				'y': 0.0035553502341494577,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0025163111198794378,
				'y': 0.7077488996513899,
				'z': 0.7064595977269998
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9999936797223832,
				'y': 0.0035553502341494577,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.002516311119879438,
				'y': 0.70774889965139,
				'z': 0.706459597727
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 252.63333333333333,
		'latitude': - 69.05722222222222,
		'magnitude': 1.91,
		'b_v': 1.45,
		'letter': 'alpha',
		'constell': 'TrA',
		'desigNo': '',
		'bsNo': '6217',
		'serialNo': 42,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6751593017771551,
				'y': 0.31991974191478867,
				'z': 0.6646888565012652
			},
			'orthogVtr': {
				'x': 0.7299159594992286,
				'y': 0.15940958600837274,
				'z': 0.6646888565012652
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.993538245325991,
				'y': 0.11349781969073673,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.03871880399038905,
				'y': 0.33893701819605776,
				'z': 0.9400119956223533
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 99.68041666666667,
		'latitude': 16.38277777777778,
		'magnitude': 1.93,
		'b_v': 0,
		'letter': 'gamma',
		'constell': 'Gem',
		'desigNo': '24',
		'bsNo': '2421',
		'serialNo': 43,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7659936847695616,
				'y': 0.5684502518488637,
				'z': 0.3001965790379913
			},
			'orthogVtr': {
				'x': - 0.6222763308785532,
				'y': - 0.7728585679455716,
				'z': - 0.12434549441554277
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.868041458122515,
				'y': 0.49649171894457444,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.46955104521134167,
				'y': 0.8209397224482309,
				'z': 0.324930435705181
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 131.29666666666665,
		'latitude': - 54.77361111111111,
		'magnitude': 1.93,
		'b_v': 0.04,
		'letter': 'delta',
		'constell': 'Vel',
		'desigNo': '',
		'bsNo': '3485',
		'serialNo': 44,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9074655160822466,
				'y': 0.23992133689647677,
				'z': 0.3448827180700556
			},
			'orthogVtr': {
				'x': 0.17775578610533277,
				'y': - 0.5245435392302921,
				'z': 0.832620535392825
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.770364622418636,
				'y': 0.020924290553819724,
				'z': 0.6372601686835697
			},
			'orthogVtr': {
				'x': 0.5114969510154828,
				'y': - 0.5764289605070627,
				'z': 0.63726016868357
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 306.7554166666667,
		'latitude': - 56.677499999999995,
		'magnitude': 1.94,
		'b_v': - 0.12,
		'letter': 'alpha',
		'constell': 'Pav',
		'desigNo': '',
		'bsNo': '7790',
		'serialNo': 45,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9305756502309469,
				'y': - 0.3660996574667206,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.16113455573573346,
				'y': 0.4095821750177015,
				'z': 0.8979298952900591
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9305756502309469,
				'y': - 0.3660996574667206,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.16113455573573346,
				'y': 0.4095821750177015,
				'z': 0.8979298952900591
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 43.403333333333336,
		'latitude': 89.33805555555556,
		'magnitude': 1.97,
		'b_v': 0.64,
		'letter': 'alpha',
		'constell': 'UMi',
		'desigNo': '1',
		'bsNo': '424',
		'main': true,
		'serialNo': 46,
		'letterLabel': {
			'vtr': {
				'x': - 0.707034754332568,
				'y': 0.011548356747309346,
				'z': 0.7070845010480163
			},
			'orthogVtr': {
				'x': - 0.7071289871787532,
				'y': 0.0003222874939013097,
				'z': - 0.7070845010480162
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7071289871787533,
				'y': 0.00032228749390131144,
				'z': - 0.7070845010480162
			},
			'orthogVtr': {
				'x': 0.707034754332568,
				'y': - 0.011548356747309346,
				'z': - 0.7070845010480165
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 95.86791666666667,
		'latitude': - 17.965833333333332,
		'magnitude': 1.98,
		'b_v': - 0.24,
		'letter': 'beta',
		'constell': 'CMa',
		'desigNo': '2',
		'bsNo': '2294',
		'serialNo': 47,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.473184377210466,
				'y': - 0.8507626378171855,
				'z': 0.2286907939954905
			},
			'orthogVtr': {
				'x': 0.875579161835189,
				'y': 0.4255133982634389,
				'z': - 0.22869079399549044
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9537198446763494,
				'y': 0.3006966209828767,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.28453608092224186,
				'y': - 0.9024634397784964,
				'z': 0.3234176224582942
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 142.11166666666668,
		'latitude': - 8.735277777777776,
		'magnitude': 1.99,
		'b_v': 1.44,
		'letter': 'alpha',
		'constell': 'Hya',
		'desigNo': '30',
		'bsNo': '3748',
		'serialNo': 48,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.19110257815854445,
				'y': 0.9815700711722813,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5958140304922717,
				'y': - 0.1159994591054745,
				'z': 0.7947010548349562
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.19110257815854445,
				'y': 0.9815700711722813,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5958140304922717,
				'y': - 0.1159994591054745,
				'z': 0.7947010548349562
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 32.04083333333333,
		'latitude': 23.544444444444448,
		'magnitude': 2.01,
		'b_v': 1.15,
		'letter': 'alpha',
		'constell': 'Ari',
		'desigNo': '13',
		'bsNo': '617',
		'serialNo': 49,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.01740797480375339,
				'y': 0.7861099564179503,
				'z': 0.6178414835811852
			},
			'orthogVtr': {
				'x': - 0.6291337753631852,
				'y': 0.471659404510782,
				'z': - 0.617841483581185
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.22467620094913093,
				'y': - 0.545774659212424,
				'z': - 0.8072488006114523
			},
			'orthogVtr': {
				'x': 0.5879055618180258,
				'y': - 0.7365877264823654,
				'z': 0.33437340142267813
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 155.23375,
		'latitude': 19.7525,
		'magnitude': 2.01,
		'b_v': 1.13,
		'letter': 'gamma^1',
		'constell': 'Leo',
		'desigNo': '41',
		'bsNo': '4057',
		'serialNo': 50,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.3666406804144808,
				'y': 0.1449911648547774,
				'z': 0.9189951977998914
			},
			'orthogVtr': {
				'x': - 0.3677470622713722,
				'y': - 0.9299258562868202,
				'z': 4.163336342344337e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3666406804144808,
				'y': 0.1449911648547774,
				'z': 0.9189951977998914
			},
			'orthogVtr': {
				'x': - 0.3677470622713722,
				'y': - 0.9299258562868202,
				'z': 4.163336342344337e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 11.116666666666667,
		'latitude': - 17.890833333333333,
		'magnitude': 2.04,
		'b_v': 1.02,
		'letter': 'beta',
		'constell': 'Cet',
		'desigNo': '16',
		'bsNo': '188',
		'serialNo': 51,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.3125099415218835,
				'y': - 0.949914489019927,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.17429403994867002,
				'y': - 0.05734055103019812,
				'z': 0.9830227102391506
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3125099415218835,
				'y': - 0.949914489019927,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.17429403994867002,
				'y': - 0.05734055103019812,
				'z': 0.9830227102391506
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 284.0875,
		'latitude': - 26.27361111111111,
		'magnitude': 2.05,
		'b_v': - 0.13,
		'letter': 'sigma',
		'constell': 'Sgr',
		'desigNo': '34',
		'bsNo': '7121',
		'serialNo': 52,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.012108513625707917,
				'y': 0.889911556040764,
				'z': 0.4559723745172312
			},
			'orthogVtr': {
				'x': 0.9758160922255052,
				'y': 0.11005043987458357,
				'z': - 0.18886994159250137
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.012108513625707917,
				'y': 0.889911556040764,
				'z': 0.4559723745172312
			},
			'orthogVtr': {
				'x': 0.9758160922255052,
				'y': 0.11005043987458357,
				'z': - 0.18886994159250137
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 211.92958333333334,
		'latitude': - 36.45527777777778,
		'magnitude': 2.06,
		'b_v': 1.01,
		'letter': 'theta',
		'constell': 'Cen',
		'desigNo': '5',
		'bsNo': '5288',
		'serialNo': 53,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.23737789734415946,
				'y': 0.7308410066839336,
				'z': 0.6399399634353837
			},
			'orthogVtr': {
				'x': 0.6911391340519608,
				'y': - 0.33586238339567814,
				'z': 0.6399399634353837
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6565606893473991,
				'y': 0.7542732006399724,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3208576475156805,
				'y': 0.2792920629508523,
				'z': 0.9050117753948623
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 222.66791666666666,
		'latitude': 74.08388888888888,
		'magnitude': 2.07,
		'b_v': 1.47,
		'letter': 'beta',
		'constell': 'UMi',
		'desigNo': '7',
		'bsNo': '5563',
		'main': true,
		'serialNo': 54,
		'letterLabel': {
			'vtr': {
				'x': - 0.9787169097168797,
				'y': - 0.20521503510766748,
				'z': 1.2033091665997072e-16
			},
			'orthogVtr': {
				'x': - 0.038140979630668335,
				'y': 0.18190295705242562,
				'z': - 0.982576500781693
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9188124420089533,
				'y': - 0.1199827227373774,
				'z': - 0.3760157478804175
			},
			'orthogVtr': {
				'x': 0.3393010758935048,
				'y': 0.24658881293194024,
				'z': - 0.9077823181987666
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 340.92625,
		'latitude': - 46.7925,
		'magnitude': 2.07,
		'b_v': 1.61,
		'letter': 'beta',
		'constell': 'Gru',
		'desigNo': '',
		'bsNo': '8636',
		'serialNo': 55,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6338273131393822,
				'y': 0.3511277357012582,
				'z': - 0.6891823055910672
			},
			'orthogVtr': {
				'x': - 0.42377240794543114,
				'y': - 0.5877454346265159,
				'z': - 0.6891823055910673
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4234094021419207,
				'y': - 0.09947928803163847,
				'z': 0.9004600765334018
			},
			'orthogVtr': {
				'x': 0.6340698658627287,
				'y': 0.6773767444751281,
				'z': 0.3729827760756502
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 17.679583333333333,
		'latitude': 35.71277777777778,
		'magnitude': 2.07,
		'b_v': 1.58,
		'letter': 'beta',
		'constell': 'And',
		'desigNo': '43',
		'bsNo': '337',
		'serialNo': 56,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6023212838607273,
				'y': - 0.7982537635416231,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.19683741937092553,
				'y': 0.14852340516543802,
				'z': 0.9691211629375648
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6023212838607273,
				'y': - 0.7982537635416231,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.19683741937092553,
				'y': 0.14852340516543802,
				'z': 0.9691211629375648
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 87.14666666666666,
		'latitude': - 9.664722222222222,
		'magnitude': 2.07,
		'b_v': - 0.17,
		'letter': 'kappa',
		'constell': 'Ori',
		'desigNo': '53',
		'bsNo': '2004',
		'serialNo': 57,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9598350110597857,
				'y': - 0.2805650575960254,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.27624010587440107,
				'y': - 0.9450390128726717,
				'z': 0.17490759862037533
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9598350110597857,
				'y': - 0.2805650575960254,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.27624010587440107,
				'y': - 0.9450390128726717,
				'z': 0.17490759862037533
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 2.3241666666666667,
		'latitude': 29.186944444444446,
		'magnitude': 2.07,
		'b_v': - 0.04,
		'letter': 'alpha',
		'constell': 'And',
		'desigNo': '21',
		'bsNo': '15',
		'serialNo': 58,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.48796666105737846,
				'y': - 0.8728622673116955,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.03090309774246195,
				'y': 0.017276129335000886,
				'z': 0.9993730704322186
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.43899630718398513,
				'y': 0.8130308719425724,
				'z': 0.3824435168062401
			},
			'orthogVtr': {
				'x': - 0.2152874962286263,
				'y': 0.31806886614318897,
				'z': - 0.9233003251152874
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 263.93666666666667,
		'latitude': 12.54861111111111,
		'magnitude': 2.08,
		'b_v': 0.16,
		'letter': 'alpha',
		'constell': 'Oph',
		'desigNo': '55',
		'bsNo': '6556',
		'serialNo': 59,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9034349567923478,
				'y': 0.4287251786933077,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.41614269632639755,
				'y': - 0.8769204085959105,
				'z': 0.24049085904079032
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9034349567923478,
				'y': 0.4287251786933077,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.41614269632639755,
				'y': - 0.8769204085959105,
				'z': 0.24049085904079032
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 47.32875,
		'latitude': 41.02194444444444,
		'magnitude': 2.09,
		'b_v': 0,
		'letter': 'beta',
		'constell': 'Per',
		'desigNo': '26',
		'bsNo': '936',
		'serialNo': 60,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.616852714270459,
				'y': - 0.16908281805698036,
				'z': - 0.7687026275062924
			},
			'orthogVtr': {
				'x': 0.5983299197240357,
				'y': - 0.7352674719369108,
				'z': - 0.3184070537449401
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6168527142704587,
				'y': 0.16908281805698072,
				'z': 0.7687026275062926
			},
			'orthogVtr': {
				'x': - 0.5983299197240362,
				'y': 0.7352674719369107,
				'z': 0.3184070537449397
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 31.245416666666667,
		'latitude': 42.41277777777778,
		'magnitude': 2.1,
		'b_v': 1.37,
		'letter': 'gamma^1',
		'constell': 'And',
		'desigNo': '57',
		'bsNo': '603',
		'serialNo': 61,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.57441021319967,
				'y': 0.7382981667477784,
				'z': 0.35350915681037076
			},
			'orthogVtr': {
				'x': - 0.521170695139236,
				'y': 0.003163245185263175,
				'z': - 0.8534466007946739
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7301292297046023,
				'y': - 0.6833090866737863,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.26168166621100686,
				'y': 0.2796120190769138,
				'z': 0.9237639440662115
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 177.48791666666668,
		'latitude': 14.474166666666667,
		'magnitude': 2.14,
		'b_v': 0.09,
		'letter': 'beta',
		'constell': 'Leo',
		'desigNo': '94',
		'bsNo': '4534',
		'serialNo': 62,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.2468501387593606,
				'y': - 0.8904393068301392,
				'z': 0.3823386585820822
			},
			'orthogVtr': {
				'x': - 0.05777375545287512,
				'y': - 0.38032368577795583,
				'z': - 0.923047174968399
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.14784144855945447,
				'y': 0.6921296392700563,
				'z': 0.7064697223036129
			},
			'orthogVtr': {
				'x': - 0.20595073176001674,
				'y': - 0.677115077040653,
				'z': 0.706469722303613
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 14.444583333333334,
		'latitude': 60.81111111111111,
		'magnitude': 2.15,
		'b_v': - 0.05,
		'letter': 'gamma',
		'constell': 'Cas',
		'desigNo': '27',
		'bsNo': '264',
		'main': true,
		'serialNo': 63,
		'letterLabel': {
			'vtr': {
				'x': - 0.8347481806799611,
				'y': 0.39864286086015566,
				'z': - 0.37984120937139715
			},
			'orthogVtr': {
				'x': 0.28311232976579,
				'y': - 0.28093729667279765,
				'z': - 0.9170177992126255
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8795491570308992,
				'y': - 0.4758080289005582,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.057882612070922324,
				'y': 0.10699820003324571,
				'z': 0.9925729133970423
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 190.6225,
		'latitude': - 49.05555555555555,
		'magnitude': 2.2,
		'b_v': - 0.02,
		'letter': 'gamma',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '4819',
		'serialNo': 64,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7609177740308566,
				'y': - 0.648848319073053,
				'z': 1.2156783645394844e-16
			},
			'orthogVtr': {
				'x': - 0.0783816685357007,
				'y': - 0.09191979541877324,
				'z': - 0.9926767173897707
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.48262590860028143,
				'y': 0.5238021570439431,
				'z': 0.7019284383923088
			},
			'orthogVtr': {
				'x': 0.593474327284902,
				'y': - 0.3938079357121538,
				'z': 0.7019284383923088
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 139.38958333333332,
		'latitude': - 59.34916666666667,
		'magnitude': 2.21,
		'b_v': 0.19,
		'letter': 'iota',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '3699',
		'serialNo': 65,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5485897511018717,
				'y': - 0.5040908570244356,
				'z': 0.6670394987182967
			},
			'orthogVtr': {
				'x': 0.7411240721576033,
				'y': - 0.07611449808134768,
				'z': - 0.6670394987182966
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9119653902168031,
				'y': 0.41026714107604806,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.13614232402965548,
				'y': - 0.30262498559618545,
				'z': 0.9433363057259658
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 121.05,
		'latitude': - 40.05333333333333,
		'magnitude': 2.21,
		'b_v': - 0.27,
		'letter': 'zeta',
		'constell': 'Pup',
		'desigNo': '',
		'bsNo': '3165',
		'serialNo': 66,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.3602202548600978,
				'y': - 0.7650222505471664,
				'z': 0.5338373574004303
			},
			'orthogVtr': {
				'x': 0.845203810601624,
				'y': 0.02545966198164512,
				'z': - 0.5338373574004299
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8523635308934403,
				'y': 0.5229497214865566,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.342935161028797,
				'y': - 0.5589551207544341,
				'z': 0.7549600309371016
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 233.8575,
		'latitude': 26.656666666666666,
		'magnitude': 2.22,
		'b_v': 0.03,
		'letter': 'alpha',
		'constell': 'CrB',
		'desigNo': '5',
		'bsNo': '5793',
		'main': true,
		'serialNo': 67,
		'letterLabel': {
			'vtr': {
				'x': - 0.6481535935840407,
				'y': - 0.7615096316686314,
				'z': 8.476840527593779e-17
			},
			'orthogVtr': {
				'x': - 0.5495956817325913,
				'y': 0.4677845181717397,
				'z': - 0.6921865580750047
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8091370009343936,
				'y': - 0.5245297774876463,
				'z': - 0.26488832788112027
			},
			'orthogVtr': {
				'x': - 0.25972255961682034,
				'y': 0.7235936615905515,
				'z': - 0.6394969936849321
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 201.15708333333333,
		'latitude': 54.83444444444444,
		'magnitude': 2.23,
		'b_v': 0.06,
		'letter': 'zeta',
		'constell': 'UMa',
		'desigNo': '79',
		'bsNo': '5054',
		'serialNo': 68,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.72844825814757,
				'y': - 0.5737984009556512,
				'z': 0.3743240978917992
			},
			'orthogVtr': {
				'x': - 0.425283389854645,
				'y': - 0.04963260875839523,
				'z': - 0.9036983138534553
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8357473435534741,
				'y': 0.5491141755075272,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.11414553967544161,
				'y': - 0.17372859018628692,
				'z': 0.978156006332368
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 137.16,
		'latitude': - 43.50388888888889,
		'magnitude': 2.23,
		'b_v': 1.67,
		'letter': 'lambda',
		'constell': 'Vel',
		'desigNo': '',
		'bsNo': '3634',
		'serialNo': 69,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7727714684705348,
				'y': 0.15633919840303157,
				'z': 0.6151278830947194
			},
			'orthogVtr': {
				'x': 0.34635160662634396,
				'y': - 0.7082783718473686,
				'z': 0.6151278830947193
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7913395153833448,
				'y': 0.6113769470570941,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.301524375942658,
				'y': - 0.3902799323449888,
				'z': 0.869922194866404
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 305.71416666666664,
		'latitude': 40.31333333333333,
		'magnitude': 2.23,
		'b_v': 0.67,
		'letter': 'gamma',
		'constell': 'Cyg',
		'desigNo': '37',
		'bsNo': '7796',
		'main': true,
		'serialNo': 70,
		'letterLabel': {
			'vtr': {
				'x': - 0.8238494606465346,
				'y': 0.5668086680639367,
				'z': 9.617125471452037e-17
			},
			'orthogVtr': {
				'x': 0.35092150677814427,
				'y': 0.5100601144226536,
				'z': - 0.7852978898199756
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8238494606465346,
				'y': - 0.5668086680639368,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3509215067781444,
				'y': - 0.5100601144226535,
				'z': 0.7852978898199754
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 269.25333333333333,
		'latitude': 51.487500000000004,
		'magnitude': 2.24,
		'b_v': 1.52,
		'letter': 'gamma',
		'constell': 'Dra',
		'desigNo': '33',
		'bsNo': '6705',
		'main': true,
		'serialNo': 71,
		'letterLabel': {
			'vtr': {
				'x': 0.9999462327293683,
				'y': 0.010369746879473347,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.006456541285025401,
				'y': - 0.6225990093550555,
				'z': 0.7825144002666906
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9999462327293683,
				'y': 0.010369746879473347,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.006456541285025401,
				'y': - 0.6225990093550555,
				'z': 0.7825144002666906
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 10.377916666666666,
		'latitude': 56.63305555555556,
		'magnitude': 2.24,
		'b_v': 1.17,
		'letter': 'alpha',
		'constell': 'Cas',
		'desigNo': '18',
		'bsNo': '168',
		'main': true,
		'serialNo': 72,
		'letterLabel': {
			'vtr': {
				'x': - 0.27141875436788737,
				'y': 0.28488091776665647,
				'z': 0.9193338471250866
			},
			'orthogVtr': {
				'x': - 0.7960208406870815,
				'y': 0.4704697269387753,
				'z': - 0.38080054782784445
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8392948226929826,
				'y': - 0.5436765588111695,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.053865755648077,
				'y': 0.08315467919884781,
				'z': 0.9950797855929938
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 83.22541666666666,
		'latitude': - 0.2875,
		'magnitude': 2.25,
		'b_v': - 0.18,
		'letter': 'delta',
		'constell': 'Ori',
		'desigNo': '34',
		'bsNo': '1852',
		'serialNo': 73,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.3403994349711962,
				'y': 0.9391947233410263,
				'z': - 0.045182920663271266
			},
			'orthogVtr': {
				'x': - 0.9328521823683087,
				'y': - 0.3433483556478575,
				'z': - 0.10908121985289707
			},
			'minZoom': 1.6
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7315778139986523,
				'y': 0.6766267786917863,
				'z': 0.08348715123975525
			},
			'orthogVtr': {
				'x': - 0.6714751458862639,
				'y': 0.7363090547011432,
				'z': - 0.08348715123975521
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 2.5304166666666665,
		'latitude': 59.24611111111111,
		'magnitude': 2.28,
		'b_v': 0.38,
		'letter': 'beta',
		'constell': 'Cas',
		'desigNo': '11',
		'bsNo': '21',
		'main': true,
		'serialNo': 74,
		'letterLabel': {
			'vtr': {
				'x': 0.5996653137274707,
				'y': - 0.3750417979424477,
				'z': - 0.7069265600529028
			},
			'orthogVtr': {
				'x': 0.6159796409534459,
				'y': - 0.34759735416518056,
				'z': 0.7069265600529022
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8595907909700894,
				'y': - 0.5109830448062009,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.011535971411983174,
				'y': 0.01940615230079865,
				'z': 0.9997451288285731
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 205.25208333333333,
		'latitude': - 53.55472222222222,
		'magnitude': 2.29,
		'b_v': - 0.17,
		'letter': 'epsilon',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5132',
		'serialNo': 75,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.4482707521259368,
				'y': - 0.01785034654881454,
				'z': 0.8937195857295142
			},
			'orthogVtr': {
				'x': 0.7144063001289346,
				'y': - 0.5937865185818586,
				'z': - 0.3701907733676286
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8315711486386719,
				'y': 0.5554182430851186,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.1407567178760083,
				'y': 0.21074069319833946,
				'z': 0.9673551088421757
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 252.825,
		'latitude': - 34.32361111111111,
		'magnitude': 2.29,
		'b_v': 1.14,
		'letter': 'epsilon',
		'constell': 'Sco',
		'desigNo': '26',
		'bsNo': '6241',
		'serialNo': 76,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.061864627343074685,
				'y': 0.8209908739006737,
				'z': 0.5675797325975539
			},
			'orthogVtr': {
				'x': 0.9678324857359539,
				'y': - 0.0896026501453287,
				'z': 0.23509922297000155
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9178351924046046,
				'y': 0.39696166009276307,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.31321799460716687,
				'y': 0.7242072150687645,
				'z': 0.6143438756076349
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 240.34291666666667,
		'latitude': - 22.67027777777778,
		'magnitude': 2.29,
		'b_v': - 0.12,
		'letter': 'delta',
		'constell': 'Sco',
		'desigNo': '7',
		'bsNo': '5953',
		'serialNo': 77,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.612730589206772,
				'y': - 0.5172459238216582,
				'z': - 0.5975097315861906
			},
			'orthogVtr': {
				'x': - 0.6450563109245154,
				'y': 0.7641350376317365,
				'z': - 8.326672684688674e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.88938964637044,
				'y': 0.17457696657624344,
				'z': - 0.4225031830295493
			},
			'orthogVtr': {
				'x': - 0.022857737033365688,
				'y': 0.9060731671270335,
				'z': 0.42250318302954915
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 220.77541666666667,
		'latitude': - 47.46222222222222,
		'magnitude': 2.3,
		'b_v': - 0.15,
		'letter': 'alpha',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5469',
		'serialNo': 78,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7588452959125391,
				'y': - 0.14708398095793285,
				'z': 0.6344447331462193
			},
			'orthogVtr': {
				'x': 0.40253518370241953,
				'y': - 0.6598827975214101,
				'z': - 0.6344447331462193
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.08149649486442359,
				'y': 0.5533656078074171,
				'z': 0.8289419915897257
			},
			'orthogVtr': {
				'x': 0.8551251829830196,
				'y': - 0.38841409348148476,
				'z': 0.34335901533702856
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 219.15625,
		'latitude': - 42.23361111111111,
		'magnitude': 2.33,
		'b_v': - 0.16,
		'letter': 'eta',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5440',
		'serialNo': 79,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.3229517567451653,
				'y': 0.710627157181857,
				'z': 0.6250689612281541
			},
			'orthogVtr': {
				'x': 0.7523776702101371,
				'y': - 0.20788611083553019,
				'z': 0.6250689612281541
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7603727298095385,
				'y': 0.6494869604249113,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3036499754283091,
				'y': 0.3554916030523081,
				'z': 0.8839810023873178
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 165.72166666666666,
		'latitude': 56.288333333333334,
		'magnitude': 2.34,
		'b_v': 0.03,
		'letter': 'beta',
		'constell': 'UMa',
		'desigNo': '48',
		'bsNo': '4295',
		'serialNo': 80,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5412337470782382,
				'y': 0.46522544120272263,
				'z': 0.7004507976163505
			},
			'orthogVtr': {
				'x': - 0.6463459220773411,
				'y': - 0.3026642184543954,
				'z': 0.7004507976163505
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8397456372591867,
				'y': 0.5429799855465782,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0743255317271327,
				'y': 0.114948142963319,
				'z': 0.9905870177640951
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 221.43791666666667,
		'latitude': 27.00111111111111,
		'magnitude': 2.35,
		'b_v': 0.97,
		'letter': 'epsilon',
		'constell': 'Boo',
		'desigNo': '36',
		'bsNo': '5506',
		'serialNo': 81,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7423350897617088,
				'y': 0.3504193066796128,
				'z': 0.5710909945137073
			},
			'orthogVtr': {
				'x': - 0.05264816667519129,
				'y': - 0.819196708081207,
				'z': 0.5710909945137073
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5621380515562961,
				'y': 0.8270434154217606,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4876823002101614,
				'y': - 0.3314756793980754,
				'z': 0.8076446297904237
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 326.26125,
		'latitude': 9.955833333333333,
		'magnitude': 2.38,
		'b_v': 1.52,
		'letter': 'epsilon',
		'constell': 'Peg',
		'desigNo': '8',
		'bsNo': '8308',
		'serialNo': 82,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.20653218072314375,
				'y': - 0.978439808228254,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5352489089157243,
				'y': - 0.11298203881158858,
				'z': 0.8371043330496526
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.20653218072314375,
				'y': - 0.978439808228254,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5352489089157243,
				'y': - 0.11298203881158858,
				'z': 0.8371043330496526
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 265.925,
		'latitude': - 39.03722222222222,
		'magnitude': 2.39,
		'b_v': - 0.17,
		'letter': 'kappa',
		'constell': 'Sco',
		'desigNo': '',
		'bsNo': '6580',
		'serialNo': 83,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7522358473743006,
				'y': 0.48402277484914935,
				'z': 0.4470606036684487
			},
			'orthogVtr': {
				'x': 0.6565779156315155,
				'y': - 0.6074884833085951,
				'z': - 0.44706060366844874
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7522358473743006,
				'y': 0.48402277484914935,
				'z': 0.4470606036684487
			},
			'orthogVtr': {
				'x': 0.6565779156315155,
				'y': - 0.6074884833085951,
				'z': - 0.44706060366844874
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 6.786666666666667,
		'latitude': - 42.21083333333333,
		'magnitude': 2.4,
		'b_v': 1.08,
		'letter': 'alpha',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '99',
		'serialNo': 84,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.3178051148647296,
				'y': 0.22800377457382356,
				'z': 0.9203337371551176
			},
			'orthogVtr': {
				'x': 0.598379302948611,
				'y': 0.7047109692848545,
				'z': - 0.3812147158391649
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6744491428522087,
				'y': - 0.7383213079045742,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.06462379544231789,
				'y': - 0.05903319188718452,
				'z': 0.9961620587626495
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 178.68625,
		'latitude': 53.597500000000004,
		'magnitude': 2.41,
		'b_v': 0.04,
		'letter': 'gamma',
		'constell': 'UMa',
		'desigNo': '64',
		'bsNo': '4554',
		'serialNo': 85,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.5748889412953437,
				'y': - 0.4118194634513399,
				'z': 0.7070413246048418
			},
			'orthogVtr': {
				'x': - 0.5634715417443372,
				'y': - 0.4273083043252152,
				'z': - 0.7070413246048416
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5748889412953437,
				'y': - 0.4118194634513399,
				'z': 0.7070413246048418
			},
			'orthogVtr': {
				'x': - 0.5634715417443372,
				'y': - 0.4273083043252152,
				'z': - 0.7070413246048416
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 257.84583333333336,
		'latitude': - 15.745277777777776,
		'magnitude': 2.43,
		'b_v': 0.06,
		'letter': 'eta',
		'constell': 'Oph',
		'desigNo': '35',
		'bsNo': '6378',
		'serialNo': 86,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8012427469690219,
				'y': 0.5983394190837972,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5629795414108746,
				'y': 0.7538919547338655,
				'z': 0.3386752966195682
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8012427469690219,
				'y': 0.5983394190837972,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5629795414108747,
				'y': 0.7538919547338657,
				'z': 0.33867529661956824
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 346.15625,
		'latitude': 28.178055555555556,
		'magnitude': 2.44,
		'b_v': 1.66,
		'letter': 'beta',
		'constell': 'Peg',
		'desigNo': '53',
		'bsNo': '8775',
		'serialNo': 87,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.5169799291313315,
				'y': 0.769935043606847,
				'z': 0.37407456676642176
			},
			'orthogVtr': {
				'x': - 0.014250469101942748,
				'y': 0.4292024384984974,
				'z': - 0.9030958924263347
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5169799291313315,
				'y': 0.769935043606847,
				'z': 0.37407456676642176
			},
			'orthogVtr': {
				'x': - 0.014250469101942748,
				'y': 0.4292024384984974,
				'z': - 0.9030958924263347
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 111.19708333333334,
		'latitude': - 29.338055555555556,
		'magnitude': 2.45,
		'b_v': - 0.08,
		'letter': 'eta',
		'constell': 'CMa',
		'desigNo': '31',
		'bsNo': '2827',
		'serialNo': 88,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6087051182858864,
				'y': - 0.7614275359150977,
				'z': 0.2229488428380556
			},
			'orthogVtr': {
				'x': 0.728097070701221,
				'y': 0.42445938538210876,
				'z': - 0.5382461200950214
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8410008862301028,
				'y': 0.5410337414248596,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4397326173384402,
				'y': - 0.683535041478133,
				'z': 0.5825934022284943
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 319.74916666666667,
		'latitude': 62.66,
		'magnitude': 2.45,
		'b_v': 0.26,
		'letter': 'alpha',
		'constell': 'Cep',
		'desigNo': '5',
		'bsNo': '8162',
		'main': true,
		'serialNo': 89,
		'letterLabel': {
			'vtr': {
				'x': - 0.5807273182022372,
				'y': 0.45473746667192616,
				'z': - 0.6752552245621182
			},
			'orthogVtr': {
				'x': 0.7347705647098532,
				'y': - 0.06436302461449955,
				'z': - 0.6752552245621185
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.930197473643686,
				'y': - 0.3670594775059,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.10892502420152642,
				'y': - 0.27603641518072125,
				'z': 0.9549550966390374
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 140.66416666666666,
		'latitude': - 55.08583333333333,
		'magnitude': 2.47,
		'b_v': - 0.14,
		'letter': 'kappa',
		'constell': 'Vel',
		'desigNo': '',
		'bsNo': '3734',
		'serialNo': 90,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8799619310891973,
				'y': 0.47504420829410293,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1723420530089883,
				'y': - 0.31924280546069916,
				'z': 0.9318702956561228
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8799619310891973,
				'y': 0.47504420829410293,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1723420530089883,
				'y': - 0.31924280546069916,
				'z': 0.9318702956561228
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 311.73,
		'latitude': 34.03666666666666,
		'magnitude': 2.48,
		'b_v': 1.02,
		'letter': 'epsilon',
		'constell': 'Cyg',
		'desigNo': '53',
		'bsNo': '7949',
		'main': true,
		'serialNo': 91,
		'letterLabel': {
			'vtr': {
				'x': 0.8105926542851267,
				'y': - 0.18485267902889796,
				'z': - 0.5556698982982902
			},
			'orthogVtr': {
				'x': 0.1967020302066349,
				'y': - 0.807799031590009,
				'z': 0.5556698982982897
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7122649020572883,
				'y': - 0.7019107559350556,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.43408622319274354,
				'y': - 0.4404895902113872,
				'z': 0.7858359063759202
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 346.40833333333336,
		'latitude': 15.299722222222222,
		'magnitude': 2.49,
		'b_v': 0,
		'letter': 'alpha',
		'constell': 'Peg',
		'desigNo': '54',
		'bsNo': '8781',
		'serialNo': 92,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.270920112935987,
				'y': - 0.9626018348241145,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.21819489484434337,
				'y': - 0.06141000714390539,
				'z': 0.973971148898391
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.270920112935987,
				'y': - 0.9626018348241145,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.21819489484434337,
				'y': - 0.06141000714390539,
				'z': 0.973971148898391
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 45.799166666666665,
		'latitude': 4.157500000000001,
		'magnitude': 2.54,
		'b_v': 1.63,
		'letter': 'alpha',
		'constell': 'Cet',
		'desigNo': '92',
		'bsNo': '911',
		'serialNo': 93,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.3679559652793578,
				'y': - 0.8905233801277197,
				'z': 0.26753787967545256
			},
			'orthogVtr': {
				'x': 0.6173405831650851,
				'y': 0.44912369214150905,
				'z': 0.6458935775610187
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.10370097188315139,
				'y': - 0.9946085201879632,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7111589811271185,
				'y': 0.07414764302680302,
				'z': 0.6991101705709971
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 249.53125,
		'latitude': - 10.601111111111111,
		'magnitude': 2.54,
		'b_v': 0.04,
		'letter': 'zeta',
		'constell': 'Oph',
		'desigNo': '13',
		'bsNo': '6175',
		'serialNo': 94,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.47188364384138853,
				'y': 0.8816608342639326,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8118971947334694,
				'y': 0.43454465910951473,
				'z': 0.38986393065186037
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.47188364384138853,
				'y': 0.8816608342639326,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8118971947334694,
				'y': 0.43454465910951473,
				'z': 0.38986393065186037
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 209.16,
		'latitude': - 47.37388888888889,
		'magnitude': 2.55,
		'b_v': - 0.18,
		'letter': 'zeta',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5231',
		'serialNo': 95,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7992201890272246,
				'y': - 0.48036001474381396,
				'z': 0.361249699912139
			},
			'orthogVtr': {
				'x': 0.1072983621978165,
				'y': - 0.4773567622375817,
				'z': - 0.8721339249310964
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6410054148426312,
				'y': - 0.6772080274596692,
				'z': - 0.3612496999121388
			},
			'orthogVtr': {
				'x': - 0.4892626158020585,
				'y': 0.0021236202127722925,
				'z': - 0.8721339249310964
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 168.75916666666666,
		'latitude': 20.427500000000002,
		'magnitude': 2.56,
		'b_v': 0.13,
		'letter': 'delta',
		'constell': 'Leo',
		'desigNo': '68',
		'bsNo': '4357',
		'serialNo': 96,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.3549952452445842,
				'y': 0.9348681061271357,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.17077697134675596,
				'y': 0.06484873366417356,
				'z': 0.9831733660956149
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.3549952452445842,
				'y': 0.9348681061271357,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.17077697134675598,
				'y': 0.06484873366417357,
				'z': 0.9831733660956151
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 241.61416666666668,
		'latitude': - 19.851944444444445,
		'magnitude': 2.56,
		'b_v': - 0.07,
		'letter': 'beta^1',
		'constell': 'Sco',
		'desigNo': '8',
		'bsNo': '5984',
		'serialNo': 97,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8936356486710335,
				'y': 0.20923826742348617,
				'z': - 0.3970323347914105
			},
			'orthogVtr': {
				'x': 0.03831290753152533,
				'y': 0.9170046053573353,
				'z': 0.3970323347914102
			},
			'minZoom': 0.6
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6048045103628121,
				'y': 0.7963739726063371,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6589871438078418,
				'y': 0.5004663770485941,
				'z': 0.5614885125626679
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 182.31791666666666,
		'latitude': - 50.819722222222225,
		'magnitude': 2.58,
		'b_v': - 0.13,
		'letter': 'delta',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '4621',
		'serialNo': 98,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.2818323636806438,
				'y': 0.259950726949597,
				'z': 0.9235779005262944
			},
			'orthogVtr': {
				'x': 0.7225645329521135,
				'y': - 0.575803348100902,
				'z': 0.3825584923060604
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7754151591979098,
				'y': 0.6314517644967669,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.016134323171568633,
				'y': 0.019812754471599033,
				'z': 0.9996735158920855
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 83.37583333333333,
		'latitude': - 17.810833333333335,
		'magnitude': 2.58,
		'b_v': 0.21,
		'letter': 'alpha',
		'constell': 'Lep',
		'desigNo': '11',
		'bsNo': '1865',
		'serialNo': 99,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9411693295111112,
				'y': 0.3379353387670567,
				'z': 3.980040856326889e-17
			},
			'orthogVtr': {
				'x': - 0.3195907671064033,
				'y': 0.8900786437218781,
				'z': - 0.3249949993008555
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9411693295111112,
				'y': 0.3379353387670567,
				'z': 3.980040856326889e-17
			},
			'orthogVtr': {
				'x': - 0.3195907671064033,
				'y': 0.8900786437218781,
				'z': - 0.3249949993008555
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 184.17708333333334,
		'latitude': - 17.63888888888889,
		'magnitude': 2.58,
		'b_v': - 0.11,
		'letter': 'gamma',
		'constell': 'Crv',
		'desigNo': '4',
		'bsNo': '4662',
		'serialNo': 100,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.30374946732347907,
				'y': - 0.9527519410112492,
				'z': 1.2216928110469747e-16
			},
			'orthogVtr': {
				'x': - 0.06613505741273419,
				'y': - 0.02108469959053975,
				'z': - 0.9975878856643113
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.30374946732347907,
				'y': - 0.9527519410112492,
				'z': 1.2216928110469747e-16
			},
			'orthogVtr': {
				'x': - 0.06613505741273419,
				'y': - 0.02108469959053975,
				'z': - 0.9975878856643113
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 285.93083333333334,
		'latitude': - 29.853611111111114,
		'magnitude': 2.6,
		'b_v': 0.06,
		'letter': 'zeta',
		'constell': 'Sgr',
		'desigNo': '38',
		'bsNo': '7194',
		'serialNo': 101,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9021467323092913,
				'y': - 0.4314293376483197,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3598078866516206,
				'y': 0.7523816321143864,
				'z': 0.5517790901802883
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9021467323092913,
				'y': - 0.4314293376483197,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3598078866516206,
				'y': 0.7523816321143864,
				'z': 0.5517790901802883
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 229.48791666666668,
		'latitude': - 9.446388888888889,
		'magnitude': 2.61,
		'b_v': - 0.07,
		'letter': 'beta',
		'constell': 'Lib',
		'desigNo': '27',
		'bsNo': '5685',
		'serialNo': 102,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.04879351971268356,
				'y': - 0.9661986804675339,
				'z': - 0.2531388992170984
			},
			'orthogVtr': {
				'x': - 0.7661561562060093,
				'y': 0.19880442818482322,
				'z': - 0.6111313636541152
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.24811593340282506,
				'y': 0.9687303461705145,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7265084630270757,
				'y': 0.1860768852153682,
				'z': 0.661483821373269
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 236.28291666666667,
		'latitude': 6.371666666666666,
		'magnitude': 2.63,
		'b_v': 1.17,
		'letter': 'alpha',
		'constell': 'Ser',
		'desigNo': '24',
		'bsNo': '5854',
		'serialNo': 103,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7125039331949665,
				'y': - 0.5779392487293725,
				'z': - 0.39789994968563547
			},
			'orthogVtr': {
				'x': - 0.4335959047923395,
				'y': 0.8084987454458303,
				'z': - 0.39789994968563547
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.19721775821086776,
				'y': 0.9803597073759608,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8104149673576274,
				'y': - 0.16303018359516475,
				'z': 0.5627155053129977
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 28.9025,
		'latitude': 20.892777777777777,
		'magnitude': 2.64,
		'b_v': 0.17,
		'letter': 'beta',
		'constell': 'Ari',
		'desigNo': '6',
		'bsNo': '553',
		'serialNo': 104,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.39968650985100035,
				'y': - 0.9166518934923585,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4139068113624927,
				'y': 0.18047523821365474,
				'z': 0.8922498752588639
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.39968650985100035,
				'y': - 0.9166518934923585,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4139068113624927,
				'y': 0.18047523821365474,
				'z': 0.8922498752588639
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 188.8275,
		'latitude': - 23.493333333333336,
		'magnitude': 2.65,
		'b_v': 0.89,
		'letter': 'beta',
		'constell': 'Crv',
		'desigNo': '9',
		'bsNo': '4786',
		'serialNo': 105,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.4026500610278373,
				'y': 0.9153539907348844,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.1288262626724313,
				'y': 0.056668680152252064,
				'z': 0.990046693209798
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4026500610278373,
				'y': 0.9153539907348844,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.1288262626724313,
				'y': 0.056668680152252064,
				'z': 0.990046693209798
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 85.07083333333334,
		'latitude': - 34.06583333333333,
		'magnitude': 2.65,
		'b_v': - 0.12,
		'letter': 'alpha',
		'constell': 'Col',
		'desigNo': '',
		'bsNo': '1956',
		'serialNo': 106,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6278984557267386,
				'y': 0.6680786111635909,
				'z': - 0.3992674524697758
			},
			'orthogVtr': {
				'x': - 0.7750335935104328,
				'y': 0.48980448173592755,
				'z': - 0.39926745246977585
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6278984557267386,
				'y': 0.6680786111635909,
				'z': - 0.3992674524697758
			},
			'orthogVtr': {
				'x': - 0.7750335935104328,
				'y': 0.48980448173592755,
				'z': - 0.39926745246977585
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 90.22875,
		'latitude': 37.21222222222222,
		'magnitude': 2.65,
		'b_v': - 0.08,
		'letter': 'theta',
		'constell': 'Aur',
		'desigNo': '37',
		'bsNo': '2095',
		'serialNo': 107,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9254690555217376,
				'y': 0.29990556730687945,
				'z': 0.2314382811248861
			},
			'orthogVtr': {
				'x': - 0.3788098699539172,
				'y': - 0.7377744159590619,
				'z': - 0.5587414371440169
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9999861796168233,
				'y': 0.005257430489351338,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.004186989151050134,
				'y': 0.7963835743974418,
				'z': 0.6047773735448468
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 21.74375,
		'latitude': 60.32555555555556,
		'magnitude': 2.66,
		'b_v': 0.16,
		'letter': 'delta',
		'constell': 'Cas',
		'desigNo': '37',
		'bsNo': '403',
		'main': true,
		'serialNo': 108,
		'letterLabel': {
			'vtr': {
				'x': - 0.8838442081821415,
				'y': 0.46778137592563823,
				'z': 1.2038743041620796e-16
			},
			'orthogVtr': {
				'x': - 0.08579210968129368,
				'y': - 0.16209892730229664,
				'z': - 0.9830379706216223
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8838442081821415,
				'y': 0.46778137592563823,
				'z': 1.2038743041620796e-16
			},
			'orthogVtr': {
				'x': - 0.08579210968129368,
				'y': - 0.16209892730229664,
				'z': - 0.9830379706216223
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 208.87958333333333,
		'latitude': 18.310555555555556,
		'magnitude': 2.68,
		'b_v': 0.58,
		'letter': 'eta',
		'constell': 'Boo',
		'desigNo': '8',
		'bsNo': '5235',
		'serialNo': 109,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.3535190049073685,
				'y': 0.9354273425388548,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4289088228696161,
				'y': - 0.1620942785842924,
				'z': 0.8886859211863538
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.3535190049073685,
				'y': 0.9354273425388548,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4289088228696161,
				'y': - 0.1620942785842924,
				'z': 0.8886859211863538
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 224.92125,
		'latitude': - 43.20333333333333,
		'magnitude': 2.68,
		'b_v': - 0.18,
		'letter': 'beta',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5571',
		'serialNo': 110,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7837259618347949,
				'y': - 0.135065795198343,
				'z': 0.6062432248805464
			},
			'orthogVtr': {
				'x': 0.34550647549384406,
				'y': - 0.7163060991491397,
				'z': - 0.6062432248805462
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.34550647549384406,
				'y': - 0.7163060991491397,
				'z': - 0.6062432248805464
			},
			'orthogVtr': {
				'x': - 0.7837259618347949,
				'y': 0.13506579519834308,
				'z': - 0.6062432248805464
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 161.88166666666666,
		'latitude': - 49.51305555555555,
		'magnitude': 2.69,
		'b_v': 0.9,
		'letter': 'mu',
		'constell': 'Vel',
		'desigNo': '',
		'bsNo': '4216',
		'serialNo': 111,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7765479425524097,
				'y': - 0.6300581662970645,
				'z': 1.199423610229244e-16
			},
			'orthogVtr': {
				'x': 0.12721619582277927,
				'y': 0.15679421426456933,
				'z': - 0.9794037032263747
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7765479425524097,
				'y': 0.6300581662970645,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.12721619582277918,
				'y': - 0.1567942142645694,
				'z': 0.9794037032263747
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 74.53416666666666,
		'latitude': 33.19222222222222,
		'magnitude': 2.69,
		'b_v': 1.49,
		'letter': 'iota',
		'constell': 'Aur',
		'desigNo': '3',
		'bsNo': '1577',
		'serialNo': 112,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9260217446818398,
				'y': - 0.377470168856297,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3044434346412474,
				'y': 0.7468702529728835,
				'z': 0.5911844215877662
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9260217446818398,
				'y': - 0.377470168856297,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3044434346412474,
				'y': 0.7468702529728835,
				'z': 0.5911844215877662
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 189.56166666666667,
		'latitude': - 69.23166666666667,
		'magnitude': 2.69,
		'b_v': - 0.18,
		'letter': 'alpha',
		'constell': 'Mus',
		'desigNo': '',
		'bsNo': '4798',
		'serialNo': 113,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6477216211594923,
				'y': - 0.28669032834075403,
				'z': - 0.7058791377554587
			},
			'orthogVtr': {
				'x': - 0.6768986244467652,
				'y': 0.20866934394799655,
				'z': - 0.7058791377554587
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3775004515090158,
				'y': 0.0830736970607977,
				'z': - 0.9222755390701524
			},
			'orthogVtr': {
				'x': - 0.8574546375207803,
				'y': 0.3447216272943539,
				'z': 0.3820190365278146
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 262.98875,
		'latitude': - 37.308055555555555,
		'magnitude': 2.7,
		'b_v': - 0.18,
		'letter': 'upsilon',
		'constell': 'Sco',
		'desigNo': '34',
		'bsNo': '6508',
		'serialNo': 114,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9874120445425139,
				'y': 0.15816906869667174,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.12486507213008696,
				'y': 0.7795030797099965,
				'z': 0.6138270623592438
			},
			'minZoom': 1.7
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9874120445425139,
				'y': 0.15816906869667174,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.12486507213008696,
				'y': 0.7795030797099965,
				'z': 0.6138270623592438
			},
			'minZoom': 1.7
		}
	},
	{
		'longitude': 109.44041666666666,
		'latitude': - 37.12972222222222,
		'magnitude': 2.71,
		'b_v': 1.62,
		'letter': 'pi',
		'constell': 'Pup',
		'desigNo': '',
		'bsNo': '2773',
		'serialNo': 115,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9154495598892836,
				'y': 0.40243273139559266,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3025557648590336,
				'y': - 0.688250532757737,
				'z': 0.6593718323596
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9154495598892836,
				'y': 0.40243273139559266,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3025557648590336,
				'y': - 0.688250532757737,
				'z': 0.6593718323596
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 275.5283333333333,
		'latitude': - 29.819166666666668,
		'magnitude': 2.72,
		'b_v': 1.38,
		'letter': 'delta',
		'constell': 'Sgr',
		'desigNo': '19',
		'bsNo': '6859',
		'serialNo': 116,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.24514141071474324,
				'y': 0.8502253226583427,
				'z': 0.46585683365525793
			},
			'orthogVtr': {
				'x': 0.9658776389793089,
				'y': - 0.17275762457995952,
				'z': - 0.19296421862419472
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.14314423819899658,
				'y': 0.8516172543683462,
				'z': 0.5042398032013624
			},
			'orthogVtr': {
				'x': 0.9861661380304474,
				'y': 0.1657599113239172,
				'z': 2.7755575615628914e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 296.7729166666667,
		'latitude': 10.656944444444445,
		'magnitude': 2.72,
		'b_v': 1.51,
		'letter': 'gamma',
		'constell': 'Aql',
		'desigNo': '50',
		'bsNo': '7525',
		'serialNo': 117,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6659384488032352,
				'y': 0.7230618566881746,
				'z': 0.1835961159942952
			},
			'orthogVtr': {
				'x': 0.6004622980891764,
				'y': 0.6655697741165139,
				'z': - 0.44324023323245126
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8095984385811869,
				'y': - 0.3382024986347022,
				'z': 0.4797597713065868
			},
			'orthogVtr': {
				'x': - 0.38545992952302854,
				'y': 0.9227245757711787,
				'z': 0
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 246.05791666666667,
		'latitude': 61.475,
		'magnitude': 2.73,
		'b_v': 0.91,
		'letter': 'eta',
		'constell': 'Dra',
		'desigNo': '14',
		'bsNo': '6132',
		'main': true,
		'serialNo': 118,
		'letterLabel': {
			'vtr': {
				'x': 0.9765279710122409,
				'y': 0.21539062614402762,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.09400779816570494,
				'y': - 0.4262081690625587,
				'z': 0.8997272533987052
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9765279710122409,
				'y': 0.21539062614402762,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.09400779816570494,
				'y': - 0.4262081690625587,
				'z': 0.8997272533987052
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 243.81625,
		'latitude': - 3.7380555555555555,
		'magnitude': 2.73,
		'b_v': 1.58,
		'letter': 'delta',
		'constell': 'Oph',
		'desigNo': '1',
		'bsNo': '6056',
		'serialNo': 119,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.14646865358503508,
				'y': 0.9892153120109832,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8858169886215399,
				'y': 0.13115892978080665,
				'z': 0.4451130168937098
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.14646865358503508,
				'y': 0.9892153120109832,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8858169886215399,
				'y': 0.13115892978080665,
				'z': 0.4451130168937098
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 160.89625,
		'latitude': - 64.4863888888889,
		'magnitude': 2.74,
		'b_v': - 0.22,
		'letter': 'theta',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '4199',
		'serialNo': 120,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.4023905932648199,
				'y': 0.03860244576378724,
				'z': 0.9146538479846025
			},
			'orthogVtr': {
				'x': 0.8200178377625033,
				'y': - 0.4289922015043699,
				'z': 0.3788620287119616
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4023905932648199,
				'y': 0.03860244576378724,
				'z': 0.9146538479846025
			},
			'orthogVtr': {
				'x': 0.8200178377625033,
				'y': - 0.4289922015043699,
				'z': 0.3788620287119616
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 190.63708333333332,
		'latitude': - 1.5455555555555553,
		'magnitude': 2.74,
		'b_v': 0.37,
		'letter': 'gamma^1',
		'constell': 'Vir',
		'desigNo': '29',
		'bsNo': '4825',
		'serialNo': 121,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.0274429939408464,
				'y': 0.9996233701167468,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.1844508440437553,
				'y': 0.005063790570328102,
				'z': 0.9828286952244557
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.0274429939408464,
				'y': 0.9996233701167468,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.1844508440437553,
				'y': 0.005063790570328102,
				'z': 0.9828286952244557
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 200.39666666666668,
		'latitude': - 36.80416666666667,
		'magnitude': 2.75,
		'b_v': 0.07,
		'letter': 'iota',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5028',
		'serialNo': 122,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6238645406922866,
				'y': 0.7815324912419206,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.218089554415181,
				'y': 0.17409172519341357,
				'z': 0.9602754904058362
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6238645406922866,
				'y': 0.7815324912419206,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.218089554415181,
				'y': 0.17409172519341357,
				'z': 0.9602754904058362
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 84.0725,
		'latitude': - 5.899722222222222,
		'magnitude': 2.75,
		'b_v': - 0.21,
		'letter': 'iota',
		'constell': 'Ori',
		'desigNo': '44',
		'bsNo': '1899',
		'serialNo': 123,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7073295493877578,
				'y': - 0.7068839427819192,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6993803701273092,
				'y': - 0.6998212466192778,
				'z': 0.14531799840635076
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7073295493877578,
				'y': - 0.7068839427819192,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6993803701273092,
				'y': - 0.6998212466192778,
				'z': 0.14531799840635076
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 222.9625,
		'latitude': - 16.113611111111112,
		'magnitude': 2.75,
		'b_v': 0.15,
		'letter': 'alpha^2',
		'constell': 'Lib',
		'desigNo': '9',
		'bsNo': '5531',
		'serialNo': 124,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6902780454009443,
				'y': - 0.487710603474585,
				'z': 0.53446663815051
			},
			'orthogVtr': {
				'x': - 0.1709885947327218,
				'y': - 0.8277126996581731,
				'z': - 0.5344666381505099
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3671930919661372,
				'y': 0.9301447377759808,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6090074816482692,
				'y': 0.24041778782905585,
				'z': 0.7558499683084047
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 266.08458333333334,
		'latitude': 4.561111111111111,
		'magnitude': 2.76,
		'b_v': 1.17,
		'letter': 'beta',
		'constell': 'Oph',
		'desigNo': '60',
		'bsNo': '6603',
		'serialNo': 125,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.0799061298668659,
				'y': 0.9940505604073717,
				'z': - 0.0740168478354096
			},
			'orthogVtr': {
				'x': 0.9944756545628285,
				'y': - 0.07442901798588937,
				'z': 0.07401684783540956
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7597026453535406,
				'y': 0.6502706287714622,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6466983127790726,
				'y': - 0.7555291554412183,
				'z': 0.10467563005294189
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 77.17791666666666,
		'latitude': - 5.0649999999999995,
		'magnitude': 2.78,
		'b_v': 0.16,
		'letter': 'beta',
		'constell': 'Eri',
		'desigNo': '67',
		'bsNo': '1666',
		'serialNo': 126,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.002512654362002209,
				'y': 0.9958392877260663,
				'z': - 0.09109225866833026
			},
			'orthogVtr': {
				'x': - 0.9752574814713212,
				'y': - 0.02257708201347438,
				'z': - 0.2199161663042811
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9019819772554575,
				'y': - 0.3602326927349395,
				'z': 0.23803554312595887
			},
			'orthogVtr': {
				'x': 0.37089349051184906,
				'y': 0.9286754108384355,
				'z': - 1.3877787807814457e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 247.74333333333334,
		'latitude': 21.4525,
		'magnitude': 2.78,
		'b_v': 0.95,
		'letter': 'beta',
		'constell': 'Her',
		'desigNo': '27',
		'bsNo': '6148',
		'serialNo': 127,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.719993301982439,
				'y': 0.6939810120604338,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5977807081530397,
				'y': - 0.6201871498568141,
				'z': 0.5079627192152308
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.719993301982439,
				'y': 0.6939810120604338,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5977807081530397,
				'y': - 0.6201871498568141,
				'z': 0.5079627192152308
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 258.8616666666667,
		'latitude': 14.37138888888889,
		'magnitude': 2.78,
		'b_v': 1.16,
		'letter': 'alpha^1',
		'constell': 'Her',
		'desigNo': '64',
		'bsNo': '6406',
		'serialNo': 128,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.572189634177371,
				'y': - 0.7589293886455052,
				'z': 0.31084595154212025
			},
			'orthogVtr': {
				'x': - 0.7984861475862378,
				'y': - 0.602013182673676,
				'z': 0
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5187375155779903,
				'y': - 0.8466173611437888,
				'z': 0.11895559567293099
			},
			'orthogVtr': {
				'x': - 0.8342017113858728,
				'y': 0.47077885771629174,
				'z': - 0.28718421239376013
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 262.70708333333334,
		'latitude': 52.288888888888884,
		'magnitude': 2.79,
		'b_v': 0.95,
		'letter': 'beta',
		'constell': 'Dra',
		'desigNo': '23',
		'bsNo': '6536',
		'main': true,
		'serialNo': 129,
		'letterLabel': {
			'vtr': {
				'x': - 0.3260980208619321,
				'y': - 0.5952478488425409,
				'z': 0.7343977663625202
			},
			'orthogVtr': {
				'x': - 0.9421416451923458,
				'y': 0.14082965688992694,
				'z': - 0.30419751500386344
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3260980208619321,
				'y': - 0.5952478488425409,
				'z': 0.7343977663625202
			},
			'orthogVtr': {
				'x': - 0.9421416451923458,
				'y': 0.14082965688992694,
				'z': - 0.30419751500386344
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 184.02125,
		'latitude': - 58.846111111111114,
		'magnitude': 2.79,
		'b_v': - 0.19,
		'letter': 'delta',
		'constell': 'Cru',
		'desigNo': '',
		'bsNo': '4656',
		'serialNo': 130,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6187745252719905,
				'y': 0.34318533435346377,
				'z': - 0.7066412903016098
			},
			'orthogVtr': {
				'x': - 0.5922796519763215,
				'y': 0.3871212997184267,
				'z': 0.7066412903016094
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.018734704574045996,
				'y': - 0.031067419047542524,
				'z': - 0.9993416964773598
			},
			'orthogVtr': {
				'x': - 0.8563446211165764,
				'y': 0.5164047732977562,
				'z': - 1.8041124150158794e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 234.07833333333335,
		'latitude': - 41.22416666666667,
		'magnitude': 2.8,
		'b_v': - 0.22,
		'letter': 'gamma',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5776',
		'serialNo': 131,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.0048907346613473734,
				'y': 0.6805062056007833,
				'z': 0.7327259957537311
			},
			'orthogVtr': {
				'x': 0.8973646386107705,
				'y': - 0.3203457398876759,
				'z': 0.30350504494452635
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.0048907346613473734,
				'y': 0.6805062056007833,
				'z': 0.7327259957537311
			},
			'orthogVtr': {
				'x': 0.8973646386107705,
				'y': - 0.3203457398876759,
				'z': 0.30350504494452635
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 250.48666666666668,
		'latitude': 31.571666666666665,
		'magnitude': 2.81,
		'b_v': 0.65,
		'letter': 'zeta',
		'constell': 'Her',
		'desigNo': '40',
		'bsNo': '6212',
		'serialNo': 132,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.3500799268037453,
				'y': - 0.8365940342716225,
				'z': 0.42137212374600175
			},
			'orthogVtr': {
				'x': - 0.8924433085192847,
				'y': 0.16121561465607806,
				'z': - 0.42137212374600175
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.878596605478763,
				'y': 0.477564660377205,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.38350882507832584,
				'y': - 0.7055579690901453,
				'z': 0.5959101722075497
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 82.24916666666667,
		'latitude': - 20.746666666666666,
		'magnitude': 2.81,
		'b_v': 0.81,
		'letter': 'beta',
		'constell': 'Lep',
		'desigNo': '9',
		'bsNo': '1829',
		'serialNo': 133,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6476521166065108,
				'y': - 0.6781319407981672,
				'z': 0.3473957494334346
			},
			'orthogVtr': {
				'x': 0.7514256143379496,
				'y': 0.6439359272478526,
				'z': - 0.14389603092609402
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6476521166065108,
				'y': - 0.6781319407981672,
				'z': 0.3473957494334346
			},
			'orthogVtr': {
				'x': 0.7514256143379496,
				'y': 0.6439359272478526,
				'z': - 0.14389603092609402
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 277.2625,
		'latitude': - 25.410555555555554,
		'magnitude': 2.82,
		'b_v': 1.03,
		'letter': 'lambda',
		'constell': 'Sgr',
		'desigNo': '22',
		'bsNo': '6913',
		'serialNo': 134,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9663702611156458,
				'y': - 0.25715465858365943,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.23041309057046272,
				'y': 0.8658772107237646,
				'z': 0.4440343045790507
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9663702611156458,
				'y': - 0.25715465858365943,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.23041309057046272,
				'y': 0.8658772107237646,
				'z': 0.4440343045790507
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 6.661666666666667,
		'latitude': - 77.15583333333333,
		'magnitude': 2.82,
		'b_v': 0.62,
		'letter': 'beta',
		'constell': 'Hyi',
		'desigNo': '',
		'bsNo': '98',
		'serialNo': 135,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.975302640453505,
				'y': - 0.22087272245440648,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.005695910282131195,
				'y': - 0.025151301057990808,
				'z': 0.9996674290288488
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.975302640453505,
				'y': - 0.22087272245440648,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.005695910282131195,
				'y': - 0.025151301057990808,
				'z': 0.9996674290288488
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 249.24375,
		'latitude': - 28.250833333333333,
		'magnitude': 2.82,
		'b_v': - 0.21,
		'letter': 'tau',
		'constell': 'Sco',
		'desigNo': '23',
		'bsNo': '6165',
		'serialNo': 136,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7384500491755863,
				'y': 0.424587557799548,
				'z': 0.5238481942647029
			},
			'orthogVtr': {
				'x': 0.5976920011756,
				'y': - 0.77180423030937,
				'z': - 0.2169850266890957
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7384500491755863,
				'y': 0.424587557799548,
				'z': 0.5238481942647029
			},
			'orthogVtr': {
				'x': 0.5976920011756,
				'y': - 0.77180423030937,
				'z': - 0.2169850266890957
			},
			'minZoom': 1.6
		}
	},
	{
		'longitude': 122.0725,
		'latitude': - 24.355555555555558,
		'magnitude': 2.83,
		'b_v': 0.46,
		'letter': 'rho',
		'constell': 'Pup',
		'desigNo': '15',
		'bsNo': '3185',
		'serialNo': 137,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.043351412202071116,
				'y': - 0.8922356983479802,
				'z': 0.4494842752016785
			},
			'orthogVtr': {
				'x': 0.8741398312645408,
				'y': - 0.18396587113707227,
				'z': - 0.4494842752016784
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.648764279934519,
				'y': 0.7609894277064859,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5874561248503234,
				'y': - 0.5008223977306573,
				'z': 0.6356667580636542
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 3.535,
		'latitude': 15.280833333333334,
		'magnitude': 2.83,
		'b_v': - 0.19,
		'letter': 'gamma',
		'constell': 'Peg',
		'desigNo': '88',
		'bsNo': '39',
		'serialNo': 138,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.2640177885239512,
				'y': - 0.9645178107961109,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.05736794296301491,
				'y': 0.015703346546562743,
				'z': 0.9982295948465116
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.2640177885239512,
				'y': - 0.9645178107961109,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.05736794296301491,
				'y': 0.015703346546562743,
				'z': 0.9982295948465116
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 239.175,
		'latitude': - 63.48277777777778,
		'magnitude': 2.83,
		'b_v': 0.32,
		'letter': 'beta',
		'constell': 'TrA',
		'desigNo': '',
		'bsNo': '5897',
		'serialNo': 139,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9688351736536736,
				'y': 0.24770629037522637,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.09496991966943888,
				'y': 0.3714487769989162,
				'z': 0.9235835210872861
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9688351736536736,
				'y': 0.24770629037522637,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.09496991966943888,
				'y': 0.3714487769989162,
				'z': 0.9235835210872861
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 263.2991666666667,
		'latitude': - 49.88805555555555,
		'magnitude': 2.84,
		'b_v': - 0.14,
		'letter': 'alpha',
		'constell': 'Ara',
		'desigNo': '',
		'bsNo': '6510',
		'serialNo': 140,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9952033256719873,
				'y': 0.097828117488871,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0625984466364714,
				'y': 0.6368126452152558,
				'z': 0.7684732196847525
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9952033256719873,
				'y': 0.097828117488871,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0625984466364714,
				'y': 0.6368126452152558,
				'z': 0.7684732196847525
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 261.68958333333336,
		'latitude': - 55.544444444444444,
		'magnitude': 2.84,
		'b_v': 1.48,
		'letter': 'beta',
		'constell': 'Ara',
		'desigNo': '',
		'bsNo': '6461',
		'serialNo': 141,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9405120558346802,
				'y': 0.1220146731415166,
				'z': 0.3170953994743414
			},
			'orthogVtr': {
				'x': 0.32977284714544336,
				'y': - 0.5524531478683861,
				'z': - 0.7655360139770689
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.05524799785191423,
				'y': 0.5570931499037334,
				'z': 0.8286102105717087
			},
			'orthogVtr': {
				'x': 0.9951184435122,
				'y': - 0.09868780766567069,
				'z': 4.85722573273506e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 58.80916666666667,
		'latitude': 31.934166666666666,
		'magnitude': 2.84,
		'b_v': 0.27,
		'letter': 'zeta',
		'constell': 'Per',
		'desigNo': '44',
		'bsNo': '1203',
		'serialNo': 142,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7229831489408978,
				'y': - 0.271303441100483,
				'z': - 0.6353658860802495
			},
			'orthogVtr': {
				'x': 0.5330343518091635,
				'y': - 0.8041219798744565,
				'z': - 0.26317716708363864
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5330343518091637,
				'y': 0.8041219798744563,
				'z': 0.26317716708363836
			},
			'orthogVtr': {
				'x': - 0.7229831489408975,
				'y': - 0.2713034411004833,
				'z': - 0.6353658860802496
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 327.00125,
		'latitude': - 16.047222222222224,
		'magnitude': 2.85,
		'b_v': 0.18,
		'letter': 'delta',
		'constell': 'Cap',
		'desigNo': '49',
		'bsNo': '8322',
		'serialNo': 143,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.33325654054131043,
				'y': - 0.5188591315655899,
				'z': - 0.7872263205568268
			},
			'orthogVtr': {
				'x': - 0.48918302163918875,
				'y': - 0.8089325826180237,
				'z': 0.3260798186317076
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.1102566721508656,
				'y': 0.9388905251025433,
				'z': 0.32607981863170743
			},
			'orthogVtr': {
				'x': 0.5815525915339262,
				'y': 0.20511290428136036,
				'z': - 0.787226320556827
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 57.132083333333334,
		'latitude': 24.158055555555553,
		'magnitude': 2.85,
		'b_v': - 0.09,
		'letter': 'eta',
		'constell': 'Tau',
		'desigNo': '25',
		'bsNo': '1165',
		'serialNo': 144,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.5183108331666262,
				'y': 0.8470867494658847,
				'z': 0.11746454401835212
			},
			'orthogVtr': {
				'x': - 0.6972491912090607,
				'y': - 0.3390490063995166,
				'z': - 0.6315768651698789
			},
			'minZoom': 1.7
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.3051203738714865,
				'y': - 0.9078310462813257,
				'z': - 0.2876531745979483
			},
			'orthogVtr': {
				'x': 0.8134519726868303,
				'y': 0.09139464573448108,
				'z': 0.5744065693069439
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 195.76208333333332,
		'latitude': 10.865555555555556,
		'magnitude': 2.85,
		'b_v': 0.93,
		'letter': 'epsilon',
		'constell': 'Vir',
		'desigNo': '47',
		'bsNo': '4932',
		'serialNo': 145,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.1955935390603179,
				'y': 0.9806850500939942,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.26162073868474217,
				'y': - 0.05217916411188159,
				'z': 0.9637592665819796
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.1955935390603179,
				'y': 0.9806850500939942,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.26162073868474217,
				'y': - 0.05217916411188159,
				'z': 0.9637592665819796
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 296.3804166666667,
		'latitude': 45.174166666666665,
		'magnitude': 2.86,
		'b_v': 0,
		'letter': 'delta',
		'constell': 'Cyg',
		'desigNo': '18',
		'bsNo': '7528',
		'main': true,
		'serialNo': 146,
		'letterLabel': {
			'vtr': {
				'x': 0.914762544378186,
				'y': - 0.4039919397744798,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.25513817897037816,
				'y': - 0.5777116491315292,
				'z': 0.7753410604949335
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.914762544378186,
				'y': - 0.4039919397744798,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2551381789703782,
				'y': - 0.5777116491315293,
				'z': 0.7753410604949337
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 29.83,
		'latitude': - 61.48527777777778,
		'magnitude': 2.86,
		'b_v': 0.29,
		'letter': 'alpha',
		'constell': 'Hyi',
		'desigNo': '',
		'bsNo': '591',
		'serialNo': 147,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7969703516490594,
				'y': - 0.47607739773077634,
				'z': 0.3717372324132555
			},
			'orthogVtr': {
				'x': 0.4396949661280278,
				'y': - 0.035303360515830245,
				'z': 0.8974530681311207
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9045685747384143,
				'y': - 0.4263281524784795,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.10123783009165366,
				'y': - 0.2148029848444962,
				'z': 0.9713962010736036
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 230.14208333333335,
		'latitude': - 68.7425,
		'magnitude': 2.87,
		'b_v': 0.01,
		'letter': 'gamma',
		'constell': 'TrA',
		'desigNo': '',
		'bsNo': '5671',
		'serialNo': 148,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9702967493291679,
				'y': - 0.2419177923205519,
				'z': 1.176261122131172e-16
			},
			'orthogVtr': {
				'x': - 0.06732914851488785,
				'y': - 0.27004733017955274,
				'z': - 0.9604900963691171
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9702967493291679,
				'y': 0.24191779232055194,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.06732914851488796,
				'y': 0.27004733017955274,
				'z': 0.9604900963691171
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 334.92125,
		'latitude': - 60.17166666666667,
		'magnitude': 2.87,
		'b_v': 1.39,
		'letter': 'alpha',
		'constell': 'Tuc',
		'desigNo': '',
		'bsNo': '8502',
		'serialNo': 149,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8874676190353084,
				'y': - 0.4608700740597082,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.09716569923280426,
				'y': 0.18710568683803483,
				'z': 0.9775225260041158
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8874676190353084,
				'y': - 0.4608700740597082,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.09716569923280428,
				'y': 0.18710568683803486,
				'z': 0.977522526004116
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 96.00458333333333,
		'latitude': 22.503055555555555,
		'magnitude': 2.87,
		'b_v': 1.62,
		'letter': 'mu',
		'constell': 'Gem',
		'desigNo': '13',
		'bsNo': '2286',
		'serialNo': 150,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.22494156788842534,
				'y': 0.890829437362403,
				'z': 0.3947457467338708
			},
			'orthogVtr': {
				'x': - 0.9695676394886927,
				'y': - 0.24482359456621916,
				'z': 0
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.22494156788842534,
				'y': 0.890829437362403,
				'z': 0.3947457467338708
			},
			'orthogVtr': {
				'x': - 0.9695676394886927,
				'y': - 0.24482359456621916,
				'z': 0
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 287.7008333333333,
		'latitude': - 20.994444444444447,
		'magnitude': 2.88,
		'b_v': 0.38,
		'letter': 'pi',
		'constell': 'Sgr',
		'desigNo': '41',
		'bsNo': '7264',
		'serialNo': 151,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5523334634075486,
				'y': - 0.6971276314194911,
				'z': - 0.45710043831927405
			},
			'orthogVtr': {
				'x': - 0.7838045980999698,
				'y': - 0.6210075297428727,
				'z': - 2.7755575615628914e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.16367480898995573,
				'y': 0.9320623109783301,
				'z': 0.3232188196189019
			},
			'orthogVtr': {
				'x': 0.9447922838934145,
				'y': - 0.05382504008014635,
				'z': - 0.32321881961890175
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 44.73125,
		'latitude': - 40.23527777777778,
		'magnitude': 2.88,
		'b_v': 0.13,
		'letter': 'theta^1',
		'constell': 'Eri',
		'desigNo': '',
		'bsNo': '897',
		'serialNo': 152,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.29725207686514676,
				'y': 0.7456331191156242,
				'z': - 0.5963828086701212
			},
			'orthogVtr': {
				'x': - 0.7858238189973599,
				'y': - 0.16373292588585336,
				'z': - 0.5963828086701215
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7658503105040733,
				'y': - 0.643018897001336,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.34547239195781315,
				'y': - 0.41146557260653316,
				'z': 0.8434126563874441
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 112.02458333333334,
		'latitude': 8.252777777777778,
		'magnitude': 2.89,
		'b_v': - 0.1,
		'letter': 'beta',
		'constell': 'CMi',
		'desigNo': '3',
		'bsNo': '2845',
		'serialNo': 153,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.652472592349474,
				'y': - 0.6626706576059034,
				'z': - 0.36762360612577183
			},
			'orthogVtr': {
				'x': 0.6607183405105823,
				'y': 0.7350263228457539,
				'z': - 0.15227468350579978
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.36073370038810476,
				'y': 0.9326688573144839,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8556520359694154,
				'y': 0.33094546125258467,
				'z': 0.39791292391389865
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 194.21083333333334,
		'latitude': 38.22416666666667,
		'magnitude': 2.89,
		'b_v': - 0.12,
		'letter': 'alpha^2',
		'constell': 'CVn',
		'desigNo': '12',
		'bsNo': '4915',
		'serialNo': 154,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.5517261663397154,
				'y': - 0.4628121120259445,
				'z': - 0.6938322465395836
			},
			'orthogVtr': {
				'x': 0.34004530775266484,
				'y': 0.634796032074264,
				'z': - 0.693832246539584
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6305776565994455,
				'y': - 0.7761261617788385,
				'z': 1.2016564718048607e-16
			},
			'orthogVtr': {
				'x': - 0.14968097055429408,
				'y': 0.12161099612121169,
				'z': - 0.9812269730680724
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 239.97833333333332,
		'latitude': - 26.163055555555555,
		'magnitude': 2.89,
		'b_v': - 0.18,
		'letter': 'pi',
		'constell': 'Sco',
		'desigNo': '6',
		'bsNo': '5944',
		'serialNo': 155,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.8875064898102429,
				'y': - 0.11955747675572137,
				'z': 0.44501487648898497
			},
			'orthogVtr': {
				'x': 0.10330804286595577,
				'y': - 0.8895443822444722,
				'z': - 0.4450148764889849
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8875064898102429,
				'y': - 0.11955747675572137,
				'z': 0.44501487648898497
			},
			'orthogVtr': {
				'x': 0.10330804286595577,
				'y': - 0.8895443822444722,
				'z': - 0.4450148764889849
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 323.1195833333333,
		'latitude': - 5.493333333333333,
		'magnitude': 2.9,
		'b_v': 0.83,
		'letter': 'beta',
		'constell': 'Aqr',
		'desigNo': '22',
		'bsNo': '8232',
		'serialNo': 156,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.593652008003042,
				'y': - 0.3140640306964062,
				'z': 0.7409055796906129
			},
			'orthogVtr': {
				'x': - 0.11669205717810849,
				'y': 0.9445631607739595,
				'z': 0.30689313954575187
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.11937138481954065,
				'y': - 0.9928496726525446,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.593119056598899,
				'y': 0.07131134259219078,
				'z': 0.8019504206102341
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 59.75833333333333,
		'latitude': 40.059444444444445,
		'magnitude': 2.9,
		'b_v': - 0.2,
		'letter': 'epsilon',
		'constell': 'Per',
		'desigNo': '45',
		'bsNo': '1220',
		'serialNo': 157,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9226034103478397,
				'y': 0.2576504717319871,
				'z': - 0.28708741113260344
			},
			'orthogVtr': {
				'x': 0.01440168111296436,
				'y': - 0.7207068736765755,
				'z': - 0.6930903215429121
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8578856922056176,
				'y': - 0.5138405775227257,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3397596213696264,
				'y': 0.5672477626571042,
				'z': 0.7501955581361952
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 245.56375,
		'latitude': - 25.633333333333333,
		'magnitude': 2.9,
		'b_v': 0.3,
		'letter': 'sigma',
		'constell': 'Sco',
		'desigNo': '20',
		'bsNo': '6084',
		'serialNo': 158,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7573869764962714,
				'y': 0.6529662838415446,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5359673133807581,
				'y': 0.6216778308890296,
				'z': 0.571187984439907
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7573869764962714,
				'y': 0.6529662838415446,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5359673133807581,
				'y': 0.6216778308890296,
				'z': 0.571187984439907
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 46.51875,
		'latitude': 53.57361111111111,
		'magnitude': 2.91,
		'b_v': 0.72,
		'letter': 'gamma',
		'constell': 'Per',
		'desigNo': '23',
		'bsNo': '915',
		'serialNo': 159,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8984067624547611,
				'y': 0.27130103417858775,
				'z': - 0.3453419146717978
			},
			'orthogVtr': {
				'x': 0.16097816345663712,
				'y': - 0.5281872413410315,
				'z': - 0.8337291340565467
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8916232958290977,
				'y': - 0.4527779790745762,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.1950809531173523,
				'y': 0.3841589706449179,
				'z': 0.9024219118593378
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 146.88458333333332,
		'latitude': - 65.15361111111112,
		'magnitude': 2.92,
		'b_v': 0.27,
		'letter': 'upsilon',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '3890',
		'serialNo': 160,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.4334781725214433,
				'y': - 0.0593591481333616,
				'z': 0.8992069647641479
			},
			'orthogVtr': {
				'x': 0.8296006512556041,
				'y': - 0.41597299982299246,
				'z': 0.372463720185656
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4334781725214433,
				'y': - 0.0593591481333616,
				'z': 0.8992069647641479
			},
			'orthogVtr': {
				'x': 0.8296006512556041,
				'y': - 0.41597299982299246,
				'z': 0.372463720185656
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 340.95625,
		'latitude': 30.313055555555557,
		'magnitude': 2.93,
		'b_v': 0.85,
		'letter': 'eta',
		'constell': 'Peg',
		'desigNo': '44',
		'bsNo': '8650',
		'serialNo': 161,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5260238689069874,
				'y': - 0.8504698050725401,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.23956020728763353,
				'y': - 0.1481703245923617,
				'z': 0.9595084481100207
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5260238689069874,
				'y': - 0.8504698050725401,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.23956020728763353,
				'y': - 0.1481703245923617,
				'z': 0.9595084481100207
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 102.5925,
		'latitude': - 50.63611111111111,
		'magnitude': 2.94,
		'b_v': 1.21,
		'letter': 'tau',
		'constell': 'Pup',
		'desigNo': '',
		'bsNo': '2553',
		'serialNo': 162,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9843800938804622,
				'y': 0.17605632840625807,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.10897654990561646,
				'y': - 0.6093183210053041,
				'z': 0.7854013593430722
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9843800938804622,
				'y': 0.17605632840625807,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.10897654990561646,
				'y': - 0.6093183210053041,
				'z': 0.7854013593430722
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 187.69291666666666,
		'latitude': - 16.61277777777778,
		'magnitude': 2.94,
		'b_v': - 0.01,
		'letter': 'delta',
		'constell': 'Crv',
		'desigNo': '7',
		'bsNo': '4757',
		'serialNo': 163,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.31334448358745787,
				'y': - 0.870504662066204,
				'z': 0.3795218938695285
			},
			'orthogVtr': {
				'x': - 0.0031587976148682306,
				'y': - 0.4006015901271708,
				'z': - 0.9162469033973379
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.28828373549836667,
				'y': 0.9575450317593988,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.12283009095563714,
				'y': 0.03697989784066116,
				'z': 0.9917385017793371
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 331.67041666666665,
		'latitude': - 0.23416666666666666,
		'magnitude': 2.95,
		'b_v': 0.97,
		'letter': 'alpha',
		'constell': 'Aqr',
		'desigNo': '34',
		'bsNo': '8414',
		'serialNo': 164,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.18588579132378796,
				'y': - 0.9230264058866063,
				'z': 0.3368511935855105
			},
			'orthogVtr': {
				'x': - 0.4366351397089838,
				'y': 0.3847148953822775,
				'z': 0.8132307200557044
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.18588579132378796,
				'y': - 0.9230264058866063,
				'z': 0.3368511935855105
			},
			'orthogVtr': {
				'x': - 0.4366351397089838,
				'y': 0.3847148953822775,
				'z': 0.8132307200557044
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 84.67291666666667,
		'latitude': 21.151666666666664,
		'magnitude': 2.97,
		'b_v': - 0.15,
		'letter': 'zeta',
		'constell': 'Tau',
		'desigNo': '123',
		'bsNo': '1910',
		'serialNo': 165,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5723019342761593,
				'y': 0.744939689083668,
				'z': 0.34283429765951784
			},
			'orthogVtr': {
				'x': - 0.8154589454631717,
				'y': 0.5611246112504348,
				'z': 0.1420066157372269
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9723962978746427,
				'y': - 0.2333354663991084,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.21667541529170006,
				'y': 0.9029676239175656,
				'z': 0.37108116977938305
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 146.71041666666667,
		'latitude': 23.692777777777778,
		'magnitude': 2.97,
		'b_v': 0.81,
		'letter': 'epsilon',
		'constell': 'Leo',
		'desigNo': '17',
		'bsNo': '3873',
		'serialNo': 166,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.5997257881282996,
				'y': - 0.7286130641763157,
				'z': 0.3308352789009814
			},
			'orthogVtr': {
				'x': 0.2332666663707521,
				'y': - 0.5546654514038787,
				'z': - 0.7987070172342345
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5997257881282996,
				'y': - 0.7286130641763157,
				'z': 0.3308352789009814
			},
			'orthogVtr': {
				'x': 0.2332666663707521,
				'y': - 0.5546654514038787,
				'z': - 0.7987070172342345
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 59.711666666666666,
		'latitude': - 13.459722222222222,
		'magnitude': 2.97,
		'b_v': 1.59,
		'letter': 'gamma',
		'constell': 'Eri',
		'desigNo': '34',
		'bsNo': '1231',
		'serialNo': 167,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.4287181159681156,
				'y': - 0.9034383083757016,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7586905416546572,
				'y': - 0.36002943046084573,
				'z': 0.5429249222551881
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4287181159681156,
				'y': - 0.9034383083757016,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7586905416546572,
				'y': - 0.36002943046084573,
				'z': 0.5429249222551881
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 271.73291666666665,
		'latitude': - 30.422222222222224,
		'magnitude': 2.98,
		'b_v': 0.98,
		'letter': 'gamma',
		'constell': 'Sgr',
		'desigNo': '10',
		'bsNo': '6746',
		'serialNo': 168,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.04432847699073421,
				'y': - 0.8607823034971039,
				'z': - 0.5070392609196074
			},
			'orthogVtr': {
				'x': - 0.9986766150515722,
				'y': - 0.051429743817504994,
				'z': - 9.367506770274758e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.998676615051572,
				'y': - 0.051429743817504835,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.04432847699073403,
				'y': 0.8607823034971039,
				'z': 0.5070392609196074
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 199.96916666666667,
		'latitude': - 23.263333333333332,
		'magnitude': 2.99,
		'b_v': 0.92,
		'letter': 'gamma',
		'constell': 'Hya',
		'desigNo': '46',
		'bsNo': '5020',
		'serialNo': 169,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.4159612289763574,
				'y': 0.9093823486237669,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.28531785047159436,
				'y': 0.13050744157357533,
				'z': 0.9495059409483382
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4159612289763574,
				'y': 0.9093823486237669,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.28531785047159436,
				'y': 0.13050744157357533,
				'z': 0.9495059409483382
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 267.2025,
		'latitude': - 40.13194444444444,
		'magnitude': 2.99,
		'b_v': 0.51,
		'letter': 'iota^1',
		'constell': 'Sco',
		'desigNo': '',
		'bsNo': '6615',
		'serialNo': 170,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9054447740150585,
				'y': - 0.3451454409542842,
				'z': - 0.24707162078493056
			},
			'orthogVtr': {
				'x': - 0.42282067681755686,
				'y': - 0.6822242455828819,
				'z': - 0.5964836577764819
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7371340831714259,
				'y': 0.4982115750674302,
				'z': 0.4565288270151753
			},
			'orthogVtr': {
				'x': 0.674715426652347,
				'y': - 0.5799487245795872,
				'z': - 0.4565288270151753
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 286.55375,
		'latitude': 13.890555555555554,
		'magnitude': 2.99,
		'b_v': 0.01,
		'letter': 'zeta',
		'constell': 'Aql',
		'desigNo': '17',
		'bsNo': '7235',
		'serialNo': 171,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.39838825690371477,
				'y': - 0.8525251539911873,
				'z': 0.33836024969479195
			},
			'orthogVtr': {
				'x': - 0.8745220524617637,
				'y': 0.4642932295387567,
				'z': 0.14015340439152973
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6554964394333265,
				'y': - 0.7551982639613463,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7027278572612213,
				'y': - 0.6099532140197271,
				'z': 0.3662384951586297
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 253.265,
		'latitude': - 38.075833333333335,
		'magnitude': 3,
		'b_v': - 0.2,
		'letter': 'mu^1',
		'constell': 'Sco',
		'desigNo': '',
		'bsNo': '6247',
		'serialNo': 172,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.5994620186129447,
				'y': - 0.5216933782545881,
				'z': - 0.6070266117113886
			},
			'orthogVtr': {
				'x': - 0.7676368181269524,
				'y': 0.5895017540947242,
				'z': 0.25143865529224396
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.966684858011022,
				'y': 0.047947762377805514,
				'z': - 0.25143865529224424
			},
			'orthogVtr': {
				'x': - 0.11891754116104378,
				'y': 0.7857336133056819,
				'z': 0.6070266117113885
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 32.64791666666667,
		'latitude': 35.06916666666667,
		'magnitude': 3,
		'b_v': 0.14,
		'letter': 'beta',
		'constell': 'Tri',
		'desigNo': '4',
		'bsNo': '622',
		'main': true,
		'serialNo': 173,
		'letterLabel': {
			'vtr': {
				'x': 0.7214025343220927,
				'y': - 0.6014003908197818,
				'z': 0.34335980165924385
			},
			'orthogVtr': {
				'x': 0.06825882293490382,
				'y': 0.5551511149439768,
				'z': 0.8289438899394823
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7214025343220927,
				'y': - 0.6014003908197818,
				'z': 0.34335980165924385
			},
			'orthogVtr': {
				'x': 0.06825882293490382,
				'y': 0.5551511149439768,
				'z': 0.8289438899394823
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 167.66041666666666,
		'latitude': 44.40333333333333,
		'magnitude': 3,
		'b_v': 1.14,
		'letter': 'psi',
		'constell': 'UMa',
		'desigNo': '52',
		'bsNo': '4335',
		'serialNo': 174,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7080055632763841,
				'y': 0.7062068552270574,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.10782219756346151,
				'y': 0.10809682057684353,
				'z': 0.9882759994524626
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7080055632763841,
				'y': 0.7062068552270574,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.10782219756346151,
				'y': 0.10809682057684353,
				'z': 0.9882759994524626
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 230.17833333333334,
		'latitude': 71.77166666666666,
		'magnitude': 3,
		'b_v': 0.06,
		'letter': 'gamma',
		'constell': 'UMi',
		'desigNo': '13',
		'bsNo': '5735',
		'main': true,
		'serialNo': 175,
		'letterLabel': {
			'vtr': {
				'x': 0.9229660772381438,
				'y': 0.1006960868230936,
				'z': 0.37147532672594635
			},
			'orthogVtr': {
				'x': - 0.32864183451969153,
				'y': - 0.296153756937608,
				'z': 0.8968207718687563
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9229660772381438,
				'y': 0.1006960868230936,
				'z': 0.37147532672594635
			},
			'orthogVtr': {
				'x': - 0.32864183451969153,
				'y': - 0.296153756937608,
				'z': 0.8968207718687563
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 328.74583333333334,
		'latitude': - 37.281666666666666,
		'magnitude': 3,
		'b_v': - 0.08,
		'letter': 'gamma',
		'constell': 'Gru',
		'desigNo': '',
		'bsNo': '8353',
		'serialNo': 176,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6882570269255176,
				'y': - 0.33393503662231583,
				'z': 0.6440416571959456
			},
			'orthogVtr': {
				'x': 0.2522626261722267,
				'y': 0.7222007416452793,
				'z': 0.6440416571959457
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6650478245446343,
				'y': - 0.7468007706667484,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.30829459733201714,
				'y': 0.2745453129239132,
				'z': 0.9108124463397501
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 56.044583333333335,
		'latitude': 47.841944444444444,
		'magnitude': 3.01,
		'b_v': - 0.13,
		'letter': 'delta',
		'constell': 'Per',
		'desigNo': '39',
		'bsNo': '1122',
		'serialNo': 177,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.4533504170629222,
				'y': - 0.6704058884755006,
				'z': - 0.5873919850034125
			},
			'orthogVtr': {
				'x': 0.8086622801677887,
				'y': 0.03218652804488342,
				'z': 0.5873919850034122
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.892377736155361,
				'y': 0.4512892376450306,
				'z': 1.0173112935957859e-16
			},
			'orthogVtr': {
				'x': - 0.25124342783747716,
				'y': - 0.49680786213180694,
				'z': - 0.8306977116210792
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 182.75708333333333,
		'latitude': - 22.716944444444444,
		'magnitude': 3.02,
		'b_v': 1.33,
		'letter': 'epsilon',
		'constell': 'Crv',
		'desigNo': '2',
		'bsNo': '4630',
		'serialNo': 178,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.3865595515976046,
				'y': 0.9222644485551089,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.040920946257959494,
				'y': 0.01715167776575233,
				'z': 0.9990151631017284
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3865595515976046,
				'y': 0.9222644485551089,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.040920946257959494,
				'y': 0.01715167776575233,
				'z': 0.9990151631017284
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 105.93875,
		'latitude': - 23.860000000000003,
		'magnitude': 3.02,
		'b_v': - 0.08,
		'letter': 'omicron^2',
		'constell': 'CMa',
		'desigNo': '24',
		'bsNo': '2653',
		'serialNo': 179,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.2727527883569597,
				'y': 0.9012539649498739,
				'z': - 0.3366707696038303
			},
			'orthogVtr': {
				'x': - 0.92872727749024,
				'y': - 0.15530111699511928,
				'z': 0.33667076960383013
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8495747020210146,
				'y': 0.5274683172342244,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.46384400955152344,
				'y': - 0.747097263140413,
				'z': 0.4761243684283242
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 95.24625,
		'latitude': - 30.072222222222223,
		'magnitude': 3.02,
		'b_v': - 0.16,
		'letter': 'zeta',
		'constell': 'CMa',
		'desigNo': '1',
		'bsNo': '2282',
		'serialNo': 180,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9640112302711165,
				'y': 0.18164184952717566,
				'z': - 0.1941354846789102
			},
			'orthogVtr': {
				'x': - 0.2538129507426363,
				'y': 0.8461168989572889,
				'z': - 0.46868452004969935
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.987760255927413,
				'y': 0.15597973204942853,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.13441853616122654,
				'y': - 0.8512214114967624,
				'z': 0.5073004688995787
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 75.80708333333334,
		'latitude': 43.847500000000004,
		'magnitude': 3.03,
		'b_v': 0.54,
		'letter': 'epsilon',
		'constell': 'Aur',
		'desigNo': '7',
		'bsNo': '1605',
		'serialNo': 181,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9613516833241937,
				'y': 0.030750627482478615,
				'z': 0.273600694222754
			},
			'orthogVtr': {
				'x': - 0.21103449145216818,
				'y': 0.7205302860944905,
				'z': 0.6605305066672668
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9613516833241937,
				'y': 0.030750627482478615,
				'z': 0.273600694222754
			},
			'orthogVtr': {
				'x': - 0.21103449145216818,
				'y': 0.7205302860944905,
				'z': 0.6605305066672668
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 191.84291666666667,
		'latitude': - 68.20361111111112,
		'magnitude': 3.04,
		'b_v': - 0.18,
		'letter': 'beta',
		'constell': 'Mus',
		'desigNo': '',
		'bsNo': '4844',
		'serialNo': 182,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9312169444854629,
				'y': 0.3644653650254826,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.02777354185025304,
				'y': 0.07096200424290926,
				'z': 0.997092284759501
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9312169444854629,
				'y': 0.3644653650254826,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.02777354185025304,
				'y': 0.07096200424290926,
				'z': 0.997092284759501
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 218.19541666666666,
		'latitude': 38.23222222222223,
		'magnitude': 3.04,
		'b_v': 0.19,
		'letter': 'gamma',
		'constell': 'Boo',
		'desigNo': '27',
		'bsNo': '5435',
		'serialNo': 183,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7079721211394165,
				'y': 0.7062403809535075,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.34303223151716034,
				'y': - 0.3438733653809282,
				'z': 0.8741166951397006
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7079721211394165,
				'y': 0.7062403809535075,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.34303223151716034,
				'y': - 0.3438733653809282,
				'z': 0.8741166951397006
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 305.49833333333333,
		'latitude': - 14.725,
		'magnitude': 3.05,
		'b_v': 0.79,
		'letter': 'beta',
		'constell': 'Cap',
		'desigNo': '9',
		'bsNo': '7776',
		'serialNo': 184,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.412328398057953,
				'y': - 0.911035285900037,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7173435436130519,
				'y': 0.32466482777664823,
				'z': 0.6164503143331415
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.412328398057953,
				'y': - 0.911035285900037,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7173435436130519,
				'y': 0.32466482777664823,
				'z': 0.6164503143331415
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 292.8566666666667,
		'latitude': 27.997222222222224,
		'magnitude': 3.05,
		'b_v': 1.09,
		'letter': 'beta',
		'constell': 'Cyg',
		'desigNo': '6',
		'bsNo': '7417',
		'main': true,
		'serialNo': 185,
		'letterLabel': {
			'vtr': {
				'x': - 0.9296737017598564,
				'y': 0.2936138516892467,
				'z': 0.22248081794242514
			},
			'orthogVtr': {
				'x': 0.13445679478197098,
				'y': 0.8327229727784008,
				'z': - 0.5371162080444619
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4799926038751541,
				'y': - 0.6569745542475425,
				'z': 0.5813703942379524
			},
			'orthogVtr': {
				'x': - 0.8074521172379605,
				'y': 0.5899331134695992,
				'z': 0
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 155.84125,
		'latitude': 41.41083333333333,
		'magnitude': 3.06,
		'b_v': 1.6,
		'letter': 'mu',
		'constell': 'UMa',
		'desigNo': '34',
		'bsNo': '4069',
		'serialNo': 186,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.2206947602631441,
				'y': 0.21332702486409355,
				'z': 0.9517275887852721
			},
			'orthogVtr': {
				'x': - 0.6950031608818784,
				'y': - 0.7190066803334986,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2206947602631441,
				'y': 0.21332702486409355,
				'z': 0.9517275887852721
			},
			'orthogVtr': {
				'x': - 0.6950031608818784,
				'y': - 0.7190066803334986,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 101.25208333333333,
		'latitude': 25.112222222222222,
		'magnitude': 3.06,
		'b_v': 1.38,
		'letter': 'epsilon',
		'constell': 'Gem',
		'desigNo': '27',
		'bsNo': '2473',
		'serialNo': 187,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9231911079453973,
				'y': 0.3843412262697688,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3413232018317735,
				'y': 0.8198614234668973,
				'z': 0.45970177093648384
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9231911079453973,
				'y': 0.3843412262697688,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3413232018317735,
				'y': 0.8198614234668973,
				'z': 0.45970177093648384
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 288.13875,
		'latitude': 67.69222222222223,
		'magnitude': 3.07,
		'b_v': 0.99,
		'letter': 'delta',
		'constell': 'Dra',
		'desigNo': '57',
		'bsNo': '7310',
		'main': true,
		'serialNo': 188,
		'letterLabel': {
			'vtr': {
				'x': 0.6690908863064953,
				'y': - 0.34260229944490705,
				'z': 0.6595006067295549
			},
			'orthogVtr': {
				'x': - 0.7337254114655865,
				'y': - 0.16341961416245304,
				'z': 0.6595006067295551
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6690908863064953,
				'y': - 0.34260229944490705,
				'z': 0.6595006067295549
			},
			'orthogVtr': {
				'x': - 0.7337254114655865,
				'y': - 0.16341961416245304,
				'z': 0.6595006067295551
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 274.7029166666667,
		'latitude': - 36.75472222222222,
		'magnitude': 3.1,
		'b_v': 1.58,
		'letter': 'eta',
		'constell': 'Sgr',
		'desigNo': '',
		'bsNo': '6832',
		'serialNo': 189,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9940283118916301,
				'y': - 0.10912247778471657,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.08713506382014978,
				'y': 0.7937385784676894,
				'z': 0.6019855062251498
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9940283118916301,
				'y': - 0.10912247778471657,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.08713506382014978,
				'y': 0.7937385784676894,
				'z': 0.6019855062251498
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 174.14916666666667,
		'latitude': - 63.11666666666667,
		'magnitude': 3.11,
		'b_v': - 0.04,
		'letter': 'lambda',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '4467',
		'serialNo': 190,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.02075617059099201,
				'y': 0.041156558583276874,
				'z': - 0.9989370946500982
			},
			'orthogVtr': {
				'x': - 0.8928781447522084,
				'y': 0.45029836622383457,
				'z': - 1.8388068845354155e-16
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8928781447522082,
				'y': 0.45029836622383446,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.020756170590991843,
				'y': - 0.04115655858327695,
				'z': 0.998937094650098
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 134.07958333333335,
		'latitude': 5.878055555555556,
		'magnitude': 3.11,
		'b_v': 0.98,
		'letter': 'zeta',
		'constell': 'Hya',
		'desigNo': '16',
		'bsNo': '3547',
		'serialNo': 191,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.13526282143233728,
				'y': 0.953960259736824,
				'z': 0.2677009375796341
			},
			'orthogVtr': {
				'x': - 0.7091129069257797,
				'y': - 0.28190724748922935,
				'z': 0.6462872341647459
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.13526282143233728,
				'y': 0.953960259736824,
				'z': 0.2677009375796341
			},
			'orthogVtr': {
				'x': - 0.7091129069257797,
				'y': - 0.28190724748922935,
				'z': 0.6462872341647459
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 162.6225,
		'latitude': - 16.285555555555558,
		'magnitude': 3.11,
		'b_v': 1.23,
		'letter': 'nu',
		'constell': 'Hya',
		'desigNo': '',
		'bsNo': '4232',
		'serialNo': 192,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.29271107608776015,
				'y': 0.9562009338708811,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2741259491770634,
				'y': - 0.0839151047911776,
				'z': 0.9580256881606357
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.29271107608776015,
				'y': 0.9562009338708811,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.27412594917706345,
				'y': - 0.08391510479117761,
				'z': 0.9580256881606359
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 309.6975,
		'latitude': - 47.22916666666667,
		'magnitude': 3.11,
		'b_v': 1,
		'letter': 'alpha',
		'constell': 'Ind',
		'desigNo': '',
		'bsNo': '7869',
		'serialNo': 193,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8609409981089529,
				'y': - 0.5087048238174668,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.26579487148754743,
				'y': 0.44983591905713854,
				'z': 0.8526433792723296
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8609409981089529,
				'y': - 0.5087048238174668,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.26579487148754743,
				'y': 0.44983591905713854,
				'z': 0.8526433792723296
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 255.01833333333335,
		'latitude': - 56.01583333333333,
		'magnitude': 3.12,
		'b_v': 1.55,
		'letter': 'zeta',
		'constell': 'Ara',
		'desigNo': '',
		'bsNo': '6285',
		'serialNo': 194,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9851534584025815,
				'y': 0.17167604200188497,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.09269885097604892,
				'y': 0.5319472220124775,
				'z': 0.8416882297032129
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.87468880213304,
				'y': 0.36217537018489887,
				'z': 0.32210014072412163
			},
			'orthogVtr': {
				'x': 0.46264447797192426,
				'y': 0.42575757378543067,
				'z': 0.7776185281784569
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 135.09958333333333,
		'latitude': 47.971944444444446,
		'magnitude': 3.12,
		'b_v': 0.22,
		'letter': 'iota',
		'constell': 'UMa',
		'desigNo': '9',
		'bsNo': '3569',
		'serialNo': 195,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6814011450847339,
				'y': 0.6495784291937903,
				'z': 0.3372541234786332
			},
			'orthogVtr': {
				'x': - 0.557496240276372,
				'y': 0.16208219234807608,
				'z': 0.8142034788683665
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8428771461331344,
				'y': 0.5381060457999545,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.254298436824806,
				'y': 0.3983273229691481,
				'z': 0.8812874949780531
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 258.9379166666667,
		'latitude': 24.81972222222222,
		'magnitude': 3.12,
		'b_v': 0.08,
		'letter': 'delta',
		'constell': 'Her',
		'desigNo': '65',
		'bsNo': '6410',
		'serialNo': 196,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.03810706120368762,
				'y': - 0.9067872415393398,
				'z': 0.41986277575881104
			},
			'orthogVtr': {
				'x': - 0.9839815451181646,
				'y': - 0.039174447867107776,
				'z': - 0.17391285605491305
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9236633508822771,
				'y': 0.3832049245989974,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.34134710117948164,
				'y': - 0.8227707606297725,
				'z': 0.4544561936744515
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 87.89458333333333,
		'latitude': - 35.7625,
		'magnitude': 3.12,
		'b_v': 1.15,
		'letter': 'beta',
		'constell': 'Col',
		'desigNo': '',
		'bsNo': '2040',
		'serialNo': 197,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.344021550083305,
				'y': - 0.7676949597632327,
				'z': 0.5406418609693562
			},
			'orthogVtr': {
				'x': 0.9384883979837894,
				'y': - 0.2628495191810023,
				'z': 0.2239411912001366
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9987015699899676,
				'y': - 0.05094285130981246,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.041309492510478975,
				'y': - 0.8098458167330258,
				'z': 0.5851865334647959
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 225.07666666666665,
		'latitude': - 42.17333333333333,
		'magnitude': 3.13,
		'b_v': - 0.21,
		'letter': 'kappa',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5576',
		'serialNo': 198,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7886878754263742,
				'y': 0.6147938151571077,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.32261287916848175,
				'y': 0.4138637377013206,
				'z': 0.8512565634463648
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7886878754263742,
				'y': 0.6147938151571077,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.32261287916848175,
				'y': 0.4138637377013206,
				'z': 0.8512565634463648
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 140.52916666666667,
		'latitude': 34.3175,
		'magnitude': 3.14,
		'b_v': 1.55,
		'letter': 'alpha',
		'constell': 'Lyn',
		'desigNo': '40',
		'bsNo': '3705',
		'serialNo': 199,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6624236529681647,
				'y': - 0.749129430731641,
				'z': 1.0422776065332911e-16
			},
			'orthogVtr': {
				'x': 0.39331477794077735,
				'y': - 0.34779171833555345,
				'z': - 0.8510842532385381
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6168740303713843,
				'y': 0.034638228309058106,
				'z': 0.7862993220097382
			},
			'orthogVtr': {
				'x': - 0.4614846056063571,
				'y': - 0.825199476775597,
				'z': - 0.32569584326120293
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 142.93875,
		'latitude': - 57.11194444444445,
		'magnitude': 3.16,
		'b_v': 1.54,
		'constell': '',
		'desigNo': '',
		'bsNo': '3803',
		'serialNo': 200,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8784453399693612,
				'y': 0.3123625835726138,
				'z': 0.3616122247241579
			},
			'orthogVtr': {
				'x': 0.201437530192131,
				'y': - 0.444159844774271,
				'z': 0.873009137248969
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 258.9141666666667,
		'latitude': 36.790277777777774,
		'magnitude': 3.16,
		'b_v': 1.44,
		'letter': 'pi',
		'constell': 'Her',
		'desigNo': '67',
		'bsNo': '6418',
		'serialNo': 201,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9684991982293293,
				'y': 0.24901667219113352,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.19569962529071483,
				'y': - 0.7611334956816039,
				'z': 0.6183667669050269
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9684991982293293,
				'y': 0.24901667219113352,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.19569962529071477,
				'y': - 0.7611334956816037,
				'z': 0.6183667669050268
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 257.21,
		'latitude': 65.69333333333334,
		'magnitude': 3.17,
		'b_v': - 0.12,
		'letter': 'zeta',
		'constell': 'Dra',
		'desigNo': '22',
		'bsNo': '6396',
		'main': true,
		'serialNo': 202,
		'letterLabel': {
			'vtr': {
				'x': 0.4176811857875704,
				'y': - 0.33093839326463514,
				'z': 0.846180953994186
			},
			'orthogVtr': {
				'x': - 0.904012652387126,
				'y': - 0.24476751324501977,
				'z': 0.3504996273661959
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.4176811857875704,
				'y': - 0.33093839326463514,
				'z': 0.846180953994186
			},
			'orthogVtr': {
				'x': - 0.904012652387126,
				'y': - 0.24476751324501977,
				'z': 0.3504996273661959
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 143.50458333333333,
		'latitude': 51.59666666666667,
		'magnitude': 3.17,
		'b_v': 0.48,
		'letter': 'theta',
		'constell': 'UMa',
		'desigNo': '25',
		'bsNo': '3775',
		'serialNo': 203,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8433254408825652,
				'y': - 0.5374032012932441,
				'z': 1.1379989040096002e-16
			},
			'orthogVtr': {
				'x': 0.1985490010880847,
				'y': - 0.3115750398889688,
				'z': - 0.9292466242527391
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8433254408825652,
				'y': 0.5374032012932441,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1985490010880848,
				'y': 0.31157503988896873,
				'z': 0.9292466242527391
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 99.57416666666667,
		'latitude': - 43.21194444444445,
		'magnitude': 3.17,
		'b_v': - 0.1,
		'letter': 'nu',
		'constell': 'Pup',
		'desigNo': '',
		'bsNo': '2451',
		'serialNo': 204,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.2610723024614308,
				'y': - 0.7205149930505242,
				'z': 0.642416841059518
			},
			'orthogVtr': {
				'x': 0.9576777299326809,
				'y': 0.10975127933672435,
				'z': - 0.2660977682637333
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9846868982280726,
				'y': 0.1743321899649548,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.12528804404053373,
				'y': - 0.7076690512299288,
				'z': 0.6953469780993009
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 281.6870833333333,
		'latitude': - 26.97138888888889,
		'magnitude': 3.17,
		'b_v': - 0.11,
		'letter': 'phi',
		'constell': 'Sgr',
		'desigNo': '27',
		'bsNo': '7039',
		'serialNo': 205,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.42873975387819224,
				'y': - 0.8348857372668248,
				'z': - 0.34517825706857297
			},
			'orthogVtr': {
				'x': - 0.8852060192104979,
				'y': 0.3118690019873833,
				'z': 0.34517825706857286
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.42873975387819224,
				'y': - 0.8348857372668248,
				'z': - 0.34517825706857297
			},
			'orthogVtr': {
				'x': - 0.8852060192104979,
				'y': 0.3118690019873833,
				'z': 0.34517825706857286
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 76.93625,
		'latitude': 41.256388888888885,
		'magnitude': 3.18,
		'b_v': - 0.15,
		'letter': 'eta',
		'constell': 'Aur',
		'desigNo': '10',
		'bsNo': '1641',
		'serialNo': 206,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8247234416072541,
				'y': 0.5019170343155314,
				'z': 0.2605964994534425
			},
			'orthogVtr': {
				'x': - 0.5394038938604245,
				'y': - 0.5596711820027399,
				'z': - 0.6291356032874535
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9645836893111319,
				'y': - 0.040838349471274404,
				'z': - 0.2605964994534423
			},
			'orthogVtr': {
				'x': 0.20175138701686204,
				'y': - 0.7506562265863811,
				'z': - 0.6291356032874535
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 220.98541666666668,
		'latitude': - 65.05,
		'magnitude': 3.18,
		'b_v': 0.26,
		'letter': 'alpha',
		'constell': 'Cir',
		'desigNo': '',
		'bsNo': '5463',
		'serialNo': 207,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7319822167706826,
				'y': - 0.04973031762917471,
				'z': 0.6795063869015352
			},
			'orthogVtr': {
				'x': 0.6023337858133259,
				'y': - 0.41888552210336416,
				'z': - 0.6795063869015351
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7319822167706826,
				'y': - 0.04973031762917471,
				'z': 0.6795063869015352
			},
			'orthogVtr': {
				'x': 0.6023337858133259,
				'y': - 0.41888552210336416,
				'z': - 0.6795063869015351
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 72.69791666666667,
		'latitude': 6.990555555555556,
		'magnitude': 3.19,
		'b_v': 0.48,
		'letter': 'pi^3',
		'constell': 'Ori',
		'desigNo': '1',
		'bsNo': '1543',
		'serialNo': 208,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9552868932226537,
				'y': - 0.02008197126829253,
				'z': 0.2949977390879292
			},
			'orthogVtr': {
				'x': - 0.01687218418915983,
				'y': 0.9923630529188631,
				'z': 0.12219206439961999
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9552868932226537,
				'y': - 0.02008197126829253,
				'z': 0.2949977390879292
			},
			'orthogVtr': {
				'x': - 0.01687218418915983,
				'y': 0.9923630529188631,
				'z': 0.12219206439961999
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 267.7625,
		'latitude': - 37.04722222222222,
		'magnitude': 3.19,
		'b_v': 1.19,
		'constell': '',
		'desigNo': '',
		'bsNo': '6630',
		'serialNo': 209,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.041194416982444235,
				'y': 0.7964661068934034,
				'z': 0.6032783441990457
			},
			'orthogVtr': {
				'x': 0.9986651211458526,
				'y': - 0.051652452088349114,
				'z': 3.8163916471489756e-17
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 76.55083333333333,
		'latitude': - 22.34861111111111,
		'magnitude': 3.19,
		'b_v': 1.46,
		'letter': 'epsilon',
		'constell': 'Lep',
		'desigNo': '2',
		'bsNo': '1654',
		'serialNo': 210,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8703726649297905,
				'y': - 0.49239356630952735,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.44291979879216536,
				'y': - 0.7829210452814245,
				'z': 0.43687147846174323
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8703726649297905,
				'y': - 0.49239356630952735,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.44291979879216536,
				'y': - 0.7829210452814245,
				'z': 0.43687147846174323
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 254.62416666666667,
		'latitude': 9.34888888888889,
		'magnitude': 3.19,
		'b_v': 1.16,
		'letter': 'kappa',
		'constell': 'Oph',
		'desigNo': '27',
		'bsNo': '6299',
		'serialNo': 211,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.8082699190321311,
				'y': - 0.5018586418891398,
				'z': 0.30795720733403964
			},
			'orthogVtr': {
				'x': - 0.5274947776229165,
				'y': - 0.8495582732105845,
				'z': 0
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5274947776229164,
				'y': 0.8495582732105844,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8082699190321311,
				'y': - 0.5018586418891398,
				'z': 0.30795720733403964
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 355.0204166666667,
		'latitude': 77.73,
		'magnitude': 3.21,
		'b_v': 1.03,
		'letter': 'gamma',
		'constell': 'Cep',
		'desigNo': '35',
		'bsNo': '8974',
		'main': true,
		'serialNo': 212,
		'letterLabel': {
			'vtr': {
				'x': - 0.6883098487835725,
				'y': 0.16247982676182454,
				'z': - 0.7069864623618923
			},
			'orthogVtr': {
				'x': 0.6938339898464037,
				'y': - 0.13698370914395966,
				'z': - 0.7069864623618927
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9773232808704614,
				'y': - 0.21175269695708118,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.003906157605759294,
				'y': - 0.01802847766152202,
				'z': 0.999829843486364
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 318.42041666666665,
		'latitude': 30.299444444444447,
		'magnitude': 3.21,
		'b_v': 0.99,
		'letter': 'zeta',
		'constell': 'Cyg',
		'desigNo': '64',
		'bsNo': '8115',
		'main': false,
		'serialNo': 213,
		'letterLabel': {
			'vtr': {
				'x': - 0.6156033238617082,
				'y': 0.7880561830544931,
				'z': 1.0036623637476393e-16
			},
			'orthogVtr': {
				'x': 0.4515594082305146,
				'y': 0.35274321628983246,
				'z': - 0.8195525146078266
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 230.63166666666666,
		'latitude': - 40.709722222222226,
		'magnitude': 3.22,
		'b_v': - 0.23,
		'letter': 'delta',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5695',
		'serialNo': 214,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8150483709242828,
				'y': 0.08604435412916817,
				'z': - 0.5729681685540368
			},
			'orthogVtr': {
				'x': - 0.3232819484584776,
				'y': 0.753124332115703,
				'z': 0.5729681685540364
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8150483709242828,
				'y': 0.08604435412916817,
				'z': - 0.5729681685540368
			},
			'orthogVtr': {
				'x': - 0.3232819484584776,
				'y': 0.753124332115703,
				'z': 0.5729681685540364
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 275.5541666666667,
		'latitude': - 2.8930555555555557,
		'magnitude': 3.23,
		'b_v': 0.94,
		'letter': 'eta',
		'constell': 'Ser',
		'desigNo': '58',
		'bsNo': '6869',
		'serialNo': 215,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.4628458050143839,
				'y': - 0.886438808255024,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8811526260062684,
				'y': 0.4600856739646227,
				'z': 0.10904688117858437
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4628458050143839,
				'y': - 0.886438808255024,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8811526260062684,
				'y': 0.4600856739646227,
				'z': 0.10904688117858437
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 244.81208333333333,
		'latitude': - 4.733888888888889,
		'magnitude': 3.23,
		'b_v': 0.97,
		'letter': 'epsilon',
		'constell': 'Oph',
		'desigNo': '2',
		'bsNo': '6075',
		'serialNo': 216,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.744752632775604,
				'y': 0.5347735252311,
				'z': 0.39920019123956924
			},
			'orthogVtr': {
				'x': 0.5152199540458122,
				'y': - 0.8409556525460888,
				'z': 0.16535413331336274
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.744752632775604,
				'y': 0.5347735252311,
				'z': 0.39920019123956924
			},
			'orthogVtr': {
				'x': 0.5152199540458122,
				'y': - 0.8409556525460888,
				'z': 0.16535413331336274
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 322.22,
		'latitude': 70.63777777777779,
		'magnitude': 3.23,
		'b_v': - 0.2,
		'letter': 'beta',
		'constell': 'Cep',
		'desigNo': '8',
		'bsNo': '8238',
		'main': true,
		'serialNo': 217,
		'letterLabel': {
			'vtr': {
				'x': 0.8693803821932488,
				'y': - 0.3221376647298147,
				'z': 0.37470665329020036
			},
			'orthogVtr': {
				'x': - 0.4189435691661548,
				'y': - 0.07839344569311928,
				'z': 0.9046218842846347
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9635255040909679,
				'y': - 0.2676165222220897,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.05435592014125108,
				'y': - 0.19570284719178796,
				'z': 0.9791556717634973
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 102.0925,
		'latitude': - 61.96055555555556,
		'magnitude': 3.24,
		'b_v': 0.23,
		'letter': 'alpha',
		'constell': 'Pic',
		'desigNo': '',
		'bsNo': '2550',
		'serialNo': 218,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9938332297314241,
				'y': 0.11088512741394264,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.050968188904084444,
				'y': - 0.45681401080068,
				'z': 0.8881008970021559
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9938332297314241,
				'y': 0.11088512741394264,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.050968188904084444,
				'y': - 0.45681401080068,
				'z': 0.8881008970021559
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 303.0516666666667,
		'latitude': - 0.7683333333333334,
		'magnitude': 3.24,
		'b_v': - 0.07,
		'letter': 'theta',
		'constell': 'Aql',
		'desigNo': '65',
		'bsNo': '7710',
		'serialNo': 219,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.024581625738396215,
				'y': - 0.999697826183521,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8378504815488065,
				'y': 0.020601952332731106,
				'z': 0.545510889101687
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.024581625738396215,
				'y': - 0.999697826183521,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8378504815488065,
				'y': 0.020601952332731106,
				'z': 0.545510889101687
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 226.27458333333334,
		'latitude': - 25.349722222222223,
		'magnitude': 3.25,
		'b_v': 1.67,
		'letter': 'sigma',
		'constell': 'Lib',
		'desigNo': '20',
		'bsNo': '5603',
		'serialNo': 220,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.3161777758362696,
				'y': 0.9033525357057312,
				'z': 0.2898030543338963
			},
			'orthogVtr': {
				'x': 0.7140353219065958,
				'y': 0.025463389721718743,
				'z': 0.6996464641900393
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.565359663547199,
				'y': 0.8248445010023392,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5386866229050283,
				'y': 0.3692231535918307,
				'z': 0.7572918758014503
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 211.84333333333333,
		'latitude': - 26.765833333333333,
		'magnitude': 3.25,
		'b_v': 1.09,
		'letter': 'pi',
		'constell': 'Hya',
		'desigNo': '49',
		'bsNo': '5287',
		'serialNo': 221,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.1788427227266115,
				'y': 0.551244251224391,
				'z': 0.8149509531375448
			},
			'orthogVtr': {
				'x': 0.6266831261142367,
				'y': - 0.7023667009452891,
				'z': 0.33756373745845164
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.510539566600595,
				'y': 0.8598542614509022,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.40505038077238803,
				'y': 0.2404991812240369,
				'z': 0.8820965552969309
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 112.44666666666667,
		'latitude': - 43.337500000000006,
		'magnitude': 3.25,
		'b_v': 1.51,
		'letter': 'sigma',
		'constell': 'Pup',
		'desigNo': '',
		'bsNo': '2878',
		'serialNo': 222,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9269828614399094,
				'y': 0.3751036851280961,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2521515640295446,
				'y': - 0.6231348493972663,
				'z': 0.7403529889344009
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9269828614399094,
				'y': 0.3751036851280961,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.25215156402954453,
				'y': - 0.6231348493972662,
				'z': 0.7403529889344008
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 284.89958333333334,
		'latitude': 32.714444444444446,
		'magnitude': 3.25,
		'b_v': - 0.05,
		'letter': 'gamma',
		'constell': 'Lyr',
		'desigNo': '14',
		'bsNo': '7178',
		'main': true,
		'serialNo': 223,
		'letterLabel': {
			'vtr': {
				'x': 0.9283830139420652,
				'y': - 0.37162478311308483,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.30216284180374847,
				'y': - 0.754855064899428,
				'z': 0.5821438379204606
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9283830139420652,
				'y': - 0.37162478311308483,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.30216284180374847,
				'y': - 0.754855064899428,
				'z': 0.5821438379204606
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 56.74666666666667,
		'latitude': - 74.185,
		'magnitude': 3.26,
		'b_v': 1.59,
		'letter': 'gamma',
		'constell': 'Hyi',
		'desigNo': '',
		'bsNo': '1208',
		'serialNo': 224,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.03497901682726867,
				'y': - 0.2252058819304588,
				'z': 0.973683099948706
			},
			'orthogVtr': {
				'x': 0.988151769096239,
				'y': 0.15347990497773006,
				'z': 6.245004513516506e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.988151769096239,
				'y': - 0.1534799049777301,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.034979016827268734,
				'y': - 0.2252058819304588,
				'z': 0.973683099948706
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 10.067083333333333,
		'latitude': 30.956666666666667,
		'magnitude': 3.27,
		'b_v': 1.27,
		'letter': 'delta',
		'constell': 'And',
		'desigNo': '31',
		'bsNo': '165',
		'serialNo': 225,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.128016600926541,
				'y': 0.0779891577310482,
				'z': 0.988700885588567
			},
			'orthogVtr': {
				'x': - 0.5202682141081989,
				'y': 0.8540029188408349,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5202682141081988,
				'y': - 0.8540029188408347,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.12801660092654096,
				'y': 0.07798915773104825,
				'z': 0.988700885588567
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 260.77125,
		'latitude': - 25.015555555555554,
		'magnitude': 3.27,
		'b_v': - 0.19,
		'letter': 'theta',
		'constell': 'Oph',
		'desigNo': '42',
		'bsNo': '6453',
		'serialNo': 226,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.46314287371017904,
				'y': - 0.8279679128159715,
				'z': - 0.3161768711949713
			},
			'orthogVtr': {
				'x': - 0.8742867213010118,
				'y': - 0.3683136096834948,
				'z': - 0.3161768711949714
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9457055359919909,
				'y': 0.3250246747465513,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.29072260267460637,
				'y': 0.8458987767675399,
				'z': 0.4471416193526196
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 343.89416666666665,
		'latitude': - 15.727500000000001,
		'magnitude': 3.27,
		'b_v': 0.07,
		'letter': 'delta',
		'constell': 'Aqr',
		'desigNo': '76',
		'bsNo': '8709',
		'serialNo': 227,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.3443799984514055,
				'y': 0.29784246522321695,
				'z': - 0.8903326808425978
			},
			'orthogVtr': {
				'x': - 0.16180390787131474,
				'y': - 0.9153223482929049,
				'z': - 0.36878787142900077
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2812758386079178,
				'y': - 0.9596269601336826,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.25624595714124254,
				'y': 0.0751081404327687,
				'z': 0.9636891494094454
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 153.53791666666666,
		'latitude': - 70.125,
		'magnitude': 3.29,
		'b_v': - 0.07,
		'letter': 'omega',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '4037',
		'serialNo': 228,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9514173777908791,
				'y': 0.307904162423192,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.04664506487137691,
				'y': - 0.14413226816276437,
				'z': 0.9884584600262176
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9514173777908791,
				'y': 0.307904162423192,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.046645064871376915,
				'y': - 0.1441322681627644,
				'z': 0.9884584600262178
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 78.42958333333333,
		'latitude': - 16.185833333333335,
		'magnitude': 3.29,
		'b_v': - 0.11,
		'letter': 'mu',
		'constell': 'Lep',
		'desigNo': '5',
		'bsNo': '1702',
		'serialNo': 229,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8226909631913988,
				'y': - 0.5684888557247261,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5348610641892795,
				'y': - 0.7740263676945748,
				'z': 0.33883155716056623
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8226909631913988,
				'y': - 0.5684888557247261,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5348610641892796,
				'y': - 0.774026367694575,
				'z': 0.3388315571605663
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 231.33041666666668,
		'latitude': 58.905277777777776,
		'magnitude': 3.29,
		'b_v': 1.17,
		'letter': 'iota',
		'constell': 'Dra',
		'desigNo': '12',
		'bsNo': '5744',
		'main': true,
		'serialNo': 230,
		'letterLabel': {
			'vtr': {
				'x': 0.9357612687353941,
				'y': 0.35263415593887854,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.14219200941455398,
				'y': - 0.377325261586007,
				'z': 0.9150994915459755
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9357612687353941,
				'y': 0.35263415593887854,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.14219200941455398,
				'y': - 0.377325261586007,
				'z': 0.9150994915459755
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 68.59416666666667,
		'latitude': - 55.009166666666665,
		'magnitude': 3.3,
		'b_v': - 0.08,
		'letter': 'alpha',
		'constell': 'Dor',
		'desigNo': '',
		'bsNo': '1465',
		'serialNo': 231,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9688829381427634,
				'y': - 0.2475193975749102,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.13214772159320487,
				'y': - 0.5172753086042359,
				'z': 0.8455549862582077
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9688829381427634,
				'y': - 0.2475193975749102,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.13214772159320484,
				'y': - 0.5172753086042358,
				'z': 0.8455549862582075
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 158.1625,
		'latitude': - 61.775555555555556,
		'magnitude': 3.3,
		'b_v': - 0.09,
		'letter': 'PP',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '4140',
		'serialNo': 232,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.4150025273843415,
				'y': 0.02518508245295878,
				'z': 0.9094716124687162
			},
			'orthogVtr': {
				'x': 0.7969065552989067,
				'y': - 0.4722556425323919,
				'z': 0.3767154764778699
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8950602473843606,
				'y': 0.4459452360461395,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.07844940513482208,
				'y': - 0.1574564280351788,
				'z': 0.9844049797234852
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 261.71791666666667,
		'latitude': - 56.39222222222222,
		'magnitude': 3.31,
		'b_v': - 0.15,
		'letter': 'gamma',
		'constell': 'Ara',
		'desigNo': '',
		'bsNo': '6462',
		'serialNo': 233,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9954488903121198,
				'y': - 0.0952969400157699,
				'z': 1.0246054160623947e-16
			},
			'orthogVtr': {
				'x': - 0.052197187956318565,
				'y': - 0.5452392576291766,
				'z': - 0.8366538146147647
			},
			'minZoom': 2.3
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9954488903121198,
				'y': - 0.0952969400157699,
				'z': 1.0246054160623947e-16
			},
			'orthogVtr': {
				'x': - 0.052197187956318565,
				'y': - 0.5452392576291766,
				'z': - 0.8366538146147647
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 93.98375,
		'latitude': 22.50027777777778,
		'magnitude': 3.31,
		'b_v': 1.6,
		'letter': 'eta',
		'constell': 'Gem',
		'desigNo': '7',
		'bsNo': '2216',
		'serialNo': 234,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.15245052350259125,
				'y': 0.9089494367799144,
				'z': 0.38803319350445054
			},
			'orthogVtr': {
				'x': - 0.9862246783549299,
				'y': - 0.16541125658102848,
				'z': 1.3877787807814457e-17
			},
			'minZoom': 1.4
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9862246783549301,
				'y': 0.16541125658102857,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1524505235025913,
				'y': 0.9089494367799144,
				'z': 0.38803319350445054
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 287.0079166666667,
		'latitude': - 27.643333333333334,
		'magnitude': 3.32,
		'b_v': 1.17,
		'letter': 'tau',
		'constell': 'Sgr',
		'desigNo': '40',
		'bsNo': '7234',
		'serialNo': 235,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6485478136791087,
				'y': 0.7335042093178138,
				'z': 0.2033649632682509
			},
			'orthogVtr': {
				'x': 0.7157128983477374,
				'y': - 0.4966960737949632,
				'z': - 0.4909664524337175
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6485478136791087,
				'y': 0.7335042093178138,
				'z': 0.2033649632682509
			},
			'orthogVtr': {
				'x': 0.7157128983477374,
				'y': - 0.4966960737949632,
				'z': - 0.4909664524337175
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 16.715416666666666,
		'latitude': - 46.625,
		'magnitude': 3.32,
		'b_v': 0.89,
		'letter': 'beta',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '322',
		'serialNo': 236,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6343224628247836,
				'y': 0.675945514731066,
				'z': - 0.3751435382235117
			},
			'orthogVtr': {
				'x': - 0.4062001927724928,
				'y': - 0.12145479543132734,
				'z': - 0.9056766178158319
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7414836244135077,
				'y': - 0.6709709641456986,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.13253534690458,
				'y': - 0.14646355004472297,
				'z': 0.9802973071110517
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 46.57625,
		'latitude': 38.90694444444444,
		'magnitude': 3.32,
		'b_v': 1.53,
		'letter': 'rho',
		'constell': 'Per',
		'desigNo': '25',
		'bsNo': '921',
		'serialNo': 237,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6298991654857571,
				'y': - 0.14939154489755782,
				'z': - 0.7621740008905237
			},
			'orthogVtr': {
				'x': 0.5631213383426138,
				'y': - 0.7636924088192423,
				'z': - 0.31570280805701895
			},
			'minZoom': 1.3
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7613082535070996,
				'y': - 0.648390116474619,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3664537399432559,
				'y': 0.43027222293920603,
				'z': 0.8249711938295512
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 184.07125,
		'latitude': 56.93555555555555,
		'magnitude': 3.32,
		'b_v': 0.08,
		'letter': 'delta',
		'constell': 'UMa',
		'desigNo': '69',
		'bsNo': '4660',
		'serialNo': 238,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5781244382804397,
				'y': 0.4080714648928583,
				'z': - 0.7065761200345813
			},
			'orthogVtr': {
				'x': 0.6079578837698748,
				'y': 0.36212898000426996,
				'z': 0.706576120034581
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.838686852967264,
				'y': 0.5446139574596552,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.021095431611738623,
				'y': - 0.03248624260928137,
				'z': 0.9992495318018646
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 258.3525,
		'latitude': - 43.260555555555555,
		'magnitude': 3.32,
		'b_v': 0.44,
		'letter': 'eta',
		'constell': 'Sco',
		'desigNo': '',
		'bsNo': '6380',
		'serialNo': 239,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.149613348275407,
				'y': - 0.6973806648319034,
				'z': - 0.7009108747454517
			},
			'orthogVtr': {
				'x': - 0.9777522229870097,
				'y': 0.20976317704487757,
				'z': - 9.71445146547012e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.149613348275407,
				'y': - 0.6973806648319034,
				'z': - 0.7009108747454517
			},
			'orthogVtr': {
				'x': - 0.9777522229870097,
				'y': 0.20976317704487757,
				'z': - 9.71445146547012e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 269.9975,
		'latitude': - 9.774444444444445,
		'magnitude': 3.32,
		'b_v': 0.99,
		'letter': 'nu',
		'constell': 'Oph',
		'desigNo': '64',
		'bsNo': '6698',
		'serialNo': 240,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9999999679238719,
				'y': 0.00025328295479456347,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0002496062279528868,
				'y': 0.9854836862154415,
				'z': 0.16976996760309684
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9999999679238719,
				'y': 0.00025328295479456347,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0002496062279528868,
				'y': 0.9854836862154415,
				'z': 0.16976996760309684
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 63.663333333333334,
		'latitude': - 62.430277777777775,
		'magnitude': 3.33,
		'b_v': 0.92,
		'letter': 'alpha',
		'constell': 'Ret',
		'desigNo': '',
		'bsNo': '1336',
		'serialNo': 241,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.09360042866041228,
				'y': 0.40408853676070033,
				'z': - 0.9099183557952787
			},
			'orthogVtr': {
				'x': - 0.9742063968645328,
				'y': - 0.2256588050757704,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9742063968645328,
				'y': - 0.22565880507577046,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.09360042866041246,
				'y': - 0.4040885367607003,
				'z': 0.9099183557952787
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 168.78916666666666,
		'latitude': 15.33361111111111,
		'magnitude': 3.33,
		'b_v': 0,
		'letter': 'theta',
		'constell': 'Leo',
		'desigNo': '70',
		'bsNo': '4359',
		'serialNo': 242,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.2692133903584893,
				'y': 0.9630805524210775,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.18057659840833695,
				'y': 0.050477229713238925,
				'z': 0.9822648020710867
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.2692133903584893,
				'y': 0.9630805524210775,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.18057659840833695,
				'y': 0.050477229713238925,
				'z': 0.9822648020710867
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 117.5075,
		'latitude': - 24.904722222222222,
		'magnitude': 3.34,
		'b_v': 1.22,
		'letter': 'xi',
		'constell': 'Pup',
		'desigNo': '7',
		'bsNo': '3045',
		'serialNo': 243,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7954759864015306,
				'y': 0.2570282079834917,
				'z': - 0.5487754143174663
			},
			'orthogVtr': {
				'x': - 0.43786718900807065,
				'y': 0.8698289423723948,
				'z': - 0.2273102193072093
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.10012105304266478,
				'y': - 0.9019775934895659,
				'z': 0.42001451829716463
			},
			'orthogVtr': {
				'x': 0.9024885012502627,
				'y': - 0.09540602460356136,
				'z': - 0.4200145182971645
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 28.918333333333333,
		'latitude': 63.75527777777778,
		'magnitude': 3.35,
		'b_v': - 0.15,
		'letter': 'epsilon',
		'constell': 'Cas',
		'desigNo': '45',
		'bsNo': '542',
		'main': true,
		'serialNo': 244,
		'letterLabel': {
			'vtr': {
				'x': 0.9181503392342086,
				'y': - 0.39623219778825075,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.084728022201145,
				'y': 0.19633200623488456,
				'z': 0.9768699532597304
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9181503392342086,
				'y': - 0.39623219778825075,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.084728022201145,
				'y': 0.19633200623488456,
				'z': 0.9768699532597304
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 101.56791666666666,
		'latitude': 12.875277777777779,
		'magnitude': 3.35,
		'b_v': 0.44,
		'letter': 'xi',
		'constell': 'Gem',
		'desigNo': '31',
		'bsNo': '2484',
		'serialNo': 245,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8695690654892492,
				'y': 0.4109127624135784,
				'z': 0.2738619032099865
			},
			'orthogVtr': {
				'x': - 0.4534691396304802,
				'y': - 0.8840235941849747,
				'z': - 0.11343731452688427
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8695690654892492,
				'y': 0.4109127624135784,
				'z': 0.2738619032099865
			},
			'orthogVtr': {
				'x': - 0.4534691396304802,
				'y': - 0.8840235941849747,
				'z': - 0.11343731452688427
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 81.33958333333334,
		'latitude': - 2.3822222222222225,
		'magnitude': 3.35,
		'b_v': - 0.24,
		'letter': 'eta',
		'constell': 'Ori',
		'desigNo': '28',
		'bsNo': '1788',
		'serialNo': 246,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7776935440774319,
				'y': - 0.6118809454759537,
				'z': 0.14420284346619677
			},
			'orthogVtr': {
				'x': 0.6103754818331015,
				'y': 0.7898569527924174,
				'z': 0.05973077349646316
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9520757323586904,
				'y': - 0.2630391120868552,
				'z': 0.1560840330277964
			},
			'orthogVtr': {
				'x': 0.2663029800365943,
				'y': 0.9638893727101825,
				'z': 0
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 127.92625,
		'latitude': 60.658055555555556,
		'magnitude': 3.35,
		'b_v': 0.86,
		'letter': 'omicron',
		'constell': 'UMa',
		'desigNo': '1',
		'bsNo': '3323',
		'serialNo': 247,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.94517241676369,
				'y': 0.3265717418716531,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.12622964939846382,
				'y': 0.3653371296162826,
				'z': 0.9222769959922434
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.94517241676369,
				'y': 0.3265717418716531,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.12622964939846382,
				'y': 0.3653371296162826,
				'z': 0.9222769959922434
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 291.595,
		'latitude': 3.1508333333333334,
		'magnitude': 3.36,
		'b_v': 0.32,
		'letter': 'delta',
		'constell': 'Aql',
		'desigNo': '30',
		'bsNo': '7377',
		'serialNo': 248,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.14792364816408626,
				'y': - 0.9889987837777291,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.9181894515652984,
				'y': - 0.13733276077703002,
				'z': 0.3715748159544399
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.14792364816408626,
				'y': - 0.9889987837777291,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.9181894515652984,
				'y': - 0.13733276077703002,
				'z': 0.3715748159544399
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 230.96916666666667,
		'latitude': - 44.75111111111111,
		'magnitude': 3.37,
		'b_v': - 0.19,
		'letter': 'epsilon',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5708',
		'serialNo': 249,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6666421626498316,
				'y': 0.6735804196009348,
				'z': 0.3191827772731232
			},
			'orthogVtr': {
				'x': 0.596305521033921,
				'y': 0.22501843095022928,
				'z': 0.7705753897686851
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8440932931087537,
				'y': - 0.5361963376682273,
				'z': 1.0214347773424837e-16
			},
			'orthogVtr': {
				'x': - 0.29580155504459416,
				'y': - 0.4656579897395242,
				'z': - 0.834064791622896
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 203.89666666666668,
		'latitude': - 0.6847222222222222,
		'magnitude': 3.38,
		'b_v': 0.11,
		'letter': 'zeta',
		'constell': 'Vir',
		'desigNo': '79',
		'bsNo': '5107',
		'serialNo': 250,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.40502486823725115,
				'y': 0.005294392226433619,
				'z': 0.9142903398375978
			},
			'orthogVtr': {
				'x': 0.013070654100528614,
				'y': - 0.999914575352007,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.013070654100528585,
				'y': 0.9999145753520069,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.40502486823725115,
				'y': 0.005294392226433557,
				'z': 0.9142903398375978
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 131.925,
		'latitude': 6.35361111111111,
		'magnitude': 3.38,
		'b_v': 0.69,
		'letter': 'epsilon',
		'constell': 'Hya',
		'desigNo': '11',
		'bsNo': '3482',
		'serialNo': 251,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.16438272402755463,
				'y': 0.986396634240649,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7293911789406117,
				'y': 0.1215528365708877,
				'z': 0.6732112714484182
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.16438272402755463,
				'y': 0.986396634240649,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7293911789406117,
				'y': 0.1215528365708877,
				'z': 0.6732112714484182
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 154.4175,
		'latitude': - 61.419999999999995,
		'magnitude': 3.39,
		'b_v': 1.54,
		'letter': 'v337',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '4050',
		'serialNo': 252,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.2592980585046579,
				'y': 0.34004977299398265,
				'z': - 0.9039528022759019
			},
			'orthogVtr': {
				'x': - 0.8640508330112001,
				'y': 0.3364798651902362,
				'z': 0.37442951044784356
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7943276188292541,
				'y': 0.4783786948337425,
				'z': - 0.374429510447844
			},
			'orthogVtr': {
				'x': - 0.4276247877949556,
				'y': - 0.002524306016239486,
				'z': 0.9039528022759016
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 194.12125,
		'latitude': 3.3027777777777776,
		'magnitude': 3.39,
		'b_v': 1.57,
		'letter': 'delta',
		'constell': 'Vir',
		'desigNo': '43',
		'bsNo': '4910',
		'serialNo': 253,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.05940139263923609,
				'y': 0.9982341782129679,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.2431393673082906,
				'y': - 0.014468365578696822,
				'z': 0.969883454061572
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.05940139263923609,
				'y': 0.9982341782129679,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.2431393673082906,
				'y': - 0.014468365578696822,
				'z': 0.969883454061572
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 332.86583333333334,
		'latitude': 58.28805555555555,
		'magnitude': 3.39,
		'b_v': 1.56,
		'letter': 'zeta',
		'constell': 'Cep',
		'desigNo': '21',
		'bsNo': '8465',
		'main': true,
		'serialNo': 254,
		'letterLabel': {
			'vtr': {
				'x': - 0.44205123840195554,
				'y': - 0.009683659777845105,
				'z': 0.8969375281259026
			},
			'orthogVtr': {
				'x': - 0.765347661001011,
				'y': 0.5255598029691969,
				'z': - 0.3715236887511481
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.11551622161637395,
				'y': - 0.21006956438192648,
				'z': 0.9708381845930167
			},
			'orthogVtr': {
				'x': - 0.8762547244471198,
				'y': 0.4818481689122641,
				'z': 6.938893903907228e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 84.02583333333334,
		'latitude': 9.944444444444445,
		'magnitude': 3.39,
		'b_v': - 0.16,
		'letter': 'lambda',
		'constell': 'Ori',
		'desigNo': '39',
		'bsNo': '1879',
		'serialNo': 255,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7910680268289383,
				'y': 0.5829111463233503,
				'z': 0.1855423736534805
			},
			'orthogVtr': {
				'x': - 0.6030769292877635,
				'y': 0.7939720739983039,
				'z': 0.07685416756216809
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7910680268289383,
				'y': 0.5829111463233503,
				'z': 0.1855423736534805
			},
			'orthogVtr': {
				'x': - 0.6030769292877635,
				'y': 0.7939720739983039,
				'z': 0.07685416756216809
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 67.41583333333334,
		'latitude': 15.908333333333333,
		'magnitude': 3.4,
		'b_v': 0.18,
		'letter': 'theta^2',
		'constell': 'Tau',
		'desigNo': '78',
		'bsNo': '1412',
		'serialNo': 256,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.43070206533200317,
				'y': - 0.7962022875388951,
				'z': - 0.4249207552433481
			},
			'orthogVtr': {
				'x': 0.8234619614304957,
				'y': - 0.539380759037644,
				'z': 0.17600793975561335
			},
			'minZoom': 1.9
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.08279157294826595,
				'y': - 0.9420070774160644,
				'z': - 0.32522026619938144
			},
			'orthogVtr': {
				'x': 0.9256021966552176,
				'y': - 0.1936294192529615,
				'z': 0.3252202661993812
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 22.280833333333334,
		'latitude': - 43.22916666666667,
		'magnitude': 3.41,
		'b_v': 1.54,
		'letter': 'gamma',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '429',
		'serialNo': 257,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7126511297413718,
				'y': - 0.7015186150618861,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.19379721476907238,
				'y': - 0.1968726147541032,
				'z': 0.9610847065205192
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7126511297413718,
				'y': - 0.7015186150618861,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.19379721476907238,
				'y': - 0.1968726147541032,
				'z': 0.9610847065205192
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 228.38791666666665,
		'latitude': - 52.16444444444444,
		'magnitude': 3.41,
		'b_v': 0.92,
		'letter': 'zeta',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5649',
		'serialNo': 258,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.4797880751864715,
				'y': - 0.6123443619492126,
				'z': - 0.6283611901588712
			},
			'orthogVtr': {
				'x': - 0.777091767328316,
				'y': 0.0359249196614497,
				'z': - 0.6283611901588714
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7770917673283159,
				'y': - 0.03592491966144967,
				'z': 0.6283611901588713
			},
			'orthogVtr': {
				'x': 0.4797880751864714,
				'y': - 0.6123443619492124,
				'z': - 0.628361190158871
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 207.64041666666665,
		'latitude': - 41.774166666666666,
		'magnitude': 3.41,
		'b_v': - 0.23,
		'letter': 'nu',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5190',
		'serialNo': 259,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.5627678295652254,
				'y': 0.7445642197695203,
				'z': 0.3590494292509752
			},
			'orthogVtr': {
				'x': 0.49680276226478665,
				'y': - 0.04250450381063586,
				'z': 0.8668220016600234
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7100478655630582,
				'y': 0.7041534126945246,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.24362397910883474,
				'y': 0.24566335012744062,
				'z': 0.9382413736386501
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 340.58375,
		'latitude': 10.923055555555555,
		'magnitude': 3.41,
		'b_v': - 0.09,
		'letter': 'zeta',
		'constell': 'Peg',
		'desigNo': '42',
		'bsNo': '8634',
		'serialNo': 260,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.20047038399325018,
				'y': - 0.9796997627546915,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3197797532190443,
				'y': - 0.0654347100593718,
				'z': 0.9452297118429007
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.20047038399325018,
				'y': - 0.9796997627546915,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3197797532190443,
				'y': - 0.0654347100593718,
				'z': 0.9452297118429007
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 60.41291666666667,
		'latitude': 12.538611111111111,
		'magnitude': 3.41,
		'b_v': - 0.1,
		'letter': 'lambda',
		'constell': 'Tau',
		'desigNo': '35',
		'bsNo': '1239',
		'serialNo': 261,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.410696590817477,
				'y': - 0.9117720714580492,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7739723928710116,
				'y': 0.3486264090439346,
				'z': 0.5286079473396628
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.410696590817477,
				'y': - 0.9117720714580492,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7739723928710116,
				'y': 0.3486264090439346,
				'z': 0.5286079473396628
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 311.41083333333336,
		'latitude': 61.907222222222224,
		'magnitude': 3.41,
		'b_v': 0.91,
		'letter': 'eta',
		'constell': 'Cep',
		'desigNo': '3',
		'bsNo': '7957',
		'main': false,
		'serialNo': 262,
		'letterLabel': {
			'vtr': {
				'x': 0.2522201366218794,
				'y': - 0.4350791521780152,
				'z': 0.86434433764704
			},
			'orthogVtr': {
				'x': - 0.9161691113082802,
				'y': 0.18014878723912237,
				'z': 0.3580231472137938
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 28.52125,
		'latitude': 29.66333333333333,
		'magnitude': 3.42,
		'b_v': 0.49,
		'letter': 'alpha',
		'constell': 'Tri',
		'desigNo': '2',
		'bsNo': '544',
		'main': true,
		'serialNo': 263,
		'letterLabel': {
			'vtr': {
				'x': 0.543931189086148,
				'y': - 0.8391298240077807,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.34816296880238656,
				'y': 0.22568223914621538,
				'z': 0.9098626677079673
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.543931189086148,
				'y': - 0.8391298240077807,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.34816296880238656,
				'y': 0.22568223914621538,
				'z': 0.9098626677079673
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 240.32166666666666,
		'latitude': - 38.445277777777775,
		'magnitude': 3.42,
		'b_v': - 0.21,
		'letter': 'eta',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5948',
		'serialNo': 264,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9217144225041796,
				'y': 0.2679639175014833,
				'z': - 0.2804244323611001
			},
			'orthogVtr': {
				'x': 0.00798034949398585,
				'y': 0.7359356388736118,
				'z': 0.6770044678269432
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8484991422362402,
				'y': 0.5291967551151128,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.36009772042408683,
				'y': 0.5773705223014839,
				'z': 0.7327843555389866
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 311.62875,
		'latitude': - 66.13861111111112,
		'magnitude': 3.42,
		'b_v': 0.16,
		'letter': 'beta',
		'constell': 'Pav',
		'desigNo': '',
		'bsNo': '7913',
		'serialNo': 265,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6181472530622879,
				'y': 0.4044840303826976,
				'z': 0.6740078951295132
			},
			'orthogVtr': {
				'x': 0.7387014953029709,
				'y': - 0.005784301188369673,
				'z': - 0.6740078951295132
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6181472530622879,
				'y': 0.4044840303826976,
				'z': 0.6740078951295132
			},
			'orthogVtr': {
				'x': 0.7387014953029709,
				'y': - 0.005784301188369673,
				'z': - 0.6740078951295132
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 266.78625,
		'latitude': 27.711388888888887,
		'magnitude': 3.42,
		'b_v': 0.75,
		'letter': 'mu',
		'constell': 'Her',
		'desigNo': '86',
		'bsNo': '6623',
		'serialNo': 266,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.4671877902462965,
				'y': 0.7714007866126169,
				'z': - 0.4320606381727202
			},
			'orthogVtr': {
				'x': 0.8827640315715609,
				'y': 0.43439504914463456,
				'z': - 0.1789653760987156
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.467187790246296,
				'y': - 0.7714007866126172,
				'z': 0.43206063817272033
			},
			'orthogVtr': {
				'x': - 0.8827640315715612,
				'y': - 0.4343950491446341,
				'z': 0.17896537609871538
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 154.415,
		'latitude': 23.329444444444444,
		'magnitude': 3.43,
		'b_v': 0.31,
		'letter': 'zeta',
		'constell': 'Leo',
		'desigNo': '36',
		'bsNo': '4031',
		'serialNo': 267,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.43138394024746884,
				'y': 0.9021684410887848,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.35774848913096713,
				'y': 0.17106223830291095,
				'z': 0.9180161922054035
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.43138394024746884,
				'y': 0.9021684410887848,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.35774848913096713,
				'y': 0.17106223830291095,
				'z': 0.9180161922054035
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 286.7941666666667,
		'latitude': - 4.8549999999999995,
		'magnitude': 3.43,
		'b_v': - 0.1,
		'letter': 'lambda',
		'constell': 'Aql',
		'desigNo': '16',
		'bsNo': '7236',
		'serialNo': 268,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.4477036167652189,
				'y': 0.8686411533920747,
				'z': 0.21218863817138822
			},
			'orthogVtr': {
				'x': 0.8465674288746795,
				'y': 0.48815936967294427,
				'z': - 0.2121886381713882
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2820393063125166,
				'y': - 0.9594028505767296,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.9151878330653757,
				'y': 0.26904124938575047,
				'z': 0.3000800498834546
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 137.85708333333332,
		'latitude': - 59.038888888888884,
		'magnitude': 3.43,
		'b_v': - 0.19,
		'letter': 'v357',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '3659',
		'serialNo': 269,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7904385595150576,
				'y': - 0.4961959090007178,
				'z': 0.3591608323894913
			},
			'orthogVtr': {
				'x': 0.479268730475102,
				'y': 0.13584831194973024,
				'z': - 0.8670909526279195
			},
			'minZoom': 3.3
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9136782096471375,
				'y': - 0.4064383461436699,
				'z': 1.1493708025103786e-16
			},
			'orthogVtr': {
				'x': 0.14029882962967555,
				'y': 0.31539342851847463,
				'z': - 0.9385324840685618
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 154.53625,
		'latitude': 42.82638888888889,
		'magnitude': 3.45,
		'b_v': 0.03,
		'letter': 'lambda',
		'constell': 'UMa',
		'desigNo': '33',
		'bsNo': '4033',
		'serialNo': 270,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.716323355740229,
				'y': 0.6977684788101691,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2200239949201216,
				'y': 0.22587481545928448,
				'z': 0.9489836718303559
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.716323355740229,
				'y': 0.6977684788101691,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2200239949201216,
				'y': 0.22587481545928448,
				'z': 0.9489836718303559
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 12.54375,
		'latitude': 57.9075,
		'magnitude': 3.46,
		'b_v': 0.59,
		'letter': 'eta',
		'constell': 'Cas',
		'desigNo': '24',
		'bsNo': '219',
		'main': false,
		'serialNo': 271,
		'letterLabel': {
			'vtr': {
				'x': - 0.2707287934756614,
				'y': 0.29071811172880413,
				'z': 0.9177085048620022
			},
			'orthogVtr': {
				'x': - 0.8110201249685436,
				'y': 0.4446904382084236,
				'z': - 0.3801273090189766
			},
			'minZoom': 1.5
		}
	},
	{
		'longitude': 229.05208333333334,
		'latitude': 33.250277777777775,
		'magnitude': 3.46,
		'b_v': 0.96,
		'letter': 'delta',
		'constell': 'Boo',
		'desigNo': '49',
		'bsNo': '5681',
		'serialNo': 272,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.707248593857873,
				'y': - 0.7069649400685025,
				'z': 9.494122994285146e-17
			},
			'orthogVtr': {
				'x': - 0.44655415324723463,
				'y': 0.4467333230625232,
				'z': - 0.7752539753417331
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.707248593857873,
				'y': - 0.7069649400685025,
				'z': 9.494122994285146e-17
			},
			'orthogVtr': {
				'x': - 0.44655415324723463,
				'y': 0.4467333230625232,
				'z': - 0.7752539753417331
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 119.30583333333334,
		'latitude': - 53.03,
		'magnitude': 3.46,
		'b_v': - 0.18,
		'letter': 'chi',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '3117',
		'serialNo': 273,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7917077851487904,
				'y': - 0.10349893048795489,
				'z': 0.6020687289028109
			},
			'orthogVtr': {
				'x': 0.5353010293148112,
				'y': - 0.592423880082376,
				'z': 0.6020687289028109
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9383369314015336,
				'y': 0.34572214734950607,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.18130695579225006,
				'y': - 0.49209173853668214,
				'z': 0.8514537618950855
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 17.3675,
		'latitude': - 10.09,
		'magnitude': 3.46,
		'b_v': 1.16,
		'letter': 'eta',
		'constell': 'Cet',
		'desigNo': '31',
		'bsNo': '334',
		'serialNo': 274,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.2798954797526024,
				'y': - 0.887614826743056,
				'z': - 0.3657846904395468
			},
			'orthogVtr': {
				'x': 0.196771126980835,
				'y': - 0.42596557142690994,
				'z': 0.8830823605675964
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.18328865472248354,
				'y': - 0.9830591381244681,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.2889041797019724,
				'y': - 0.0538653844796188,
				'z': 0.955841459294162
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 41.0525,
		'latitude': 3.308611111111111,
		'magnitude': 3.47,
		'b_v': 0.09,
		'letter': 'gamma',
		'constell': 'Cet',
		'desigNo': '86',
		'bsNo': '804',
		'serialNo': 275,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6332255846771432,
				'y': 0.33526277818585426,
				'z': - 0.6975845672557508
			},
			'orthogVtr': {
				'x': - 0.17955647075249967,
				'y': - 0.940355228498018,
				'z': - 0.28894898865949886
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.0764363919474444,
				'y': - 0.9970744595997114,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6537374436766337,
				'y': 0.05011594770529813,
				'z': 0.7550600946419698
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 207.66958333333332,
		'latitude': - 42.56027777777778,
		'magnitude': 3.47,
		'b_v': - 0.17,
		'letter': 'mu',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5193',
		'serialNo': 276,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.23744581387669167,
				'y': - 0.2461936372132908,
				'z': - 0.9396851485833572
			},
			'orthogVtr': {
				'x': - 0.7197788366280715,
				'y': 0.6942034473714027,
				'z': - 1.942890293094024e-16
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.23744581387669167,
				'y': - 0.2461936372132908,
				'z': - 0.9396851485833572
			},
			'orthogVtr': {
				'x': - 0.7197788366280715,
				'y': 0.6942034473714027,
				'z': - 1.942890293094024e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 152.07125,
		'latitude': 16.67666666666667,
		'magnitude': 3.48,
		'b_v': - 0.03,
		'letter': 'eta',
		'constell': 'Leo',
		'desigNo': '30',
		'bsNo': '3975',
		'serialNo': 277,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.4592697215466889,
				'y': - 0.8198204263357602,
				'z': 0.3420026190441809
			},
			'orthogVtr': {
				'x': 0.26968679450938793,
				'y': - 0.49552239244184326,
				'z': - 0.8256673612635799
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4592697215466889,
				'y': - 0.8198204263357602,
				'z': 0.3420026190441809
			},
			'orthogVtr': {
				'x': 0.26968679450938793,
				'y': - 0.49552239244184326,
				'z': - 0.8256673612635799
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 250.87416666666667,
		'latitude': 38.88972222222222,
		'magnitude': 3.48,
		'b_v': 0.92,
		'letter': 'eta',
		'constell': 'Her',
		'desigNo': '44',
		'bsNo': '6220',
		'serialNo': 278,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9618678849766562,
				'y': 0.08695972384240913,
				'z': 0.25932253716132325
			},
			'orthogVtr': {
				'x': - 0.0988593236367606,
				'y': - 0.7734828555012779,
				'z': 0.6260599862438675
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.92648187720046,
				'y': 0.37633938302961534,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.2767567979987039,
				'y': - 0.6813269333484824,
				'z': 0.6776424460255256
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 26.220416666666665,
		'latitude': - 15.845833333333333,
		'magnitude': 3.49,
		'b_v': 0.73,
		'letter': 'tau',
		'constell': 'Cet',
		'desigNo': '52',
		'bsNo': '509',
		'serialNo': 279,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.3016537804244046,
				'y': - 0.9534175353724439,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4052368964483486,
				'y': - 0.12821375446314284,
				'z': 0.9051763866359837
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3016537804244046,
				'y': - 0.9534175353724439,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4052368964483486,
				'y': - 0.12821375446314284,
				'z': 0.9051763866359837
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 225.65125,
		'latitude': 40.32222222222222,
		'magnitude': 3.49,
		'b_v': 0.96,
		'letter': 'beta',
		'constell': 'Boo',
		'desigNo': '42',
		'bsNo': '5602',
		'serialNo': 280,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7718985740158361,
				'y': 0.6357456971402317,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.34661067943149576,
				'y': - 0.4208416830744453,
				'z': 0.8383038319673273
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7718985740158361,
				'y': 0.6357456971402317,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.34661067943149576,
				'y': - 0.4208416830744453,
				'z': 0.8383038319673273
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 169.855,
		'latitude': 32.99861111111111,
		'magnitude': 3.49,
		'b_v': 1.4,
		'letter': 'nu',
		'constell': 'UMa',
		'desigNo': '54',
		'bsNo': '4377',
		'serialNo': 281,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5506603441108046,
				'y': 0.8347294085053972,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.12331096488843242,
				'y': 0.08134667074888435,
				'z': 0.9890283742625166
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5506603441108046,
				'y': 0.8347294085053972,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.12331096488843242,
				'y': 0.08134667074888435,
				'z': 0.9890283742625166
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 342.4008333333333,
		'latitude': - 51.224444444444444,
		'magnitude': 3.49,
		'b_v': 0.08,
		'letter': 'epsilon',
		'constell': 'Gru',
		'desigNo': '',
		'bsNo': '8675',
		'serialNo': 282,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6428240066183927,
				'y': - 0.3235820026880796,
				'z': 0.6943140384951526
			},
			'orthogVtr': {
				'x': 0.4800183709525987,
				'y': 0.5361999435812772,
				'z': 0.6943140384951527
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7939694593840738,
				'y': - 0.60795764454883,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.11512096899466927,
				'y': 0.15034358780750065,
				'z': 0.9819083297858802
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 277.0675,
		'latitude': - 45.956944444444446,
		'magnitude': 3.49,
		'b_v': - 0.18,
		'letter': 'alpha',
		'constell': 'Tel',
		'desigNo': '',
		'bsNo': '6897',
		'serialNo': 283,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9486042463730004,
				'y': - 0.15300241095073758,
				'z': - 0.2770202989067295
			},
			'orthogVtr': {
				'x': - 0.3046859561320161,
				'y': - 0.6781530334317429,
				'z': - 0.6687861626732754
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9929943151633481,
				'y': - 0.11816213460018955,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.08152201024411747,
				'y': 0.6850831952807919,
				'z': 0.7238889261410334
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 105.60416666666667,
		'latitude': - 27.960833333333333,
		'magnitude': 3.49,
		'b_v': 1.73,
		'letter': 'sigma',
		'constell': 'CMa',
		'desigNo': '22',
		'bsNo': '2646',
		'serialNo': 284,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6966195258785095,
				'y': 0.5281062488748272,
				'z': - 0.48561818959359415
			},
			'orthogVtr': {
				'x': - 0.6769579916962698,
				'y': 0.7080019065651734,
				'z': - 0.20114964026473603
			},
			'minZoom': 1.6
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6966195258785091,
				'y': - 0.5281062488748276,
				'z': 0.4856181895935943
			},
			'orthogVtr': {
				'x': 0.6769579916962702,
				'y': - 0.708001906565173,
				'z': 0.20114964026473572
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 342.57708333333335,
		'latitude': 66.29277777777777,
		'magnitude': 3.5,
		'b_v': 1.05,
		'letter': 'iota',
		'constell': 'Cep',
		'desigNo': '32',
		'bsNo': '8694',
		'main': true,
		'serialNo': 285,
		'letterLabel': {
			'vtr': {
				'x': - 0.6850737631694879,
				'y': 0.19473166864898794,
				'z': 0.7019640419864663
			},
			'orthogVtr': {
				'x': - 0.6192835331544644,
				'y': 0.35175899323506454,
				'z': - 0.7019640419864663
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9223198893208177,
				'y': - 0.3864272528733383,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.046520717779445844,
				'y': - 0.11103508604639585,
				'z': 0.9927270684754974
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 102.62375,
		'latitude': - 32.52972222222222,
		'magnitude': 3.5,
		'b_v': - 0.12,
		'letter': 'kappa',
		'constell': 'CMa',
		'desigNo': '13',
		'bsNo': '2538',
		'serialNo': 286,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6084127276996036,
				'y': - 0.5950123900762336,
				'z': 0.5251611261592922
			},
			'orthogVtr': {
				'x': 0.7719339800410463,
				'y': - 0.597326648609867,
				'z': 0.21752886088630685
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6084127276996036,
				'y': - 0.5950123900762336,
				'z': 0.5251611261592922
			},
			'orthogVtr': {
				'x': 0.7719339800410463,
				'y': - 0.597326648609867,
				'z': 0.21752886088630685
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 110.29166666666667,
		'latitude': 21.948611111111113,
		'magnitude': 3.5,
		'b_v': 0.37,
		'letter': 'delta',
		'constell': 'Gem',
		'desigNo': '55',
		'bsNo': '2777',
		'serialNo': 287,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8143318599900833,
				'y': 0.35958446756621787,
				'z': 0.45559042185960336
			},
			'orthogVtr': {
				'x': - 0.4831112788083999,
				'y': - 0.8549803358186183,
				'z': - 0.18871173162152746
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.757967933681687,
				'y': 0.6522918146890344,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5674658557279985,
				'y': 0.6593995393091232,
				'z': 0.4931275191487561
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 299.88375,
		'latitude': 19.540555555555557,
		'magnitude': 3.51,
		'b_v': 1.57,
		'letter': 'gamma',
		'constell': 'Sge',
		'desigNo': '12',
		'bsNo': '7635',
		'serialNo': 288,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5801859195610145,
				'y': - 0.8144840690542327,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6655157590122989,
				'y': - 0.4740705033964109,
				'z': 0.576494520629431
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5801859195610145,
				'y': - 0.8144840690542327,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6655157590122989,
				'y': - 0.4740705033964109,
				'z': 0.576494520629431
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 342.7125,
		'latitude': 24.694444444444446,
		'magnitude': 3.51,
		'b_v': 0.93,
		'letter': 'mu',
		'constell': 'Peg',
		'desigNo': '48',
		'bsNo': '8684',
		'serialNo': 289,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.4788132197683518,
				'y': 0.5542429803248022,
				'z': 0.6808469867273741
			},
			'orthogVtr': {
				'x': - 0.13480333217709192,
				'y': 0.7199134963995383,
				'z': - 0.6808469867273739
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.43389242492893054,
				'y': - 0.9009646849845405,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.24325172431100184,
				'y': - 0.11714674535912059,
				'z': 0.9628630425307068
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 56.022083333333335,
		'latitude': - 9.705277777777777,
		'magnitude': 3.52,
		'b_v': 0.92,
		'letter': 'delta',
		'constell': 'Eri',
		'desigNo': '23',
		'bsNo': '1136',
		'serialNo': 290,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.028755132404975126,
				'y': 0.9749718546842449,
				'z': - 0.22046093743322484
			},
			'orthogVtr': {
				'x': - 0.8340924436030662,
				'y': - 0.1449503592772234,
				'z': - 0.5322397851247781
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2926270809441977,
				'y': - 0.9562266423281031,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7816050496340461,
				'y': - 0.23918890564353995,
				'z': 0.5760921921043594
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 284.6933333333333,
		'latitude': - 21.08222222222222,
		'magnitude': 3.52,
		'b_v': 1.15,
		'letter': 'xi^2',
		'constell': 'Sgr',
		'desigNo': '37',
		'bsNo': '7150',
		'serialNo': 291,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9414995451515452,
				'y': 0.14449267519043296,
				'z': 0.3044675242053665
			},
			'orthogVtr': {
				'x': 0.2399312632944228,
				'y': 0.9218093705306953,
				'z': 0.30446752420536655
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9414995451515452,
				'y': 0.14449267519043296,
				'z': 0.3044675242053665
			},
			'orthogVtr': {
				'x': 0.2399312632944228,
				'y': 0.9218093705306953,
				'z': 0.30446752420536655
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 332.7708333333333,
		'latitude': 6.2844444444444445,
		'magnitude': 3.52,
		'b_v': 0.09,
		'letter': 'theta',
		'constell': 'Peg',
		'desigNo': '26',
		'bsNo': '8450',
		'serialNo': 292,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.12291186291695332,
				'y': - 0.9924175905103073,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.45135258724679456,
				'y': - 0.05590044741383898,
				'z': 0.8905930507052914
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.12291186291695332,
				'y': - 0.9924175905103073,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.45135258724679456,
				'y': - 0.05590044741383898,
				'z': 0.8905930507052914
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 149.36958333333334,
		'latitude': - 54.651666666666664,
		'magnitude': 3.52,
		'b_v': - 0.07,
		'letter': 'phi',
		'constell': 'Vel',
		'desigNo': '',
		'bsNo': '3940',
		'serialNo': 293,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8535751983013723,
				'y': 0.520969654437543,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.15356525666996443,
				'y': - 0.2516067745937794,
				'z': 0.9555688059592586
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8535751983013723,
				'y': 0.520969654437543,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.15356525666996443,
				'y': - 0.2516067745937794,
				'z': 0.9555688059592586
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 282.6816666666667,
		'latitude': 33.38388888888889,
		'magnitude': 3.52,
		'b_v': 0,
		'letter': 'beta',
		'constell': 'Lyr',
		'desigNo': '10',
		'bsNo': '7106',
		'main': true,
		'serialNo': 294,
		'letterLabel': {
			'vtr': {
				'x': - 0.2574782012432677,
				'y': - 0.7728720760939691,
				'z': 0.579977352901585
			},
			'orthogVtr': {
				'x': - 0.9487369861705047,
				'y': 0.31606665605866713,
				'z': 0
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2574782012432677,
				'y': - 0.7728720760939691,
				'z': 0.579977352901585
			},
			'orthogVtr': {
				'x': - 0.9487369861705047,
				'y': 0.31606665605866713,
				'z': 0
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 145.52083333333334,
		'latitude': 9.811944444444444,
		'magnitude': 3.52,
		'b_v': 0.52,
		'letter': 'omicron',
		'constell': 'Leo',
		'desigNo': '14',
		'bsNo': '3852',
		'serialNo': 295,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.39862200332926945,
				'y': - 0.8603624921943355,
				'z': 0.31761120963673795
			},
			'orthogVtr': {
				'x': 0.42580666690466495,
				'y': - 0.4803489730704579,
				'z': - 0.7667812898667365
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.20532955326954228,
				'y': 0.9786928908263971,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5459401008103643,
				'y': 0.11453811309150004,
				'z': 0.8299580874818971
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 124.36583333333333,
		'latitude': 9.130555555555556,
		'magnitude': 3.53,
		'b_v': 1.48,
		'letter': 'beta',
		'constell': 'Cnc',
		'desigNo': '17',
		'bsNo': '3249',
		'serialNo': 296,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.27384287298409965,
				'y': 0.9617744438878661,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7838377449997025,
				'y': 0.22317954215585561,
				'z': 0.5794732793467565
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.27384287298409965,
				'y': 0.9617744438878661,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7838377449997025,
				'y': 0.22317954215585561,
				'z': 0.5794732793467565
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 67.41041666666666,
		'latitude': 19.217777777777776,
		'magnitude': 3.53,
		'b_v': 1.01,
		'letter': 'epsilon',
		'constell': 'Tau',
		'desigNo': '74',
		'bsNo': '1409',
		'serialNo': 297,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9317106018470058,
				'y': 0.10935630966088133,
				'z': - 0.3463474439681108
			},
			'orthogVtr': {
				'x': 0.018663533864909473,
				'y': - 0.9379206366001496,
				'z': - 0.3463474439681109
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.3393073541436345,
				'y': 0.8246768313430288,
				'z': 0.45252474326832953
			},
			'orthogVtr': {
				'x': - 0.8679305804697071,
				'y': 0.4599587447468497,
				'z': - 0.18744188597114497
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 237.63375,
		'latitude': - 3.4827777777777778,
		'magnitude': 3.54,
		'b_v': - 0.04,
		'letter': 'mu',
		'constell': 'Ser',
		'desigNo': '32',
		'bsNo': '5881',
		'serialNo': 298,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.11296106055121456,
				'y': 0.9935994156596234,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8376872114959949,
				'y': 0.09523559930634372,
				'z': 0.5377827780069065
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.11296106055121456,
				'y': 0.9935994156596234,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8376872114959949,
				'y': 0.09523559930634372,
				'z': 0.5377827780069065
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 173.46666666666667,
		'latitude': - 31.954722222222223,
		'magnitude': 3.54,
		'b_v': 0.95,
		'letter': 'xi',
		'constell': 'Hya',
		'desigNo': '',
		'bsNo': '4450',
		'serialNo': 299,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.531732576737515,
				'y': 0.8469123135461444,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.08176055413686825,
				'y': - 0.05133323654800693,
				'z': 0.9953291468718972
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.531732576737515,
				'y': 0.8469123135461444,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.08176055413686825,
				'y': - 0.05133323654800693,
				'z': 0.9953291468718972
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 264.6475,
		'latitude': - 15.408055555555556,
		'magnitude': 3.54,
		'b_v': 0.26,
		'letter': 'xi',
		'constell': 'Ser',
		'desigNo': '55',
		'bsNo': '6561',
		'serialNo': 300,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9472119091922631,
				'y': 0.32060817064502256,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3077371695422945,
				'y': 0.909185537302854,
				'z': 0.2804986510509767
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9472119091922631,
				'y': 0.32060817064502256,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3077371695422946,
				'y': 0.9091855373028542,
				'z': 0.28049865105097677
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 302.6066666666667,
		'latitude': - 66.13527777777779,
		'magnitude': 3.55,
		'b_v': 0.75,
		'letter': 'delta',
		'constell': 'Pav',
		'desigNo': '',
		'bsNo': '7665',
		'serialNo': 301,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9727400457561689,
				'y': - 0.23189826084359977,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.07903390473776363,
				'y': 0.3315222970246899,
				'z': 0.940131165570728
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9727400457561689,
				'y': - 0.23189826084359977,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.07903390473776363,
				'y': 0.3315222970246899,
				'z': 0.940131165570728
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 215.13291666666666,
		'latitude': - 46.13805555555555,
		'magnitude': 3.55,
		'b_v': - 0.18,
		'letter': 'iota',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5354',
		'serialNo': 302,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7862246748426391,
				'y': - 0.6179407420364725,
				'z': 1.1230688401275854e-16
			},
			'orthogVtr': {
				'x': - 0.2464100779055883,
				'y': - 0.31351498647071885,
				'z': - 0.9170553019119548
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7862246748426391,
				'y': 0.6179407420364725,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.24641007790558844,
				'y': 0.31351498647071885,
				'z': 0.9170553019119551
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 86.9375,
		'latitude': - 14.816666666666666,
		'magnitude': 3.55,
		'b_v': 0.1,
		'letter': 'zeta',
		'constell': 'Lep',
		'desigNo': '14',
		'bsNo': '1998',
		'serialNo': 303,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5579728003752216,
				'y': 0.8090948080538821,
				'z': - 0.18447749353697582
			},
			'orthogVtr': {
				'x': - 0.8282504171295306,
				'y': 0.529121253497791,
				'z': - 0.18447749353697582
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5579728003752216,
				'y': 0.8090948080538821,
				'z': - 0.18447749353697582
			},
			'orthogVtr': {
				'x': - 0.8282504171295306,
				'y': 0.529121253497791,
				'z': - 0.18447749353697582
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 275.185,
		'latitude': 72.74,
		'magnitude': 3.55,
		'b_v': 0.49,
		'letter': 'chi',
		'constell': 'Dra',
		'desigNo': '44',
		'bsNo': '6927',
		'main': true,
		'serialNo': 304,
		'letterLabel': {
			'vtr': {
				'x': - 0.37487022831769223,
				'y': 0.28363438753058823,
				'z': - 0.8826232753169326
			},
			'orthogVtr': {
				'x': 0.9266894395044958,
				'y': 0.08710523255714075,
				'z': - 0.36559453110243634
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9996060318166591,
				'y': 0.028067439422797515,
				'z': 1.1699596440152004e-16
			},
			'orthogVtr': {
				'x': 0.00829376415551328,
				'y': 0.29537773472781087,
				'z': - 0.9553445489995741
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 64.63916666666667,
		'latitude': - 33.75666666666667,
		'magnitude': 3.55,
		'b_v': - 0.11,
		'constell': 'Eri',
		'desigNo': '41',
		'bsNo': '1347',
		'serialNo': 305,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.8419420966707972,
				'y': 0.539567888085996,
				'z': 8.082453474997162e-17
			},
			'orthogVtr': {
				'x': - 0.4053671297507552,
				'y': 0.6325351428055676,
				'z': - 0.6599824113062215
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.622725786092785,
				'y': - 0.7405564477433692,
				'z': 0.2525643344592533
			},
			'orthogVtr': {
				'x': 0.6967076857362108,
				'y': - 0.37790258062543614,
				'z': 0.6097442416232637
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 5.08,
		'latitude': - 8.726944444444445,
		'magnitude': 3.56,
		'b_v': 1.21,
		'letter': 'iota',
		'constell': 'Cet',
		'desigNo': '8',
		'bsNo': '74',
		'serialNo': 306,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.1523101316333803,
				'y': - 0.9883327495341953,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.08650033702069457,
				'y': - 0.013330406914233204,
				'z': 0.9961626332817385
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.1523101316333803,
				'y': - 0.9883327495341953,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.08650033702069457,
				'y': - 0.013330406914233204,
				'z': 0.9961626332817385
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 34.28375,
		'latitude': - 51.431666666666665,
		'magnitude': 3.56,
		'b_v': - 0.12,
		'letter': 'phi',
		'constell': 'Eri',
		'desigNo': '',
		'bsNo': '674',
		'serialNo': 307,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8350522338773895,
				'y': - 0.5501706705163241,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.19321050863045636,
				'y': - 0.29325603033152253,
				'z': 0.9363068941479377
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8350522338773895,
				'y': - 0.5501706705163241,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.19321050863045636,
				'y': - 0.29325603033152253,
				'z': 0.9363068941479377
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 253.38083333333333,
		'latitude': - 38.045833333333334,
		'magnitude': 3.56,
		'b_v': - 0.21,
		'letter': 'mu^2',
		'constell': 'Sco',
		'desigNo': '',
		'bsNo': '6252',
		'serialNo': 308,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9668716990999469,
				'y': - 0.04590145222273273,
				'z': 0.25110191987204294
			},
			'orthogVtr': {
				'x': 0.12011381554706345,
				'y': - 0.7861791584278954,
				'z': - 0.606213660493008
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9668716990999469,
				'y': - 0.04590145222273273,
				'z': 0.25110191987204294
			},
			'orthogVtr': {
				'x': 0.12011381554706345,
				'y': - 0.7861791584278954,
				'z': - 0.606213660493008
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 170.05416666666667,
		'latitude': - 14.873333333333333,
		'magnitude': 3.56,
		'b_v': 1.11,
		'letter': 'delta',
		'constell': 'Crt',
		'desigNo': '12',
		'bsNo': '4382',
		'serialNo': 309,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.2603358442408164,
				'y': 0.9655181242231662,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.16117423269435496,
				'y': - 0.043457941270766194,
				'z': 0.9859686983144508
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2603358442408164,
				'y': 0.9655181242231662,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.161174232694355,
				'y': - 0.0434579412707662,
				'z': 0.985968698314451
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 116.37541666666667,
		'latitude': 24.354722222222225,
		'magnitude': 3.57,
		'b_v': 0.93,
		'letter': 'kappa',
		'constell': 'Gem',
		'desigNo': '77',
		'bsNo': '2985',
		'serialNo': 310,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7137109228267812,
				'y': - 0.700440374791277,
				'z': 7.076051507336831e-17
			},
			'orthogVtr': {
				'x': 0.5716825827119201,
				'y': - 0.5825136847556883,
				'z': - 0.5778034542092834
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9089104642595636,
				'y': - 0.08338676220704888,
				'z': 0.4085687406643951
			},
			'orthogVtr': {
				'x': - 0.10042920241588756,
				'y': - 0.9071855154564687,
				'z': - 0.408568740664395
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 218.14583333333334,
		'latitude': 30.29527777777778,
		'magnitude': 3.57,
		'b_v': 1.3,
		'letter': 'rho',
		'constell': 'Boo',
		'desigNo': '25',
		'bsNo': '5429',
		'serialNo': 311,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.596342955326772,
				'y': 0.8027297675009515,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.42810786667732126,
				'y': - 0.31803867347262765,
				'z': 0.8459166960550929
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.596342955326772,
				'y': 0.8027297675009515,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.42810786667732126,
				'y': - 0.31803867347262765,
				'z': 0.8459166960550929
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 230.73041666666666,
		'latitude': - 36.32361111111111,
		'magnitude': 3.57,
		'b_v': 1.53,
		'letter': 'phi^1',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5705',
		'serialNo': 312,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.40695953808827967,
				'y': 0.4726918942629969,
				'z': 0.781630544091666
			},
			'orthogVtr': {
				'x': 0.7578327757254346,
				'y': - 0.6524488363360632,
				'z': 2.7755575615628914e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7578327757254347,
				'y': 0.6524488363360633,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4069595380882797,
				'y': 0.47269189426299685,
				'z': 0.781630544091666
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 136.20291666666665,
		'latitude': 47.086111111111116,
		'magnitude': 3.57,
		'b_v': 0.01,
		'letter': 'kappa',
		'constell': 'UMa',
		'desigNo': '12',
		'bsNo': '3594',
		'serialNo': 313,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.2625937337751265,
				'y': 0.3913119351522468,
				'z': 0.8819974491966752
			},
			'orthogVtr': {
				'x': - 0.8303627936094344,
				'y': - 0.5572231429051883,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2625937337751265,
				'y': 0.3913119351522468,
				'z': 0.8819974491966752
			},
			'orthogVtr': {
				'x': - 0.8303627936094344,
				'y': - 0.5572231429051883,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 304.7558333333333,
		'latitude': - 12.489444444444443,
		'magnitude': 3.58,
		'b_v': 0.88,
		'letter': 'alpha^2',
		'constell': 'Cap',
		'desigNo': '6',
		'bsNo': '7754',
		'serialNo': 314,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6207279230281805,
				'y': 0.7499864977330704,
				'z': - 0.2285106098000802
			},
			'orthogVtr': {
				'x': 0.5521815556787676,
				'y': - 0.625101571424971,
				'z': - 0.5516734133255
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8293722461116615,
				'y': - 0.08830697826043926,
				'z': 0.5516734133255
			},
			'orthogVtr': {
				'x': 0.04846960117847407,
				'y': 0.9723340984303673,
				'z': 0.22851060980008026
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 109.77458333333334,
		'latitude': 16.5075,
		'magnitude': 3.58,
		'b_v': 0.11,
		'letter': 'lambda',
		'constell': 'Gem',
		'desigNo': '54',
		'bsNo': '2763',
		'serialNo': 315,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.3490362587925529,
				'y': 0.9224646935504925,
				'z': 0.1650229656771863
			},
			'orthogVtr': {
				'x': - 0.8791780428535236,
				'y': 0.26138642977966425,
				'z': 0.3984006818408928
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6589143267019607,
				'y': 0.752217993713858,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6786842056910976,
				'y': 0.5945015277131438,
				'z': 0.4312257906157541
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 79.61416666666666,
		'latitude': - 6.826666666666666,
		'magnitude': 3.59,
		'b_v': - 0.12,
		'letter': 'tau',
		'constell': 'Ori',
		'desigNo': '20',
		'bsNo': '1735',
		'serialNo': 316,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.539960648220862,
				'y': 0.8179452726662277,
				'z': - 0.19851455688658412
			},
			'orthogVtr': {
				'x': - 0.8224367881664641,
				'y': - 0.5628822084380096,
				'z': - 0.08222742179090861
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8135915242516443,
				'y': 0.5402772005883917,
				'z': - 0.21487060801853947
			},
			'orthogVtr': {
				'x': - 0.5531985211680783,
				'y': - 0.8330494560213404,
				'z': - 2.7755575615628914e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 24.769166666666667,
		'latitude': 48.71611111111111,
		'magnitude': 3.59,
		'b_v': 1.28,
		'constell': 'And',
		'desigNo': '51',
		'bsNo': '464',
		'serialNo': 317,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.1723203088608568,
				'y': - 0.2161439427206131,
				'z': - 0.96103460248801
			},
			'orthogVtr': {
				'x': 0.7819174137965244,
				'y': - 0.6233820321454211,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7819174137965245,
				'y': - 0.6233820321454211,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.17232030886085667,
				'y': 0.2161439427206132,
				'z': 0.96103460248801
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 86.29833333333333,
		'latitude': - 22.44361111111111,
		'magnitude': 3.59,
		'b_v': 0.48,
		'letter': 'gamma',
		'constell': 'Lep',
		'desigNo': '13',
		'bsNo': '1983',
		'serialNo': 318,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.5979112721789533,
				'y': - 0.7535556352363169,
				'z': 0.27323252955118
			},
			'orthogVtr': {
				'x': 0.7993381389702958,
				'y': - 0.535165884920337,
				'z': 0.27323252955117994
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5979112721789533,
				'y': - 0.7535556352363169,
				'z': 0.27323252955118
			},
			'orthogVtr': {
				'x': 0.7993381389702958,
				'y': - 0.535165884920337,
				'z': 0.27323252955117994
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 177.90166666666667,
		'latitude': 1.666111111111111,
		'magnitude': 3.59,
		'b_v': 0.52,
		'letter': 'beta',
		'constell': 'Vir',
		'desigNo': '5',
		'bsNo': '4540',
		'serialNo': 319,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.02909451913233901,
				'y': 0.9995766648719137,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.03658366620028259,
				'y': 0.0010648349582386624,
				'z': 0.9993300263145595
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.02909451913233901,
				'y': 0.9995766648719137,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.03658366620028259,
				'y': 0.0010648349582386624,
				'z': 0.9993300263145595
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 185.57875,
		'latitude': - 60.49777777777778,
		'magnitude': 3.59,
		'b_v': 1.39,
		'letter': 'epsilon',
		'constell': 'Cru',
		'desigNo': '',
		'bsNo': '4700',
		'serialNo': 320,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.3117428782410756,
				'y': - 0.22631666671508366,
				'z': - 0.9228202123019109
			},
			'orthogVtr': {
				'x': - 0.8139988049159488,
				'y': 0.43737281008474593,
				'z': - 0.382244647567471
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.3117428782410756,
				'y': - 0.22631666671508366,
				'z': - 0.9228202123019109
			},
			'orthogVtr': {
				'x': - 0.8139988049159488,
				'y': 0.43737281008474593,
				'z': - 0.382244647567471
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 130.19875,
		'latitude': - 52.98444444444444,
		'magnitude': 3.6,
		'b_v': - 0.17,
		'letter': 'omicron',
		'constell': 'Vel',
		'desigNo': '',
		'bsNo': '3447',
		'serialNo': 321,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8991774214173385,
				'y': 0.437584237391232,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2012178588611882,
				'y': - 0.41347594363221124,
				'z': 0.8880028250590037
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8991774214173385,
				'y': 0.437584237391232,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2012178588611882,
				'y': - 0.41347594363221124,
				'z': 0.8880028250590037
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 21.22458333333333,
		'latitude': - 8.093333333333334,
		'magnitude': 3.6,
		'b_v': 1.07,
		'letter': 'theta',
		'constell': 'Cet',
		'desigNo': '45',
		'bsNo': '402',
		'serialNo': 322,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.27491832915413383,
				'y': 0.8926289411849263,
				'z': 0.3572582898326881
			},
			'orthogVtr': {
				'x': - 0.2696380256970335,
				'y': 0.42824393198911537,
				'z': - 0.8624978085842934
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.27491832915413383,
				'y': 0.8926289411849263,
				'z': 0.3572582898326881
			},
			'orthogVtr': {
				'x': - 0.2696380256970335,
				'y': 0.42824393198911537,
				'z': - 0.8624978085842934
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 142.84791666666666,
		'latitude': - 40.54416666666666,
		'magnitude': 3.6,
		'b_v': 0.37,
		'letter': 'psi',
		'constell': 'Vel',
		'desigNo': '',
		'bsNo': '3786',
		'serialNo': 323,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.5690224788551311,
				'y': - 0.0493346978255208,
				'z': 0.8208407312920251
			},
			'orthogVtr': {
				'x': 0.556215649411966,
				'y': - 0.7583019610895887,
				'z': 0.3400033634494062
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7316317294553621,
				'y': 0.6817000898152762,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3128537079009435,
				'y': - 0.3357689148025703,
				'z': 0.8884716052327928
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 103.48541666666667,
		'latitude': 33.93861111111111,
		'magnitude': 3.6,
		'b_v': 0.1,
		'letter': 'theta',
		'constell': 'Gem',
		'desigNo': '34',
		'bsNo': '2540',
		'serialNo': 324,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9448760499135668,
				'y': 0.3274282368699056,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2641568528470538,
				'y': 0.7622906505002905,
				'z': 0.590875724034914
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9448760499135668,
				'y': 0.3274282368699056,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2641568528470538,
				'y': 0.7622906505002905,
				'z': 0.590875724034914
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 263.17041666666665,
		'latitude': - 60.69611111111111,
		'magnitude': 3.6,
		'b_v': - 0.1,
		'letter': 'delta',
		'constell': 'Ara',
		'desigNo': '',
		'bsNo': '6500',
		'serialNo': 325,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9342134627617212,
				'y': - 0.12403322936824165,
				'z': - 0.3344562213612404
			},
			'orthogVtr': {
				'x': - 0.35193414846125026,
				'y': 0.4734647593293589,
				'z': 0.807448745630363
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9342134627617212,
				'y': - 0.12403322936824165,
				'z': - 0.3344562213612404
			},
			'orthogVtr': {
				'x': - 0.35193414846125026,
				'y': 0.4734647593293589,
				'z': 0.807448745630363
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 234.5225,
		'latitude': - 28.191944444444445,
		'magnitude': 3.6,
		'b_v': 1.36,
		'letter': 'upsilon',
		'constell': 'Lib',
		'desigNo': '39',
		'bsNo': '5794',
		'serialNo': 326,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6784686700457843,
				'y': 0.7346293376705729,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5272712681520229,
				'y': 0.48696263232666553,
				'z': 0.6963134384017318
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6784686700457843,
				'y': 0.7346293376705729,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5272712681520229,
				'y': 0.48696263232666553,
				'z': 0.6963134384017318
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 195.87541666666667,
		'latitude': - 71.64277777777778,
		'magnitude': 3.61,
		'b_v': 1.19,
		'letter': 'delta',
		'constell': 'Mus',
		'desigNo': '',
		'bsNo': '4923',
		'serialNo': 327,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6921502104397348,
				'y': - 0.15696838526888993,
				'z': 0.7044778294696776
			},
			'orthogVtr': {
				'x': 0.6551049836190754,
				'y': - 0.2730356171328991,
				'z': - 0.7044778294696775
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.0261949310954821,
				'y': 0.08207192672459217,
				'z': 0.9962821008271785
			},
			'orthogVtr': {
				'x': 0.9526532837077828,
				'y': - 0.30405874603566146,
				'z': 5.898059818321144e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 266.86333333333334,
		'latitude': - 64.72972222222222,
		'magnitude': 3.61,
		'b_v': 1.16,
		'letter': 'eta',
		'constell': 'Pav',
		'desigNo': '',
		'bsNo': '6582',
		'serialNo': 328,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.3723871845191913,
				'y': - 0.4035531936514167,
				'z': - 0.8357467347825009
			},
			'orthogVtr': {
				'x': - 0.9277834708533196,
				'y': - 0.13920803905319856,
				'z': - 0.3461776322559426
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.92778347085332,
				'y': 0.13920803905319834,
				'z': 0.34617763225594217
			},
			'orthogVtr': {
				'x': 0.3723871845191908,
				'y': - 0.40355319365141684,
				'z': - 0.8357467347825014
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 152.86041666666668,
		'latitude': - 12.44111111111111,
		'magnitude': 3.61,
		'b_v': 1.01,
		'letter': 'lambda',
		'constell': 'Hya',
		'desigNo': '41',
		'bsNo': '3994',
		'serialNo': 329,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.24062795373952847,
				'y': 0.9706174261155255,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4323598266673941,
				'y': - 0.1071872991055998,
				'z': 0.8953076919107686
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.24062795373952847,
				'y': 0.9706174261155255,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4323598266673941,
				'y': - 0.1071872991055998,
				'z': 0.8953076919107686
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 42.754583333333336,
		'latitude': 27.331666666666667,
		'magnitude': 3.61,
		'b_v': - 0.1,
		'constell': 'Ari',
		'desigNo': '41',
		'bsNo': '838',
		'serialNo': 330,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7204997156587858,
				'y': 0.6226523400225165,
				'z': - 0.3052609100426931
			},
			'orthogVtr': {
				'x': - 0.23534779401158956,
				'y': - 0.6336355117542354,
				'z': - 0.7369650290874232
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5755912388654468,
				'y': - 0.8177375653235822,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4931563141153653,
				'y': 0.3471241457320814,
				'z': 0.7976851993724842
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 51.439166666666665,
		'latitude': 9.089444444444444,
		'magnitude': 3.61,
		'b_v': 0.89,
		'letter': 'omicron',
		'constell': 'Tau',
		'desigNo': '1',
		'bsNo': '1030',
		'serialNo': 331,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.2485984107332951,
				'y': - 0.9686066436799201,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7478881203215688,
				'y': 0.19194974485400354,
				'z': 0.6354672729042411
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.2485984107332951,
				'y': - 0.9686066436799201,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7478881203215688,
				'y': 0.19194974485400354,
				'z': 0.6354672729042411
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 116.46958333333333,
		'latitude': - 38.011944444444445,
		'magnitude': 3.62,
		'b_v': 1.71,
		'constell': '',
		'desigNo': '',
		'bsNo': '3017',
		'serialNo': 332,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9362593881248555,
				'y': - 0.22320209824337262,
				'z': - 0.2712916907828676
			},
			'orthogVtr': {
				'x': - 0.0096462978413685,
				'y': 0.7556053753085578,
				'z': - 0.6549560792471272
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 23.105833333333333,
		'latitude': 15.435555555555556,
		'magnitude': 3.62,
		'b_v': 0.97,
		'letter': 'eta',
		'constell': 'Psc',
		'desigNo': '99',
		'bsNo': '437',
		'serialNo': 333,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.28751906071430205,
				'y': - 0.957774916003737,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3623032176424132,
				'y': 0.1087615462565628,
				'z': 0.925692878087455
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.28751906071430205,
				'y': - 0.957774916003737,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3623032176424132,
				'y': 0.1087615462565628,
				'z': 0.925692878087455
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 253.95458333333335,
		'latitude': - 42.38972222222222,
		'magnitude': 3.62,
		'b_v': 1.39,
		'letter': 'zeta^2',
		'constell': 'Sco',
		'desigNo': '',
		'bsNo': '6271',
		'serialNo': 334,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.20570798096236395,
				'y': - 0.6793417649087524,
				'z': - 0.7043997395080787
			},
			'orthogVtr': {
				'x': - 0.9570842719267476,
				'y': 0.2898097590324509,
				'z': - 1.1102230246251565e-16
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.20570798096236395,
				'y': - 0.6793417649087524,
				'z': - 0.7043997395080787
			},
			'orthogVtr': {
				'x': - 0.9570842719267476,
				'y': 0.2898097590324509,
				'z': - 1.1102230246251565e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 57.55166666666667,
		'latitude': 24.105555555555558,
		'magnitude': 3.62,
		'b_v': - 0.07,
		'constell': 'Tau',
		'desigNo': '27',
		'bsNo': '1178',
		'serialNo': 335,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6404565988682068,
				'y': 0.7679943651916784,
				'z': 7.809568742413225e-17
			},
			'orthogVtr': {
				'x': - 0.5915746066392159,
				'y': - 0.4933341671724219,
				'z': - 0.6376996818879167
			},
			'minZoom': 6
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8180905441248506,
				'y': 0.5207434626880748,
				'z': - 0.24403710308299378
			},
			'orthogVtr': {
				'x': - 0.3014515414916302,
				'y': - 0.7496800594477019,
				'z': - 0.5891576839852048
			},
			'minZoom': 2.6
		}
	},
	{
		'longitude': 345.6825,
		'latitude': 42.42027777777778,
		'magnitude': 3.62,
		'b_v': - 0.1,
		'letter': 'omicron',
		'constell': 'And',
		'desigNo': '1',
		'bsNo': '8762',
		'serialNo': 336,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6860933410670836,
				'y': - 0.7275135238216583,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1328128786545478,
				'y': - 0.12525132340381534,
				'z': 0.983195222348586
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6860933410670836,
				'y': - 0.7275135238216583,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1328128786545478,
				'y': - 0.12525132340381534,
				'z': 0.983195222348586
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 176.61083333333335,
		'latitude': - 66.82583333333334,
		'magnitude': 3.63,
		'b_v': 0.16,
		'letter': 'lambda',
		'constell': 'Mus',
		'desigNo': '',
		'bsNo': '4520',
		'serialNo': 337,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.8530626335378959,
				'y': - 0.35484756664816247,
				'z': - 0.3825798579450667
			},
			'orthogVtr': {
				'x': - 0.34345526620017186,
				'y': 0.1701383571591985,
				'z': - 0.9236294817417525
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.009141645849130414,
				'y': - 0.02139306110315986,
				'z': 0.9997293469973789
			},
			'orthogVtr': {
				'x': 0.9195617472091859,
				'y': - 0.39294553448231173,
				'z': 6.071532165918825e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 309.5925,
		'latitude': 14.656666666666666,
		'magnitude': 3.64,
		'b_v': 0.43,
		'letter': 'beta',
		'constell': 'Del',
		'desigNo': '6',
		'bsNo': '7882',
		'serialNo': 338,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7824886128906314,
				'y': 0.09254446918946263,
				'z': 0.6157492118703328
			},
			'orthogVtr': {
				'x': - 0.0868069115726655,
				'y': 0.963022950608428,
				'z': - 0.2550516745772362
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.37964455705008765,
				'y': - 0.9251324285215834,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6897056469991614,
				'y': - 0.2830329872539236,
				'z': 0.666482144264637
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 337.43291666666664,
		'latitude': 0.06999999999999999,
		'magnitude': 3.65,
		'b_v': 0.41,
		'letter': 'zeta^2',
		'constell': 'Aqr',
		'desigNo': '55',
		'bsNo': '8559',
		'serialNo': 339,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.001323033579493039,
				'y': - 0.9999991247906908,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3837642488283801,
				'y': - 0.0005077334321818954,
				'z': 0.9234309630546026
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.14808254360557374,
				'y': 0.9236844227507653,
				'z': 0.3533817304939359
			},
			'orthogVtr': {
				'x': 0.3540456317707742,
				'y': 0.383152181962952,
				'z': - 0.8531389664533335
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 271.99833333333333,
		'latitude': - 50.08833333333334,
		'magnitude': 3.65,
		'b_v': - 0.1,
		'letter': 'theta',
		'constell': 'Ara',
		'desigNo': '',
		'bsNo': '6743',
		'serialNo': 340,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.3997928558523413,
				'y': - 0.5809966855213098,
				'z': - 0.7089488866079708
			},
			'orthogVtr': {
				'x': - 0.9163324277915348,
				'y': - 0.27221479059437814,
				'z': - 0.2936562438623275
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9995748773255911,
				'y': - 0.029155867668955966,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.018695198111512375,
				'y': 0.6409430366152356,
				'z': 0.7673607452704447
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 236.74916666666667,
		'latitude': 15.368055555555555,
		'magnitude': 3.65,
		'b_v': 0.07,
		'letter': 'beta',
		'constell': 'Ser',
		'desigNo': '28',
		'bsNo': '5867',
		'serialNo': 341,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.13813837864702683,
				'y': - 0.9642078965867269,
				'z': 0.22632039347917987
			},
			'orthogVtr': {
				'x': - 0.8374928667283602,
				'y': - 0.00826412462423351,
				'z': - 0.5463857633790514
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.13813837864702683,
				'y': - 0.9642078965867269,
				'z': 0.22632039347917987
			},
			'orthogVtr': {
				'x': - 0.8374928667283602,
				'y': - 0.00826412462423351,
				'z': - 0.5463857633790514
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 65.19791666666667,
		'latitude': 15.66861111111111,
		'magnitude': 3.65,
		'b_v': 0.98,
		'letter': 'gamma',
		'constell': 'Tau',
		'desigNo': '54',
		'bsNo': '1346',
		'serialNo': 342,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.12071252679828909,
				'y': 0.9313390331911984,
				'z': 0.34356380939856906
			},
			'orthogVtr': {
				'x': - 0.9068052335401772,
				'y': 0.24427070494778624,
				'z': - 0.343563809398569
			},
			'minZoom': 1.3
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5558514835784771,
				'y': - 0.8312816178670174,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7265647761249431,
				'y': 0.4858306740394214,
				'z': 0.48587259879202127
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 143.2225,
		'latitude': 62.98416666666667,
		'magnitude': 3.65,
		'b_v': 0.36,
		'constell': 'UMa',
		'desigNo': '23',
		'bsNo': '3757',
		'serialNo': 343,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.10282051881279863,
				'y': - 0.2517693742130732,
				'z': - 0.962309785422254
			},
			'orthogVtr': {
				'x': 0.9257736398458618,
				'y': 0.37807825614090107,
				'z': - 1.5265566588595902e-16
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9257736398458616,
				'y': 0.378078256140901,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1028205188127988,
				'y': 0.25176937421307316,
				'z': 0.962309785422254
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 232.13791666666665,
		'latitude': 29.046111111111113,
		'magnitude': 3.66,
		'b_v': 0.32,
		'letter': 'beta',
		'constell': 'CrB',
		'desigNo': '3',
		'bsNo': '5747',
		'main': true,
		'serialNo': 344,
		'letterLabel': {
			'vtr': {
				'x': - 0.8363172016014997,
				'y': - 0.19687188850871973,
				'z': - 0.5116786079370986
			},
			'orthogVtr': {
				'x': 0.11254667789644784,
				'y': 0.8517735893264278,
				'z': - 0.5116786079370987
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8363172016014997,
				'y': - 0.19687188850871973,
				'z': - 0.5116786079370986
			},
			'orthogVtr': {
				'x': 0.11254667789644784,
				'y': 0.8517735893264278,
				'z': - 0.5116786079370987
			},
			'minZoom': 1.6
		}
	},
	{
		'longitude': 234.93375,
		'latitude': - 29.834166666666665,
		'magnitude': 3.66,
		'b_v': - 0.18,
		'letter': 'tau',
		'constell': 'Lib',
		'desigNo': '40',
		'bsNo': '5812',
		'serialNo': 345,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.14422949652227252,
				'y': - 0.8551357782616378,
				'z': - 0.49793639460255873
			},
			'orthogVtr': {
				'x': - 0.8548767038707102,
				'y': 0.14575722318072293,
				'z': - 0.49793639460255884
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.14422949652227252,
				'y': - 0.8551357782616378,
				'z': - 0.49793639460255873
			},
			'orthogVtr': {
				'x': - 0.8548767038707102,
				'y': 0.14575722318072293,
				'z': - 0.49793639460255884
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 314.04125,
		'latitude': - 58.38666666666666,
		'magnitude': 3.67,
		'b_v': 1.25,
		'letter': 'beta',
		'constell': 'Ind',
		'desigNo': '',
		'bsNo': '7986',
		'serialNo': 346,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9193689784833764,
				'y': 0.39339634136889623,
				'z': 1.1343816574033522e-16
			},
			'orthogVtr': {
				'x': 0.1482334064655986,
				'y': - 0.34642212229318775,
				'z': - 0.9262929182464306
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9193689784833764,
				'y': 0.39339634136889623,
				'z': 1.1343816574033522e-16
			},
			'orthogVtr': {
				'x': 0.1482334064655986,
				'y': - 0.34642212229318775,
				'z': - 0.9262929182464306
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 211.21583333333334,
		'latitude': 64.2925,
		'magnitude': 3.67,
		'b_v': - 0.05,
		'letter': 'alpha',
		'constell': 'Dra',
		'desigNo': '11',
		'bsNo': '5291',
		'main': true,
		'serialNo': 347,
		'letterLabel': {
			'vtr': {
				'x': 0.9246900499441464,
				'y': 0.3807207789631294,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0855901214599406,
				'y': - 0.20788025781798136,
				'z': 0.9744024474096942
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9246900499441464,
				'y': 0.3807207789631294,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.08559012145994062,
				'y': - 0.20788025781798142,
				'z': 0.9744024474096944
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 73.035,
		'latitude': 5.633611111111111,
		'magnitude': 3.68,
		'b_v': - 0.16,
		'letter': 'pi^4',
		'constell': 'Ori',
		'desigNo': '3',
		'bsNo': '1552',
		'serialNo': 348,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.864075893748909,
				'y': - 0.45430690821415765,
				'z': 0.2167442801803945
			},
			'orthogVtr': {
				'x': 0.4111610224396208,
				'y': 0.885419974156608,
				'z': 0.2167442801803945
			},
			'minZoom': 1.7
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.955646544092948,
				'y': 0.08088929918268467,
				'z': - 0.2831900493324922
			},
			'orthogVtr': {
				'x': - 0.04919572435461498,
				'y': - 0.9918771187825282,
				'z': - 0.1173011591626243
			},
			'minZoom': 1.3
		}
	},
	{
		'longitude': 297.0420833333333,
		'latitude': 18.578611111111112,
		'magnitude': 3.68,
		'b_v': 1.31,
		'letter': 'delta',
		'constell': 'Sge',
		'desigNo': '7',
		'bsNo': '7536',
		'serialNo': 349,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.2894359445216281,
				'y': 0.9349668962844457,
				'z': - 0.20509445841149315
			},
			'orthogVtr': {
				'x': 0.8546970945377295,
				'y': 0.15597259900712185,
				'z': - 0.49514182306459176
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.28943594452162785,
				'y': - 0.9349668962844457,
				'z': 0.2050944584114932
			},
			'orthogVtr': {
				'x': - 0.8546970945377295,
				'y': - 0.15597259900712163,
				'z': 0.4951418230645917
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 347.5941666666667,
		'latitude': - 21.077222222222222,
		'magnitude': 3.68,
		'b_v': 1.2,
		'constell': 'Aqr',
		'desigNo': '88',
		'bsNo': '8812',
		'serialNo': 350,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.2677768919192287,
				'y': 0.8875437234917197,
				'z': 0.3749155572185979
			},
			'orthogVtr': {
				'x': 0.31274775761411716,
				'y': 0.2879850006129374,
				'z': - 0.9051262229818049
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3670769750719179,
				'y': - 0.9301905688470781,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.18646747199077762,
				'y': 0.07358483074336025,
				'z': 0.9797015640356198
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 131.07416666666666,
		'latitude': - 33.250277777777775,
		'magnitude': 3.68,
		'b_v': - 0.18,
		'letter': 'alpha',
		'constell': 'Pyx',
		'desigNo': '',
		'bsNo': '3468',
		'serialNo': 351,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7063523634080107,
				'y': 0.7078603949282071,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4462638158309296,
				'y': - 0.4453130917822075,
				'z': 0.7762376291879884
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7063523634080107,
				'y': 0.7078603949282071,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4462638158309297,
				'y': - 0.4453130917822076,
				'z': 0.7762376291879887
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 9.489166666666666,
		'latitude': 53.99305555555556,
		'magnitude': 3.69,
		'b_v': - 0.2,
		'letter': 'zeta',
		'constell': 'Cas',
		'desigNo': '17',
		'bsNo': '153',
		'main': false,
		'serialNo': 352,
		'letterLabel': {
			'vtr': {
				'x': 0.8127720641946214,
				'y': - 0.5825818154257945,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.05646330468681565,
				'y': 0.07877313621265682,
				'z': 0.9952922627223959
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 176.74208333333334,
		'latitude': 47.68222222222222,
		'magnitude': 3.69,
		'b_v': 1.18,
		'letter': 'chi',
		'constell': 'UMa',
		'desigNo': '63',
		'bsNo': '4518',
		'serialNo': 353,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7399640485139225,
				'y': 0.6726464204222641,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.025736015305589787,
				'y': 0.02831164412676946,
				'z': 0.999267786092912
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7399640485139225,
				'y': 0.6726464204222641,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.025736015305589787,
				'y': 0.02831164412676946,
				'z': 0.999267786092912
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 325.26458333333335,
		'latitude': - 16.5825,
		'magnitude': 3.69,
		'b_v': 0.32,
		'letter': 'gamma',
		'constell': 'Cap',
		'desigNo': '40',
		'bsNo': '8278',
		'serialNo': 354,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.11826777022969073,
				'y': - 0.9398077465747297,
				'z': - 0.3205840513859444
			},
			'orthogVtr': {
				'x': - 0.6047129301154055,
				'y': - 0.1879114733211023,
				'z': 0.7739583647364588
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3406787919630733,
				'y': - 0.9401797491472474,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5134227829288872,
				'y': 0.18604129009711143,
				'z': 0.837726497341799
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 29.159166666666668,
		'latitude': - 51.5225,
		'magnitude': 3.69,
		'b_v': 0.84,
		'letter': 'chi',
		'constell': 'Eri',
		'desigNo': '',
		'bsNo': '566',
		'serialNo': 355,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.45866774333181104,
				'y': - 0.5792906879924825,
				'z': 0.6738295036818293
			},
			'orthogVtr': {
				'x': 0.7031284575628383,
				'y': 0.22707745844359795,
				'z': 0.6738295036818291
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.45866774333181104,
				'y': - 0.5792906879924825,
				'z': 0.6738295036818293
			},
			'orthogVtr': {
				'x': 0.7031284575628383,
				'y': 0.22707745844359795,
				'z': 0.6738295036818291
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 146.43208333333334,
		'latitude': - 62.58888888888889,
		'magnitude': 3.69,
		'b_v': 1.01,
		'letter': 'lambda',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '3884',
		'serialNo': 356,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.720496151047982,
				'y': 0.11525384795949889,
				'z': 0.6838141902999471
			},
			'orthogVtr': {
				'x': 0.5777017169910118,
				'y': - 0.44571165491836173,
				'z': 0.6838141902999468
			},
			'minZoom': 1.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.44457477126506556,
				'y': 0.06408579477633414,
				'z': - 0.8934462959028374
			},
			'orthogVtr': {
				'x': - 0.8094487323135015,
				'y': 0.4558896135112333,
				'z': - 0.37007757301496125
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 75.92625,
		'latitude': 41.099722222222226,
		'magnitude': 3.69,
		'b_v': 1.15,
		'letter': 'zeta',
		'constell': 'Aur',
		'desigNo': '8',
		'bsNo': '1612',
		'serialNo': 357,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9650599536948962,
				'y': 0.021371047719187408,
				'z': 0.2611562063091534
			},
			'orthogVtr': {
				'x': - 0.18729777800095992,
				'y': 0.7532634783489919,
				'z': 0.6304868551694642
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9632748954247666,
				'y': - 0.2685171797937794,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.1962718719381278,
				'y': 0.7041030561293091,
				'z': 0.6824340544223083
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 269.61125,
		'latitude': 29.246944444444445,
		'magnitude': 3.7,
		'b_v': 0.94,
		'letter': 'xi',
		'constell': 'Her',
		'desigNo': '92',
		'bsNo': '6703',
		'serialNo': 358,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.999926599008079,
				'y': - 0.012115964515311878,
				'z': 5.983753773437288e-17
			},
			'orthogVtr': {
				'x': - 0.010571203031880095,
				'y': 0.8724379377088026,
				'z': - 0.4886105755229515
			},
			'minZoom': 1.4
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.39242186113673816,
				'y': 0.8013909751483866,
				'z': - 0.4514173100942152
			},
			'orthogVtr': {
				'x': 0.9197662945767168,
				'y': 0.345061236160255,
				'z': - 0.18698317213100527
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 349.5183333333333,
		'latitude': 3.3780555555555556,
		'magnitude': 3.7,
		'b_v': 0.92,
		'letter': 'gamma',
		'constell': 'Psc',
		'desigNo': '6',
		'bsNo': '8852',
		'serialNo': 359,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.014013023212328994,
				'y': - 0.926383764751648,
				'z': 0.3763200175183538
			},
			'orthogVtr': {
				'x': - 0.19041003803175025,
				'y': 0.37194230445930676,
				'z': 0.9085168900852907
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.05992042157628114,
				'y': - 0.9982031572170671,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.18127848874293545,
				'y': - 0.010881836417419525,
				'z': 0.9833715956622207
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 50.07375,
		'latitude': - 21.695,
		'magnitude': 3.7,
		'b_v': 1.61,
		'letter': 'tau^4',
		'constell': 'Eri',
		'desigNo': '16',
		'bsNo': '1003',
		'serialNo': 360,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5268732839832034,
				'y': 0.8499438467479806,
				'z': 8.592386402552598e-17
			},
			'orthogVtr': {
				'x': - 0.6056272704559932,
				'y': 0.37542342364829995,
				'z': - 0.7016215947761388
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5268732839832033,
				'y': - 0.8499438467479806,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6056272704559933,
				'y': - 0.37542342364829995,
				'z': 0.701621594776139
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 237.9225,
		'latitude': 4.426111111111111,
		'magnitude': 3.71,
		'b_v': 0.15,
		'letter': 'epsilon',
		'constell': 'Ser',
		'desigNo': '37',
		'bsNo': '5892',
		'serialNo': 361,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.8275300461946367,
				'y': 0.2661122239332363,
				'z': 0.4943463430818615
			},
			'orthogVtr': {
				'x': 0.1866621571591768,
				'y': - 0.9608478289079041,
				'z': 0.20476495981405016
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6931055572229988,
				'y': 0.6135561821899984,
				'z': 0.37835631069539394
			},
			'orthogVtr': {
				'x': 0.48913538495677333,
				'y': - 0.785870903736841,
				'z': 0.37835631069539405
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 89.30083333333333,
		'latitude': - 14.165555555555557,
		'magnitude': 3.71,
		'b_v': 0.34,
		'letter': 'eta',
		'constell': 'Lep',
		'desigNo': '16',
		'bsNo': '2085',
		'serialNo': 362,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.04681759720124352,
				'y': 0.9683893995838522,
				'z': - 0.24501037399654815
			},
			'orthogVtr': {
				'x': - 0.9988333846329157,
				'y': - 0.04828943717578294,
				'z': - 4.336808689942018e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9988333846329157,
				'y': - 0.048289437175783115,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0468175972012437,
				'y': - 0.9683893995838522,
				'z': 0.24501037399654815
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 73.79125,
		'latitude': 2.468055555555556,
		'magnitude': 3.71,
		'b_v': - 0.18,
		'letter': 'pi^5',
		'constell': 'Ori',
		'desigNo': '8',
		'bsNo': '1567',
		'serialNo': 363,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7783320056645654,
				'y': - 0.595302785038671,
				'z': 0.1995341652032978
			},
			'orthogVtr': {
				'x': 0.5625174583760709,
				'y': 0.802346699338103,
				'z': 0.19953416520329784
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.15260392986639937,
				'y': - 0.9882874281246985,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.9481237485734817,
				'y': 0.14640215580453497,
				'z': 0.28218392258729746
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 272.045,
		'latitude': 9.567499999999999,
		'magnitude': 3.71,
		'b_v': 0.16,
		'constell': 'Oph',
		'desigNo': '72',
		'bsNo': '6771',
		'serialNo': 364,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9783158848035483,
				'y': - 0.20711839498473053,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.20410739943970999,
				'y': - 0.9640935615232646,
				'z': 0.1698934198941976
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9783158848035483,
				'y': - 0.20711839498473053,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.20410739943970999,
				'y': - 0.9640935615232646,
				'z': 0.1698934198941976
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 299.04333333333335,
		'latitude': 6.451666666666667,
		'magnitude': 3.71,
		'b_v': 0.86,
		'letter': 'beta',
		'constell': 'Aql',
		'desigNo': '60',
		'bsNo': '7602',
		'serialNo': 365,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.22685784761966735,
				'y': - 0.9739278807865456,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8460668750720656,
				'y': - 0.1970750750724358,
				'z': 0.49531026406787043
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.22685784761966735,
				'y': - 0.9739278807865456,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8460668750720656,
				'y': - 0.1970750750724358,
				'z': 0.49531026406787043
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 118.205,
		'latitude': - 40.62166666666667,
		'magnitude': 3.71,
		'b_v': 1.01,
		'constell': '',
		'desigNo': '',
		'bsNo': '3080',
		'serialNo': 366,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9327078389933362,
				'y': - 0.22166125695289524,
				'z': - 0.28446858217814447
			},
			'orthogVtr': {
				'x': - 0.036937225874410035,
				'y': 0.7259376559236114,
				'z': - 0.6867679091635219
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 316.39208333333335,
		'latitude': 43.998333333333335,
		'magnitude': 3.72,
		'b_v': 1.61,
		'letter': 'xi',
		'constell': 'Cyg',
		'desigNo': '62',
		'bsNo': '8079',
		'main': false,
		'serialNo': 367,
		'letterLabel': {
			'vtr': {
				'x': 0.5811667160014952,
				'y': 0.1371581075219564,
				'z': - 0.8021426941342998
			},
			'orthogVtr': {
				'x': 0.6252502651338006,
				'y': - 0.7061632056142841,
				'z': 0.3322583828689206
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 56.47958333333333,
		'latitude': 24.16722222222222,
		'magnitude': 3.72,
		'b_v': - 0.11,
		'constell': 'Tau',
		'desigNo': '17',
		'bsNo': '1142',
		'serialNo': 368,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7867027302469375,
				'y': 0.14615932006977722,
				'z': 0.5997801825492027
			},
			'orthogVtr': {
				'x': - 0.35672240149875645,
				'y': 0.9005710091612511,
				'z': 0.2484370860544905
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6306266265948598,
				'y': - 0.776086372660664,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5903067976388319,
				'y': 0.4796672091725535,
				'z': 0.6491973914812053
			},
			'minZoom': 7
		}
	},
	{
		'longitude': 90.24208333333333,
		'latitude': 54.28388888888889,
		'magnitude': 3.72,
		'b_v': 1.01,
		'letter': 'delta',
		'constell': 'Aur',
		'desigNo': '33',
		'bsNo': '2077',
		'serialNo': 369,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9245539176255622,
				'y': 0.2205892914367507,
				'z': 0.3107095394522954
			},
			'orthogVtr': {
				'x': - 0.38104326492566415,
				'y': - 0.5404879646146575,
				'z': - 0.7501191841044295
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9999953856987365,
				'y': 0.0030378580011771613,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0017733931374437795,
				'y': 0.5837616352661655,
				'z': 0.8119231541643288
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 53.439166666666665,
		'latitude': - 9.4,
		'magnitude': 3.72,
		'b_v': 0.88,
		'letter': 'epsilon',
		'constell': 'Eri',
		'desigNo': '18',
		'bsNo': '1084',
		'serialNo': 370,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.044793149262953746,
				'y': 0.9713442131259598,
				'z': - 0.2334180657228932
			},
			'orthogVtr': {
				'x': - 0.8078545446331822,
				'y': - 0.17267034975512807,
				'z': - 0.5635210599711035
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.044793149262953885,
				'y': - 0.9713442131259598,
				'z': 0.23341806572289325
			},
			'orthogVtr': {
				'x': 0.8078545446331822,
				'y': 0.17267034975512818,
				'z': 0.5635210599711035
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 52.03,
		'latitude': 9.7925,
		'magnitude': 3.73,
		'b_v': - 0.08,
		'letter': 'xi',
		'constell': 'Tau',
		'desigNo': '2',
		'bsNo': '1038',
		'serialNo': 371,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.5876732613262307,
				'y': - 0.5623156844231865,
				'z': - 0.5817570016543636
			},
			'orthogVtr': {
				'x': 0.535778850703579,
				'y': - 0.8092426655897036,
				'z': 0.24097164009074462
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.3379056083675929,
				'y': 0.8291957125327999,
				'z': 0.4452575323910303
			},
			'orthogVtr': {
				'x': - 0.7198879348709653,
				'y': 0.5324538393854135,
				'z': - 0.44525753239103016
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 268.4579166666667,
		'latitude': 56.87027777777778,
		'magnitude': 3.73,
		'b_v': 1.18,
		'letter': 'xi',
		'constell': 'Dra',
		'desigNo': '32',
		'bsNo': '6688',
		'main': true,
		'serialNo': 372,
		'letterLabel': {
			'vtr': {
				'x': 0.9998458048089136,
				'y': 0.017560370326842014,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.009593906642588322,
				'y': - 0.5462542719647397,
				'z': 0.8375644615882443
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9998458048089136,
				'y': 0.017560370326842014,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.009593906642588322,
				'y': - 0.5462542719647397,
				'z': 0.8375644615882443
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 325.84041666666667,
		'latitude': - 77.31083333333333,
		'magnitude': 3.73,
		'b_v': 1.01,
		'letter': 'nu',
		'constell': 'Oct',
		'desigNo': '',
		'bsNo': '8254',
		'serialNo': 373,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.8996044019201282,
				'y': 0.21562274515584837,
				'z': 0.3797614406668804
			},
			'orthogVtr': {
				'x': 0.3970810991302791,
				'y': - 0.04192989057948501,
				'z': - 0.9168252205243276
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9830824522335414,
				'y': - 0.18316356654773552,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.022591399936011558,
				'y': 0.12125341991904716,
				'z': 0.9923644677268865
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 221.78375,
		'latitude': 1.82,
		'magnitude': 3.73,
		'b_v': - 0.01,
		'constell': 'Vir',
		'desigNo': '109',
		'bsNo': '5511',
		'serialNo': 374,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.042575242131555724,
				'y': 0.9990932632929918,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.66538100598747,
				'y': - 0.028354467476122934,
				'z': 0.7459652411776622
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.042575242131555724,
				'y': 0.9990932632929918,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.66538100598747,
				'y': - 0.028354467476122934,
				'z': 0.7459652411776622
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 343.38166666666666,
		'latitude': - 7.486111111111112,
		'magnitude': 3.73,
		'b_v': 1.63,
		'letter': 'lambda',
		'constell': 'Aqr',
		'desigNo': '73',
		'bsNo': '8698',
		'serialNo': 375,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.13586228302717138,
				'y': - 0.9907277325535229,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2809280886477413,
				'y': 0.03852474321251501,
				'z': 0.9589552925810132
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.13586228302717138,
				'y': - 0.9907277325535229,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2809280886477413,
				'y': 0.03852474321251501,
				'z': 0.9589552925810132
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 28.08125,
		'latitude': - 10.249166666666666,
		'magnitude': 3.74,
		'b_v': 1.14,
		'letter': 'zeta',
		'constell': 'Cet',
		'desigNo': '55',
		'bsNo': '539',
		'serialNo': 376,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.3591387935333331,
				'y': 0.8694797781440826,
				'z': 0.33915224070900524
			},
			'orthogVtr': {
				'x': - 0.34240835611383524,
				'y': 0.46081026831491223,
				'z': - 0.8187859392289047
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.20076697568811283,
				'y': - 0.9796390261076009,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4537805381792015,
				'y': - 0.0929976693949674,
				'z': 0.8862475143304486
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 318.87291666666664,
		'latitude': 38.120555555555555,
		'magnitude': 3.74,
		'b_v': 0.39,
		'letter': 'tau',
		'constell': 'Cyg',
		'desigNo': '65',
		'bsNo': '8130',
		'main': false,
		'serialNo': 377,
		'letterLabel': {
			'vtr': {
				'x': 0.2567275236636406,
				'y': - 0.7536353722089043,
				'z': 0.6050823946778499
			},
			'orthogVtr': {
				'x': - 0.7634941243879083,
				'y': 0.2257255361629695,
				'z': 0.60508239467785
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 245.67333333333335,
		'latitude': 19.113055555555558,
		'magnitude': 3.74,
		'b_v': 0.3,
		'letter': 'gamma',
		'constell': 'Her',
		'desigNo': '20',
		'bsNo': '6095',
		'serialNo': 378,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.3623536297076048,
				'y': - 0.804906728092228,
				'z': 0.46992021249312954
			},
			'orthogVtr': {
				'x': - 0.8468764762064593,
				'y': - 0.4948865049907585,
				'z': - 0.19464732524790093
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.3623536297076048,
				'y': - 0.804906728092228,
				'z': 0.46992021249312954
			},
			'orthogVtr': {
				'x': - 0.8468764762064593,
				'y': - 0.4948865049907585,
				'z': - 0.19464732524790093
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 136.19,
		'latitude': - 47.168055555555554,
		'magnitude': 3.75,
		'b_v': 1.17,
		'constell': '',
		'desigNo': '',
		'bsNo': '3614',
		'serialNo': 379,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5598431447247627,
				'y': - 0.14861205617511053,
				'z': 0.8151626279854187
			},
			'orthogVtr': {
				'x': 0.6677429612303292,
				'y': - 0.6634085158979601,
				'z': 0.33765141605125437
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 267.1925,
		'latitude': 2.7019444444444445,
		'magnitude': 3.75,
		'b_v': 0.04,
		'letter': 'gamma',
		'constell': 'Oph',
		'desigNo': '62',
		'bsNo': '6629',
		'serialNo': 380,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6938430178623407,
				'y': - 0.7201262851498198,
				'z': 8.320366020877773e-18
			},
			'orthogVtr': {
				'x': - 0.7184623213638295,
				'y': 0.692239785653361,
				'z': - 0.06794094449657434
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9159709901433801,
				'y': 0.4004012384798028,
				'z': 0.02599987383807512
			},
			'orthogVtr': {
				'x': 0.3982504059904757,
				'y': - 0.915126568092595,
				'z': 0.06276924803987037
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 338.00416666666666,
		'latitude': 50.37277777777778,
		'magnitude': 3.76,
		'b_v': 0.03,
		'letter': 'alpha',
		'constell': 'Lac',
		'desigNo': '7',
		'bsNo': '8585',
		'serialNo': 381,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.14547547736606772,
				'y': 0.1894710183345262,
				'z': - 0.9710497508863243
			},
			'orthogVtr': {
				'x': 0.7931728563693016,
				'y': - 0.6089965680682966,
				'z': - 1.5265566588595902e-16
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7931728563693016,
				'y': - 0.6089965680682967,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.14547547736606786,
				'y': - 0.1894710183345261,
				'z': 0.9710497508863243
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 88.01875,
		'latitude': - 20.878611111111113,
		'magnitude': 3.76,
		'b_v': 0.98,
		'letter': 'delta',
		'constell': 'Lep',
		'desigNo': '15',
		'bsNo': '2035',
		'serialNo': 382,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6446179022905709,
				'y': 0.7214148584996651,
				'z': - 0.2530382618941495
			},
			'orthogVtr': {
				'x': - 0.7638221777512502,
				'y': 0.5937569526270202,
				'z': - 0.2530382618941495
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9959175314924954,
				'y': - 0.0902677709146213,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.08429015152467555,
				'y': - 0.9299669060730725,
				'z': 0.3578501417700214
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 83.44458333333333,
		'latitude': - 62.478611111111114,
		'magnitude': 3.76,
		'b_v': 0.64,
		'letter': 'beta',
		'constell': 'Dor',
		'desigNo': '',
		'bsNo': '1922',
		'serialNo': 383,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9326807474981551,
				'y': - 0.12050480691188789,
				'z': 0.3399782563009162
			},
			'orthogVtr': {
				'x': 0.35682453816675924,
				'y': 0.44608995511036686,
				'z': - 0.8207801172736278
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9982354919986164,
				'y': - 0.059379310490106224,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.027258582243370452,
				'y': - 0.4582485723108803,
				'z': 0.8884059970920511
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 286.4325,
		'latitude': - 21.714444444444442,
		'magnitude': 3.76,
		'b_v': 1.01,
		'letter': 'omicron',
		'constell': 'Sgr',
		'desigNo': '39',
		'bsNo': '7217',
		'serialNo': 384,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.1647714018565291,
				'y': - 0.8927799068144373,
				'z': - 0.4192784553475635
			},
			'orthogVtr': {
				'x': - 0.9506736216862592,
				'y': - 0.2570177239061184,
				'z': 0.17367082261580305
			},
			'minZoom': 1.4
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.1647714018565291,
				'y': - 0.8927799068144373,
				'z': - 0.4192784553475635
			},
			'orthogVtr': {
				'x': - 0.9506736216862592,
				'y': - 0.2570177239061184,
				'z': 0.17367082261580305
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 292.5366666666667,
		'latitude': 51.76777777777777,
		'magnitude': 3.76,
		'b_v': 0.15,
		'letter': 'iota^2',
		'constell': 'Cyg',
		'desigNo': '10',
		'bsNo': '7420',
		'main': false,
		'serialNo': 385,
		'letterLabel': {
			'vtr': {
				'x': - 0.5189967080853124,
				'y': - 0.39491670598042444,
				'z': 0.7580786320258474
			},
			'orthogVtr': {
				'x': - 0.8212085731834021,
				'y': 0.47646241009109025,
				'z': - 0.31400645073034883
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 130.30166666666668,
		'latitude': - 46.711666666666666,
		'magnitude': 3.77,
		'b_v': 0.67,
		'constell': '',
		'desigNo': '',
		'bsNo': '3445',
		'serialNo': 386,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4114621852709378,
				'y': - 0.6836846305294448,
				'z': 0.6027223208658202
			},
			'orthogVtr': {
				'x': 0.7962455184253596,
				'y': - 0.05214286449409375,
				'z': - 0.6027223208658201
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 321.91583333333335,
		'latitude': - 22.334722222222222,
		'magnitude': 3.77,
		'b_v': 1,
		'letter': 'zeta',
		'constell': 'Cap',
		'desigNo': '34',
		'bsNo': '8204',
		'serialNo': 387,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.4627202859399207,
				'y': - 0.8865043355673325,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5057901016630825,
				'y': 0.2640024770068901,
				'z': 0.8212667442395769
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4627202859399207,
				'y': - 0.8865043355673325,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5057901016630826,
				'y': 0.26400247700689017,
				'z': 0.8212667442395771
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 331.95666666666665,
		'latitude': 25.43111111111111,
		'magnitude': 3.77,
		'b_v': 0.44,
		'letter': 'iota',
		'constell': 'Peg',
		'desigNo': '24',
		'bsNo': '8430',
		'serialNo': 388,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.4742997071432808,
				'y': - 0.8803634407469441,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.37378803666178745,
				'y': - 0.20137996208921183,
				'z': 0.905388653848431
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.4742997071432808,
				'y': - 0.8803634407469441,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.37378803666178745,
				'y': - 0.20137996208921183,
				'z': 0.905388653848431
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 56.59708333333333,
		'latitude': 42.6325,
		'magnitude': 3.77,
		'b_v': 0.43,
		'letter': 'nu',
		'constell': 'Per',
		'desigNo': '41',
		'bsNo': '1135',
		'serialNo': 389,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9135473081415317,
				'y': - 0.2724486663855888,
				'z': 0.3019984105456109
			},
			'orthogVtr': {
				'x': - 0.037206875214979895,
				'y': 0.6834071819963428,
				'z': 0.7290886585543315
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9135473081415317,
				'y': - 0.2724486663855888,
				'z': 0.3019984105456109
			},
			'orthogVtr': {
				'x': - 0.037206875214979895,
				'y': 0.6834071819963428,
				'z': 0.7290886585543315
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 84.90625,
		'latitude': - 2.591111111111111,
		'magnitude': 3.77,
		'b_v': - 0.19,
		'letter': 'sigma',
		'constell': 'Ori',
		'desigNo': '48',
		'bsNo': '1931',
		'serialNo': 390,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7588035925167452,
				'y': - 0.6502043851222691,
				'z': - 0.03809679187876008
			},
			'orthogVtr': {
				'x': 0.6452521429435066,
				'y': - 0.7584131418157246,
				'z': 0.0919737916366076
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7588035925167452,
				'y': - 0.6502043851222691,
				'z': - 0.03809679187876008
			},
			'orthogVtr': {
				'x': 0.6452521429435066,
				'y': - 0.7584131418157246,
				'z': 0.0919737916366076
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 310.11291666666665,
		'latitude': 15.974722222222223,
		'magnitude': 3.77,
		'b_v': - 0.06,
		'letter': 'alpha',
		'constell': 'Del',
		'desigNo': '9',
		'bsNo': '7906',
		'serialNo': 391,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7622211943361868,
				'y': 0.43509764734721157,
				'z': 0.4792795511782642
			},
			'orthogVtr': {
				'x': 0.1879984083614487,
				'y': 0.8572909134453274,
				'z': - 0.4792795511782641
			},
			'minZoom': 1.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7622211943361868,
				'y': 0.43509764734721157,
				'z': 0.4792795511782642
			},
			'orthogVtr': {
				'x': 0.1879984083614487,
				'y': 0.8572909134453274,
				'z': - 0.4792795511782641
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 252.82625,
		'latitude': - 59.07055555555556,
		'magnitude': 3.77,
		'b_v': 1.56,
		'letter': 'eta',
		'constell': 'Ara',
		'desigNo': '',
		'bsNo': '6229',
		'serialNo': 392,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9847074213506695,
				'y': 0.17421622868411288,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0855515976404784,
				'y': 0.4835559450534002,
				'z': 0.8711225930629252
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9847074213506695,
				'y': 0.17421622868411288,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0855515976404784,
				'y': 0.4835559450534002,
				'z': 0.8711225930629252
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 42.99666666666667,
		'latitude': 55.966944444444444,
		'magnitude': 3.77,
		'b_v': 1.69,
		'letter': 'eta',
		'constell': 'Per',
		'desigNo': '15',
		'bsNo': '834',
		'serialNo': 393,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7535049856829694,
				'y': - 0.07118004164413974,
				'z': 0.6535775686347004
			},
			'orthogVtr': {
				'x': - 0.514462062410188,
				'y': 0.5551262452075288,
				'z': 0.6535775686347003
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8930239417824593,
				'y': - 0.27819940051028325,
				'z': 0.3537136312881333
			},
			'orthogVtr': {
				'x': - 0.18694709548895036,
				'y': 0.4856303532548082,
				'z': 0.8539402458520473
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 126.48041666666667,
		'latitude': - 66.19555555555556,
		'magnitude': 3.77,
		'b_v': 1.13,
		'letter': 'beta',
		'constell': 'Vol',
		'desigNo': '',
		'bsNo': '3347',
		'serialNo': 394,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.08233398071793256,
				'y': 0.31391395241076225,
				'z': - 0.9458748046654973
			},
			'orthogVtr': {
				'x': - 0.9672827286437746,
				'y': 0.2537008531074618,
				'z': - 1.8041124150158794e-16
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9672827286437746,
				'y': 0.25370085310746177,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.08233398071793238,
				'y': - 0.3139139524107623,
				'z': 0.9458748046654973
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 65.98666666666666,
		'latitude': 17.58222222222222,
		'magnitude': 3.77,
		'b_v': 0.98,
		'letter': 'delta',
		'constell': 'Tau',
		'desigNo': '61',
		'bsNo': '1373',
		'serialNo': 395,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.6870552819930307,
				'y': 0.5349860670919427,
				'z': 0.4916756527457633
			},
			'orthogVtr': {
				'x': - 0.6143768107941197,
				'y': 0.7890127593128303,
				'z': 2.7755575615628914e-17
			},
			'minZoom': 1.6
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6870552819930307,
				'y': 0.5349860670919427,
				'z': 0.4916756527457633
			},
			'orthogVtr': {
				'x': - 0.6143768107941197,
				'y': 0.7890127593128303,
				'z': 2.7755575615628914e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 111.70291666666667,
		'latitude': 27.761944444444445,
		'magnitude': 3.78,
		'b_v': 1.02,
		'letter': 'iota',
		'constell': 'Gem',
		'desigNo': '60',
		'bsNo': '2821',
		'serialNo': 396,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.8182668518314508,
				'y': 0.5748385505460176,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.47261154895293034,
				'y': 0.6727495292957767,
				'z': 0.5692507308986282
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8182668518314508,
				'y': 0.5748385505460176,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.47261154895293045,
				'y': 0.6727495292957768,
				'z': 0.5692507308986283
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 312.15541666666667,
		'latitude': - 9.430833333333332,
		'magnitude': 3.78,
		'b_v': 0,
		'letter': 'epsilon',
		'constell': 'Aqr',
		'desigNo': '2',
		'bsNo': '7950',
		'serialNo': 397,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.24024239685098156,
				'y': - 0.9707129291172006,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7098895212769498,
				'y': 0.17569103591323362,
				'z': 0.6820480389832652
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.24024239685098156,
				'y': - 0.9707129291172006,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7098895212769499,
				'y': 0.17569103591323365,
				'z': 0.6820480389832653
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 107.14833333333333,
		'latitude': - 70.52722222222222,
		'magnitude': 3.78,
		'b_v': 1.01,
		'letter': 'gamma^2',
		'constell': 'Vol',
		'desigNo': '',
		'bsNo': '2736',
		'serialNo': 398,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.03302967320056381,
				'y': - 0.3168222920305693,
				'z': 0.9479096349129282
			},
			'orthogVtr': {
				'x': 0.9946095570893287,
				'y': - 0.10369102635507804,
				'z': 5.898059818321144e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9946095570893287,
				'y': 0.10369102635507801,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.03302967320056375,
				'y': - 0.3168222920305693,
				'z': 0.9479096349129282
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 220.49625,
		'latitude': 13.654166666666667,
		'magnitude': 3.78,
		'b_v': 0.04,
		'letter': 'zeta',
		'constell': 'Boo',
		'desigNo': '30',
		'bsNo': '5478',
		'serialNo': 399,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.30430173900245405,
				'y': 0.9525756933913874,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6011182780916593,
				'y': - 0.19202813869647553,
				'z': 0.7757460987287564
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.30430173900245405,
				'y': 0.9525756933913874,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6011182780916593,
				'y': - 0.19202813869647553,
				'z': 0.7757460987287564
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 163.5525,
		'latitude': - 58.94638888888888,
		'magnitude': 3.78,
		'b_v': 0.95,
		'constell': '',
		'desigNo': '',
		'bsNo': '4257',
		'serialNo': 400,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8659710424829082,
				'y': 0.5000941447178371,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.07304034256248249,
				'y': - 0.12647782874528363,
				'z': 0.9892767394385829
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 148.055,
		'latitude': 58.955555555555556,
		'magnitude': 3.78,
		'b_v': 0.29,
		'letter': 'upsilon',
		'constell': 'UMa',
		'desigNo': '29',
		'bsNo': '3888',
		'serialNo': 401,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.8905612164576352,
				'y': 0.4548634077846857,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.12411444762221042,
				'y': 0.24299935225109248,
				'z': 0.9620534905591182
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8905612164576352,
				'y': 0.4548634077846857,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.12411444762221042,
				'y': 0.24299935225109248,
				'z': 0.9620534905591182
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 163.57166666666666,
		'latitude': 34.12,
		'magnitude': 3.79,
		'b_v': 1.04,
		'constell': 'LMi',
		'desigNo': '46',
		'bsNo': '4247',
		'serialNo': 402,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.4598645883951301,
				'y': 0.8062914565294798,
				'z': 0.3720465662625413
			},
			'orthogVtr': {
				'x': - 0.39747093421289553,
				'y': - 0.1877601048791469,
				'z': 0.8981998661053674
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5769650223149377,
				'y': 0.8167688553226814,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.19123270177722665,
				'y': 0.13508666415133258,
				'z': 0.9722045293761222
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 47.670833333333334,
		'latitude': 44.9225,
		'magnitude': 3.79,
		'b_v': 0.98,
		'letter': 'kappa',
		'constell': 'Per',
		'desigNo': '27',
		'bsNo': '941',
		'serialNo': 403,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5877841495480218,
				'y': 0.18665765578154248,
				'z': 0.7871903918863897
			},
			'orthogVtr': {
				'x': - 0.6535825189933994,
				'y': 0.683016506432004,
				'z': 0.32606493648913426
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5877841495480218,
				'y': 0.18665765578154248,
				'z': 0.7871903918863897
			},
			'orthogVtr': {
				'x': - 0.6535825189933994,
				'y': 0.683016506432004,
				'z': 0.32606493648913426
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 289.37666666666667,
		'latitude': 53.40138888888889,
		'magnitude': 3.8,
		'b_v': 0.95,
		'letter': 'kappa',
		'constell': 'Cyg',
		'desigNo': '1',
		'bsNo': '7328',
		'main': false,
		'serialNo': 404,
		'letterLabel': {
			'vtr': {
				'x': - 0.4958816570943553,
				'y': - 0.41298336751761866,
				'z': 0.7639019049008607
			},
			'orthogVtr': {
				'x': - 0.8455611630881996,
				'y': 0.430006550847704,
				'z': - 0.3164185293325788
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 303.54583333333335,
		'latitude': 46.794999999999995,
		'magnitude': 3.8,
		'b_v': 1.27,
		'letter': 'omicron^1',
		'constell': 'Cyg',
		'desigNo': '31',
		'bsNo': '7735',
		'main': false,
		'serialNo': 405,
		'letterLabel': {
			'vtr': {
				'x': 0.4417453360961976,
				'y': - 0.6838453917394915,
				'z': 0.5807034856395463
			},
			'orthogVtr': {
				'x': - 0.8134716630554326,
				'y': - 0.03236224917878311,
				'z': 0.5807034856395465
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 48.205,
		'latitude': - 28.919722222222223,
		'magnitude': 3.8,
		'b_v': 0.54,
		'letter': 'alpha',
		'constell': 'For',
		'desigNo': '',
		'bsNo': '963',
		'serialNo': 406,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6381979839329568,
				'y': - 0.7698722837613455,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5023914386717762,
				'y': - 0.416465445072311,
				'z': 0.757733050229449
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6381979839329568,
				'y': - 0.7698722837613455,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5023914386717762,
				'y': - 0.416465445072311,
				'z': 0.757733050229449
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 233.91,
		'latitude': 10.481388888888889,
		'magnitude': 3.8,
		'b_v': 0.27,
		'letter': 'delta',
		'constell': 'Ser',
		'desigNo': '13',
		'bsNo': '5789',
		'serialNo': 407,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.2996370413452148,
				'y': 0.9540532707631615,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7580992310654296,
				'y': - 0.23809426329079436,
				'z': 0.6071216333207198
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.2996370413452148,
				'y': 0.9540532707631615,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7580992310654296,
				'y': - 0.23809426329079436,
				'z': 0.6071216333207198
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 157.13125,
		'latitude': - 58.82916666666667,
		'magnitude': 3.81,
		'b_v': 0.32,
		'constell': '',
		'desigNo': '',
		'bsNo': '4114',
		'serialNo': 408,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.24379096848194654,
				'y': 0.3486366318952486,
				'z': - 0.9049963881626111
			},
			'orthogVtr': {
				'x': - 0.8444673894312253,
				'y': 0.3825617279278477,
				'z': 0.3748617778756197
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 69.05791666666667,
		'latitude': - 30.5275,
		'magnitude': 3.81,
		'b_v': 0.96,
		'letter': 'upsilon^2',
		'constell': 'Eri',
		'desigNo': '52',
		'bsNo': '1464',
		'serialNo': 409,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8995605911866418,
				'y': 0.11995075248817871,
				'z': - 0.42000304732401555
			},
			'orthogVtr': {
				'x': - 0.30983981681066436,
				'y': - 0.8529928066269226,
				'z': 0.4200030473240153
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8551752296646724,
				'y': - 0.5183390073764224,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4169955585678357,
				'y': - 0.6879749883620626,
				'z': 0.5939740057636514
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 235.86958333333334,
		'latitude': 26.241111111111113,
		'magnitude': 3.81,
		'b_v': 0.02,
		'letter': 'gamma',
		'constell': 'CrB',
		'desigNo': '8',
		'bsNo': '5849',
		'main': true,
		'serialNo': 410,
		'letterLabel': {
			'vtr': {
				'x': - 0.39633839965339335,
				'y': - 0.8815873743082493,
				'z': 0.25635829305968205
			},
			'orthogVtr': {
				'x': - 0.7678872100596511,
				'y': 0.1652497577842095,
				'z': - 0.6189036679315005
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.39633839965339335,
				'y': - 0.8815873743082493,
				'z': 0.25635829305968205
			},
			'orthogVtr': {
				'x': - 0.7678872100596511,
				'y': 0.1652497577842095,
				'z': - 0.6189036679315005
			},
			'minZoom': 1.3
		}
	},
	{
		'longitude': 354.6066666666667,
		'latitude': 46.55305555555555,
		'magnitude': 3.81,
		'b_v': 0.98,
		'letter': 'lambda',
		'constell': 'And',
		'desigNo': '16',
		'bsNo': '8961',
		'serialNo': 411,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.31938483865467593,
				'y': 0.2191027823745065,
				'z': 0.9219475557716265
			},
			'orthogVtr': {
				'x': - 0.6551823584429464,
				'y': 0.6518445466144441,
				'z': - 0.3818831813973331
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7275328573296534,
				'y': - 0.6860728397960018,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0443456816734735,
				'y': - 0.0470255323147999,
				'z': 0.9979088434458454
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 173.10625,
		'latitude': 69.23416666666667,
		'magnitude': 3.82,
		'b_v': 1.61,
		'letter': 'lambda',
		'constell': 'Dra',
		'desigNo': '1',
		'bsNo': '4434',
		'main': true,
		'serialNo': 412,
		'letterLabel': {
			'vtr': {
				'x': 0.8589076245804851,
				'y': 0.3407290718961796,
				'z': 0.38233675209463747
			},
			'orthogVtr': {
				'x': - 0.37199919680592297,
				'y': - 0.09802554410216707,
				'z': 0.9230425723005532
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9358851041385454,
				'y': 0.35230536733291984,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.014992726180624158,
				'y': 0.039827576880526905,
				'z': 0.9990940807959473
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 247.94958333333332,
		'latitude': 1.9469444444444444,
		'magnitude': 3.82,
		'b_v': 0.02,
		'letter': 'lambda',
		'constell': 'Oph',
		'desigNo': '10',
		'bsNo': '6149',
		'serialNo': 413,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.09017890092165264,
				'y': 0.9959255824751982,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.9225445973545728,
				'y': - 0.08353441191246411,
				'z': 0.3767405843791291
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.09017890092165264,
				'y': 0.9959255824751982,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.9225445973545731,
				'y': - 0.08353441191246412,
				'z': 0.3767405843791292
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 139.98208333333332,
		'latitude': 36.7275,
		'magnitude': 3.82,
		'b_v': 0.07,
		'constell': 'Lyn',
		'desigNo': '38',
		'bsNo': '3690',
		'serialNo': 414,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.23240875602672956,
				'y': 0.7607850665694443,
				'z': 0.6059639037162481
			},
			'orthogVtr': {
				'x': - 0.7544650480732189,
				'y': - 0.2521710503385374,
				'z': 0.6059639037162481
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.697825159054438,
				'y': 0.716268139310027,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3691495442671773,
				'y': 0.359644419883399,
				'z': 0.8569623709440622
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 30.73875,
		'latitude': 2.8475,
		'magnitude': 3.82,
		'b_v': 0.02,
		'letter': 'alpha',
		'constell': 'Psc',
		'desigNo': '113',
		'bsNo': '596',
		'serialNo': 415,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.057772820263887276,
				'y': - 0.9983297557614701,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5096405965690386,
				'y': 0.02949263448759533,
				'z': 0.8598817632905907
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.057772820263887276,
				'y': - 0.9983297557614701,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5096405965690386,
				'y': 0.02949263448759533,
				'z': 0.8598817632905907
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 264.99,
		'latitude': 45.99777777777778,
		'magnitude': 3.82,
		'b_v': - 0.18,
		'letter': 'iota',
		'constell': 'Her',
		'desigNo': '85',
		'bsNo': '6588',
		'serialNo': 416,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9964622638892022,
				'y': 0.08404139839868281,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.05815935389368629,
				'y': - 0.6895839735116097,
				'z': 0.7218666310549399
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9964622638892022,
				'y': 0.08404139839868281,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.05815935389368629,
				'y': - 0.6895839735116097,
				'z': 0.7218666310549399
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 222.52916666666667,
		'latitude': - 79.11694444444444,
		'magnitude': 3.83,
		'b_v': 1.43,
		'letter': 'alpha',
		'constell': 'Aps',
		'desigNo': '',
		'bsNo': '5470',
		'serialNo': 417,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.36235821751422753,
				'y': - 0.17042909580460103,
				'z': - 0.9163244215359198
			},
			'orthogVtr': {
				'x': - 0.9215950817733723,
				'y': 0.08124816372087969,
				'z': - 0.37955400293385955
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9901113197375246,
				'y': 0.1402839068732303,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.017903828545152635,
				'y': 0.126363627192209,
				'z': 0.9918224068079196
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 209.83541666666667,
		'latitude': - 42.18555555555555,
		'magnitude': 3.83,
		'b_v': - 0.22,
		'letter': 'phi',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5248',
		'serialNo': 418,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7649687966033353,
				'y': - 0.5369150663544935,
				'z': 0.35573157260045835
			},
			'orthogVtr': {
				'x': 0.04095626491236368,
				'y': - 0.5106511089925951,
				'z': - 0.8588119871363354
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.33057953961699943,
				'y': 0.6772486083335165,
				'z': 0.6573062379872323
			},
			'orthogVtr': {
				'x': 0.6910657301580938,
				'y': - 0.3006271213715301,
				'z': 0.6573062379872324
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 156.73458333333335,
		'latitude': - 16.926111111111112,
		'magnitude': 3.83,
		'b_v': 1.46,
		'letter': 'mu',
		'constell': 'Hya',
		'desigNo': '42',
		'bsNo': '4094',
		'serialNo': 419,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.31445355496873534,
				'y': 0.9492728594916873,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.35871165212171174,
				'y': - 0.11882584979705543,
				'z': 0.9258543989484089
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.31445355496873534,
				'y': 0.9492728594916873,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.35871165212171174,
				'y': - 0.11882584979705543,
				'z': 0.9258543989484089
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 133.86041666666668,
		'latitude': - 60.71194444444445,
		'magnitude': 3.84,
		'b_v': - 0.1,
		'constell': '',
		'desigNo': '',
		'bsNo': '3571',
		'serialNo': 420,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8122315943000651,
				'y': - 0.46049290530398246,
				'z': 0.3580867512007001
			},
			'orthogVtr': {
				'x': 0.474741871713642,
				'y': 0.16511678066673025,
				'z': - 0.8644978912548502
			},
			'minZoom': 2
		}
	},
	{
		'longitude': 56.355,
		'latitude': 32.3425,
		'magnitude': 3.84,
		'b_v': 0.02,
		'letter': 'omicron',
		'constell': 'Per',
		'desigNo': '38',
		'bsNo': '1131',
		'serialNo': 421,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7525857309938562,
				'y': - 0.6584942805404183,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.46314456277480115,
				'y': 0.5293227285826203,
				'z': 0.7108548114615163
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7525857309938562,
				'y': - 0.6584942805404183,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.46314456277480115,
				'y': 0.5293227285826203,
				'z': 0.7108548114615163
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 56.10583333333334,
		'latitude': - 64.75222222222222,
		'magnitude': 3.84,
		'b_v': 1.13,
		'letter': 'beta',
		'constell': 'Ret',
		'desigNo': '',
		'bsNo': '1175',
		'serialNo': 422,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6201807227343153,
				'y': - 0.4219625823869164,
				'z': 0.6613043552057609
			},
			'orthogVtr': {
				'x': 0.7475279308727629,
				'y': - 0.06227794433809283,
				'z': 0.6613043552057609
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8590388305674536,
				'y': - 0.3660098558529363,
				'z': 0.35789533804705326
			},
			'orthogVtr': {
				'x': 0.453292867651228,
				'y': - 0.21901540745830322,
				'z': 0.8640357790232992
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 297.02625,
		'latitude': 70.3125,
		'magnitude': 3.84,
		'b_v': 0.89,
		'letter': 'epsilon',
		'constell': 'Dra',
		'desigNo': '63',
		'bsNo': '7582',
		'main': true,
		'serialNo': 423,
		'letterLabel': {
			'vtr': {
				'x': 0.9870392229963362,
				'y': - 0.16047919574446068,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.04815995979009562,
				'y': - 0.2962114127643339,
				'z': 0.9539074468842214
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9870392229963362,
				'y': - 0.16047919574446068,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.04815995979009562,
				'y': - 0.2962114127643339,
				'z': 0.9539074468842214
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 67.39416666666666,
		'latitude': 15.999722222222221,
		'magnitude': 3.84,
		'b_v': 0.95,
		'letter': 'theta^1',
		'constell': 'Tau',
		'desigNo': '77',
		'bsNo': '1411',
		'serialNo': 424,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.5979269504747581,
				'y': 0.8015505984627272,
				'z': 5.645383570663819e-17
			},
			'orthogVtr': {
				'x': - 0.7113042075671426,
				'y': - 0.5306064975887647,
				'z': - 0.46098055166553764
			},
			'minZoom': 2.7
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.08016982732235567,
				'y': 0.941977316223789,
				'z': 0.32596247407781737
			},
			'orthogVtr': {
				'x': - 0.9257662299921446,
				'y': 0.19158641105047083,
				'z': - 0.32596247407781737
			},
			'minZoom': 1.5
		}
	},
	{
		'longitude': 159.51041666666666,
		'latitude': - 48.316944444444445,
		'magnitude': 3.84,
		'b_v': 0.3,
		'constell': '',
		'desigNo': '',
		'bsNo': '4167',
		'serialNo': 425,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6484396610053281,
				'y': - 0.3265253479336571,
				'z': - 0.6876824871931084
			},
			'orthogVtr': {
				'x': - 0.4375773546007545,
				'y': 0.5793262082354864,
				'z': - 0.6876824871931088
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 272.05625,
		'latitude': 28.765833333333333,
		'magnitude': 3.84,
		'b_v': - 0.02,
		'letter': 'omicron',
		'constell': 'Her',
		'desigNo': '103',
		'bsNo': '6779',
		'serialNo': 426,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9978709249766708,
				'y': - 0.06521975993671907,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.05713442391968496,
				'y': - 0.874164218023237,
				'z': 0.48225779157125964
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9978709249766708,
				'y': - 0.06521975993671907,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.05713442391968496,
				'y': - 0.874164218023237,
				'z': 0.48225779157125964
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 158.43291666666667,
		'latitude': 9.216111111111111,
		'magnitude': 3.84,
		'b_v': - 0.15,
		'letter': 'rho',
		'constell': 'Leo',
		'desigNo': '47',
		'bsNo': '4133',
		'serialNo': 427,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.1718719262507813,
				'y': - 0.9851193029104882,
				'z': 1.1411864189870916e-16
			},
			'orthogVtr': {
				'x': 0.3574458170453634,
				'y': - 0.062362904598828345,
				'z': - 0.9318494277547047
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.17187192625078124,
				'y': 0.9851193029104882,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3574458170453633,
				'y': 0.062362904598828206,
				'z': 0.9318494277547045
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 188.38375,
		'latitude': - 72.22944444444444,
		'magnitude': 3.84,
		'b_v': - 0.16,
		'letter': 'gamma',
		'constell': 'Mus',
		'desigNo': '',
		'bsNo': '4773',
		'serialNo': 428,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9532306403178606,
				'y': - 0.3022438524754498,
				'z': 1.2234336570199637e-16
			},
			'orthogVtr': {
				'x': - 0.013449784009095267,
				'y': - 0.04241855084271171,
				'z': - 0.9990093942774076
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9532306403178606,
				'y': - 0.3022438524754498,
				'z': 1.2234336570199637e-16
			},
			'orthogVtr': {
				'x': - 0.013449784009095267,
				'y': - 0.04241855084271171,
				'z': - 0.9990093942774076
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 273.7025,
		'latitude': - 21.052777777777777,
		'magnitude': 3.84,
		'b_v': 0.2,
		'letter': 'mu',
		'constell': 'Sgr',
		'desigNo': '13',
		'bsNo': '6812',
		'serialNo': 429,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.9862179036360574,
				'y': - 0.1654516441371917,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.15408545428462925,
				'y': 0.9184667489879437,
				'z': 0.36424786036628587
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9862179036360574,
				'y': - 0.1654516441371917,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.15408545428462925,
				'y': 0.9184667489879437,
				'z': 0.36424786036628587
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 239.31583333333333,
		'latitude': 15.605555555555556,
		'magnitude': 3.85,
		'b_v': 0.48,
		'letter': 'gamma',
		'constell': 'Ser',
		'desigNo': '41',
		'bsNo': '5933',
		'serialNo': 430,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.17426775809921258,
				'y': - 0.9014786168698177,
				'z': 0.3961906760810445
			},
			'orthogVtr': {
				'x': - 0.8532671048022429,
				'y': - 0.3390696035460026,
				'z': - 0.3961906760810444
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.48012504247494847,
				'y': 0.8772000590449303,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7265768694632085,
				'y': - 0.39768322712170506,
				'z': 0.5602982273995789
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 63.645833333333336,
		'latitude': - 42.25194444444445,
		'magnitude': 3.85,
		'b_v': 1.09,
		'letter': 'alpha',
		'constell': 'Hor',
		'desigNo': '',
		'bsNo': '1326',
		'serialNo': 431,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.612870931712182,
				'y': - 0.38253247902339393,
				'z': 0.6914174741460174
			},
			'orthogVtr': {
				'x': 0.7186238204234603,
				'y': 0.6336860404990081,
				'z': - 0.28639449505302916
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8984573910087098,
				'y': - 0.43906072079135294,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.2912134797010438,
				'y': - 0.5959150769105206,
				'z': 0.7483848811615172
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 153.86833333333334,
		'latitude': - 42.20916666666667,
		'magnitude': 3.85,
		'b_v': 0.05,
		'constell': '',
		'desigNo': '',
		'bsNo': '4023',
		'serialNo': 432,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6648328416830076,
				'y': - 0.3334817177801828,
				'z': - 0.6684214512761208
			},
			'orthogVtr': {
				'x': - 0.34028017446891534,
				'y': 0.6613789884304828,
				'z': - 0.668421451276121
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 279.04,
		'latitude': - 8.230555555555556,
		'magnitude': 3.85,
		'b_v': 1.32,
		'letter': 'alpha',
		'constell': 'Sct',
		'desigNo': '',
		'bsNo': '6973',
		'serialNo': 433,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6772912396469404,
				'y': - 0.7357150105152884,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.719092892418878,
				'y': 0.6619890984507308,
				'z': 0.2113666142157759
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6772912396469404,
				'y': - 0.7357150105152884,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.719092892418878,
				'y': 0.6619890984507308,
				'z': 0.2113666142157759
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 276.11125,
		'latitude': 21.778888888888886,
		'magnitude': 3.85,
		'b_v': 1.17,
		'constell': 'Her',
		'desigNo': '109',
		'bsNo': '6895',
		'serialNo': 434,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.1501454628650779,
				'y': 0.9228293443105181,
				'z': - 0.35474264088272656
			},
			'orthogVtr': {
				'x': 0.9837087668150412,
				'y': 0.10356606477270619,
				'z': - 0.14693921300567392
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9662865766955876,
				'y': - 0.25746893346173333,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.23773272729193132,
				'y': - 0.8922161603530631,
				'z': 0.383970667602589
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 189.66666666666666,
		'latitude': - 48.6375,
		'magnitude': 3.85,
		'b_v': 0.05,
		'letter': 'tau',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '4802',
		'serialNo': 435,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7552074330752332,
				'y': 0.6554858755365495,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.07273422710809901,
				'y': 0.08379956151771521,
				'z': 0.9938246151592472
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7552074330752332,
				'y': 0.6554858755365495,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.07273422710809901,
				'y': 0.08379956151771521,
				'z': 0.9938246151592472
			},
			'minZoom': 1.9
		}
	},
	{
		'longitude': 86.925,
		'latitude': - 51.06083333333333,
		'magnitude': 3.85,
		'b_v': 0.17,
		'letter': 'beta',
		'constell': 'Pic',
		'desigNo': '',
		'bsNo': '2020',
		'serialNo': 436,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7256608130359489,
				'y': 0.41273596636233173,
				'z': - 0.5505137659450106
			},
			'orthogVtr': {
				'x': - 0.6872261069232702,
				'y': - 0.47397771199511934,
				'z': 0.5505137659450102
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9990619221529388,
				'y': - 0.04330445362864595,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.027177441325187325,
				'y': - 0.6270012549374209,
				'z': 0.7785440340725215
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 188.555,
		'latitude': 69.69194444444445,
		'magnitude': 3.85,
		'b_v': - 0.12,
		'letter': 'kappa',
		'constell': 'Dra',
		'desigNo': '5',
		'bsNo': '4787',
		'main': true,
		'serialNo': 437,
		'letterLabel': {
			'vtr': {
				'x': 0.9390925992469683,
				'y': 0.34366421117069074,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.01774315029643745,
				'y': - 0.04848471440756212,
				'z': 0.9986663171882665
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9390925992469683,
				'y': 0.34366421117069074,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.01774315029643745,
				'y': - 0.04848471440756212,
				'z': 0.9986663171882665
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 95.68833333333333,
		'latitude': - 33.44611111111111,
		'magnitude': 3.85,
		'b_v': 0.86,
		'letter': 'delta',
		'constell': 'Col',
		'desigNo': '',
		'bsNo': '2296',
		'serialNo': 438,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.7864015358681359,
				'y': 0.4756765290061765,
				'z': - 0.3940868738449345
			},
			'orthogVtr': {
				'x': - 0.6121541535674617,
				'y': 0.6855383491338987,
				'z': - 0.3940868738449345
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9608015359477536,
				'y': - 0.17712364078036033,
				'z': 0.2132782792436849
			},
			'orthogVtr': {
				'x': 0.26461385425955264,
				'y': - 0.8153883763319812,
				'z': 0.5148993143097
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 269.2133333333333,
		'latitude': 37.24916666666667,
		'magnitude': 3.86,
		'b_v': 1.35,
		'letter': 'theta',
		'constell': 'Her',
		'desigNo': '91',
		'bsNo': '6695',
		'serialNo': 439,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9998370349052303,
				'y': 0.018052801220787427,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.014368870402026033,
				'y': - 0.7958060692075019,
				'z': 0.6053810665819296
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9998370349052303,
				'y': 0.018052801220787427,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.014368870402026033,
				'y': - 0.7958060692075019,
				'z': 0.6053810665819296
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 14.432916666666667,
		'latitude': 38.59388888888889,
		'magnitude': 3.86,
		'b_v': 0.13,
		'letter': 'mu',
		'constell': 'And',
		'desigNo': '37',
		'bsNo': '269',
		'serialNo': 440,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5560084884620997,
				'y': - 0.4580715830254868,
				'z': 0.6935596481793154
			},
			'orthogVtr': {
				'x': - 0.3434040402204117,
				'y': 0.6332840433625988,
				'z': 0.6935596481793156
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5560084884620997,
				'y': - 0.4580715830254868,
				'z': 0.6935596481793154
			},
			'orthogVtr': {
				'x': - 0.3434040402204117,
				'y': 0.6332840433625988,
				'z': 0.6935596481793156
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 244.26083333333332,
		'latitude': - 63.72833333333333,
		'magnitude': 3.86,
		'b_v': 1.11,
		'letter': 'delta',
		'constell': 'TrA',
		'desigNo': '',
		'bsNo': '6030',
		'serialNo': 441,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.29697321926142317,
				'y': 0.44038950450732495,
				'z': 0.8472685473693095
			},
			'orthogVtr': {
				'x': 0.935338197578329,
				'y': - 0.0444574753206763,
				'z': 0.3509501232925192
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.29697321926142317,
				'y': 0.44038950450732495,
				'z': 0.8472685473693095
			},
			'orthogVtr': {
				'x': 0.935338197578329,
				'y': - 0.0444574753206763,
				'z': 0.3509501232925192
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 335.64,
		'latitude': - 1.298611111111111,
		'magnitude': 3.86,
		'b_v': - 0.06,
		'letter': 'gamma',
		'constell': 'Aqr',
		'desigNo': '48',
		'bsNo': '8518',
		'serialNo': 442,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.02487662631709297,
				'y': - 0.999690528845342,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4122349988967019,
				'y': 0.010258190636481458,
				'z': 0.9110197995705154
			},
			'minZoom': 1.3
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.02487662631709297,
				'y': - 0.999690528845342,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4122349988967019,
				'y': 0.010258190636481458,
				'z': 0.9110197995705154
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 82.95875,
		'latitude': - 35.45861111111111,
		'magnitude': 3.86,
		'b_v': 1.13,
		'letter': 'epsilon',
		'constell': 'Col',
		'desigNo': '',
		'bsNo': '1862',
		'serialNo': 443,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.13712336930478639,
				'y': - 0.7966770444418345,
				'z': 0.5886449426011632
			},
			'orthogVtr': {
				'x': 0.9855086958164192,
				'y': 0.169624911113376,
				'z': 2.7755575615628914e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.13712336930478639,
				'y': - 0.7966770444418345,
				'z': 0.5886449426011632
			},
			'orthogVtr': {
				'x': 0.9855086958164192,
				'y': 0.169624911113376,
				'z': 2.7755575615628914e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 249.04708333333335,
		'latitude': - 78.93277777777779,
		'magnitude': 3.86,
		'b_v': 0.92,
		'letter': 'gamma',
		'constell': 'Aps',
		'desigNo': '',
		'bsNo': '6102',
		'serialNo': 444,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.9975627159176729,
				'y': - 0.06977555310390726,
				'z': 1.2048080629842173e-16
			},
			'orthogVtr': {
				'x': - 0.01250846029118445,
				'y': - 0.17883016421870124,
				'z': - 0.9838004425627467
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9975627159176729,
				'y': 0.06977555310390729,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.012508460291184574,
				'y': 0.17883016421870124,
				'z': 0.9838004425627467
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 69.74583333333334,
		'latitude': - 14.271111111111113,
		'magnitude': 3.86,
		'b_v': 1.08,
		'constell': 'Eri',
		'desigNo': '53',
		'bsNo': '1481',
		'serialNo': 445,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.936779125509408,
				'y': 0.1891569905249289,
				'z': 0.2943883539567776
			},
			'orthogVtr': {
				'x': - 0.09941448704289756,
				'y': 0.9505010556651775,
				'z': - 0.2943883539567776
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5921062141854911,
				'y': - 0.8058599326948358,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7326995300579213,
				'y': - 0.5383515512768022,
				'z': 0.4163280027703661
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 220.99625,
		'latitude': - 5.733333333333333,
		'magnitude': 3.87,
		'b_v': 0.39,
		'letter': 'mu',
		'constell': 'Vir',
		'desigNo': '107',
		'bsNo': '5487',
		'serialNo': 446,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.13186331176144805,
				'y': - 0.9912679087972652,
				'z': 9.277830142714791e-17
			},
			'orthogVtr': {
				'x': - 0.6470283416657862,
				'y': - 0.08607087869826109,
				'z': - 0.75759232369483
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.13186331176144797,
				'y': 0.9912679087972652,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6470283416657862,
				'y': 0.08607087869826097,
				'z': 0.75759232369483
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 209.94208333333333,
		'latitude': - 44.888333333333335,
		'magnitude': 3.87,
		'b_v': - 0.21,
		'letter': 'upsilon^1',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5249',
		'serialNo': 447,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.2320919034590863,
				'y': - 0.266798482801161,
				'z': - 0.9353886453895711
			},
			'orthogVtr': {
				'x': - 0.754474972654636,
				'y': 0.6563288167053053,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5031500314364687,
				'y': - 0.004676506771847055,
				'z': 0.8641864244188827
			},
			'orthogVtr': {
				'x': 0.6082262587877607,
				'y': - 0.7084681194995301,
				'z': - 0.35795773741301284
			},
			'minZoom': 1.3
		}
	},
	{
		'longitude': 298.3408333333333,
		'latitude': 1.0516666666666667,
		'magnitude': 3.87,
		'b_v': 0.63,
		'letter': 'eta',
		'constell': 'Aql',
		'desigNo': '55',
		'bsNo': '7570',
		'serialNo': 448,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.37220593318480905,
				'y': 0.9101769435078846,
				'z': 0.18177094049564418
			},
			'orthogVtr': {
				'x': 0.7976112919819526,
				'y': 0.413812834054364,
				'z': - 0.4388338697898969
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.03864081663990113,
				'y': - 0.9992531647632655,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8793337916198237,
				'y': - 0.03400357087215276,
				'z': 0.4749903578847124
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 56.71791666666667,
		'latitude': 24.421111111111113,
		'magnitude': 3.87,
		'b_v': - 0.06,
		'constell': 'Tau',
		'desigNo': '20',
		'bsNo': '1149',
		'serialNo': 449,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.6374986396289554,
				'y': 0.770451480932596,
				'z': - 2.708909063480097e-8
			},
			'orthogVtr': {
				'x': - 0.5864561924537446,
				'y': - 0.48525449260855064,
				'z': - 0.6485346650225216
			},
			'minZoom': 6.6
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.2978547393566535,
				'y': 0.7431556889989788,
				'z': 0.5991679031383718
			},
			'orthogVtr': {
				'x': - 0.8133990013756425,
				'y': 0.5261055302659968,
				'z': - 0.24818347161856252
			},
			'minZoom': 2.6
		}
	},
	{
		'longitude': 239.49208333333334,
		'latitude': - 29.26388888888889,
		'magnitude': 3.87,
		'b_v': - 0.2,
		'letter': 'rho',
		'constell': 'Sco',
		'desigNo': '5',
		'bsNo': '5928',
		'serialNo': 450,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.8808581851959609,
				'y': - 0.08089313732657066,
				'z': 0.46641736449958937
			},
			'orthogVtr': {
				'x': 0.1672004064129933,
				'y': - 0.8686189418776148,
				'z': - 0.4664173644995893
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8777916737665471,
				'y': - 0.4071415919917014,
				'z': 0.2524232587076451
			},
			'orthogVtr': {
				'x': - 0.18261680042514078,
				'y': - 0.7715427985054267,
				'z': - 0.609403654630409
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 131.65541666666667,
		'latitude': - 46.10611111111111,
		'magnitude': 3.87,
		'b_v': 0.02,
		'constell': '',
		'desigNo': '',
		'bsNo': '3487',
		'serialNo': 451,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.06456715020100584,
				'y': - 0.6093649788789177,
				'z': 0.7902565441872765
			},
			'orthogVtr': {
				'x': 0.885142911584317,
				'y': - 0.3307171571243498,
				'z': - 0.32733497835646297
			},
			'minZoom': 3.5
		}
	},
	{
		'longitude': 228.29,
		'latitude': - 48.80305555555555,
		'magnitude': 3.88,
		'b_v': - 0.03,
		'letter': 'kappa^1',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5646',
		'serialNo': 452,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7860087999929005,
				'y': 0.0554325986765124,
				'z': - 0.6157250955886802
			},
			'orthogVtr': {
				'x': - 0.43604636845717876,
				'y': 0.6563125560414165,
				'z': 0.6157250955886798
			},
			'minZoom': 0.6
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7860087999929005,
				'y': - 0.05543259867651251,
				'z': 0.6157250955886802
			},
			'orthogVtr': {
				'x': 0.4360463684571787,
				'y': - 0.6563125560414165,
				'z': - 0.6157250955886799
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 347.8358333333333,
		'latitude': - 45.151666666666664,
		'magnitude': 3.88,
		'b_v': 1,
		'letter': 'iota',
		'constell': 'Gru',
		'desigNo': '',
		'bsNo': '8820',
		'serialNo': 453,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7169361520295436,
				'y': - 0.6971388340302607,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.10359622130352464,
				'y': 0.10653814224746813,
				'z': 0.9888970862420869
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7169361520295436,
				'y': - 0.6971388340302607,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.10359622130352464,
				'y': 0.10653814224746813,
				'z': 0.9888970862420869
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 2.5733333333333333,
		'latitude': - 45.651111111111106,
		'magnitude': 3.88,
		'b_v': 1.01,
		'letter': 'epsilon',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '25',
		'serialNo': 454,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.7154489843552462,
				'y': - 0.6986649774999795,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.02192752012439479,
				'y': - 0.022454284253038765,
				'z': 0.9995073731493322
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7154489843552462,
				'y': - 0.6986649774999795,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.021927520124394785,
				'y': - 0.02245428425303876,
				'z': 0.999507373149332
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 148.43875,
		'latitude': 25.92388888888889,
		'magnitude': 3.88,
		'b_v': 1.22,
		'letter': 'mu',
		'constell': 'Leo',
		'desigNo': '24',
		'bsNo': '3905',
		'serialNo': 455,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.49551310161581724,
				'y': 0.8686004640380252,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.40888667467686507,
				'y': 0.2332588028293309,
				'z': 0.8822709437436568
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.49551310161581724,
				'y': 0.8686004640380252,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.40888667467686507,
				'y': 0.2332588028293309,
				'z': 0.8822709437436568
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 299.24083333333334,
		'latitude': 35.130833333333335,
		'magnitude': 3.89,
		'b_v': 1.02,
		'letter': 'eta',
		'constell': 'Cyg',
		'desigNo': '21',
		'bsNo': '7615',
		'main': true,
		'serialNo': 456,
		'letterLabel': {
			'vtr': {
				'x': 0.8214468603817761,
				'y': - 0.570285065181373,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.40697036505526873,
				'y': - 0.586206003021934,
				'z': 0.7005266904178811
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8214468603817761,
				'y': - 0.570285065181373,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.40697036505526873,
				'y': - 0.586206003021934,
				'z': 0.7005266904178811
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 103.715,
		'latitude': - 24.20722222222222,
		'magnitude': 3.89,
		'b_v': 1.74,
		'letter': 'omicron^1',
		'constell': 'CMa',
		'desigNo': '16',
		'bsNo': '2580',
		'serialNo': 457,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.04337326556564319,
				'y': 0.902605235879835,
				'z': - 0.4282785868993216
			},
			'orthogVtr': {
				'x': - 0.9753753345390956,
				'y': 0.13104435442479656,
				'z': 0.1773987991676833
			},
			'minZoom': 1.3
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9753753345390954,
				'y': - 0.1310443544247969,
				'z': - 0.17739879916768314
			},
			'orthogVtr': {
				'x': 0.043373265565643554,
				'y': 0.902605235879835,
				'z': - 0.42827858689932163
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 138.81833333333333,
		'latitude': 2.2397222222222224,
		'magnitude': 3.89,
		'b_v': - 0.06,
		'letter': 'theta',
		'constell': 'Hya',
		'desigNo': '22',
		'bsNo': '3665',
		'serialNo': 458,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.05189532255302435,
				'y': 0.9986525299107382,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6570590952767543,
				'y': 0.03414430211159962,
				'z': 0.7530654101387242
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.05189532255302435,
				'y': 0.9986525299107382,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6570590952767543,
				'y': 0.03414430211159962,
				'z': 0.7530654101387242
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 44.32083333333333,
		'latitude': - 8.829444444444444,
		'magnitude': 3.89,
		'b_v': 1.09,
		'letter': 'eta',
		'constell': 'Eri',
		'desigNo': '3',
		'bsNo': '874',
		'serialNo': 459,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.21217436277847995,
				'y': - 0.9772318249932029,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6746768555112073,
				'y': - 0.14648431235901946,
				'z': 0.7234317430623395
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.21217436277847995,
				'y': - 0.9772318249932029,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6746768555112073,
				'y': - 0.14648431235901946,
				'z': 0.7234317430623395
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 185.20041666666665,
		'latitude': - 0.7638888888888888,
		'magnitude': 3.89,
		'b_v': 0.03,
		'letter': 'eta',
		'constell': 'Vir',
		'desigNo': '15',
		'bsNo': '4689',
		'serialNo': 460,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.08884834327885334,
				'y': - 0.38152820192181586,
				'z': 0.9200772810122577
			},
			'orthogVtr': {
				'x': - 0.022312121986640072,
				'y': - 0.9242610504690001,
				'z': - 0.38110848822663856
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.013387076135551524,
				'y': 0.9999103890812122,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.09062364527806537,
				'y': 0.0012132943634413434,
				'z': 0.9958844726339009
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 170.4525,
		'latitude': - 54.58694444444445,
		'magnitude': 3.9,
		'b_v': - 0.16,
		'letter': 'pi',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '4390',
		'serialNo': 461,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.8187864394946806,
				'y': 0.5740982202547085,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0551785310569233,
				'y': - 0.07869634739609584,
				'z': 0.9953703906671694
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8187864394946806,
				'y': 0.5740982202547085,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0551785310569233,
				'y': - 0.07869634739609584,
				'z': 0.9953703906671694
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 145.1875,
		'latitude': - 1.2230555555555558,
		'magnitude': 3.9,
		'b_v': 1.31,
		'letter': 'iota',
		'constell': 'Hya',
		'desigNo': '35',
		'bsNo': '3845',
		'serialNo': 462,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': - 0.02599480294186994,
				'y': 0.9996620780143726,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5705697644224152,
				'y': - 0.014836862292716272,
				'z': 0.8211151024334266
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.02599480294186994,
				'y': 0.9996620780143726,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5705697644224152,
				'y': - 0.014836862292716272,
				'z': 0.8211151024334266
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 203.01625,
		'latitude': - 39.49722222222222,
		'magnitude': 3.9,
		'b_v': 1.19,
		'constell': '',
		'desigNo': '',
		'bsNo': '5089',
		'serialNo': 463,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.04765072048523236,
				'y': - 0.4710357759516309,
				'z': - 0.8808261500494199
			},
			'orthogVtr': {
				'x': - 0.702358164731772,
				'y': 0.611209772207698,
				'z': - 0.36485013744334926
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 234.12708333333333,
		'latitude': - 14.846666666666668,
		'magnitude': 3.91,
		'b_v': 1.01,
		'letter': 'gamma',
		'constell': 'Lib',
		'desigNo': '38',
		'bsNo': '5787',
		'serialNo': 464,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4121581775546235,
				'y': 0.9111123073885302,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7136435133220727,
				'y': 0.32282958696668673,
				'z': 0.6216864110403632
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 61.0225,
		'latitude': 6.036666666666666,
		'magnitude': 3.91,
		'b_v': 0.03,
		'letter': 'nu',
		'constell': 'Tau',
		'desigNo': '38',
		'bsNo': '1251',
		'serialNo': 465,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.21326256107350852,
				'y': - 0.9769949232439072,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8499455517977629,
				'y': 0.1855296899062548,
				'z': 0.4931240139584419
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 126.63375,
		'latitude': - 3.9644444444444447,
		'magnitude': 3.91,
		'b_v': - 0.01,
		'constell': '',
		'desigNo': '',
		'bsNo': '3314',
		'serialNo': 466,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.11536911779843341,
				'y': - 0.9933226900954247,
				'z': 7.338957780249538e-17
			},
			'orthogVtr': {
				'x': 0.7952004531115909,
				'y': 0.09235827960356514,
				'z': - 0.5992713805612528
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 187.24833333333333,
		'latitude': - 50.327222222222225,
		'magnitude': 3.91,
		'b_v': - 0.19,
		'letter': 'sigma',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '4743',
		'serialNo': 467,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7330154528544104,
				'y': - 0.5631978889483038,
				'z': 0.3814400133190247
			},
			'orthogVtr': {
				'x': 0.24823145049617926,
				'y': - 0.3006085402609512,
				'z': - 0.9208776533865631
			},
			'minZoom': 1.3
		}
	},
	{
		'longitude': 245.06708333333333,
		'latitude': 46.2725,
		'magnitude': 3.91,
		'b_v': - 0.15,
		'letter': 'tau',
		'constell': 'Her',
		'desigNo': '22',
		'bsNo': '6092',
		'serialNo': 468,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.23441136475738863,
				'y': - 0.5813258438419878,
				'z': 0.7791736490372216
			},
			'orthogVtr': {
				'x': - 0.9274382723143699,
				'y': - 0.37397627069980893,
				'z': 0
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 255.24,
		'latitude': 30.901666666666664,
		'magnitude': 3.92,
		'b_v': - 0.02,
		'letter': 'epsilon',
		'constell': 'Her',
		'desigNo': '58',
		'bsNo': '6324',
		'serialNo': 469,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8804066946847391,
				'y': - 0.26289661565170114,
				'z': 0.3946763502329146
			},
			'orthogVtr': {
				'x': - 0.42082711786611615,
				'y': - 0.816783395665781,
				'z': 0.39467635023291464
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 319.1745833333333,
		'latitude': 5.321111111111111,
		'magnitude': 3.92,
		'b_v': 0.55,
		'letter': 'alpha',
		'constell': 'Equ',
		'desigNo': '8',
		'bsNo': '8131',
		'serialNo': 470,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.12216282343728713,
				'y': - 0.992510072780035,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6460635597425899,
				'y': - 0.07952055172299591,
				'z': 0.7591300011370934
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 290.6716666666667,
		'latitude': - 17.81277777777778,
		'magnitude': 3.92,
		'b_v': 0.23,
		'letter': 'rho^1',
		'constell': 'Sgr',
		'desigNo': '44',
		'bsNo': '7340',
		'serialNo': 471,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6587506466174085,
				'y': - 0.5995933064641124,
				'z': - 0.4544617172266323
			},
			'orthogVtr': {
				'x': - 0.6731208025395061,
				'y': - 0.7395325450502984,
				'z': - 8.326672684688674e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 270.3804166666667,
		'latitude': 2.9319444444444445,
		'magnitude': 3.93,
		'b_v': 0.03,
		'constell': 'Oph',
		'desigNo': '67',
		'bsNo': '6714',
		'serialNo': 472,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.12838786844727296,
				'y': 0.9903818913028806,
				'z': - 0.051577753100488906
			},
			'orthogVtr': {
				'x': 0.9917018644462171,
				'y': - 0.12855898278182293,
				'z': - 1.0408340855860843e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 241.95833333333334,
		'latitude': - 20.71527777777778,
		'magnitude': 3.93,
		'b_v': - 0.05,
		'letter': 'omega^1',
		'constell': 'Sco',
		'desigNo': '9',
		'bsNo': '5993',
		'serialNo': 473,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6432502595252534,
				'y': - 0.5174495753755519,
				'z': - 0.5643359288263998
			},
			'orthogVtr': {
				'x': - 0.6267973506151787,
				'y': 0.7791823158040695,
				'z': - 8.326672684688674e-17
			},
			'minZoom': 2
		}
	},
	{
		'longitude': 6.765,
		'latitude': - 43.58277777777778,
		'magnitude': 3.93,
		'b_v': 0.18,
		'letter': 'kappa',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '100',
		'serialNo': 474,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.06160558144947463,
				'y': - 0.05904197279192839,
				'z': 0.9963527476667636
			},
			'orthogVtr': {
				'x': 0.6919254645258897,
				'y': 0.7219689408420782,
				'z': 6.938893903907228e-17
			},
			'minZoom': 1.5
		}
	},
	{
		'longitude': 167.33583333333334,
		'latitude': - 59.07,
		'magnitude': 3.93,
		'b_v': 1.23,
		'letter': 'v382',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '4337',
		'serialNo': 475,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8193441629965232,
				'y': 0.42905489956484705,
				'z': 0.3802460199961675
			},
			'orthogVtr': {
				'x': 0.27782532192805043,
				'y': - 0.2830160589108474,
				'z': 0.9179950985131384
			},
			'minZoom': 0.8
		}
	},
	{
		'longitude': 22.994583333333335,
		'latitude': - 48.98222222222223,
		'magnitude': 3.93,
		'b_v': 0.97,
		'letter': 'delta',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '440',
		'serialNo': 476,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.780595958072954,
				'y': - 0.6250359591576851,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.16024487954164984,
				'y': - 0.20012689420408566,
				'z': 0.966576848883165
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 43.8775,
		'latitude': 52.83277777777778,
		'magnitude': 3.93,
		'b_v': 0.76,
		'letter': 'tau',
		'constell': 'Per',
		'desigNo': '18',
		'bsNo': '854',
		'serialNo': 477,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7624894755206492,
				'y': - 0.0792634684206206,
				'z': 0.6421270141445371
			},
			'orthogVtr': {
				'x': - 0.4785043609916411,
				'y': 0.5989210918124378,
				'z': 0.6421270141445371
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 69.29875,
		'latitude': - 3.3177777777777777,
		'magnitude': 3.93,
		'b_v': - 0.21,
		'letter': 'nu',
		'constell': 'Eri',
		'desigNo': '48',
		'bsNo': '1463',
		'serialNo': 478,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.16183188192260092,
				'y': 0.9868183429554751,
				'z': 4.379541989586213e-17
			},
			'orthogVtr': {
				'x': - 0.9215585077112031,
				'y': 0.1511296873120819,
				'z': - 0.35761674244650954
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 115.39875,
		'latitude': - 72.64777777777779,
		'magnitude': 3.93,
		'b_v': 1.03,
		'letter': 'zeta',
		'constell': 'Vol',
		'desigNo': '',
		'bsNo': '3024',
		'serialNo': 479,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4123558100440529,
				'y': - 0.19587079861626988,
				'z': 0.8897175485356787
			},
			'orthogVtr': {
				'x': 0.9019970520407672,
				'y': - 0.22491040556381203,
				'z': 0.36853307528482054
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 17.279166666666665,
		'latitude': - 55.152499999999996,
		'magnitude': 3.94,
		'b_v': - 0.12,
		'letter': 'zeta',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '338',
		'serialNo': 480,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.83275714079766,
				'y': 0.5536384600535862,
				'z': 1.2068800459438706e-16
			},
			'orthogVtr': {
				'x': - 0.09396345331361186,
				'y': 0.14133544247150803,
				'z': - 0.9854923450452389
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 314.45666666666665,
		'latitude': 41.23527777777778,
		'magnitude': 3.94,
		'b_v': 0.03,
		'letter': 'nu',
		'constell': 'Cyg',
		'desigNo': '58',
		'bsNo': '8028',
		'main': false,
		'serialNo': 481,
		'letterLabel': {
			'vtr': {
				'x': - 0.33506975308163733,
				'y': - 0.41934429754628966,
				'z': 0.8437289971816895
			},
			'orthogVtr': {
				'x': - 0.7812373515175889,
				'y': 0.6242340911819726,
				'z': 2.7755575615628914e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 131.41916666666665,
		'latitude': 18.08888888888889,
		'magnitude': 3.94,
		'b_v': 1.08,
		'letter': 'delta',
		'constell': 'Cnc',
		'desigNo': '47',
		'bsNo': '3461',
		'serialNo': 482,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.759931362502705,
				'y': - 0.05158239525209146,
				'z': 0.6479533785580868
			},
			'orthogVtr': {
				'x': - 0.16441506616825025,
				'y': - 0.9491753872202859,
				'z': - 0.26839107718422767
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 116.1275,
		'latitude': - 28.997500000000002,
		'magnitude': 3.94,
		'b_v': 0.16,
		'constell': 'Pup',
		'desigNo': '3',
		'bsNo': '2996',
		'serialNo': 483,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7509375954834014,
				'y': 0.3299665385020881,
				'z': - 0.5720269321968657
			},
			'orthogVtr': {
				'x': - 0.5364141090319554,
				'y': 0.8100115540258346,
				'z': - 0.23694131335861704
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 115.52083333333333,
		'latitude': - 9.593055555555557,
		'magnitude': 3.94,
		'b_v': 1.02,
		'letter': 'alpha',
		'constell': 'Mon',
		'desigNo': '26',
		'bsNo': '2970',
		'serialNo': 484,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3651925870154684,
				'y': 0.9309319923544092,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8283519842774082,
				'y': - 0.32495177583551926,
				'z': 0.4563324813390156
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 99.36208333333333,
		'latitude': - 19.271944444444443,
		'magnitude': 3.95,
		'b_v': 1.04,
		'letter': 'nu^2',
		'constell': 'CMa',
		'desigNo': '7',
		'bsNo': '2429',
		'serialNo': 485,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9189301848576099,
				'y': - 0.2988480643407747,
				'z': 0.25740464214409803
			},
			'orthogVtr': {
				'x': 0.363300807828664,
				'y': - 0.8954079367716756,
				'z': 0.25740464214409803
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 31.24125,
		'latitude': 72.505,
		'magnitude': 3.95,
		'b_v': 0,
		'constell': 'Cas',
		'desigNo': '50',
		'bsNo': '580',
		'main': false,
		'serialNo': 486,
		'letterLabel': {
			'vtr': {
				'x': 0.654059919209917,
				'y': - 0.2904487472848313,
				'z': - 0.6984591235597035
			},
			'orthogVtr': {
				'x': 0.7114361513222477,
				'y': - 0.07754647192489891,
				'z': 0.6984591235597031
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 62.48458333333333,
		'latitude': 47.7575,
		'magnitude': 3.96,
		'b_v': - 0.03,
		'letter': 'MX',
		'constell': 'Per',
		'desigNo': '48',
		'bsNo': '1273',
		'serialNo': 487,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.230658527160232,
				'y': - 0.5498031020346887,
				'z': - 0.8028157901046206
			},
			'orthogVtr': {
				'x': 0.9221369869390198,
				'y': - 0.38686351251963,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 137.91875,
		'latitude': - 62.38916666666667,
		'magnitude': 3.96,
		'b_v': - 0.18,
		'constell': '',
		'desigNo': '',
		'bsNo': '3663',
		'serialNo': 488,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9322249066071691,
				'y': - 0.3618794322716544,
				'z': 1.1640743258872022e-16
			},
			'orthogVtr': {
				'x': 0.11240184170078049,
				'y': 0.28955444006368686,
				'z': - 0.9505388220486723
			},
			'minZoom': 2.4
		}
	},
	{
		'longitude': 304.00333333333333,
		'latitude': 47.76861111111111,
		'magnitude': 3.96,
		'b_v': 1.45,
		'letter': 'omicron^2',
		'constell': 'Cyg',
		'desigNo': '32',
		'bsNo': '7751',
		'main': false,
		'serialNo': 489,
		'letterLabel': {
			'vtr': {
				'x': - 0.4521680687226827,
				'y': 0.6713998753905623,
				'z': - 0.587167986996172
			},
			'orthogVtr': {
				'x': 0.8088620052775308,
				'y': 0.031241182200337725,
				'z': - 0.5871679869961721
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 135.4425,
		'latitude': 41.71222222222222,
		'magnitude': 3.96,
		'b_v': 0.46,
		'constell': '',
		'desigNo': '',
		'bsNo': '3579',
		'serialNo': 490,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6010593736114778,
				'y': - 0.13901464733056548,
				'z': - 0.787021319419834
			},
			'orthogVtr': {
				'x': 0.5964861513722585,
				'y': 0.733438200218044,
				'z': 0.3259949043804631
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 89.92083333333333,
		'latitude': - 42.815,
		'magnitude': 3.96,
		'b_v': 1.15,
		'letter': 'eta',
		'constell': 'Col',
		'desigNo': '',
		'bsNo': '2120',
		'serialNo': 491,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9999988879589149,
				'y': - 0.0014913352854216695,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0010939708804082009,
				'y': - 0.7335504460744521,
				'z': 0.6796341267856443
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 290.97291666666666,
		'latitude': - 44.42444444444444,
		'magnitude': 3.96,
		'b_v': - 0.09,
		'letter': 'beta^1',
		'constell': 'Sgr',
		'desigNo': '',
		'bsNo': '7337',
		'serialNo': 492,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9553624008465148,
				'y': - 0.07720872998902825,
				'z': 0.2851692393338812
			},
			'orthogVtr': {
				'x': 0.14812196538735353,
				'y': 0.7099883630905314,
				'z': 0.688459445171475
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 350.9716666666667,
		'latitude': - 20.005,
		'magnitude': 3.96,
		'b_v': 1.08,
		'constell': 'Aqr',
		'desigNo': '98',
		'bsNo': '8892',
		'serialNo': 493,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2666087454063055,
				'y': 0.8863731349943635,
				'z': 0.37850025420485467
			},
			'orthogVtr': {
				'x': 0.2601855243473874,
				'y': 0.31194356458400535,
				'z': - 0.9137804470630239
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 291.27375,
		'latitude': - 40.581388888888895,
		'magnitude': 3.96,
		'b_v': - 0.11,
		'letter': 'alpha',
		'constell': 'Sgr',
		'desigNo': '',
		'bsNo': '7348',
		'serialNo': 494,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9207967023764222,
				'y': 0.39004286032781943,
				'z': 8.651925912438461e-17
			},
			'orthogVtr': {
				'x': 0.27604489644554947,
				'y': - 0.6516751265265338,
				'z': - 0.7064833647107289
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 66.17375,
		'latitude': - 33.977222222222224,
		'magnitude': 3.97,
		'b_v': 1.47,
		'constell': 'Eri',
		'desigNo': '43',
		'bsNo': '1393',
		'serialNo': 495,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.33071682664010044,
				'y': - 0.8236216692518085,
				'z': 0.460731729443465
			},
			'orthogVtr': {
				'x': 0.8822738184474603,
				'y': - 0.09653591438511963,
				'z': 0.4607317294434651
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 238.01875,
		'latitude': - 33.67916666666667,
		'magnitude': 3.97,
		'b_v': - 0.05,
		'letter': 'chi',
		'constell': 'Lup',
		'desigNo': '5',
		'bsNo': '5883',
		'serialNo': 496,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.43918487958643676,
				'y': - 0.5525796662018247,
				'z': - 0.708358916117336
			},
			'orthogVtr': {
				'x': - 0.7828543851190797,
				'y': 0.6222049595590091,
				'z': - 1.3877787807814457e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 130.19708333333332,
		'latitude': - 35.37111111111111,
		'magnitude': 3.97,
		'b_v': 0.94,
		'letter': 'beta',
		'constell': 'Pyx',
		'desigNo': '',
		'bsNo': '3438',
		'serialNo': 497,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.41898648919435216,
				'y': - 0.4608486181213303,
				'z': 0.7823483067331657
			},
			'orthogVtr': {
				'x': 0.7399135413639395,
				'y': - 0.6727019780751905,
				'z': 1.1102230246251565e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 300.64666666666665,
		'latitude': - 72.86194444444443,
		'magnitude': 3.97,
		'b_v': - 0.03,
		'letter': 'epsilon',
		'constell': 'Pav',
		'desigNo': '',
		'bsNo': '7590',
		'serialNo': 498,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9878703010093035,
				'y': - 0.15528125573870175,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0393664347296382,
				'y': 0.25044189358869445,
				'z': 0.9673309370388121
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 337.57708333333335,
		'latitude': - 43.40555555555555,
		'magnitude': 3.97,
		'b_v': 1.02,
		'letter': 'delta^1',
		'constell': 'Gru',
		'desigNo': '',
		'bsNo': '8556',
		'serialNo': 499,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6426615211885502,
				'y': 0.35409565153531286,
				'z': - 0.6794133048059929
			},
			'orthogVtr': {
				'x': - 0.3687375099781681,
				'y': - 0.6343738724030956,
				'z': - 0.6794133048059934
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 88.17583333333333,
		'latitude': 39.151944444444446,
		'magnitude': 3.97,
		'b_v': 1.13,
		'letter': 'nu',
		'constell': 'Aur',
		'desigNo': '32',
		'bsNo': '2012',
		'serialNo': 500,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9992365793616446,
				'y': - 0.0390673580581037,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.030280379601579463,
				'y': 0.7744896107347128,
				'z': 0.63186148915342
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 183.14333333333335,
		'latitude': - 52.465833333333336,
		'magnitude': 3.97,
		'b_v': - 0.16,
		'letter': 'rho',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '4638',
		'serialNo': 501,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7408177595622778,
				'y': - 0.552182826449869,
				'z': 0.38246983317767824
			},
			'orthogVtr': {
				'x': 0.2848481835768658,
				'y': - 0.2574115327835496,
				'z': - 0.9233638584561257
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 109.20458333333333,
		'latitude': - 67.98916666666666,
		'magnitude': 3.97,
		'b_v': 0.76,
		'letter': 'delta',
		'constell': 'Vol',
		'desigNo': '',
		'bsNo': '2803',
		'serialNo': 502,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.991274550913794,
				'y': 0.13181337075826635,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.04665208758728477,
				'y': - 0.35083714881311884,
				'z': 0.9352736913526595
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 341.8441666666667,
		'latitude': 23.658055555555553,
		'magnitude': 3.97,
		'b_v': 1.07,
		'letter': 'lambda',
		'constell': 'Peg',
		'desigNo': '47',
		'bsNo': '8667',
		'serialNo': 503,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4186932183885674,
				'y': - 0.9081277381929391,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2591927335935536,
				'y': - 0.1195010737444946,
				'z': 0.9584042050336664
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 60.02625,
		'latitude': 35.84,
		'magnitude': 3.98,
		'b_v': 0.02,
		'letter': 'xi',
		'constell': 'Per',
		'desigNo': '46',
		'bsNo': '1228',
		'serialNo': 504,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6838009350814118,
				'y': 0.3158757347647724,
				'z': 0.6577528421592735
			},
			'orthogVtr': {
				'x': - 0.6069484922911992,
				'y': 0.7465818405294005,
				'z': 0.2724501479118208
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 323.66,
		'latitude': 45.66972222222222,
		'magnitude': 3.98,
		'b_v': 0.89,
		'letter': 'rho',
		'constell': 'Cyg',
		'desigNo': '73',
		'bsNo': '8252',
		'main': false,
		'serialNo': 505,
		'letterLabel': {
			'vtr': {
				'x': 0.2560710586001258,
				'y': 0.32541736170167285,
				'z': - 0.9102368667827807
			},
			'orthogVtr': {
				'x': 0.7858652890178539,
				'y': - 0.6183977259958879,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 30.2075,
		'latitude': - 20.99361111111111,
		'magnitude': 3.99,
		'b_v': 1.55,
		'letter': 'upsilon',
		'constell': 'Cet',
		'desigNo': '59',
		'bsNo': '585',
		'serialNo': 506,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4058233781528897,
				'y': - 0.913951522644706,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.42931528710180783,
				'y': - 0.19062956380900184,
				'z': 0.8828073140061097
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 201.48083333333332,
		'latitude': 54.89722222222222,
		'magnitude': 3.99,
		'b_v': 0.17,
		'constell': 'UMa',
		'desigNo': '80',
		'bsNo': '5062',
		'serialNo': 507,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.1152640432308921,
				'y': - 0.17622802160045423,
				'z': 0.9775775594503266
			},
			'orthogVtr': {
				'x': - 0.8368868858674001,
				'y': - 0.5473758674468259,
				'z': 5.551115123125783e-17
			},
			'minZoom': 4.6
		}
	},
	{
		'longitude': 349.61,
		'latitude': - 58.13944444444444,
		'magnitude': 3.99,
		'b_v': 0.41,
		'letter': 'gamma',
		'constell': 'Tuc',
		'desigNo': '',
		'bsNo': '8848',
		'serialNo': 508,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8532101839025972,
				'y': - 0.5215672363990058,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.04965168392999576,
				'y': 0.08122312795080713,
				'z': 0.9954584440190372
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 156.18458333333334,
		'latitude': - 74.12083333333332,
		'magnitude': 3.99,
		'b_v': 0.37,
		'constell': '',
		'desigNo': '',
		'bsNo': '4102',
		'serialNo': 509,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7039887296202738,
				'y': 0.10248372793648709,
				'z': 0.7027780261760276
			},
			'orthogVtr': {
				'x': 0.6646380978098618,
				'y': - 0.25369123923347336,
				'z': 0.7027780261760277
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 93.9275,
		'latitude': - 6.2813888888888885,
		'magnitude': 3.99,
		'b_v': 1.32,
		'letter': 'gamma',
		'constell': 'Mon',
		'desigNo': '5',
		'bsNo': '2227',
		'serialNo': 510,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8490402254659747,
				'y': - 0.5283282081629628,
				'z': 1.5781392676208442e-17
			},
			'orthogVtr': {
				'x': 0.5239230949498737,
				'y': 0.8419610684990412,
				'z': - 0.12886485056096228
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 135.67958333333334,
		'latitude': - 66.46611111111112,
		'magnitude': 4,
		'b_v': 0.15,
		'letter': 'alpha',
		'constell': 'Vol',
		'desigNo': '',
		'bsNo': '3615',
		'serialNo': 511,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7337766721094707,
				'y': 0.022017587978060665,
				'z': 0.6790338881731741
			},
			'orthogVtr': {
				'x': 0.6164122960265753,
				'y': - 0.39868390990817154,
				'z': 0.6790338881731741
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 171.20875,
		'latitude': 10.432777777777778,
		'magnitude': 4,
		'b_v': 0.42,
		'letter': 'iota',
		'constell': 'Leo',
		'desigNo': '78',
		'bsNo': '4399',
		'serialNo': 512,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.1831626755519639,
				'y': 0.9830826182395078,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.14776543282522037,
				'y': 0.027530862135299698,
				'z': 0.9886391801319947
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 243.25375,
		'latitude': - 19.505,
		'magnitude': 4,
		'b_v': 0.08,
		'letter': 'nu',
		'constell': 'Sco',
		'desigNo': '14',
		'bsNo': '6027',
		'serialNo': 513,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.31827759488509855,
				'y': 0.9252130260131044,
				'z': 0.20659193858868666
			},
			'orthogVtr': {
				'x': 0.8477868142054807,
				'y': 0.18027454823619785,
				'z': 0.4987570600177569
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 307.52791666666667,
		'latitude': 30.42777777777778,
		'magnitude': 4.01,
		'b_v': 0.4,
		'constell': 'Cyg',
		'desigNo': '41',
		'bsNo': '7834',
		'main': false,
		'serialNo': 514,
		'letterLabel': {
			'vtr': {
				'x': - 0.18917179016896618,
				'y': - 0.7140023633771435,
				'z': 0.6741028548345738
			},
			'orthogVtr': {
				'x': - 0.8296551301127519,
				'y': 0.48343265869540275,
				'z': 0.2792225449069021
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 245.28916666666666,
		'latitude': - 50.196666666666665,
		'magnitude': 4.01,
		'b_v': 1.08,
		'letter': 'gamma^2',
		'constell': 'Nor',
		'desigNo': '',
		'bsNo': '6072',
		'serialNo': 515,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9443466868242785,
				'y': - 0.3289518735073692,
				'z': 9.962764349205318e-17
			},
			'orthogVtr': {
				'x': - 0.19129699965278357,
				'y': - 0.5491705698325638,
				'z': - 0.8135214460317689
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 106.28666666666666,
		'latitude': 20.543055555555558,
		'magnitude': 4.01,
		'b_v': 0.9,
		'letter': 'zeta',
		'constell': 'Gem',
		'desigNo': '43',
		'bsNo': '2650',
		'serialNo': 516,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.18532033743053528,
				'y': - 0.932526220082414,
				'z': - 0.3099213148420708
			},
			'orthogVtr': {
				'x': 0.9469385241606614,
				'y': - 0.08518339079298867,
				'z': - 0.3099213148420709
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 281.2675,
		'latitude': - 71.41027777777778,
		'magnitude': 4.01,
		'b_v': 1.13,
		'letter': 'zeta',
		'constell': 'Pav',
		'desigNo': '',
		'bsNo': '6982',
		'serialNo': 517,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9978476109377341,
				'y': - 0.06557549348542062,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.020501839362661475,
				'y': 0.3119719020095412,
				'z': 0.9498701000343662
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 220.76333333333332,
		'latitude': - 37.8675,
		'magnitude': 4.01,
		'b_v': - 0.16,
		'constell': '',
		'desigNo': '',
		'bsNo': '5471',
		'serialNo': 518,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7608400480033063,
				'y': - 0.23230622643225435,
				'z': 0.605934186620241
			},
			'orthogVtr': {
				'x': 0.2522031522391927,
				'y': - 0.7544781848970069,
				'z': - 0.6059341866202407
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 71.59458333333333,
		'latitude': - 3.223888888888889,
		'magnitude': 4.01,
		'b_v': - 0.15,
		'letter': 'mu',
		'constell': 'Eri',
		'desigNo': '57',
		'bsNo': '1520',
		'serialNo': 519,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.19464241301478927,
				'y': 0.9731895690717569,
				'z': - 0.12254139588607817
			},
			'orthogVtr': {
				'x': - 0.9288372677493254,
				'y': - 0.22302325809150209,
				'z': - 0.29584109990030066
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 240.555,
		'latitude': 58.51888888888889,
		'magnitude': 4.01,
		'b_v': 0.53,
		'letter': 'theta',
		'constell': 'Dra',
		'desigNo': '13',
		'bsNo': '5986',
		'main': true,
		'serialNo': 520,
		'letterLabel': {
			'vtr': {
				'x': - 0.7697844454610113,
				'y': 0.10409586088393474,
				'z': - 0.6297586516064039
			},
			'orthogVtr': {
				'x': 0.5844047660233276,
				'y': 0.5117373449105546,
				'z': - 0.629758651606404
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.1310832284245746,
				'y': - 0.43545983589713405,
				'z': 0.8906132261235694
			},
			'orthogVtr': {
				'x': - 0.9575563744502398,
				'y': - 0.2882460576481706,
				'z': 6.938893903907228e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 108.88041666666666,
		'latitude': - 26.80388888888889,
		'magnitude': 4.01,
		'b_v': - 0.15,
		'letter': 'omega',
		'constell': 'CMa',
		'desigNo': '28',
		'bsNo': '2749',
		'serialNo': 521,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7430774243822373,
				'y': - 0.45062886660616125,
				'z': 0.494741918534004
			},
			'orthogVtr': {
				'x': 0.6036685745825547,
				'y': - 0.7704469052802996,
				'z': 0.20492881253126943
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 26.192083333333333,
		'latitude': 50.77611111111111,
		'magnitude': 4.01,
		'b_v': - 0.1,
		'letter': 'phi',
		'constell': 'Per',
		'desigNo': '',
		'bsNo': '496',
		'serialNo': 522,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.156354014906649,
				'y': 0.43415819915103027,
				'z': 0.8871640660737481
			},
			'orthogVtr': {
				'x': - 0.8084464625034304,
				'y': 0.45975662727127853,
				'z': - 0.367475388217807
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 285.65375,
		'latitude': - 5.713333333333334,
		'magnitude': 4.02,
		'b_v': 1.08,
		'constell': 'Aql',
		'desigNo': '12',
		'bsNo': '7193',
		'serialNo': 523,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.022589159495549793,
				'y': - 0.9937213170262733,
				'z': - 0.10957953258183548
			},
			'orthogVtr': {
				'x': - 0.9630195564052211,
				'y': - 0.051063503234153096,
				'z': 0.26454839371757116
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 132.81875,
		'latitude': - 27.775555555555556,
		'magnitude': 4.02,
		'b_v': 1.27,
		'letter': 'gamma',
		'constell': 'Pyx',
		'desigNo': '',
		'bsNo': '3518',
		'serialNo': 524,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6125295294276877,
				'y': 0.7904477057839407,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5129947536666065,
				'y': - 0.3975271643690095,
				'z': 0.7607946742053813
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 182.33,
		'latitude': - 24.82638888888889,
		'magnitude': 4.02,
		'b_v': 0.33,
		'letter': 'alpha',
		'constell': 'Crv',
		'desigNo': '1',
		'bsNo': '4623',
		'serialNo': 525,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.19172107027530114,
				'y': - 0.3329440028637429,
				'z': 0.9232504114104478
			},
			'orthogVtr': {
				'x': 0.37536037342858386,
				'y': - 0.84430880610919,
				'z': - 0.38242284187274705
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 285.1041666666667,
		'latitude': 15.093055555555557,
		'magnitude': 4.02,
		'b_v': 1.08,
		'letter': 'epsilon',
		'constell': 'Aql',
		'desigNo': '13',
		'bsNo': '7176',
		'serialNo': 526,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6477022812217026,
				'y': - 0.6703615464790478,
				'z': 0.3620734067871071
			},
			'orthogVtr': {
				'x': - 0.719156622009389,
				'y': 0.6948480071354057,
				'z': 0
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 34.59,
		'latitude': 33.92722222222222,
		'magnitude': 4.03,
		'b_v': 0.02,
		'letter': 'gamma',
		'constell': 'Tri',
		'desigNo': '9',
		'bsNo': '664',
		'main': true,
		'serialNo': 527,
		'letterLabel': {
			'vtr': {
				'x': 0.6327337595379064,
				'y': - 0.7743694141306376,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.36476481028141317,
				'y': 0.29804768311465557,
				'z': 0.882107823211171
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6327337595379064,
				'y': - 0.7743694141306376,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.36476481028141317,
				'y': 0.29804768311465557,
				'z': 0.882107823211171
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 76.24541666666667,
		'latitude': 60.46555555555556,
		'magnitude': 4.03,
		'b_v': 0.92,
		'letter': 'beta',
		'constell': 'Cam',
		'desigNo': '10',
		'bsNo': '1603',
		'serialNo': 528,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7459771961967749,
				'y': 0.24113848322314163,
				'z': 0.6207819703110271
			},
			'orthogVtr': {
				'x': - 0.6555768928902279,
				'y': 0.42994032474885835,
				'z': 0.6207819703110271
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 271.58416666666665,
		'latitude': 2.4980555555555557,
		'magnitude': 4.03,
		'b_v': 0.86,
		'constell': 'Oph',
		'desigNo': '70',
		'bsNo': '6752',
		'serialNo': 529,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8446877243184358,
				'y': - 0.5352594215758768,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5345463796826618,
				'y': - 0.8435624797924258,
				'z': 0.05159952184480791
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 193.90833333333333,
		'latitude': - 57.2725,
		'magnitude': 4.03,
		'b_v': - 0.18,
		'letter': 'mu^1',
		'constell': 'Cru',
		'desigNo': '',
		'bsNo': '4898',
		'serialNo': 530,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7575402174720024,
				'y': 0.5311867978859104,
				'z': 0.37943827517026346
			},
			'orthogVtr': {
				'x': 0.3882329398150338,
				'y': - 0.10068111767249802,
				'z': 0.9160450299995047
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 308.51208333333335,
		'latitude': 11.36361111111111,
		'magnitude': 4.03,
		'b_v': - 0.12,
		'letter': 'epsilon',
		'constell': 'Del',
		'desigNo': '2',
		'bsNo': '7852',
		'serialNo': 531,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5569384733601782,
				'y': - 0.5818783126873366,
				'z': 0.5926526521626073
			},
			'orthogVtr': {
				'x': - 0.5631538714771454,
				'y': 0.7890468595425043,
				'z': 0.2454847663021364
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 0.05291666666666666,
		'latitude': 6.960277777777778,
		'magnitude': 4.03,
		'b_v': 0.42,
		'letter': 'omega',
		'constell': 'Psc',
		'desigNo': '28',
		'bsNo': '9072',
		'serialNo': 532,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.12118124916280523,
				'y': - 0.9926303969007507,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0009100074093125325,
				'y': 0.00011109455740244368,
				'z': 0.9999995797721687
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 131.93833333333333,
		'latitude': 28.69472222222222,
		'magnitude': 4.03,
		'b_v': 1.01,
		'letter': 'iota',
		'constell': 'Cnc',
		'desigNo': '48',
		'bsNo': '3475',
		'serialNo': 533,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6336180599988066,
				'y': 0.7736460133958869,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.504812423485965,
				'y': 0.41344266356194176,
				'z': 0.7577793749113483
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 339.06375,
		'latitude': - 0.026944444444444444,
		'magnitude': 4.04,
		'b_v': - 0.08,
		'letter': 'eta',
		'constell': 'Aqr',
		'desigNo': '62',
		'bsNo': '8597',
		'serialNo': 534,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.25302572300264486,
				'y': 0.7069794693656345,
				'z': - 0.6604226021226672
			},
			'orthogVtr': {
				'x': 0.2523136497758489,
				'y': - 0.7072339137388106,
				'z': - 0.6604226021226675
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 216.44791666666666,
		'latitude': 51.77027777777778,
		'magnitude': 4.04,
		'b_v': 0.5,
		'letter': 'theta',
		'constell': 'Boo',
		'desigNo': '23',
		'bsNo': '5404',
		'serialNo': 535,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8446889146062828,
				'y': 0.5352575431895007,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.1967786072239424,
				'y': - 0.3105359471690456,
				'z': 0.9299707550535284
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 63.180416666666666,
		'latitude': - 6.793055555555555,
		'magnitude': 4.04,
		'b_v': 0.33,
		'letter': 'omicron^1',
		'constell': 'Eri',
		'desigNo': '38',
		'bsNo': '1298',
		'serialNo': 536,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.693899563065206,
				'y': - 0.5789974910217982,
				'z': 0.42809496816521825
			},
			'orthogVtr': {
				'x': 0.5637248919569674,
				'y': 0.8067037197320015,
				'z': 0.1773227417977118
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 176.68958333333333,
		'latitude': 6.431388888888889,
		'magnitude': 4.04,
		'b_v': 1.5,
		'letter': 'nu',
		'constell': 'Vir',
		'desigNo': '3',
		'bsNo': '4517',
		'serialNo': 537,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.11219821099362907,
				'y': - 0.9936858464574349,
				'z': 1.2226289347553395e-16
			},
			'orthogVtr': {
				'x': 0.05701980038452622,
				'y': - 0.006438171195821544,
				'z': - 0.9983522886815865
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 207.58041666666668,
		'latitude': 15.711666666666666,
		'magnitude': 4.05,
		'b_v': 1.52,
		'letter': 'upsilon',
		'constell': 'Boo',
		'desigNo': '5',
		'bsNo': '5200',
		'serialNo': 538,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2767127047755793,
				'y': - 0.48931514426858336,
				'z': 0.8270433897959638
			},
			'orthogVtr': {
				'x': - 0.4420453115974612,
				'y': - 0.8289993751199658,
				'z': - 0.34257258872450636
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 47.585,
		'latitude': 49.67861111111111,
		'magnitude': 4.05,
		'b_v': 0.6,
		'letter': 'iota',
		'constell': 'Per',
		'desigNo': '',
		'bsNo': '937',
		'serialNo': 539,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8678621608324826,
				'y': - 0.49680506216742015,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.23733437649102856,
				'y': 0.414596268248012,
				'z': 0.878511427410274
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 124.51208333333334,
		'latitude': - 76.97444444444444,
		'magnitude': 4.05,
		'b_v': 0.41,
		'letter': 'alpha',
		'constell': 'Cha',
		'desigNo': '',
		'bsNo': '3318',
		'serialNo': 540,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9915192468692118,
				'y': 0.12995992877772314,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.024136063422062034,
				'y': - 0.1841442331625272,
				'z': 0.982602845424066
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 170.50958333333332,
		'latitude': 5.933333333333334,
		'magnitude': 4.05,
		'b_v': - 0.06,
		'letter': 'sigma',
		'constell': 'Leo',
		'desigNo': '77',
		'bsNo': '4386',
		'serialNo': 541,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.03439906219379119,
				'y': 0.9253695970708028,
				'z': 0.37750207063962904
			},
			'orthogVtr': {
				'x': - 0.1907828459898411,
				'y': - 0.36469919239445786,
				'z': 0.9113706187621184
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 215.40708333333333,
		'latitude': - 37.965,
		'magnitude': 4.05,
		'b_v': - 0.03,
		'letter': 'psi',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5367',
		'serialNo': 542,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2556833758417353,
				'y': 0.734131207949677,
				'z': 0.6290289189159128
			},
			'orthogVtr': {
				'x': 0.7223002646721592,
				'y': - 0.2874107632327065,
				'z': 0.6290289189159127
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 342.62916666666666,
		'latitude': - 13.5,
		'magnitude': 4.05,
		'b_v': 1.57,
		'letter': 'tau',
		'constell': 'Aqr',
		'desigNo': '71',
		'bsNo': '8679',
		'serialNo': 543,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3534605980178096,
				'y': - 0.3056919557241038,
				'z': 0.8840916433574435
			},
			'orthogVtr': {
				'x': 0.11764291853572409,
				'y': 0.923068627080217,
				'z': 0.3662027490593706
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 131.25625,
		'latitude': - 42.71333333333334,
		'magnitude': 4.05,
		'b_v': 0.87,
		'constell': '',
		'desigNo': '',
		'bsNo': '3477',
		'serialNo': 544,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.34837724294748845,
				'y': 0.7288262407876775,
				'z': - 0.5894451690663086
			},
			'orthogVtr': {
				'x': - 0.8024179615844267,
				'y': 0.09316548497745963,
				'z': 0.5894451690663083
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 219.76833333333335,
		'latitude': - 49.50111111111111,
		'magnitude': 4.05,
		'b_v': - 0.15,
		'letter': 'rho',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5453',
		'serialNo': 545,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7523257386226863,
				'y': - 0.14247160891313237,
				'z': 0.6432012310774389
			},
			'orthogVtr': {
				'x': 0.42991478451066445,
				'y': - 0.6336130162801392,
				'z': - 0.6432012310774388
			},
			'minZoom': 1.3
		}
	},
	{
		'longitude': 184.84958333333333,
		'latitude': - 64.10027777777778,
		'magnitude': 4.06,
		'b_v': - 0.17,
		'letter': 'zeta',
		'constell': 'Cru',
		'desigNo': '',
		'bsNo': '4679',
		'serialNo': 546,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6478912956036085,
				'y': - 0.28446206795031187,
				'z': 0.7066245120136365
			},
			'orthogVtr': {
				'x': 0.625146762552628,
				'y': - 0.3314714532074501,
				'z': - 0.7066245120136363
			},
			'minZoom': 1.7
		}
	},
	{
		'longitude': 221.18333333333334,
		'latitude': - 35.24805555555556,
		'magnitude': 4.06,
		'b_v': 1.36,
		'constell': '',
		'desigNo': '',
		'bsNo': '5485',
		'serialNo': 547,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6845134996606619,
				'y': 0.7290001843499859,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3920178968486127,
				'y': 0.36809530129367984,
				'z': 0.8431060536586759
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 74.33916666666667,
		'latitude': 13.540833333333333,
		'magnitude': 4.06,
		'b_v': 1.16,
		'letter': 'omicron^2',
		'constell': 'Ori',
		'desigNo': '9',
		'bsNo': '1580',
		'serialNo': 548,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.698521677471811,
				'y': - 0.6231954803200126,
				'z': - 0.35170279983343317
			},
			'orthogVtr': {
				'x': 0.6657276809777629,
				'y': - 0.7461947834044205,
				'z': - 2.7755575615628914e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 171.43958333333333,
		'latitude': - 17.780277777777776,
		'magnitude': 4.06,
		'b_v': 0.22,
		'letter': 'gamma',
		'constell': 'Crt',
		'desigNo': '15',
		'bsNo': '4405',
		'serialNo': 549,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.242617185160118,
				'y': 0.32362344025700585,
				'z': 0.9145516772611602
			},
			'orthogVtr': {
				'x': 0.2334032959255122,
				'y': - 0.8955548727581145,
				'z': 0.3788197082126342
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 184.63291666666666,
		'latitude': - 68.05805555555555,
		'magnitude': 4.06,
		'b_v': 1.6,
		'letter': 'epsilon',
		'constell': 'Mus',
		'desigNo': '',
		'bsNo': '4671',
		'serialNo': 550,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6482327537769259,
				'y': - 0.2832838916910301,
				'z': - 0.7067846444562647
			},
			'orthogVtr': {
				'x': - 0.6641372303590262,
				'y': 0.2436743843982652,
				'z': - 0.706784644456265
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 114.24958333333333,
		'latitude': 26.85527777777778,
		'magnitude': 4.06,
		'b_v': 1.54,
		'letter': 'upsilon',
		'constell': 'Gem',
		'desigNo': '69',
		'bsNo': '2905',
		'serialNo': 551,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.17620973875245638,
				'y': - 0.8247230776166248,
				'z': - 0.5373843812536366
			},
			'orthogVtr': {
				'x': 0.9136129676572812,
				'y': 0.3402413729434277,
				'z': - 0.22259189892273062
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 255.24583333333334,
		'latitude': - 53.18555555555555,
		'magnitude': 4.06,
		'b_v': 1.45,
		'letter': 'epsilon^1',
		'constell': 'Ara',
		'desigNo': '',
		'bsNo': '6295',
		'serialNo': 552,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.982312707682837,
				'y': 0.18724781527380607,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.10850401180458874,
				'y': 0.5692182281238404,
				'z': 0.8149953915169493
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 227.5075,
		'latitude': - 45.346111111111114,
		'magnitude': 4.07,
		'b_v': - 0.16,
		'letter': 'lambda',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5626',
		'serialNo': 553,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2876795887157957,
				'y': - 0.43105712921674605,
				'z': - 0.8552369295041744
			},
			'orthogVtr': {
				'x': - 0.831775739102933,
				'y': 0.5551118084131966,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 337.45625,
		'latitude': 58.505,
		'magnitude': 4.07,
		'b_v': 0.78,
		'letter': 'delta',
		'constell': 'Cep',
		'desigNo': '27',
		'bsNo': '8571',
		'main': true,
		'serialNo': 554,
		'letterLabel': {
			'vtr': {
				'x': - 0.5456611027367256,
				'y': 0.47150006915609455,
				'z': - 0.6927782081921593
			},
			'orthogVtr': {
				'x': 0.6851595951804407,
				'y': - 0.2249770730235321,
				'z': - 0.6927782081921595
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7663243501075259,
				'y': 0.5217042619790686,
				'z': - 0.3749288645398667
			},
			'orthogVtr': {
				'x': 0.42418946278751796,
				'y': - 0.02741644822570702,
				'z': - 0.9051583496972915
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 229.72458333333333,
		'latitude': - 58.865,
		'magnitude': 4.07,
		'b_v': 0.09,
		'letter': 'beta',
		'constell': 'Cir',
		'desigNo': '',
		'bsNo': '5670',
		'serialNo': 555,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9314936783302109,
				'y': 0.36375751157997194,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.14349721468120108,
				'y': 0.36746113572460304,
				'z': 0.9189019877607851
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 214.23333333333332,
		'latitude': - 6.083333333333333,
		'magnitude': 4.07,
		'b_v': 0.51,
		'letter': 'iota',
		'constell': 'Vir',
		'desigNo': '99',
		'bsNo': '5338',
		'serialNo': 556,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.12784992588861838,
				'y': 0.9917935251100779,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5548058792603291,
				'y': 0.07151880784675439,
				'z': 0.8289001727966717
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 283.96708333333333,
		'latitude': 43.97,
		'magnitude': 4.08,
		'b_v': 1.4,
		'letter': 'R',
		'constell': 'Lyr',
		'desigNo': '13',
		'bsNo': '7157',
		'main': false,
		'serialNo': 557,
		'letterLabel': {
			'vtr': {
				'x': 0.9700963268636212,
				'y': - 0.24272024350208143,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.16952190289354843,
				'y': - 0.677539594337761,
				'z': 0.7156831858748481
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 103.75083333333333,
		'latitude': - 12.061666666666667,
		'magnitude': 4.08,
		'b_v': 1.42,
		'letter': 'theta',
		'constell': 'CMa',
		'desigNo': '14',
		'bsNo': '2574',
		'serialNo': 558,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8879806443117859,
				'y': - 0.4440523751997607,
				'z': - 0.1196154814690659
			},
			'orthogVtr': {
				'x': 0.39680759434748475,
				'y': 0.8712929437848066,
				'z': - 0.2887773176324066
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 12.0675,
		'latitude': 24.362222222222222,
		'magnitude': 4.08,
		'b_v': 1.1,
		'letter': 'zeta',
		'constell': 'And',
		'desigNo': '34',
		'bsNo': '215',
		'serialNo': 559,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4543441353587392,
				'y': - 0.8077354017406534,
				'z': 0.3756792880103784
			},
			'orthogVtr': {
				'x': - 0.0011375894822097388,
				'y': 0.4211936212122364,
				'z': 0.9069700322173236
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 143.73791666666668,
		'latitude': - 59.30833333333333,
		'magnitude': 4.08,
		'b_v': - 0.01,
		'constell': '',
		'desigNo': '',
		'bsNo': '3825',
		'serialNo': 560,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7299799779578806,
				'y': 0.11270129133017956,
				'z': 0.6741124911415916
			},
			'orthogVtr': {
				'x': 0.545662484182401,
				'y': - 0.49782005046278377,
				'z': 0.6741124911415916
			},
			'minZoom': 1.9
		}
	},
	{
		'longitude': 316.7320833333333,
		'latitude': - 17.162499999999998,
		'magnitude': 4.08,
		'b_v': - 0.01,
		'letter': 'theta',
		'constell': 'Cap',
		'desigNo': '23',
		'bsNo': '8075',
		'serialNo': 561,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.15021806021458006,
				'y': 0.8317904472882908,
				'z': 0.5343773818055122
			},
			'orthogVtr': {
				'x': 0.7024172523468549,
				'y': 0.47016041668794367,
				'z': - 0.5343773818055121
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 320.7241666666667,
		'latitude': 19.88,
		'magnitude': 4.08,
		'b_v': 1.11,
		'constell': 'Peg',
		'desigNo': '1',
		'bsNo': '8173',
		'serialNo': 562,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.18459301845121373,
				'y': - 0.9334783735801482,
				'z': 0.30747933848834647
			},
			'orthogVtr': {
				'x': - 0.6602852500002678,
				'y': 0.11394399791282504,
				'z': 0.7423207891280738
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 40.095416666666665,
		'latitude': 0.40305555555555556,
		'magnitude': 4.08,
		'b_v': - 0.21,
		'letter': 'delta',
		'constell': 'Cet',
		'desigNo': '82',
		'bsNo': '779',
		'serialNo': 563,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.009195704695322295,
				'y': - 0.9999577186137203,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6440192711499766,
				'y': 0.005922461445471985,
				'z': 0.7649863416021749
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 35.51625,
		'latitude': - 68.58,
		'magnitude': 4.08,
		'b_v': 0.03,
		'letter': 'delta',
		'constell': 'Hyi',
		'desigNo': '',
		'bsNo': '705',
		'serialNo': 564,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8554046126791356,
				'y': - 0.35836860019808375,
				'z': 0.37397178369406975
			},
			'orthogVtr': {
				'x': 0.4241717378334192,
				'y': - 0.07031552659822898,
				'z': 0.9028477521390806
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 165.15708333333333,
		'latitude': - 18.392222222222223,
		'magnitude': 4.08,
		'b_v': 1.08,
		'letter': 'alpha',
		'constell': 'Crt',
		'desigNo': '7',
		'bsNo': '4287',
		'serialNo': 565,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3925447198179598,
				'y': 0.6127427363417507,
				'z': 0.685897209502607
			},
			'orthogVtr': {
				'x': 0.06746622906431218,
				'y': - 0.7245642317506285,
				'z': 0.6858972095026071
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 45.79083333333333,
		'latitude': - 23.55666666666667,
		'magnitude': 4.08,
		'b_v': 0.16,
		'letter': 'tau^3',
		'constell': 'Eri',
		'desigNo': '11',
		'bsNo': '919',
		'serialNo': 566,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5301642124406469,
				'y': - 0.847894986332145,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5571219439329214,
				'y': - 0.34835223866142323,
				'z': 0.7538341046994208
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 237.38208333333333,
		'latitude': 18.08861111111111,
		'magnitude': 4.09,
		'b_v': 1.62,
		'letter': 'kappa',
		'constell': 'Ser',
		'desigNo': '35',
		'bsNo': '5879',
		'serialNo': 567,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5182355660923934,
				'y': 0.8552379189657673,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6847514369872082,
				'y': - 0.41492845524059346,
				'z': 0.5991242330064843
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 84.46708333333333,
		'latitude': 9.29888888888889,
		'magnitude': 4.09,
		'b_v': 0.95,
		'letter': 'phi^2',
		'constell': 'Ori',
		'desigNo': '40',
		'bsNo': '1907',
		'serialNo': 568,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.861699335444515,
				'y': 0.5074192106084288,
				'z': 2.2964409650829788e-17
			},
			'orthogVtr': {
				'x': - 0.4984181242947723,
				'y': - 0.8464136900992072,
				'z': - 0.1875186353062655
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 277.5445833333333,
		'latitude': - 49.05916666666666,
		'magnitude': 4.1,
		'b_v': 1,
		'letter': 'zeta',
		'constell': 'Tel',
		'desigNo': '',
		'bsNo': '6905',
		'serialNo': 569,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9460769394717976,
				'y': - 0.14244517855977698,
				'z': - 0.2909429423525341
			},
			'orthogVtr': {
				'x': - 0.3123077410720134,
				'y': - 0.6396095420887318,
				'z': - 0.7023983973042216
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 24.457916666666666,
		'latitude': 41.4925,
		'magnitude': 4.1,
		'b_v': 0.54,
		'letter': 'upsilon',
		'constell': 'And',
		'desigNo': '50',
		'bsNo': '458',
		'serialNo': 570,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6968804943772554,
				'y': - 0.7171872674249814,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.22241564243863543,
				'y': 0.21611806274305337,
				'z': 0.9506967260671504
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 117.44291666666666,
		'latitude': - 46.418055555555554,
		'magnitude': 4.1,
		'b_v': - 0.16,
		'constell': '',
		'desigNo': '',
		'bsNo': '3055',
		'serialNo': 571,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7520354288760639,
				'y': 0.5855028081720276,
				'z': - 0.3027031141859373
			},
			'orthogVtr': {
				'x': - 0.5774938961737901,
				'y': - 0.3639324510464592,
				'z': 0.7307899636402598
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 41.35125,
		'latitude': 49.30138888888889,
		'magnitude': 4.1,
		'b_v': 0.51,
		'letter': 'theta',
		'constell': 'Per',
		'desigNo': '13',
		'bsNo': '799',
		'serialNo': 572,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4288110149299398,
				'y': - 0.6394689756252318,
				'z': - 0.6381226705638751
			},
			'orthogVtr': {
				'x': 0.7592836544168652,
				'y': - 0.1276236241759308,
				'z': 0.6381226705638747
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 287.8075,
		'latitude': - 39.311388888888885,
		'magnitude': 4.1,
		'b_v': 1.16,
		'letter': 'beta',
		'constell': 'CrA',
		'desigNo': '',
		'bsNo': '7259',
		'serialNo': 573,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9367941973868308,
				'y': - 0.34988088221902547,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2577380567399908,
				'y': 0.6900849068073258,
				'z': 0.676279465535231
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 106.1375,
		'latitude': - 15.660277777777779,
		'magnitude': 4.11,
		'b_v': - 0.11,
		'letter': 'gamma',
		'constell': 'CMa',
		'desigNo': '23',
		'bsNo': '2657',
		'serialNo': 574,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9052894305686564,
				'y': 0.39911320675291606,
				'z': 0.14546372433043805
			},
			'orthogVtr': {
				'x': - 0.32989000480654146,
				'y': - 0.876267564091801,
				'z': 0.3511804961118447
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 129.565,
		'latitude': - 43.051111111111105,
		'magnitude': 4.11,
		'b_v': 0.11,
		'constell': '',
		'desigNo': '',
		'bsNo': '3426',
		'serialNo': 575,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.022989327700009388,
				'y': 0.6455914767830238,
				'z': - 0.7633368430234561
			},
			'orthogVtr': {
				'x': - 0.8847753591935967,
				'y': 0.3423447717910306,
				'z': 0.3161844730393779
			},
			'minZoom': 3.1
		}
	},
	{
		'longitude': 176.8425,
		'latitude': - 61.27583333333333,
		'magnitude': 4.11,
		'b_v': 0.9,
		'constell': '',
		'desigNo': '',
		'bsNo': '4522',
		'serialNo': 576,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.805611372883221,
				'y': 0.45237852246772464,
				'z': - 0.3825493279188059
			},
			'orthogVtr': {
				'x': - 0.34744930156286813,
				'y': 0.16224583798642442,
				'z': 0.923555775738292
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 40.33958333333333,
		'latitude': - 39.78111111111111,
		'magnitude': 4.11,
		'b_v': 1.01,
		'letter': 'iota',
		'constell': 'Eri',
		'desigNo': '',
		'bsNo': '794',
		'serialNo': 577,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.28403955154728344,
				'y': - 0.7369222192781975,
				'z': 0.613406207900535
			},
			'orthogVtr': {
				'x': 0.7590806091168196,
				'y': 0.21801250645759643,
				'z': 0.6134062079005352
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 345.47625,
		'latitude': - 52.66,
		'magnitude': 4.11,
		'b_v': 0.96,
		'letter': 'zeta',
		'constell': 'Gru',
		'desigNo': '',
		'bsNo': '8747',
		'serialNo': 578,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8044106690621776,
				'y': - 0.5940736280116629,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.09036441413931552,
				'y': 0.12235873704831658,
				'z': 0.988363603197325
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 148.08,
		'latitude': - 14.929166666666665,
		'magnitude': 4.11,
		'b_v': 0.92,
		'letter': 'upsilon^1',
		'constell': 'Hya',
		'desigNo': '39',
		'bsNo': '3903',
		'serialNo': 579,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2996863574020872,
				'y': - 0.9540377807964777,
				'z': 1.0527648447233131e-16
			},
			'orthogVtr': {
				'x': 0.48740573148598976,
				'y': 0.1531059368780873,
				'z': - 0.859647733090299
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 158.91541666666666,
		'latitude': - 78.69861111111112,
		'magnitude': 4.11,
		'b_v': 1.58,
		'letter': 'gamma',
		'constell': 'Cha',
		'desigNo': '',
		'bsNo': '4174',
		'serialNo': 580,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9830559230217023,
				'y': 0.18330589791915888,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.012922946056309148,
				'y': - 0.0693048003788036,
				'z': 0.9975118255487901
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 287.665,
		'latitude': - 37.87555555555556,
		'magnitude': 4.11,
		'b_v': 0.04,
		'letter': 'alpha',
		'constell': 'CrA',
		'desigNo': '',
		'bsNo': '7254',
		'serialNo': 581,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8520480938412132,
				'y': 0.2384551561676388,
				'z': 0.4659969788299299
			},
			'orthogVtr': {
				'x': 0.4654464831331956,
				'y': 0.7524668677492169,
				'z': 0.46599697882993
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 234.58541666666667,
		'latitude': - 66.37416666666665,
		'magnitude': 4.11,
		'b_v': 1.16,
		'letter': 'epsilon',
		'constell': 'TrA',
		'desigNo': '',
		'bsNo': '5771',
		'serialNo': 582,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9693427605664104,
				'y': 0.24571245906036385,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.08025295090575686,
				'y': 0.31660021340422045,
				'z': 0.9451580654807534
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 39.96625,
		'latitude': - 68.19222222222223,
		'magnitude': 4.12,
		'b_v': - 0.06,
		'letter': 'epsilon',
		'constell': 'Hyi',
		'desigNo': '',
		'bsNo': '806',
		'serialNo': 583,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6265612505070131,
				'y': 0.368634917494027,
				'z': - 0.6866799086672482
			},
			'orthogVtr': {
				'x': - 0.7255030726652482,
				'y': - 0.04599994115239192,
				'z': - 0.6866799086672483
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 181.525,
		'latitude': 8.635833333333332,
		'magnitude': 4.12,
		'b_v': 0.97,
		'letter': 'omicron',
		'constell': 'Vir',
		'desigNo': '9',
		'bsNo': '4608',
		'serialNo': 584,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.15020569390057725,
				'y': 0.9886547676109423,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.026012897666211843,
				'y': - 0.00395212309930989,
				'z': 0.9996537950100602
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 337.69875,
		'latitude': - 43.659166666666664,
		'magnitude': 4.12,
		'b_v': 1.57,
		'letter': 'delta^2',
		'constell': 'Gru',
		'desigNo': '',
		'bsNo': '8560',
		'serialNo': 585,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.45130393435241367,
				'y': 0.08428263156824067,
				'z': - 0.8883812227045126
			},
			'orthogVtr': {
				'x': - 0.5901704828134777,
				'y': - 0.718533124678479,
				'z': - 0.36797955100180263
			},
			'minZoom': 7.7
		}
	},
	{
		'longitude': 299.11625,
		'latitude': - 41.82083333333334,
		'magnitude': 4.12,
		'b_v': 1.06,
		'letter': 'iota',
		'constell': 'Sgr',
		'desigNo': '',
		'bsNo': '7581',
		'serialNo': 586,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8785001495611927,
				'y': - 0.4777420718556846,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.311039515091267,
				'y': 0.5719577081954407,
				'z': 0.7590249008350181
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 64.0475,
		'latitude': 48.452222222222225,
		'magnitude': 4.12,
		'b_v': 0.94,
		'letter': 'mu',
		'constell': 'Per',
		'desigNo': '51',
		'bsNo': '1303',
		'serialNo': 587,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9323378594934562,
				'y': 0.36158832358797277,
				'z': 9.830441027294332e-17
			},
			'orthogVtr': {
				'x': - 0.21563714265088577,
				'y': - 0.5560098567660139,
				'z': - 0.8027164268210776
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 313.2158333333333,
		'latitude': - 26.852500000000003,
		'magnitude': 4.12,
		'b_v': 1.63,
		'letter': 'omega',
		'constell': 'Cap',
		'desigNo': '18',
		'bsNo': '7980',
		'serialNo': 588,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.594519019030662,
				'y': - 0.8040815481099037,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5228112685907093,
				'y': 0.3865543778132322,
				'z': 0.7597658128844693
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 90.83666666666667,
		'latitude': 9.645833333333332,
		'magnitude': 4.12,
		'b_v': 0.17,
		'letter': 'mu',
		'constell': 'Ori',
		'desigNo': '61',
		'bsNo': '2124',
		'serialNo': 589,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6448457165504382,
				'y': 0.7550050582692783,
				'z': 0.1189174664814025
			},
			'orthogVtr': {
				'x': - 0.7641771834415698,
				'y': 0.6339494210683955,
				'z': 0.1189174664814025
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 81.19791666666667,
		'latitude': - 7.793333333333333,
		'magnitude': 4.13,
		'b_v': 0.94,
		'constell': 'Ori',
		'desigNo': '29',
		'bsNo': '1784',
		'serialNo': 590,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6666601524041704,
				'y': - 0.7453618189821962,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7297801952755008,
				'y': - 0.6527237696026009,
				'z': 0.20340242668026962
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 355.2129166666667,
		'latitude': 5.721111111111111,
		'magnitude': 4.13,
		'b_v': 0.51,
		'letter': 'iota',
		'constell': 'Psc',
		'desigNo': '17',
		'bsNo': '8969',
		'serialNo': 591,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.10003184728624333,
				'y': - 0.9949842358190917,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.08262100884552548,
				'y': - 0.008306395058276742,
				'z': 0.9965464227513356
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 238.70625,
		'latitude': - 16.779444444444444,
		'magnitude': 4.13,
		'b_v': 1,
		'letter': 'theta',
		'constell': 'Lib',
		'desigNo': '46',
		'bsNo': '5908',
		'serialNo': 592,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.85531514509004,
				'y': 0.32110235723643643,
				'z': - 0.4066070323504106
			},
			'orthogVtr': {
				'x': 0.14532169833118072,
				'y': 0.9019713549982249,
				'z': 0.4066070323504104
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 97.50041666666667,
		'latitude': 20.199444444444445,
		'magnitude': 4.13,
		'b_v': - 0.12,
		'letter': 'nu',
		'constell': 'Gem',
		'desigNo': '18',
		'bsNo': '2343',
		'serialNo': 593,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8864017976428102,
				'y': 0.38363500808075124,
				'z': 0.2590676238175594
			},
			'orthogVtr': {
				'x': - 0.44641275482446874,
				'y': - 0.8565043015767946,
				'z': - 0.25906762381755943
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 341.9375,
		'latitude': - 81.28916666666666,
		'magnitude': 4.13,
		'b_v': 0.21,
		'letter': 'beta',
		'constell': 'Oct',
		'desigNo': '',
		'bsNo': '8630',
		'serialNo': 594,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9895568381775895,
				'y': - 0.14414320662442598,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.006768533899920701,
				'y': 0.04646662969386422,
				'z': 0.9988969112344571
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 311.78208333333333,
		'latitude': - 25.206944444444442,
		'magnitude': 4.13,
		'b_v': 0.43,
		'letter': 'psi',
		'constell': 'Cap',
		'desigNo': '16',
		'bsNo': '7936',
		'serialNo': 595,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7976424473361782,
				'y': - 0.30225982440426813,
				'z': 0.521924826731449
			},
			'orthogVtr': {
				'x': 0.018354291577437037,
				'y': 0.8527939934251632,
				'z': 0.521924826731449
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 326.36,
		'latitude': 25.72611111111111,
		'magnitude': 4.14,
		'b_v': 0.43,
		'letter': 'kappa',
		'constell': 'Peg',
		'desigNo': '10',
		'bsNo': '8315',
		'serialNo': 596,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5009078933994547,
				'y': 0.8655005963776804,
				'z': 1.0612371148069471e-16
			},
			'orthogVtr': {
				'x': 0.43193908206279275,
				'y': 0.24998445590735743,
				'z': - 0.8665658666203364
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 233.40916666666666,
		'latitude': 31.300833333333333,
		'magnitude': 4.14,
		'b_v': - 0.13,
		'letter': 'theta',
		'constell': 'CrB',
		'desigNo': '4',
		'bsNo': '5778',
		'main': true,
		'serialNo': 597,
		'letterLabel': {
			'vtr': {
				'x': 0.7140792264636574,
				'y': 0.7000648958011425,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4802794594634984,
				'y': - 0.48989398976733944,
				'z': 0.7275544787899306
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7140792264636574,
				'y': 0.7000648958011425,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4802794594634984,
				'y': - 0.48989398976733944,
				'z': 0.7275544787899306
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 239.57833333333335,
		'latitude': 26.828055555555554,
		'magnitude': 4.14,
		'b_v': 1.23,
		'letter': 'epsilon',
		'constell': 'CrB',
		'desigNo': '13',
		'bsNo': '5947',
		'main': true,
		'serialNo': 598,
		'letterLabel': {
			'vtr': {
				'x': 0.7066813277238346,
				'y': 0.7075319788154301,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5444501993443275,
				'y': - 0.5437956181094736,
				'z': 0.6386394179494854
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7066813277238346,
				'y': 0.7075319788154301,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5444501993443275,
				'y': - 0.5437956181094736,
				'z': 0.6386394179494854
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 181.95166666666665,
		'latitude': - 64.71138888888889,
		'magnitude': 4.14,
		'b_v': 0.35,
		'letter': 'eta',
		'constell': 'Cru',
		'desigNo': '',
		'bsNo': '4616',
		'serialNo': 599,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8378073594871955,
				'y': - 0.3894396156691062,
				'z': 0.3826429329500182
			},
			'orthogVtr': {
				'x': 0.34030766651972016,
				'y': - 0.1755504348835922,
				'z': - 0.9237817582741524
			},
			'minZoom': 1.5
		}
	},
	{
		'longitude': 129.64541666666668,
		'latitude': 5.641666666666667,
		'magnitude': 4.14,
		'b_v': 0,
		'letter': 'delta',
		'constell': 'Hya',
		'desigNo': '4',
		'bsNo': '3410',
		'serialNo': 600,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7581649789890806,
				'y': 0.26985842877342003,
				'z': - 0.5936011228547566
			},
			'orthogVtr': {
				'x': - 0.14843164113235366,
				'y': 0.9578685902358332,
				'z': 0.2458776357263382
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 52.96041666666667,
		'latitude': 12.995555555555555,
		'magnitude': 4.14,
		'b_v': 1.11,
		'constell': 'Tau',
		'desigNo': '5',
		'bsNo': '1066',
		'serialNo': 601,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5340936578648099,
				'y': 0.6144381271156423,
				'z': 0.5806976429909193
			},
			'orthogVtr': {
				'x': - 0.6084793693844043,
				'y': 0.7562385934482602,
				'z': - 0.2405328393649284
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 334.18375,
		'latitude': 37.83638888888889,
		'magnitude': 4.14,
		'b_v': 1.45,
		'constell': 'Lac',
		'desigNo': '1',
		'bsNo': '8498',
		'serialNo': 602,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5038831196595944,
				'y': - 0.7854796415646028,
				'z': 0.3593376328881479
			},
			'orthogVtr': {
				'x': - 0.49057259032840184,
				'y': 0.08216704462336097,
				'z': 0.8675177867896104
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 56.842083333333335,
		'latitude': 24.001666666666665,
		'magnitude': 4.14,
		'b_v': - 0.05,
		'letter': 'v971',
		'constell': 'Tau',
		'desigNo': '23',
		'bsNo': '1156',
		'serialNo': 603,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3563084571662177,
				'y': - 0.9012505203252154,
				'z': - 0.24655989731778852
			},
			'orthogVtr': {
				'x': 0.7895494526519224,
				'y': 0.1493023275775453,
				'z': 0.5952482480419217
			},
			'minZoom': 3.1
		}
	},
	{
		'longitude': 355.31875,
		'latitude': 44.43083333333333,
		'magnitude': 4.15,
		'b_v': - 0.07,
		'letter': 'kappa',
		'constell': 'And',
		'desigNo': '19',
		'bsNo': '8976',
		'serialNo': 604,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3067387154444373,
				'y': - 0.23506811862649207,
				'z': - 0.9223092431787171
			},
			'orthogVtr': {
				'x': 0.6319609407283493,
				'y': - 0.6742967880864714,
				'z': 0.38203299722668993
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 108.18958333333333,
		'latitude': - 0.5230555555555556,
		'magnitude': 4.15,
		'b_v': - 0.01,
		'letter': 'delta',
		'constell': 'Mon',
		'desigNo': '22',
		'bsNo': '2714',
		'serialNo': 605,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.029232858826371548,
				'y': 0.9995726286592874,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.9495832346017252,
				'y': - 0.027770901128249464,
				'z': 0.3122826566011149
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 91.29625,
		'latitude': 23.260833333333334,
		'magnitude': 4.16,
		'b_v': 0.84,
		'constell': 'Gem',
		'desigNo': '1',
		'bsNo': '2134',
		'serialNo': 606,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6719978439016551,
				'y': 0.6857280689604421,
				'z': 0.2796353218592204
			},
			'orthogVtr': {
				'x': - 0.7402614132460295,
				'y': 0.6114058609693575,
				'z': 0.27963532185922035
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 112.55875,
		'latitude': 31.748333333333335,
		'magnitude': 4.16,
		'b_v': 0.32,
		'letter': 'rho',
		'constell': 'Gem',
		'desigNo': '62',
		'bsNo': '2852',
		'serialNo': 607,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6268610096271452,
				'y': 0.7422347480782733,
				'z': 0.23692372898132907
			},
			'orthogVtr': {
				'x': - 0.7075459260089475,
				'y': 0.4149849605803195,
				'z': 0.571984479754732
			},
			'minZoom': 1.9
		}
	},
	{
		'longitude': 261.86,
		'latitude': - 24.19,
		'magnitude': 4.16,
		'b_v': 0.28,
		'constell': 'Oph',
		'desigNo': '44',
		'bsNo': '6486',
		'serialNo': 608,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7772587064586803,
				'y': - 0.607319139442136,
				'z': - 0.16441522466439074
			},
			'orthogVtr': {
				'x': - 0.6157814221082892,
				'y': - 0.6806299026303342,
				'z': - 0.3969334652453916
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 8.502083333333333,
		'latitude': 63.028055555555554,
		'magnitude': 4.17,
		'b_v': 0.13,
		'letter': 'kappa',
		'constell': 'Cas',
		'desigNo': '15',
		'bsNo': '130',
		'main': false,
		'serialNo': 609,
		'letterLabel': {
			'vtr': {
				'x': 0.6529327160481941,
				'y': - 0.27554875072427476,
				'z': 0.7055152402947932
			},
			'orthogVtr': {
				'x': - 0.6102982792209932,
				'y': 0.36025582034392567,
				'z': 0.7055152402947931
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 334.43916666666667,
		'latitude': - 7.695555555555556,
		'magnitude': 4.17,
		'b_v': 0.98,
		'letter': 'theta',
		'constell': 'Aqr',
		'desigNo': '43',
		'bsNo': '8499',
		'serialNo': 610,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4037576210564473,
				'y': - 0.6545177390163913,
				'z': 0.6392075662503607
			},
			'orthogVtr': {
				'x': - 0.19426492833581957,
				'y': 0.7440932904327048,
				'z': 0.6392075662503607
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 57.5275,
		'latitude': - 36.14805555555556,
		'magnitude': 4.17,
		'b_v': 0.93,
		'constell': '',
		'desigNo': '',
		'bsNo': '1195',
		'serialNo': 611,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8988316554679715,
				'y': - 0.33707525650488807,
				'z': - 0.28014625926624437
			},
			'orthogVtr': {
				'x': 0.06437917611018718,
				'y': - 0.7337773040896638,
				'z': 0.6763328985686553
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 213.45791666666668,
		'latitude': - 10.354444444444445,
		'magnitude': 4.18,
		'b_v': 1.32,
		'letter': 'kappa',
		'constell': 'Vir',
		'desigNo': '98',
		'bsNo': '5315',
		'serialNo': 612,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5297896407220234,
				'y': - 0.11602574763883877,
				'z': - 0.8401553204428798
			},
			'orthogVtr': {
				'x': - 0.21393312842856013,
				'y': 0.9768483078558151,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 333.92125,
		'latitude': 57.13138888888889,
		'magnitude': 4.18,
		'b_v': 0.28,
		'letter': 'epsilon',
		'constell': 'Cep',
		'desigNo': '23',
		'bsNo': '8494',
		'main': true,
		'serialNo': 613,
		'letterLabel': {
			'vtr': {
				'x': 0.8648930764922815,
				'y': - 0.5019561397529831,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.11975696917162797,
				'y': - 0.20634666118281117,
				'z': 0.9711227130252551
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8648930764922815,
				'y': - 0.5019561397529831,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.11975696917162797,
				'y': - 0.20634666118281117,
				'z': 0.9711227130252551
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 340.405,
		'latitude': - 26.951944444444443,
		'magnitude': 4.18,
		'b_v': - 0.11,
		'letter': 'epsilon',
		'constell': 'PsA',
		'desigNo': '18',
		'bsNo': '8628',
		'serialNo': 614,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.47496274544730904,
				'y': - 0.8800059036376715,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.26307238043467013,
				'y': 0.14198720661544093,
				'z': 0.9542706931526194
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 214.26208333333332,
		'latitude': 46.00861111111111,
		'magnitude': 4.18,
		'b_v': 0.09,
		'letter': 'lambda',
		'constell': 'Boo',
		'desigNo': '19',
		'bsNo': '5351',
		'serialNo': 615,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.07382892548481299,
				'y': 0.5210562256475373,
				'z': - 0.8503232911520774
			},
			'orthogVtr': {
				'x': 0.8155021904590243,
				'y': 0.4592390025532283,
				'z': 0.35221543959691676
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 249.3825,
		'latitude': - 35.28972222222222,
		'magnitude': 4.18,
		'b_v': 1.54,
		'constell': '',
		'desigNo': '',
		'bsNo': '6166',
		'serialNo': 616,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.34029500103798255,
				'y': - 0.6839870062414578,
				'z': - 0.6452604803964115
			},
			'orthogVtr': {
				'x': - 0.8953147341437933,
				'y': 0.4454340880815355,
				'z': - 1.3877787807814457e-16
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 281.60375,
		'latitude': 20.56416666666667,
		'magnitude': 4.19,
		'b_v': 0.48,
		'constell': 'Her',
		'desigNo': '110',
		'bsNo': '7061',
		'serialNo': 617,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.929624810679524,
				'y': 0.23743227910416514,
				'z': - 0.2818219725437693
			},
			'orthogVtr': {
				'x': 0.31675124650951003,
				'y': - 0.9056737953734835,
				'z': 0.2818219725437691
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 207.61625,
		'latitude': - 34.5375,
		'magnitude': 4.19,
		'b_v': 1.52,
		'letter': 'v806',
		'constell': 'Cen',
		'desigNo': '2',
		'bsNo': '5192',
		'serialNo': 618,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.043861654315951376,
				'y': - 0.5186314937816374,
				'z': - 0.8538720799619199
			},
			'orthogVtr': {
				'x': - 0.6821381623163479,
				'y': 0.6399954438363215,
				'z': - 0.35368539605195176
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 341.89208333333335,
		'latitude': 12.263055555555555,
		'magnitude': 4.2,
		'b_v': 0.5,
		'letter': 'xi',
		'constell': 'Peg',
		'desigNo': '46',
		'bsNo': '8665',
		'serialNo': 619,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.31926353355816606,
				'y': 0.8747187657731856,
				'z': 0.36460646859893836
			},
			'orthogVtr': {
				'x': 0.18822352701755832,
				'y': 0.435606675786071,
				'z': - 0.8802378814205167
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 119.40291666666667,
		'latitude': - 22.92777777777778,
		'magnitude': 4.2,
		'b_v': 0.72,
		'constell': 'Pup',
		'desigNo': '11',
		'bsNo': '3102',
		'serialNo': 620,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6078658144432284,
				'y': 0.5237212037401555,
				'z': - 0.5968377102565096
			},
			'orthogVtr': {
				'x': - 0.6527243520052616,
				'y': 0.7575954859285472,
				'z': - 8.326672684688674e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 344.22833333333335,
		'latitude': - 32.44583333333333,
		'magnitude': 4.2,
		'b_v': 0.95,
		'letter': 'delta',
		'constell': 'PsA',
		'desigNo': '23',
		'bsNo': '8720',
		'serialNo': 621,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3877510686638225,
				'y': 0.20249397140935407,
				'z': - 0.8992470741086298
			},
			'orthogVtr': {
				'x': - 0.4360007399934837,
				'y': - 0.8192446249401917,
				'z': - 0.37248033402011876
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 82.93041666666667,
		'latitude': 5.960277777777778,
		'magnitude': 4.2,
		'b_v': - 0.14,
		'constell': 'Ori',
		'desigNo': '32',
		'bsNo': '1839',
		'serialNo': 622,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7526927197744481,
				'y': - 0.6385037954325,
				'z': - 0.16051969604019534
			},
			'orthogVtr': {
				'x': 0.646892282255577,
				'y': - 0.7625813892026025,
				'z': - 1.3877787807814457e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 248.66708333333332,
		'latitude': 42.401666666666664,
		'magnitude': 4.2,
		'b_v': - 0.01,
		'letter': 'sigma',
		'constell': 'Her',
		'desigNo': '35',
		'bsNo': '6168',
		'serialNo': 623,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9289967509976659,
				'y': 0.3700878769100396,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.2545611973333052,
				'y': - 0.6390010049159244,
				'z': 0.7258624611651115
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 157.2225,
		'latitude': 36.61694444444444,
		'magnitude': 4.2,
		'b_v': 0.91,
		'letter': 'beta',
		'constell': 'LMi',
		'desigNo': '31',
		'bsNo': '4100',
		'serialNo': 624,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6275292341649444,
				'y': 0.778593000397742,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.24194415467554,
				'y': 0.19500179171488322,
				'z': 0.950493202104215
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 307.46791666666667,
		'latitude': 63.05333333333333,
		'magnitude': 4.21,
		'b_v': 0.2,
		'letter': 'theta',
		'constell': 'Cep',
		'desigNo': '2',
		'bsNo': '7850',
		'main': false,
		'serialNo': 625,
		'letterLabel': {
			'vtr': {
				'x': - 0.10625994407381878,
				'y': - 0.3436162929211633,
				'z': 0.9330791325094278
			},
			'orthogVtr': {
				'x': - 0.955362413113066,
				'y': 0.29543638843375286,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 66.60375,
		'latitude': 22.3325,
		'magnitude': 4.21,
		'b_v': 0.14,
		'letter': 'kappa^1',
		'constell': 'Tau',
		'desigNo': '65',
		'bsNo': '1387',
		'serialNo': 626,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8202602658656105,
				'y': 0.29795568730294464,
				'z': 0.48825762118568916
			},
			'orthogVtr': {
				'x': - 0.43847563115507854,
				'y': 0.875692251138192,
				'z': 0.20224292862713758
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 52.625,
		'latitude': 59.999722222222225,
		'magnitude': 4.21,
		'b_v': 0.42,
		'constell': '',
		'desigNo': '',
		'bsNo': '1035',
		'serialNo': 627,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7602384527638774,
				'y': 0.03127733349053474,
				'z': 0.6488907638030516
			},
			'orthogVtr': {
				'x': - 0.5743821459794678,
				'y': 0.49902497636001497,
				'z': 0.6488907638030517
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 251.05916666666667,
		'latitude': 82.00611111111111,
		'magnitude': 4.21,
		'b_v': 0.9,
		'letter': 'epsilon',
		'constell': 'UMi',
		'desigNo': '22',
		'bsNo': '6322',
		'main': true,
		'serialNo': 628,
		'letterLabel': {
			'vtr': {
				'x': 0.9989627081137117,
				'y': 0.0455357859064604,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.005989666582074061,
				'y': - 0.13140112617838884,
				'z': 0.9913111862242284
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9989627081137117,
				'y': 0.0455357859064604,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.005989666582074061,
				'y': - 0.13140112617838884,
				'z': 0.9913111862242284
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 321.96708333333333,
		'latitude': - 65.28583333333333,
		'magnitude': 4.21,
		'b_v': 0.49,
		'letter': 'gamma',
		'constell': 'Pav',
		'desigNo': '',
		'bsNo': '8181',
		'serialNo': 629,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6026951887836822,
				'y': 0.41223218686015584,
				'z': 0.6832445634862345
			},
			'orthogVtr': {
				'x': 0.7268504506400076,
				'y': 0.06975162271175492,
				'z': - 0.6832445634862345
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 241.93666666666667,
		'latitude': - 36.84861111111111,
		'magnitude': 4.22,
		'b_v': - 0.18,
		'letter': 'theta',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5987',
		'serialNo': 630,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6709700412735765,
				'y': 0.34907773699881395,
				'z': 0.6541742407379872
			},
			'orthogVtr': {
				'x': 0.6388075407157713,
				'y': - 0.7200703813962123,
				'z': - 0.2709678426687965
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 118.45416666666667,
		'latitude': - 48.149166666666666,
		'magnitude': 4.22,
		'b_v': - 0.13,
		'constell': '',
		'desigNo': '',
		'bsNo': '3090',
		'serialNo': 631,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9197466072346696,
				'y': - 0.3925126475418521,
				'z': 9.918169103683033e-17
			},
			'orthogVtr': {
				'x': 0.2302462052658793,
				'y': 0.53951934402157,
				'z': - 0.8098799678885737
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 56.900416666666665,
		'latitude': - 23.198888888888888,
		'magnitude': 4.22,
		'b_v': 0.43,
		'letter': 'tau^6',
		'constell': 'Eri',
		'desigNo': '27',
		'bsNo': '1173',
		'serialNo': 632,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6173781361969671,
				'y': - 0.7866665347820251,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6057229474326765,
				'y': - 0.4753730936849102,
				'z': 0.6380596623779853
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 319.52625,
		'latitude': 39.468611111111116,
		'magnitude': 4.22,
		'b_v': 0.1,
		'letter': 'sigma',
		'constell': 'Cyg',
		'desigNo': '67',
		'bsNo': '8143',
		'main': false,
		'serialNo': 633,
		'letterLabel': {
			'vtr': {
				'x': - 0.5484891100230351,
				'y': 0.7677787098665398,
				'z': - 0.33117298933006406
			},
			'orthogVtr': {
				'x': 0.5952360783734653,
				'y': 0.08036209986662968,
				'z': - 0.7995223223322812
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 283.4583333333333,
		'latitude': - 62.165277777777774,
		'magnitude': 4.22,
		'b_v': - 0.15,
		'letter': 'lambda',
		'constell': 'Pav',
		'desigNo': '',
		'bsNo': '7074',
		'serialNo': 634,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6626624026175737,
				'y': 0.40494721478927065,
				'z': 0.6299970582403674
			},
			'orthogVtr': {
				'x': 0.7409920477512003,
				'y': - 0.23245320341515174,
				'z': - 0.6299970582403673
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 311.59625,
		'latitude': 30.784444444444446,
		'magnitude': 4.22,
		'b_v': 1.05,
		'constell': 'Cyg',
		'desigNo': '52',
		'bsNo': '7942',
		'main': false,
		'serialNo': 635,
		'letterLabel': {
			'vtr': {
				'x': 0.6973572749838453,
				'y': 0.11161777995416133,
				'z': - 0.7079790266845551
			},
			'orthogVtr': {
				'x': 0.434061548811891,
				'y': - 0.851817093884835,
				'z': 0.2932545147284463
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 247.01,
		'latitude': - 18.494722222222222,
		'magnitude': 4.22,
		'b_v': 0.22,
		'letter': 'chi',
		'constell': 'Oph',
		'desigNo': '7',
		'bsNo': '6118',
		'serialNo': 636,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.854713976700373,
				'y': 0.48439219526086374,
				'z': - 0.1866232011390754
			},
			'orthogVtr': {
				'x': 0.3636878842102843,
				'y': 0.8153142862522217,
				'z': 0.45054826324343705
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 282.0258333333333,
		'latitude': - 4.727777777777778,
		'magnitude': 4.22,
		'b_v': 1.09,
		'letter': 'beta',
		'constell': 'Sct',
		'desigNo': '',
		'bsNo': '7063',
		'serialNo': 637,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6958157769553049,
				'y': 0.6879245410758733,
				'z': 0.20639823237042096
			},
			'orthogVtr': {
				'x': 0.6875496083514558,
				'y': 0.721087021137058,
				'z': - 0.08549294709766192
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 275.12625,
		'latitude': 71.34666666666666,
		'magnitude': 4.22,
		'b_v': - 0.09,
		'letter': 'phi',
		'constell': 'Dra',
		'desigNo': '43',
		'bsNo': '6920',
		'main': true,
		'serialNo': 638,
		'letterLabel': {
			'vtr': {
				'x': - 0.00960423829135402,
				'y': - 0.3184172925276167,
				'z': 0.9479019919940169
			},
			'orthogVtr': {
				'x': - 0.9995454241502538,
				'y': 0.030148715732010726,
				'z': 5.724587470723463e-17
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6999941254966803,
				'y': - 0.24647338813150865,
				'z': 0.6702679264392057
			},
			'orthogVtr': {
				'x': - 0.7135765695445762,
				'y': - 0.20383666545516801,
				'z': 0.6702679264392059
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 348.8070833333333,
		'latitude': - 5.954444444444444,
		'magnitude': 4.22,
		'b_v': 1.55,
		'letter': 'phi',
		'constell': 'Aqr',
		'desigNo': '90',
		'bsNo': '8834',
		'serialNo': 639,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.19198368338021393,
				'y': 0.02041223756763748,
				'z': 0.9811858161802218
			},
			'orthogVtr': {
				'x': 0.10572685598755588,
				'y': 0.9943952091210951,
				'z': 5.898059818321144e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 283.77916666666664,
		'latitude': 36.92166666666667,
		'magnitude': 4.22,
		'b_v': 1.58,
		'letter': 'delta^2',
		'constell': 'Lyr',
		'desigNo': '12',
		'bsNo': '7139',
		'main': true,
		'serialNo': 640,
		'letterLabel': {
			'vtr': {
				'x': 0.23461233739200457,
				'y': 0.7401564222039858,
				'z': - 0.6301789601483497
			},
			'orthogVtr': {
				'x': 0.9532571299049324,
				'y': - 0.30216029567997665,
				'z': - 1.1102230246251565e-16
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5815492469896195,
				'y': 0.568183630255781,
				'z': - 0.5822094431003061
			},
			'orthogVtr': {
				'x': 0.7909124969912509,
				'y': - 0.562405312852375,
				'z': 0.2411590474738337
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 42.92375,
		'latitude': 38.38972222222222,
		'magnitude': 4.22,
		'b_v': 0.34,
		'constell': 'Per',
		'desigNo': '16',
		'bsNo': '840',
		'serialNo': 641,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.05368691956211169,
				'y': 0.6219075967708649,
				'z': 0.7812481396756211
			},
			'orthogVtr': {
				'x': - 0.8171289468781613,
				'y': 0.47705451512384,
				'z': - 0.32360357503239223
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 5.242916666666667,
		'latitude': - 64.77222222222223,
		'magnitude': 4.23,
		'b_v': 0.58,
		'letter': 'zeta',
		'constell': 'Tuc',
		'desigNo': '',
		'bsNo': '77',
		'serialNo': 642,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6518467273627472,
				'y': - 0.2754165655268695,
				'z': - 0.7065702792078506
			},
			'orthogVtr': {
				'x': - 0.6284512828017742,
				'y': - 0.3252805338241823,
				'z': 0.7065702792078503
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 116.10083333333333,
		'latitude': 28.83972222222222,
		'magnitude': 4.23,
		'b_v': 1.12,
		'letter': 'sigma',
		'constell': 'Gem',
		'desigNo': '75',
		'bsNo': '2973',
		'serialNo': 643,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4910205202124351,
				'y': 0.6145764605259649,
				'z': 0.6174096070662384
			},
			'orthogVtr': {
				'x': - 0.7812659242343798,
				'y': - 0.6241983303647973,
				'z': 0
			},
			'minZoom': 2
		}
	},
	{
		'longitude': 210.63458333333332,
		'latitude': 1.4605555555555556,
		'magnitude': 4.23,
		'b_v': 0.12,
		'letter': 'tau',
		'constell': 'Vir',
		'desigNo': '93',
		'bsNo': '5264',
		'serialNo': 644,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.029619728006877295,
				'y': 0.9995612396010556,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5091718067678759,
				'y': - 0.015088150508171064,
				'z': 0.8605326367471368
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 206.67166666666665,
		'latitude': - 33.13166666666667,
		'magnitude': 4.23,
		'b_v': 0.39,
		'constell': 'Cen',
		'desigNo': '1',
		'bsNo': '5168',
		'serialNo': 645,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5898215967436068,
				'y': 0.8075335807350814,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3035496614777485,
				'y': 0.2217123229238471,
				'z': 0.9266613453039121
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 326.0108333333333,
		'latitude': 58.86083333333333,
		'magnitude': 4.23,
		'b_v': 2.24,
		'letter': 'mu',
		'constell': 'Cep',
		'desigNo': '',
		'bsNo': '8316',
		'main': false,
		'serialNo': 646,
		'letterLabel': {
			'vtr': {
				'x': - 0.12947934185783144,
				'y': - 0.25847039514457004,
				'z': 0.957302540927304
			},
			'orthogVtr': {
				'x': - 0.8940891226684509,
				'y': 0.4478890942253005,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 326.86041666666665,
		'latitude': 49.39111111111111,
		'magnitude': 4.23,
		'b_v': - 0.12,
		'letter': 'pi^2',
		'constell': 'Cyg',
		'desigNo': '81',
		'bsNo': '8335',
		'main': false,
		'serialNo': 647,
		'letterLabel': {
			'vtr': {
				'x': - 0.8123372456333073,
				'y': 0.5831879622873674,
				'z': 1.1444945163063208e-16
			},
			'orthogVtr': {
				'x': 0.2075157816758504,
				'y': 0.2890539747268283,
				'z': - 0.9345506942109043
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 198.17208333333335,
		'latitude': 27.789722222222224,
		'magnitude': 4.23,
		'b_v': 0.57,
		'letter': 'beta',
		'constell': 'Com',
		'desigNo': '43',
		'bsNo': '4983',
		'serialNo': 648,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4850550118288233,
				'y': 0.8744836393550997,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.24127190920832675,
				'y': - 0.1338277167327147,
				'z': 0.9611857302629274
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 242.33041666666668,
		'latitude': 44.88972222222222,
		'magnitude': 4.23,
		'b_v': - 0.05,
		'letter': 'phi',
		'constell': 'Her',
		'desigNo': '11',
		'bsNo': '6023',
		'serialNo': 649,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.26510272193645734,
				'y': 0.5686910867677161,
				'z': - 0.7786597425402417
			},
			'orthogVtr': {
				'x': 0.9063580123816654,
				'y': 0.42251053642667535,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 251.40416666666667,
		'latitude': - 77.55083333333333,
		'magnitude': 4.23,
		'b_v': 1.06,
		'letter': 'beta',
		'constell': 'Aps',
		'desigNo': '',
		'bsNo': '6163',
		'serialNo': 650,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6952151578836137,
				'y': 0.19377546717809416,
				'z': 0.6921899685554347
			},
			'orthogVtr': {
				'x': 0.7155068901015891,
				'y': 0.09446130238557443,
				'z': 0.6921899685554347
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 349.20166666666665,
		'latitude': - 8.992222222222221,
		'magnitude': 4.24,
		'b_v': 1.11,
		'letter': 'psi^1',
		'constell': 'Aqr',
		'desigNo': '91',
		'bsNo': '8841',
		'serialNo': 651,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2416479897343932,
				'y': - 0.6772946314722954,
				'z': 0.694894402939133
			},
			'orthogVtr': {
				'x': - 0.016721171517765254,
				'y': 0.7189173604712432,
				'z': 0.694894402939133
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 184.8525,
		'latitude': - 79.40916666666668,
		'magnitude': 4.24,
		'b_v': - 0.12,
		'letter': 'beta',
		'constell': 'Cha',
		'desigNo': '',
		'bsNo': '4674',
		'serialNo': 652,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9830835887102081,
				'y': 0.18315746670190258,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.00284760519424975,
				'y': 0.01528430144837657,
				'z': 0.9998791333325708
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 41.23916666666667,
		'latitude': - 13.785277777777777,
		'magnitude': 4.24,
		'b_v': - 0.12,
		'letter': 'pi',
		'constell': 'Cet',
		'desigNo': '89',
		'bsNo': '811',
		'serialNo': 653,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.31018665841862075,
				'y': 0.9506756738967763,
				'z': 9.407678458530728e-17
			},
			'orthogVtr': {
				'x': - 0.6086374368068659,
				'y': 0.19858635062970492,
				'z': - 0.7681952433208267
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 17.871666666666666,
		'latitude': 86.35,
		'magnitude': 4.24,
		'b_v': 1.21,
		'constell': '',
		'desigNo': '',
		'bsNo': '285',
		'serialNo': 654,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3808862558234065,
				'y': - 0.041207517960444064,
				'z': - 0.9237031994035564
			},
			'orthogVtr': {
				'x': 0.9226345799679414,
				'y': - 0.048525448668970295,
				'z': 0.3826103928003728
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 265.5995833333333,
		'latitude': - 12.883333333333333,
		'magnitude': 4.24,
		'b_v': 0.09,
		'letter': 'omicron',
		'constell': 'Ser',
		'desigNo': '56',
		'bsNo': '6581',
		'serialNo': 655,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7576170884218676,
				'y': 0.6464647149024345,
				'z': 0.0899984428603419
			},
			'orthogVtr': {
				'x': 0.648399636338063,
				'y': 0.7296364063652494,
				'z': 0.21727546134589754
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 248.1325,
		'latitude': - 34.740833333333335,
		'magnitude': 4.24,
		'b_v': - 0.17,
		'constell': '',
		'desigNo': '',
		'bsNo': '6143',
		'serialNo': 656,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3608368092503012,
				'y': - 0.6718438001856786,
				'z': - 0.6468560158506126
			},
			'orthogVtr': {
				'x': - 0.8809770447590556,
				'y': 0.4731590077422193,
				'z': - 1.3877787807814457e-16
			},
			'minZoom': 4.2
		}
	},
	{
		'longitude': 36.906666666666666,
		'latitude': - 47.62583333333333,
		'magnitude': 4.24,
		'b_v': - 0.14,
		'letter': 'kappa',
		'constell': 'Eri',
		'desigNo': '',
		'bsNo': '721',
		'serialNo': 657,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8376662082327155,
				'y': 0.4193534444377965,
				'z': 0.3499400123209417
			},
			'orthogVtr': {
				'x': 0.0887975449304651,
				'y': 0.5276148177697773,
				'z': - 0.8448299237622251
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 188.6425,
		'latitude': 41.2625,
		'magnitude': 4.24,
		'b_v': 0.59,
		'letter': 'beta',
		'constell': 'CVn',
		'desigNo': '8',
		'bsNo': '4785',
		'serialNo': 658,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.17595477856865033,
				'y': - 0.3554956232345775,
				'z': 0.9179666539476893
			},
			'orthogVtr': {
				'x': - 0.6455635308006439,
				'y': - 0.6623214114390198,
				'z': - 0.38023423787138255
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 326.48875,
		'latitude': 61.20194444444445,
		'magnitude': 4.25,
		'b_v': 0.47,
		'letter': 'nu',
		'constell': 'Cep',
		'desigNo': '10',
		'bsNo': '8334',
		'main': false,
		'serialNo': 659,
		'letterLabel': {
			'vtr': {
				'x': 0.24550478680015986,
				'y': - 0.38281840001822237,
				'z': 0.8906051157868432
			},
			'orthogVtr': {
				'x': - 0.8822722021478215,
				'y': 0.2924175470351581,
				'z': 0.3689007176777712
			},
			'minZoom': 0.8
		}
	},
	{
		'longitude': 193.60291666666666,
		'latitude': - 40.27361111111111,
		'magnitude': 4.25,
		'b_v': 0.22,
		'constell': '',
		'desigNo': '',
		'bsNo': '4889',
		'serialNo': 660,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6588486372137554,
				'y': - 0.6512967261936262,
				'z': 0.376471841830225
			},
			'orthogVtr': {
				'x': 0.12649509026622607,
				'y': - 0.397403962432907,
				'z': - 0.9088834263981074
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 126.00708333333333,
		'latitude': 43.13055555555555,
		'magnitude': 4.25,
		'b_v': 1.55,
		'constell': 'Lyn',
		'desigNo': '31',
		'bsNo': '3275',
		'serialNo': 661,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8470235631596439,
				'y': 0.5315553437341598,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3138120825988008,
				'y': 0.5000537225307607,
				'z': 0.8071358320618236
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 77.49625,
		'latitude': - 8.732777777777779,
		'magnitude': 4.25,
		'b_v': - 0.19,
		'letter': 'lambda',
		'constell': 'Eri',
		'desigNo': '69',
		'bsNo': '1679',
		'serialNo': 662,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9485354935723249,
				'y': - 0.20375957466309363,
				'z': 0.24240968043092095
			},
			'orthogVtr': {
				'x': 0.23342481556958222,
				'y': 0.9671767224398767,
				'z': - 0.10040937728501528
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 61.97375,
		'latitude': 50.39722222222222,
		'magnitude': 4.25,
		'b_v': - 0.01,
		'letter': 'lambda',
		'constell': 'Per',
		'desigNo': '47',
		'bsNo': '1261',
		'serialNo': 663,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8032287307468858,
				'y': 0.11464569245923684,
				'z': 0.5845339778860499
			},
			'orthogVtr': {
				'x': - 0.5148851306057338,
				'y': 0.6270672459775167,
				'z': 0.5845339778860499
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 216.87708333333333,
		'latitude': 75.61805555555554,
		'magnitude': 4.25,
		'b_v': 1.43,
		'constell': 'UMi',
		'desigNo': '5',
		'bsNo': '5430',
		'main': false,
		'serialNo': 664,
		'letterLabel': {
			'vtr': {
				'x': - 0.9164983541604932,
				'y': - 0.1297607420290271,
				'z': - 0.37840839928466635
			},
			'orthogVtr': {
				'x': 0.34720806182081515,
				'y': 0.21179490630563208,
				'z': - 0.9135586896689349
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 69.47666666666667,
		'latitude': 41.299166666666665,
		'magnitude': 4.25,
		'b_v': 1.17,
		'constell': 'Per',
		'desigNo': '58',
		'bsNo': '1454',
		'serialNo': 665,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.928771500688732,
				'y': - 0.37065280183535715,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.260787607519884,
				'y': 0.6534743468763973,
				'z': 0.710606150929276
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 69.15416666666667,
		'latitude': 10.195277777777777,
		'magnitude': 4.25,
		'b_v': 0.18,
		'constell': 'Tau',
		'desigNo': '88',
		'bsNo': '1458',
		'serialNo': 666,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7308661671404882,
				'y': - 0.6657946707823119,
				'z': 0.15017357319863223
			},
			'orthogVtr': {
				'x': 0.5858067454486688,
				'y': 0.7248359631402783,
				'z': 0.3625510771261667
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 26.58,
		'latitude': 9.245,
		'magnitude': 4.26,
		'b_v': 0.94,
		'letter': 'omicron',
		'constell': 'Psc',
		'desigNo': '110',
		'bsNo': '510',
		'serialNo': 667,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3328973271508388,
				'y': 0.449559923058466,
				'z': 0.8289000212061125
			},
			'orthogVtr': {
				'x': - 0.3317094190059987,
				'y': 0.8786838942507474,
				'z': - 0.34334163063491785
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 73.95041666666667,
		'latitude': 66.36999999999999,
		'magnitude': 4.26,
		'b_v': - 0.01,
		'letter': 'alpha',
		'constell': 'Cam',
		'desigNo': '9',
		'bsNo': '1542',
		'serialNo': 668,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.33717849802197214,
				'y': 0.3992623018506116,
				'z': 0.852584467834477
			},
			'orthogVtr': {
				'x': - 0.9348958772931484,
				'y': - 0.03540237917604018,
				'z': - 0.35315204964568814
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 17.631666666666668,
		'latitude': 47.334722222222226,
		'magnitude': 4.26,
		'b_v': 0.01,
		'letter': 'phi',
		'constell': 'And',
		'desigNo': '42',
		'bsNo': '335',
		'serialNo': 669,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7513257912760314,
				'y': 0.6599314777789017,
				'z': 1.1985665241838403e-16
			},
			'orthogVtr': {
				'x': - 0.13546899201514215,
				'y': - 0.15423017547473766,
				'z': - 0.9787038393586862
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 64.12166666666667,
		'latitude': - 51.44305555555555,
		'magnitude': 4.26,
		'b_v': 0.31,
		'letter': 'gamma',
		'constell': 'Dor',
		'desigNo': '',
		'bsNo': '1338',
		'serialNo': 670,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.798138788864381,
				'y': - 0.14218755675048253,
				'z': 0.5854546715292547
			},
			'orthogVtr': {
				'x': 0.5375565451332385,
				'y': 0.6068573047834139,
				'z': - 0.5854546715292546
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 50.156666666666666,
		'latitude': - 43.00361111111111,
		'magnitude': 4.26,
		'b_v': 0.71,
		'constell': '',
		'desigNo': '',
		'bsNo': '1008',
		'serialNo': 671,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8242459204863958,
				'y': - 0.5662319865227804,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.31793913063294366,
				'y': - 0.4628138954079592,
				'z': 0.8274768923841188
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 134.86083333333335,
		'latitude': 11.78888888888889,
		'magnitude': 4.26,
		'b_v': 0.14,
		'letter': 'alpha',
		'constell': 'Cnc',
		'desigNo': '65',
		'bsNo': '3572',
		'serialNo': 672,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2837195123308067,
				'y': 0.9589073147717505,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.665358005987556,
				'y': 0.19686475019655228,
				'z': 0.7200992945409072
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 53.64041666666667,
		'latitude': - 21.575,
		'magnitude': 4.26,
		'b_v': - 0.11,
		'letter': 'tau^5',
		'constell': 'Eri',
		'desigNo': '19',
		'bsNo': '1088',
		'serialNo': 673,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.04818069184087598,
				'y': - 0.88209775940438,
				'z': 0.46859594939297883
			},
			'orthogVtr': {
				'x': 0.8329054138671262,
				'y': 0.29442555555407174,
				'z': 0.46859594939297883
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 331.07458333333335,
		'latitude': 64.71361111111112,
		'magnitude': 4.26,
		'b_v': 0.38,
		'letter': 'xi',
		'constell': 'Cep',
		'desigNo': '17',
		'bsNo': '8417',
		'main': false,
		'serialNo': 674,
		'letterLabel': {
			'vtr': {
				'x': - 0.9241208352918876,
				'y': 0.3821003556389653,
				'z': 1.1982265266396916e-16
			},
			'orthogVtr': {
				'x': 0.07894063052025578,
				'y': 0.190920213337294,
				'z': - 0.9784262102950363
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 264.43833333333333,
		'latitude': - 38.645833333333336,
		'magnitude': 4.26,
		'b_v': 1.08,
		'constell': '',
		'desigNo': '',
		'bsNo': '6546',
		'serialNo': 675,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7681084161442385,
				'y': - 0.46058839901655557,
				'z': - 0.4448233219377728
			},
			'orthogVtr': {
				'x': - 0.6358300415058816,
				'y': 0.6307553967893367,
				'z': 0.4448233219377725
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 70.82458333333334,
		'latitude': 22.989166666666666,
		'magnitude': 4.27,
		'b_v': - 0.11,
		'letter': 'tau',
		'constell': 'Tau',
		'desigNo': '94',
		'bsNo': '1497',
		'serialNo': 676,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.1827314101542037,
				'y': 0.9190357010313328,
				'z': 0.34926009215612214
			},
			'orthogVtr': {
				'x': - 0.9355099339677441,
				'y': - 0.053278058098658806,
				'z': - 0.34926009215612197
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 69.78458333333333,
		'latitude': 12.544722222222221,
		'magnitude': 4.27,
		'b_v': 0.12,
		'constell': 'Tau',
		'desigNo': '90',
		'bsNo': '1473',
		'serialNo': 677,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9187000058486374,
				'y': - 0.13642577757128488,
				'z': - 0.3706457965062923
			},
			'orthogVtr': {
				'x': 0.20547052091808424,
				'y': - 0.9665461571986482,
				'z': - 0.1535265157494848
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 15.963333333333333,
		'latitude': 7.983888888888889,
		'magnitude': 4.27,
		'b_v': 0.95,
		'letter': 'epsilon',
		'constell': 'Psc',
		'desigNo': '71',
		'bsNo': '294',
		'serialNo': 678,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.14435164565487313,
				'y': 0.9895264536113879,
				'z': 1.1783507947226937e-16
			},
			'orthogVtr': {
				'x': - 0.26950385431393853,
				'y': - 0.039315093334358106,
				'z': - 0.9621964435322147
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 229.93958333333333,
		'latitude': - 47.93833333333333,
		'magnitude': 4.27,
		'b_v': - 0.09,
		'letter': 'mu',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5683',
		'serialNo': 679,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8974654335967795,
				'y': - 0.2942968107374122,
				'z': 0.32855012203426803
			},
			'orthogVtr': {
				'x': 0.09302528180199507,
				'y': - 0.6018269403881561,
				'z': - 0.793190160534465
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 311.8675,
		'latitude': 16.188333333333333,
		'magnitude': 4.27,
		'b_v': 1.04,
		'letter': 'gamma^2',
		'constell': 'Del',
		'desigNo': '12',
		'bsNo': '7948',
		'serialNo': 680,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6558092597811319,
				'y': 0.2852599325290287,
				'z': - 0.6989570699827408
			},
			'orthogVtr': {
				'x': 0.39887365841612044,
				'y': - 0.9170058912688294,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 196.98541666666668,
		'latitude': - 49.99944444444444,
		'magnitude': 4.27,
		'b_v': - 0.18,
		'letter': 'xi^2',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '4942',
		'serialNo': 681,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6755682468717524,
				'y': - 0.6342907536930077,
				'z': - 0.3758760215791683
			},
			'orthogVtr': {
				'x': - 0.407041634097602,
				'y': 0.10421468192080921,
				'z': - 0.9074449890672704
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 352.21416666666664,
		'latitude': 6.4752777777777775,
		'magnitude': 4.27,
		'b_v': 1.06,
		'letter': 'theta',
		'constell': 'Psc',
		'desigNo': '10',
		'bsNo': '8916',
		'serialNo': 682,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.17503865474155716,
				'y': 0.6916797729038918,
				'z': 0.7006715072713366
			},
			'orthogVtr': {
				'x': 0.01408663722802049,
				'y': 0.7133449414902437,
				'z': - 0.7006715072713366
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 41.47291666666667,
		'latitude': 10.187222222222223,
		'magnitude': 4.27,
		'b_v': 0.31,
		'letter': 'mu',
		'constell': 'Cet',
		'desigNo': '87',
		'bsNo': '813',
		'serialNo': 683,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.027099019890602594,
				'y': 0.9565776132673456,
				'z': 0.29021528718645645
			},
			'orthogVtr': {
				'x': - 0.6748505601279231,
				'y': 0.2316850329042593,
				'z': - 0.7006416823335455
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 291.12,
		'latitude': - 44.765277777777776,
		'magnitude': 4.27,
		'b_v': 0.35,
		'letter': 'beta^2',
		'constell': 'Sgr',
		'desigNo': '',
		'bsNo': '7343',
		'serialNo': 684,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.93989888246677,
				'y': - 0.341452911450052,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.22614615317933742,
				'y': 0.6225002321542977,
				'z': 0.7492338609339766
			},
			'minZoom': 6
		}
	},
	{
		'longitude': 64.12166666666667,
		'latitude': 8.935,
		'magnitude': 4.27,
		'b_v': - 0.05,
		'letter': 'mu',
		'constell': 'Tau',
		'desigNo': '49',
		'bsNo': '1320',
		'serialNo': 685,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.35164787060200287,
				'y': 0.8782544400970349,
				'z': 0.32405696034944365
			},
			'orthogVtr': {
				'x': - 0.8309274008660851,
				'y': 0.45226843902599645,
				'z': - 0.32405696034944353
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 332.69166666666666,
		'latitude': 33.264722222222225,
		'magnitude': 4.28,
		'b_v': 0.47,
		'letter': 'pi',
		'constell': 'Peg',
		'desigNo': '29',
		'bsNo': '8454',
		'serialNo': 686,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5939468252447588,
				'y': - 0.8045043000392677,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3086124402221751,
				'y': - 0.2278413913910119,
				'z': 0.9234969746074551
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 303.4508333333333,
		'latitude': 56.62166666666667,
		'magnitude': 4.28,
		'b_v': 0.11,
		'constell': 'Cyg',
		'desigNo': '33',
		'bsNo': '7740',
		'main': false,
		'serialNo': 687,
		'letterLabel': {
			'vtr': {
				'x': 0.5538368445266716,
				'y': - 0.5464626298593503,
				'z': 0.6282064499923112
			},
			'orthogVtr': {
				'x': - 0.7754331278525526,
				'y': - 0.06371907419968434,
				'z': 0.6282064499923112
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 346.96458333333334,
		'latitude': - 43.425555555555555,
		'magnitude': 4.28,
		'b_v': 0.42,
		'letter': 'theta',
		'constell': 'Gru',
		'desigNo': '',
		'bsNo': '8787',
		'serialNo': 688,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.37521250579854215,
				'y': - 0.16901716999095318,
				'z': 0.911399348112905
			},
			'orthogVtr': {
				'x': 0.5988193361362056,
				'y': 0.7063275476546337,
				'z': 0.37751397072636295
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 144.86416666666668,
		'latitude': 81.24694444444445,
		'magnitude': 4.28,
		'b_v': 1.49,
		'constell': '',
		'desigNo': '',
		'bsNo': '3751',
		'serialNo': 689,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6938305708462705,
				'y': - 0.14978070158592266,
				'z': - 0.7043897219519656
			},
			'orthogVtr': {
				'x': 0.7093037532301147,
				'y': 0.026894335130377603,
				'z': - 0.7043897219519658
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 262.11833333333334,
		'latitude': - 29.88138888888889,
		'magnitude': 4.28,
		'b_v': 0.4,
		'constell': 'Oph',
		'desigNo': '45',
		'bsNo': '6492',
		'serialNo': 690,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.18803512159096322,
				'y': - 0.8606488703005415,
				'z': - 0.4732085323603889
			},
			'orthogVtr': {
				'x': - 0.9749390431179676,
				'y': - 0.10523393215950594,
				'z': - 0.19600939193434103
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 156.98875,
		'latitude': - 31.15722222222222,
		'magnitude': 4.28,
		'b_v': 1.43,
		'letter': 'alpha',
		'constell': 'Ant',
		'desigNo': '',
		'bsNo': '4104',
		'serialNo': 691,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5859202643950316,
				'y': 0.46114022506769736,
				'z': 0.6663686191559215
			},
			'orthogVtr': {
				'x': 0.19050921328707535,
				'y': - 0.720873846839355,
				'z': 0.6663686191559216
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 320.8045833333333,
		'latitude': - 16.759166666666665,
		'magnitude': 4.28,
		'b_v': 0.89,
		'letter': 'iota',
		'constell': 'Cap',
		'desigNo': '32',
		'bsNo': '8167',
		'serialNo': 692,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3621885825392041,
				'y': - 0.9321048388879022,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5640396144161476,
				'y': 0.21916923925111403,
				'z': 0.796130741734906
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 66.83958333333334,
		'latitude': 22.851944444444445,
		'magnitude': 4.28,
		'b_v': 0.26,
		'letter': 'upsilon',
		'constell': 'Tau',
		'desigNo': '69',
		'bsNo': '1392',
		'serialNo': 693,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5780694985019912,
				'y': 0.6194018224647881,
				'z': 0.5312033859351383
			},
			'orthogVtr': {
				'x': - 0.731078151906874,
				'y': 0.6822937313242955,
				'z': 0
			},
			'minZoom': 3.5
		}
	},
	{
		'longitude': 354.75,
		'latitude': 43.365,
		'magnitude': 4.29,
		'b_v': - 0.08,
		'letter': 'iota',
		'constell': 'And',
		'desigNo': '17',
		'bsNo': '8965',
		'serialNo': 694,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.688167824725907,
				'y': - 0.7255515453860005,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.04826452385962978,
				'y': - 0.04577771573519678,
				'z': 0.9977850151604157
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 331.845,
		'latitude': - 13.784166666666666,
		'magnitude': 4.29,
		'b_v': - 0.08,
		'letter': 'iota',
		'constell': 'Aqr',
		'desigNo': '33',
		'bsNo': '8418',
		'serialNo': 695,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.26807093752605665,
				'y': 0.9633991760708023,
				'z': 1.0884826686087344e-16
			},
			'orthogVtr': {
				'x': 0.4414959745071578,
				'y': - 0.12284859977025323,
				'z': - 0.8888135496427036
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 338.12416666666667,
		'latitude': - 32.255833333333335,
		'magnitude': 4.29,
		'b_v': 0.01,
		'letter': 'beta',
		'constell': 'PsA',
		'desigNo': '17',
		'bsNo': '8576',
		'serialNo': 696,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5623464501639892,
				'y': - 0.8269017293414981,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.26055251539759106,
				'y': 0.1771924969026429,
				'z': 0.9490601697265537
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 160.00166666666667,
		'latitude': - 55.69472222222222,
		'magnitude': 4.29,
		'b_v': 1.03,
		'constell': '',
		'desigNo': '',
		'bsNo': '4180',
		'serialNo': 697,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.10403362577979973,
				'y': 0.16226136259254567,
				'z': - 0.981248314605798
			},
			'orthogVtr': {
				'x': - 0.8418321537160252,
				'y': 0.5397394046851117,
				'z': - 1.5265566588595902e-16
			},
			'minZoom': 1.9
		}
	},
	{
		'longitude': 178.44916666666666,
		'latitude': - 34.00555555555555,
		'magnitude': 4.29,
		'b_v': - 0.1,
		'letter': 'beta',
		'constell': 'Hya',
		'desigNo': '',
		'bsNo': '4552',
		'serialNo': 698,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4087152138544425,
				'y': 0.5772378619210808,
				'z': 0.706928797495686
			},
			'orthogVtr': {
				'x': 0.3824157862895956,
				'y': - 0.5949872617693706,
				'z': 0.7069287974956862
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 54.442083333333336,
		'latitude': 0.45611111111111113,
		'magnitude': 4.29,
		'b_v': 0.58,
		'constell': 'Tau',
		'desigNo': '10',
		'bsNo': '1101',
		'serialNo': 699,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.32393098364088496,
				'y': 0.9195316363046597,
				'z': - 0.22255401068577482
			},
			'orthogVtr': {
				'x': - 0.7462694744260143,
				'y': - 0.39293536284491576,
				'z': - 0.5372929109581245
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 80.09541666666667,
		'latitude': - 13.16,
		'magnitude': 4.29,
		'b_v': - 0.24,
		'letter': 'lambda',
		'constell': 'Lep',
		'desigNo': '6',
		'bsNo': '1756',
		'serialNo': 700,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5684238856078264,
				'y': 0.7726622982944977,
				'z': - 0.28264334250918677
			},
			'orthogVtr': {
				'x': - 0.8055067782657008,
				'y': - 0.5925865592198418,
				'z': - 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 235.86708333333334,
		'latitude': 77.74,
		'magnitude': 4.29,
		'b_v': 0.04,
		'letter': 'zeta',
		'constell': 'UMi',
		'desigNo': '16',
		'bsNo': '5903',
		'main': true,
		'serialNo': 701,
		'letterLabel': {
			'vtr': {
				'x': - 0.9926481124719982,
				'y': - 0.12103604754691473,
				'z': 1.2055808721998032e-16
			},
			'orthogVtr': {
				'x': - 0.02127435121570203,
				'y': 0.1744764886687773,
				'z': - 0.9844314891764508
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9926481124719982,
				'y': - 0.12103604754691473,
				'z': 1.2055808721998032e-16
			},
			'orthogVtr': {
				'x': - 0.02127435121570203,
				'y': 0.1744764886687773,
				'z': - 0.9844314891764508
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 248.03583333333333,
		'latitude': - 16.649444444444445,
		'magnitude': 4.29,
		'b_v': 0.92,
		'letter': 'phi',
		'constell': 'Oph',
		'desigNo': '8',
		'bsNo': '6147',
		'serialNo': 702,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6244805138737094,
				'y': 0.781040388067114,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6939829602988749,
				'y': 0.5548737841067953,
				'z': 0.45880576993518285
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 304.65416666666664,
		'latitude': - 12.453055555555554,
		'magnitude': 4.3,
		'b_v': 0.93,
		'letter': 'alpha^1',
		'constell': 'Cap',
		'desigNo': '5',
		'bsNo': '7747',
		'serialNo': 703,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.27346275455483016,
				'y': 0.8647659237412976,
				'z': 0.421186442097968
			},
			'orthogVtr': {
				'x': 0.7854441628291389,
				'y': 0.4535189610925745,
				'z': - 0.4211864420979679
			},
			'minZoom': 7.9
		}
	},
	{
		'longitude': 90.30875,
		'latitude': 45.936388888888885,
		'magnitude': 4.3,
		'b_v': 1.7,
		'letter': 'pi',
		'constell': 'Aur',
		'desigNo': '35',
		'bsNo': '2091',
		'serialNo': 704,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9224789926529169,
				'y': 0.27095052266554037,
				'z': 0.27498785860712077
			},
			'orthogVtr': {
				'x': - 0.38602909692397713,
				'y': 0.6405042193716712,
				'z': 0.6638794177372458
			},
			'minZoom': 2
		}
	},
	{
		'longitude': 215.39041666666665,
		'latitude': - 56.46611111111111,
		'magnitude': 4.3,
		'b_v': 0.08,
		'constell': '',
		'desigNo': '',
		'bsNo': '5358',
		'serialNo': 705,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8710296560297618,
				'y': 0.33143771850234827,
				'z': - 0.3625691341946156
			},
			'orthogVtr': {
				'x': - 0.19618364254512483,
				'y': 0.441959347178435,
				'z': 0.8753193210705099
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 174.46125,
		'latitude': - 0.9205555555555556,
		'magnitude': 4.3,
		'b_v': 0.98,
		'letter': 'upsilon',
		'constell': 'Leo',
		'desigNo': '91',
		'bsNo': '4471',
		'serialNo': 706,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.022013930268889093,
				'y': - 0.9243552931158633,
				'z': 0.38089720261876814
			},
			'orthogVtr': {
				'x': 0.09532577808351345,
				'y': - 0.38119440530407817,
				'z': - 0.9195671924322023
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 164.13958333333332,
		'latitude': 24.65611111111111,
		'magnitude': 4.3,
		'b_v': 0.02,
		'constell': 'Leo',
		'desigNo': '54',
		'bsNo': '4259',
		'serialNo': 707,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.042291313440080025,
				'y': 0.4442016567450481,
				'z': 0.8949281160811005
			},
			'orthogVtr': {
				'x': - 0.4836679569604978,
				'y': - 0.792876548262572,
				'z': 0.37069136302979533
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 66.62625,
		'latitude': 17.966666666666665,
		'magnitude': 4.3,
		'b_v': 0.05,
		'letter': 'v776',
		'constell': 'Tau',
		'desigNo': '68',
		'bsNo': '1389',
		'serialNo': 708,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3824160754191803,
				'y': 0.8068346846095411,
				'z': 0.45030627018953906
			},
			'orthogVtr': {
				'x': - 0.8434104630483085,
				'y': 0.5038531280012453,
				'z': - 0.18652296433415042
			},
			'minZoom': 3.9
		}
	},
	{
		'longitude': 37.27291666666667,
		'latitude': 8.5375,
		'magnitude': 4.3,
		'b_v': - 0.05,
		'letter': 'xi^2',
		'constell': 'Cet',
		'desigNo': '73',
		'bsNo': '718',
		'serialNo': 709,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.18538021649215047,
				'y': 0.9826668689506751,
				'z': 9.807249780134889e-17
			},
			'orthogVtr': {
				'x': - 0.5885206355505025,
				'y': - 0.11102448477269904,
				'z': - 0.8008227177797774
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 177.63666666666666,
		'latitude': - 63.88583333333333,
		'magnitude': 4.3,
		'b_v': - 0.15,
		'constell': '',
		'desigNo': '',
		'bsNo': '4537',
		'serialNo': 710,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8327606897449524,
				'y': - 0.40013906357367196,
				'z': - 0.382620390750279
			},
			'orthogVtr': {
				'x': - 0.3362992676753285,
				'y': 0.18338650494984937,
				'z': - 0.923727336589817
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 188.24375,
		'latitude': - 16.29277777777778,
		'magnitude': 4.3,
		'b_v': 0.39,
		'letter': 'eta',
		'constell': 'Crv',
		'desigNo': '8',
		'bsNo': '4775',
		'serialNo': 711,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2832409842548373,
				'y': 0.9590487708340754,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.13199046210649476,
				'y': 0.03898144655019047,
				'z': 0.9904842072126987
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 14.862083333333333,
		'latitude': - 29.263333333333332,
		'magnitude': 4.3,
		'b_v': - 0.15,
		'letter': 'alpha',
		'constell': 'Scl',
		'desigNo': '',
		'bsNo': '280',
		'serialNo': 712,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.19358244568050986,
				'y': - 0.11222493308057443,
				'z': 0.9746442433623732
			},
			'orthogVtr': {
				'x': 0.501541224538256,
				'y': 0.8651337469366611,
				'z': 6.938893903907228e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 131.03458333333333,
		'latitude': 3.3347222222222226,
		'magnitude': 4.3,
		'b_v': - 0.19,
		'letter': 'eta',
		'constell': 'Hya',
		'desigNo': '7',
		'bsNo': '3454',
		'serialNo': 713,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3687222657882129,
				'y': - 0.8947859032276633,
				'z': 0.2517976927953503
			},
			'orthogVtr': {
				'x': 0.6591593561143408,
				'y': - 0.4426901303403292,
				'z': - 0.6078934049207887
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 56.56333333333333,
		'latitude': 24.520833333333332,
		'magnitude': 4.3,
		'b_v': - 0.11,
		'constell': 'Tau',
		'desigNo': '19',
		'bsNo': '1145',
		'serialNo': 714,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5848286625041278,
				'y': 0.48415866301940774,
				'z': 0.6508193486190255
			},
			'orthogVtr': {
				'x': - 0.6376947571869833,
				'y': 0.7702891643118412,
				'z': 5.551115123125783e-17
			},
			'minZoom': 6.7
		}
	},
	{
		'longitude': 309.81,
		'latitude': - 1.0430555555555556,
		'magnitude': 4.31,
		'b_v': 0.95,
		'constell': 'Aql',
		'desigNo': '71',
		'bsNo': '7884',
		'serialNo': 715,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.26753717076681294,
				'y': 0.9318610352036926,
				'z': 0.24506911948915933
			},
			'orthogVtr': {
				'x': 0.7201719232220101,
				'y': 0.36235843390324346,
				'z': - 0.5916491919895608
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 242.10875,
		'latitude': - 20.91472222222222,
		'magnitude': 4.31,
		'b_v': 0.83,
		'letter': 'omega^2',
		'constell': 'Sco',
		'desigNo': '10',
		'bsNo': '5997',
		'serialNo': 716,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8291776881780221,
				'y': - 0.5155956356734801,
				'z': 0.21592939101060582
			},
			'orthogVtr': {
				'x': - 0.34859551812399836,
				'y': - 0.7789273552470148,
				'z': - 0.5212996642927674
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 217.48291666666665,
		'latitude': - 83.74555555555555,
		'magnitude': 4.31,
		'b_v': 1.3,
		'letter': 'delta',
		'constell': 'Oct',
		'desigNo': '',
		'bsNo': '5339',
		'serialNo': 717,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.996239559123135,
				'y': 0.08664144988480772,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.005743905482055557,
				'y': 0.06604582301768905,
				'z': 0.9978000585346393
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 231.28791666666666,
		'latitude': 37.31666666666667,
		'magnitude': 4.31,
		'b_v': 0.31,
		'letter': 'mu^1',
		'constell': 'Boo',
		'desigNo': '51',
		'bsNo': '5733',
		'serialNo': 718,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3936248323688966,
				'y': - 0.4797558143334378,
				'z': 0.7841516753510244
			},
			'orthogVtr': {
				'x': - 0.7730899359601824,
				'y': - 0.6342964219645901,
				'z': 2.7755575615628914e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 130.25083333333333,
		'latitude': - 59.823888888888895,
		'magnitude': 4.31,
		'b_v': - 0.12,
		'letter': 'v343',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '3457',
		'serialNo': 719,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8132226705290585,
				'y': - 0.46235959283611694,
				'z': 0.35340132293188575
			},
			'orthogVtr': {
				'x': 0.4828902169820622,
				'y': 0.1972060661245681,
				'z': - 0.8531862667827523
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 54.43541666666667,
		'latitude': 48.24944444444444,
		'magnitude': 4.32,
		'b_v': - 0.06,
		'letter': 'psi',
		'constell': 'Per',
		'desigNo': '37',
		'bsNo': '1087',
		'serialNo': 720,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7244674563352769,
				'y': 0.6096469015206177,
				'z': 0.321679281548259
			},
			'orthogVtr': {
				'x': - 0.5702191674451911,
				'y': - 0.2678407783321567,
				'z': - 0.77660248424824
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 94.12333333333333,
		'latitude': 29.490000000000002,
		'magnitude': 4.32,
		'b_v': 1.02,
		'letter': 'kappa',
		'constell': 'Aur',
		'desigNo': '44',
		'bsNo': '2219',
		'serialNo': 721,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9920142667574163,
				'y': 0.1261257093131529,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.10950089810006756,
				'y': 0.8612554389550543,
				'z': 0.4962344427643205
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 83.31,
		'latitude': 18.605833333333333,
		'magnitude': 4.32,
		'b_v': 2.06,
		'letter': 'CE',
		'constell': 'Tau',
		'desigNo': '119',
		'bsNo': '1845',
		'serialNo': 722,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.30781982640653377,
				'y': - 0.8895281078927788,
				'z': - 0.3376191637625806
			},
			'orthogVtr': {
				'x': 0.9450168563252705,
				'y': - 0.32702162200855006,
				'z': - 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 260.4533333333333,
		'latitude': - 12.863333333333333,
		'magnitude': 4.32,
		'b_v': 0.04,
		'letter': 'nu',
		'constell': 'Ser',
		'desigNo': '53',
		'bsNo': '6446',
		'serialNo': 723,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.531325909565299,
				'y': 0.8405985595732353,
				'z': 0.10529406188389677
			},
			'orthogVtr': {
				'x': 0.8315945873184809,
				'y': 0.49379308061125166,
				'z': 0.2542023522374555
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 131.80083333333334,
		'latitude': - 13.612499999999999,
		'magnitude': 4.32,
		'b_v': 0.9,
		'constell': 'Hya',
		'desigNo': '12',
		'bsNo': '3484',
		'serialNo': 724,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5760717766919154,
				'y': 0.7736730964324465,
				'z': 0.2637636213651343
			},
			'orthogVtr': {
				'x': - 0.498468344469711,
				'y': - 0.5882502536119065,
				'z': 0.636781711960349
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 180.98166666666665,
		'latitude': - 63.41027777777778,
		'magnitude': 4.32,
		'b_v': 0.28,
		'letter': 'theta^1',
		'constell': 'Cru',
		'desigNo': '',
		'bsNo': '4599',
		'serialNo': 725,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8248759150984722,
				'y': 0.41610302468207094,
				'z': 0.3826721802547057
			},
			'orthogVtr': {
				'x': 0.3453895571843857,
				'y': - 0.16493288582673735,
				'z': 0.9238523675137919
			},
			'minZoom': 1.5
		}
	},
	{
		'longitude': 70.30208333333333,
		'latitude': - 19.63888888888889,
		'magnitude': 4.32,
		'b_v': 1.6,
		'letter': 'DM',
		'constell': 'Eri',
		'desigNo': '54',
		'bsNo': '1496',
		'serialNo': 726,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.43863119519738103,
				'y': - 0.8810800370132901,
				'z': 0.1769198772788871
			},
			'orthogVtr': {
				'x': 0.8407292136202799,
				'y': - 0.33277751249132975,
				'z': 0.42712236718007285
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 143.17916666666667,
		'latitude': 22.89,
		'magnitude': 4.32,
		'b_v': 1.54,
		'letter': 'lambda',
		'constell': 'Leo',
		'desigNo': '4',
		'bsNo': '3773',
		'serialNo': 727,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.24411668863749805,
				'y': - 0.9157525925954271,
				'z': - 0.31906775375054225
			},
			'orthogVtr': {
				'x': 0.6297115307504084,
				'y': 0.10052285236746661,
				'z': - 0.7702976984204783
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 223.19708333333332,
		'latitude': - 43.64666666666667,
		'magnitude': 4.32,
		'b_v': - 0.15,
		'letter': 'omicron',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5528',
		'serialNo': 728,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.02616926164460337,
				'y': - 0.59596367232738,
				'z': - 0.8025848684164434
			},
			'orthogVtr': {
				'x': - 0.8491430884467885,
				'y': 0.41041276724608783,
				'z': - 0.3324415374535174
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 275.11875,
		'latitude': 36.07333333333334,
		'magnitude': 4.33,
		'b_v': 1.16,
		'letter': 'kappa',
		'constell': 'Lyr',
		'desigNo': '1',
		'bsNo': '6872',
		'main': false,
		'serialNo': 729,
		'letterLabel': {
			'vtr': {
				'x': 0.6326630399073644,
				'y': - 0.6509859154483432,
				'z': 0.4194696840333698
			},
			'orthogVtr': {
				'x': - 0.7710623314289782,
				'y': - 0.47907000034259456,
				'z': 0.41946968403336976
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 272.56625,
		'latitude': - 63.66555555555556,
		'magnitude': 4.33,
		'b_v': 0.23,
		'letter': 'pi',
		'constell': 'Pav',
		'desigNo': '',
		'bsNo': '6745',
		'serialNo': 730,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7138764240918231,
				'y': - 0.2976207846155176,
				'z': - 0.6338787894311619
			},
			'orthogVtr': {
				'x': - 0.6999899533551692,
				'y': - 0.3289555372859873,
				'z': - 0.6338787894311622
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 112.27875,
		'latitude': 8.88888888888889,
		'magnitude': 4.33,
		'b_v': 1.43,
		'letter': 'gamma',
		'constell': 'CMi',
		'desigNo': '4',
		'bsNo': '2854',
		'serialNo': 731,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9267520840709974,
				'y': - 0.03165097275414064,
				'z': 0.37433780278483736
			},
			'orthogVtr': {
				'x': - 0.028905741627951842,
				'y': - 0.9874827383771954,
				'z': - 0.15505579482242451
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 216.82833333333335,
		'latitude': - 45.4575,
		'magnitude': 4.33,
		'b_v': 0.43,
		'letter': 'tau^2',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5396',
		'serialNo': 732,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7394373788171084,
				'y': - 0.20401925808484214,
				'z': 0.6415672257360056
			},
			'orthogVtr': {
				'x': 0.3714833703697902,
				'y': - 0.6711122114818853,
				'z': - 0.6415672257360054
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 193.52833333333334,
		'latitude': - 49.038333333333334,
		'magnitude': 4.33,
		'b_v': 1.34,
		'constell': '',
		'desigNo': '',
		'bsNo': '4888',
		'serialNo': 733,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6681655695185706,
				'y': 0.6407433875629831,
				'z': 0.3781569555148188
			},
			'orthogVtr': {
				'x': 0.3838233864146703,
				'y': - 0.13856006462109138,
				'z': 0.9129516507095945
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 281.94875,
		'latitude': 18.202222222222222,
		'magnitude': 4.34,
		'b_v': 0.15,
		'constell': 'Her',
		'desigNo': '111',
		'bsNo': '7069',
		'serialNo': 734,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7813278159466802,
				'y': - 0.522707903619454,
				'z': 0.341032683949422
			},
			'orthogVtr': {
				'x': - 0.5923218556821731,
				'y': 0.7932214880809515,
				'z': - 0.1412603629043479
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 9.455,
		'latitude': 33.815555555555555,
		'magnitude': 4.34,
		'b_v': - 0.12,
		'letter': 'pi',
		'constell': 'And',
		'desigNo': '29',
		'bsNo': '154',
		'serialNo': 735,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.11291110125873882,
				'y': 0.07667340907487917,
				'z': 0.9906423529979804
			},
			'orthogVtr': {
				'x': - 0.5617781250611835,
				'y': 0.827287941531086,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 337.56583333333333,
		'latitude': 47.79694444444444,
		'magnitude': 4.34,
		'b_v': 1.68,
		'constell': 'Lac',
		'desigNo': '5',
		'bsNo': '8572',
		'serialNo': 736,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.16468136536897296,
				'y': - 0.19646772561420192,
				'z': 0.9665818541086904
			},
			'orthogVtr': {
				'x': - 0.7663797634499737,
				'y': 0.6423877786620498,
				'z': 6.938893903907228e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 326.335,
		'latitude': 17.430833333333336,
		'magnitude': 4.34,
		'b_v': 1.16,
		'constell': 'Peg',
		'desigNo': '9',
		'bsNo': '8313',
		'serialNo': 737,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3529581607683585,
				'y': - 0.9356391060376953,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4948413620691791,
				'y': - 0.18667272017701464,
				'z': 0.8486962483287135
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 18.045,
		'latitude': 55.2425,
		'magnitude': 4.34,
		'b_v': 0.17,
		'letter': 'theta',
		'constell': 'Cas',
		'desigNo': '33',
		'bsNo': '343',
		'main': false,
		'serialNo': 738,
		'letterLabel': {
			'vtr': {
				'x': 0.22956996382925793,
				'y': - 0.3469348619168987,
				'z': - 0.9093590233203472
			},
			'orthogVtr': {
				'x': 0.8083721033768647,
				'y': - 0.4523882481443719,
				'z': 0.3766688405256397
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 261.84583333333336,
		'latitude': 4.126388888888888,
		'magnitude': 4.34,
		'b_v': 1.48,
		'letter': 'sigma',
		'constell': 'Oph',
		'desigNo': '49',
		'bsNo': '6498',
		'serialNo': 739,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.08208072842386749,
				'y': - 0.9947731200639203,
				'z': 0.06073873245055754
			},
			'orthogVtr': {
				'x': - 0.9865339070560178,
				'y': 0.07244759531748309,
				'z': - 0.14663627164348678
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 281.34375,
		'latitude': 37.62416666666667,
		'magnitude': 4.34,
		'b_v': 0.19,
		'letter': 'zeta^1',
		'constell': 'Lyr',
		'desigNo': '6',
		'bsNo': '7056',
		'main': true,
		'serialNo': 740,
		'letterLabel': {
			'vtr': {
				'x': - 0.5482008838316134,
				'y': - 0.6005442898815755,
				'z': 0.5820844842949107
			},
			'orthogVtr': {
				'x': - 0.8217090000097004,
				'y': 0.516392868901751,
				'z': - 0.24110728784190083
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5482008838316134,
				'y': - 0.6005442898815755,
				'z': 0.5820844842949107
			},
			'orthogVtr': {
				'x': - 0.8217090000097004,
				'y': 0.516392868901751,
				'z': - 0.24110728784190083
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 210.70625,
		'latitude': - 45.6875,
		'magnitude': 4.34,
		'b_v': 0.6,
		'letter': 'upsilon^2',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5260',
		'serialNo': 741,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7953911772415216,
				'y': - 0.4894293382698758,
				'z': 0.3575077593662241
			},
			'orthogVtr': {
				'x': 0.08122384921351833,
				'y': - 0.49845855991448507,
				'z': - 0.8631000813155549
			},
			'minZoom': 1.5
		}
	},
	{
		'longitude': 125.02208333333333,
		'latitude': - 77.54027777777777,
		'magnitude': 4.34,
		'b_v': 1.16,
		'letter': 'theta',
		'constell': 'Cha',
		'desigNo': '',
		'bsNo': '3340',
		'serialNo': 742,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9250459625146594,
				'y': - 0.04914439409451832,
				'z': - 0.3766627082210419
			},
			'orthogVtr': {
				'x': - 0.35910834183789375,
				'y': 0.21008162906671862,
				'z': - 0.9093442186274193
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 234.80958333333334,
		'latitude': - 42.623333333333335,
		'magnitude': 4.34,
		'b_v': 1.41,
		'letter': 'omega',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5797',
		'serialNo': 743,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6191979978413513,
				'y': 0.2677637545853459,
				'z': 0.738170990489074
			},
			'orthogVtr': {
				'x': 0.6608894700955973,
				'y': - 0.6853726463258942,
				'z': - 0.30576043561095534
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 98.14625,
		'latitude': - 23.431944444444447,
		'magnitude': 4.34,
		'b_v': - 0.25,
		'letter': 'xi^1',
		'constell': 'CMa',
		'desigNo': '4',
		'bsNo': '2387',
		'serialNo': 744,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.1029642593554767,
				'y': - 0.9165124129641636,
				'z': 0.38652730586335604
			},
			'orthogVtr': {
				'x': 0.9861513703182945,
				'y': 0.04326558775953614,
				'z': - 0.16010485231613558
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 144.36333333333334,
		'latitude': - 49.43388888888889,
		'magnitude': 4.34,
		'b_v': 0.17,
		'constell': '',
		'desigNo': '',
		'bsNo': '3836',
		'serialNo': 745,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8411934295244067,
				'y': 0.40862264911166385,
				'z': 0.35414847840691477
			},
			'orthogVtr': {
				'x': 0.11420088365847011,
				'y': - 0.5059151668489191,
				'z': 0.8549900596637688
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 9.87125,
		'latitude': 29.406388888888888,
		'magnitude': 4.34,
		'b_v': 0.87,
		'letter': 'epsilon',
		'constell': 'And',
		'desigNo': '30',
		'bsNo': '163',
		'serialNo': 746,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4965700021524799,
				'y': - 0.8679966779673101,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.1296326588658083,
				'y': 0.07416121665669606,
				'z': 0.9887848541009211
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 86.20166666666667,
		'latitude': - 65.72916666666667,
		'magnitude': 4.34,
		'b_v': 0.22,
		'letter': 'delta',
		'constell': 'Dor',
		'desigNo': '',
		'bsNo': '2015',
		'serialNo': 747,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9281538776016249,
				'y': 0.1293025653469737,
				'z': - 0.34901465024803685
			},
			'orthogVtr': {
				'x': - 0.371199283023432,
				'y': - 0.39018359531687696,
				'z': 0.8425959020957114
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 139.17375,
		'latitude': - 57.61527777777778,
		'magnitude': 4.34,
		'b_v': 1.6,
		'constell': '',
		'desigNo': '',
		'bsNo': '3696',
		'serialNo': 748,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.15150682665501247,
				'y': 0.3156848299824388,
				'z': - 0.9366903274806925
			},
			'orthogVtr': {
				'x': - 0.901547445935371,
				'y': 0.43268025460772913,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 121.995,
		'latitude': - 68.66861111111112,
		'magnitude': 4.35,
		'b_v': - 0.11,
		'letter': 'epsilon',
		'constell': 'Vol',
		'desigNo': '',
		'bsNo': '3223',
		'serialNo': 749,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.06250928891207465,
				'y': - 0.3021049447570257,
				'z': 0.9512229975947077
			},
			'orthogVtr': {
				'x': 0.9792573211326256,
				'y': - 0.20262057893549246,
				'z': 4.85722573273506e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 289.2441666666667,
		'latitude': 38.16583333333333,
		'magnitude': 4.35,
		'b_v': 1.26,
		'letter': 'theta',
		'constell': 'Lyr',
		'desigNo': '21',
		'bsNo': '7314',
		'main': false,
		'serialNo': 750,
		'letterLabel': {
			'vtr': {
				'x': 0.9221945732450884,
				'y': - 0.3867262197954894,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.28706427056142125,
				'y': - 0.6845388260053791,
				'z': 0.6700751452323956
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 186.95208333333332,
		'latitude': 28.17138888888889,
		'magnitude': 4.35,
		'b_v': 1.13,
		'letter': 'gamma',
		'constell': 'Com',
		'desigNo': '15',
		'bsNo': '4737',
		'serialNo': 751,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4748212940409872,
				'y': 0.8800822340697727,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.09390551422370601,
				'y': - 0.05066383123664949,
				'z': 0.9942911699310245
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 326.49625,
		'latitude': - 32.94499999999999,
		'magnitude': 4.35,
		'b_v': - 0.05,
		'letter': 'iota',
		'constell': 'PsA',
		'desigNo': '9',
		'bsNo': '8305',
		'serialNo': 752,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6136419799410661,
				'y': - 0.7895843972964562,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3657571695350742,
				'y': 0.28425581161385804,
				'z': 0.8862394295546989
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 72.89166666666667,
		'latitude': 8.928888888888888,
		'magnitude': 4.35,
		'b_v': 0.01,
		'letter': 'pi^2',
		'constell': 'Ori',
		'desigNo': '2',
		'bsNo': '1544',
		'serialNo': 753,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9497188142593225,
				'y': - 0.07337589590066762,
				'z': - 0.3043848743657297
			},
			'orthogVtr': {
				'x': 0.11652230818875092,
				'y': - 0.9851529316645103,
				'z': - 0.12608034314351613
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 104.69666666666667,
		'latitude': 58.397777777777776,
		'magnitude': 4.35,
		'b_v': 0.85,
		'constell': 'Lyn',
		'desigNo': '15',
		'bsNo': '2560',
		'serialNo': 754,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3058830918874588,
				'y': - 0.5217072537621747,
				'z': - 0.7964025837911994
			},
			'orthogVtr': {
				'x': 0.942741374492986,
				'y': - 0.04916696788226156,
				'z': - 0.3298807513152906
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 229.725,
		'latitude': - 30.211944444444445,
		'magnitude': 4.35,
		'b_v': 1.1,
		'constell': 'Lup',
		'desigNo': '2',
		'bsNo': '5686',
		'serialNo': 755,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6692706057908578,
				'y': 0.7430187455403385,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4898862630921012,
				'y': 0.44126272457613286,
				'z': 0.7518634564422617
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 98.84041666666667,
		'latitude': - 52.99055555555556,
		'magnitude': 4.35,
		'b_v': - 0.02,
		'constell': '',
		'desigNo': '',
		'bsNo': '2435',
		'serialNo': 756,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3169031849816911,
				'y': - 0.5899073710031533,
				'z': 0.7426854414788322
			},
			'orthogVtr': {
				'x': 0.9439356299175832,
				'y': 0.1197876219540335,
				'z': - 0.3076303824375819
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 132.33958333333334,
		'latitude': 5.772222222222222,
		'magnitude': 4.35,
		'b_v': - 0.04,
		'letter': 'rho',
		'constell': 'Hya',
		'desigNo': '13',
		'bsNo': '3492',
		'serialNo': 757,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.14842374460094396,
				'y': - 0.9889238555311697,
				'z': 8.298373728530124e-17
			},
			'orthogVtr': {
				'x': 0.7272724865877022,
				'y': - 0.1091535058041527,
				'z': - 0.6776136380144687
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 261.66333333333336,
		'latitude': 86.57388888888889,
		'magnitude': 4.35,
		'b_v': 0.02,
		'letter': 'delta',
		'constell': 'UMi',
		'desigNo': '23',
		'bsNo': '6789',
		'main': true,
		'serialNo': 758,
		'letterLabel': {
			'vtr': {
				'x': 0.38314319111106593,
				'y': - 0.05130508840545431,
				'z': 0.9222630226833003
			},
			'orthogVtr': {
				'x': - 0.9236483189651287,
				'y': - 0.030646365184995937,
				'z': 0.38201385207062855
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9240411383718856,
				'y': - 0.01460792327984211,
				'z': 0.38201385207062843
			},
			'orthogVtr': {
				'x': - 0.3821948411717097,
				'y': - 0.05794842856190201,
				'z': 0.9222630226833004
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 48.15833333333333,
		'latitude': 19.791666666666668,
		'magnitude': 4.35,
		'b_v': 1.03,
		'letter': 'delta',
		'constell': 'Ari',
		'desigNo': '57',
		'bsNo': '951',
		'serialNo': 759,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4747787672624567,
				'y': - 0.8801051767582907,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6169400720749332,
				'y': 0.3328125485790568,
				'z': 0.7131765244148809
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 276.20916666666665,
		'latitude': - 61.48361111111111,
		'magnitude': 4.35,
		'b_v': 1.46,
		'letter': 'xi',
		'constell': 'Pav',
		'desigNo': '',
		'bsNo': '6855',
		'serialNo': 760,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7255766284030473,
				'y': 0.2935398312411754,
				'z': 0.6223929014619051
			},
			'orthogVtr': {
				'x': 0.6862013467665541,
				'y': 0.3765033703774759,
				'z': 0.622392901461905
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 33.4825,
		'latitude': 8.928055555555554,
		'magnitude': 4.36,
		'b_v': 0.88,
		'letter': 'xi^1',
		'constell': 'Cet',
		'desigNo': '65',
		'bsNo': '649',
		'serialNo': 761,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.18509927339597848,
				'y': - 0.9827198273100431,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5355804157986982,
				'y': 0.10087874799556508,
				'z': 0.8384372942657913
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 73.43875,
		'latitude': - 5.424722222222223,
		'magnitude': 4.36,
		'b_v': 0.26,
		'letter': 'omega',
		'constell': 'Eri',
		'desigNo': '61',
		'bsNo': '1560',
		'serialNo': 762,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.05442700204905182,
				'y': - 0.9919358397106668,
				'z': 0.11445956205335907
			},
			'orthogVtr': {
				'x': 0.9573483934087236,
				'y': 0.08441492947855095,
				'z': 0.2763298270525043
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 61.43333333333333,
		'latitude': 22.128333333333334,
		'magnitude': 4.36,
		'b_v': 1.06,
		'constell': 'Tau',
		'desigNo': '37',
		'bsNo': '1256',
		'serialNo': 763,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6478150831896806,
				'y': 0.7617976227266315,
				'z': 7.120903804148636e-17
			},
			'orthogVtr': {
				'x': - 0.6197762708002164,
				'y': - 0.5270434094955284,
				'z': - 0.5814659221831542
			},
			'minZoom': 1.3
		}
	},
	{
		'longitude': 8.084583333333333,
		'latitude': - 62.86194444444445,
		'magnitude': 4.36,
		'b_v': - 0.06,
		'letter': 'beta^1',
		'constell': 'Tuc',
		'desigNo': '',
		'bsNo': '126',
		'serialNo': 764,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8349756456750922,
				'y': 0.396196537419608,
				'z': 0.381895240695896
			},
			'orthogVtr': {
				'x': 0.31443694509843134,
				'y': 0.22602749493445073,
				'z': - 0.9219766694937694
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 294.4066666666667,
		'latitude': - 1.2466666666666668,
		'magnitude': 4.36,
		'b_v': - 0.08,
		'letter': 'iota',
		'constell': 'Aql',
		'desigNo': '41',
		'bsNo': '7447',
		'serialNo': 765,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.605684756217583,
				'y': 0.7399853352948135,
				'z': 0.29251953718387685
			},
			'orthogVtr': {
				'x': 0.6800617411195182,
				'y': 0.6722710380726064,
				'z': - 0.2925195371838767
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 52.954166666666666,
		'latitude': 48.05416666666667,
		'magnitude': 4.36,
		'b_v': 1.37,
		'letter': 'sigma',
		'constell': 'Per',
		'desigNo': '35',
		'bsNo': '1052',
		'serialNo': 766,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7152371505010291,
				'y': - 0.6194129878986927,
				'z': - 0.32367169935844303
			},
			'orthogVtr': {
				'x': 0.5712014825090391,
				'y': 0.25124331836028024,
				'z': 0.7814126063474984
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 211.78041666666667,
		'latitude': - 41.26277777777778,
		'magnitude': 4.36,
		'b_v': - 0.2,
		'letter': 'chi',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5285',
		'serialNo': 767,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7181913247498019,
				'y': 0.6958456876737289,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.27547867476953636,
				'y': 0.28432509948358003,
				'z': 0.9182977390535556
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 89.53958333333334,
		'latitude': - 35.282222222222224,
		'magnitude': 4.36,
		'b_v': - 0.17,
		'letter': 'gamma',
		'constell': 'Col',
		'desigNo': '',
		'bsNo': '2106',
		'serialNo': 768,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.009269765708964973,
				'y': 0.8162378574032296,
				'z': - 0.577641611715678
			},
			'orthogVtr': {
				'x': - 0.9999355189582859,
				'y': - 0.01135596431940134,
				'z': - 1.0755285551056204e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 78.51,
		'latitude': - 12.921666666666667,
		'magnitude': 4.36,
		'b_v': - 0.09,
		'letter': 'kappa',
		'constell': 'Lep',
		'desigNo': '4',
		'bsNo': '1705',
		'serialNo': 769,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8674961527542958,
				'y': - 0.41544352389242284,
				'z': 0.2736002620838316
			},
			'orthogVtr': {
				'x': 0.4579903937655086,
				'y': 0.881703663796906,
				'z': - 0.11332893922395632
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 11.03375,
		'latitude': - 57.367222222222225,
		'magnitude': 4.36,
		'b_v': 0.02,
		'letter': 'eta',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '191',
		'serialNo': 770,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8466652331182398,
				'y': - 0.5321259089997747,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.054918612082895515,
				'y': - 0.08738097265193415,
				'z': 0.994659998022083
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 122.36833333333334,
		'latitude': - 3.035833333333333,
		'magnitude': 4.36,
		'b_v': 0.97,
		'letter': 'zeta',
		'constell': 'Mon',
		'desigNo': '29',
		'bsNo': '3188',
		'serialNo': 771,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.09858149080727545,
				'y': 0.9951289814241242,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8393301978072362,
				'y': - 0.08314743487923593,
				'z': 0.5372255793629608
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 104.22958333333334,
		'latitude': - 17.078055555555554,
		'magnitude': 4.36,
		'b_v': - 0.06,
		'letter': 'iota',
		'constell': 'CMa',
		'desigNo': '20',
		'bsNo': '2596',
		'serialNo': 772,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.23599791404726084,
				'y': - 0.9075051210939532,
				'z': 0.3474758117532659
			},
			'orthogVtr': {
				'x': 0.942918069968844,
				'y': - 0.30031633403991254,
				'z': - 0.14392919382480313
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 165.24041666666668,
		'latitude': - 42.32,
		'magnitude': 4.37,
		'b_v': 0.12,
		'constell': '',
		'desigNo': '',
		'bsNo': '4293',
		'serialNo': 773,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.38904718354749573,
				'y': 0.15929898507439377,
				'z': 0.9073401359622694
			},
			'orthogVtr': {
				'x': 0.580878130421504,
				'y': - 0.7220321751079684,
				'z': 0.37583259000102004
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 300.21791666666667,
		'latitude': - 35.2275,
		'magnitude': 4.37,
		'b_v': - 0.15,
		'letter': 'theta^1',
		'constell': 'Sgr',
		'desigNo': '',
		'bsNo': '7623',
		'serialNo': 774,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6901327848189892,
				'y': 0.3089473237737229,
				'z': 0.6544221041889107
			},
			'orthogVtr': {
				'x': 0.5955633252179701,
				'y': 0.7561911819656428,
				'z': 0.2710705110717856
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 109.85875,
		'latitude': - 24.987222222222222,
		'magnitude': 4.37,
		'b_v': - 0.13,
		'letter': 'tau',
		'constell': 'CMa',
		'desigNo': '30',
		'bsNo': '2782',
		'serialNo': 775,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8081028985970343,
				'y': 0.5890413442866902,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5021583058979793,
				'y': - 0.6889084891691915,
				'z': 0.522725673148252
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 94.29375,
		'latitude': - 35.14722222222222,
		'magnitude': 4.37,
		'b_v': 0.98,
		'letter': 'kappa',
		'constell': 'Col',
		'desigNo': '',
		'bsNo': '2256',
		'serialNo': 776,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4601980286189198,
				'y': - 0.70862224480196,
				'z': 0.5348572600489696
			},
			'orthogVtr': {
				'x': 0.8857030927679919,
				'y': - 0.4079801298727996,
				'z': 0.2215451310459966
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 272.37666666666667,
		'latitude': 20.81833333333333,
		'magnitude': 4.37,
		'b_v': - 0.16,
		'constell': 'Her',
		'desigNo': '102',
		'bsNo': '6787',
		'serialNo': 777,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.28688147283516613,
				'y': 0.8992226159815295,
				'z': - 0.3302994209066381
			},
			'orthogVtr': {
				'x': 0.9571815805680598,
				'y': 0.2551180402680674,
				'z': - 0.13681449978350915
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 0.7145833333333333,
		'latitude': - 5.916944444444445,
		'magnitude': 4.37,
		'b_v': 1.63,
		'letter': 'YY',
		'constell': 'Psc',
		'desigNo': '30',
		'bsNo': '9089',
		'serialNo': 778,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.06417394927359044,
				'y': - 0.7042433152360041,
				'z': 0.7070523723035181
			},
			'orthogVtr': {
				'x': 0.0816238814132137,
				'y': 0.7024346836560743,
				'z': 0.7070523723035179
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 353.47625,
		'latitude': - 37.72138888888889,
		'magnitude': 4.38,
		'b_v': - 0.1,
		'letter': 'beta',
		'constell': 'Scl',
		'desigNo': '',
		'bsNo': '8937',
		'serialNo': 779,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.07091256539466806,
				'y': 0.05520723179414122,
				'z': 0.9959535981293381
			},
			'orthogVtr': {
				'x': 0.614308103944484,
				'y': 0.7890662541435497,
				'z': 6.245004513516506e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 302.06708333333336,
		'latitude': 77.76333333333334,
		'magnitude': 4.38,
		'b_v': - 0.05,
		'letter': 'kappa',
		'constell': 'Cep',
		'desigNo': '1',
		'bsNo': '7750',
		'main': false,
		'serialNo': 780,
		'letterLabel': {
			'vtr': {
				'x': - 0.7169932619959495,
				'y': - 0.04528759672629408,
				'z': 0.6956074293990573
			},
			'orthogVtr': {
				'x': - 0.6879377589856785,
				'y': 0.20705541269572827,
				'z': - 0.6956074293990572
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 351.74083333333334,
		'latitude': - 20.545833333333334,
		'magnitude': 4.38,
		'b_v': 1.46,
		'constell': 'Aqr',
		'desigNo': '99',
		'bsNo': '8906',
		'serialNo': 781,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2790760097258025,
				'y': - 0.8822243261368697,
				'z': - 0.3792055104661191
			},
			'orthogVtr': {
				'x': - 0.25175579932758313,
				'y': - 0.3138626072259908,
				'z': 0.9154830862939157
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 197.71458333333334,
		'latitude': - 5.631944444444445,
		'magnitude': 4.38,
		'b_v': - 0.01,
		'letter': 'theta',
		'constell': 'Vir',
		'desigNo': '51',
		'bsNo': '4963',
		'serialNo': 782,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.10297209538806829,
				'y': 0.9946842451609409,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.30119709604895306,
				'y': 0.031180644768273896,
				'z': 0.9530519800742835
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 28.58625,
		'latitude': - 46.2175,
		'magnitude': 4.39,
		'b_v': 1.6,
		'letter': 'psi',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '555',
		'serialNo': 783,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6917578011091765,
				'y': - 0.27618013377262957,
				'z': - 0.6672298541836459
			},
			'orthogVtr': {
				'x': - 0.3902855052632838,
				'y': - 0.6344143331194957,
				'z': 0.6672298541836454
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 57.78541666666667,
		'latitude': 65.57805555555555,
		'magnitude': 4.39,
		'b_v': 1.87,
		'letter': 'BE',
		'constell': 'Cam',
		'desigNo': '',
		'bsNo': '1155',
		'serialNo': 784,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.29590649239042466,
				'y': 0.40414091179249634,
				'z': 0.8655111040169996
			},
			'orthogVtr': {
				'x': - 0.9294404053921289,
				'y': 0.08725632913928677,
				'z': - 0.35850643766835166
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 83.94541666666667,
		'latitude': 9.5,
		'magnitude': 4.39,
		'b_v': - 0.16,
		'letter': 'phi^1',
		'constell': 'Ori',
		'desigNo': '37',
		'bsNo': '1876',
		'serialNo': 785,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.96799366055854,
				'y': 0.20965893142781622,
				'z': 0.1379543605364624
			},
			'orthogVtr': {
				'x': - 0.22839915528909285,
				'y': 0.9637439599147715,
				'z': 0.13795436053646243
			},
			'minZoom': 4.4
		}
	},
	{
		'longitude': 96.17375,
		'latitude': 4.5825,
		'magnitude': 4.39,
		'b_v': 0.22,
		'constell': 'Mon',
		'desigNo': '8',
		'bsNo': '2298',
		'serialNo': 786,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5975769934209085,
				'y': - 0.8018115345478807,
				'z': 1.6373205502883072e-17
			},
			'orthogVtr': {
				'x': 0.7946130360596578,
				'y': - 0.5922120704952702,
				'z': - 0.13369736902331947
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 152.20791666666668,
		'latitude': 9.911111111111111,
		'magnitude': 4.39,
		'b_v': 1.45,
		'constell': 'Leo',
		'desigNo': '31',
		'bsNo': '3980',
		'serialNo': 787,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.45563773974530847,
				'y': - 0.6307734849421267,
				'z': 0.6281075232902017
			},
			'orthogVtr': {
				'x': 0.18160801003405436,
				'y': - 0.7566369472063335,
				'z': - 0.6281075232902015
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 253.70916666666668,
		'latitude': 10.137777777777778,
		'magnitude': 4.39,
		'b_v': - 0.09,
		'letter': 'iota',
		'constell': 'Oph',
		'desigNo': '25',
		'bsNo': '6281',
		'serialNo': 788,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8015065054899175,
				'y': - 0.5847081813174287,
				'z': - 0.12531426238783008
			},
			'orthogVtr': {
				'x': - 0.530412633472254,
				'y': 0.7919184143281949,
				'z': - 0.30253539181548017
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 88.855,
		'latitude': 20.27777777777778,
		'magnitude': 4.39,
		'b_v': 0.59,
		'letter': 'chi^1',
		'constell': 'Ori',
		'desigNo': '54',
		'bsNo': '2047',
		'serialNo': 789,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7418887803561186,
				'y': 0.6239946601472611,
				'z': 0.24542147764491787
			},
			'orthogVtr': {
				'x': - 0.6702609129149681,
				'y': 0.7003703355575382,
				'z': 0.24542147764491792
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 120.79375,
		'latitude': 2.2852777777777775,
		'magnitude': 4.39,
		'b_v': 1.25,
		'constell': '',
		'desigNo': '',
		'bsNo': '3145',
		'serialNo': 790,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7608573393536582,
				'y': 0.4431536704821483,
				'z': 0.4740368482405899
			},
			'orthogVtr': {
				'x': - 0.3992754613948841,
				'y': - 0.8955583760805756,
				'z': 0.19635249160584894
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 295.45875,
		'latitude': 17.5175,
		'magnitude': 4.39,
		'b_v': 1.04,
		'letter': 'beta',
		'constell': 'Sge',
		'desigNo': '6',
		'bsNo': '7488',
		'serialNo': 791,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2812116849550227,
				'y': - 0.9397037834239279,
				'z': 0.19461959732645712
			},
			'orthogVtr': {
				'x': - 0.8676867794202793,
				'y': - 0.16235010379730672,
				'z': 0.46985327136912325
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 225.94666666666666,
		'latitude': 2.0236111111111112,
		'magnitude': 4.39,
		'b_v': 1.03,
		'constell': 'Vir',
		'desigNo': '110',
		'bsNo': '5601',
		'serialNo': 792,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4713355925891303,
				'y': - 0.7319702584951181,
				'z': 0.4919982721892866
			},
			'orthogVtr': {
				'x': - 0.5431068493544563,
				'y': - 0.6804209361469066,
				'z': - 0.4919982721892864
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 260.51416666666665,
		'latitude': - 21.130277777777778,
		'magnitude': 4.39,
		'b_v': 0.39,
		'letter': 'xi',
		'constell': 'Oph',
		'desigNo': '40',
		'bsNo': '6445',
		'serialNo': 793,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9198574655229661,
				'y': 0.3922527796226119,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3608760547778391,
				'y': 0.8462770701975523,
				'z': 0.39189742732739336
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 295.21958333333333,
		'latitude': 18.05527777777778,
		'magnitude': 4.39,
		'b_v': 0.78,
		'letter': 'alpha',
		'constell': 'Sge',
		'desigNo': '5',
		'bsNo': '7479',
		'serialNo': 794,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8636641335418981,
				'y': - 0.17892560142206343,
				'z': 0.47124292417931885
			},
			'orthogVtr': {
				'x': - 0.2999542284863576,
				'y': 0.9337699345463897,
				'z': - 0.19519521036742998
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 320.2758333333333,
		'latitude': - 53.375,
		'magnitude': 4.39,
		'b_v': 0.19,
		'letter': 'theta',
		'constell': 'Ind',
		'desigNo': '',
		'bsNo': '8140',
		'serialNo': 795,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8681314219951664,
				'y': - 0.49633439750298425,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.18923570430986025,
				'y': 0.33098947383308863,
				'z': 0.9244651515476645
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 117.20333333333333,
		'latitude': - 25.981666666666666,
		'magnitude': 4.4,
		'b_v': - 0.07,
		'letter': 'omicron',
		'constell': 'Pup',
		'desigNo': '',
		'bsNo': '3034',
		'serialNo': 796,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7844532550940224,
				'y': 0.2769029936798359,
				'z': - 0.5549394765769844
			},
			'orthogVtr': {
				'x': - 0.46449460585291436,
				'y': 0.8552236853842742,
				'z': - 0.22986345749441395
			},
			'minZoom': 2.2
		}
	},
	{
		'longitude': 329.77416666666664,
		'latitude': - 54.90861111111111,
		'magnitude': 4.4,
		'b_v': 0.3,
		'letter': 'delta',
		'constell': 'Ind',
		'desigNo': '',
		'bsNo': '8368',
		'serialNo': 797,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7106388348099948,
				'y': - 0.1920129876886566,
				'z': 0.676848180184278
			},
			'orthogVtr': {
				'x': 0.498252835386771,
				'y': 0.5418677449436111,
				'z': 0.676848180184278
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 284.68625,
		'latitude': - 67.20916666666668,
		'magnitude': 4.4,
		'b_v': 0.53,
		'letter': 'kappa',
		'constell': 'Pav',
		'desigNo': '',
		'bsNo': '7107',
		'serialNo': 798,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9943740780313662,
				'y': - 0.10592541215057927,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.03969154896093285,
				'y': 0.37260414288082233,
				'z': 0.9271411616626294
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 14.53625,
		'latitude': 23.511666666666667,
		'magnitude': 4.4,
		'b_v': 0.94,
		'letter': 'eta',
		'constell': 'And',
		'desigNo': '38',
		'bsNo': '271',
		'serialNo': 799,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4590717236344012,
				'y': 0.8065754772972652,
				'z': - 0.3724099246556526
			},
			'orthogVtr': {
				'x': - 0.037069569952282166,
				'y': - 0.4362181010268245,
				'z': - 0.8990770908660191
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 122.45208333333333,
		'latitude': - 19.297222222222224,
		'magnitude': 4.4,
		'b_v': - 0.16,
		'constell': 'Pup',
		'desigNo': '16',
		'bsNo': '3192',
		'serialNo': 800,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8253467464671991,
				'y': - 0.08161033595293316,
				'z': 0.5586971461907231
			},
			'orthogVtr': {
				'x': 0.2496288837700909,
				'y': - 0.9402819970490113,
				'z': 0.23141993521134133
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 349.94125,
		'latitude': - 32.436388888888885,
		'magnitude': 4.41,
		'b_v': 1.11,
		'letter': 'gamma',
		'constell': 'Scl',
		'desigNo': '',
		'bsNo': '8863',
		'serialNo': 801,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4536117841986367,
				'y': 0.8068283222552335,
				'z': 0.37850285024413605
			},
			'orthogVtr': {
				'x': 0.3219487053881431,
				'y': 0.2476749312750937,
				'z': - 0.9137867144562655
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 216.03041666666667,
		'latitude': - 39.590833333333336,
		'magnitude': 4.41,
		'b_v': - 0.19,
		'letter': 'v761',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5378',
		'serialNo': 802,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3169171084052506,
				'y': 0.3240876366293355,
				'z': 0.8913645439347846
			},
			'orthogVtr': {
				'x': 0.7149720197628457,
				'y': - 0.6991530669004016,
				'z': 5.551115123125783e-17
			},
			'minZoom': 1.6
		}
	},
	{
		'longitude': 349.7029166666667,
		'latitude': - 9.086666666666668,
		'magnitude': 4.41,
		'b_v': - 0.14,
		'letter': 'psi^2',
		'constell': 'Aqr',
		'desigNo': '93',
		'bsNo': '8858',
		'serialNo': 803,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.23664712457803494,
				'y': 0.6779202264727267,
				'z': - 0.6960045294163791
			},
			'orthogVtr': {
				'x': 0.00974015102750836,
				'y': - 0.7179713256738365,
				'z': - 0.6960045294163791
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 347.1145833333333,
		'latitude': 75.48222222222222,
		'magnitude': 4.41,
		'b_v': 0.8,
		'letter': 'pi',
		'constell': 'Cep',
		'desigNo': '33',
		'bsNo': '8819',
		'main': false,
		'serialNo': 804,
		'letterLabel': {
			'vtr': {
				'x': 0.6952756089704191,
				'y': - 0.13473810600447556,
				'z': - 0.706001041331484
			},
			'orthogVtr': {
				'x': 0.6759262009488761,
				'y': - 0.2113913444530795,
				'z': 0.7060010413314833
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 102.55875,
		'latitude': - 53.64333333333333,
		'magnitude': 4.41,
		'b_v': 0.9,
		'letter': 'v415',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '2554',
		'serialNo': 805,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9874318008196908,
				'y': 0.15804568557851345,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.09144936445564113,
				'y': - 0.5713538480833188,
				'z': 0.8155929094965474
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 262.8616666666667,
		'latitude': 26.09861111111111,
		'magnitude': 4.41,
		'b_v': 1.43,
		'letter': 'lambda',
		'constell': 'Her',
		'desigNo': '76',
		'bsNo': '6526',
		'serialNo': 806,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.21910237455053183,
				'y': 0.863720658194898,
				'z': - 0.4538510483338017
			},
			'orthogVtr': {
				'x': 0.9692990740882239,
				'y': 0.24588473920052895,
				'z': - 6.938893903907228e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 269.79333333333335,
		'latitude': 30.18888888888889,
		'magnitude': 4.41,
		'b_v': 0.38,
		'letter': 'nu',
		'constell': 'Her',
		'desigNo': '94',
		'bsNo': '6707',
		'serialNo': 807,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.38762729752444997,
				'y': 0.796182687105825,
				'z': - 0.4645839073481124
			},
			'orthogVtr': {
				'x': 0.9218109120426812,
				'y': 0.33650061022249617,
				'z': - 0.19243695528387392
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 319.65958333333333,
		'latitude': 34.971111111111114,
		'magnitude': 4.41,
		'b_v': - 0.1,
		'letter': 'upsilon',
		'constell': 'Cyg',
		'desigNo': '66',
		'bsNo': '8146',
		'main': false,
		'serialNo': 808,
		'letterLabel': {
			'vtr': {
				'x': 0.6761248664224422,
				'y': - 0.7367870554001574,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3908263899610219,
				'y': - 0.358648321479054,
				'z': 0.8477181810072806
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 108.06291666666667,
		'latitude': 30.215,
		'magnitude': 4.41,
		'b_v': 1.26,
		'letter': 'tau',
		'constell': 'Gem',
		'desigNo': '46',
		'bsNo': '2697',
		'serialNo': 809,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8826882881131525,
				'y': 0.46995891951092095,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3860971856061578,
				'y': 0.7251771371052484,
				'z': 0.570129005652966
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 108.51833333333333,
		'latitude': - 44.66888888888889,
		'magnitude': 4.42,
		'b_v': 1.33,
		'letter': 'L$_{2}',
		'constell': 'Pup',
		'desigNo': '',
		'bsNo': '2748',
		'serialNo': 810,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9585344303562242,
				'y': 0.03691844209732381,
				'z': 0.2825752544982938
			},
			'orthogVtr': {
				'x': 0.17375660575285365,
				'y': - 0.7102224151963196,
				'z': 0.6821970118008098
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 92.14291666666666,
		'latitude': 14.765,
		'magnitude': 4.42,
		'b_v': - 0.16,
		'letter': 'nu',
		'constell': 'Ori',
		'desigNo': '67',
		'bsNo': '2159',
		'serialNo': 811,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9900852019693243,
				'y': 0.140468120373851,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1357347674725403,
				'y': 0.9567223104405307,
				'z': 0.2574072524318389
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 123.6675,
		'latitude': - 40.40222222222222,
		'magnitude': 4.42,
		'b_v': 1.17,
		'constell': '',
		'desigNo': '',
		'bsNo': '3243',
		'serialNo': 812,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.347917585591618,
				'y': - 0.7614421650316345,
				'z': 0.5469544614938582
			},
			'orthogVtr': {
				'x': 0.8370977722511821,
				'y': - 0.010398881866430287,
				'z': - 0.546954461493858
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 351.56375,
		'latitude': 23.500555555555554,
		'magnitude': 4.42,
		'b_v': 0.62,
		'letter': 'upsilon',
		'constell': 'Peg',
		'desigNo': '68',
		'bsNo': '8905',
		'serialNo': 813,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.40241668418568277,
				'y': - 0.9154566140943002,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1231658092804444,
				'y': - 0.05414126219921231,
				'z': 0.9909081224572588
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 108.74166666666666,
		'latitude': - 26.38361111111111,
		'magnitude': 4.42,
		'b_v': - 0.17,
		'letter': 'EW',
		'constell': 'CMa',
		'desigNo': '27',
		'bsNo': '2745',
		'serialNo': 814,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.10489597843750242,
				'y': 0.8658680880381854,
				'z': - 0.48915160004311176
			},
			'orthogVtr': {
				'x': - 0.9519181050829859,
				'y': 0.229782074024925,
				'z': 0.20261322679435684
			},
			'minZoom': 2.1
		}
	},
	{
		'longitude': 270.66041666666666,
		'latitude': 1.3058333333333334,
		'magnitude': 4.42,
		'b_v': 0.05,
		'constell': 'Oph',
		'desigNo': '68',
		'bsNo': '6723',
		'serialNo': 815,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3120542859865447,
				'y': - 0.9498926563643034,
				'z': 0.018057241832435098
			},
			'orthogVtr': {
				'x': - 0.9499943886871421,
				'y': - 0.3117444425813369,
				'z': 0.0180572418324351
			},
			'minZoom': 1.6
		}
	},
	{
		'longitude': 222.83,
		'latitude': - 28.03222222222222,
		'magnitude': 4.42,
		'b_v': 1.37,
		'constell': 'Hya',
		'desigNo': '58',
		'bsNo': '5526',
		'serialNo': 816,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7286063033015,
				'y': - 0.6127148063139981,
				'z': 0.3061264786210476
			},
			'orthogVtr': {
				'x': - 0.22380248403145236,
				'y': - 0.6353822500980938,
				'z': - 0.7390546964884501
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 336.0629166666667,
		'latitude': 52.31722222222223,
		'magnitude': 4.42,
		'b_v': 1.02,
		'letter': 'beta',
		'constell': 'Lac',
		'desigNo': '3',
		'bsNo': '8538',
		'serialNo': 817,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.44477972602697596,
				'y': 0.033513609661600996,
				'z': 0.8950127559330191
			},
			'orthogVtr': {
				'x': - 0.7000075833515716,
				'y': 0.610369808622711,
				'z': - 0.37072642200437733
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 165.81541666666666,
		'latitude': 20.085555555555555,
		'magnitude': 4.42,
		'b_v': 0.05,
		'constell': 'Leo',
		'desigNo': '60',
		'bsNo': '4300',
		'serialNo': 818,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3528957800884791,
				'y': - 0.9356626359942689,
				'z': 1.1917733844715603e-16
			},
			'orthogVtr': {
				'x': 0.21533621329675853,
				'y': - 0.08121649625552035,
				'z': - 0.973156819828639
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 99.665,
		'latitude': - 18.253611111111113,
		'magnitude': 4.42,
		'b_v': 1.14,
		'letter': 'nu^3',
		'constell': 'CMa',
		'desigNo': '8',
		'bsNo': '2443',
		'serialNo': 819,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.73340937049305,
				'y': 0.5972196910825276,
				'z': - 0.324714237224484
			},
			'orthogVtr': {
				'x': - 0.6608251595184903,
				'y': 0.73838985538105,
				'z': - 0.134501040954016
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 236.82333333333332,
		'latitude': 7.299166666666666,
		'magnitude': 4.42,
		'b_v': 0.6,
		'letter': 'lambda',
		'constell': 'Ser',
		'desigNo': '27',
		'bsNo': '5868',
		'serialNo': 820,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7327499938889759,
				'y': 0.5547046338492111,
				'z': 0.3941829722881476
			},
			'orthogVtr': {
				'x': 0.4104372838027618,
				'y': - 0.8222901072144142,
				'z': 0.3941829722881477
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 74.67375,
		'latitude': 53.778055555555554,
		'magnitude': 4.43,
		'b_v': - 0.02,
		'constell': 'Cam',
		'desigNo': '7',
		'bsNo': '1568',
		'serialNo': 821,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9817695181821344,
				'y': 0.1900752828971186,
				'z': 1.0063097834901439e-16
			},
			'orthogVtr': {
				'x': - 0.10832383773529683,
				'y': - 0.5595101075745087,
				'z': - 0.8217142968819875
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 64.01958333333333,
		'latitude': - 7.626666666666667,
		'magnitude': 4.43,
		'b_v': 0.82,
		'letter': 'omicron^2',
		'constell': 'Eri',
		'desigNo': '40',
		'bsNo': '1325',
		'serialNo': 822,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2923170882481993,
				'y': - 0.9563214521896362,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8520744376925189,
				'y': - 0.2604520875556054,
				'z': 0.4540196721717078
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 312.165,
		'latitude': - 4.962777777777778,
		'magnitude': 4.43,
		'b_v': 1.64,
		'letter': 'EN',
		'constell': 'Aqr',
		'desigNo': '3',
		'bsNo': '7951',
		'serialNo': 823,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7256827931030447,
				'y': 0.2919988871260213,
				'z': - 0.6229936867347283
			},
			'orthogVtr': {
				'x': 0.16172822817348426,
				'y': - 0.9524982526777906,
				'z': - 0.25805243431834024
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 300.93291666666664,
		'latitude': - 27.66,
		'magnitude': 4.43,
		'b_v': 1.64,
		'letter': 'v3872',
		'constell': 'Sgr',
		'desigNo': '62',
		'bsNo': '7650',
		'serialNo': 824,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8631755513015091,
				'y': 0.4393307482357945,
				'z': - 0.24883018564859188
			},
			'orthogVtr': {
				'x': 0.21826513858682056,
				'y': - 0.7690804553668303,
				'z': - 0.6007292089206457
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 56.7425,
		'latitude': - 12.047777777777778,
		'magnitude': 4.43,
		'b_v': 1.6,
		'letter': 'pi',
		'constell': 'Eri',
		'desigNo': '26',
		'bsNo': '1162',
		'serialNo': 825,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2824402898540806,
				'y': - 0.868690099249243,
				'z': 0.4069459351480038
			},
			'orthogVtr': {
				'x': 0.7953518529690766,
				'y': 0.44923316423119636,
				'z': 0.40694593514800387
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 288.5883333333333,
		'latitude': 39.176944444444445,
		'magnitude': 4.43,
		'b_v': - 0.15,
		'letter': 'eta',
		'constell': 'Lyr',
		'desigNo': '20',
		'bsNo': '7298',
		'main': false,
		'serialNo': 826,
		'letterLabel': {
			'vtr': {
				'x': - 0.4692512997872049,
				'y': 0.741443708761142,
				'z': - 0.4796503355430304
			},
			'orthogVtr': {
				'x': 0.8477860722923086,
				'y': 0.22626164332612575,
				'z': - 0.4796503355430305
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 306.14,
		'latitude': 32.2475,
		'magnitude': 4.43,
		'b_v': 1.33,
		'constell': 'Cyg',
		'desigNo': '39',
		'bsNo': '7806',
		'main': false,
		'serialNo': 827,
		'letterLabel': {
			'vtr': {
				'x': - 0.4664223733575535,
				'y': - 0.49895211631080966,
				'z': 0.730408759025021
			},
			'orthogVtr': {
				'x': - 0.7305191880259482,
				'y': 0.6828921700575495,
				'z': 5.551115123125783e-17
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 311.06916666666666,
		'latitude': 15.138333333333334,
		'magnitude': 4.43,
		'b_v': 0.3,
		'letter': 'delta',
		'constell': 'Del',
		'desigNo': '11',
		'bsNo': '7928',
		'serialNo': 828,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.609310614302295,
				'y': - 0.748235278824925,
				'z': - 0.26245864973428923
			},
			'orthogVtr': {
				'x': - 0.4759905695810251,
				'y': - 0.6098724783264825,
				'z': 0.6336312317506494
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 113.70041666666667,
		'latitude': - 22.334722222222222,
		'magnitude': 4.44,
		'b_v': 0.52,
		'constell': '',
		'desigNo': '',
		'bsNo': '2906',
		'serialNo': 829,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2736880926250629,
				'y': 0.8269461262609352,
				'z': - 0.4911770884490527
			},
			'orthogVtr': {
				'x': - 0.8870512096281882,
				'y': 0.41442411742981977,
				'z': 0.20345221156252713
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 3.882083333333333,
		'latitude': - 18.83611111111111,
		'magnitude': 4.44,
		'b_v': 1.64,
		'letter': 'AE',
		'constell': 'Cet',
		'desigNo': '7',
		'bsNo': '48',
		'serialNo': 830,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.18589538597371227,
				'y': 0.683736696275512,
				'z': - 0.7056536229907227
			},
			'orthogVtr': {
				'x': - 0.2716410791307178,
				'y': - 0.654418893743729,
				'z': - 0.705653622990723
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 12.397916666666667,
		'latitude': 7.680000000000001,
		'magnitude': 4.44,
		'b_v': 1.5,
		'letter': 'delta',
		'constell': 'Psc',
		'desigNo': '63',
		'bsNo': '224',
		'serialNo': 831,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.13677214204502994,
				'y': - 0.990602534400359,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.21077440166360772,
				'y': 0.029101547192428325,
				'z': 0.977101454074425
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 95.29166666666667,
		'latitude': 59.0025,
		'magnitude': 4.44,
		'b_v': 0.03,
		'letter': 'UZ',
		'constell': 'Lyn',
		'desigNo': '2',
		'bsNo': '2238',
		'serialNo': 832,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6859626679284848,
				'y': 0.40117342174849746,
				'z': 0.6070544488684994
			},
			'orthogVtr': {
				'x': - 0.7260849239462239,
				'y': 0.3229327783408934,
				'z': 0.6070544488684995
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 292.35833333333335,
		'latitude': 24.70138888888889,
		'magnitude': 4.44,
		'b_v': 1.5,
		'letter': 'alpha',
		'constell': 'Vul',
		'desigNo': '6',
		'bsNo': '7405',
		'serialNo': 833,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.1662857718504615,
				'y': - 0.9084695383288371,
				'z': 0.38344770179085147
			},
			'orthogVtr': {
				'x': - 0.9235345467648015,
				'y': - 0.007197285825007671,
				'z': 0.38344770179085147
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 70.28166666666667,
		'latitude': - 41.83111111111111,
		'magnitude': 4.44,
		'b_v': 0.34,
		'letter': 'alpha',
		'constell': 'Cae',
		'desigNo': '',
		'bsNo': '1502',
		'serialNo': 834,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9357293665052508,
				'y': - 0.35271880111454534,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.24740488489251666,
				'y': - 0.6563415828111705,
				'z': 0.7127457818915859
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 122.99583333333334,
		'latitude': - 39.671388888888885,
		'magnitude': 4.44,
		'b_v': 1.59,
		'letter': 'NS',
		'constell': 'Pup',
		'desigNo': '',
		'bsNo': '3225',
		'serialNo': 835,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8359081973796502,
				'y': 0.5488692791125258,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.35433391379502477,
				'y': - 0.5396378234719024,
				'z': 0.7637005283572926
			},
			'minZoom': 0.9
		}
	},
	{
		'longitude': 124.8025,
		'latitude': - 36.71416666666667,
		'magnitude': 4.44,
		'b_v': 0.22,
		'constell': '',
		'desigNo': '',
		'bsNo': '3270',
		'serialNo': 836,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6734944250187822,
				'y': - 0.2503498143772618,
				'z': 0.6955071745926783
			},
			'orthogVtr': {
				'x': 0.5805797334955658,
				'y': - 0.7615327876469873,
				'z': 0.28808850444407946
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 218.45166666666665,
		'latitude': - 50.53361111111111,
		'magnitude': 4.44,
		'b_v': - 0.18,
		'letter': 'sigma',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5425',
		'serialNo': 837,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.21419832310189868,
				'y': - 0.33219660859768996,
				'z': - 0.9185665417467197
			},
			'orthogVtr': {
				'x': - 0.8404373059699412,
				'y': 0.5419087882051628,
				'z': - 1.942890293094024e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 64.19708333333334,
		'latitude': - 59.260555555555555,
		'magnitude': 4.44,
		'b_v': 1.08,
		'letter': 'epsilon',
		'constell': 'Ret',
		'desigNo': '',
		'bsNo': '1355',
		'serialNo': 838,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8502706811968438,
				'y': 0.4020006954319838,
				'z': - 0.339757574704754
			},
			'orthogVtr': {
				'x': - 0.4770116562803705,
				'y': 0.31568049222028577,
				'z': - 0.8202473447712073
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 248.29416666666665,
		'latitude': - 21.5025,
		'magnitude': 4.45,
		'b_v': 0.13,
		'letter': 'omega',
		'constell': 'Oph',
		'desigNo': '9',
		'bsNo': '6153',
		'serialNo': 839,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8999892158911204,
				'y': - 0.3911570043830437,
				'z': 0.1923944105263197
			},
			'orthogVtr': {
				'x': - 0.26760779088486436,
				'y': - 0.8441820239421839,
				'z': - 0.464481195217418
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 135.18625,
		'latitude': - 41.32222222222222,
		'magnitude': 4.45,
		'b_v': 0.65,
		'constell': '',
		'desigNo': '',
		'bsNo': '3591',
		'serialNo': 840,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5918184573105123,
				'y': 0.7377904273644079,
				'z': - 0.32467860859017145
			},
			'orthogVtr': {
				'x': - 0.6049057145028924,
				'y': - 0.14027987612248818,
				'z': 0.783843500270816
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 25.58625,
		'latitude': 5.575555555555555,
		'magnitude': 4.45,
		'b_v': 1.35,
		'letter': 'nu',
		'constell': 'Psc',
		'desigNo': '106',
		'bsNo': '489',
		'serialNo': 841,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.37825682414123213,
				'y': - 0.6702962172059138,
				'z': 0.6384549758518852
			},
			'orthogVtr': {
				'x': 0.22607962341498097,
				'y': 0.7357059519172785,
				'z': 0.6384549758518852
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 159.06625,
		'latitude': - 57.64861111111111,
		'magnitude': 4.45,
		'b_v': 1.6,
		'constell': '',
		'desigNo': '',
		'bsNo': '4159',
		'serialNo': 842,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.23942017348850864,
				'y': 0.34687835675744005,
				'z': - 0.9068370229208722
			},
			'orthogVtr': {
				'x': - 0.8323989880550283,
				'y': 0.40745354305763504,
				'z': 0.37562419375586686
			},
			'minZoom': 3.2
		}
	},
	{
		'longitude': 78.27875,
		'latitude': - 11.849444444444446,
		'magnitude': 4.45,
		'b_v': - 0.1,
		'letter': 'iota',
		'constell': 'Lep',
		'desigNo': '3',
		'bsNo': '1696',
		'serialNo': 843,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9793502791363765,
				'y': 0.005064239261821313,
				'z': 0.20210735819410527
			},
			'orthogVtr': {
				'x': 0.036647896307762814,
				'y': 0.9786774481206845,
				'z': - 0.2021073581941052
			},
			'minZoom': 1.6
		}
	},
	{
		'longitude': 293.73583333333335,
		'latitude': 7.417222222222223,
		'magnitude': 4.45,
		'b_v': 1.18,
		'letter': 'mu',
		'constell': 'Aql',
		'desigNo': '38',
		'bsNo': '7429',
		'serialNo': 844,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.30772573486694704,
				'y': - 0.9514751032478975,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8637027069238895,
				'y': - 0.27933841809151155,
				'z': 0.41950885834565826
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 129.91791666666666,
		'latitude': 3.278888888888889,
		'magnitude': 4.45,
		'b_v': 1.22,
		'letter': 'sigma',
		'constell': 'Hya',
		'desigNo': '5',
		'bsNo': '3418',
		'serialNo': 845,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.20970617095733987,
				'y': - 0.9462768405052046,
				'z': - 0.2461370816961532
			},
			'orthogVtr': {
				'x': 0.7386507716137836,
				'y': 0.3182589175754429,
				'z': - 0.5942274808337877
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 161.48208333333332,
		'latitude': - 80.6325,
		'magnitude': 4.45,
		'b_v': - 0.19,
		'letter': 'delta^2',
		'constell': 'Cha',
		'desigNo': '',
		'bsNo': '4234',
		'serialNo': 846,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9097223865445013,
				'y': - 0.16232660471449858,
				'z': 0.3821717582732142
			},
			'orthogVtr': {
				'x': 0.3854668003734227,
				'y': - 0.011956109424361802,
				'z': - 0.9226442419791655
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 169.38791666666665,
		'latitude': - 3.7475,
		'magnitude': 4.45,
		'b_v': 0.21,
		'letter': 'phi',
		'constell': 'Leo',
		'desigNo': '74',
		'bsNo': '4368',
		'serialNo': 847,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.06649193166951445,
				'y': 0.9977869627444813,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.18335819071799053,
				'y': - 0.012218881127422164,
				'z': 0.9829702298852286
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 288.80125,
		'latitude': 73.3875,
		'magnitude': 4.45,
		'b_v': 1.26,
		'letter': 'tau',
		'constell': 'Dra',
		'desigNo': '60',
		'bsNo': '7352',
		'main': true,
		'serialNo': 848,
		'letterLabel': {
			'vtr': {
				'x': 0.40485867874656023,
				'y': 0.21226547884455282,
				'z': - 0.889400256765469
			},
			'orthogVtr': {
				'x': 0.9097249671544609,
				'y': - 0.1915220857983732,
				'z': 0.3684016487303707
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.025903973914621133,
				'y': 0.2694000605302326,
				'z': - 0.9626799008609962
			},
			'orthogVtr': {
				'x': 0.9954089861740381,
				'y': - 0.09571285307613461,
				'z': - 1.8388068845354155e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 42.45583333333333,
		'latitude': - 32.33305555555556,
		'magnitude': 4.45,
		'b_v': 0.98,
		'letter': 'beta',
		'constell': 'For',
		'desigNo': '',
		'bsNo': '841',
		'serialNo': 849,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6511372340338838,
				'y': - 0.7589600137390001,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.43288184885533004,
				'y': - 0.371383847139099,
				'z': 0.8213935372376349
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 93.23375,
		'latitude': 14.203333333333333,
		'magnitude': 4.45,
		'b_v': - 0.18,
		'letter': 'xi',
		'constell': 'Ori',
		'desigNo': '70',
		'bsNo': '2199',
		'serialNo': 850,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5680428510374281,
				'y': 0.7895492278735083,
				'z': 0.23224843626947644
			},
			'orthogVtr': {
				'x': - 0.8211801528787321,
				'y': - 0.5625021151298817,
				'z': - 0.09620045214276057
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 137.52416666666667,
		'latitude': 51.532777777777774,
		'magnitude': 4.46,
		'b_v': 0.29,
		'constell': 'UMa',
		'desigNo': '15',
		'bsNo': '3619',
		'serialNo': 851,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8627777646920121,
				'y': 0.5055833549011034,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.21237977692300672,
				'y': 0.3624259925156409,
				'z': 0.9074922756162648
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 343.37333333333333,
		'latitude': - 32.782222222222224,
		'magnitude': 4.46,
		'b_v': - 0.04,
		'letter': 'gamma',
		'constell': 'PsA',
		'desigNo': '22',
		'bsNo': '8695',
		'serialNo': 852,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3979306569793582,
				'y': - 0.1936322295005425,
				'z': 0.8967484329145079
			},
			'orthogVtr': {
				'x': 0.438961319374222,
				'y': 0.8181328146677522,
				'z': 0.37144536295000885
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 168.13041666666666,
		'latitude': - 22.921666666666667,
		'magnitude': 4.46,
		'b_v': 0.03,
		'letter': 'beta',
		'constell': 'Crt',
		'desigNo': '11',
		'bsNo': '4343',
		'serialNo': 853,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.396655048674949,
				'y': 0.9179677403703651,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1739029837310383,
				'y': - 0.07514370434055041,
				'z': 0.981891631468271
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 182.25,
		'latitude': - 50.75861111111111,
		'magnitude': 4.46,
		'b_v': - 0.16,
		'constell': '',
		'desigNo': '',
		'bsNo': '4618',
		'serialNo': 854,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.015703283198521177,
				'y': - 0.019240589101116513,
				'z': - 0.9996915557449855
			},
			'orthogVtr': {
				'x': - 0.7747266860332582,
				'y': 0.6322962612161532,
				'z': - 1.8388068845354155e-16
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 37.63291666666667,
		'latitude': 67.48,
		'magnitude': 4.46,
		'b_v': 0.15,
		'letter': 'iota',
		'constell': 'Cas',
		'desigNo': '',
		'bsNo': '707',
		'main': false,
		'serialNo': 855,
		'letterLabel': {
			'vtr': {
				'x': 0.9500924906158088,
				'y': - 0.3119683626194317,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0729580118071525,
				'y': 0.22219195102419506,
				'z': 0.9722694407484014
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 78.55166666666666,
		'latitude': 2.8808333333333334,
		'magnitude': 4.46,
		'b_v': 1.17,
		'letter': 'rho',
		'constell': 'Ori',
		'desigNo': '17',
		'bsNo': '1698',
		'serialNo': 856,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.49715734240953924,
				'y': 0.8555252000507649,
				'z': 0.1446070847724377
			},
			'orthogVtr': {
				'x': - 0.8447118505012893,
				'y': 0.5153160978043522,
				'z': - 0.14460708477243767
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 247.11833333333334,
		'latitude': - 47.59305555555556,
		'magnitude': 4.46,
		'b_v': - 0.07,
		'letter': 'epsilon',
		'constell': 'Nor',
		'desigNo': '',
		'bsNo': '6115',
		'serialNo': 857,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9423393457277969,
				'y': 0.3346588673460001,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.20793155268991156,
				'y': 0.5854979575825607,
				'z': 0.783553834182829
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 178.00625,
		'latitude': - 45.270833333333336,
		'magnitude': 4.47,
		'b_v': 1.28,
		'constell': '',
		'desigNo': '',
		'bsNo': '4546',
		'serialNo': 858,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4903282292006602,
				'y': 0.5097822685980957,
				'z': - 0.706894805662005
			},
			'orthogVtr': {
				'x': - 0.5146887973175134,
				'y': 0.48517540708895013,
				'z': 0.7068948056620045
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 50.350833333333334,
		'latitude': 29.110833333333336,
		'magnitude': 4.47,
		'b_v': 1.56,
		'constell': '',
		'desigNo': '',
		'bsNo': '999',
		'serialNo': 859,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.10653742796903826,
				'y': 0.8455265556187257,
				'z': 0.5231965406855018
			},
			'orthogVtr': {
				'x': - 0.8233245730596047,
				'y': 0.22000460724935672,
				'z': - 0.5231965406855017
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 97.205,
		'latitude': - 32.591944444444444,
		'magnitude': 4.47,
		'b_v': - 0.17,
		'letter': 'lambda',
		'constell': 'CMa',
		'desigNo': '',
		'bsNo': '2361',
		'serialNo': 860,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8450216176979282,
				'y': 0.4917441228126302,
				'z': - 0.2100623319455764
			},
			'orthogVtr': {
				'x': - 0.5241873480603696,
				'y': - 0.6841354986127591,
				'z': 0.5071353307267288
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 224.525,
		'latitude': - 4.416666666666667,
		'magnitude': 4.47,
		'b_v': 0.32,
		'constell': 'Lib',
		'desigNo': '16',
		'bsNo': '5570',
		'serialNo': 861,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.1077069778984368,
				'y': 0.994182682866678,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6950709551794568,
				'y': 0.0753020479007866,
				'z': 0.7149866913781441
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 141.4175,
		'latitude': 26.10611111111111,
		'magnitude': 4.47,
		'b_v': 1.22,
		'letter': 'kappa',
		'constell': 'Leo',
		'desigNo': '1',
		'bsNo': '3731',
		'serialNo': 862,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5311347419908868,
				'y': 0.8472873691081876,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4744956934347952,
				'y': 0.2974447122627849,
				'z': 0.8284808266090062
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 331.79083333333335,
		'latitude': - 39.458333333333336,
		'magnitude': 4.47,
		'b_v': 1.35,
		'letter': 'lambda',
		'constell': 'Gru',
		'desigNo': '',
		'bsNo': '8411',
		'serialNo': 863,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6826002617551639,
				'y': - 0.7307919557930164,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2667092010825046,
				'y': 0.24912120204425495,
				'z': 0.9310235382362562
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 136.29541666666665,
		'latitude': - 72.67305555555556,
		'magnitude': 4.47,
		'b_v': 0.61,
		'constell': '',
		'desigNo': '',
		'bsNo': '3643',
		'serialNo': 864,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4151337560326198,
				'y': 0.10126255276531879,
				'z': - 0.9041072170985588
			},
			'orthogVtr': {
				'x': - 0.8839172514740281,
				'y': 0.28008022529968274,
				'z': - 0.3744934711616199
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 98.4625,
		'latitude': 7.318888888888889,
		'magnitude': 4.47,
		'b_v': 0.02,
		'constell': 'Mon',
		'desigNo': '13',
		'bsNo': '2385',
		'serialNo': 865,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8903527564025373,
				'y': 0.4491940181495094,
				'z': - 0.07413975468736142
			},
			'orthogVtr': {
				'x': - 0.43123862562780346,
				'y': 0.8843054413452277,
				'z': 0.1789892012772418
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 119.68583333333333,
		'latitude': - 49.293055555555554,
		'magnitude': 4.47,
		'b_v': - 0.18,
		'letter': 'V',
		'constell': 'Pup',
		'desigNo': '',
		'bsNo': '3129',
		'serialNo': 866,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9199724103369101,
				'y': - 0.39198311726258783,
				'z': 1.0091063373546442e-16
			},
			'orthogVtr': {
				'x': 0.22209485749250052,
				'y': 0.5212498507529708,
				'z': - 0.8239978564082502
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 318.8329166666667,
		'latitude': 10.07861111111111,
		'magnitude': 4.47,
		'b_v': 0.53,
		'letter': 'delta',
		'constell': 'Equ',
		'desigNo': '7',
		'bsNo': '8123',
		'serialNo': 867,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.22979166064234038,
				'y': - 0.973239843357862,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6307560050731396,
				'y': - 0.14892780115311166,
				'z': 0.7615558890244845
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 74.86416666666666,
		'latitude': 1.7397222222222224,
		'magnitude': 4.47,
		'b_v': 1.37,
		'letter': 'pi^6',
		'constell': 'Ori',
		'desigNo': '10',
		'bsNo': '1601',
		'serialNo': 868,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.11554510577516561,
				'y': - 0.9933022342325653,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.9584021264645771,
				'y': 0.1114853780260053,
				'z': 0.26274773923780126
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 144.00333333333333,
		'latitude': 51.972500000000004,
		'magnitude': 4.47,
		'b_v': 0.03,
		'constell': 'UMa',
		'desigNo': '26',
		'bsNo': '3799',
		'serialNo': 869,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4606500374893433,
				'y': 0.5944315677882549,
				'z': 0.6591302255077246
			},
			'orthogVtr': {
				'x': - 0.734432718653999,
				'y': - 0.1617279431410413,
				'z': 0.6591302255077247
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 41.48,
		'latitude': - 18.499166666666667,
		'magnitude': 4.47,
		'b_v': 0.48,
		'letter': 'tau^1',
		'constell': 'Eri',
		'desigNo': '1',
		'bsNo': '818',
		'serialNo': 870,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3738318412632594,
				'y': - 0.5860607045908357,
				'z': 0.7188759315710985
			},
			'orthogVtr': {
				'x': 0.596217044495069,
				'y': 0.7455597618124902,
				'z': 0.29776816052034205
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 218.86041666666668,
		'latitude': 29.669722222222223,
		'magnitude': 4.47,
		'b_v': 0.36,
		'letter': 'sigma',
		'constell': 'Boo',
		'desigNo': '28',
		'bsNo': '5447',
		'serialNo': 871,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7138890693581734,
				'y': 0.6224472032197245,
				'z': 0.32081439471268136
			},
			'orthogVtr': {
				'x': 0.1805337800237902,
				'y': - 0.6062465680794175,
				'z': 0.7745144627198708
			},
			'minZoom': 2.2
		}
	},
	{
		'longitude': 346.19208333333336,
		'latitude': 3.9144444444444444,
		'magnitude': 4.48,
		'b_v': - 0.12,
		'letter': 'beta',
		'constell': 'Psc',
		'desigNo': '4',
		'bsNo': '8773',
		'serialNo': 872,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.0259576529509095,
				'y': - 0.9279992681368888,
				'z': 0.37167668556243727
			},
			'orthogVtr': {
				'x': - 0.24633987641661742,
				'y': 0.3662744889944814,
				'z': 0.8973068951027163
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 231.19625,
		'latitude': - 59.382222222222225,
		'magnitude': 4.48,
		'b_v': 0.17,
		'letter': 'gamma',
		'constell': 'Cir',
		'desigNo': '',
		'bsNo': '5704',
		'serialNo': 873,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.1380118384649322,
				'y': 0.3721348586648522,
				'z': 0.917860762539733
			},
			'orthogVtr': {
				'x': 0.9375975909857612,
				'y': - 0.3477222417069368,
				'z': 4.163336342344337e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 246.2825,
		'latitude': - 20.076944444444443,
		'magnitude': 4.48,
		'b_v': 1,
		'letter': 'psi',
		'constell': 'Oph',
		'desigNo': '4',
		'bsNo': '6104',
		'serialNo': 874,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3306120726710739,
				'y': - 0.8174903237421038,
				'z': - 0.47159858777584024
			},
			'orthogVtr': {
				'x': - 0.8648549619354595,
				'y': 0.4624577714532644,
				'z': - 0.19534253105275196
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 66.83625,
		'latitude': 15.656666666666666,
		'magnitude': 4.48,
		'b_v': 0.26,
		'letter': 'v777',
		'constell': 'Tau',
		'desigNo': '71',
		'bsNo': '1394',
		'serialNo': 875,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.09949267448865329,
				'y': - 0.9391241541635253,
				'z': - 0.32885715864146564
			},
			'orthogVtr': {
				'x': 0.9201294427624485,
				'y': - 0.21263766781059346,
				'z': 0.3288571586414655
			},
			'minZoom': 4.7
		}
	},
	{
		'longitude': 346.90458333333333,
		'latitude': - 23.648333333333333,
		'magnitude': 4.48,
		'b_v': 0.89,
		'constell': 'Aqr',
		'desigNo': '86',
		'bsNo': '8789',
		'serialNo': 876,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.15609736755577597,
				'y': - 0.7051038598868773,
				'z': - 0.6917095912409946
			},
			'orthogVtr': {
				'x': - 0.42380193776502134,
				'y': - 0.5847476027585145,
				'z': 0.6917095912409943
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 152.20833333333334,
		'latitude': - 0.4577777777777778,
		'magnitude': 4.48,
		'b_v': - 0.03,
		'letter': 'alpha',
		'constell': 'Sex',
		'desigNo': '15',
		'bsNo': '3981',
		'serialNo': 877,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.009031350782291683,
				'y': 0.9999592165198775,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4662240814126916,
				'y': - 0.004210804953669861,
				'z': 0.8846566424509196
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 11.427083333333334,
		'latitude': 48.37972222222222,
		'magnitude': 4.48,
		'b_v': - 0.07,
		'letter': 'omicron',
		'constell': 'Cas',
		'desigNo': '22',
		'bsNo': '193',
		'main': false,
		'serialNo': 878,
		'letterLabel': {
			'vtr': {
				'x': 0.7297881412615503,
				'y': - 0.5687692996303686,
				'z': 0.37935570731437723
			},
			'orthogVtr': {
				'x': - 0.20874799820765536,
				'y': 0.34300282626856293,
				'z': 0.9158456935620075
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 102.19333333333333,
		'latitude': 2.3916666666666666,
		'magnitude': 4.48,
		'b_v': 1.1,
		'constell': 'Mon',
		'desigNo': '18',
		'bsNo': '2506',
		'serialNo': 879,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8108730826471485,
				'y': 0.5504431318233987,
				'z': 0.19873903106023
			},
			'orthogVtr': {
				'x': - 0.5458501752185196,
				'y': - 0.8338290817800778,
				'z': 0.08232040203803508
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 152.11416666666668,
		'latitude': 35.15861111111111,
		'magnitude': 4.49,
		'b_v': 0.19,
		'constell': 'LMi',
		'desigNo': '21',
		'bsNo': '3974',
		'serialNo': 880,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6521284859534893,
				'y': 0.3844953095376895,
				'z': - 0.6533695698083332
			},
			'orthogVtr': {
				'x': 0.2292132684284724,
				'y': 0.721505012335196,
				'z': 0.6533695698083328
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 108.265,
		'latitude': - 46.78916666666667,
		'magnitude': 4.49,
		'b_v': 0.32,
		'letter': 'QW',
		'constell': 'Pup',
		'desigNo': '',
		'bsNo': '2740',
		'serialNo': 881,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.19744333194938127,
				'y': - 0.6843232141255258,
				'z': 0.7019386506509216
			},
			'orthogVtr': {
				'x': 0.9565394885522875,
				'y': - 0.022252759811618478,
				'z': - 0.2907525090534816
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 118.31583333333333,
		'latitude': - 38.90888888888889,
		'magnitude': 4.49,
		'b_v': - 0.19,
		'letter': 'QZ',
		'constell': 'Pup',
		'desigNo': '',
		'bsNo': '3084',
		'serialNo': 882,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6637041066365088,
				'y': 0.694099579030335,
				'z': - 0.27878779245825186
			},
			'orthogVtr': {
				'x': - 0.6505864780715347,
				'y': - 0.35176203726738553,
				'z': 0.6730532695767659
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 294.22791666666666,
		'latitude': 50.26222222222222,
		'magnitude': 4.49,
		'b_v': 0.4,
		'letter': 'theta',
		'constell': 'Cyg',
		'desigNo': '13',
		'bsNo': '7469',
		'main': false,
		'serialNo': 883,
		'letterLabel': {
			'vtr': {
				'x': - 0.536087042546863,
				'y': - 0.38618476362184867,
				'z': 0.7506477277389806
			},
			'orthogVtr': {
				'x': - 0.8023650409949563,
				'y': 0.5094446269315698,
				'z': - 0.3109284693940323
			},
			'minZoom': 1.5
		}
	},
	{
		'longitude': 317.0370833333333,
		'latitude': - 24.935,
		'magnitude': 4.49,
		'b_v': 1.6,
		'constell': 'Cap',
		'desigNo': '24',
		'bsNo': '8080',
		'serialNo': 884,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.01034133158271594,
				'y': 0.8311760368017691,
				'z': 0.5559131701152624
			},
			'orthogVtr': {
				'x': 0.7480321682704655,
				'y': 0.36250299657380175,
				'z': - 0.5559131701152623
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 355.90708333333333,
		'latitude': - 14.448055555555555,
		'magnitude': 4.49,
		'b_v': - 0.03,
		'letter': 'omega^2',
		'constell': 'Aqr',
		'desigNo': '105',
		'bsNo': '8988',
		'serialNo': 885,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.06692033301006238,
				'y': 0.01728614848710347,
				'z': 0.9976085695804264
			},
			'orthogVtr': {
				'x': 0.2501002744980948,
				'y': 0.9682199402491036,
				'z': 6.245004513516506e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 101.24375,
		'latitude': 13.208888888888888,
		'magnitude': 4.49,
		'b_v': 1.17,
		'constell': 'Gem',
		'desigNo': '30',
		'bsNo': '2478',
		'serialNo': 886,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6101584852069208,
				'y': 0.7344794515746168,
				'z': 0.2970632224706482
			},
			'orthogVtr': {
				'x': - 0.7692029557228436,
				'y': - 0.6390045484245328,
				'z': 0
			},
			'minZoom': 4.7
		}
	},
	{
		'longitude': 355.735,
		'latitude': 1.8763888888888889,
		'magnitude': 4.49,
		'b_v': 0.2,
		'letter': 'lambda',
		'constell': 'Psc',
		'desigNo': '18',
		'bsNo': '8984',
		'serialNo': 887,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.07428961223064923,
				'y': 0.0024405513540820497,
				'z': - 0.9972337224661569
			},
			'orthogVtr': {
				'x': 0.03283413885811684,
				'y': - 0.9994608143021149,
				'z': - 1.8257964584655895e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 68.54916666666666,
		'latitude': - 29.731944444444444,
		'magnitude': 4.49,
		'b_v': 0.97,
		'letter': 'upsilon^1',
		'constell': 'Eri',
		'desigNo': '50',
		'bsNo': '1453',
		'serialNo': 888,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6112654029884559,
				'y': 0.7586609252679446,
				'z': - 0.22536239167382552
			},
			'orthogVtr': {
				'x': - 0.7249209457192247,
				'y': 0.42246213531571614,
				'z': - 0.544072942427787
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 0.2033333333333333,
		'latitude': - 65.47972222222222,
		'magnitude': 4.49,
		'b_v': - 0.08,
		'letter': 'epsilon',
		'constell': 'Tuc',
		'desigNo': '',
		'bsNo': '9076',
		'serialNo': 889,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9098154349351971,
				'y': - 0.41501310142413345,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0006112387995816702,
				'y': - 0.0013399926228409098,
				'z': 0.999998915402862
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 340.32125,
		'latitude': 44.36805555555556,
		'magnitude': 4.5,
		'b_v': 1.32,
		'constell': 'Lac',
		'desigNo': '11',
		'bsNo': '8632',
		'serialNo': 890,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.12146714055689409,
				'y': 0.42562354353377624,
				'z': - 0.8967108413277289
			},
			'orthogVtr': {
				'x': 0.7294975624692975,
				'y': - 0.5743459027124025,
				'z': - 0.37142979200493437
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 60.22416666666667,
		'latitude': - 62.159166666666664,
		'magnitude': 4.5,
		'b_v': 1.5,
		'letter': 'gamma',
		'constell': 'Ret',
		'desigNo': '',
		'bsNo': '1264',
		'serialNo': 891,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.10284070673632334,
				'y': - 0.39209658220167143,
				'z': 0.9141575680722343
			},
			'orthogVtr': {
				'x': 0.9672822266824475,
				'y': 0.2537027669227243,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 332.35,
		'latitude': - 32.902499999999996,
		'magnitude': 4.5,
		'b_v': 0.05,
		'letter': 'mu',
		'constell': 'PsA',
		'desigNo': '14',
		'bsNo': '8431',
		'serialNo': 892,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.58982420303416,
				'y': - 0.8075316770970152,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3146391602333054,
				'y': 0.2298136372743819,
				'z': 0.9209711672850565
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 131.79041666666666,
		'latitude': - 56.834722222222226,
		'magnitude': 4.5,
		'b_v': - 0.17,
		'letter': 'v344',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '3498',
		'serialNo': 893,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7634536140026688,
				'y': - 0.017912591512335263,
				'z': - 0.6456142178821471
			},
			'orthogVtr': {
				'x': - 0.5331349202593312,
				'y': 0.5467626893529772,
				'z': - 0.6456142178821475
			},
			'minZoom': 1.6
		}
	},
	{
		'longitude': 333.65791666666667,
		'latitude': 39.80222222222222,
		'magnitude': 4.5,
		'b_v': 1.39,
		'constell': '',
		'desigNo': '',
		'bsNo': '8485',
		'serialNo': 894,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.49123329411222705,
				'y': 0.06580090333832087,
				'z': 0.8685390560449836
			},
			'orthogVtr': {
				'x': - 0.5335546874491827,
				'y': 0.7654356051041755,
				'z': - 0.35976065646455785
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 87.53666666666666,
		'latitude': - 56.16277777777778,
		'magnitude': 4.5,
		'b_v': 1.08,
		'letter': 'gamma',
		'constell': 'Pic',
		'desigNo': '',
		'bsNo': '2042',
		'serialNo': 895,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3677216687212142,
				'y': - 0.5247818918392155,
				'z': 0.767713970402089
			},
			'orthogVtr': {
				'x': 0.9296278800393522,
				'y': - 0.186197664112302,
				'z': 0.3179975385638421
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 322.4295833333333,
		'latitude': - 21.729999999999997,
		'magnitude': 4.5,
		'b_v': 0.89,
		'constell': 'Cap',
		'desigNo': '36',
		'bsNo': '8213',
		'serialNo': 896,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2955959640022411,
				'y': - 0.5769787016877539,
				'z': - 0.7613925425588959
			},
			'orthogVtr': {
				'x': - 0.6086978366323159,
				'y': - 0.7280267549863921,
				'z': 0.3153791174176288
			},
			'minZoom': 1.9
		}
	},
	{
		'longitude': 207.02333333333334,
		'latitude': 17.37027777777778,
		'magnitude': 4.5,
		'b_v': 0.51,
		'letter': 'tau',
		'constell': 'Boo',
		'desigNo': '4',
		'bsNo': '5185',
		'serialNo': 897,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5047862613856231,
				'y': - 0.2283359783624372,
				'z': - 0.8324983551344676
			},
			'orthogVtr': {
				'x': 0.1495248936046692,
				'y': 0.9266785432682407,
				'z': - 0.3448321093499904
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 177.22166666666666,
		'latitude': 20.121666666666666,
		'magnitude': 4.5,
		'b_v': 0.55,
		'letter': 'DQ',
		'constell': 'Leo',
		'desigNo': '93',
		'bsNo': '4527',
		'serialNo': 898,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3443716575851873,
				'y': 0.9388334045250151,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.04272962545215361,
				'y': 0.01567357091687322,
				'z': 0.9989637222058829
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 317.63625,
		'latitude': - 11.3,
		'magnitude': 4.5,
		'b_v': 0.93,
		'letter': 'nu',
		'constell': 'Aqr',
		'desigNo': '13',
		'bsNo': '8093',
		'serialNo': 899,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.48528376327785355,
				'y': - 0.8258296593047135,
				'z': 0.2872369107749646
			},
			'orthogVtr': {
				'x': - 0.48940258233570005,
				'y': 0.5287820745535455,
				'z': 0.6934512456070699
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 18.1575,
		'latitude': 30.182222222222222,
		'magnitude': 4.51,
		'b_v': 1.09,
		'letter': 'tau',
		'constell': 'Psc',
		'desigNo': '83',
		'bsNo': '352',
		'serialNo': 900,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3943860363572794,
				'y': 0.8418077241766111,
				'z': 0.36853685004757597
			},
			'orthogVtr': {
				'x': - 0.41205101483014195,
				'y': 0.19646991826117055,
				'z': - 0.8897266616191174
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 142.49208333333334,
		'latitude': - 36.02861111111111,
		'magnitude': 4.51,
		'b_v': 1.41,
		'letter': 'epsilon',
		'constell': 'Ant',
		'desigNo': '',
		'bsNo': '3765',
		'serialNo': 901,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6757964770326557,
				'y': 0.7370882726175009,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3629483436465341,
				'y': - 0.3327677580734605,
				'z': 0.870364359926922
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 4.8116666666666665,
		'latitude': 36.882222222222225,
		'magnitude': 4.51,
		'b_v': 0.05,
		'letter': 'sigma',
		'constell': 'And',
		'desigNo': '25',
		'bsNo': '68',
		'serialNo': 902,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5762500186293191,
				'y': - 0.722598468657738,
				'z': 0.3818211218924398
			},
			'orthogVtr': {
				'x': - 0.18067651610518715,
				'y': 0.34299408141400944,
				'z': 0.9217977308732387
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 311.32875,
		'latitude': - 51.85722222222223,
		'magnitude': 4.51,
		'b_v': 0.28,
		'letter': 'eta',
		'constell': 'Ind',
		'desigNo': '',
		'bsNo': '7920',
		'serialNo': 903,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8877251247182991,
				'y': - 0.4603738730031063,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2135184496836263,
				'y': 0.4117212194050293,
				'z': 0.8859432877652703
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 358.81666666666666,
		'latitude': 57.59666666666667,
		'magnitude': 4.51,
		'b_v': 1.19,
		'letter': 'rho',
		'constell': 'Cas',
		'desigNo': '7',
		'bsNo': '9045',
		'main': false,
		'serialNo': 904,
		'letterLabel': {
			'vtr': {
				'x': 0.8443484569019747,
				'y': - 0.5357944412993236,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.005929472136696993,
				'y': - 0.009344144438531862,
				'z': 0.9999387622874174
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 337.13958333333335,
		'latitude': - 64.87666666666667,
		'magnitude': 4.51,
		'b_v': - 0.03,
		'letter': 'delta',
		'constell': 'Tuc',
		'desigNo': '',
		'bsNo': '8540',
		'serialNo': 905,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9179687451384969,
				'y': - 0.3966527233599352,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.06542366477183977,
				'y': 0.15140921999537096,
				'z': 0.9863037018019426
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 337.81166666666667,
		'latitude': 43.21361111111111,
		'magnitude': 4.52,
		'b_v': - 0.09,
		'constell': 'Lac',
		'desigNo': '6',
		'bsNo': '8579',
		'serialNo': 906,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4510522749416796,
				'y': 0.08751515868790838,
				'z': 0.8881964547721217
			},
			'orthogVtr': {
				'x': - 0.5840788528386962,
				'y': 0.7235324894529417,
				'z': - 0.3679030176183141
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 215.015,
		'latitude': - 13.450833333333332,
		'magnitude': 4.52,
		'b_v': 0.13,
		'letter': 'lambda',
		'constell': 'Vir',
		'desigNo': '100',
		'bsNo': '5359',
		'serialNo': 907,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5356776135551676,
				'y': 0.15643279143632108,
				'z': 0.8298061677881656
			},
			'orthogVtr': {
				'x': 0.2803195212943771,
				'y': - 0.9599067485861799,
				'z': 4.163336342344337e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 322.68541666666664,
		'latitude': 23.71611111111111,
		'magnitude': 4.52,
		'b_v': 1.62,
		'constell': 'Peg',
		'desigNo': '2',
		'bsNo': '8225',
		'serialNo': 908,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6854114788819372,
				'y': 0.42921131821221553,
				'z': 0.5882080830245432
			},
			'orthogVtr': {
				'x': 0.0016309438880512672,
				'y': 0.8087079763960701,
				'z': - 0.5882080830245431
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 311.44666666666666,
		'latitude': 57.643055555555556,
		'magnitude': 4.52,
		'b_v': 0.54,
		'constell': '',
		'desigNo': '',
		'bsNo': '7955',
		'serialNo': 909,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7926194721557862,
				'y': - 0.4988746602230779,
				'z': 0.35054021987040423
			},
			'orthogVtr': {
				'x': - 0.4962430935487919,
				'y': - 0.1937904173788611,
				'z': 0.8462789529683764
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 226.29916666666668,
		'latitude': 26.880277777777778,
		'magnitude': 4.52,
		'b_v': 1.24,
		'letter': 'psi',
		'constell': 'Boo',
		'desigNo': '43',
		'bsNo': '5616',
		'serialNo': 910,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.591546847441158,
				'y': 0.8062706290585238,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5199187015019351,
				'y': - 0.38145537951481795,
				'z': 0.7643142922042923
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 290.6820833333333,
		'latitude': - 15.920833333333333,
		'magnitude': 4.52,
		'b_v': 0.08,
		'letter': 'upsilon',
		'constell': 'Sgr',
		'desigNo': '46',
		'bsNo': '7342',
		'serialNo': 911,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6999005299111153,
				'y': 0.5652805238433523,
				'z': 0.4365743666244336
			},
			'orthogVtr': {
				'x': 0.628321130495313,
				'y': 0.7779540841033563,
				'z': 0
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 273.13208333333336,
		'latitude': - 45.94944444444444,
		'magnitude': 4.52,
		'b_v': 1.01,
		'letter': 'epsilon',
		'constell': 'Tel',
		'desigNo': '',
		'bsNo': '6783',
		'serialNo': 912,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9366149757929696,
				'y': 0.21654426632295865,
				'z': 0.2754286982922924
			},
			'orthogVtr': {
				'x': 0.3482946953948165,
				'y': 0.6607122539156288,
				'z': 0.6649436988840196
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 200.94458333333333,
		'latitude': - 61.07944444444445,
		'magnitude': 4.52,
		'b_v': - 0.14,
		'constell': '',
		'desigNo': '',
		'bsNo': '5035',
		'serialNo': 913,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5723334211854507,
				'y': 0.43286978519076935,
				'z': 0.6964612006874861
			},
			'orthogVtr': {
				'x': 0.6844359241632545,
				'y': - 0.21561368614199114,
				'z': 0.6964612006874862
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 12.69625,
		'latitude': 41.17388888888889,
		'magnitude': 4.53,
		'b_v': - 0.14,
		'letter': 'nu',
		'constell': 'And',
		'desigNo': '35',
		'bsNo': '226',
		'serialNo': 914,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3692587659384627,
				'y': - 0.1829065979245198,
				'z': 0.9111493512115793
			},
			'orthogVtr': {
				'x': - 0.5695931094387088,
				'y': 0.7301541382458646,
				'z': 0.3774104186192826
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 267.16583333333335,
		'latitude': - 27.835833333333333,
		'magnitude': 4.53,
		'b_v': 0.6,
		'letter': 'X',
		'constell': 'Sgr',
		'desigNo': '3',
		'bsNo': '6616',
		'serialNo': 915,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.995644445336223,
				'y': 0.09323163878815426,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.08234288105573527,
				'y': 0.8793606248026266,
				'z': 0.4689824532817568
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 114.50416666666666,
		'latitude': - 35.00861111111111,
		'magnitude': 4.53,
		'b_v': - 0.08,
		'constell': '',
		'desigNo': '',
		'bsNo': '2937',
		'serialNo': 916,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.876954303683824,
				'y': 0.09317905418903066,
				'z': - 0.4714539353010614
			},
			'orthogVtr': {
				'x': - 0.3399186485016321,
				'y': 0.8137484250614354,
				'z': - 0.4714539353010615
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 312.0229166666667,
		'latitude': 36.55583333333333,
		'magnitude': 4.53,
		'b_v': - 0.08,
		'letter': 'lambda',
		'constell': 'Cyg',
		'desigNo': '54',
		'bsNo': '7963',
		'main': false,
		'serialNo': 917,
		'letterLabel': {
			'vtr': {
				'x': - 0.8387766275002216,
				'y': 0.4496175000905025,
				'z': 0.3070795870319636
			},
			'orthogVtr': {
				'x': 0.08540454998916239,
				'y': 0.6656559046328541,
				'z': - 0.7413557037404954
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 261.89,
		'latitude': - 5.100833333333333,
		'magnitude': 4.53,
		'b_v': 0.39,
		'constell': '',
		'desigNo': '',
		'bsNo': '6493',
		'serialNo': 918,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9744708619933163,
				'y': 0.1637264744523974,
				'z': 0.1536235030501245
			},
			'orthogVtr': {
				'x': 0.1751056235417443,
				'y': - 0.9824911550475499,
				'z': - 0.06363293846262608
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 98.9475,
		'latitude': - 22.97972222222222,
		'magnitude': 4.54,
		'b_v': - 0.04,
		'letter': 'xi^2',
		'constell': 'CMa',
		'desigNo': '5',
		'bsNo': '2414',
		'serialNo': 919,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6485966656058677,
				'y': - 0.6570592787149545,
				'z': 0.38418155814605937
			},
			'orthogVtr': {
				'x': 0.7475425299156746,
				'y': - 0.6448695890412366,
				'z': 0.15913321179772566
			},
			'minZoom': 2
		}
	},
	{
		'longitude': 144,
		'latitude': 69.75222222222222,
		'magnitude': 4.54,
		'b_v': 0.78,
		'letter': 'DK',
		'constell': 'UMa',
		'desigNo': '24',
		'bsNo': '3771',
		'serialNo': 920,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8630374389371983,
				'y': 0.3387916057914171,
				'z': 0.3746820343144233
			},
			'orthogVtr': {
				'x': - 0.420445833491761,
				'y': 0.07065463385531781,
				'z': 0.9045624488194219
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 231.07,
		'latitude': - 36.919999999999995,
		'magnitude': 4.54,
		'b_v': - 0.16,
		'letter': 'phi^2',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5712',
		'serialNo': 921,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6621666408092735,
				'y': 0.19525970078581428,
				'z': 0.7234701023873739
			},
			'orthogVtr': {
				'x': 0.5560245068750487,
				'y': - 0.775263801921408,
				'z': - 0.2996711283803018
			},
			'minZoom': 3.5
		}
	},
	{
		'longitude': 352.5104166666667,
		'latitude': 12.857222222222221,
		'magnitude': 4.54,
		'b_v': 0.94,
		'constell': 'Peg',
		'desigNo': '70',
		'bsNo': '8923',
		'serialNo': 922,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.25465515669007066,
				'y': 0.8894206406597478,
				'z': 0.37958092041033836
			},
			'orthogVtr': {
				'x': 0.028560453913756598,
				'y': 0.3992677759473745,
				'z': - 0.9163894060727011
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 143.8225,
		'latitude': 36.31888888888889,
		'magnitude': 4.54,
		'b_v': 0.91,
		'letter': 'SU',
		'constell': 'LMi',
		'desigNo': '10',
		'bsNo': '3800',
		'serialNo': 923,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7566277718575745,
				'y': - 0.5605314078958265,
				'z': 0.3366288098427775
			},
			'orthogVtr': {
				'x': 0.06721910805622924,
				'y': - 0.5788007574726908,
				'z': - 0.8126938382079468
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 346.9716666666667,
		'latitude': 9.504166666666666,
		'magnitude': 4.54,
		'b_v': 1.56,
		'constell': 'Peg',
		'desigNo': '55',
		'bsNo': '8795',
		'serialNo': 924,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.07261065043449043,
				'y': 0.924943557338562,
				'z': - 0.37310468930498103
			},
			'orthogVtr': {
				'x': 0.26725734103458265,
				'y': - 0.34236679534228187,
				'z': - 0.9007544011050853
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 228.30541666666667,
		'latitude': - 19.856944444444444,
		'magnitude': 4.54,
		'b_v': - 0.07,
		'letter': 'iota',
		'constell': 'Lib',
		'desigNo': '24',
		'bsNo': '5652',
		'serialNo': 925,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4771515752558045,
				'y': 0.8788210137627026,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6172003428617973,
				'y': 0.3351059103423407,
				'z': 0.7118762291472521
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 52.83083333333333,
		'latitude': 58.937777777777775,
		'magnitude': 4.55,
		'b_v': 0.49,
		'constell': '',
		'desigNo': '',
		'bsNo': '1040',
		'serialNo': 926,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.14060377885527867,
				'y': - 0.38636352120491047,
				'z': - 0.911566677129961
			},
			'orthogVtr': {
				'x': 0.9397090683966158,
				'y': - 0.3419749505053903,
				'z': - 1.5265566588595902e-16
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 112.6925,
		'latitude': 11.969166666666666,
		'magnitude': 4.55,
		'b_v': 1.28,
		'constell': 'CMi',
		'desigNo': '6',
		'bsNo': '2864',
		'serialNo': 927,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4815912847052713,
				'y': 0.8763959347782978,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7909744262121067,
				'y': 0.43465102355234725,
				'z': 0.4306250629066141
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 1.15875,
		'latitude': - 17.238611111111112,
		'magnitude': 4.55,
		'b_v': - 0.05,
		'constell': 'Cet',
		'desigNo': '2',
		'bsNo': '9098',
		'serialNo': 928,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.19654794767128142,
				'y': - 0.6793787039979191,
				'z': 0.7069748799075645
			},
			'orthogVtr': {
				'x': 0.2226348900498819,
				'y': 0.6712825224241741,
				'z': 0.7069748799075644
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 325.54291666666666,
		'latitude': 71.39222222222223,
		'magnitude': 4.55,
		'b_v': 1.11,
		'constell': 'Cep',
		'desigNo': '11',
		'bsNo': '8317',
		'main': false,
		'serialNo': 929,
		'letterLabel': {
			'vtr': {
				'x': 0.9635579934682158,
				'y': - 0.26749952004350586,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.04829339735981188,
				'y': - 0.1739572805596638,
				'z': 0.9835683058698741
			},
			'minZoom': 1.9
		}
	},
	{
		'longitude': 105.64833333333333,
		'latitude': 76.95166666666667,
		'magnitude': 4.55,
		'b_v': 1.37,
		'constell': '',
		'desigNo': '',
		'bsNo': '2527',
		'serialNo': 930,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.39446939081019344,
				'y': - 0.17658866607514245,
				'z': - 0.9017817600326793
			},
			'orthogVtr': {
				'x': 0.9168889271500729,
				'y': 0.1406764322183061,
				'z': 0.3735302353062159
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 216.81708333333333,
		'latitude': - 45.29972222222222,
		'magnitude': 4.56,
		'b_v': - 0.15,
		'letter': 'tau^1',
		'constell': 'Lup',
		'desigNo': '',
		'bsNo': '5395',
		'serialNo': 931,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7838344622078057,
				'y': 0.6209698348997318,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.26175120813451785,
				'y': 0.33040190671015773,
				'z': 0.9068191027335126
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 59.75666666666667,
		'latitude': - 61.35111111111111,
		'magnitude': 4.56,
		'b_v': 1.59,
		'letter': 'delta',
		'constell': 'Ret',
		'desigNo': '',
		'bsNo': '1247',
		'serialNo': 932,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.84871906675088,
				'y': 0.3979350113466512,
				'z': - 0.3483154783785179
			},
			'orthogVtr': {
				'x': - 0.4704918371064325,
				'y': 0.2674158702681848,
				'z': - 0.8409079518858908
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 88.60708333333334,
		'latitude': 27.614722222222223,
		'magnitude': 4.56,
		'b_v': - 0.01,
		'constell': 'Tau',
		'desigNo': '136',
		'bsNo': '2034',
		'serialNo': 933,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.04111888095247981,
				'y': 0.8848678093552034,
				'z': 0.4640239192069081
			},
			'orthogVtr': {
				'x': - 0.9989220636160107,
				'y': 0.04641886277291849,
				'z': 3.122502256758253e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 136.90916666666666,
		'latitude': 38.38111111111111,
		'magnitude': 4.56,
		'b_v': 1.04,
		'constell': '',
		'desigNo': '',
		'bsNo': '3612',
		'serialNo': 934,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3630067983690922,
				'y': - 0.39371769078826496,
				'z': - 0.8445190609442617
			},
			'orthogVtr': {
				'x': 0.7351987805029171,
				'y': 0.6778515716194982,
				'z': - 1.3877787807814457e-16
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 265.40791666666667,
		'latitude': 72.13972222222223,
		'magnitude': 4.57,
		'b_v': 0.43,
		'letter': 'psi',
		'constell': 'Dra',
		'desigNo': '31',
		'bsNo': '6636',
		'main': false,
		'serialNo': 935,
		'letterLabel': {
			'vtr': {
				'x': - 0.9265893583847423,
				'y': 0.09312601031094586,
				'z': - 0.36436205501083285
			},
			'orthogVtr': {
				'x': 0.3752722168661458,
				'y': 0.292216503860592,
				'z': - 0.8796478148212847
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 54.43083333333333,
		'latitude': - 40.217777777777776,
		'magnitude': 4.57,
		'b_v': 1.02,
		'constell': '',
		'desigNo': '',
		'bsNo': '1106',
		'serialNo': 936,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8238885955784166,
				'y': - 0.5667517817138505,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.35202051433870096,
				'y': - 0.5117331723179943,
				'z': 0.783715967576314
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 246.55625,
		'latitude': 13.994166666666667,
		'magnitude': 4.57,
		'b_v': 0,
		'letter': 'omega',
		'constell': 'Her',
		'desigNo': '24',
		'bsNo': '6117',
		'serialNo': 937,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5308633702344692,
				'y': 0.8474574220238447,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7544247980317381,
				'y': - 0.47258597359988497,
				'z': 0.4555279592642147
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 350.37666666666667,
		'latitude': 23.836388888888887,
		'magnitude': 4.58,
		'b_v': 0.18,
		'letter': 'tau',
		'constell': 'Peg',
		'desigNo': '62',
		'bsNo': '8880',
		'serialNo': 938,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3244069816156423,
				'y': - 0.8670280794441615,
				'z': 0.3781830505646665
			},
			'orthogVtr': {
				'x': - 0.28541200981435455,
				'y': 0.2914519411960339,
				'z': 0.9130146497328477
			},
			'minZoom': 1.7
		}
	},
	{
		'longitude': 207.98583333333335,
		'latitude': 64.63722222222223,
		'magnitude': 4.58,
		'b_v': 1.57,
		'letter': 'CU',
		'constell': 'Dra',
		'desigNo': '10',
		'bsNo': '5226',
		'main': false,
		'serialNo': 939,
		'letterLabel': {
			'vtr': {
				'x': 0.8225215711680777,
				'y': 0.4277013762291672,
				'z': - 0.3748730421554389
			},
			'orthogVtr': {
				'x': 0.4247100300980072,
				'y': - 0.023530945181207935,
				'z': 0.9050235825397197
			},
			'minZoom': 1.7
		}
	},
	{
		'longitude': 58.05875,
		'latitude': 71.38388888888889,
		'magnitude': 4.59,
		'b_v': 0.06,
		'letter': 'gamma',
		'constell': 'Cam',
		'desigNo': '',
		'bsNo': '1148',
		'serialNo': 940,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9844890186795249,
				'y': - 0.17544620856383883,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.047527000351244825,
				'y': 0.2666903452607427,
				'z': 0.9626097049076113
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 357.45875,
		'latitude': - 28.033333333333335,
		'magnitude': 4.59,
		'b_v': 0,
		'letter': 'delta',
		'constell': 'Scl',
		'desigNo': '',
		'bsNo': '9016',
		'serialNo': 941,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3081629105330258,
				'y': 0.6370254755012751,
				'z': 0.7065650459329195
			},
			'orthogVtr': {
				'x': 0.3570060843102832,
				'y': 0.610993037301777,
				'z': - 0.7065650459329192
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 237.58208333333334,
		'latitude': 26.015833333333333,
		'magnitude': 4.59,
		'b_v': 0.79,
		'letter': 'delta',
		'constell': 'CrB',
		'desigNo': '10',
		'bsNo': '5889',
		'main': true,
		'serialNo': 942,
		'letterLabel': {
			'vtr': {
				'x': - 0.4072997828980131,
				'y': - 0.8786021950697536,
				'z': 0.2493292395003886
			},
			'orthogVtr': {
				'x': - 0.775889367198873,
				'y': 0.18886797397200034,
				'z': - 0.6019340314980075
			},
			'minZoom': 1.7
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.07937592684052275,
				'y': - 0.8839992297878798,
				'z': 0.4607003624620272
			},
			'orthogVtr': {
				'x': - 0.8726951847691404,
				'y': - 0.1617352481931899,
				'z': - 0.46070036246202717
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 294.4425,
		'latitude': - 24.84361111111111,
		'magnitude': 4.59,
		'b_v': - 0.08,
		'constell': 'Sgr',
		'desigNo': '52',
		'bsNo': '7440',
		'serialNo': 943,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7456200115637446,
				'y': - 0.6663713666985411,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.550508596433876,
				'y': 0.6159781865667399,
				'z': 0.5634812853381687
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 10.537083333333333,
		'latitude': - 45.98916666666667,
		'magnitude': 4.59,
		'b_v': 0.95,
		'letter': 'mu',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '180',
		'serialNo': 944,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.45084079534183413,
				'y': 0.5521000718512243,
				'z': - 0.7013758535317677
			},
			'orthogVtr': {
				'x': - 0.5745843596670308,
				'y': - 0.42181124417043797,
				'z': - 0.7013758535317679
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 238.32041666666666,
		'latitude': 42.40333333333333,
		'magnitude': 4.6,
		'b_v': 0.56,
		'letter': 'chi',
		'constell': 'Her',
		'desigNo': '1',
		'bsNo': '5914',
		'serialNo': 945,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.31326156681693684,
				'y': - 0.544740541418822,
				'z': 0.7778977653201781
			},
			'orthogVtr': {
				'x': - 0.8668817138910933,
				'y': - 0.498513885585187,
				'z': 0
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 164.38416666666666,
		'latitude': - 37.23222222222223,
		'magnitude': 4.6,
		'b_v': 1.01,
		'letter': 'iota',
		'constell': 'Ant',
		'desigNo': '',
		'bsNo': '4273',
		'serialNo': 946,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6194410398038357,
				'y': 0.7850431823834553,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.16825290451735528,
				'y': - 0.13276053657050715,
				'z': 0.9767628166811966
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 151.49416666666667,
		'latitude': - 13.15,
		'magnitude': 4.6,
		'b_v': - 0.09,
		'letter': 'upsilon^2',
		'constell': 'Hya',
		'desigNo': '40',
		'bsNo': '3970',
		'serialNo': 947,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.1359056454043716,
				'y': 0.7678010014617492,
				'z': - 0.6261080399592042
			},
			'orthogVtr': {
				'x': - 0.49926334228780367,
				'y': 0.5989364217895381,
				'z': 0.6261080399592039
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 28.615833333333335,
		'latitude': 3.2733333333333334,
		'magnitude': 4.61,
		'b_v': 0.93,
		'letter': 'xi',
		'constell': 'Psc',
		'desigNo': '111',
		'bsNo': '549',
		'serialNo': 948,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.24265831093263646,
				'y': - 0.9100288332626024,
				'z': 0.33610186962590144
			},
			'orthogVtr': {
				'x': 0.4159418869837016,
				'y': 0.4105936974928371,
				'z': 0.8114216919898052
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 1.5579166666666666,
		'latitude': - 5.609722222222222,
		'magnitude': 4.61,
		'b_v': 1.03,
		'letter': 'BC',
		'constell': 'Psc',
		'desigNo': '33',
		'bsNo': '3',
		'serialNo': 949,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.05010560907064838,
				'y': 0.7055887431830322,
				'z': - 0.7068478997868274
			},
			'orthogVtr': {
				'x': - 0.08818690525065699,
				'y': - 0.7018469322503754,
				'z': - 0.7068478997868275
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 233.78416666666666,
		'latitude': - 10.123333333333333,
		'magnitude': 4.61,
		'b_v': 1,
		'constell': 'Lib',
		'desigNo': '37',
		'bsNo': '5777',
		'serialNo': 950,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.023688466130728114,
				'y': 0.9723026753076255,
				'z': 0.2325217498687114
			},
			'orthogVtr': {
				'x': 0.8131081685038384,
				'y': - 0.154055973250255,
				'z': 0.5613571620797675
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 120.16291666666666,
		'latitude': - 18.448333333333334,
		'magnitude': 4.61,
		'b_v': 0.09,
		'constell': '',
		'desigNo': '',
		'bsNo': '3131',
		'serialNo': 951,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8429418722341776,
				'y': 0.1002991387175664,
				'z': - 0.5285726845069217
			},
			'orthogVtr': {
				'x': - 0.24952862539703724,
				'y': 0.9432920421882972,
				'z': - 0.21894197462272258
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 278.6879166666667,
		'latitude': - 42.29805555555556,
		'magnitude': 4.62,
		'b_v': 0.99,
		'letter': 'theta',
		'constell': 'CrA',
		'desigNo': '',
		'bsNo': '6951',
		'serialNo': 952,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7822326979211549,
				'y': 0.3942265545353675,
				'z': 0.4823872199822091
			},
			'orthogVtr': {
				'x': 0.6128859628051204,
				'y': 0.6258381313041546,
				'z': 0.4823872199822091
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 76.03583333333333,
		'latitude': 21.613611111111112,
		'magnitude': 4.62,
		'b_v': 0.16,
		'letter': 'iota',
		'constell': 'Tau',
		'desigNo': '102',
		'bsNo': '1620',
		'serialNo': 953,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8540567596162112,
				'y': - 0.52017982597738,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4693133953522782,
				'y': 0.7705417581812913,
				'z': 0.43128915572015103
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 284.2725,
		'latitude': 4.2275,
		'magnitude': 4.62,
		'b_v': 0.16,
		'letter': 'theta^1',
		'constell': 'Ser',
		'desigNo': '63',
		'bsNo': '7141',
		'serialNo': 954,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2871975062978919,
				'y': - 0.9578713861350449,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.925780166653347,
				'y': - 0.2775756318556559,
				'z': 0.2566765506064674
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 166.47958333333332,
		'latitude': 7.2411111111111115,
		'magnitude': 4.62,
		'b_v': 0.33,
		'letter': 'chi',
		'constell': 'Leo',
		'desigNo': '63',
		'bsNo': '4310',
		'serialNo': 955,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.12957826024725036,
				'y': 0.9915691980246742,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.22997190579335697,
				'y': 0.03005272805751901,
				'z': 0.9727331371358087
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 359.66333333333336,
		'latitude': 25.238611111111112,
		'magnitude': 4.63,
		'b_v': 1.58,
		'letter': 'psi',
		'constell': 'Peg',
		'desigNo': '84',
		'bsNo': '9064',
		'serialNo': 956,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4263949723531093,
				'y': - 0.9045370791471135,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.004807608554810454,
				'y': - 0.0022662864398503824,
				'z': 0.999985875323125
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 282.8645833333333,
		'latitude': 59.41,
		'magnitude': 4.63,
		'b_v': 1.19,
		'letter': 'omicron',
		'constell': 'Dra',
		'desigNo': '47',
		'bsNo': '7125',
		'main': true,
		'serialNo': 957,
		'letterLabel': {
			'vtr': {
				'x': 0.9914489096625513,
				'y': - 0.13049543872847807,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.06474107164959159,
				'y': - 0.4918751607167479,
				'z': 0.8682553886452627
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9914489096625513,
				'y': - 0.13049543872847807,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.06474107164959159,
				'y': - 0.4918751607167479,
				'z': 0.8682553886452627
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 224.46666666666667,
		'latitude': 65.86305555555555,
		'magnitude': 4.63,
		'b_v': 1.59,
		'letter': 'RR',
		'constell': 'UMi',
		'desigNo': '',
		'bsNo': '5589',
		'main': false,
		'serialNo': 958,
		'letterLabel': {
			'vtr': {
				'x': - 0.6118128920101186,
				'y': - 0.4083019214453886,
				'z': 0.6774765871336211
			},
			'orthogVtr': {
				'x': - 0.7352014734167026,
				'y': - 0.02245589837194059,
				'z': - 0.677476587133621
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 91.24,
		'latitude': 20.136666666666667,
		'magnitude': 4.64,
		'b_v': 0.24,
		'letter': 'chi^2',
		'constell': 'Ori',
		'desigNo': '62',
		'bsNo': '2135',
		'serialNo': 959,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6667745470163815,
				'y': - 0.7042354862420787,
				'z': - 0.24385258532253187
			},
			'orthogVtr': {
				'x': 0.7449824819129285,
				'y': - 0.620916273159571,
				'z': - 0.24385258532253196
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 252.70083333333332,
		'latitude': - 10.8125,
		'magnitude': 4.64,
		'b_v': 0.48,
		'constell': 'Oph',
		'desigNo': '20',
		'bsNo': '6243',
		'serialNo': 960,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.17583711187144935,
				'y': 0.9533254327511648,
				'z': 0.24546268424856757
			},
			'orthogVtr': {
				'x': 0.9400901898210945,
				'y': - 0.23659777184839847,
				'z': 0.2454626842485676
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 180.4425,
		'latitude': 6.516666666666667,
		'magnitude': 4.65,
		'b_v': 0.12,
		'letter': 'pi',
		'constell': 'Vir',
		'desigNo': '8',
		'bsNo': '4589',
		'serialNo': 961,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.07486283904530129,
				'y': - 0.7031536059833695,
				'z': 0.7070859648746125
			},
			'orthogVtr': {
				'x': - 0.08564413316116355,
				'y': - 0.701922018982459,
				'z': - 0.7070859648746125
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 68.71083333333333,
		'latitude': 14.88,
		'magnitude': 4.65,
		'b_v': 0.26,
		'letter': 'rho',
		'constell': 'Tau',
		'desigNo': '86',
		'bsNo': '1444',
		'serialNo': 962,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8973871648825921,
				'y': - 0.18251339901529756,
				'z': - 0.40172768822159416
			},
			'orthogVtr': {
				'x': 0.26751772189483985,
				'y': - 0.9490758435204231,
				'z': - 0.16640105684217488
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 76.3925,
		'latitude': 15.426944444444445,
		'magnitude': 4.65,
		'b_v': - 0.06,
		'letter': 'v1032',
		'constell': 'Ori',
		'desigNo': '11',
		'bsNo': '1638',
		'serialNo': 963,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9679062683009965,
				'y': - 0.04538144274010353,
				'z': - 0.24718005671669024
			},
			'orthogVtr': {
				'x': 0.1082706534209297,
				'y': - 0.962901596825625,
				'z': - 0.24718005671669033
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 41.12083333333333,
		'latitude': 27.780555555555555,
		'magnitude': 4.65,
		'b_v': - 0.12,
		'constell': 'Ari',
		'desigNo': '35',
		'bsNo': '801',
		'serialNo': 964,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5730822959389257,
				'y': 0.8194978231095977,
				'z': 9.960022122602786e-17
			},
			'orthogVtr': {
				'x': - 0.47682319664328116,
				'y': - 0.33344680679246214,
				'z': - 0.8132975262367353
			},
			'minZoom': 1.9
		}
	},
	{
		'longitude': 300.4554166666667,
		'latitude': 27.802777777777777,
		'magnitude': 4.66,
		'b_v': 0.18,
		'letter': 'NT',
		'constell': 'Vul',
		'desigNo': '15',
		'bsNo': '7653',
		'serialNo': 965,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5284194156433573,
				'y': 0.5497226671395228,
				'z': - 0.6469759735910927
			},
			'orthogVtr': {
				'x': 0.7209379397795798,
				'y': - 0.6929996298602005,
				'z': - 1.1102230246251565e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 271.53458333333333,
		'latitude': - 29.57777777777778,
		'magnitude': 4.66,
		'b_v': 0.77,
		'letter': 'W',
		'constell': 'Sgr',
		'desigNo': '',
		'bsNo': '6742',
		'serialNo': 966,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.34440179124060566,
				'y': 0.8203413676004565,
				'z': 0.45653854907737546
			},
			'orthogVtr': {
				'x': 0.9385334087205566,
				'y': - 0.28878113578828424,
				'z': - 0.18910445877398374
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 27.61125,
		'latitude': - 10.600555555555555,
		'magnitude': 4.66,
		'b_v': 0.33,
		'letter': 'chi',
		'constell': 'Cet',
		'desigNo': '53',
		'bsNo': '531',
		'serialNo': 967,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.20665003138543564,
				'y': - 0.9784149245225149,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4457269484942173,
				'y': - 0.09414154014526672,
				'z': 0.8902049526963497
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 18.09958333333333,
		'latitude': 21.127222222222223,
		'magnitude': 4.66,
		'b_v': 1.02,
		'letter': 'chi',
		'constell': 'Psc',
		'desigNo': '84',
		'bsNo': '351',
		'serialNo': 968,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4506646190760402,
				'y': - 0.8140963522880597,
				'z': 0.36626292510206787
			},
			'orthogVtr': {
				'x': 0.1038987642774731,
				'y': 0.455335166675123,
				'z': 0.8842369211758532
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 190.03791666666666,
		'latitude': - 8.091666666666667,
		'magnitude': 4.66,
		'b_v': 1.24,
		'letter': 'chi',
		'constell': 'Vir',
		'desigNo': '26',
		'bsNo': '4813',
		'serialNo': 969,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.1429010081258245,
				'y': 0.9897369862123083,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.17079351923206004,
				'y': 0.024659648391055812,
				'z': 0.9849982109270846
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 100.48541666666667,
		'latitude': 9.878333333333334,
		'magnitude': 4.66,
		'b_v': - 0.23,
		'letter': 'S',
		'constell': 'Mon',
		'desigNo': '15',
		'bsNo': '2456',
		'serialNo': 970,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9065773323805886,
				'y': - 0.4112177156727425,
				'z': 0.09496067991851795
			},
			'orthogVtr': {
				'x': 0.38206497317836896,
				'y': - 0.8952476392383424,
				'z': - 0.2292553613514563
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 131.07416666666666,
		'latitude': 21.404444444444444,
		'magnitude': 4.66,
		'b_v': 0.01,
		'letter': 'gamma',
		'constell': 'Cnc',
		'desigNo': '43',
		'bsNo': '3449',
		'serialNo': 971,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2426840498946436,
				'y': 0.9310206139381968,
				'z': 0.27258956023457215
			},
			'orthogVtr': {
				'x': - 0.7529312613119554,
				'y': 0.0035832762203150403,
				'z': 0.6580894132796217
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 270.20916666666665,
		'latitude': 16.75111111111111,
		'magnitude': 4.67,
		'b_v': 1.25,
		'constell': 'Her',
		'desigNo': '93',
		'bsNo': '6713',
		'serialNo': 972,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6988429459254254,
				'y': - 0.6856227319051464,
				'z': 0.20381365613029137
			},
			'orthogVtr': {
				'x': - 0.7152666054164396,
				'y': - 0.668471148779696,
				'z': 0.2038136561302914
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 315.59,
		'latitude': - 32.18833333333333,
		'magnitude': 4.67,
		'b_v': 0.89,
		'letter': 'gamma',
		'constell': 'Mic',
		'desigNo': '',
		'bsNo': '8039',
		'serialNo': 973,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6611135972396908,
				'y': - 0.7502858199011868,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4443430962176988,
				'y': 0.39153247330169916,
				'z': 0.8057676682480648
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 277.54875,
		'latitude': - 14.553333333333335,
		'magnitude': 4.67,
		'b_v': 0.08,
		'letter': 'gamma',
		'constell': 'Sct',
		'desigNo': '',
		'bsNo': '6930',
		'serialNo': 974,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8922663558795279,
				'y': - 0.4515094131526691,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4332348744190035,
				'y': 0.8561524773948866,
				'z': 0.2816211622690112
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 293.0808333333333,
		'latitude': 69.69083333333333,
		'magnitude': 4.67,
		'b_v': 0.79,
		'letter': 'sigma',
		'constell': 'Dra',
		'desigNo': '61',
		'bsNo': '7462',
		'main': false,
		'serialNo': 975,
		'letterLabel': {
			'vtr': {
				'x': 0.667361306814926,
				'y': - 0.32497062121532233,
				'z': 0.6700917709636509
			},
			'orthogVtr': {
				'x': - 0.7321983617668536,
				'y': - 0.12191217130678052,
				'z': 0.6700917709636511
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 28.845416666666665,
		'latitude': - 67.56166666666667,
		'magnitude': 4.68,
		'b_v': 0.93,
		'letter': 'eta^2',
		'constell': 'Hyi',
		'desigNo': '',
		'bsNo': '570',
		'serialNo': 976,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3019962623960023,
				'y': - 0.29015230269838976,
				'z': 0.9080803371605769
			},
			'orthogVtr': {
				'x': 0.8927604873441475,
				'y': 0.24798794516642486,
				'z': 0.37613919137624385
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 159.92541666666668,
		'latitude': 31.884722222222223,
		'magnitude': 4.68,
		'b_v': 0.82,
		'constell': 'LMi',
		'desigNo': '37',
		'bsNo': '4166',
		'serialNo': 977,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.013181402186625585,
				'y': - 0.4677363913005479,
				'z': - 0.8837697205095542
			},
			'orthogVtr': {
				'x': 0.6031404283438676,
				'y': 0.7086711613784059,
				'z': - 0.3660694042497376
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 144.84166666666667,
		'latitude': 4.569444444444445,
		'magnitude': 4.68,
		'b_v': 1.31,
		'constell': '',
		'desigNo': '',
		'bsNo': '3834',
		'serialNo': 978,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5712844757724065,
				'y': - 0.05584619943999025,
				'z': - 0.818849955577672
			},
			'orthogVtr': {
				'x': 0.09729173845087866,
				'y': 0.9952559055987591,
				'z': - 1.3877787807814457e-16
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 324.67041666666665,
		'latitude': - 7.775,
		'magnitude': 4.68,
		'b_v': 0.18,
		'letter': 'xi',
		'constell': 'Aqr',
		'desigNo': '23',
		'bsNo': '8264',
		'serialNo': 979,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.1650638588827344,
				'y': - 0.9862828815764474,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.565103402706585,
				'y': 0.0945754509795603,
				'z': 0.8195813738253522
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 245.75458333333333,
		'latitude': - 78.7363888888889,
		'magnitude': 4.68,
		'b_v': 1.68,
		'letter': 'delta^1',
		'constell': 'Aps',
		'desigNo': '',
		'bsNo': '6020',
		'serialNo': 980,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9152498569109856,
				'y': 0.1432342416457681,
				'z': 0.3765656004530715
			},
			'orthogVtr': {
				'x': 0.39482180880368445,
				'y': 0.13279739334632576,
				'z': 0.9091097797369734
			},
			'minZoom': 1.5
		}
	},
	{
		'longitude': 31.31875,
		'latitude': - 29.21333333333333,
		'magnitude': 4.68,
		'b_v': - 0.16,
		'letter': 'nu',
		'constell': 'For',
		'desigNo': '',
		'bsNo': '612',
		'serialNo': 981,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.14111630726880353,
				'y': - 0.5497449937012788,
				'z': 0.8233265632318671
			},
			'orthogVtr': {
				'x': 0.651245969385579,
				'y': 0.6779197302474822,
				'z': 0.34103302875266905
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 150.28416666666666,
		'latitude': 7.959722222222222,
		'magnitude': 4.68,
		'b_v': 1.59,
		'letter': 'pi',
		'constell': 'Leo',
		'desigNo': '29',
		'bsNo': '3950',
		'serialNo': 982,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3323294925005793,
				'y': - 0.8822725859119438,
				'z': 0.3333949498156191
			},
			'orthogVtr': {
				'x': 0.38696036150104246,
				'y': - 0.449910240515096,
				'z': - 0.8048866094715649
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 80.09375,
		'latitude': 40.11277777777778,
		'magnitude': 4.69,
		'b_v': 0.63,
		'letter': 'lambda',
		'constell': 'Aur',
		'desigNo': '15',
		'bsNo': '1729',
		'serialNo': 983,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5862238571359848,
				'y': 0.6634220248747371,
				'z': 0.46498688824063883
			},
			'orthogVtr': {
				'x': - 0.7993941429447786,
				'y': - 0.3804683928920648,
				'z': - 0.4649868882406387
			},
			'minZoom': 0.6
		}
	},
	{
		'longitude': 354.0029166666667,
		'latitude': - 42.518055555555556,
		'magnitude': 4.69,
		'b_v': 0.08,
		'letter': 'iota',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '8949',
		'serialNo': 984,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.05661652975446579,
				'y': 0.05219799138921392,
				'z': 0.9970305603408018
			},
			'orthogVtr': {
				'x': 0.6778353024870475,
				'y': 0.735213780272305,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 331.1716666666667,
		'latitude': - 56.713055555555556,
		'magnitude': 4.69,
		'b_v': 1.06,
		'letter': 'epsilon',
		'constell': 'Ind',
		'desigNo': '',
		'bsNo': '8387',
		'serialNo': 985,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.706247270292616,
				'y': 0.19034680440948215,
				'z': - 0.6818965370606652
			},
			'orthogVtr': {
				'x': - 0.5196460960909461,
				'y': - 0.5147669837529522,
				'z': - 0.6818965370606654
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 317.79791666666665,
		'latitude': 10.202777777777778,
		'magnitude': 4.7,
		'b_v': 0.26,
		'letter': 'gamma',
		'constell': 'Equ',
		'desigNo': '5',
		'bsNo': '8097',
		'serialNo': 986,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.02773103120549278,
				'y': - 0.957493718045821,
				'z': 0.2871180415979981
			},
			'orthogVtr': {
				'x': - 0.6838811457853687,
				'y': 0.22766175171950742,
				'z': 0.6931642700278893
			},
			'minZoom': 1.9
		}
	},
	{
		'longitude': 280.80791666666664,
		'latitude': - 9.034444444444444,
		'magnitude': 4.7,
		'b_v': 0.36,
		'letter': 'delta',
		'constell': 'Sct',
		'desigNo': '',
		'bsNo': '7020',
		'serialNo': 987,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7398950565219089,
				'y': - 0.6273769556169206,
				'z': - 0.24280333789980327
			},
			'orthogVtr': {
				'x': - 0.6467300065630713,
				'y': - 0.7627190168147968,
				'z': - 4.163336342344337e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 175.27166666666668,
		'latitude': - 34.84166666666667,
		'magnitude': 4.7,
		'b_v': - 0.07,
		'letter': 'omicron',
		'constell': 'Hya',
		'desigNo': '',
		'bsNo': '4494',
		'serialNo': 988,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5726225491287933,
				'y': - 0.8198191362911961,
				'z': 1.2218409246150445e-16
			},
			'orthogVtr': {
				'x': 0.05546421155875754,
				'y': 0.03874032308135007,
				'z': - 0.9977088295708915
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 174.39291666666668,
		'latitude': - 9.899166666666666,
		'magnitude': 4.7,
		'b_v': - 0.07,
		'letter': 'theta',
		'constell': 'Crt',
		'desigNo': '21',
		'bsNo': '4468',
		'serialNo': 989,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.1727166842888564,
				'y': 0.9849715462734258,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.09480476574763323,
				'y': - 0.016624200827591695,
				'z': 0.9953570677592943
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 343.5525,
		'latitude': 84.43972222222223,
		'magnitude': 4.7,
		'b_v': 1.42,
		'constell': '',
		'desigNo': '',
		'bsNo': '8748',
		'serialNo': 990,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.002550340470289884,
				'y': - 0.02731513176539302,
				'z': 0.9996236188386731
			},
			'orthogVtr': {
				'x': - 0.9956695646899125,
				'y': 0.09296299236900718,
				'z': 6.158268339717665e-17
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 45.16375,
		'latitude': 8.976111111111111,
		'magnitude': 4.71,
		'b_v': - 0.11,
		'letter': 'lambda',
		'constell': 'Cet',
		'desigNo': '91',
		'bsNo': '896',
		'serialNo': 991,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.21860764780543554,
				'y': - 0.9758128387764606,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6834988066823171,
				'y': 0.15312164430424366,
				'z': 0.7137108261119578
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 52.42208333333333,
		'latitude': - 62.87638888888889,
		'magnitude': 4.71,
		'b_v': 0.41,
		'letter': 'kappa',
		'constell': 'Ret',
		'desigNo': '',
		'bsNo': '1083',
		'serialNo': 992,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4648121726254695,
				'y': - 0.20452455087644517,
				'z': 0.8614634944488242
			},
			'orthogVtr': {
				'x': 0.840623129853671,
				'y': 0.4074619031331716,
				'z': - 0.35682986289002233
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 73.38125,
		'latitude': 14.278333333333334,
		'magnitude': 4.71,
		'b_v': 1.77,
		'letter': 'omicron^1',
		'constell': 'Ori',
		'desigNo': '4',
		'bsNo': '1556',
		'serialNo': 993,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.38654039908260657,
				'y': 0.8562100001066519,
				'z': 0.34276953714475
			},
			'orthogVtr': {
				'x': - 0.8796390859372201,
				'y': 0.4539568453321069,
				'z': - 0.14197979105370376
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 83.46708333333333,
		'latitude': 32.20333333333333,
		'magnitude': 4.71,
		'b_v': 0.28,
		'letter': 'chi',
		'constell': 'Aur',
		'desigNo': '25',
		'bsNo': '1843',
		'serialNo': 994,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8015176961201553,
				'y': 0.4592717151650815,
				'z': 0.38293455636121787
			},
			'orthogVtr': {
				'x': - 0.590170507096112,
				'y': 0.7106756630829253,
				'z': 0.3829345563612178
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 176.41291666666666,
		'latitude': - 18.448055555555555,
		'magnitude': 4.71,
		'b_v': 0.96,
		'letter': 'zeta',
		'constell': 'Crt',
		'desigNo': '27',
		'bsNo': '4514',
		'serialNo': 995,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.27133213720297056,
				'y': - 0.883429745178756,
				'z': 0.3820088436859372
			},
			'orthogVtr': {
				'x': 0.1733165586141244,
				'y': - 0.3455641620476483,
				'z': - 0.922250931373053
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 319.74875,
		'latitude': - 32.098333333333336,
		'magnitude': 4.71,
		'b_v': 0.07,
		'letter': 'epsilon',
		'constell': 'Mic',
		'desigNo': '',
		'bsNo': '8135',
		'serialNo': 996,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4247781233565361,
				'y': 0.8467551945868245,
				'z': 0.3202642445823899
			},
			'orthogVtr': {
				'x': 0.6336683620780934,
				'y': - 0.02544364300896912,
				'z': - 0.7731862828139795
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 140.56708333333333,
		'latitude': - 26.040555555555557,
		'magnitude': 4.71,
		'b_v': 1.63,
		'letter': 'theta',
		'constell': 'Pyx',
		'desigNo': '',
		'bsNo': '3718',
		'serialNo': 997,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5346164103641036,
				'y': 0.8450948430616533,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4822902939183793,
				'y': - 0.3051022116689,
				'z': 0.8211630245127148
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 76.45333333333333,
		'latitude': - 57.44916666666666,
		'magnitude': 4.71,
		'b_v': 0.53,
		'letter': 'zeta',
		'constell': 'Dor',
		'desigNo': '',
		'bsNo': '1674',
		'serialNo': 998,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.98900618547343,
				'y': - 0.1478741528979811,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.07734984696492099,
				'y': - 0.5173282523992366,
				'z': 0.8522842720853501
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 209.73333333333332,
		'latitude': - 63.77166666666667,
		'magnitude': 4.71,
		'b_v': 1.08,
		'constell': '',
		'desigNo': '',
		'bsNo': '5241',
		'serialNo': 999,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5891498744314146,
				'y': - 0.42062426900449956,
				'z': - 0.6899113347248899
			},
			'orthogVtr': {
				'x': - 0.7110750759150423,
				'y': 0.13562664425008042,
				'z': - 0.6899113347248902
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 80.66416666666667,
		'latitude': - 0.3663888888888889,
		'magnitude': 4.72,
		'b_v': - 0.17,
		'constell': 'Ori',
		'desigNo': '22',
		'bsNo': '1765',
		'serialNo': 1000,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8958423794534799,
				'y': - 0.41829491725167695,
				'z': 0.14998597726634416
			},
			'orthogVtr': {
				'x': 0.4137050415236115,
				'y': 0.9082887595182595,
				'z': 0.06212622594950247
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 21.798333333333332,
		'latitude': 68.22055555555556,
		'magnitude': 4.72,
		'b_v': 1.05,
		'letter': 'psi',
		'constell': 'Cas',
		'desigNo': '36',
		'bsNo': '399',
		'main': false,
		'serialNo': 1001,
		'letterLabel': {
			'vtr': {
				'x': 0.9375606936394703,
				'y': - 0.3478217154553111,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.047922992319767634,
				'y': 0.12917742603213958,
				'z': 0.990462810715693
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 92.66,
		'latitude': - 54.973055555555554,
		'magnitude': 4.72,
		'b_v': - 0.23,
		'letter': 'delta',
		'constell': 'Pic',
		'desigNo': '',
		'bsNo': '2212',
		'serialNo': 1002,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3997023850536327,
				'y': - 0.5169784480018439,
				'z': 0.7569486691209928
			},
			'orthogVtr': {
				'x': 0.9162578632449915,
				'y': - 0.24932949439625754,
				'z': 0.3135384047701797
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 199.58125,
		'latitude': 40.48083333333334,
		'magnitude': 4.72,
		'b_v': 0.31,
		'letter': 'AO',
		'constell': 'CVn',
		'desigNo': '20',
		'bsNo': '5017',
		'serialNo': 1003,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6713739942954082,
				'y': 0.7411187217874269,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.18892430554754938,
				'y': - 0.17114513762253228,
				'z': 0.9669627441848734
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 241.93333333333334,
		'latitude': - 45.219166666666666,
		'magnitude': 4.73,
		'b_v': 0.23,
		'letter': 'delta',
		'constell': 'Nor',
		'desigNo': '',
		'bsNo': '5980',
		'serialNo': 1004,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.262962633407731,
				'y': - 0.5631942931230762,
				'z': - 0.7833663521143028
			},
			'orthogVtr': {
				'x': - 0.9060976517115058,
				'y': 0.42306860621286346,
				'z': - 1.3877787807814457e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 242.40291666666667,
		'latitude': 36.4475,
		'magnitude': 4.73,
		'b_v': 1.02,
		'letter': 'tau',
		'constell': 'CrB',
		'desigNo': '16',
		'bsNo': '6018',
		'main': false,
		'serialNo': 1005,
		'letterLabel': {
			'vtr': {
				'x': 0.8471409597493222,
				'y': 0.5313682285524769,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.37880311655085186,
				'y': - 0.6039119737834148,
				'z': 0.7012834853412576
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 313.39916666666664,
		'latitude': - 8.916666666666666,
		'magnitude': 4.73,
		'b_v': 0.33,
		'letter': 'mu',
		'constell': 'Aqr',
		'desigNo': '6',
		'bsNo': '7990',
		'serialNo': 1006,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7317151429874054,
				'y': 0.22544692443579842,
				'z': - 0.6432469461920206
			},
			'orthogVtr': {
				'x': 0.062124810211535486,
				'y': - 0.9618468573081349,
				'z': - 0.2664416090678119
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 354.69666666666666,
		'latitude': - 45.39555555555555,
		'magnitude': 4.74,
		'b_v': 0.08,
		'constell': '',
		'desigNo': '',
		'bsNo': '8959',
		'serialNo': 1007,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.713475936005714,
				'y': - 0.7006797333595217,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.04547696621855925,
				'y': 0.04630749184640431,
				'z': 0.9978915080019728
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 52.87166666666667,
		'latitude': - 5.016111111111111,
		'magnitude': 4.74,
		'b_v': - 0.09,
		'constell': 'Eri',
		'desigNo': '17',
		'bsNo': '1070',
		'serialNo': 1008,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6575145967932067,
				'y': 0.618932011065487,
				'z': 0.42964836864847855
			},
			'orthogVtr': {
				'x': - 0.4540089684855953,
				'y': 0.7805627046255458,
				'z': - 0.42964836864847855
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 293.10583333333335,
		'latitude': 34.49111111111111,
		'magnitude': 4.74,
		'b_v': - 0.15,
		'constell': 'Cyg',
		'desigNo': '8',
		'bsNo': '7426',
		'main': false,
		'serialNo': 1009,
		'letterLabel': {
			'vtr': {
				'x': - 0.37599807877249236,
				'y': - 0.6582828559516147,
				'z': 0.6521419525836231
			},
			'orthogVtr': {
				'x': - 0.8683360618301317,
				'y': 0.4959762935114318,
				'z': 0
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 199.83083333333335,
		'latitude': - 18.408055555555553,
		'magnitude': 4.74,
		'b_v': 0.71,
		'constell': 'Vir',
		'desigNo': '61',
		'bsNo': '5019',
		'serialNo': 1010,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.40799260443442503,
				'y': 0.26158290138206075,
				'z': - 0.8747093348257797
			},
			'orthogVtr': {
				'x': - 0.19201807413186073,
				'y': 0.9120613110144407,
				'z': 0.36231646961918695
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 136.02458333333334,
		'latitude': 67.55972222222222,
		'magnitude': 4.74,
		'b_v': 1.54,
		'letter': 'rho',
		'constell': 'UMa',
		'desigNo': '8',
		'bsNo': '3576',
		'serialNo': 1011,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9585604420198367,
				'y': 0.28488923987180576,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.07550912582523046,
				'y': 0.254063863767315,
				'z': 0.9642354095576103
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 38.229166666666664,
		'latitude': - 15.168888888888889,
		'magnitude': 4.74,
		'b_v': 0.45,
		'letter': 'sigma',
		'constell': 'Cet',
		'desigNo': '76',
		'bsNo': '740',
		'serialNo': 1012,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.32624281836065966,
				'y': - 0.945286000884438,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5645704409307389,
				'y': - 0.19484796309268693,
				'z': 0.8020564122964806
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 315.10541666666666,
		'latitude': 47.59,
		'magnitude': 4.74,
		'b_v': - 0.08,
		'letter': 'v832',
		'constell': 'Cyg',
		'desigNo': '59',
		'bsNo': '8047',
		'main': false,
		'serialNo': 1013,
		'letterLabel': {
			'vtr': {
				'x': - 0.41079523627192316,
				'y': 0.6667407425178533,
				'z': - 0.6218553337578094
			},
			'orthogVtr': {
				'x': 0.7765189207833665,
				'y': - 0.10155938923801669,
				'z': - 0.6218553337578098
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 20.108333333333334,
		'latitude': 27.355555555555558,
		'magnitude': 4.74,
		'b_v': 0.03,
		'letter': 'upsilon',
		'constell': 'Psc',
		'desigNo': '90',
		'bsNo': '383',
		'serialNo': 1014,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.48255787963590735,
				'y': - 0.8758640835205523,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.26744532527177556,
				'y': 0.14734917381579693,
				'z': 0.9522401057328326
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 235.73958333333334,
		'latitude': - 19.734444444444446,
		'magnitude': 4.75,
		'b_v': 1.57,
		'letter': 'kappa',
		'constell': 'Lib',
		'desigNo': '43',
		'bsNo': '5838',
		'serialNo': 1015,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.08391430952329726,
				'y': - 0.891940761227866,
				'z': - 0.4442972733626478
			},
			'orthogVtr': {
				'x': - 0.8439036243174471,
				'y': 0.3007101690106171,
				'z': - 0.4442972733626479
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 214.19625,
		'latitude': 51.286944444444444,
		'magnitude': 4.75,
		'b_v': 0.24,
		'letter': 'iota',
		'constell': 'Boo',
		'desigNo': '21',
		'bsNo': '5350',
		'serialNo': 1016,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.45201721747850476,
				'y': - 0.5978780604199677,
				'z': 0.6619835798352159
			},
			'orthogVtr': {
				'x': - 0.7266946743817617,
				'y': - 0.18355541466744613,
				'z': - 0.6619835798352156
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 95.19291666666666,
		'latitude': 69.31083333333333,
		'magnitude': 4.76,
		'b_v': 0.03,
		'constell': '',
		'desigNo': '',
		'bsNo': '2209',
		'serialNo': 1017,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6981949740786285,
				'y': 0.27280441069041067,
				'z': 0.661892386781417
			},
			'orthogVtr': {
				'x': - 0.7151931640431548,
				'y': 0.22449322133806168,
				'z': 0.661892386781417
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 42.958333333333336,
		'latitude': - 20.93277777777778,
		'magnitude': 4.76,
		'b_v': 0.91,
		'letter': 'tau^2',
		'constell': 'Eri',
		'desigNo': '2',
		'bsNo': '850',
		'serialNo': 1018,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3438818411915881,
				'y': - 0.6115412604098729,
				'z': 0.712574603894208
			},
			'orthogVtr': {
				'x': 0.643822944459097,
				'y': 0.7059559000202617,
				'z': 0.29515806513561704
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 324.5975,
		'latitude': 62.16138888888889,
		'magnitude': 4.76,
		'b_v': 0.25,
		'letter': 'v337',
		'constell': 'Cep',
		'desigNo': '9',
		'bsNo': '8279',
		'main': false,
		'serialNo': 1019,
		'letterLabel': {
			'vtr': {
				'x': - 0.8076658664122865,
				'y': 0.4603772574752899,
				'z': - 0.36841366564233397
			},
			'orthogVtr': {
				'x': 0.45032211236428393,
				'y': 0.07826603389032857,
				'z': - 0.8894292681573097
			},
			'minZoom': 2.1
		}
	},
	{
		'longitude': 119.59166666666667,
		'latitude': - 30.3825,
		'magnitude': 4.76,
		'b_v': 0.15,
		'constell': '',
		'desigNo': '',
		'bsNo': '3113',
		'serialNo': 1020,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8825406703612875,
				'y': 0.04982632709380086,
				'z': 0.4675888175380065
			},
			'orthogVtr': {
				'x': 0.19911543804520176,
				'y': - 0.8612280418364678,
				'z': 0.4675888175380067
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 8.06375,
		'latitude': - 48.706944444444446,
		'magnitude': 4.76,
		'b_v': 0.02,
		'letter': 'lambda^1',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '125',
		'serialNo': 1021,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7545840907607547,
				'y': - 0.65620336022514,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.06074399091449037,
				'y': - 0.06985098207614178,
				'z': 0.9957062859451971
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 170.02,
		'latitude': 38.089444444444446,
		'magnitude': 4.76,
		'b_v': 0.11,
		'constell': 'UMa',
		'desigNo': '55',
		'bsNo': '4380',
		'serialNo': 1022,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3648565385347587,
				'y': 0.6133368164092355,
				'z': 0.7004981484096999
			},
			'orthogVtr': {
				'x': - 0.5157894555513329,
				'y': - 0.4932175804010252,
				'z': 0.7004981484096999
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 193.81625,
		'latitude': - 9.63361111111111,
		'magnitude': 4.77,
		'b_v': 1.59,
		'letter': 'psi',
		'constell': 'Vir',
		'desigNo': '40',
		'bsNo': '4902',
		'serialNo': 1023,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.0422405328745241,
				'y': 0.7252117052730079,
				'z': 0.6872290156254259
			},
			'orthogVtr': {
				'x': 0.28575051814680685,
				'y': - 0.6678794213488984,
				'z': 0.6872290156254259
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 264.2129166666667,
		'latitude': 68.74972222222222,
		'magnitude': 4.77,
		'b_v': 0.43,
		'letter': 'omega',
		'constell': 'Dra',
		'desigNo': '28',
		'bsNo': '6596',
		'main': true,
		'serialNo': 1024,
		'letterLabel': {
			'vtr': {
				'x': 0.7165543627524591,
				'y': - 0.22707785125254654,
				'z': 0.6595343013755568
			},
			'orthogVtr': {
				'x': - 0.6965732186012521,
				'y': - 0.2824893917239166,
				'z': 0.6595343013755568
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7165543627524592,
				'y': 0.22707785125254654,
				'z': - 0.6595343013755568
			},
			'orthogVtr': {
				'x': 0.6965732186012521,
				'y': 0.2824893917239167,
				'z': - 0.6595343013755569
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 304.60791666666665,
		'latitude': 38.088055555555556,
		'magnitude': 4.77,
		'b_v': 0.38,
		'letter': 'P',
		'constell': 'Cyg',
		'desigNo': '34',
		'bsNo': '7763',
		'main': false,
		'serialNo': 1025,
		'letterLabel': {
			'vtr': {
				'x': 0.8097435320011567,
				'y': - 0.5867839571616555,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.38011802884110635,
				'y': - 0.5245510063703368,
				'z': 0.7618113453249555
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 199.62208333333334,
		'latitude': 5.378055555555555,
		'magnitude': 4.78,
		'b_v': 1.64,
		'letter': 'sigma',
		'constell': 'Vir',
		'desigNo': '60',
		'bsNo': '5015',
		'serialNo': 1026,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.09944996952639097,
				'y': 0.9950425636932322,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.33267891011186607,
				'y': - 0.033249740945652646,
				'z': 0.9424538171676254
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 13.475833333333334,
		'latitude': - 1.0494444444444446,
		'magnitude': 4.78,
		'b_v': 1.55,
		'constell': 'Cet',
		'desigNo': '20',
		'bsNo': '248',
		'serialNo': 1027,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.018833580882044763,
				'y': - 0.9998226323859444,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.23295479440351782,
				'y': - 0.004388151278181087,
				'z': 0.9724776644698708
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 146.24583333333334,
		'latitude': - 27.85027777777778,
		'magnitude': 4.78,
		'b_v': 0.52,
		'letter': 'theta',
		'constell': 'Ant',
		'desigNo': '',
		'bsNo': '3871',
		'serialNo': 1028,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5363485522190796,
				'y': 0.8439965820620943,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4146325283611758,
				'y': - 0.26349343233844,
				'z': 0.8710057850205858
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 0.6179166666666667,
		'latitude': - 76.96916666666667,
		'magnitude': 4.78,
		'b_v': 1.25,
		'letter': 'theta',
		'constell': 'Oct',
		'desigNo': '',
		'bsNo': '9084',
		'serialNo': 1029,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8998814460868557,
				'y': - 0.20920716884682394,
				'z': 0.3826823009909473
			},
			'orthogVtr': {
				'x': 0.3733365134655649,
				'y': 0.08409223532870287,
				'z': 0.9238768011324877
			},
			'minZoom': 1.6
		}
	},
	{
		'longitude': 122.44166666666666,
		'latitude': 51.45472222222222,
		'magnitude': 4.78,
		'b_v': 0.05,
		'constell': 'Lyn',
		'desigNo': '27',
		'bsNo': '3173',
		'serialNo': 1030,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9195356688126685,
				'y': 0.3930065569188869,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.20667647058689664,
				'y': 0.48357052385817495,
				'z': 0.8505553391527643
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 185.84583333333333,
		'latitude': 25.749166666666667,
		'magnitude': 4.78,
		'b_v': 0.52,
		'constell': 'Com',
		'desigNo': '12',
		'bsNo': '4707',
		'serialNo': 1031,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.24321825119944476,
				'y': - 0.30736782802408913,
				'z': - 0.9199836414737155
			},
			'orthogVtr': {
				'x': 0.3714729647931614,
				'y': 0.846636710199314,
				'z': - 0.38106970145980057
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 3.8779166666666667,
		'latitude': 20.30388888888889,
		'magnitude': 4.79,
		'b_v': 1.57,
		'letter': 'chi',
		'constell': 'Peg',
		'desigNo': '89',
		'bsNo': '45',
		'serialNo': 1032,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.34769944254833673,
				'y': - 0.9376060460830955,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.059470983128006444,
				'y': 0.02205406819611825,
				'z': 0.9979863827937682
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 237.97291666666666,
		'latitude': 35.60388888888889,
		'magnitude': 4.79,
		'b_v': 1,
		'letter': 'kappa',
		'constell': 'CrB',
		'desigNo': '11',
		'bsNo': '5901',
		'main': false,
		'serialNo': 1033,
		'letterLabel': {
			'vtr': {
				'x': - 0.2781313115241524,
				'y': - 0.8125380053065528,
				'z': 0.5122743049210093
			},
			'orthogVtr': {
				'x': - 0.8583265423171906,
				'y': - 0.02916476078271754,
				'z': - 0.5122743049210092
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 199.11416666666668,
		'latitude': - 67.98666666666666,
		'magnitude': 4.79,
		'b_v': - 0.08,
		'letter': 'eta',
		'constell': 'Mus',
		'desigNo': '',
		'bsNo': '4993',
		'serialNo': 1034,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8462896725834099,
				'y': 0.37356830203284547,
				'z': 0.37979009175459205
			},
			'orthogVtr': {
				'x': 0.39795245956080577,
				'y': - 0.030635222206235477,
				'z': 0.9168943903688579
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 332.535,
		'latitude': 72.42750000000001,
		'magnitude': 4.79,
		'b_v': 0.92,
		'constell': 'Cep',
		'desigNo': '24',
		'bsNo': '8468',
		'main': false,
		'serialNo': 1035,
		'letterLabel': {
			'vtr': {
				'x': 0.9627143497528219,
				'y': - 0.27052001918527446,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.03766828870186994,
				'y': - 0.1340521938935907,
				'z': 0.9902581023847207
			},
			'minZoom': 1.5
		}
	},
	{
		'longitude': 49.17125,
		'latitude': - 8.755555555555556,
		'magnitude': 4.8,
		'b_v': 0.23,
		'letter': 'zeta',
		'constell': 'Eri',
		'desigNo': '13',
		'bsNo': '984',
		'serialNo': 1036,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.06672737792212244,
				'y': - 0.9648861764785841,
				'z': 0.254051418961156
			},
			'orthogVtr': {
				'x': 0.7602611138626292,
				'y': 0.21406535355140394,
				'z': 0.6133343811961522
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 214.68416666666667,
		'latitude': 35.42944444444444,
		'magnitude': 4.8,
		'b_v': 1.06,
		'constell': '',
		'desigNo': '',
		'bsNo': '5361',
		'serialNo': 1037,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7106028034579825,
				'y': - 0.3202243568886135,
				'z': - 0.6264982178529561
			},
			'orthogVtr': {
				'x': 0.21469909768980452,
				'y': 0.749269164238229,
				'z': - 0.6264982178529562
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 188.93041666666667,
		'latitude': 22.533055555555556,
		'magnitude': 4.8,
		'b_v': 0.01,
		'constell': 'Com',
		'desigNo': '23',
		'bsNo': '4789',
		'serialNo': 1038,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.13219838592384378,
				'y': - 0.055520785853884654,
				'z': 0.9896671304521019
			},
			'orthogVtr': {
				'x': - 0.38721744825776944,
				'y': - 0.9219884206240021,
				'z': 6.245004513516506e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 336.5425,
		'latitude': 1.4666666666666668,
		'magnitude': 4.8,
		'b_v': - 0.17,
		'letter': 'pi',
		'constell': 'Aqr',
		'desigNo': '52',
		'bsNo': '8539',
		'serialNo': 1039,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.37818062739948377,
				'y': 0.37227728682023264,
				'z': 0.8475783354814465
			},
			'orthogVtr': {
				'x': 0.12644931331968756,
				'y': 0.9277685589161746,
				'z': - 0.3510784417300282
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 320.4683333333333,
		'latitude': - 40.73444444444444,
		'magnitude': 4.8,
		'b_v': 0.03,
		'letter': 'theta^1',
		'constell': 'Mic',
		'desigNo': '',
		'bsNo': '8151',
		'serialNo': 1040,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7449225040342862,
				'y': - 0.6671510046333504,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.32177118236034485,
				'y': 0.3592808722841858,
				'z': 0.8760026033141339
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 221.04791666666668,
		'latitude': 26.454166666666666,
		'magnitude': 4.8,
		'b_v': 1.67,
		'letter': 'W',
		'constell': 'Boo',
		'desigNo': '34',
		'bsNo': '5490',
		'serialNo': 1041,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.32099800370026765,
				'y': - 0.8950611244858515,
				'z': 0.3095575310900481
			},
			'orthogVtr': {
				'x': - 0.6641342911541863,
				'y': - 0.0202872417254317,
				'z': - 0.7473379898923247
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 212.20125,
		'latitude': 77.46527777777779,
		'magnitude': 4.8,
		'b_v': 1.37,
		'constell': 'UMi',
		'desigNo': '4',
		'bsNo': '5321',
		'main': false,
		'serialNo': 1042,
		'letterLabel': {
			'vtr': {
				'x': 0.98275950062067,
				'y': 0.18488851759860916,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.021383244197519552,
				'y': - 0.11366085175081872,
				'z': 0.9932894682049475
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 78.43708333333333,
		'latitude': - 67.16555555555556,
		'magnitude': 4.81,
		'b_v': 1.27,
		'letter': 'theta',
		'constell': 'Dor',
		'desigNo': '',
		'bsNo': '1744',
		'serialNo': 1043,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.351786662711096,
				'y': - 0.38219325536038873,
				'z': 0.8545024631302232
			},
			'orthogVtr': {
				'x': 0.9328426725275609,
				'y': - 0.06727865084169173,
				'z': 0.353946509309754
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 309.82625,
		'latitude': 21.263333333333332,
		'magnitude': 4.81,
		'b_v': - 0.03,
		'constell': 'Vul',
		'desigNo': '29',
		'bsNo': '7891',
		'serialNo': 1044,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7638083812088909,
				'y': - 0.016306855761564487,
				'z': 0.6452370442327571
			},
			'orthogVtr': {
				'x': - 0.24566933509842886,
				'y': 0.931780820772252,
				'z': - 0.26726593466673654
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 312.38375,
		'latitude': 46.17972222222222,
		'magnitude': 4.81,
		'b_v': 0.57,
		'letter': 'v1661',
		'constell': 'Cyg',
		'desigNo': '55',
		'bsNo': '7977',
		'main': false,
		'serialNo': 1045,
		'letterLabel': {
			'vtr': {
				'x': - 0.8396348064339733,
				'y': 0.543151352593901,
				'z': 1.0523638402456448e-16
			},
			'orthogVtr': {
				'x': 0.2777881430418086,
				'y': 0.4294209939801979,
				'z': - 0.8593202880849737
			},
			'minZoom': 1.6
		}
	},
	{
		'longitude': 79.52916666666667,
		'latitude': - 34.87888888888889,
		'magnitude': 4.81,
		'b_v': 0.99,
		'letter': 'omicron',
		'constell': 'Col',
		'desigNo': '',
		'bsNo': '1743',
		'serialNo': 1046,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.20351664052493612,
				'y': - 0.7806077252030773,
				'z': 0.5909590141310318
			},
			'orthogVtr': {
				'x': 0.9676536427987124,
				'y': 0.25228243612741297,
				'z': 2.7755575615628914e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 217.27625,
		'latitude': - 2.3055555555555554,
		'magnitude': 4.81,
		'b_v': 0.69,
		'letter': 'phi',
		'constell': 'Vir',
		'desigNo': '105',
		'bsNo': '5409',
		'serialNo': 1047,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.050532346856862614,
				'y': 0.9987224248614516,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6043951827810484,
				'y': 0.030580575998527027,
				'z': 0.796097538874893
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 157.93375,
		'latitude': 55.890277777777776,
		'magnitude': 4.82,
		'b_v': 0.54,
		'constell': 'UMa',
		'desigNo': '36',
		'bsNo': '4112',
		'serialNo': 1048,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7396412081326174,
				'y': - 0.5594497433778914,
				'z': - 0.37409473113976577
			},
			'orthogVtr': {
				'x': 0.4275982364712594,
				'y': 0.03859569237742452,
				'z': - 0.9031445735299395
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 255.49583333333334,
		'latitude': - 4.2475000000000005,
		'magnitude': 4.82,
		'b_v': 1.48,
		'constell': 'Oph',
		'desigNo': '30',
		'bsNo': '6318',
		'serialNo': 1049,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.28430451469755363,
				'y': 0.9587340313781444,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.9256293120445322,
				'y': 0.27448758856756933,
				'z': 0.2605128411543794
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 245.74,
		'latitude': 0.9891666666666666,
		'magnitude': 4.82,
		'b_v': 0.34,
		'letter': 'sigma',
		'constell': 'Ser',
		'desigNo': '50',
		'bsNo': '6093',
		'serialNo': 1050,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3097401392898358,
				'y': - 0.937710802214597,
				'z': 0.157351509439122
			},
			'orthogVtr': {
				'x': - 0.8574909009128681,
				'y': - 0.3469876480436136,
				'z': - 0.3798801481478063
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 78.65708333333333,
		'latitude': 38.50361111111111,
		'magnitude': 4.82,
		'b_v': 0.19,
		'letter': 'mu',
		'constell': 'Aur',
		'desigNo': '11',
		'bsNo': '1689',
		'serialNo': 1051,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.541631398827562,
				'y': - 0.5963131334199433,
				'z': - 0.5924914131993709
			},
			'orthogVtr': {
				'x': 0.8264050174442834,
				'y': - 0.5067788104858957,
				'z': - 0.24541797893678124
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 155.77,
		'latitude': - 41.73833333333334,
		'magnitude': 4.82,
		'b_v': 1.1,
		'constell': '',
		'desigNo': '',
		'bsNo': '4080',
		'serialNo': 1052,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4698578435480596,
				'y': 0.07568300959138394,
				'z': 0.8794917219141735
			},
			'orthogVtr': {
				'x': 0.562326780304427,
				'y': - 0.7423449313358553,
				'z': 0.3642973992117173
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 335.595,
		'latitude': 12.293888888888889,
		'magnitude': 4.82,
		'b_v': - 0.13,
		'letter': 'IN',
		'constell': 'Peg',
		'desigNo': '31',
		'bsNo': '8520',
		'serialNo': 1053,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.06476856477098364,
				'y': - 0.9344658467693563,
				'z': 0.35011228804361694
			},
			'orthogVtr': {
				'x': - 0.45180023722489476,
				'y': 0.28536998002303204,
				'z': 0.8452458341483754
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 212.79916666666668,
		'latitude': 25.009444444444444,
		'magnitude': 4.82,
		'b_v': 0.54,
		'constell': 'Boo',
		'desigNo': '12',
		'bsNo': '5304',
		'serialNo': 1054,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4852633573073085,
				'y': 0.874368042677018,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.42923212165421004,
				'y': - 0.2382184735164221,
				'z': 0.8712128009939543
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 337.8929166666667,
		'latitude': - 10.587777777777779,
		'magnitude': 4.82,
		'b_v': - 0.05,
		'letter': 'sigma',
		'constell': 'Aqr',
		'desigNo': '57',
		'bsNo': '8573',
		'serialNo': 1055,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.19777178861114855,
				'y': - 0.9802480908573846,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3626246206843161,
				'y': 0.07316200918529564,
				'z': 0.9290590427338441
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 283.5445833333333,
		'latitude': 71.32027777777778,
		'magnitude': 4.82,
		'b_v': 1.15,
		'letter': 'upsilon',
		'constell': 'Dra',
		'desigNo': '52',
		'bsNo': '7180',
		'main': false,
		'serialNo': 1056,
		'letterLabel': {
			'vtr': {
				'x': - 0.02457755283972093,
				'y': - 0.3103986550422095,
				'z': 0.9502887028921253
			},
			'orthogVtr': {
				'x': - 0.996879879725966,
				'y': 0.07893355051905071,
				'z': 6.245004513516506e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 281.695,
		'latitude': 26.681944444444447,
		'magnitude': 4.83,
		'b_v': 1.2,
		'constell': '',
		'desigNo': '',
		'bsNo': '7064',
		'serialNo': 1057,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9820580305520619,
				'y': - 0.03506265277409498,
				'z': - 0.18529067706889274
			},
			'orthogVtr': {
				'x': 0.05252389201022579,
				'y': - 0.8928247194268762,
				'z': 0.4473312655610135
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 125.51833333333333,
		'latitude': - 33.11083333333333,
		'magnitude': 4.83,
		'b_v': 1.42,
		'constell': '',
		'desigNo': '',
		'bsNo': '3282',
		'serialNo': 1058,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5163092862398058,
				'y': 0.8093491359433298,
				'z': - 0.2799619565053935
			},
			'orthogVtr': {
				'x': - 0.7047140300231115,
				'y': - 0.2157628600224209,
				'z': 0.6758879523438261
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 22.17791666666667,
		'latitude': 45.49638888888889,
		'magnitude': 4.83,
		'b_v': 0.42,
		'letter': 'omega',
		'constell': 'And',
		'desigNo': '48',
		'bsNo': '417',
		'serialNo': 1059,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.1780974771834447,
				'y': - 0.1956882322980909,
				'z': - 0.9643585455425492
			},
			'orthogVtr': {
				'x': 0.7395654610851039,
				'y': - 0.6730846371519544,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 50.07041666666667,
		'latitude': 3.4333333333333336,
		'magnitude': 4.84,
		'b_v': 0.68,
		'letter': 'kappa',
		'constell': 'Cet',
		'desigNo': '96',
		'bsNo': '996',
		'serialNo': 1060,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.09306663120006396,
				'y': - 0.9956598827697495,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7621353295923977,
				'y': 0.07123855130770353,
				'z': 0.6434864475609932
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 165.36583333333334,
		'latitude': 3.5233333333333334,
		'magnitude': 4.84,
		'b_v': 1.14,
		'constell': 'Leo',
		'desigNo': '58',
		'bsNo': '4291',
		'serialNo': 1061,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.15497919703573904,
				'y': - 0.9158860467679646,
				'z': 0.3703163483049424
			},
			'orthogVtr': {
				'x': 0.20820012399283563,
				'y': - 0.3967064784621668,
				'z': - 0.8940227504462703
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 251.40791666666667,
		'latitude': 56.75111111111111,
		'magnitude': 4.84,
		'b_v': 0.38,
		'constell': '',
		'desigNo': '',
		'bsNo': '6237',
		'serialNo': 1062,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6169653508965294,
				'y': - 0.5043599736864225,
				'z': 0.6041314200868495
			},
			'orthogVtr': {
				'x': - 0.767330781843329,
				'y': 0.21500860098970948,
				'z': - 0.6041314200868494
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 275.43541666666664,
		'latitude': 3.386388888888889,
		'magnitude': 4.85,
		'b_v': 0.91,
		'constell': 'Oph',
		'desigNo': '74',
		'bsNo': '6866',
		'serialNo': 1063,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2213406305745243,
				'y': 0.9720046825935584,
				'z': - 0.07883668101250801
			},
			'orthogVtr': {
				'x': 0.9706013882137445,
				'y': - 0.2274153093450043,
				'z': - 0.07883668101250804
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 284.96458333333334,
		'latitude': - 52.913888888888884,
		'magnitude': 4.85,
		'b_v': - 0.05,
		'letter': 'lambda',
		'constell': 'Tel',
		'desigNo': '',
		'bsNo': '7134',
		'serialNo': 1064,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9814774223608455,
				'y': - 0.19157784160990693,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.11160630916296567,
				'y': 0.5717731848107982,
				'z': 0.8127850004068342
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 263.1533333333333,
		'latitude': 55.16166666666666,
		'magnitude': 4.86,
		'b_v': 0.28,
		'letter': 'nu^2',
		'constell': 'Dra',
		'desigNo': '25',
		'bsNo': '6555',
		'main': false,
		'serialNo': 1065,
		'letterLabel': {
			'vtr': {
				'x': 0.9386636028731635,
				'y': - 0.13991568123212458,
				'z': 0.3151733535477306
			},
			'orthogVtr': {
				'x': - 0.3380425842416984,
				'y': - 0.5538635356891638,
				'z': 0.7608957846335417
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 266.12,
		'latitude': - 21.690277777777776,
		'magnitude': 4.86,
		'b_v': 0.47,
		'constell': 'Oph',
		'desigNo': '58',
		'bsNo': '6595',
		'serialNo': 1066,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.1554819364615001,
				'y': 0.9139342937829831,
				'z': 0.3748992852508287
			},
			'orthogVtr': {
				'x': 0.9858356812829847,
				'y': - 0.16771407069567465,
				'z': 2.0816681711721685e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 249.80583333333334,
		'latitude': 48.89472222222222,
		'magnitude': 4.86,
		'b_v': 1.56,
		'constell': 'Her',
		'desigNo': '42',
		'bsNo': '6200',
		'serialNo': 1067,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9575106626021771,
				'y': 0.2883978692763517,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.17795023330750034,
				'y': - 0.5908131229679942,
				'z': 0.7869393675465803
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 159.13291666666666,
		'latitude': 75.62194444444444,
		'magnitude': 4.86,
		'b_v': 0.96,
		'constell': '',
		'desigNo': '',
		'bsNo': '4126',
		'serialNo': 1068,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.39119170475606496,
				'y': 0.009673549757734545,
				'z': - 0.9202583727221004
			},
			'orthogVtr': {
				'x': 0.8905787119746505,
				'y': 0.248130405165599,
				'z': 0.38118349886888897
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 296.84541666666667,
		'latitude': - 19.717777777777776,
		'magnitude': 4.87,
		'b_v': 1.06,
		'constell': 'Sgr',
		'desigNo': '56',
		'bsNo': '7515',
		'serialNo': 1069,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6578937991026954,
				'y': - 0.5221396855293073,
				'z': - 0.5427208286933334
			},
			'orthogVtr': {
				'x': - 0.6216591377121607,
				'y': - 0.7832878886456582,
				'z': - 8.326672684688674e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 48.977916666666665,
		'latitude': 21.108055555555556,
		'magnitude': 4.87,
		'b_v': - 0.01,
		'letter': 'zeta',
		'constell': 'Ari',
		'desigNo': '58',
		'bsNo': '972',
		'serialNo': 1070,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3664957638786829,
				'y': 0.65951776803183,
				'z': 0.6562904606264621
			},
			'orthogVtr': {
				'x': - 0.7005401209054662,
				'y': 0.6598061502783379,
				'z': - 0.2718444096475663
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 20.844583333333333,
		'latitude': 45.62,
		'magnitude': 4.87,
		'b_v': 1.08,
		'letter': 'xi',
		'constell': 'And',
		'desigNo': '46',
		'bsNo': '390',
		'serialNo': 1071,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.737935638910394,
				'y': - 0.6748710934881628,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.16795883518012028,
				'y': 0.18365405118875724,
				'z': 0.9685355022749009
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 39.19875,
		'latitude': 5.6688888888888895,
		'magnitude': 4.87,
		'b_v': 0.88,
		'letter': 'nu',
		'constell': 'Cet',
		'desigNo': '78',
		'bsNo': '754',
		'serialNo': 1072,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5309503901170178,
				'y': - 0.6448742327520507,
				'z': 0.5497534967301624
			},
			'orthogVtr': {
				'x': 0.3512708988981697,
				'y': 0.7578785182469756,
				'z': 0.5497534967301625
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 289.6641666666667,
		'latitude': - 18.92027777777778,
		'magnitude': 4.88,
		'b_v': 1.01,
		'constell': 'Sgr',
		'desigNo': '43',
		'bsNo': '7304',
		'serialNo': 1073,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6240560749846261,
				'y': - 0.6356756974264148,
				'z': - 0.4543901660205948
			},
			'orthogVtr': {
				'x': - 0.713598697758549,
				'y': - 0.7005547077547212,
				'z': - 8.326672684688674e-17
			},
			'minZoom': 2.1
		}
	},
	{
		'longitude': 294.1275,
		'latitude': - 48.05972222222222,
		'magnitude': 4.88,
		'b_v': 1.1,
		'letter': 'iota',
		'constell': 'Tel',
		'desigNo': '',
		'bsNo': '7424',
		'serialNo': 1074,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9386882553649968,
				'y': - 0.34476710869776783,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.210296490278575,
				'y': 0.5725686719785854,
				'z': 0.7924269695342231
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 281.11833333333334,
		'latitude': - 8.256666666666666,
		'magnitude': 4.88,
		'b_v': 1.11,
		'letter': 'epsilon',
		'constell': 'Sct',
		'desigNo': '',
		'bsNo': '7032',
		'serialNo': 1075,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9469498123751966,
				'y': - 0.23366140948731967,
				'z': - 0.22065447776779698
			},
			'orthogVtr': {
				'x': - 0.2585870027358512,
				'y': - 0.9616543835930982,
				'z': - 0.09139807728977423
			},
			'minZoom': 2.1
		}
	},
	{
		'longitude': 190.6925,
		'latitude': 10.139444444444443,
		'magnitude': 4.88,
		'b_v': 0.08,
		'letter': 'rho',
		'constell': 'Vir',
		'desigNo': '30',
		'bsNo': '4828',
		'serialNo': 1076,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.17905621243975878,
				'y': 0.9838388449267126,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.17968862002056857,
				'y': - 0.032702880034998744,
				'z': 0.9831798011922946
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 36.69916666666666,
		'latitude': - 12.212222222222222,
		'magnitude': 4.88,
		'b_v': - 0.03,
		'letter': 'rho',
		'constell': 'Cet',
		'desigNo': '72',
		'bsNo': '708',
		'serialNo': 1077,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5639064334588817,
				'y': - 0.15221899613639503,
				'z': 0.8116889253395738
			},
			'orthogVtr': {
				'x': 0.2606088188035454,
				'y': 0.9654444797925051,
				'z': 2.7755575615628914e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 359.89208333333335,
		'latitude': - 3.458888888888889,
		'magnitude': 4.88,
		'b_v': 0.93,
		'constell': 'Psc',
		'desigNo': '27',
		'bsNo': '9067',
		'serialNo': 1078,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.05645807130746715,
				'y': 0.922153129592032,
				'z': - 0.3826827560367232
			},
			'orthogVtr': {
				'x': - 0.021354433902079705,
				'y': - 0.3820911076953289,
				'z': - 0.9238778997101719
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 72.77291666666666,
		'latitude': 37.5175,
		'magnitude': 4.89,
		'b_v': 1.45,
		'constell': '',
		'desigNo': '',
		'bsNo': '1533',
		'serialNo': 1079,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9330002830996245,
				'y': - 0.35987563370700815,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.27263626353799614,
				'y': 0.7068267124505259,
				'z': 0.6527369044036211
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 256.5475,
		'latitude': 12.718055555555555,
		'magnitude': 4.89,
		'b_v': 0.13,
		'constell': 'Her',
		'desigNo': '60',
		'bsNo': '6355',
		'serialNo': 1080,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.680924827541604,
				'y': 0.660587543525811,
				'z': - 0.31617317497847874
			},
			'orthogVtr': {
				'x': 0.6963070556739418,
				'y': 0.7177440241609024,
				'z': - 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 296.2270833333333,
		'latitude': 37.3975,
		'magnitude': 4.89,
		'b_v': 0.95,
		'constell': 'Cyg',
		'desigNo': '15',
		'bsNo': '7517',
		'main': false,
		'serialNo': 1081,
		'letterLabel': {
			'vtr': {
				'x': - 0.0017983327633900315,
				'y': 0.7615387634000661,
				'z': - 0.6481168705089926
			},
			'orthogVtr': {
				'x': 0.9363409990238278,
				'y': - 0.22626402155052724,
				'z': - 0.2684587977676322
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 340.0125,
		'latitude': 39.141666666666666,
		'magnitude': 4.89,
		'b_v': - 0.21,
		'constell': 'Lac',
		'desigNo': '10',
		'bsNo': '8622',
		'serialNo': 1082,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.43567473538515145,
				'y': 0.12893249970363457,
				'z': 0.8908220560062771
			},
			'orthogVtr': {
				'x': - 0.5281415319806442,
				'y': 0.7647957087296537,
				'z': - 0.36899057725888473
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 263.1304166666667,
		'latitude': 55.172777777777775,
		'magnitude': 4.89,
		'b_v': 0.25,
		'letter': 'nu^1',
		'constell': 'Dra',
		'desigNo': '24',
		'bsNo': '6554',
		'main': true,
		'serialNo': 1083,
		'letterLabel': {
			'vtr': {
				'x': - 0.938691317135913,
				'y': 0.1396194362435212,
				'z': - 0.3152221822091301
			},
			'orthogVtr': {
				'x': 0.33792367627115955,
				'y': 0.5537741299207601,
				'z': - 0.7610136674501251
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.938691317135913,
				'y': 0.1396194362435212,
				'z': - 0.3152221822091301
			},
			'orthogVtr': {
				'x': 0.33792367627115955,
				'y': 0.5537741299207601,
				'z': - 0.7610136674501251
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 116.78416666666666,
		'latitude': 18.46611111111111,
		'magnitude': 4.89,
		'b_v': 1.43,
		'constell': 'Gem',
		'desigNo': '81',
		'bsNo': '3003',
		'serialNo': 1084,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9020526015497452,
				'y': - 0.2116371884173684,
				'z': 0.376179218612788
			},
			'orthogVtr': {
				'x': 0.06005049798147187,
				'y': - 0.924598903944867,
				'z': - 0.37617921861278786
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 247.59291666666667,
		'latitude': - 70.12138888888889,
		'magnitude': 4.9,
		'b_v': 0.56,
		'letter': 'zeta',
		'constell': 'TrA',
		'desigNo': '',
		'bsNo': '6098',
		'serialNo': 1085,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9906352076975545,
				'y': 0.13653528946767962,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.04292068603162041,
				'y': 0.3114121110170625,
				'z': 0.9493051731779785
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 241.61541666666668,
		'latitude': - 19.848333333333333,
		'magnitude': 4.9,
		'b_v': - 0.02,
		'letter': 'beta^2',
		'constell': 'Sco',
		'desigNo': '8',
		'bsNo': '5985',
		'serialNo': 1086,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3065042332895786,
				'y': 0.9273035939648326,
				'z': 0.21485623005971363
			},
			'orthogVtr': {
				'x': 0.8403063446254284,
				'y': 0.15756396318614974,
				'z': 0.5187088245705146
			}
		}
	},
	{
		'longitude': 192.91,
		'latitude': - 34.09444444444445,
		'magnitude': 4.9,
		'b_v': - 0.03,
		'constell': '',
		'desigNo': '',
		'bsNo': '4874',
		'serialNo': 1087,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.1519664932366944,
				'y': - 0.10553526039894565,
				'z': - 0.9827352103928446
			},
			'orthogVtr': {
				'x': - 0.5704066517653157,
				'y': 0.8213624362130776,
				'z': - 1.942890293094024e-16
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 250.64666666666668,
		'latitude': - 17.77472222222222,
		'magnitude': 4.91,
		'b_v': 1.1,
		'constell': '',
		'desigNo': '',
		'bsNo': '6196',
		'serialNo': 1088,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8894756471200836,
				'y': - 0.42497195047050373,
				'z': 0.16802355338941066
			},
			'orthogVtr': {
				'x': - 0.33052452097648594,
				'y': - 0.8521771440347524,
				'z': - 0.4056447413908348
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 108.21416666666667,
		'latitude': 39.290277777777774,
		'magnitude': 4.91,
		'b_v': 1.45,
		'constell': 'Aur',
		'desigNo': '63',
		'bsNo': '2696',
		'serialNo': 1089,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.47503476756287566,
				'y': - 0.7379556908298115,
				'z': - 0.479336382907015
			},
			'orthogVtr': {
				'x': 0.8460616006223529,
				'y': - 0.23327323029863833,
				'z': - 0.4793363829070152
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 107.77416666666667,
		'latitude': - 4.265555555555555,
		'magnitude': 4.91,
		'b_v': 1.02,
		'constell': 'Mon',
		'desigNo': '20',
		'bsNo': '2701',
		'serialNo': 1090,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9224932373605786,
				'y': - 0.22539337738817572,
				'z': 0.3133752582026068
			},
			'orthogVtr': {
				'x': 0.2373487842850896,
				'y': - 0.9714244976313857,
				'z': 2.7755575615628914e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 225.4775,
		'latitude': - 8.5875,
		'magnitude': 4.91,
		'b_v': 0,
		'letter': 'delta',
		'constell': 'Lib',
		'desigNo': '19',
		'bsNo': '5586',
		'serialNo': 1091,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7172892159695559,
				'y': 0.23697777288117264,
				'z': - 0.6552386708780696
			},
			'orthogVtr': {
				'x': 0.06922506339924464,
				'y': 0.9599714497005882,
				'z': 0.2714087440690173
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 203.89416666666668,
		'latitude': 37.093333333333334,
		'magnitude': 4.91,
		'b_v': 0.4,
		'letter': 'BH',
		'constell': 'CVn',
		'desigNo': '',
		'bsNo': '5110',
		'serialNo': 1092,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.626689536989985,
				'y': 0.3993160992679863,
				'z': 0.6691837394114399
			},
			'orthogVtr': {
				'x': - 0.2745803908904135,
				'y': - 0.6905061417871599,
				'z': 0.6691837394114402
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 228.92458333333335,
		'latitude': - 31.583333333333332,
		'magnitude': 4.91,
		'b_v': 0.37,
		'constell': 'Lup',
		'desigNo': '1',
		'bsNo': '5660',
		'serialNo': 1093,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8106800746128924,
				'y': - 0.5067011676660063,
				'z': 0.29334577432023995
			},
			'orthogVtr': {
				'x': - 0.17175966813243163,
				'y': - 0.6848009211109127,
				'z': - 0.7081993468287602
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 307.6408333333333,
		'latitude': - 2.826388888888889,
		'magnitude': 4.91,
		'b_v': 1.16,
		'constell': 'Aql',
		'desigNo': '69',
		'bsNo': '7831',
		'serialNo': 1094,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3761205532562087,
				'y': - 0.8964878185373619,
				'z': 0.2341856541984703
			},
			'orthogVtr': {
				'x': - 0.6974768080289833,
				'y': 0.44031595025358683,
				'z': 0.5653741824791626
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 203.755,
		'latitude': 3.569722222222222,
		'magnitude': 4.92,
		'b_v': 0.03,
		'letter': 'CW',
		'constell': 'Vir',
		'desigNo': '78',
		'bsNo': '5105',
		'serialNo': 1095,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2163245873456257,
				'y': 0.911278617510838,
				'z': 0.3503925715212587
			},
			'orthogVtr': {
				'x': 0.34455847111197335,
				'y': - 0.40705599961018635,
				'z': 0.8459224983214072
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 91.44166666666666,
		'latitude': - 16.486666666666668,
		'magnitude': 4.92,
		'b_v': 0.2,
		'letter': 'SS',
		'constell': 'Lep',
		'desigNo': '17',
		'bsNo': '2148',
		'serialNo': 1096,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6471521555017778,
				'y': 0.7352782304210159,
				'z': - 0.20139516254950676
			},
			'orthogVtr': {
				'x': - 0.7619790566829969,
				'y': - 0.6154899720370335,
				'z': 0.2013951625495067
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 96.56125,
		'latitude': 49.276944444444446,
		'magnitude': 4.92,
		'b_v': 1.91,
		'letter': 'psi^1',
		'constell': 'Aur',
		'desigNo': '46',
		'bsNo': '2289',
		'serialNo': 1097,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3222287186055369,
				'y': 0.6333797913692821,
				'z': 0.7035614349798023
			},
			'orthogVtr': {
				'x': - 0.943722092420463,
				'y': 0.1563977727096576,
				'z': 0.29142468833131063
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 166.54416666666665,
		'latitude': - 27.388333333333332,
		'magnitude': 4.92,
		'b_v': 0.37,
		'letter': 'chi^1',
		'constell': 'Hya',
		'desigNo': '',
		'bsNo': '4314',
		'serialNo': 1098,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.011452592146129564,
				'y': - 0.4274957421361614,
				'z': 0.9039448150128343
			},
			'orthogVtr': {
				'x': 0.5041578186815104,
				'y': - 0.7782222774418683,
				'z': - 0.3744262020151544
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 302.1795833333333,
		'latitude': - 52.82916666666667,
		'magnitude': 4.93,
		'b_v': 1.59,
		'letter': 'xi',
		'constell': 'Tel',
		'desigNo': '',
		'bsNo': '7673',
		'serialNo': 1099,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.1914815545233011,
				'y': 0.4741766072013814,
				'z': 0.8593551998215447
			},
			'orthogVtr': {
				'x': 0.9272505580812778,
				'y': 0.374441454085895,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 114.02375,
		'latitude': - 52.57333333333334,
		'magnitude': 4.93,
		'b_v': 1.37,
		'constell': '',
		'desigNo': '',
		'bsNo': '2934',
		'serialNo': 1100,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5583412550200358,
				'y': - 0.5850840985101328,
				'z': 0.5881595367017665
			},
			'orthogVtr': {
				'x': 0.7918567769715874,
				'y': 0.16441169104091508,
				'z': - 0.5881595367017664
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 120.1525,
		'latitude': - 3.7283333333333335,
		'magnitude': 4.93,
		'b_v': 1.21,
		'constell': 'Mon',
		'desigNo': '27',
		'bsNo': '3122',
		'serialNo': 1101,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.20860007473194075,
				'y': - 0.9586830984184267,
				'z': 0.1934236945895566
			},
			'orthogVtr': {
				'x': 0.8397882413646607,
				'y': - 0.27694469628573826,
				'z': - 0.4669661067624189
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 294.4579166666667,
		'latitude': - 6.987222222222222,
		'magnitude': 4.93,
		'b_v': - 0.05,
		'letter': 'kappa',
		'constell': 'Aql',
		'desigNo': '39',
		'bsNo': '7446',
		'serialNo': 1102,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.28384174179565286,
				'y': - 0.9588711412981465,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8663452061160827,
				'y': 0.25645253226350084,
				'z': 0.4285768105431282
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 65.38791666666667,
		'latitude': 34.6075,
		'magnitude': 4.93,
		'b_v': 0.95,
		'constell': 'Per',
		'desigNo': '54',
		'bsNo': '1343',
		'serialNo': 1103,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6430141311442071,
				'y': 0.7225553471845246,
				'z': 0.2538633439547967
			},
			'orthogVtr': {
				'x': - 0.6848597130890967,
				'y': - 0.39413814453940604,
				'z': - 0.6128803279650559
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 134.35041666666666,
		'latitude': - 59.29722222222222,
		'magnitude': 4.93,
		'b_v': - 0.18,
		'letter': 'v376',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '3582',
		'serialNo': 1104,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.554095198654615,
				'y': 0.5095393513178258,
				'z': - 0.6582918503874342
			},
			'orthogVtr': {
				'x': - 0.7520542216384961,
				'y': 0.032654056856757235,
				'z': 0.6582918503874338
			},
			'minZoom': 2.4
		}
	},
	{
		'longitude': 302.51916666666665,
		'latitude': 36.89194444444444,
		'magnitude': 4.93,
		'b_v': - 0.14,
		'letter': 'v1624',
		'constell': 'Cyg',
		'desigNo': '28',
		'bsNo': '7708',
		'main': false,
		'serialNo': 1105,
		'letterLabel': {
			'vtr': {
				'x': - 0.8129962228735897,
				'y': 0.5822689598401036,
				'z': 9.042662058103321e-17
			},
			'orthogVtr': {
				'x': 0.3926673987006657,
				'y': 0.5482640051375993,
				'z': - 0.7383893923047178
			},
			'minZoom': 1.6
		}
	},
	{
		'longitude': 116.11958333333334,
		'latitude': 58.6675,
		'magnitude': 4.93,
		'b_v': 0.1,
		'constell': 'Lyn',
		'desigNo': '24',
		'bsNo': '2946',
		'serialNo': 1106,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5975329004740985,
				'y': - 0.5019481841808946,
				'z': - 0.6253018896889039
			},
			'orthogVtr': {
				'x': 0.7684696958768191,
				'y': - 0.1358376725009479,
				'z': - 0.6253018896889042
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 193.1375,
		'latitude': 27.445833333333333,
		'magnitude': 4.93,
		'b_v': 0.68,
		'constell': 'Com',
		'desigNo': '31',
		'bsNo': '4883',
		'serialNo': 1107,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4705821986308058,
				'y': 0.8823561607037131,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.17797714010488735,
				'y': - 0.0949195774071376,
				'z': 0.9794459716722184
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 227.0175,
		'latitude': 24.801944444444445,
		'magnitude': 4.93,
		'b_v': 0.43,
		'constell': 'Boo',
		'desigNo': '45',
		'bsNo': '5634',
		'serialNo': 1108,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.29315771571521443,
				'y': - 0.6610067106179902,
				'z': 0.6907450196958514
			},
			'orthogVtr': {
				'x': - 0.7287204032502029,
				'y': - 0.6221770117979338,
				'z': - 0.2861159552996923
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 195.36875,
		'latitude': 56.2725,
		'magnitude': 4.93,
		'b_v': 0.37,
		'constell': 'UMa',
		'desigNo': '78',
		'bsNo': '4931',
		'serialNo': 1109,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.840841761660336,
				'y': 0.5412810100566458,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.07965294693772638,
				'y': - 0.12373521882385279,
				'z': 0.9891132410734118
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 246.98916666666668,
		'latitude': 68.73027777777779,
		'magnitude': 4.94,
		'b_v': - 0.05,
		'constell': 'Dra',
		'desigNo': '15',
		'bsNo': '6161',
		'main': false,
		'serialNo': 1110,
		'letterLabel': {
			'vtr': {
				'x': - 0.8941429612823825,
				'y': - 0.2653081796481834,
				'z': 0.36072140857029694
			},
			'orthogVtr': {
				'x': - 0.4247350996089755,
				'y': 0.2473975320447651,
				'z': - 0.870858516808737
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 45.03791666666667,
		'latitude': 35.25222222222222,
		'magnitude': 4.94,
		'b_v': 1.24,
		'constell': 'Per',
		'desigNo': '24',
		'bsNo': '882',
		'serialNo': 1111,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4085364551258931,
				'y': - 0.40862294597794174,
				'z': - 0.8161649666908508
			},
			'orthogVtr': {
				'x': 0.7071816197443278,
				'y': - 0.707031934707188,
				'z': - 1.1102230246251565e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 148.92416666666668,
		'latitude': - 19.092777777777776,
		'magnitude': 4.94,
		'b_v': 1.56,
		'constell': '',
		'desigNo': '',
		'bsNo': '3923',
		'serialNo': 1112,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.0548320578727155,
				'y': - 0.7848292324186728,
				'z': 0.6172815576141574
			},
			'orthogVtr': {
				'x': 0.5847341423645213,
				'y': - 0.5263548815985919,
				'z': - 0.6172815576141573
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 303.77166666666665,
		'latitude': 15.251944444444444,
		'magnitude': 4.94,
		'b_v': 0.07,
		'letter': 'rho',
		'constell': 'Aql',
		'desigNo': '67',
		'bsNo': '7724',
		'serialNo': 1113,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.44038546685140606,
				'y': - 0.8978087995704147,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7200257519362946,
				'y': - 0.3531808521627557,
				'z': 0.5973493133955736
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 121.1475,
		'latitude': 27.74388888888889,
		'magnitude': 4.94,
		'b_v': 1.13,
		'letter': 'chi',
		'constell': 'Gem',
		'desigNo': '',
		'bsNo': '3149',
		'serialNo': 1114,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.12863800581901413,
				'y': 0.8776769312669332,
				'z': 0.46166596991847486
			},
			'orthogVtr': {
				'x': - 0.8797103588090112,
				'y': - 0.11390441968314725,
				'z': 0.4616659699184748
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 156.34333333333333,
		'latitude': 65.47722222222222,
		'magnitude': 4.94,
		'b_v': - 0.05,
		'constell': '',
		'desigNo': '',
		'bsNo': '4072',
		'serialNo': 1115,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6070298632688533,
				'y': - 0.3812912533436503,
				'z': - 0.6972314717677522
			},
			'orthogVtr': {
				'x': 0.6978400051583176,
				'y': 0.16397439427304872,
				'z': - 0.6972314717677526
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 172.20916666666668,
		'latitude': 2.7597222222222224,
		'magnitude': 4.95,
		'b_v': 1,
		'letter': 'tau',
		'constell': 'Leo',
		'desigNo': '84',
		'bsNo': '4418',
		'serialNo': 1116,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.10634880731898447,
				'y': - 0.38831023193591935,
				'z': - 0.9153715611464571
			},
			'orthogVtr': {
				'x': 0.09665010572918961,
				'y': 0.9202700531535131,
				'z': - 0.3791593152374961
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 351.9575,
		'latitude': 1.3516666666666668,
		'magnitude': 4.95,
		'b_v': 0.04,
		'letter': 'kappa',
		'constell': 'Psc',
		'desigNo': '8',
		'bsNo': '8911',
		'serialNo': 1117,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.023823024410659678,
				'y': - 0.9997161914803268,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.13982898274333555,
				'y': - 0.0033320949461462697,
				'z': 0.990170062528773
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 20.299166666666668,
		'latitude': 58.323055555555555,
		'magnitude': 4.95,
		'b_v': 0.68,
		'letter': 'phi',
		'constell': 'Cas',
		'desigNo': '34',
		'bsNo': '382',
		'main': false,
		'serialNo': 1118,
		'letterLabel': {
			'vtr': {
				'x': - 0.09125302236335713,
				'y': - 0.15767699662756846,
				'z': - 0.983265401935847
			},
			'orthogVtr': {
				'x': 0.8655063894367427,
				'y': - 0.500897883649126,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 239.79291666666666,
		'latitude': - 14.32861111111111,
		'magnitude': 4.95,
		'b_v': - 0.08,
		'letter': 'FX',
		'constell': 'Lib',
		'desigNo': '48',
		'bsNo': '5941',
		'serialNo': 1119,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.13250718152045898,
				'y': 0.9688507842532512,
				'z': 0.20921282154152146
			},
			'orthogVtr': {
				'x': 0.8630233654723061,
				'y': 0.008965936675398495,
				'z': 0.505084431187883
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 244.25333333333333,
		'latitude': 75.71444444444445,
		'magnitude': 4.95,
		'b_v': 0.39,
		'letter': 'eta',
		'constell': 'UMi',
		'desigNo': '21',
		'bsNo': '6116',
		'main': true,
		'serialNo': 1120,
		'letterLabel': {
			'vtr': {
				'x': 0.9939384173211645,
				'y': 0.10993826710067163,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.024434634290845726,
				'y': - 0.22091053802608362,
				'z': 0.9749879398413598
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9939384173211645,
				'y': 0.10993826710067163,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.024434634290845726,
				'y': - 0.22091053802608362,
				'z': 0.9749879398413598
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 243.71666666666667,
		'latitude': - 54.67388888888889,
		'magnitude': 4.95,
		'b_v': 1.02,
		'letter': 'kappa',
		'constell': 'Nor',
		'desigNo': '',
		'bsNo': '6024',
		'serialNo': 1121,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9541179216485561,
				'y': 0.299431113261531,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.15523988155252721,
				'y': 0.49466186573102006,
				'z': 0.8551083076236974
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 239.55208333333334,
		'latitude': 54.700833333333335,
		'magnitude': 4.96,
		'b_v': 0.27,
		'letter': 'CL',
		'constell': 'Dra',
		'desigNo': '',
		'bsNo': '5960',
		'main': false,
		'serialNo': 1122,
		'letterLabel': {
			'vtr': {
				'x': 0.7845225924988244,
				'y': - 0.09275546197234666,
				'z': 0.6131237445517993
			},
			'orthogVtr': {
				'x': - 0.5466050988433375,
				'y': - 0.5703526451111145,
				'z': 0.6131237445517993
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 351.4058333333333,
		'latitude': 62.37916666666667,
		'magnitude': 4.96,
		'b_v': 1.68,
		'constell': 'Cas',
		'desigNo': '4',
		'bsNo': '8904',
		'main': false,
		'serialNo': 1123,
		'letterLabel': {
			'vtr': {
				'x': 0.8881691456942667,
				'y': - 0.4595166685080272,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.031835609484185484,
				'y': - 0.061532928000263346,
				'z': 0.9975972096695565
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 89.07875,
		'latitude': 55.70888888888889,
		'magnitude': 4.96,
		'b_v': 0.05,
		'letter': 'xi',
		'constell': 'Aur',
		'desigNo': '30',
		'bsNo': '2029',
		'serialNo': 1124,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9999398994810799,
				'y': - 0.010963458659017159,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.006175990953172114,
				'y': 0.5632911989713845,
				'z': 0.8262353673724735
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 207.70625,
		'latitude': - 18.220555555555553,
		'magnitude': 4.96,
		'b_v': 1.06,
		'constell': 'Vir',
		'desigNo': '89',
		'bsNo': '5196',
		'serialNo': 1125,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3485020903337932,
				'y': 0.9373080032907949,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.41394012063292296,
				'y': 0.1539077835750012,
				'z': 0.8971989582503047
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 185.30958333333334,
		'latitude': 3.215277777777778,
		'magnitude': 4.97,
		'b_v': 1.17,
		'constell': 'Vir',
		'desigNo': '16',
		'bsNo': '4695',
		'serialNo': 1126,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.10505728556145558,
				'y': 0.7023041065319587,
				'z': 0.7040823167065098
			},
			'orthogVtr': {
				'x': 0.025396522277227086,
				'y': - 0.7096640810675262,
				'z': 0.7040823167065099
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 356.7266666666667,
		'latitude': 46.5175,
		'magnitude': 4.97,
		'b_v': 1.09,
		'letter': 'psi',
		'constell': 'And',
		'desigNo': '20',
		'bsNo': '9003',
		'serialNo': 1127,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.660532677071695,
				'y': 0.6461238781491371,
				'z': - 0.3823879137813054
			},
			'orthogVtr': {
				'x': 0.3028422493444355,
				'y': - 0.23675081167987658,
				'z': - 0.9231660875383814
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 118.64125,
		'latitude': 26.719166666666666,
		'magnitude': 4.97,
		'b_v': 0.1,
		'letter': 'phi',
		'constell': 'Gem',
		'desigNo': '83',
		'bsNo': '3067',
		'serialNo': 1128,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7241904722623548,
				'y': - 0.6895999999162035,
				'z': 7.60329018052645e-17
			},
			'orthogVtr': {
				'x': 0.5405945571445419,
				'y': - 0.5677108870193395,
				'z': - 0.6208557590498873
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 202.32166666666666,
		'latitude': 13.685833333333333,
		'magnitude': 4.97,
		'b_v': 0.71,
		'constell': 'Vir',
		'desigNo': '70',
		'bsNo': '5072',
		'serialNo': 1129,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.09862097546764442,
				'y': - 0.9293922926883926,
				'z': 0.3556738245769903
			},
			'orthogVtr': {
				'x': - 0.42711827918964596,
				'y': - 0.2832867650733675,
				'z': - 0.8586725710748787
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 217.30083333333334,
		'latitude': - 29.569444444444443,
		'magnitude': 4.97,
		'b_v': - 0.07,
		'constell': 'Hya',
		'desigNo': '52',
		'bsNo': '5407',
		'serialNo': 1130,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3722721129777932,
				'y': - 0.8692817000587758,
				'z': - 0.3252119306574928
			},
			'orthogVtr': {
				'x': - 0.6186602758274464,
				'y': 0.028787006184122693,
				'z': - 0.7851310536388579
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 130.21333333333334,
		'latitude': - 12.538055555555555,
		'magnitude': 4.98,
		'b_v': 1.42,
		'constell': 'Hya',
		'desigNo': '6',
		'bsNo': '3431',
		'serialNo': 1131,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.32567485645270183,
				'y': 0.9454818284211031,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7047946830476154,
				'y': - 0.24276924244378895,
				'z': 0.6665789898212215
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 25.902916666666666,
		'latitude': - 3.602777777777778,
		'magnitude': 4.98,
		'b_v': 1.38,
		'constell': '',
		'desigNo': '',
		'bsNo': '500',
		'serialNo': 1132,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.42853449480604194,
				'y': 0.3536242989613655,
				'z': 0.8314493622256337
			},
			'orthogVtr': {
				'x': - 0.10192725040221028,
				'y': 0.9332744115118494,
				'z': - 0.3443976022603177
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 30.87,
		'latitude': 54.57138888888889,
		'magnitude': 4.99,
		'b_v': - 0.07,
		'constell': 'Per',
		'desigNo': '4',
		'bsNo': '590',
		'serialNo': 1133,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7130973094901176,
				'y': - 0.18901192569733105,
				'z': 0.6751049689804854
			},
			'orthogVtr': {
				'x': - 0.49388303106477566,
				'y': 0.5480080587766277,
				'z': 0.6751049689804856
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 240.17541666666668,
		'latitude': - 41.793055555555554,
		'magnitude': 4.99,
		'b_v': 0.99,
		'constell': '',
		'desigNo': '',
		'bsNo': '5943',
		'serialNo': 1134,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8402734552586733,
				'y': 0.05587225067533047,
				'z': 0.5392761926806369
			},
			'orthogVtr': {
				'x': 0.395535060226227,
				'y': - 0.7434602908963679,
				'z': - 0.5392761926806364
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 344.30125,
		'latitude': 49.827222222222225,
		'magnitude': 4.99,
		'b_v': 1.78,
		'constell': '',
		'desigNo': '',
		'bsNo': '8726',
		'serialNo': 1135,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4708800897204899,
				'y': 0.5417616473298532,
				'z': - 0.696251577080632
			},
			'orthogVtr': {
				'x': 0.6265718023123666,
				'y': - 0.3502021101589271,
				'z': - 0.6962515770806321
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 123.53416666666666,
		'latitude': - 15.841944444444445,
		'magnitude': 4.99,
		'b_v': 1.07,
		'constell': 'Pup',
		'desigNo': '20',
		'bsNo': '3229',
		'serialNo': 1136,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4569065231982911,
				'y': 0.8895147154819021,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7132989484798278,
				'y': - 0.3663918503859153,
				'z': 0.5974626532833303
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 273.4995833333333,
		'latitude': 64.40333333333334,
		'magnitude': 4.99,
		'b_v': 0.44,
		'constell': 'Dra',
		'desigNo': '36',
		'bsNo': '6850',
		'main': false,
		'serialNo': 1137,
		'letterLabel': {
			'vtr': {
				'x': 0.9995727350360044,
				'y': - 0.029229221211689072,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.012604448205372317,
				'y': - 0.4310433957516859,
				'z': 0.902243159499862
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 143.22166666666666,
		'latitude': 11.221388888888889,
		'magnitude': 4.99,
		'b_v': 1.05,
		'letter': 'xi',
		'constell': 'Leo',
		'desigNo': '5',
		'bsNo': '3782',
		'serialNo': 1138,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2330756049559447,
				'y': - 0.7862070866559795,
				'z': - 0.5723234918001686
			},
			'orthogVtr': {
				'x': 0.57309403410489,
				'y': 0.5865228459378587,
				'z': - 0.5723234918001688
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 55.73625,
		'latitude': - 31.883333333333333,
		'magnitude': 4.99,
		'b_v': - 0.16,
		'letter': 'delta',
		'constell': 'For',
		'desigNo': '',
		'bsNo': '1134',
		'serialNo': 1139,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7187971028576702,
				'y': - 0.22389424014843795,
				'z': 0.6581808977414747
			},
			'orthogVtr': {
				'x': 0.5047662934561663,
				'y': 0.8190758573727663,
				'z': - 0.272627454339418
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 349.9675,
		'latitude': - 9.515,
		'magnitude': 4.99,
		'b_v': - 0.02,
		'letter': 'psi^3',
		'constell': 'Aqr',
		'desigNo': '95',
		'bsNo': '8865',
		'serialNo': 1140,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.16780099496627907,
				'y': - 0.9858208894562576,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.16937397569132587,
				'y': 0.028829904038729478,
				'z': 0.9851300893748154
			},
			'minZoom': 2
		}
	},
	{
		'longitude': 272.00166666666667,
		'latitude': 43.465,
		'magnitude': 5,
		'b_v': 0.91,
		'constell': '',
		'desigNo': '',
		'bsNo': '6791',
		'serialNo': 1141,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.40710306336044816,
				'y': 0.6555900297270972,
				'z': - 0.6359786228521859
			},
			'orthogVtr': {
				'x': 0.9130303522366101,
				'y': - 0.3114156377436219,
				'z': 0.2634309709647392
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 242.21666666666667,
		'latitude': 17.00138888888889,
		'magnitude': 5,
		'b_v': 0.93,
		'letter': 'kappa',
		'constell': 'Her',
		'desigNo': '7',
		'bsNo': '6008',
		'serialNo': 1142,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4436929544343349,
				'y': - 0.7487060213144535,
				'z': 0.4925199039965923
			},
			'orthogVtr': {
				'x': - 0.777454846745619,
				'y': - 0.5949323694499711,
				'z': - 0.2040084239740832
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 176.09083333333334,
		'latitude': - 62.586666666666666,
		'magnitude': 5,
		'b_v': 0.78,
		'letter': 'v810',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '4511',
		'serialNo': 1143,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6178141066984857,
				'y': 0.34467134770618796,
				'z': - 0.7067583686343958
			},
			'orthogVtr': {
				'x': - 0.6382138473253438,
				'y': 0.3052469384734772,
				'z': 0.7067583686343955
			},
			'minZoom': 3.1
		}
	},
	{
		'longitude': 299.73541666666665,
		'latitude': - 15.443888888888889,
		'magnitude': 5.01,
		'b_v': 0.06,
		'constell': 'Sgr',
		'desigNo': '61',
		'bsNo': '7614',
		'serialNo': 1144,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.17294947829292234,
				'y': - 0.9057311943025497,
				'z': - 0.38696186068588584
			},
			'orthogVtr': {
				'x': - 0.8611168897460119,
				'y': - 0.32975478854547685,
				'z': 0.38696186068588556
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 161.07416666666666,
		'latitude': 68.98416666666667,
		'magnitude': 5.01,
		'b_v': 1.41,
		'constell': '',
		'desigNo': '',
		'bsNo': '4181',
		'serialNo': 1145,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8531147333667727,
				'y': 0.35739341355700444,
				'z': 0.3800857793427849
			},
			'orthogVtr': {
				'x': - 0.39637433025577834,
				'y': - 0.029706935926712988,
				'z': 0.9176082433544991
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 260.27166666666665,
		'latitude': 18.040277777777778,
		'magnitude': 5.01,
		'b_v': 1.65,
		'letter': 'v656',
		'constell': 'Her',
		'desigNo': '',
		'bsNo': '6452',
		'serialNo': 1146,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9852403533096229,
				'y': 0.10712601993727877,
				'z': 0.13351202965548492
			},
			'orthogVtr': {
				'x': 0.059048126203551835,
				'y': - 0.9447851142954766,
				'z': 0.32232655273423055
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 186.67708333333334,
		'latitude': 38.92166666666667,
		'magnitude': 5.01,
		'b_v': 0.96,
		'constell': 'CVn',
		'desigNo': '6',
		'bsNo': '4728',
		'serialNo': 1147,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3964421606482875,
				'y': - 0.5890036062890859,
				'z': 0.7042076150106364
			},
			'orthogVtr': {
				'x': - 0.49570568841348667,
				'y': - 0.5082986380421877,
				'z': - 0.7042076150106363
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 2.8091666666666666,
		'latitude': 46.169444444444444,
		'magnitude': 5.01,
		'b_v': 0.41,
		'constell': 'And',
		'desigNo': '22',
		'bsNo': '27',
		'serialNo': 1148,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6578733513559166,
				'y': - 0.6487871333577192,
				'z': - 0.38246295136288416
			},
			'orthogVtr': {
				'x': 0.2979254918231361,
				'y': - 0.24221946204277006,
				'z': 0.9233472442855147
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 158.4225,
		'latitude': - 47.09388888888889,
		'magnitude': 5.02,
		'b_v': 1.05,
		'constell': '',
		'desigNo': '',
		'bsNo': '4143',
		'serialNo': 1149,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6507418966274237,
				'y': - 0.32844727208377256,
				'z': - 0.684585548660262
			},
			'orthogVtr': {
				'x': - 0.4192051553375862,
				'y': 0.5963301638387228,
				'z': - 0.6845855486602624
			},
			'minZoom': 3.5
		}
	},
	{
		'longitude': 267.1675,
		'latitude': 76.95944444444444,
		'magnitude': 5.02,
		'b_v': 0.52,
		'constell': 'Dra',
		'desigNo': '35',
		'bsNo': '6701',
		'main': false,
		'serialNo': 1150,
		'letterLabel': {
			'vtr': {
				'x': 0.380275455382034,
				'y': 0.2125762033379651,
				'z': - 0.9001121795689706
			},
			'orthogVtr': {
				'x': 0.9248060597449435,
				'y': - 0.07566423326897277,
				'z': 0.3728386724346747
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 143.50375,
		'latitude': - 21.19388888888889,
		'magnitude': 5.02,
		'b_v': 1.02,
		'constell': '',
		'desigNo': '',
		'bsNo': '3808',
		'serialNo': 1151,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.49947477570998333,
				'y': 0.2409170621284766,
				'z': - 0.8321561858238188
			},
			'orthogVtr': {
				'x': - 0.43444383812870346,
				'y': 0.9006989238985474,
				'z': - 1.3877787807814457e-16
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 116.68833333333333,
		'latitude': - 14.6075,
		'magnitude': 5.03,
		'b_v': 0.34,
		'constell': 'Pup',
		'desigNo': '4',
		'bsNo': '3015',
		'serialNo': 1152,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5018921087909339,
				'y': 0.8649302348359602,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7478037316473775,
				'y': - 0.43392724259363336,
				'z': 0.5024905243577668
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 189.00166666666667,
		'latitude': 18.280833333333334,
		'magnitude': 5.03,
		'b_v': 1.15,
		'constell': 'Com',
		'desigNo': '24',
		'bsNo': '4792',
		'serialNo': 1153,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.14089464627350257,
				'y': - 0.04712456363929833,
				'z': 0.9889024088115421
			},
			'orthogVtr': {
				'x': - 0.31719493494184287,
				'y': - 0.9483603604364957,
				'z': 6.938893903907228e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 292.89458333333334,
		'latitude': - 2.7511111111111113,
		'magnitude': 5.03,
		'b_v': 1.77,
		'constell': 'Aql',
		'desigNo': '36',
		'bsNo': '7414',
		'serialNo': 1154,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8906173453907442,
				'y': - 0.27558472675596807,
				'z': 0.3617372008350567
			},
			'orthogVtr': {
				'x': - 0.23621968245230837,
				'y': 0.9600777564837157,
				'z': 0.14983645460076064
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 313.82666666666665,
		'latitude': 28.125,
		'magnitude': 5.03,
		'b_v': 1.48,
		'constell': 'Vul',
		'desigNo': '32',
		'bsNo': '8008',
		'serialNo': 1155,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2314933031699711,
				'y': - 0.6621099081252357,
				'z': 0.712756143537078
			},
			'orthogVtr': {
				'x': - 0.7572593580402037,
				'y': 0.5825766782769397,
				'z': 0.29523326131780214
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 165.11041666666668,
		'latitude': 40.33638888888889,
		'magnitude': 5.03,
		'b_v': 0.62,
		'constell': 'UMa',
		'desigNo': '47',
		'bsNo': '4277',
		'serialNo': 1156,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.362689787540978,
				'y': - 0.6226059319486824,
				'z': - 0.6934103918429496
			},
			'orthogVtr': {
				'x': 0.5707747694092954,
				'y': 0.43977061189894506,
				'z': - 0.6934103918429498
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 205.63333333333333,
		'latitude': - 8.790833333333333,
		'magnitude': 5.03,
		'b_v': 1.62,
		'constell': 'Vir',
		'desigNo': '82',
		'bsNo': '5150',
		'serialNo': 1157,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.16905686384343102,
				'y': 0.9856062990806338,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.42137468380373516,
				'y': 0.07227661046132267,
				'z': 0.9040019178240303
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 253.12,
		'latitude': 24.628055555555555,
		'magnitude': 5.03,
		'b_v': 1.25,
		'constell': 'Her',
		'desigNo': '51',
		'bsNo': '6270',
		'serialNo': 1158,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.10673907746860933,
				'y': 0.8836909538354507,
				'z': - 0.4557379372518174
			},
			'orthogVtr': {
				'x': 0.958610997765482,
				'y': 0.21314260934593318,
				'z': 0.18877283449764154
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 94.35666666666667,
		'latitude': 12.265833333333333,
		'magnitude': 5.04,
		'b_v': 0.43,
		'constell': 'Ori',
		'desigNo': '74',
		'bsNo': '2241',
		'serialNo': 1159,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8947896457334339,
				'y': 0.417168270278246,
				'z': 0.15912926871349645
			},
			'orthogVtr': {
				'x': - 0.44027408908238924,
				'y': - 0.8836495924977164,
				'z': - 0.1591292687134964
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 324.41333333333336,
		'latitude': 40.49277777777778,
		'magnitude': 5.04,
		'b_v': 0.2,
		'constell': 'Cyg',
		'desigNo': '74',
		'bsNo': '8266',
		'main': false,
		'serialNo': 1160,
		'letterLabel': {
			'vtr': {
				'x': 0.7278530340868579,
				'y': - 0.2610685166065809,
				'z': - 0.6340924147215409
			},
			'orthogVtr': {
				'x': 0.29621250863072285,
				'y': - 0.7142723285437422,
				'z': 0.6340924147215405
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 339.66541666666666,
		'latitude': - 4.137222222222222,
		'magnitude': 5.04,
		'b_v': 1.14,
		'letter': 'kappa',
		'constell': 'Aqr',
		'desigNo': '63',
		'bsNo': '8610',
		'serialNo': 1161,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.07691290553767766,
				'y': - 0.9970378152115155,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.34556946345887196,
				'y': 0.02665771658227391,
				'z': 0.938014451952296
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 232.88958333333332,
		'latitude': 40.774166666666666,
		'magnitude': 5.04,
		'b_v': 1.59,
		'letter': 'nu^1',
		'constell': 'Boo',
		'desigNo': '52',
		'bsNo': '5763',
		'serialNo': 1162,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3462014358546108,
				'y': 0.4948359945954158,
				'z': - 0.7970457353659021
			},
			'orthogVtr': {
				'x': 0.8193748453275833,
				'y': 0.5732581118871315,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 70.66958333333334,
		'latitude': - 37.111111111111114,
		'magnitude': 5.04,
		'b_v': 0.39,
		'letter': 'beta',
		'constell': 'Cae',
		'desigNo': '',
		'bsNo': '1503',
		'serialNo': 1163,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.629260746160054,
				'y': 0.4835497296951926,
				'z': - 0.608449317736324
			},
			'orthogVtr': {
				'x': - 0.7309916101098851,
				'y': - 0.6341397114343298,
				'z': 0.2520279594230421
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 238.58833333333334,
		'latitude': - 20.218055555555555,
		'magnitude': 5.04,
		'b_v': - 0.01,
		'letter': 'lambda',
		'constell': 'Lib',
		'desigNo': '45',
		'bsNo': '5902',
		'serialNo': 1164,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.054412637916960716,
				'y': - 0.9042824884750466,
				'z': - 0.4234530031447354
			},
			'orthogVtr': {
				'x': - 0.8705455394410434,
				'y': 0.25067512418867466,
				'z': - 0.42345300314473555
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 333.02666666666664,
		'latitude': 59.50111111111111,
		'magnitude': 5.05,
		'b_v': 0.19,
		'letter': 'lambda',
		'constell': 'Cep',
		'desigNo': '22',
		'bsNo': '8469',
		'main': false,
		'serialNo': 1165,
		'letterLabel': {
			'vtr': {
				'x': - 0.23998385728217644,
				'y': 0.36617714813894464,
				'z': - 0.8990673191840518
			},
			'orthogVtr': {
				'x': 0.8589652714580508,
				'y': - 0.35141503259820356,
				'z': - 0.37240587709245526
			},
			'minZoom': 1.3
		}
	},
	{
		'longitude': 76.35541666666667,
		'latitude': - 49.55472222222222,
		'magnitude': 5.05,
		'b_v': 1.48,
		'letter': 'eta^2',
		'constell': 'Pic',
		'desigNo': '',
		'bsNo': '1663',
		'serialNo': 1166,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.48999312582655663,
				'y': - 0.4955533524315686,
				'z': 0.7171705595857613
			},
			'orthogVtr': {
				'x': 0.8581886984110877,
				'y': 0.41864837435308455,
				'z': - 0.29706177231512415
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 117.01541666666667,
		'latitude': 86.97722222222222,
		'magnitude': 5.05,
		'b_v': 1.6,
		'letter': 'OV',
		'constell': 'Cep',
		'desigNo': '',
		'bsNo': '2609',
		'main': false,
		'serialNo': 1167,
		'letterLabel': {
			'vtr': {
				'x': 0.3836141676431531,
				'y': - 0.03421391144564419,
				'z': - 0.9228594576895447
			},
			'orthogVtr': {
				'x': 0.9231827711089621,
				'y': 0.04012695793234279,
				'z': 0.38226090353928915
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 357.1904166666667,
		'latitude': 67.90416666666667,
		'magnitude': 5.05,
		'b_v': 0.01,
		'constell': '',
		'desigNo': '',
		'bsNo': '9013',
		'serialNo': 1168,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.34823687932815955,
				'y': 0.15958652740137755,
				'z': - 0.9237224778837821
			},
			'orthogVtr': {
				'x': 0.8588230526109023,
				'y': - 0.34062610140931343,
				'z': - 0.38261837820834466
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 55.9225,
		'latitude': 63.27166666666667,
		'magnitude': 5.06,
		'b_v': 1.65,
		'letter': 'BD',
		'constell': 'Cam',
		'desigNo': '',
		'bsNo': '1105',
		'serialNo': 1169,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.46176425644748353,
				'y': - 0.2273192894087186,
				'z': - 0.8573795612972227
			},
			'orthogVtr': {
				'x': 0.8504505738972691,
				'y': - 0.38808587986343435,
				'z': - 0.35513824239080466
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 92.15625,
		'latitude': - 68.84694444444445,
		'magnitude': 5.06,
		'b_v': - 0.07,
		'letter': 'nu',
		'constell': 'Dor',
		'desigNo': '',
		'bsNo': '2221',
		'serialNo': 1170,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7033201030703953,
				'y': - 0.26525239699533143,
				'z': 0.6595316508745275
			},
			'orthogVtr': {
				'x': 0.7107436173249628,
				'y': 0.2446661233733586,
				'z': - 0.6595316508745274
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 295.3441666666667,
		'latitude': 45.56722222222223,
		'magnitude': 5.06,
		'b_v': 0.43,
		'constell': '',
		'desigNo': '',
		'bsNo': '7495',
		'serialNo': 1171,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8251403169092558,
				'y': - 0.13889946168560485,
				'z': 0.5475859722037646
			},
			'orthogVtr': {
				'x': - 0.4788965567193552,
				'y': 0.6861542763897953,
				'z': - 0.5475859722037644
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 318.73833333333334,
		'latitude': - 70.05333333333333,
		'magnitude': 5.06,
		'b_v': 1.58,
		'letter': 'omicron',
		'constell': 'Pav',
		'desigNo': '',
		'bsNo': '8092',
		'serialNo': 1172,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9647444666791725,
				'y': - 0.2631883622273583,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.059213418061002256,
				'y': 0.2170529765984246,
				'z': 0.9743622408895456
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 97.20583333333333,
		'latitude': - 4.774166666666667,
		'magnitude': 5.06,
		'b_v': - 0.18,
		'constell': 'Mon',
		'desigNo': '10',
		'bsNo': '2344',
		'serialNo': 1173,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8229310472571946,
				'y': - 0.5479349782552885,
				'z': 0.15017240447083946
			},
			'orthogVtr': {
				'x': 0.5542199294209964,
				'y': - 0.8323702720740244,
				'z': 0
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 295.87958333333336,
		'latitude': - 16.081666666666667,
		'magnitude': 5.06,
		'b_v': 0.32,
		'constell': 'Sgr',
		'desigNo': '55',
		'bsNo': '7489',
		'serialNo': 1174,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.1203786375377453,
				'y': 0.926927174468669,
				'z': 0.3554082115766119
			},
			'orthogVtr': {
				'x': 0.8997844104728941,
				'y': 0.2531264858007966,
				'z': - 0.35540821157661184
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 358.345,
		'latitude': 19.217499999999998,
		'magnitude': 5.06,
		'b_v': 1.59,
		'letter': 'phi',
		'constell': 'Peg',
		'desigNo': '81',
		'bsNo': '9036',
		'serialNo': 1175,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.32927754782049434,
				'y': - 0.9442331790936612,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.02575094223235592,
				'y': - 0.008979992760343669,
				'z': 0.9996280551806107
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 108.59375,
		'latitude': 16.12777777777778,
		'magnitude': 5.07,
		'b_v': 1.65,
		'letter': 'BQ',
		'constell': 'Gem',
		'desigNo': '51',
		'bsNo': '2717',
		'serialNo': 1176,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6744624483071472,
				'y': - 0.6116488637196202,
				'z': - 0.41350462311082603
			},
			'orthogVtr': {
				'x': 0.6717710130595739,
				'y': 0.7407588717071933,
				'z': - 8.326672684688674e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 327.655,
		'latitude': 30.25638888888889,
		'magnitude': 5.07,
		'b_v': 0.01,
		'constell': 'Peg',
		'desigNo': '14',
		'bsNo': '8343',
		'serialNo': 1177,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.670673736584503,
				'y': 0.3962088966640186,
				'z': 0.627068775542254
			},
			'orthogVtr': {
				'x': - 0.1328590135672634,
				'y': 0.7675501503184481,
				'z': - 0.6270687755422539
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 262.9741666666667,
		'latitude': 68.12388888888889,
		'magnitude': 5.07,
		'b_v': 1.08,
		'constell': 'Dra',
		'desigNo': '27',
		'bsNo': '6566',
		'main': false,
		'serialNo': 1178,
		'letterLabel': {
			'vtr': {
				'x': 0.7190823649044813,
				'y': - 0.22648997806260623,
				'z': 0.6569800927886464
			},
			'orthogVtr': {
				'x': - 0.6934287551009389,
				'y': - 0.2958609796485225,
				'z': 0.6569800927886464
			},
			'minZoom': 3.7
		}
	},
	{
		'longitude': 331.4216666666667,
		'latitude': 62.36527777777778,
		'magnitude': 5.07,
		'b_v': 0.24,
		'constell': 'Cep',
		'desigNo': '19',
		'bsNo': '8428',
		'main': false,
		'serialNo': 1179,
		'letterLabel': {
			'vtr': {
				'x': 0.4333255355683481,
				'y': 0.026387438631484184,
				'z': - 0.9008510883086472
			},
			'orthogVtr': {
				'x': 0.8039392047799935,
				'y': - 0.46308180614262073,
				'z': 0.3731447384560046
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 67.84291666666667,
		'latitude': - 44.91694444444444,
		'magnitude': 5.07,
		'b_v': - 0.19,
		'letter': 'delta',
		'constell': 'Cae',
		'desigNo': '',
		'bsNo': '1443',
		'serialNo': 1180,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7753395071500869,
				'y': - 0.5615978577977015,
				'z': 0.28888837769853737
			},
			'orthogVtr': {
				'x': 0.5722957846756949,
				'y': - 0.4313437573361255,
				'z': 0.69743823945177
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 12.475,
		'latitude': 17.034722222222225,
		'magnitude': 5.07,
		'b_v': 0.5,
		'constell': 'Psc',
		'desigNo': '64',
		'bsNo': '225',
		'serialNo': 1181,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.29940672909351523,
				'y': - 0.9541255737970356,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.19706178043502262,
				'y': 0.06183842539152567,
				'z': 0.9784388912123617
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 145.28625,
		'latitude': - 14.4125,
		'magnitude': 5.07,
		'b_v': - 0.15,
		'letter': 'kappa',
		'constell': 'Hya',
		'desigNo': '38',
		'bsNo': '3849',
		'serialNo': 1182,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.29839305244737635,
				'y': 0.9544430764855164,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5264275989279605,
				'y': - 0.1645801012199401,
				'z': 0.8341387015175453
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 48.41708333333333,
		'latitude': - 1.1316666666666666,
		'magnitude': 5.07,
		'b_v': 0.58,
		'constell': 'Cet',
		'desigNo': '94',
		'bsNo': '962',
		'serialNo': 1183,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3135485396893417,
				'y': - 0.9149564655279256,
				'z': - 0.2540511354970241
			},
			'orthogVtr': {
				'x': 0.6792327830798842,
				'y': - 0.40306898006909814,
				'z': 0.6133336968531993
			},
			'minZoom': 1.3
		}
	},
	{
		'longitude': 309.995,
		'latitude': 10.148888888888889,
		'magnitude': 5.07,
		'b_v': 0.7,
		'letter': 'kappa',
		'constell': 'Del',
		'desigNo': '7',
		'bsNo': '7896',
		'serialNo': 1184,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2683034508709931,
				'y': - 0.9633344477650099,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7264635135129153,
				'y': - 0.20233125479898476,
				'z': 0.6567441106442742
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 328.5620833333333,
		'latitude': - 13.46861111111111,
		'magnitude': 5.08,
		'b_v': 0.38,
		'letter': 'mu',
		'constell': 'Cap',
		'desigNo': '51',
		'bsNo': '8351',
		'serialNo': 1185,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.15421644405764987,
				'y': 0.7777264002012451,
				'z': 0.6093922667807876
			},
			'orthogVtr': {
				'x': 0.5364212059746709,
				'y': 0.5838607325111471,
				'z': - 0.6093922667807876
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 147.4275,
		'latitude': 45.93861111111111,
		'magnitude': 5.08,
		'b_v': 0.62,
		'constell': '',
		'desigNo': '',
		'bsNo': '3881',
		'serialNo': 1186,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2366224492514899,
				'y': 0.29014091929914526,
				'z': 0.9272691429452795
			},
			'orthogVtr': {
				'x': - 0.7749584999305211,
				'y': - 0.6320121228152487,
				'z': 8.326672684688674e-17
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 81.36833333333334,
		'latitude': 79.24722222222222,
		'magnitude': 5.08,
		'b_v': 0.51,
		'constell': '',
		'desigNo': '',
		'bsNo': '1686',
		'serialNo': 1187,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3776729207836966,
				'y': - 0.18125084485313522,
				'z': - 0.9080260437601646
			},
			'orthogVtr': {
				'x': 0.9255155905354022,
				'y': 0.04423932545557234,
				'z': 0.3761167023134459
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 73.1,
		'latitude': 18.868333333333332,
		'magnitude': 5.08,
		'b_v': 0.21,
		'letter': 'v480',
		'constell': 'Tau',
		'desigNo': '97',
		'bsNo': '1547',
		'serialNo': 1188,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9534160861879859,
				'y': - 0.029512183313862905,
				'z': - 0.30021125500892276
			},
			'orthogVtr': {
				'x': 0.12380694830368134,
				'y': - 0.945803913037844,
				'z': - 0.30021125500892276
			},
			'minZoom': 1.6
		}
	},
	{
		'longitude': 161.09125,
		'latitude': 23.09638888888889,
		'magnitude': 5.08,
		'b_v': 0.04,
		'constell': 'LMi',
		'desigNo': '41',
		'bsNo': '4192',
		'serialNo': 1189,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4836743327242826,
				'y': 0.7953773818731851,
				'z': - 0.36528613478789135
			},
			'orthogVtr': {
				'x': - 0.09379761467913345,
				'y': 0.462051830523994,
				'z': 0.8818787407517722
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 339.05,
		'latitude': 73.73416666666667,
		'magnitude': 5.08,
		'b_v': 0.4,
		'constell': 'Cep',
		'desigNo': '31',
		'bsNo': '8615',
		'main': false,
		'serialNo': 1190,
		'letterLabel': {
			'vtr': {
				'x': 0.9014560447066123,
				'y': - 0.2059106881780025,
				'z': - 0.38075948833347767
			},
			'orthogVtr': {
				'x': 0.3448969683699128,
				'y': - 0.18987788023084623,
				'z': 0.9192347207369205
			},
			'minZoom': 1.3
		}
	},
	{
		'longitude': 92.42958333333333,
		'latitude': - 74.75833333333334,
		'magnitude': 5.08,
		'b_v': 0.71,
		'letter': 'alpha',
		'constell': 'Men',
		'desigNo': '',
		'bsNo': '2261',
		'serialNo': 1191,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9999332981275171,
				'y': 0.01154986129034417,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.003033623850346459,
				'y': - 0.26263705041126434,
				'z': 0.9648899299285933
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 158.71208333333334,
		'latitude': - 23.835833333333333,
		'magnitude': 5.08,
		'b_v': 1.6,
		'constell': 'Hya',
		'desigNo': '44',
		'bsNo': '4145',
		'serialNo': 1192,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.42843173745130836,
				'y': 0.9035741509939584,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.30006680675300573,
				'y': - 0.14227735845169812,
				'z': 0.9432481459070363
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 328.465,
		'latitude': 26.008055555555554,
		'magnitude': 5.09,
		'b_v': - 0.16,
		'constell': 'Peg',
		'desigNo': '16',
		'bsNo': '8356',
		'serialNo': 1193,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4968036571223571,
				'y': - 0.8678629651447581,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.40794281126754756,
				'y': - 0.2335247483462882,
				'z': 0.8826374423538429
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 335.47375,
		'latitude': - 80.35138888888888,
		'magnitude': 5.09,
		'b_v': 1.28,
		'letter': 'epsilon',
		'constell': 'Oct',
		'desigNo': '',
		'bsNo': '8481',
		'serialNo': 1194,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9170927072921073,
				'y': - 0.11490539763710464,
				'z': 0.38175609468021826
			},
			'orthogVtr': {
				'x': 0.36836134640090373,
				'y': 0.12201746785548884,
				'z': 0.92164074129557
			},
			'minZoom': 1.5
		}
	},
	{
		'longitude': 98.63,
		'latitude': - 1.2347222222222223,
		'magnitude': 5.09,
		'b_v': - 0.13,
		'constell': '',
		'desigNo': '',
		'bsNo': '2395',
		'serialNo': 1195,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8495205353390692,
				'y': - 0.5086343676263229,
				'z': 0.14002121305927906
			},
			'orthogVtr': {
				'x': 0.5057760390288099,
				'y': - 0.8607129317189244,
				'z': - 0.0579986854690861
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 12.297916666666667,
		'latitude': - 74.82833333333333,
		'magnitude': 5.09,
		'b_v': 1.35,
		'letter': 'lambda',
		'constell': 'Hyi',
		'desigNo': '',
		'bsNo': '236',
		'serialNo': 1196,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8985305000748267,
				'y': 0.21598932103473012,
				'z': 0.3820884107562517
			},
			'orthogVtr': {
				'x': 0.3567311564650279,
				'y': 0.14778954909428701,
				'z': - 0.9224430232733245
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 325.2183333333333,
		'latitude': 43.35388888888889,
		'magnitude': 5.09,
		'b_v': 1.6,
		'constell': 'Cyg',
		'desigNo': '75',
		'bsNo': '8284',
		'main': false,
		'serialNo': 1197,
		'letterLabel': {
			'vtr': {
				'x': 0.5402414594552412,
				'y': 0.03795461264788624,
				'z': - 0.8406536818835805
			},
			'orthogVtr': {
				'x': 0.5928541033233876,
				'y': - 0.726136143726226,
				'z': 0.3482101562950568
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 345.20708333333334,
		'latitude': 57.03944444444444,
		'magnitude': 5.1,
		'b_v': 1.01,
		'letter': 'v509',
		'constell': 'Cas',
		'desigNo': '',
		'bsNo': '8752',
		'main': false,
		'serialNo': 1198,
		'letterLabel': {
			'vtr': {
				'x': 0.6512789908374751,
				'y': - 0.2923766611546198,
				'z': - 0.7002510721918221
			},
			'orthogVtr': {
				'x': 0.5469274115534879,
				'y': - 0.45882332371579115,
				'z': 0.7002510721918218
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 199.46583333333334,
		'latitude': - 31.598333333333333,
		'magnitude': 5.1,
		'b_v': 0.96,
		'constell': '',
		'desigNo': '',
		'bsNo': '5006',
		'serialNo': 1199,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4138702937225168,
				'y': 0.8331045207897794,
				'z': 0.3669444609388044
			},
			'orthogVtr': {
				'x': 0.4287318148762731,
				'y': - 0.17720494257158786,
				'z': 0.8858822942361461
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 177.40958333333333,
		'latitude': - 26.84722222222222,
		'magnitude': 5.1,
		'b_v': 1.59,
		'letter': 'II',
		'constell': 'Hya',
		'desigNo': '',
		'bsNo': '4532',
		'serialNo': 1200,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4519806646551335,
				'y': 0.8920277343098161,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.03597049182977162,
				'y': - 0.018225853501933342,
				'z': 0.9991866402137543
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 216.26541666666665,
		'latitude': 5.741388888888889,
		'magnitude': 5.1,
		'b_v': 0.12,
		'constell': '',
		'desigNo': '',
		'bsNo': '5392',
		'serialNo': 1201,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.586932310895845,
				'y': 0.31245748315819266,
				'z': 0.7469141742160951
			},
			'orthogVtr': {
				'x': 0.10917955419128822,
				'y': - 0.9446494666529941,
				'z': 0.30938198088900737
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 103.89541666666666,
		'latitude': 68.86527777777778,
		'magnitude': 5.11,
		'b_v': - 0.11,
		'constell': 'Cam',
		'desigNo': '43',
		'bsNo': '2511',
		'serialNo': 1202,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.032353611990454445,
				'y': 0.3485119988974117,
				'z': 0.9367457661584075
			},
			'orthogVtr': {
				'x': - 0.9957186175765673,
				'y': - 0.0924361109708216,
				'z': 5.204170427930421e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 341.21875,
		'latitude': 41.91138888888889,
		'magnitude': 5.11,
		'b_v': 0.96,
		'constell': 'Lac',
		'desigNo': '13',
		'bsNo': '8656',
		'serialNo': 1203,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.42392924434173085,
				'y': - 0.12541357894079688,
				'z': - 0.8969701388614392
			},
			'orthogVtr': {
				'x': 0.5691103713157969,
				'y': - 0.7335349322514009,
				'z': 0.3715371965600867
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 22.610416666666666,
		'latitude': - 21.539444444444445,
		'magnitude': 5.11,
		'b_v': 0.03,
		'constell': 'Cet',
		'desigNo': '48',
		'bsNo': '433',
		'serialNo': 1204,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.15334047280322674,
				'y': - 0.48175976030109907,
				'z': 0.8627828421770514
			},
			'orthogVtr': {
				'x': 0.4890476615870821,
				'y': 0.795684941330461,
				'z': 0.35737635461254036
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 149.6875,
		'latitude': 40.97138888888889,
		'magnitude': 5.11,
		'b_v': 0.48,
		'constell': 'LMi',
		'desigNo': '19',
		'bsNo': '3928',
		'serialNo': 1205,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2686650907886967,
				'y': - 0.2702600404146512,
				'z': - 0.9245423622239126
			},
			'orthogVtr': {
				'x': 0.7091963588303114,
				'y': 0.7050110102841146,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 312.41625,
		'latitude': - 43.92361111111111,
		'magnitude': 5.11,
		'b_v': 0.36,
		'letter': 'iota',
		'constell': 'Mic',
		'desigNo': '',
		'bsNo': '7943',
		'serialNo': 1206,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3050367366118643,
				'y': 0.4355529725308543,
				'z': 0.8469038891377942
			},
			'orthogVtr': {
				'x': 0.8190996775069859,
				'y': 0.5736512166011261,
				'z': 2.7755575615628914e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 46.007083333333334,
		'latitude': - 59.67027777777778,
		'magnitude': 5.12,
		'b_v': 0.35,
		'letter': 'mu',
		'constell': 'Hor',
		'desigNo': '',
		'bsNo': '934',
		'serialNo': 1207,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.48088531081775454,
				'y': - 0.16688022108080283,
				'z': 0.8607556619922602
			},
			'orthogVtr': {
				'x': 0.8035735273445248,
				'y': 0.4766038079450188,
				'z': - 0.35653666908662573
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 266.38416666666666,
		'latitude': - 51.84138888888889,
		'magnitude': 5.12,
		'b_v': 0.69,
		'letter': 'mu',
		'constell': 'Ara',
		'desigNo': '',
		'bsNo': '6585',
		'serialNo': 1208,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6846603851142545,
				'y': - 0.4704726331891008,
				'z': - 0.5566827269417606
			},
			'orthogVtr': {
				'x': - 0.7278199581595102,
				'y': - 0.4004777771979041,
				'z': - 0.5566827269417608
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 118.15166666666667,
		'latitude': 1.7211111111111113,
		'magnitude': 5.12,
		'b_v': - 0.12,
		'letter': 'zeta',
		'constell': 'CMi',
		'desigNo': '13',
		'bsNo': '3059',
		'serialNo': 1209,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.0635584695106715,
				'y': - 0.9979781164702266,
				'z': 5.7870652740275e-17
			},
			'orthogVtr': {
				'x': 0.8795221071668206,
				'y': - 0.0560143334906399,
				'z': - 0.47254974071354133
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 346.11541666666665,
		'latitude': - 34.654444444444444,
		'magnitude': 5.12,
		'b_v': 0.31,
		'letter': 'pi',
		'constell': 'PsA',
		'desigNo': '',
		'bsNo': '8767',
		'serialNo': 1210,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2964489188869314,
				'y': - 0.6569631662678705,
				'z': - 0.6931936501859085
			},
			'orthogVtr': {
				'x': - 0.5238495089067833,
				'y': - 0.49503965029082164,
				'z': 0.6931936501859081
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 28.772916666666667,
		'latitude': - 42.41166666666666,
		'magnitude': 5.12,
		'b_v': - 0.06,
		'letter': 'phi',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '558',
		'serialNo': 1211,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5034485736221039,
				'y': 0.028045714910641645,
				'z': 0.8635698996566635
			},
			'orthogVtr': {
				'x': 0.572470154622041,
				'y': 0.7377851587703085,
				'z': - 0.35770236449496284
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 335.6383333333333,
		'latitude': - 21.51,
		'magnitude': 5.12,
		'b_v': 1.06,
		'constell': 'Aqr',
		'desigNo': '47',
		'bsNo': '8516',
		'serialNo': 1212,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.39706691586239745,
				'y': - 0.9177896623559909,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3522166974037847,
				'y': 0.15238088146945578,
				'z': 0.9234302708015169
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 359.9575,
		'latitude': - 52.64805555555556,
		'magnitude': 5.13,
		'b_v': 1.12,
		'letter': 'pi',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '9069',
		'serialNo': 1213,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.79492384447527,
				'y': - 0.606709223174213,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0002730407873153391,
				'y': 0.00035774407914174763,
				'z': 0.999999898733946
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 51.55375,
		'latitude': 64.64694444444446,
		'magnitude': 5.13,
		'b_v': 2.04,
		'constell': '',
		'desigNo': '',
		'bsNo': '1009',
		'serialNo': 1214,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.745298022098454,
				'y': 0.027633082048767854,
				'z': 0.6661585930036618
			},
			'orthogVtr': {
				'x': - 0.6112654760315825,
				'y': 0.4273022896957891,
				'z': 0.6661585930036618
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 125.28125,
		'latitude': 27.15972222222222,
		'magnitude': 5.13,
		'b_v': 0.49,
		'letter': 'chi',
		'constell': 'Cnc',
		'desigNo': '18',
		'bsNo': '3262',
		'serialNo': 1215,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.08560630515093615,
				'y': 0.8697352075476587,
				'z': 0.48603727148279063
			},
			'orthogVtr': {
				'x': - 0.8535656455833394,
				'y': - 0.1875991988507974,
				'z': 0.48603727148279063
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 212.15708333333333,
		'latitude': 43.77166666666667,
		'magnitude': 5.13,
		'b_v': 1.49,
		'letter': 'BY',
		'constell': 'Boo',
		'desigNo': '',
		'bsNo': '5299',
		'serialNo': 1216,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.594906618831216,
				'y': - 0.7219913129462193,
				'z': 0.3532911814650977
			},
			'orthogVtr': {
				'x': - 0.5218873630736689,
				'y': 0.012666363308168838,
				'z': - 0.8529203617598528
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 316.69458333333336,
		'latitude': - 76.955,
		'magnitude': 5.13,
		'b_v': 0.49,
		'letter': 'alpha',
		'constell': 'Oct',
		'desigNo': '',
		'bsNo': '8021',
		'serialNo': 1217,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9860819424612557,
				'y': - 0.1662600455666863,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.025739694978231965,
				'y': 0.15266114198383757,
				'z': 0.9879433403948923
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 19.675833333333333,
		'latitude': 3.7061111111111114,
		'magnitude': 5.13,
		'b_v': 0.07,
		'constell': 'Psc',
		'desigNo': '89',
		'bsNo': '378',
		'serialNo': 1218,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.06862852380417948,
				'y': - 0.9976422834465565,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.33520182213240085,
				'y': 0.02305877227852096,
				'z': 0.9418641257952899
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 114.53708333333333,
		'latitude': - 4.151111111111112,
		'magnitude': 5.14,
		'b_v': 0.44,
		'constell': 'Mon',
		'desigNo': '25',
		'bsNo': '2927',
		'serialNo': 1219,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8937595919414574,
				'y': 0.15619964309818238,
				'z': - 0.4204705260879055
			},
			'orthogVtr': {
				'x': - 0.17215758413759724,
				'y': 0.985069422032735,
				'z': - 8.326672684688674e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 117.1575,
		'latitude': 33.37138888888889,
		'magnitude': 5.14,
		'b_v': 1.64,
		'letter': 'pi',
		'constell': 'Gem',
		'desigNo': '80',
		'bsNo': '3013',
		'serialNo': 1220,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8804646866933297,
				'y': 0.029104710781727605,
				'z': 0.4732175517627478
			},
			'orthogVtr': {
				'x': - 0.28192622924811483,
				'y': - 0.8346153305359367,
				'z': - 0.47321755176274766
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 106.15791666666667,
		'latitude': - 56.776666666666664,
		'magnitude': 5.14,
		'b_v': - 0.03,
		'letter': 'v386',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '2683',
		'serialNo': 1221,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7623724197863923,
				'y': - 0.23929798356700427,
				'z': 0.6012692979105178
			},
			'orthogVtr': {
				'x': 0.628919727385222,
				'y': - 0.49288457867526264,
				'z': 0.6012692979105178
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 183.25,
		'latitude': 77.51916666666666,
		'magnitude': 5.14,
		'b_v': 0.36,
		'constell': '',
		'desigNo': '',
		'bsNo': '4646',
		'serialNo': 1222,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9764416470823009,
				'y': - 0.2157816253604634,
				'z': 1.2245548781765488e-16
			},
			'orthogVtr': {
				'x': - 0.0026437670384228456,
				'y': 0.01196341086590207,
				'z': - 0.9999249408312108
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 116.95458333333333,
		'latitude': 37.47361111111111,
		'magnitude': 5.15,
		'b_v': 1.59,
		'constell': '',
		'desigNo': '',
		'bsNo': '2999',
		'serialNo': 1223,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.863263889680541,
				'y': 0.0706799749887217,
				'z': 0.499779749398889
			},
			'orthogVtr': {
				'x': - 0.35406427949840896,
				'y': - 0.7904800364804011,
				'z': - 0.4997797493988889
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 310.2608333333333,
		'latitude': - 18.075833333333332,
		'magnitude': 5.15,
		'b_v': 1.65,
		'letter': 'upsilon',
		'constell': 'Cap',
		'desigNo': '15',
		'bsNo': '7900',
		'serialNo': 1224,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.45080051014815575,
				'y': - 0.8926247252066026,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6475530604519005,
				'y': 0.3270324490867655,
				'z': 0.6882766966443724
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 222.91416666666666,
		'latitude': - 16.06888888888889,
		'magnitude': 5.15,
		'b_v': 0.4,
		'letter': 'alpha^1',
		'constell': 'Lib',
		'desigNo': '8',
		'bsNo': '5530',
		'serialNo': 1225,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.42247970007104374,
				'y': - 0.5773817513724138,
				'z': - 0.6986710357600386
			},
			'orthogVtr': {
				'x': - 0.5711674133851479,
				'y': 0.7681249858531338,
				'z': - 0.28939901864906614
			}
		}
	},
	{
		'longitude': 38.29416666666667,
		'latitude': 36.223888888888894,
		'magnitude': 5.15,
		'b_v': 1.47,
		'constell': 'Tri',
		'desigNo': '14',
		'bsNo': '736',
		'main': false,
		'serialNo': 1226,
		'letterLabel': {
			'vtr': {
				'x': - 0.22405287922256467,
				'y': 0.7581294684140594,
				'z': 0.6124051081059779
			},
			'orthogVtr': {
				'x': - 0.7408999964094782,
				'y': 0.27573026472649165,
				'z': - 0.6124051081059777
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 348.155,
		'latitude': 8.815277777777778,
		'magnitude': 5.15,
		'b_v': 0.14,
		'constell': 'Peg',
		'desigNo': '59',
		'bsNo': '8826',
		'serialNo': 1227,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.030998061634268395,
				'y': 0.7208406032313572,
				'z': - 0.6924073547471686
			},
			'orthogVtr': {
				'x': 0.25232635695519456,
				'y': - 0.6759463474845827,
				'z': - 0.692407354747169
			},
			'minZoom': 2
		}
	},
	{
		'longitude': 228.71166666666667,
		'latitude': 67.28055555555555,
		'magnitude': 5.15,
		'b_v': 0.55,
		'constell': '',
		'desigNo': '',
		'bsNo': '5691',
		'serialNo': 1228,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7362195956697308,
				'y': - 0.009487904688450899,
				'z': 0.6766762051502336
			},
			'orthogVtr': {
				'x': - 0.6269243490158476,
				'y': - 0.3861025433670888,
				'z': 0.6766762051502337
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 181.14291666666668,
		'latitude': - 42.53194444444444,
		'magnitude': 5.15,
		'b_v': 0.42,
		'constell': '',
		'desigNo': '',
		'bsNo': '4600',
		'serialNo': 1229,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.48571484353877403,
				'y': 0.5139933007534364,
				'z': - 0.7070303936512855
			},
			'orthogVtr': {
				'x': - 0.4703984538848939,
				'y': 0.5280466996734383,
				'z': 0.7070303936512852
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 137.59041666666667,
		'latitude': 21.973611111111108,
		'magnitude': 5.16,
		'b_v': 0.97,
		'letter': 'xi',
		'constell': 'Cnc',
		'desigNo': '77',
		'bsNo': '3627',
		'serialNo': 1230,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4795465381782505,
				'y': 0.8775164486898555,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5488278272671248,
				'y': 0.2999242749406973,
				'z': 0.780277800093367
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 159.06916666666666,
		'latitude': 56.99194444444444,
		'magnitude': 5.16,
		'b_v': 0.35,
		'constell': 'UMa',
		'desigNo': '37',
		'bsNo': '4141',
		'serialNo': 1231,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8284928941103368,
				'y': 0.41557100188240975,
				'z': - 0.3753668429724826
			},
			'orthogVtr': {
				'x': 0.23390637737836417,
				'y': 0.35222275579866347,
				'z': 0.9062157231693374
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 87.82083333333334,
		'latitude': - 52.105555555555554,
		'magnitude': 5.16,
		'b_v': 0.96,
		'constell': '',
		'desigNo': '',
		'bsNo': '2049',
		'serialNo': 1232,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7196359716249245,
				'y': - 0.41288920547756514,
				'z': 0.5582531436038275
			},
			'orthogVtr': {
				'x': 0.693958654649231,
				'y': 0.4547249864411167,
				'z': - 0.5582531436038274
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 5.512083333333333,
		'latitude': 38.06527777777777,
		'magnitude': 5.16,
		'b_v': 0.44,
		'letter': 'rho',
		'constell': 'And',
		'desigNo': '27',
		'bsNo': '82',
		'serialNo': 1233,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.18171325053979806,
				'y': 0.3439601104489893,
				'z': 0.9212338123398314
			},
			'orthogVtr': {
				'x': - 0.5940070222590794,
				'y': 0.7081995534053087,
				'z': - 0.38158753918782884
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 231.65041666666667,
		'latitude': 15.3675,
		'magnitude': 5.16,
		'b_v': 1.65,
		'letter': 'tau^1',
		'constell': 'Ser',
		'desigNo': '9',
		'bsNo': '5739',
		'serialNo': 1234,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7937629739094559,
				'y': - 0.06694394837738649,
				'z': - 0.6045319255639543
			},
			'orthogVtr': {
				'x': 0.10958351873013936,
				'y': 0.9619192413650804,
				'z': - 0.2504053224561127
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 49.97125,
		'latitude': 50.285,
		'magnitude': 5.16,
		'b_v': - 0.07,
		'constell': 'Per',
		'desigNo': '29',
		'bsNo': '987',
		'serialNo': 1235,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7266454457932234,
				'y': 0.6004975522314535,
				'z': 0.33375003501423084
			},
			'orthogVtr': {
				'x': - 0.5505383470536422,
				'y': - 0.21836748596435893,
				'z': - 0.8057438609738511
			},
			'minZoom': 2.9
		}
	},
	{
		'longitude': 44.375416666666666,
		'latitude': - 3.642777777777778,
		'magnitude': 5.16,
		'b_v': 0.08,
		'constell': '',
		'desigNo': '',
		'bsNo': '875',
		'serialNo': 1236,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6083223543052224,
				'y': - 0.43838122013282715,
				'z': 0.6616387375958313
			},
			'orthogVtr': {
				'x': 0.3480030627308854,
				'y': 0.89654064495775,
				'z': 0.27405973850360676
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 39.93416666666667,
		'latitude': 72.89333333333335,
		'magnitude': 5.17,
		'b_v': 0.9,
		'constell': '',
		'desigNo': '',
		'bsNo': '743',
		'serialNo': 1237,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4125195285955282,
				'y': - 0.08188597221666696,
				'z': - 0.9072608919607714
			},
			'orthogVtr': {
				'x': 0.882584116582723,
				'y': - 0.28252400426246066,
				'z': - 0.37579976606086346
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 291.45125,
		'latitude': 11.983055555555556,
		'magnitude': 5.17,
		'b_v': 0.76,
		'constell': 'Aql',
		'desigNo': '31',
		'bsNo': '7373',
		'serialNo': 1238,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2018646275846911,
				'y': 0.9347235322354225,
				'z': - 0.29247664935072887
			},
			'orthogVtr': {
				'x': 0.9117414960257236,
				'y': - 0.2884178462046797,
				'z': - 0.2924766493507289
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 7.812916666666666,
		'latitude': - 23.691111111111113,
		'magnitude': 5.17,
		'b_v': 0.13,
		'constell': '',
		'desigNo': '',
		'bsNo': '118',
		'serialNo': 1239,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.36682901801438406,
				'y': - 0.6108882368907318,
				'z': - 0.7016067513722596
			},
			'orthogVtr': {
				'x': - 0.20586460956643415,
				'y': - 0.6821786635163287,
				'z': 0.7016067513722593
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 12.750833333333333,
		'latitude': - 10.550277777777778,
		'magnitude': 5.17,
		'b_v': 0.51,
		'letter': 'phi^2',
		'constell': 'Cet',
		'desigNo': '19',
		'bsNo': '235',
		'serialNo': 1240,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.18756687481209858,
				'y': - 0.9822518350571928,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.21312940182537773,
				'y': - 0.04069833662222726,
				'z': 0.976175959278726
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 179.2275,
		'latitude': - 17.248333333333335,
		'magnitude': 5.17,
		'b_v': - 0.02,
		'letter': 'eta',
		'constell': 'Crt',
		'desigNo': '30',
		'bsNo': '4567',
		'serialNo': 1241,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.29653837700192764,
				'y': 0.9550209374485268,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.012296795612906882,
				'y': - 0.0038182113819597453,
				'z': 0.9999171016036765
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 66.13833333333334,
		'latitude': - 3.7061111111111114,
		'magnitude': 5.17,
		'b_v': 0.07,
		'letter': 'xi',
		'constell': 'Eri',
		'desigNo': '42',
		'bsNo': '1383',
		'serialNo': 1242,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.49092165749422156,
				'y': 0.8570408474523495,
				'z': 0.15645098913488795
			},
			'orthogVtr': {
				'x': - 0.772033214093847,
				'y': 0.5111778736385315,
				'z': - 0.37770609981613207
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 17.3625,
		'latitude': 55.00555555555555,
		'magnitude': 5.17,
		'b_v': 0.7,
		'letter': 'mu',
		'constell': 'Cas',
		'desigNo': '30',
		'bsNo': '321',
		'main': false,
		'serialNo': 1243,
		'letterLabel': {
			'vtr': {
				'x': 0.8314747487425762,
				'y': - 0.5555625457169243,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.09507941050499938,
				'y': 0.14229924167803434,
				'z': 0.9852465841178429
			},
			'minZoom': 2.2
		}
	},
	{
		'longitude': 161.1425,
		'latitude': 46.11138888888889,
		'magnitude': 5.18,
		'b_v': 0.32,
		'constell': '',
		'desigNo': '',
		'bsNo': '4191',
		'serialNo': 1244,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7394922922169325,
				'y': 0.6731650241595644,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1508374064526384,
				'y': 0.16569948741614798,
				'z': 0.9745726020593166
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 307.81416666666667,
		'latitude': 75.01444444444445,
		'magnitude': 5.18,
		'b_v': 0.1,
		'letter': 'AF',
		'constell': 'Dra',
		'desigNo': '73',
		'bsNo': '7879',
		'main': false,
		'serialNo': 1245,
		'letterLabel': {
			'vtr': {
				'x': 0.40819556569809645,
				'y': 0.1242597844880675,
				'z': - 0.9043980794447708
			},
			'orthogVtr': {
				'x': 0.8990236819416182,
				'y': - 0.22676156542964743,
				'z': 0.3746139502902042
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 82.80041666666666,
		'latitude': - 76.3275,
		'magnitude': 5.18,
		'b_v': 1.13,
		'letter': 'gamma',
		'constell': 'Men',
		'desigNo': '',
		'bsNo': '1953',
		'serialNo': 1246,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3759034416256497,
				'y': - 0.22821830270088211,
				'z': 0.8981163671186047
			},
			'orthogVtr': {
				'x': 0.9261852128959431,
				'y': - 0.061547041042961825,
				'z': 0.3720119798497798
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 236.73458333333335,
		'latitude': 62.545833333333334,
		'magnitude': 5.19,
		'b_v': 0.06,
		'constell': '',
		'desigNo': '',
		'bsNo': '5886',
		'serialNo': 1247,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6053238689069902,
				'y': 0.4559443151739745,
				'z': - 0.652455205506101
			},
			'orthogVtr': {
				'x': 0.7547387288339997,
				'y': - 0.06834951357566782,
				'z': 0.6524552055061007
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 35.83583333333333,
		'latitude': - 23.737222222222222,
		'magnitude': 5.19,
		'b_v': 0.61,
		'letter': 'kappa',
		'constell': 'For',
		'desigNo': '',
		'bsNo': '695',
		'serialNo': 1248,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4767997789993979,
				'y': - 0.8790119286711218,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.47109346122902934,
				'y': - 0.2555337997990948,
				'z': 0.8442591000086936
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 119.98083333333334,
		'latitude': - 60.635555555555555,
		'magnitude': 5.19,
		'b_v': 1.76,
		'constell': '',
		'desigNo': '',
		'bsNo': '3153',
		'serialNo': 1249,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9333891359302298,
				'y': - 0.09358831868428424,
				'z': - 0.34644761152772857
			},
			'orthogVtr': {
				'x': - 0.26218389789651914,
				'y': 0.48134926551052865,
				'z': - 0.8363985224020081
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 157.59166666666667,
		'latitude': - 2.8291666666666666,
		'magnitude': 5.19,
		'b_v': - 0.05,
		'letter': 'delta',
		'constell': 'Sex',
		'desigNo': '29',
		'bsNo': '4116',
		'serialNo': 1250,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.05337857486816101,
				'y': 0.9985743476301823,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3801974038589892,
				'y': - 0.020323369646666957,
				'z': 0.9246820506233965
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 339.81875,
		'latitude': 63.67583333333333,
		'magnitude': 5.19,
		'b_v': 0.08,
		'constell': 'Cep',
		'desigNo': '30',
		'bsNo': '8627',
		'main': false,
		'serialNo': 1251,
		'letterLabel': {
			'vtr': {
				'x': 0.6868913483171832,
				'y': - 0.1997063826513672,
				'z': - 0.6987829679774028
			},
			'orthogVtr': {
				'x': 0.5957665149250962,
				'y': - 0.39593512518933927,
				'z': 0.6987829679774026
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 316.92125,
		'latitude': 38.83638888888889,
		'magnitude': 5.2,
		'b_v': 1.07,
		'letter': 'v1803',
		'constell': 'Cyg',
		'desigNo': '61',
		'bsNo': '8085',
		'main': false,
		'serialNo': 1252,
		'letterLabel': {
			'vtr': {
				'x': - 0.613689260204495,
				'y': - 0.10688647472239687,
				'z': 0.7822792170517365
			},
			'orthogVtr': {
				'x': - 0.5474317877614846,
				'y': 0.7715714926746253,
				'z': - 0.32403066126543534
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 106.15041666666667,
		'latitude': - 42.36388888888889,
		'magnitude': 5.2,
		'b_v': 0.2,
		'constell': '',
		'desigNo': '',
		'bsNo': '2666',
		'serialNo': 1253,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.17474222402842413,
				'y': 0.7388158364020588,
				'z': - 0.6508581374025575
			},
			'orthogVtr': {
				'x': - 0.9629246352226846,
				'y': 0.009750779882581315,
				'z': 0.26959426769303096
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 196.63916666666665,
		'latitude': 35.705555555555556,
		'magnitude': 5.2,
		'b_v': - 0.06,
		'constell': 'CVn',
		'desigNo': '14',
		'bsNo': '4943',
		'serialNo': 1254,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.48320889568379205,
				'y': - 0.7924519996510715,
				'z': 0.3721948298688041
			},
			'orthogVtr': {
				'x': - 0.4014801207897417,
				'y': - 0.1772218431274967,
				'z': - 0.898557806114413
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 209.87625,
		'latitude': - 25.056944444444444,
		'magnitude': 5.2,
		'b_v': - 0.09,
		'constell': 'Hya',
		'desigNo': '47',
		'bsNo': '5250',
		'serialNo': 1255,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.47458483886208874,
				'y': 0.8802097651822803,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3971930339215881,
				'y': 0.21415553366621046,
				'z': 0.8923985103104468
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 105.86958333333334,
		'latitude': 24.18888888888889,
		'magnitude': 5.2,
		'b_v': 0.95,
		'letter': 'omega',
		'constell': 'Gem',
		'desigNo': '42',
		'bsNo': '2630',
		'serialNo': 1256,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2813680820089175,
				'y': 0.8976502463607745,
				'z': 0.3391991120788263
			},
			'orthogVtr': {
				'x': - 0.9266130954742382,
				'y': 0.162271789478599,
				'z': 0.3391991120788264
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 40.30125,
		'latitude': - 54.47555555555556,
		'magnitude': 5.21,
		'b_v': 0.41,
		'letter': 'zeta',
		'constell': 'Hor',
		'desigNo': '',
		'bsNo': '802',
		'serialNo': 1257,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8782525334490884,
				'y': - 0.47819712200122877,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.17971939960386576,
				'y': - 0.3300710329487065,
				'z': 0.926689835173668
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 96.24708333333334,
		'latitude': - 11.540555555555555,
		'magnitude': 5.21,
		'b_v': 1.23,
		'constell': '',
		'desigNo': '',
		'bsNo': '2305',
		'serialNo': 1258,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8825050989397882,
				'y': - 0.4703028283407137,
				'z': 2.776240941900712e-17
			},
			'orthogVtr': {
				'x': 0.4580586206086684,
				'y': 0.8595293158807509,
				'z': - 0.2266972766216055
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 17.14875,
		'latitude': - 41.39388888888889,
		'magnitude': 5.21,
		'b_v': 0.16,
		'letter': 'upsilon',
		'constell': 'Phe',
		'desigNo': '',
		'bsNo': '331',
		'serialNo': 1259,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.36447186684562805,
				'y': - 0.6257983464767927,
				'z': 0.6895916819575011
			},
			'orthogVtr': {
				'x': 0.5944025986659863,
				'y': 0.4137014175394464,
				'z': 0.6895916819575012
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 338.9120833333333,
		'latitude': - 20.618055555555557,
		'magnitude': 5.21,
		'b_v': 0.45,
		'letter': 'upsilon',
		'constell': 'Aqr',
		'desigNo': '59',
		'bsNo': '8592',
		'serialNo': 1260,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.22599322918851178,
				'y': - 0.905034810545399,
				'z': - 0.360331863789483
			},
			'orthogVtr': {
				'x': - 0.4316604542317125,
				'y': - 0.23856194030684444,
				'z': 0.8699180725157428
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 18.66208333333333,
		'latitude': 7.6675,
		'magnitude': 5.21,
		'b_v': 0.32,
		'letter': 'zeta',
		'constell': 'Psc',
		'desigNo': '86',
		'bsNo': '361',
		'serialNo': 1261,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2501281858192532,
				'y': 0.8976174977433727,
				'z': - 0.36293073499456546
			},
			'orthogVtr': {
				'x': - 0.23623335340229623,
				'y': - 0.4200962408298857,
				'z': - 0.8761923026259161
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 89.93166666666667,
		'latitude': 0.5533333333333333,
		'magnitude': 5.21,
		'b_v': 0.01,
		'constell': 'Ori',
		'desigNo': '60',
		'bsNo': '2103',
		'serialNo': 1262,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.12255333904475381,
				'y': 0.9924142243252464,
				'z': 0.009730696064591784
			},
			'orthogVtr': {
				'x': - 0.9924612117499587,
				'y': 0.12255914152687312,
				'z': 4.336808689942018e-19
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 117.01375,
		'latitude': - 46.652499999999996,
		'magnitude': 5.22,
		'b_v': - 0.15,
		'constell': '',
		'desigNo': '',
		'bsNo': '3037',
		'serialNo': 1263,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9190915927482164,
				'y': - 0.3940439621914626,
				'z': 9.689654303850583e-17
			},
			'orthogVtr': {
				'x': 0.24097017677167965,
				'y': 0.5620531839700923,
				'z': - 0.7912203184295177
			},
			'minZoom': 2.8
		}
	},
	{
		'longitude': 102.24791666666667,
		'latitude': 48.76916666666666,
		'magnitude': 5.22,
		'b_v': 1.13,
		'letter': 'psi^6',
		'constell': 'Aur',
		'desigNo': '57',
		'bsNo': '2487',
		'serialNo': 1264,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.11773105577198756,
				'y': 0.6332413114101558,
				'z': 0.7649476060687814
			},
			'orthogVtr': {
				'x': - 0.9831527345829489,
				'y': - 0.18278594169702955,
				'z': 4.163336342344337e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 322.52416666666664,
		'latitude': 46.61833333333333,
		'magnitude': 5.22,
		'b_v': 0.97,
		'constell': 'Cyg',
		'desigNo': '71',
		'bsNo': '8228',
		'main': false,
		'serialNo': 1265,
		'letterLabel': {
			'vtr': {
				'x': - 0.8000004496669794,
				'y': 0.5999994004435595,
				'z': 1.112582550771555e-16
			},
			'orthogVtr': {
				'x': 0.2507403176303535,
				'y': 0.3343209454970003,
				'z': - 0.9084925968419453
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 222.06416666666667,
		'latitude': - 52.45638888888889,
		'magnitude': 5.22,
		'b_v': 0.98,
		'constell': '',
		'desigNo': '',
		'bsNo': '5495',
		'serialNo': 1266,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.14547045282649115,
				'y': - 0.517248745458197,
				'z': - 0.8433813388238899
			},
			'orthogVtr': {
				'x': - 0.879876120898009,
				'y': 0.32214838832968723,
				'z': - 0.3493399887932343
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 191.62541666666667,
		'latitude': 7.5777777777777775,
		'magnitude': 5.22,
		'b_v': 0.32,
		'letter': 'FM',
		'constell': 'Vir',
		'desigNo': '32',
		'bsNo': '4847',
		'serialNo': 1267,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.23437152579117818,
				'y': - 0.3543646621937526,
				'z': - 0.9052600035827403
			},
			'orthogVtr': {
				'x': 0.04859313089105377,
				'y': 0.9257621068984752,
				'z': - 0.37497097095788834
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 149.90583333333333,
		'latitude': - 35.97527777777778,
		'magnitude': 5.23,
		'b_v': 0.3,
		'letter': 'eta',
		'constell': 'Ant',
		'desigNo': '',
		'bsNo': '3947',
		'serialNo': 1268,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.642731702688305,
				'y': 0.7660913511843037,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3108695897437387,
				'y': - 0.2608118998095038,
				'z': 0.9139678610817324
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 194.04166666666666,
		'latitude': 65.34388888888888,
		'magnitude': 5.23,
		'b_v': 0.3,
		'constell': 'Dra',
		'desigNo': '8',
		'bsNo': '4916',
		'main': false,
		'serialNo': 1269,
		'letterLabel': {
			'vtr': {
				'x': 0.9135195090486571,
				'y': 0.40679491956943165,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.04117461961878384,
				'y': - 0.09246383494471518,
				'z': 0.9948643575516036
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 222.19291666666666,
		'latitude': - 26.15972222222222,
		'magnitude': 5.23,
		'b_v': 0.94,
		'constell': 'Hya',
		'desigNo': '56',
		'bsNo': '5516',
		'serialNo': 1270,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5525667715415086,
				'y': 0.8334686334759062,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5024424353015259,
				'y': 0.3331055101644005,
				'z': 0.7978673563358678
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 111.3375,
		'latitude': 40.636944444444445,
		'magnitude': 5.23,
		'b_v': 1.25,
		'constell': 'Aur',
		'desigNo': '66',
		'bsNo': '2805',
		'serialNo': 1271,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.45591964096628934,
				'y': 0.7361691111026661,
				'z': 0.5001922838663949
			},
			'orthogVtr': {
				'x': - 0.8461069651177943,
				'y': 0.18414853444889437,
				'z': 0.5001922838663949
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 137.17333333333335,
		'latitude': 10.596944444444444,
		'magnitude': 5.23,
		'b_v': - 0.09,
		'letter': 'kappa',
		'constell': 'Cnc',
		'desigNo': '76',
		'bsNo': '3623',
		'serialNo': 1272,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2830381038841299,
				'y': 0.8019524880669837,
				'z': 0.5260813992462106
			},
			'orthogVtr': {
				'x': - 0.6326017477596214,
				'y': - 0.5683778585576863,
				'z': 0.5260813992462107
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 135.15375,
		'latitude': 32.349444444444444,
		'magnitude': 5.23,
		'b_v': 0.91,
		'letter': 'sigma^3',
		'constell': 'Cnc',
		'desigNo': '64',
		'bsNo': '3575',
		'serialNo': 1273,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6662176746981412,
				'y': 0.7457573398363585,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4442916040130851,
				'y': 0.3969051372373419,
				'z': 0.8031632976164229
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 56.349583333333335,
		'latitude': - 1.108888888888889,
		'magnitude': 5.24,
		'b_v': - 0.09,
		'constell': 'Eri',
		'desigNo': '24',
		'bsNo': '1146',
		'serialNo': 1274,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.0349098250047251,
				'y': - 0.9993904662934001,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8317707704251109,
				'y': - 0.029054681847506588,
				'z': 0.5543583777026896
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 54.272083333333335,
		'latitude': - 17.41,
		'magnitude': 5.24,
		'b_v': - 0.12,
		'letter': 'EG',
		'constell': 'Eri',
		'desigNo': '20',
		'bsNo': '1100',
		'serialNo': 1275,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8170881699395864,
				'y': 0.36383584822289833,
				'z': 0.4472028601123898
			},
			'orthogVtr': {
				'x': - 0.14802417070381965,
				'y': 0.8820988871973171,
				'z': - 0.4472028601123897
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 101.99958333333333,
		'latitude': 43.55833333333333,
		'magnitude': 5.24,
		'b_v': 0.58,
		'letter': 'psi^5',
		'constell': 'Aur',
		'desigNo': '56',
		'bsNo': '2483',
		'serialNo': 1276,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9769225533573372,
				'y': - 0.213593831235316,
				'z': 8.638301999775571e-17
			},
			'orthogVtr': {
				'x': 0.15140351460057505,
				'y': - 0.6924802425961312,
				'z': - 0.7053708878176054
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 356.27666666666664,
		'latitude': - 18.179722222222225,
		'magnitude': 5.24,
		'b_v': - 0.08,
		'constell': 'Aqr',
		'desigNo': '106',
		'bsNo': '8998',
		'serialNo': 1277,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.26637212138025335,
				'y': - 0.8849614328725266,
				'z': - 0.38195438900422146
			},
			'orthogVtr': {
				'x': - 0.17376884285260252,
				'y': - 0.34568783521525703,
				'z': 0.9221194661419185
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 342.1225,
		'latitude': - 19.521666666666665,
		'magnitude': 5.24,
		'b_v': 0.94,
		'constell': 'Aqr',
		'desigNo': '68',
		'bsNo': '8670',
		'serialNo': 1278,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.21876349621790225,
				'y': - 0.9044090626094942,
				'z': - 0.3663151378148818
			},
			'orthogVtr': {
				'x': - 0.38408722173727233,
				'y': - 0.2652906644470956,
				'z': 0.8843629738152553
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 3.155,
		'latitude': - 35.03527777777778,
		'magnitude': 5.24,
		'b_v': 0.46,
		'letter': 'theta',
		'constell': 'Scl',
		'desigNo': '',
		'bsNo': '35',
		'serialNo': 1279,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5746645035512515,
				'y': - 0.818389093499048,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.03688028145930137,
				'y': - 0.025896958798687243,
				'z': 0.9989840801356455
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 65.52041666666666,
		'latitude': - 63.34527777777778,
		'magnitude': 5.24,
		'b_v': 0.96,
		'letter': 'eta',
		'constell': 'Ret',
		'desigNo': '',
		'bsNo': '1395',
		'serialNo': 1280,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6334997237343691,
				'y': - 0.4266463138403991,
				'z': 0.6454851066561316
			},
			'orthogVtr': {
				'x': 0.7510809161608282,
				'y': - 0.13865941895209738,
				'z': 0.6454851066561317
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 226.695,
		'latitude': 54.489444444444445,
		'magnitude': 5.24,
		'b_v': 0.96,
		'constell': '',
		'desigNo': '',
		'bsNo': '5635',
		'serialNo': 1281,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.17205244331571543,
				'y': - 0.5189886909569742,
				'z': 0.8372865073604487
			},
			'orthogVtr': {
				'x': - 0.90093184816063,
				'y': - 0.2608464387447387,
				'z': - 0.3468154269406981
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 116.80791666666667,
		'latitude': 10.724444444444444,
		'magnitude': 5.25,
		'b_v': 0.02,
		'constell': 'CMi',
		'desigNo': '11',
		'bsNo': '3008',
		'serialNo': 1282,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.29793817406224943,
				'y': 0.8920424202137547,
				'z': 0.3398428533537817
			},
			'orthogVtr': {
				'x': - 0.8455024811260728,
				'y': - 0.41186452801135365,
				'z': 0.33984285335378184
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 154.625,
		'latitude': - 8.156944444444445,
		'magnitude': 5.25,
		'b_v': 0.34,
		'letter': 'epsilon',
		'constell': 'Sex',
		'desigNo': '22',
		'bsNo': '4042',
		'serialNo': 1283,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.15668114591895774,
				'y': 0.9876492386032211,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4189661856625035,
				'y': - 0.06646499536994808,
				'z': 0.9055659775311159
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 158.26833333333335,
		'latitude': 82.46833333333333,
		'magnitude': 5.25,
		'b_v': 0.4,
		'constell': '',
		'desigNo': '',
		'bsNo': '4084',
		'serialNo': 1284,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.005916095483570337,
				'y': 0.04816959504450426,
				'z': 0.9988216507102147
			},
			'orthogVtr': {
				'x': - 0.9925421310601021,
				'y': - 0.1219020839472046,
				'z': 6.071532165918825e-17
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 234.61375,
		'latitude': 40.29722222222222,
		'magnitude': 5.25,
		'b_v': 0.89,
		'letter': 'phi',
		'constell': 'Boo',
		'desigNo': '54',
		'bsNo': '5823',
		'serialNo': 1285,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.35066452778645407,
				'y': - 0.5134922208509275,
				'z': 0.7831731150121827
			},
			'orthogVtr': {
				'x': - 0.8258107832726787,
				'y': - 0.5639472938409804,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 286.9816666666667,
		'latitude': 36.12833333333333,
		'magnitude': 5.25,
		'b_v': - 0.11,
		'letter': 'iota',
		'constell': 'Lyr',
		'desigNo': '18',
		'bsNo': '7262',
		'main': false,
		'serialNo': 1286,
		'letterLabel': {
			'vtr': {
				'x': 0.7479550662434041,
				'y': - 0.6176611712754141,
				'z': 0.24301830461820845
			},
			'orthogVtr': {
				'x': - 0.6204143268589829,
				'y': - 0.5204530889901018,
				'z': 0.5866980869141949
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 25.732916666666668,
		'latitude': - 32.239444444444445,
		'magnitude': 5.25,
		'b_v': 1.04,
		'letter': 'pi',
		'constell': 'Scl',
		'desigNo': '',
		'bsNo': '497',
		'serialNo': 1287,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5735331730606611,
				'y': - 0.8191823358684989,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3008348654837555,
				'y': - 0.21062316338309403,
				'z': 0.9301270164638105
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 65.58333333333333,
		'latitude': 65.18111111111112,
		'magnitude': 5.26,
		'b_v': 0.82,
		'constell': '',
		'desigNo': '',
		'bsNo': '1327',
		'serialNo': 1288,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.07176706863971469,
				'y': - 0.3754119615714995,
				'z': - 0.9240754011269328
			},
			'orthogVtr': {
				'x': 0.9822132976858017,
				'y': - 0.18776857524405738,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 174.195,
		'latitude': - 47.73888888888889,
		'magnitude': 5.26,
		'b_v': 0.26,
		'constell': '',
		'desigNo': '',
		'bsNo': '4466',
		'serialNo': 1289,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4922811569684682,
				'y': 0.5098750911126377,
				'z': - 0.7054691020566852
			},
			'orthogVtr': {
				'x': - 0.5567906200385296,
				'y': 0.43851744717906566,
				'z': 0.705469102056685
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 101.98916666666666,
		'latitude': - 37.95,
		'magnitude': 5.27,
		'b_v': - 0.08,
		'constell': '',
		'desigNo': '',
		'bsNo': '2518',
		'serialNo': 1290,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.966309423579931,
				'y': - 0.2573831733051358,
				'z': 7.793832886044702e-17
			},
			'orthogVtr': {
				'x': 0.19853175015885233,
				'y': 0.7453599184235692,
				'z': - 0.6364147517040075
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 37.83708333333333,
		'latitude': - 79.03277777777778,
		'magnitude': 5.27,
		'b_v': 0.98,
		'letter': 'mu',
		'constell': 'Hyi',
		'desigNo': '',
		'bsNo': '776',
		'serialNo': 1291,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9884904711990526,
				'y': - 0.15128313967086734,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.01765492999137006,
				'y': - 0.1153580637216003,
				'z': 0.993167065795782
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 95.13916666666667,
		'latitude': - 7.831388888888888,
		'magnitude': 5.27,
		'b_v': - 0.18,
		'constell': 'Mon',
		'desigNo': '7',
		'bsNo': '2273',
		'serialNo': 1292,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8379604832938939,
				'y': - 0.5457309121149942,
				'z': 1.9913626263327552e-17
			},
			'orthogVtr': {
				'x': 0.5384677246642682,
				'y': 0.8268079831672709,
				'z': - 0.16260709844823987
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 332.8666666666667,
		'latitude': 86.19500000000001,
		'magnitude': 5.27,
		'b_v': - 0.03,
		'constell': '',
		'desigNo': '',
		'bsNo': '8546',
		'serialNo': 1293,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.001788189494870149,
				'y': - 0.030211893990709105,
				'z': 0.9995419169998948
			},
			'orthogVtr': {
				'x': - 0.9982529637163435,
				'y': 0.05908485788708148,
				'z': 6.093216209368535e-17
			},
			'minZoom': 2.6
		}
	},
	{
		'longitude': 255.56333333333333,
		'latitude': 33.54388888888889,
		'magnitude': 5.27,
		'b_v': 0.03,
		'constell': 'Her',
		'desigNo': '59',
		'bsNo': '6332',
		'serialNo': 1294,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6206656708521705,
				'y': 0.5632908623898407,
				'z': - 0.5454150065534816
			},
			'orthogVtr': {
				'x': 0.7560405394209828,
				'y': 0.6142992981552051,
				'z': - 0.22591829283626305
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 331.3854166666667,
		'latitude': 62.87138888888889,
		'magnitude': 5.27,
		'b_v': 1.41,
		'constell': 'Cep',
		'desigNo': '20',
		'bsNo': '8426',
		'main': false,
		'serialNo': 1295,
		'letterLabel': {
			'vtr': {
				'x': 0.43176624101178485,
				'y': 0.027026753188605562,
				'z': - 0.9015805386845012
			},
			'orthogVtr': {
				'x': 0.8082954587413662,
				'y': - 0.45518773511165056,
				'z': 0.37344688669476156
			},
			'minZoom': 6.3
		}
	},
	{
		'longitude': 50.56,
		'latitude': 21.20888888888889,
		'magnitude': 5.27,
		'b_v': - 0.07,
		'letter': 'tau',
		'constell': 'Ari',
		'desigNo': '61',
		'bsNo': '1005',
		'serialNo': 1296,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.24647763267438608,
				'y': 0.932049428106754,
				'z': 0.26557981880614173
			},
			'orthogVtr': {
				'x': - 0.7671367168560572,
				'y': - 0.020171875958566704,
				'z': - 0.6411664004543761
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 201.91166666666666,
		'latitude': - 12.798333333333334,
		'magnitude': 5.27,
		'b_v': 1.48,
		'constell': 'Vir',
		'desigNo': '68',
		'bsNo': '5064',
		'serialNo': 1297,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4181056037805292,
				'y': - 0.6256207184561116,
				'z': 0.6586246432724622
			},
			'orthogVtr': {
				'x': - 0.08176815597383699,
				'y': - 0.7480157404379004,
				'z': - 0.6586246432724621
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 33.419583333333335,
		'latitude': - 30.6425,
		'magnitude': 5.27,
		'b_v': - 0.01,
		'letter': 'mu',
		'constell': 'For',
		'desigNo': '',
		'bsNo': '652',
		'serialNo': 1298,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.578786558985679,
				'y': - 0.8154790733903089,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3864224209669415,
				'y': - 0.274263449111617,
				'z': 0.8806005184278777
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 60.60583333333334,
		'latitude': - 1.5016666666666667,
		'magnitude': 5.28,
		'b_v': - 0.13,
		'constell': 'Eri',
		'desigNo': '35',
		'bsNo': '1244',
		'serialNo': 1299,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2835540082147492,
				'y': 0.940341361832173,
				'z': - 0.18802991159112006
			},
			'orthogVtr': {
				'x': - 0.8239315191256472,
				'y': - 0.3392217082803611,
				'z': - 0.4539443626950962
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 185.16708333333332,
		'latitude': 48.88722222222222,
		'magnitude': 5.28,
		'b_v': 1.62,
		'constell': 'CVn',
		'desigNo': '3',
		'bsNo': '4690',
		'serialNo': 1300,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7547413124895211,
				'y': 0.6560225234102829,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0388487537815364,
				'y': - 0.04469474502984639,
				'z': 0.9982450371007805
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 289.65958333333333,
		'latitude': 11.628055555555555,
		'magnitude': 5.28,
		'b_v': 0.2,
		'letter': 'omega^1',
		'constell': 'Aql',
		'desigNo': '25',
		'bsNo': '7315',
		'serialNo': 1301,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5272829513326355,
				'y': - 0.7711104716356845,
				'z': 0.35687719143668706
			},
			'orthogVtr': {
				'x': - 0.7831890314316377,
				'y': 0.6039562827728294,
				'z': 0.14782337279469515
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 24.987083333333334,
		'latitude': 73.12833333333333,
		'magnitude': 5.28,
		'b_v': 0.97,
		'constell': 'Cas',
		'desigNo': '40',
		'bsNo': '456',
		'main': false,
		'serialNo': 1302,
		'letterLabel': {
			'vtr': {
				'x': 0.03249598488745987,
				'y': 0.11821159142321738,
				'z': 0.9924565635932812
			},
			'orthogVtr': {
				'x': - 0.9642308361848632,
				'y': 0.26506394426673746,
				'z': 6.591949208711867e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 26.61625,
		'latitude': - 24.965833333333332,
		'magnitude': 5.29,
		'b_v': 0.4,
		'letter': 'epsilon',
		'constell': 'Scl',
		'desigNo': '',
		'bsNo': '514',
		'serialNo': 1303,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.46188970403628454,
				'y': - 0.886937371692767,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3602297929681511,
				'y': - 0.18759659674905121,
				'z': 0.9138063324065429
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 37.299166666666665,
		'latitude': 29.746666666666666,
		'magnitude': 5.29,
		'b_v': 0.31,
		'constell': 'Tri',
		'desigNo': '12',
		'bsNo': '717',
		'main': false,
		'serialNo': 1304,
		'letterLabel': {
			'vtr': {
				'x': 0.7025518342059628,
				'y': - 0.632860146713397,
				'z': 0.3254365605701593
			},
			'orthogVtr': {
				'x': 0.1714935338884998,
				'y': 0.5943966201257422,
				'z': 0.7856733582205317
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 286.1566666666667,
		'latitude': - 87.58138888888888,
		'magnitude': 5.29,
		'b_v': 1.3,
		'letter': 'chi',
		'constell': 'Oct',
		'desigNo': '',
		'bsNo': '6721',
		'serialNo': 1305,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9999309371738566,
				'y': - 0.011752484103917807,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0004763689674470986,
				'y': 0.040530671120085016,
				'z': 0.999178181192505
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 72.3675,
		'latitude': 56.78638888888889,
		'magnitude': 5.29,
		'b_v': 0.25,
		'constell': 'Cam',
		'desigNo': '4',
		'bsNo': '1511',
		'serialNo': 1306,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9808959484531613,
				'y': - 0.19453312907618897,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.10155165918722989,
				'y': 0.5120547411563875,
				'z': 0.8529286034455554
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 295.43083333333334,
		'latitude': - 16.251944444444444,
		'magnitude': 5.3,
		'b_v': 1.11,
		'constell': 'Sgr',
		'desigNo': '54',
		'bsNo': '7476',
		'serialNo': 1307,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.44780311879855816,
				'y': 0.7665182649605842,
				'z': 0.460349993240035
			},
			'orthogVtr': {
				'x': 0.793418348715091,
				'y': 0.5780374011280375,
				'z': - 0.19068321063838503
			},
			'minZoom': 5.5
		}
	},
	{
		'longitude': 304.3833333333333,
		'latitude': 24.72583333333333,
		'magnitude': 5.3,
		'b_v': 0.95,
		'constell': 'Vul',
		'desigNo': '24',
		'bsNo': '7753',
		'serialNo': 1308,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2948909389007021,
				'y': - 0.7342467541457691,
				'z': 0.6114908324583983
			},
			'orthogVtr': {
				'x': - 0.8061755080072459,
				'y': 0.5347208081332844,
				'z': 0.25328779607108265
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 314.76375,
		'latitude': 22.394444444444446,
		'magnitude': 5.3,
		'b_v': 1.42,
		'constell': 'Vul',
		'desigNo': '33',
		'bsNo': '8032',
		'serialNo': 1309,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5050430803453857,
				'y': - 0.8630941356510566,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5665946146165686,
				'y': - 0.33154516715283183,
				'z': 0.7543529312099896
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 132.56041666666667,
		'latitude': - 3.508888888888889,
		'magnitude': 5.3,
		'b_v': - 0.08,
		'letter': 'KX',
		'constell': 'Hya',
		'desigNo': '14',
		'bsNo': '3500',
		'serialNo': 1310,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.09028807593638889,
				'y': 0.9959156908813641,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7321809938156533,
				'y': - 0.06637832275772754,
				'z': 0.6778679152777427
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 306.01125,
		'latitude': 5.4,
		'magnitude': 5.3,
		'b_v': 0.98,
		'constell': '',
		'desigNo': '',
		'bsNo': '7794',
		'serialNo': 1311,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6744661636892106,
				'y': - 0.6077489676389165,
				'z': - 0.4192094779131194
			},
			'orthogVtr': {
				'x': - 0.4499762170711186,
				'y': - 0.7885333332828585,
				'z': 0.41920947791311924
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 358.37833333333333,
		'latitude': 11.044722222222221,
		'magnitude': 5.3,
		'b_v': 0.19,
		'letter': 'HT',
		'constell': 'Peg',
		'desigNo': '82',
		'bsNo': '9039',
		'serialNo': 1312,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.16662848252543816,
				'y': 0.9087911309036978,
				'z': - 0.382535788132363
			},
			'orthogVtr': {
				'x': 0.09852645626495529,
				'y': - 0.37067188146944885,
				'z': - 0.9235230878022321
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 138.73541666666668,
		'latitude': 43.144444444444446,
		'magnitude': 5.3,
		'b_v': - 0.13,
		'constell': 'Lyn',
		'desigNo': '36',
		'bsNo': '3652',
		'serialNo': 1313,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5766896635052845,
				'y': 0.10740035469070178,
				'z': 0.8098729504178253
			},
			'orthogVtr': {
				'x': - 0.6055066217646237,
				'y': - 0.721684195448627,
				'z': - 0.3354603598621763
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 355.3875,
		'latitude': - 31.976388888888888,
		'magnitude': 5.3,
		'b_v': 0.97,
		'letter': 'mu',
		'constell': 'Scl',
		'desigNo': '',
		'bsNo': '8975',
		'serialNo': 1314,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.33445784533307615,
				'y': - 0.6248716347641259,
				'z': - 0.7054597010193885
			},
			'orthogVtr': {
				'x': - 0.4162154319089648,
				'y': - 0.5736648189304181,
				'z': 0.7054597010193882
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 33.695,
		'latitude': 51.14611111111111,
		'magnitude': 5.31,
		'b_v': 0.93,
		'constell': '',
		'desigNo': '',
		'bsNo': '645',
		'serialNo': 1315,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7243916932787862,
				'y': 0.18925812775457643,
				'z': - 0.6629012262679301
			},
			'orthogVtr': {
				'x': 0.45036593941073455,
				'y': - 0.5981074191407101,
				'z': - 0.6629012262679305
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 35.10458333333333,
		'latitude': 47.459722222222226,
		'magnitude': 5.31,
		'b_v': 0.01,
		'constell': 'And',
		'desigNo': '62',
		'bsNo': '670',
		'serialNo': 1316,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7305503445307374,
				'y': - 0.20465296751762832,
				'z': 0.6514701504998136
			},
			'orthogVtr': {
				'x': - 0.40043351991098697,
				'y': 0.6443909055375063,
				'z': 0.6514701504998136
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 175.49208333333334,
		'latitude': 34.10277777777778,
		'magnitude': 5.31,
		'b_v': 0.72,
		'constell': 'UMa',
		'desigNo': '61',
		'bsNo': '4496',
		'serialNo': 1317,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.16528003642786598,
				'y': 0.35034890071153413,
				'z': 0.9219209062216904
			},
			'orthogVtr': {
				'x': - 0.5397028035408316,
				'y': - 0.7502629874979638,
				'z': 0.3818721427923186
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 175.85875,
		'latitude': 66.64805555555556,
		'magnitude': 5.32,
		'b_v': 1.27,
		'constell': 'Dra',
		'desigNo': '3',
		'bsNo': '4504',
		'main': false,
		'serialNo': 1318,
		'letterLabel': {
			'vtr': {
				'x': - 0.011321195754265776,
				'y': 0.02629070211846648,
				'z': 0.999590230799007
			},
			'orthogVtr': {
				'x': - 0.9184637599265663,
				'y': - 0.3955051475032345,
				'z': 6.071532165918825e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 229.015,
		'latitude': 4.875277777777778,
		'magnitude': 5.32,
		'b_v': 1.09,
		'constell': 'Ser',
		'desigNo': '3',
		'bsNo': '5675',
		'serialNo': 1319,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.12896521398255756,
				'y': 0.9916491181776108,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7458690771507988,
				'y': - 0.0970012107856249,
				'z': 0.6589917183518613
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 162.54375,
		'latitude': 10.452222222222222,
		'magnitude': 5.32,
		'b_v': 0.04,
		'constell': 'Leo',
		'desigNo': '53',
		'bsNo': '4227',
		'serialNo': 1320,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.0705471697123693,
				'y': 0.7338498067626271,
				'z': 0.6756386297126808
			},
			'orthogVtr': {
				'x': - 0.3390568997783514,
				'y': - 0.6546394891485418,
				'z': 0.6756386297126811
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 298.25708333333336,
		'latitude': - 39.828611111111115,
		'magnitude': 5.32,
		'b_v': - 0.05,
		'letter': 'v3961',
		'constell': 'Sgr',
		'desigNo': '',
		'bsNo': '7552',
		'serialNo': 1321,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9312478902063963,
				'y': 0.23095870763061377,
				'z': - 0.281842939162457
			},
			'orthogVtr': {
				'x': - 0.024287124524167564,
				'y': - 0.7324113930640239,
				'z': - 0.680429046185099
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 316.01958333333334,
		'latitude': - 38.56194444444444,
		'magnitude': 5.32,
		'b_v': 0.42,
		'letter': 'zeta',
		'constell': 'Mic',
		'desigNo': '',
		'bsNo': '8048',
		'serialNo': 1322,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8250463665262969,
				'y': - 0.46478937600246795,
				'z': 0.32135545590045883
			},
			'orthogVtr': {
				'x': - 0.05205348762787501,
				'y': 0.6288025730801623,
				'z': 0.7758206999774765
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 126.45458333333333,
		'latitude': - 24.10388888888889,
		'magnitude': 5.32,
		'b_v': 1.48,
		'constell': '',
		'desigNo': '',
		'bsNo': '3315',
		'serialNo': 1323,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7801804727550509,
				'y': 0.5690456300964439,
				'z': 0.2598182072139024
			},
			'orthogVtr': {
				'x': - 0.311683178116989,
				'y': - 0.7137245298765436,
				'z': 0.6272566396072663
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 224.20625,
		'latitude': - 33.92583333333333,
		'magnitude': 5.32,
		'b_v': 0.05,
		'constell': '',
		'desigNo': '',
		'bsNo': '5558',
		'serialNo': 1324,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6842628812738955,
				'y': 0.7292354279042859,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4218955896741817,
				'y': 0.3958769428096076,
				'z': 0.8156503892999702
			},
			'minZoom': 1.9
		}
	},
	{
		'longitude': 128.42958333333334,
		'latitude': 20.380555555555556,
		'magnitude': 5.33,
		'b_v': 1.25,
		'letter': 'eta',
		'constell': 'Cnc',
		'desigNo': '33',
		'bsNo': '3366',
		'serialNo': 1325,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5130521005299042,
				'y': 0.8583574675750499,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6303208073883717,
				'y': 0.3767514426733104,
				'z': 0.6787886491514502
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 297.36,
		'latitude': - 56.31888888888889,
		'magnitude': 5.33,
		'b_v': 0.2,
		'letter': 'nu',
		'constell': 'Tel',
		'desigNo': '',
		'bsNo': '7510',
		'serialNo': 1326,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9561570279711301,
				'y': - 0.29285446532606535,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.14424076387585505,
				'y': 0.4709397889708322,
				'z': 0.8702932363293524
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 123.63333333333334,
		'latitude': 68.42055555555557,
		'magnitude': 5.34,
		'b_v': 1.04,
		'constell': '',
		'desigNo': '',
		'bsNo': '3182',
		'serialNo': 1327,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.31327815764384653,
				'y': - 0.3582498713842791,
				'z': - 0.8794963476879395
			},
			'orthogVtr': {
				'x': 0.9275552752684386,
				'y': 0.0832299237987045,
				'z': - 0.3642993152699482
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 253.40791666666667,
		'latitude': 31.67361111111111,
		'magnitude': 5.34,
		'b_v': 0.32,
		'constell': 'Her',
		'desigNo': '53',
		'bsNo': '6279',
		'serialNo': 1328,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3994679253114388,
				'y': - 0.820390675436223,
				'z': 0.4091265284782602
			},
			'orthogVtr': {
				'x': - 0.8839485685616544,
				'y': 0.22638553803882883,
				'z': - 0.40912652847826014
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 216.45333333333335,
		'latitude': - 24.884999999999998,
		'magnitude': 5.34,
		'b_v': 0.96,
		'constell': '',
		'desigNo': '',
		'bsNo': '5390',
		'serialNo': 1329,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.2828689885679764,
				'y': 0.9033740295284028,
				'z': 0.3223360018368195
			},
			'orthogVtr': {
				'x': 0.6225587482277104,
				'y': - 0.08272921926492097,
				'z': 0.7781879472755682
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 156.06416666666667,
		'latitude': - 38.09916666666667,
		'magnitude': 5.34,
		'b_v': 0.25,
		'constell': '',
		'desigNo': '',
		'bsNo': '4086',
		'serialNo': 1330,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.47304551056697686,
				'y': 0.09839755728674052,
				'z': 0.8755260508131273
			},
			'orthogVtr': {
				'x': 0.5088052159537153,
				'y': - 0.7807680667358168,
				'z': 0.3626547644577529
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 56.651666666666664,
		'latitude': 6.10361111111111,
		'magnitude': 5.34,
		'b_v': - 0.1,
		'constell': 'Tau',
		'desigNo': '29',
		'bsNo': '1153',
		'serialNo': 1331,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.19094092670240675,
				'y': - 0.9816015293947061,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8153266342520252,
				'y': 0.15859716845106572,
				'z': 0.5568567299032748
			},
			'minZoom': 1.3
		}
	},
	{
		'longitude': 130.555,
		'latitude': 45.771388888888886,
		'magnitude': 5.35,
		'b_v': 0.99,
		'constell': 'Lyn',
		'desigNo': '34',
		'bsNo': '3422',
		'serialNo': 1332,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8449837135577367,
				'y': 0.5347920379195794,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.28342136233101894,
				'y': 0.44781226769137233,
				'z': 0.8480191650425952
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 288.4066666666667,
		'latitude': - 7.908888888888889,
		'magnitude': 5.35,
		'b_v': 0.09,
		'constell': 'Aql',
		'desigNo': '20',
		'bsNo': '7279',
		'serialNo': 1333,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.40270326156711256,
				'y': - 0.9153305867953991,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8602405368423862,
				'y': 0.3784661792320366,
				'z': 0.3416863619617077
			},
			'minZoom': 1.3
		}
	},
	{
		'longitude': 12.95125,
		'latitude': 64.3425,
		'magnitude': 5.35,
		'b_v': 0.53,
		'constell': '',
		'desigNo': '',
		'bsNo': '233',
		'serialNo': 1334,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6113144393477625,
				'y': 0.3619437768456556,
				'z': 0.7037693930881288
			},
			'orthogVtr': {
				'x': - 0.6695006335350923,
				'y': 0.2376500432326433,
				'z': - 0.7037693930881286
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 17,
		'latitude': - 61.68222222222222,
		'magnitude': 5.36,
		'b_v': 0.88,
		'letter': 'iota',
		'constell': 'Tuc',
		'desigNo': '',
		'bsNo': '332',
		'serialNo': 1335,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8889208613567796,
				'y': - 0.45806080627436435,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.06352838255927852,
				'y': - 0.12328429713187918,
				'z': 0.9903358655981822
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 161.70833333333334,
		'latitude': 30.58972222222222,
		'magnitude': 5.36,
		'b_v': - 0.05,
		'constell': 'LMi',
		'desigNo': '42',
		'bsNo': '4203',
		'serialNo': 1336,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.21155832522707513,
				'y': - 0.7012422481081046,
				'z': - 0.6808100942960577
			},
			'orthogVtr': {
				'x': 0.535914444354286,
				'y': 0.4992928237387657,
				'z': - 0.6808100942960578
			},
			'minZoom': 1.5
		}
	},
	{
		'longitude': 274.64958333333334,
		'latitude': - 56.01583333333333,
		'magnitude': 5.36,
		'b_v': - 0.05,
		'constell': '',
		'desigNo': '',
		'bsNo': '6819',
		'serialNo': 1337,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9985103471970593,
				'y': 0.05456268450514504,
				'z': 1.0169823655114177e-16
			},
			'orthogVtr': {
				'x': 0.030398196852087573,
				'y': - 0.5562943679957734,
				'z': - 0.8304291214572889
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 146.17083333333332,
		'latitude': 13.940833333333334,
		'magnitude': 5.36,
		'b_v': 1.61,
		'letter': 'psi',
		'constell': 'Leo',
		'desigNo': '16',
		'bsNo': '3866',
		'serialNo': 1338,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2863118568026083,
				'y': 0.9581364833123946,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5177007179673038,
				'y': 0.15470014597172443,
				'z': 0.8414593462862394
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 93.6525,
		'latitude': 65.7125,
		'magnitude': 5.36,
		'b_v': 1.34,
		'constell': 'Cam',
		'desigNo': '36',
		'bsNo': '2165',
		'serialNo': 1339,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6984742718882958,
				'y': - 0.3104522860032999,
				'z': - 0.644789166802173
			},
			'orthogVtr': {
				'x': 0.7151552994201785,
				'y': - 0.269814432686234,
				'z': - 0.6447891668021731
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 36.34708333333333,
		'latitude': - 60.23416666666667,
		'magnitude': 5.36,
		'b_v': 0.4,
		'letter': 'lambda',
		'constell': 'Hor',
		'desigNo': '',
		'bsNo': '714',
		'serialNo': 1340,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9082685647606437,
				'y': - 0.41838763637043647,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.12310530222729067,
				'y': - 0.2672466068509937,
				'z': 0.9557323556781774
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 168.33833333333334,
		'latitude': - 49.19611111111111,
		'magnitude': 5.37,
		'b_v': 0.18,
		'constell': '',
		'desigNo': '',
		'bsNo': '4350',
		'serialNo': 1341,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6728772691888215,
				'y': 0.6350942036538649,
				'z': - 0.379330374600107
			},
			'orthogVtr': {
				'x': - 0.3710225071726659,
				'y': 0.15388627184849085,
				'z': 0.9157845349796432
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 150.50375,
		'latitude': 31.836944444444445,
		'magnitude': 5.37,
		'b_v': 0.68,
		'constell': 'LMi',
		'desigNo': '20',
		'bsNo': '3951',
		'serialNo': 1342,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6514392569161853,
				'y': - 0.40386970242174886,
				'z': 0.6422742078071145
			},
			'orthogVtr': {
				'x': - 0.16986680235756596,
				'y': - 0.7474149526484999,
				'z': - 0.6422742078071144
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 281.44916666666666,
		'latitude': 75.4538888888889,
		'magnitude': 5.37,
		'b_v': 0.05,
		'constell': 'Dra',
		'desigNo': '50',
		'bsNo': '7124',
		'main': false,
		'serialNo': 1343,
		'letterLabel': {
			'vtr': {
				'x': 0.3938749288362845,
				'y': 0.2074380700769003,
				'z': - 0.895450717525528
			},
			'orthogVtr': {
				'x': 0.917811010136175,
				'y': - 0.14159918821818201,
				'z': 0.3709078316357934
			},
			'minZoom': 0.8
		}
	},
	{
		'longitude': 26.716666666666665,
		'latitude': - 5.646388888888889,
		'magnitude': 5.37,
		'b_v': 1.52,
		'constell': '',
		'desigNo': '',
		'bsNo': '513',
		'serialNo': 1344,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3687322732065757,
				'y': 0.42583358949904737,
				'z': - 0.8262579892202363
			},
			'orthogVtr': {
				'x': - 0.27181129557807104,
				'y': - 0.8994361728831451,
				'z': - 0.342247265154145
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 120.56416666666667,
		'latitude': 73.86861111111111,
		'magnitude': 5.37,
		'b_v': 1.42,
		'constell': '',
		'desigNo': '',
		'bsNo': '3075',
		'serialNo': 1345,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4107718074139314,
				'y': 0.16299087626924233,
				'z': 0.8970509999363897
			},
			'orthogVtr': {
				'x': - 0.9007250670162024,
				'y': - 0.22501016809965682,
				'z': - 0.3715706903139989
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 187.69166666666666,
		'latitude': 58.30972222222222,
		'magnitude': 5.37,
		'b_v': 0.21,
		'constell': 'UMa',
		'desigNo': '74',
		'bsNo': '4760',
		'serialNo': 1346,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8530113559966925,
				'y': 0.5218923514870515,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.036694710472082046,
				'y': - 0.05997597904722951,
				'z': 0.9975251275836097
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 277.6483333333333,
		'latitude': - 1.972777777777778,
		'magnitude': 5.38,
		'b_v': 0.96,
		'constell': 'Ser',
		'desigNo': '60',
		'bsNo': '6935',
		'serialNo': 1347,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5984421804973419,
				'y': 0.7994387932291267,
				'z': - 0.05257920199037374
			},
			'orthogVtr': {
				'x': 0.7900470444374283,
				'y': - 0.5997604174448259,
				'z': - 0.12693742254391477
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 5.375,
		'latitude': 8.287222222222223,
		'magnitude': 5.38,
		'b_v': 1.34,
		'constell': 'Psc',
		'desigNo': '41',
		'bsNo': '80',
		'serialNo': 1348,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.1447587809705678,
				'y': 0.9894669753619445,
				'z': 1.2193740567990767e-16
			},
			'orthogVtr': {
				'x': - 0.09171939488700126,
				'y': - 0.01341852545441807,
				'z': - 0.9956944791331281
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 282.1041666666667,
		'latitude': - 5.6850000000000005,
		'magnitude': 5.38,
		'b_v': 1.28,
		'letter': 'R',
		'constell': 'Sct',
		'desigNo': '',
		'bsNo': '7066',
		'serialNo': 1349,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8789391195852476,
				'y': - 0.41727089171694337,
				'z': - 0.23097841238621586
			},
			'orthogVtr': {
				'x': - 0.42886796380911557,
				'y': - 0.9033671842712814,
				'z': - 4.163336342344337e-17
			},
			'minZoom': 0.6
		}
	},
	{
		'longitude': 297.93541666666664,
		'latitude': - 10.717777777777778,
		'magnitude': 5.38,
		'b_v': 0.4,
		'constell': 'Aql',
		'desigNo': '51',
		'bsNo': '7553',
		'serialNo': 1350,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8340027585352633,
				'y': 0.42568419952870207,
				'z': - 0.35104467098530323
			},
			'orthogVtr': {
				'x': 0.3042368693037414,
				'y': - 0.885554948226861,
				'z': - 0.3510446709853033
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 279.32458333333335,
		'latitude': 9.1375,
		'magnitude': 5.38,
		'b_v': 0.39,
		'constell': '',
		'desigNo': '',
		'bsNo': '6985',
		'serialNo': 1351,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7045138243659094,
				'y': 0.709690264324741,
				'z': 2.760473447165052e-17
			},
			'orthogVtr': {
				'x': 0.6914257110339709,
				'y': 0.686382491676065,
				'z': - 0.22540976296896387
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 260.32875,
		'latitude': 32.44611111111111,
		'magnitude': 5.38,
		'b_v': 0.62,
		'constell': 'Her',
		'desigNo': '72',
		'bsNo': '6458',
		'serialNo': 1352,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9745532817819185,
				'y': - 0.07175989507859484,
				'z': 0.21235917316283187
			},
			'orthogVtr': {
				'x': - 0.17362926089245476,
				'y': - 0.8408398726134465,
				'z': 0.5126803959440454
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 65.35375,
		'latitude': - 20.598888888888887,
		'magnitude': 5.38,
		'b_v': - 0.03,
		'constell': '',
		'desigNo': '',
		'bsNo': '1367',
		'serialNo': 1353,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3766851794295913,
				'y': - 0.9042489912997717,
				'z': 0.2011020570045021
			},
			'orthogVtr': {
				'x': 0.8400788909815003,
				'y': - 0.24197931639856668,
				'z': 0.48550331344139613
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 219.87208333333334,
		'latitude': 44.32944444444445,
		'magnitude': 5.39,
		'b_v': 0.03,
		'constell': 'Boo',
		'desigNo': '33',
		'bsNo': '5468',
		'serialNo': 1354,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7863408449289478,
				'y': 0.6177929067223323,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.28330939372392905,
				'y': - 0.36060263174454027,
				'z': 0.8886515230430269
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 261.01458333333335,
		'latitude': - 70.1388888888889,
		'magnitude': 5.39,
		'b_v': - 0.04,
		'letter': 'iota',
		'constell': 'Aps',
		'desigNo': '',
		'bsNo': '6411',
		'serialNo': 1355,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.3995391265976928,
				'y': 0.28798006819364397,
				'z': 0.8703079722952888
			},
			'orthogVtr': {
				'x': 0.9151791782489911,
				'y': - 0.1802542789569817,
				'z': - 0.3604933655661364
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 62.975,
		'latitude': 26.525277777777777,
		'magnitude': 5.39,
		'b_v': 0.35,
		'letter': 'IM',
		'constell': 'Tau',
		'desigNo': '44',
		'bsNo': '1287',
		'serialNo': 1356,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.14349453321529904,
				'y': 0.89277396492052,
				'z': 0.42704094241350854
			},
			'orthogVtr': {
				'x': - 0.9022894955787102,
				'y': 0.059242718294312505,
				'z': - 0.4270409424135084
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 202.27291666666667,
		'latitude': 59.85583333333334,
		'magnitude': 5.4,
		'b_v': - 0.01,
		'constell': '',
		'desigNo': '',
		'bsNo': '5085',
		'serialNo': 1357,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.09009739368891632,
				'y': - 0.16765964740133435,
				'z': 0.9817192583848627
			},
			'orthogVtr': {
				'x': - 0.8808674829845335,
				'y': - 0.47336294470574336,
				'z': 6.938893903907228e-17
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 216.8175,
		'latitude': 19.148888888888887,
		'magnitude': 5.4,
		'b_v': 0.23,
		'constell': 'Boo',
		'desigNo': '22',
		'bsNo': '5405',
		'serialNo': 1358,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.39792833351582746,
				'y': 0.9174165037676815,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5193588878683324,
				'y': - 0.22527130904810244,
				'z': 0.8243295353873492
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 82.0475,
		'latitude': 17.97583333333333,
		'magnitude': 5.4,
		'b_v': - 0.09,
		'constell': 'Tau',
		'desigNo': '115',
		'bsNo': '1808',
		'serialNo': 1359,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.010634122806084279,
				'y': - 0.9506888510812191,
				'z': - 0.3099639073537699
			},
			'orthogVtr': {
				'x': 0.9912460357842363,
				'y': - 0.03077307863175414,
				'z': 0.1283912542720891
			},
			'minZoom': 2.3
		}
	},
	{
		'longitude': 233.36416666666668,
		'latitude': - 73.44805555555556,
		'magnitude': 5.4,
		'b_v': - 0.15,
		'letter': 'kappa^1',
		'constell': 'Aps',
		'desigNo': '',
		'bsNo': '5730',
		'serialNo': 1360,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7244696786726308,
				'y': 0.03568716772822755,
				'z': 0.6883822417403812
			},
			'orthogVtr': {
				'x': 0.6680151850843141,
				'y': - 0.2826404106868958,
				'z': - 0.6883822417403812
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 318.5808333333333,
		'latitude': - 27.546944444444446,
		'magnitude': 5.41,
		'b_v': 1.43,
		'constell': '',
		'desigNo': '',
		'bsNo': '8110',
		'serialNo': 1361,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6633962292472398,
				'y': 0.004711277903164224,
				'z': - 0.7482534643294761
			},
			'orthogVtr': {
				'x': - 0.3432852229221132,
				'y': - 0.8866196914401868,
				'z': - 0.30993673301792246
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 215.02958333333333,
		'latitude': 12.924166666666666,
		'magnitude': 5.41,
		'b_v': 0.39,
		'constell': 'Boo',
		'desigNo': '18',
		'bsNo': '5365',
		'serialNo': 1362,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.19011436297592554,
				'y': - 0.7876250639375375,
				'z': 0.5860915352124172
			},
			'orthogVtr': {
				'x': - 0.5717292220587128,
				'y': - 0.5741275198041731,
				'z': - 0.5860915352124172
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 3.115,
		'latitude': - 27.7025,
		'magnitude': 5.41,
		'b_v': 1.35,
		'letter': 'kappa^2',
		'constell': 'Scl',
		'desigNo': '',
		'bsNo': '34',
		'serialNo': 1363,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.46541964469419767,
				'y': 0.8850901391003783,
				'z': 1.2232286295291816e-16
			},
			'orthogVtr': {
				'x': - 0.04258291578120451,
				'y': 0.022391985468367757,
				'z': - 0.9988419766261103
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 102.81125,
		'latitude': - 70.985,
		'magnitude': 5.41,
		'b_v': - 0.11,
		'letter': 'iota',
		'constell': 'Vol',
		'desigNo': '',
		'bsNo': '2602',
		'serialNo': 1364,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.024207194567420494,
				'y': - 0.3167812062709672,
				'z': 0.9481896851815496
			},
			'orthogVtr': {
				'x': 0.9970930125371851,
				'y': - 0.07619399155787339,
				'z': 5.551115123125783e-17
			},
			'minZoom': 1.7
		}
	},
	{
		'longitude': 191.4875,
		'latitude': 45.344722222222224,
		'magnitude': 5.42,
		'b_v': 2.99,
		'letter': 'Y',
		'constell': 'CVn',
		'desigNo': '',
		'bsNo': '4846',
		'serialNo': 1365,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7184209599249932,
				'y': 0.6956085999615381,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.097366723857549,
				'y': - 0.10055984819963383,
				'z': 0.9901552595503972
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 188.62708333333333,
		'latitude': 33.151111111111106,
		'magnitude': 5.42,
		'b_v': 1.01,
		'constell': '',
		'desigNo': '',
		'bsNo': '4783',
		'serialNo': 1366,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.10478528360535345,
				'y': 0.06922518457562685,
				'z': - 0.992082616600158
			},
			'orthogVtr': {
				'x': 0.5512132028832465,
				'y': 0.8343644317486172,
				'z': - 1.8735013540549517e-16
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 343.00666666666666,
		'latitude': - 39.06388888888888,
		'magnitude': 5.43,
		'b_v': 1.44,
		'constell': '',
		'desigNo': '',
		'bsNo': '8685',
		'serialNo': 1367,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.08777748437552349,
				'y': - 0.4274282924089822,
				'z': - 0.8997778437398013
			},
			'orthogVtr': {
				'x': - 0.664021560785525,
				'y': - 0.6482051667239598,
				'z': 0.3727001859998455
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 41.30833333333333,
		'latitude': 44.37027777777778,
		'magnitude': 5.43,
		'b_v': 0.9,
		'constell': 'Per',
		'desigNo': '14',
		'bsNo': '800',
		'serialNo': 1368,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8427495904201099,
				'y': - 0.4194456028801164,
				'z': 0.3373996355529639
			},
			'orthogVtr': {
				'x': - 0.038016962536144394,
				'y': 0.57883955229901,
				'z': 0.8145547760917047
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 133.45333333333335,
		'latitude': - 85.73055555555555,
		'magnitude': 5.43,
		'b_v': 0.31,
		'letter': 'zeta',
		'constell': 'Oct',
		'desigNo': '',
		'bsNo': '3678',
		'serialNo': 1369,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9986844787755841,
				'y': - 0.051276815938005385,
				'z': 1.2228570711634588e-16
			},
			'orthogVtr': {
				'x': 0.00277118427430555,
				'y': 0.05397251510159712,
				'z': - 0.9985385761958954
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 158.28208333333333,
		'latitude': 14.046944444444444,
		'magnitude': 5.43,
		'b_v': 1.7,
		'constell': 'Leo',
		'desigNo': '46',
		'bsNo': '4127',
		'serialNo': 1370,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.428981425741329,
				'y': 0.616770160122603,
				'z': - 0.6599768980436174
			},
			'orthogVtr': {
				'x': - 0.061215807892760626,
				'y': 0.7487877662680942,
				'z': 0.6599768980436167
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 82.95708333333333,
		'latitude': 63.07944444444445,
		'magnitude': 5.43,
		'b_v': 1.7,
		'constell': 'Cam',
		'desigNo': '17',
		'bsNo': '1802',
		'serialNo': 1371,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4077403375926447,
				'y': - 0.3905523326337952,
				'z': - 0.8253585236575302
			},
			'orthogVtr': {
				'x': 0.9114088374226328,
				'y': - 0.22903192889221616,
				'z': - 0.3418746943191846
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 235.03375,
		'latitude': - 52.428888888888885,
		'magnitude': 5.43,
		'b_v': 0.01,
		'constell': '',
		'desigNo': '',
		'bsNo': '5798',
		'serialNo': 1372,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5044777593180483,
				'y': - 0.6085576265636965,
				'z': - 0.6125029024458593
			},
			'orthogVtr': {
				'x': - 0.7895523235754232,
				'y': - 0.038043696351019146,
				'z': - 0.6125029024458595
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 77.57291666666667,
		'latitude': 9.850833333333332,
		'magnitude': 5.43,
		'b_v': 0.25,
		'constell': 'Ori',
		'desigNo': '16',
		'bsNo': '1672',
		'serialNo': 1373,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8667195885790284,
				'y': 0.48777793784020884,
				'z': - 0.104258515862031
			},
			'orthogVtr': {
				'x': - 0.45148963209748705,
				'y': - 0.8560391654074136,
				'z': - 0.2517023229870058
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 102.2975,
		'latitude': 79.54166666666667,
		'magnitude': 5.44,
		'b_v': 0.53,
		'constell': '',
		'desigNo': '',
		'bsNo': '2401',
		'serialNo': 1374,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.006967303316957019,
				'y': 0.1772185179821771,
				'z': 0.9841468658532071
			},
			'orthogVtr': {
				'x': - 0.9992280695997804,
				'y': - 0.03928441069809269,
				'z': 5.984795992119984e-17
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 50.65416666666667,
		'latitude': 77.79666666666667,
		'magnitude': 5.44,
		'b_v': 0.21,
		'constell': '',
		'desigNo': '',
		'bsNo': '961',
		'serialNo': 1375,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9238133914667057,
				'y': 0.06352594904838862,
				'z': - 0.37753578842844115
			},
			'orthogVtr': {
				'x': 0.3586203480482759,
				'y': - 0.2016101681915125,
				'z': - 0.9114520207051622
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 234.35166666666666,
		'latitude': - 44.45416666666667,
		'magnitude': 5.44,
		'b_v': 1.5,
		'constell': '',
		'desigNo': '',
		'bsNo': '5784',
		'serialNo': 1376,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8597527551995185,
				'y': - 0.5107104854287177,
				'z': 9.975743299737685e-17
			},
			'orthogVtr': {
				'x': - 0.29623734060388746,
				'y': - 0.4986991202331971,
				'z': - 0.8145812577702554
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 79.95,
		'latitude': - 50.58777777777778,
		'magnitude': 5.44,
		'b_v': 0.52,
		'letter': 'zeta',
		'constell': 'Pic',
		'desigNo': '',
		'bsNo': '1767',
		'serialNo': 1377,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.08874193846080132,
				'y': - 0.6188227891934162,
				'z': 0.7805019051437992
			},
			'orthogVtr': {
				'x': 0.9898735049448282,
				'y': 0.1419522603139553,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 14.696666666666667,
		'latitude': 29.086388888888887,
		'magnitude': 5.44,
		'b_v': 1.08,
		'constell': 'Psc',
		'desigNo': '68',
		'bsNo': '274',
		'serialNo': 1378,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.38703767131003186,
				'y': 0.8431806762941296,
				'z': 0.3731597353829617
			},
			'orthogVtr': {
				'x': - 0.3683421898296772,
				'y': 0.2296216769668942,
				'z': - 0.900887294093101
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 13.913333333333334,
		'latitude': - 69.43277777777779,
		'magnitude': 5.45,
		'b_v': 1.1,
		'letter': 'lambda^2',
		'constell': 'Tuc',
		'desigNo': '',
		'bsNo': '270',
		'serialNo': 1379,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.38628463078314007,
				'y': 0.05763222949135548,
				'z': 0.9205773786839371
			},
			'orthogVtr': {
				'x': 0.8570320246675845,
				'y': 0.34654652623318544,
				'z': - 0.38131563546475933
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 9.574166666666667,
		'latitude': 35.495555555555555,
		'magnitude': 5.45,
		'b_v': 0.89,
		'constell': '',
		'desigNo': '',
		'bsNo': '157',
		'serialNo': 1380,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.10972422829915998,
				'y': - 0.0793580585143174,
				'z': - 0.9907890251072586
			},
			'orthogVtr': {
				'x': 0.5860377821670494,
				'y': - 0.8102837267727433,
				'z': - 1.8041124150158794e-16
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 320.8154166666667,
		'latitude': - 88.88277777777778,
		'magnitude': 5.45,
		'b_v': 0.28,
		'letter': 'sigma',
		'constell': 'Oct',
		'desigNo': '',
		'bsNo': '7228',
		'serialNo': 1381,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.3824676961812529,
				'y': - 0.017164172548742456,
				'z': - 0.9238094243719979
			},
			'orthogVtr': {
				'x': - 0.9238452542322696,
				'y': - 0.009249975073702715,
				'z': 0.3826543926229638
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 194.25208333333333,
		'latitude': - 85.21777777777778,
		'magnitude': 5.45,
		'b_v': 0.99,
		'letter': 'iota',
		'constell': 'Oct',
		'desigNo': '',
		'bsNo': '4870',
		'serialNo': 1382,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9967287336071854,
				'y': - 0.08081974759807456,
				'z': 1.2243888300093893e-16
			},
			'orthogVtr': {
				'x': - 0.001658777233056467,
				'y': - 0.02045726422041332,
				'z': - 0.9997893522131085
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 187.3275,
		'latitude': - 39.13777777777778,
		'magnitude': 5.45,
		'b_v': - 0.07,
		'constell': '',
		'desigNo': '',
		'bsNo': '4748',
		'serialNo': 1383,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6152821069750423,
				'y': 0.6902278261247857,
				'z': - 0.380806350891638
			},
			'orthogVtr': {
				'x': - 0.17207976506348832,
				'y': 0.35381926510298645,
				'z': 0.9193478569603986
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 337.5054166666667,
		'latitude': 78.91416666666667,
		'magnitude': 5.45,
		'b_v': 0.09,
		'letter': 'rho^2',
		'constell': 'Cep',
		'desigNo': '29',
		'bsNo': '8591',
		'main': false,
		'serialNo': 1384,
		'letterLabel': {
			'vtr': {
				'x': - 0.38866985203112125,
				'y': 0.001289892991237912,
				'z': 0.9213761893483994
			},
			'orthogVtr': {
				'x': - 0.9040886357190537,
				'y': 0.19227500451906843,
				'z': - 0.3816465136757478
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 333.825,
		'latitude': - 27.679444444444446,
		'magnitude': 5.45,
		'b_v': - 0.12,
		'letter': 'lambda',
		'constell': 'PsA',
		'desigNo': '16',
		'bsNo': '8478',
		'serialNo': 1385,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5046181172516206,
				'y': - 0.8633426641498899,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3372504241313352,
				'y': 0.19712065803563544,
				'z': 0.9205463582019283
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 39.95333333333333,
		'latitude': 22.03611111111111,
		'magnitude': 5.45,
		'b_v': 0.17,
		'letter': 'nu',
		'constell': 'Ari',
		'desigNo': '32',
		'bsNo': '773',
		'serialNo': 1386,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.46692294720576766,
				'y': - 0.8842980048449052,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5263800347990495,
				'y': 0.2779367541847539,
				'z': 0.8035391836358667
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 142.93125,
		'latitude': - 73.15861111111111,
		'magnitude': 5.46,
		'b_v': 1.56,
		'constell': '',
		'desigNo': '',
		'bsNo': '3821',
		'serialNo': 1387,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8823646746133601,
				'y': - 0.281872895031666,
				'z': 0.3768026698962291
			},
			'orthogVtr': {
				'x': 0.4098673051908273,
				'y': 0.06698686410015643,
				'z': - 0.9096821160018684
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 191.23625,
		'latitude': - 28.419722222222223,
		'magnitude': 5.46,
		'b_v': 1.35,
		'constell': '',
		'desigNo': '',
		'bsNo': '4839',
		'serialNo': 1388,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.046236195583404194,
				'y': - 0.4115534934752257,
				'z': - 0.9102120281705305
			},
			'orthogVtr': {
				'x': - 0.5037231839157457,
				'y': 0.7772497924091656,
				'z': - 0.377022166703356
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 86.81458333333333,
		'latitude': 49.831944444444446,
		'magnitude': 5.46,
		'b_v': 0.03,
		'letter': 'omicron',
		'constell': 'Aur',
		'desigNo': '27',
		'bsNo': '1971',
		'serialNo': 1389,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9989017727387897,
				'y': - 0.04685347819856531,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.030175285972101284,
				'y': 0.6433278341191516,
				'z': 0.7649959149982849
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 324.64416666666665,
		'latitude': 19.398055555555555,
		'magnitude': 5.46,
		'b_v': 0.32,
		'constell': 'Peg',
		'desigNo': '5',
		'bsNo': '8267',
		'serialNo': 1390,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.1744430944421737,
				'y': 0.9309940209582191,
				'z': - 0.3206551726410881
			},
			'orthogVtr': {
				'x': 0.6146399437037597,
				'y': - 0.15146081848193566,
				'z': - 0.7741300666352013
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 130.1725,
		'latitude': - 79.0261111111111,
		'magnitude': 5.46,
		'b_v': - 0.1,
		'letter': 'eta',
		'constell': 'Cha',
		'desigNo': '',
		'bsNo': '3502',
		'serialNo': 1391,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.923644317923429,
				'y': 0.059439200009978536,
				'z': 0.378613464459384
			},
			'orthogVtr': {
				'x': 0.3630443404177986,
				'y': - 0.18084393621929795,
				'z': 0.9140537607949086
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 282.5254166666667,
		'latitude': - 43.659166666666664,
		'magnitude': 5.46,
		'b_v': 0.13,
		'letter': 'eta^1',
		'constell': 'CrA',
		'desigNo': '',
		'bsNo': '7062',
		'serialNo': 1392,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5788508701666992,
				'y': 0.6436767795963213,
				'z': 0.5006114995840228
			},
			'orthogVtr': {
				'x': 0.8001965445010625,
				'y': - 0.3302629507722524,
				'z': - 0.5006114995840228
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 82.66,
		'latitude': - 47.06583333333333,
		'magnitude': 5.46,
		'b_v': 0.62,
		'constell': '',
		'desigNo': '',
		'bsNo': '1856',
		'serialNo': 1393,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.6457804769407377,
				'y': 0.5578251744723693,
				'z': - 0.5213431214920401
			},
			'orthogVtr': {
				'x': - 0.7585477099134084,
				'y': 0.39090500311208554,
				'z': - 0.52134312149204
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 73.67416666666666,
		'latitude': - 74.90916666666668,
		'magnitude': 5.47,
		'b_v': 1.52,
		'letter': 'eta',
		'constell': 'Men',
		'desigNo': '',
		'bsNo': '1629',
		'serialNo': 1394,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.018884190584539086,
				'y': 0.24913770640424274,
				'z': - 0.9682839411007498
			},
			'orthogVtr': {
				'x': - 0.9971396356678169,
				'y': - 0.07558139308224933,
				'z': - 1.8041124150158794e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 337.41833333333335,
		'latitude': - 39.04277777777778,
		'magnitude': 5.47,
		'b_v': 0.96,
		'letter': 'nu',
		'constell': 'Gru',
		'desigNo': '',
		'bsNo': '8552',
		'serialNo': 1395,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6599341576344229,
				'y': - 0.7513234374005275,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.22407730169804027,
				'y': 0.1968210466756122,
				'z': 0.954489831506466
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 240.32791666666665,
		'latitude': - 16.58361111111111,
		'magnitude': 5.47,
		'b_v': 0.52,
		'constell': 'Lib',
		'desigNo': '49',
		'bsNo': '5954',
		'serialNo': 1396,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7135646020313279,
				'y': 0.42926349728898144,
				'z': 0.5536771700396409
			},
			'orthogVtr': {
				'x': 0.515488541893212,
				'y': - 0.85689647167952,
				'z': 2.7755575615628914e-17
			},
			'minZoom': 1.3
		}
	},
	{
		'longitude': 118.995,
		'latitude': 47.5175,
		'magnitude': 5.47,
		'b_v': 1.46,
		'constell': 'Lyn',
		'desigNo': '26',
		'bsNo': '3066',
		'serialNo': 1397,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9139948039094333,
				'y': - 0.40572589075206467,
				'z': 9.881423692671166e-17
			},
			'orthogVtr': {
				'x': 0.23966881523216307,
				'y': - 0.5399114445846156,
				'z': - 0.806879477376742
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 269.0316666666667,
		'latitude': 26.048333333333336,
		'magnitude': 5.47,
		'b_v': 0.34,
		'letter': 'v441',
		'constell': 'Her',
		'desigNo': '89',
		'bsNo': '6685',
		'serialNo': 1398,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7286335294349707,
				'y': - 0.6103774993862255,
				'z': 0.31069677826806624
			},
			'orthogVtr': {
				'x': - 0.6847354603608302,
				'y': - 0.6592456759799689,
				'z': 0.31069677826806624
			},
			'minZoom': 1.6
		}
	},
	{
		'longitude': 87.11458333333333,
		'latitude': 17.734166666666667,
		'magnitude': 5.47,
		'b_v': 0.3,
		'constell': 'Tau',
		'desigNo': '130',
		'bsNo': '1990',
		'serialNo': 1399,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2413717118693654,
				'y': - 0.9276762552464828,
				'z': - 0.2848797328016063
			},
			'orthogVtr': {
				'x': 0.9692475516244397,
				'y': 0.2159512354945436,
				'z': 0.1180010489716489
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 224.43,
		'latitude': - 11.479444444444445,
		'magnitude': 5.48,
		'b_v': 1.49,
		'letter': 'xi^2',
		'constell': 'Lib',
		'desigNo': '15',
		'bsNo': '5564',
		'serialNo': 1400,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.7143178585175973,
				'y': 0.19471808320708045,
				'z': - 0.6721866296461084
			},
			'orthogVtr': {
				'x': - 0.00019292913432417125,
				'y': 0.9604568474624539,
				'z': 0.27842881844527906
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 242.58708333333334,
		'latitude': 75.83277777777778,
		'magnitude': 5.48,
		'b_v': - 0.09,
		'constell': 'UMi',
		'desigNo': '19',
		'bsNo': '6079',
		'main': false,
		'serialNo': 1401,
		'letterLabel': {
			'vtr': {
				'x': - 0.6846435541427089,
				'y': - 0.2342355624754302,
				'z': 0.6902151150494014
			},
			'orthogVtr': {
				'x': - 0.7201149125922737,
				'y': 0.07097610597633366,
				'z': - 0.6902151150494013
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 321.2866666666667,
		'latitude': - 12.802222222222223,
		'magnitude': 5.48,
		'b_v': 0.3,
		'constell': 'Aqr',
		'desigNo': '18',
		'bsNo': '8187',
		'serialNo': 1402,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4824027318811335,
				'y': 0.8217735381363972,
				'z': - 0.3032752154271872
			},
			'orthogVtr': {
				'x': 0.4339788808057642,
				'y': - 0.5249645277332124,
				'z': - 0.7321711382159377
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 222.97166666666666,
		'latitude': 59.223333333333336,
		'magnitude': 5.48,
		'b_v': 1.37,
		'constell': '',
		'desigNo': '',
		'bsNo': '5552',
		'serialNo': 1403,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9002776747658421,
				'y': - 0.24671694197714145,
				'z': - 0.35865144480352606
			},
			'orthogVtr': {
				'x': 0.22208989029839765,
				'y': 0.4482861739672809,
				'z': - 0.8658611822093785
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 92.425,
		'latitude': - 22.43166666666667,
		'magnitude': 5.49,
		'b_v': - 0.01,
		'constell': '',
		'desigNo': '',
		'bsNo': '2180',
		'serialNo': 1404,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.29369523522985896,
				'y': - 0.8877817733432306,
				'z': 0.3543820420433666
			},
			'orthogVtr': {
				'x': 0.9550986904873463,
				'y': 0.25736983492870646,
				'z': - 0.14678984807583484
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 357.2104166666667,
		'latitude': - 2.6641666666666666,
		'magnitude': 5.49,
		'b_v': 0.94,
		'constell': 'Psc',
		'desigNo': '20',
		'bsNo': '9012',
		'serialNo': 1405,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.06724561390229528,
				'y': - 0.7047409201939677,
				'z': 0.7062706724868754
			},
			'orthogVtr': {
				'x': - 0.0014327067792593157,
				'y': 0.7079404526767921,
				'z': 0.7062706724868755
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 47.1375,
		'latitude': 79.48527777777778,
		'magnitude': 5.49,
		'b_v': 1.57,
		'constell': '',
		'desigNo': '',
		'bsNo': '881',
		'serialNo': 1406,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.01675520888979279,
				'y': 0.13270814558310012,
				'z': 0.9910135271886829
			},
			'orthogVtr': {
				'x': - 0.9921237424964429,
				'y': 0.12526164446809765,
				'z': 5.898059818321144e-17
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 15.81875,
		'latitude': - 31.458055555555553,
		'magnitude': 5.5,
		'b_v': 0.08,
		'letter': 'sigma',
		'constell': 'Scl',
		'desigNo': '',
		'bsNo': '293',
		'serialNo': 1407,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5365823400709862,
				'y': - 0.8438479675415144,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.19621975903416783,
				'y': - 0.12477135872883287,
				'z': 0.9725892834108005
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 204.40166666666667,
		'latitude': 71.15333333333334,
		'magnitude': 5.5,
		'b_v': 1.22,
		'constell': '',
		'desigNo': '',
		'bsNo': '5139',
		'serialNo': 1408,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.32883622582060834,
				'y': 0.23133451317795853,
				'z': - 0.9156151372715368
			},
			'orthogVtr': {
				'x': 0.8973988482245541,
				'y': 0.22547062337697857,
				'z': 0.37926020777197395
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 352.53375,
		'latitude': - 87.38555555555556,
		'magnitude': 5.5,
		'b_v': 1.28,
		'letter': 'tau',
		'constell': 'Oct',
		'desigNo': '',
		'bsNo': '8862',
		'serialNo': 1409,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9228314892425543,
				'y': 0.04405199347932127,
				'z': 0.3826767099430887
			},
			'orthogVtr': {
				'x': 0.38253949140330856,
				'y': 0.011837846580610902,
				'z': - 0.9238633031489192
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 161.8375,
		'latitude': 18.79888888888889,
		'magnitude': 5.5,
		'b_v': 1.13,
		'constell': 'Leo',
		'desigNo': '51',
		'bsNo': '4208',
		'serialNo': 1410,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.41790045888334876,
				'y': - 0.8316636650060306,
				'z': 0.3656429334389271
			},
			'orthogVtr': {
				'x': 0.1275839444548854,
				'y': - 0.45220814008295934,
				'z': - 0.8827401288941404
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 21.910833333333333,
		'latitude': 19.330555555555556,
		'magnitude': 5.5,
		'b_v': 1.11,
		'constell': 'Psc',
		'desigNo': '94',
		'bsNo': '414',
		'serialNo': 1411,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.452791566023829,
				'y': 0.8165117870226369,
				'z': - 0.3581735604295613
			},
			'orthogVtr': {
				'x': - 0.16895322513948052,
				'y': - 0.47300719207865694,
				'z': - 0.8647074672725064
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 296.11083333333335,
		'latitude': 25.814722222222223,
		'magnitude': 5.5,
		'b_v': 0.94,
		'constell': 'Vul',
		'desigNo': '10',
		'bsNo': '7506',
		'serialNo': 1412,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.4751972690843266,
				'y': - 0.8505469624188553,
				'z': 0.22529407487738465
			},
			'orthogVtr': {
				'x': - 0.7856346050343802,
				'y': - 0.2948598698419298,
				'z': 0.5439080110912816
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 34.46458333333333,
		'latitude': - 6.3422222222222215,
		'magnitude': 5.51,
		'b_v': 0.96,
		'constell': 'Cet',
		'desigNo': '67',
		'bsNo': '666',
		'serialNo': 1413,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5573912389177984,
				'y': - 0.07514147871695563,
				'z': 0.8268426482432502
			},
			'orthogVtr': {
				'x': 0.13360068930404148,
				'y': 0.9910352444880479,
				'z': 4.85722573273506e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 45.57666666666667,
		'latitude': - 71.83416666666666,
		'magnitude': 5.51,
		'b_v': - 0.13,
		'letter': 'theta',
		'constell': 'Hyi',
		'desigNo': '',
		'bsNo': '939',
		'serialNo': 1414,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.049841130567460486,
				'y': 0.21701115765685983,
				'z': - 0.9748959017024262
			},
			'orthogVtr': {
				'x': - 0.9746252217977386,
				'y': - 0.223842974059292,
				'z': - 1.8041124150158794e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 62.54708333333333,
		'latitude': 19.654166666666665,
		'magnitude': 5.51,
		'b_v': 1.08,
		'constell': 'Tau',
		'desigNo': '43',
		'bsNo': '1283',
		'serialNo': 1415,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.900190052332541,
				'y': - 0.19709697706336782,
				'z': 0.388343470801325
			},
			'orthogVtr': {
				'x': 0.034095850765080815,
				'y': 0.9208837177660305,
				'z': 0.388343470801325
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 154.7325,
		'latitude': - 29.08,
		'magnitude': 5.52,
		'b_v': 0.28,
		'letter': 'AG',
		'constell': 'Ant',
		'desigNo': '',
		'bsNo': '4049',
		'serialNo': 1416,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5951027226868866,
				'y': - 0.464145795040815,
				'z': - 0.6560651114002212
			},
			'orthogVtr': {
				'x': - 0.1457236652901075,
				'y': 0.7405019804010197,
				'z': - 0.6560651114002214
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 328.0595833333333,
		'latitude': - 69.54694444444445,
		'magnitude': 5.52,
		'b_v': 1.38,
		'letter': 'omicron',
		'constell': 'Ind',
		'desigNo': '',
		'bsNo': '8333',
		'serialNo': 1417,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8594728427172543,
				'y': 0.3462148662575082,
				'z': 0.37608735556226486
			},
			'orthogVtr': {
				'x': 0.416381932780649,
				'y': - 0.047365081563658526,
				'z': - 0.9079551944354518
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 43.11541666666667,
		'latitude': 15.153333333333334,
		'magnitude': 5.52,
		'b_v': - 0.1,
		'letter': 'sigma',
		'constell': 'Ari',
		'desigNo': '43',
		'bsNo': '847',
		'serialNo': 1418,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.347830679189568,
				'y': - 0.9375573681724889,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6185120025676595,
				'y': 0.2294659049604189,
				'z': 0.7515239857386055
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 245.16416666666666,
		'latitude': - 30.947777777777777,
		'magnitude': 5.53,
		'b_v': 0.47,
		'constell': '',
		'desigNo': '',
		'bsNo': '6077',
		'serialNo': 1419,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.44653944060082845,
				'y': - 0.637480357128935,
				'z': - 0.6278704661494001
			},
			'orthogVtr': {
				'x': - 0.8190488706116685,
				'y': 0.5737237554343996,
				'z': - 1.1102230246251565e-16
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 179.14375,
		'latitude': 15.549444444444445,
		'magnitude': 5.53,
		'b_v': 0.12,
		'constell': 'Leo',
		'desigNo': '95',
		'bsNo': '4564',
		'serialNo': 1420,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.013869829188588926,
				'y': 0.0038597679098939454,
				'z': 0.999896359644319
			},
			'orthogVtr': {
				'x': - 0.2680976447866844,
				'y': - 0.9633917442348325,
				'z': 6.071532165918825e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 310.4379166666667,
		'latitude': 32.37027777777778,
		'magnitude': 5.53,
		'b_v': 0.87,
		'constell': 'Cyg',
		'desigNo': '49',
		'bsNo': '7921',
		'main': false,
		'serialNo': 1421,
		'letterLabel': {
			'vtr': {
				'x': - 0.8216718575780155,
				'y': 0.48880088671963384,
				'z': 0.29313657500624757
			},
			'orthogVtr': {
				'x': 0.15727740123691966,
				'y': 0.6887906821914355,
				'z': - 0.7076942950076808
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 65.2375,
		'latitude': 14.07611111111111,
		'magnitude': 5.58,
		'b_v': 0.28,
		'letter': 'v483',
		'constell': 'Tau',
		'desigNo': '57',
		'bsNo': '1351',
		'serialNo': 1422,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5136290059585256,
				'y': - 0.8580123800027928,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7557254641050363,
				'y': 0.452397340589132,
				'z': 0.4735141699369811
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 69.24166666666666,
		'latitude': - 62.043055555555554,
		'magnitude': 5.59,
		'b_v': 1.5,
		'letter': 'R',
		'constell': 'Dor',
		'desigNo': '',
		'bsNo': '1492',
		'serialNo': 1423,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9827633047733626,
				'y': - 0.18486829579714043,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.08104157248744016,
				'y': - 0.43081850924391263,
				'z': 0.8987923428810549
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 298.1279166666667,
		'latitude': 47.073055555555555,
		'magnitude': 5.6,
		'b_v': - 0.08,
		'constell': '',
		'desigNo': '',
		'bsNo': '7589',
		'serialNo': 1424,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.91581938758026,
				'y': - 0.4015903999501448,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2412070869657772,
				'y': - 0.5500682453874405,
				'z': 0.7995274020406469
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 298.5570833333333,
		'latitude': - 3.068055555555556,
		'magnitude': 5.63,
		'b_v': 0.23,
		'letter': 'v1291',
		'constell': 'Aql',
		'desigNo': '',
		'bsNo': '7575',
		'serialNo': 1425,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5375391558384872,
				'y': - 0.7718085017049967,
				'z': - 0.3396517225575852
			},
			'orthogVtr': {
				'x': - 0.6951184677607353,
				'y': - 0.6335984715430055,
				'z': 0.33965172255758497
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 66.10583333333334,
		'latitude': 16.816666666666666,
		'magnitude': 5.64,
		'b_v': 0.31,
		'constell': 'Tau',
		'desigNo': '63',
		'bsNo': '1376',
		'serialNo': 1426,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.876907255833691,
				'y': 0.1768458677448969,
				'z': 0.4469442960009448
			},
			'orthogVtr': {
				'x': - 0.2840803146773786,
				'y': 0.9407577338883879,
				'z': 0.1851303890288864
			},
			'minZoom': 3.1
		}
	},
	{
		'longitude': 211.77333333333334,
		'latitude': - 76.88,
		'magnitude': 5.69,
		'b_v': 1.24,
		'letter': 'theta',
		'constell': 'Aps',
		'desigNo': '',
		'bsNo': '5261',
		'serialNo': 1427,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9809288317314513,
				'y': 0.19436724795595073,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.023231661133854865,
				'y': 0.11724509378441052,
				'z': 0.9928312434167482
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 48.249583333333334,
		'latitude': - 57.25666666666667,
		'magnitude': 5.71,
		'b_v': 2.42,
		'letter': 'TW',
		'constell': 'Hor',
		'desigNo': '',
		'bsNo': '977',
		'serialNo': 1428,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.15883991757311164,
				'y': 0.3709449803366179,
				'z': - 0.9149697820957987
			},
			'orthogVtr': {
				'x': - 0.9192674654045838,
				'y': - 0.3936334933013608,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 266.01958333333334,
		'latitude': 24.32138888888889,
		'magnitude': 5.73,
		'b_v': 0.68,
		'constell': 'Her',
		'desigNo': '84',
		'bsNo': '6608',
		'serialNo': 1429,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.505742686022082,
				'y': - 0.7720270869930305,
				'z': 0.38496559909195194
			},
			'orthogVtr': {
				'x': - 0.8603622254554462,
				'y': - 0.4840970936848266,
				'z': 0.15945797219097016
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 205.27208333333334,
		'latitude': - 50.03805555555555,
		'magnitude': 5.74,
		'b_v': 1.5,
		'letter': 'v744',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5134',
		'serialNo': 1430,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6806772726143279,
				'y': 0.2725274987409002,
				'z': - 0.6800053036383973
			},
			'orthogVtr': {
				'x': - 0.4464774806880609,
				'y': 0.5815931965404117,
				'z': 0.6800053036383971
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 328.8691666666667,
		'latitude': 56.69444444444444,
		'magnitude': 5.74,
		'b_v': 0.66,
		'constell': 'Cep',
		'desigNo': '13',
		'bsNo': '8371',
		'main': false,
		'serialNo': 1431,
		'letterLabel': {
			'vtr': {
				'x': 0.20498679377985018,
				'y': - 0.4161907262132566,
				'z': 0.885870020821305
			},
			'orthogVtr': {
				'x': - 0.8585191714144736,
				'y': 0.3581903485993373,
				'z': 0.36693937712392066
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 39.26083333333333,
		'latitude': 6.969444444444445,
		'magnitude': 5.79,
		'b_v': 0.92,
		'constell': '',
		'desigNo': '',
		'bsNo': '753',
		'serialNo': 1432,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.6329372455062625,
				'y': 0.28749457580781534,
				'z': - 0.7188444283237018
			},
			'orthogVtr': {
				'x': - 0.09337248962258889,
				'y': - 0.9500649829292004,
				'z': - 0.29775511144801203
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 108.37541666666667,
		'latitude': 24.097777777777775,
		'magnitude': 5.85,
		'b_v': 0.4,
		'constell': 'Gem',
		'desigNo': '48',
		'bsNo': '2706',
		'serialNo': 1433,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.14828596416982098,
				'y': 0.8746635871298685,
				'z': 0.46149201746003987
			},
			'orthogVtr': {
				'x': - 0.9461503740312154,
				'y': - 0.2612637686864393,
				'z': 0.19115625255886964
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 353.93875,
		'latitude': 71.7388888888889,
		'magnitude': 5.86,
		'b_v': 1.68,
		'constell': '',
		'desigNo': '',
		'bsNo': '8952',
		'serialNo': 1434,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.010315401560120042,
				'y': 0.03143780438489909,
				'z': - 0.9994524785832044
			},
			'orthogVtr': {
				'x': 0.9501586100938028,
				'y': - 0.31176692522558136,
				'z': - 1.8214596497756474e-16
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 321.625,
		'latitude': 36.743611111111115,
		'magnitude': 5.93,
		'b_v': 0.03,
		'constell': 'Cyg',
		'desigNo': '69',
		'bsNo': '8209',
		'main': false,
		'serialNo': 1435,
		'letterLabel': {
			'vtr': {
				'x': 0.7749878927883913,
				'y': - 0.5377624209311703,
				'z': - 0.33197190342806976
			},
			'orthogVtr': {
				'x': - 0.0689203681938878,
				'y': - 0.5940758896864198,
				'z': 0.8014510715828557
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 314.2995833333333,
		'latitude': 44.99277777777778,
		'magnitude': 5.96,
		'b_v': 0.02,
		'constell': '',
		'desigNo': '',
		'bsNo': '8023',
		'serialNo': 1436,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.0459212403791579,
				'y': - 0.6024931141034034,
				'z': 0.796801912108664
			},
			'orthogVtr': {
				'x': - 0.8682980100359019,
				'y': 0.3703081136212605,
				'z': 0.33004615852022345
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 35.7475,
		'latitude': - 73.56666666666666,
		'magnitude': 5.99,
		'b_v': 1.09,
		'letter': 'kappa',
		'constell': 'Hyi',
		'desigNo': '',
		'bsNo': '715',
		'serialNo': 1437,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8837708031966817,
				'y': - 0.2765914247004644,
				'z': 0.3774206555016029
			},
			'orthogVtr': {
				'x': 0.4077162043906864,
				'y': - 0.05940807627221456,
				'z': 0.9111740652317136
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 295.5704166666667,
		'latitude': 50.566111111111105,
		'magnitude': 5.99,
		'b_v': 0.64,
		'constell': 'Cyg',
		'desigNo': '16',
		'bsNo': '7503',
		'main': false,
		'serialNo': 1438,
		'letterLabel': {
			'vtr': {
				'x': 0.19166856340969174,
				'y': 0.539965511380828,
				'z': - 0.8195733086916058
			},
			'orthogVtr': {
				'x': 0.9423903931437858,
				'y': - 0.3345150922010859,
				'z': - 1.6653345369377348e-16
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 62.17333333333333,
		'latitude': 15.208333333333332,
		'magnitude': 6.02,
		'b_v': 0.4,
		'constell': '',
		'desigNo': '',
		'bsNo': '1279',
		'serialNo': 1439,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.7374503651877347,
				'y': 0.42947031476428094,
				'z': 0.5212698030969627
			},
			'orthogVtr': {
				'x': - 0.5032509657539188,
				'y': 0.8641403042722566,
				'z': 5.551115123125783e-17
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 340.09166666666664,
		'latitude': 37.68444444444444,
		'magnitude': 6.03,
		'b_v': 0.85,
		'constell': '',
		'desigNo': '',
		'bsNo': '8626',
		'serialNo': 1440,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5961041563045784,
				'y': - 0.42540551264370835,
				'z': - 0.6809478575109482
			},
			'orthogVtr': {
				'x': 0.3016330157143967,
				'y': - 0.6673286590446184,
				'z': 0.6809478575109479
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 316.9266666666667,
		'latitude': 38.82833333333333,
		'magnitude': 6.05,
		'b_v': 1.31,
		'constell': 'Cyg',
		'desigNo': '61',
		'bsNo': '8086',
		'main': false,
		'serialNo': 1441,
		'letterLabel': {
			'vtr': {
				'x': - 0.357559950409633,
				'y': - 0.39395566650483677,
				'z': 0.846728890904161
			},
			'orthogVtr': {
				'x': - 0.740483916222723,
				'y': 0.6720740806008361,
				'z': 5.551115123125783e-17
			}
		}
	},
	{
		'longitude': 51.80166666666667,
		'latitude': 49.18111111111111,
		'magnitude': 6.09,
		'b_v': - 0.07,
		'constell': '',
		'desigNo': '',
		'bsNo': '1029',
		'serialNo': 1442,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8820602794988309,
				'y': - 0.47113656547804084,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.24202423678520796,
				'y': 0.45311695501206395,
				'z': 0.85796811938972
			},
			'minZoom': 2.4
		}
	},
	{
		'longitude': 169.46416666666667,
		'latitude': - 7.230277777777778,
		'magnitude': 6.11,
		'b_v': 0.21,
		'letter': 'SV',
		'constell': 'Crt',
		'desigNo': '',
		'bsNo': '4369',
		'serialNo': 1443,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.21770790042382798,
				'y': - 0.6848763451101213,
				'z': - 0.6953759141656048
			},
			'orthogVtr': {
				'x': 0.03671587377080515,
				'y': 0.7177076581809585,
				'z': - 0.6953759141656051
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 344.8883333333333,
		'latitude': - 35.42972222222222,
		'magnitude': 6.15,
		'b_v': 0.58,
		'constell': '',
		'desigNo': '',
		'bsNo': '8732',
		'serialNo': 1444,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.29856550323750963,
				'y': - 0.6583472601397676,
				'z': - 0.690968541500258
			},
			'orthogVtr': {
				'x': - 0.5404074855860346,
				'y': - 0.4801272999732325,
				'z': 0.6909685415002578
			},
			'minZoom': 2.7
		}
	},
	{
		'longitude': 210.8475,
		'latitude': 9.601944444444444,
		'magnitude': 6.18,
		'b_v': 0.85,
		'constell': '',
		'desigNo': '',
		'bsNo': '5270',
		'serialNo': 1445,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.4874533188048099,
				'y': - 0.6246522454157332,
				'z': - 0.6100810063288803
			},
			'orthogVtr': {
				'x': - 0.21404338373805262,
				'y': 0.7628804595706365,
				'z': - 0.6100810063288803
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 298.28583333333336,
		'latitude': 18.717777777777776,
		'magnitude': 6.24,
		'b_v': - 0.03,
		'constell': 'Sge',
		'desigNo': '9',
		'bsNo': '7574',
		'serialNo': 1446,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.5816339928011827,
				'y': - 0.813450612156727,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6784345383070951,
				'y': - 0.4850947106961611,
				'z': 0.5517333585044921
			},
			'minZoom': 1.5
		}
	},
	{
		'longitude': 84.05958333333334,
		'latitude': - 4.4141666666666675,
		'magnitude': 6.24,
		'b_v': - 0.15,
		'constell': '',
		'desigNo': '',
		'bsNo': '1891',
		'serialNo': 1447,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.9848567095995588,
				'y': 0.14755207712130852,
				'z': 0.09102552440891244
			},
			'orthogVtr': {
				'x': - 0.13931857582149312,
				'y': 0.9860551142492763,
				'z': - 0.0910255244089124
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 295.5829166666667,
		'latitude': 50.558611111111105,
		'magnitude': 6.25,
		'b_v': 0.66,
		'constell': 'Cyg',
		'desigNo': '16',
		'bsNo': '7504',
		'main': false,
		'serialNo': 1448,
		'letterLabel': {
			'vtr': {
				'x': 0.5378100425559909,
				'y': 0.3707544615962674,
				'z': - 0.7571667500177125
			},
			'orthogVtr': {
				'x': 0.7971852644212749,
				'y': - 0.5158804799763981,
				'z': 0.3136287368352956
			}
		}
	},
	{
		'longitude': 352.6095833333333,
		'latitude': - 4.437222222222222,
		'magnitude': 6.26,
		'b_v': 1.12,
		'constell': '',
		'desigNo': '',
		'bsNo': '8924',
		'serialNo': 1449,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.023145322559834654,
				'y': 0.9248925500890821,
				'z': 0.3795234707278536
			},
			'orthogVtr': {
				'x': 0.14797458824193996,
				'y': 0.37227430365817626,
				'z': - 0.9162507102700921
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 315.14875,
		'latitude': - 18.96638888888889,
		'magnitude': 6.26,
		'b_v': - 0.11,
		'letter': 'AO',
		'constell': 'Cap',
		'desigNo': '20',
		'bsNo': '8033',
		'serialNo': 1450,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.43621492976704285,
				'y': - 0.8998425056910426,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6001762060197967,
				'y': 0.290946271042975,
				'z': 0.7450763646055825
			},
			'minZoom': 0.7
		}
	},
	{
		'longitude': 62.73833333333334,
		'latitude': 59.95305555555556,
		'magnitude': 6.29,
		'b_v': 1.11,
		'constell': '',
		'desigNo': '',
		'bsNo': '1270',
		'serialNo': 1451,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2645989207107261,
				'y': - 0.4955090726130872,
				'z': - 0.8273198717043108
			},
			'orthogVtr': {
				'x': 0.9366882536028324,
				'y': - 0.07197679712635578,
				'z': 0.34268711128069473
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 98.40041666666667,
		'latitude': - 11.180277777777777,
		'magnitude': 6.3,
		'b_v': 1.1,
		'constell': '',
		'desigNo': '',
		'bsNo': '2392',
		'serialNo': 1452,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5222012998817713,
				'y': 0.8478160169079292,
				'z': - 0.09227027623326226
			},
			'orthogVtr': {
				'x': - 0.8406936627899467,
				'y': - 0.4935707445728818,
				'z': 0.2227601522862532
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 64.19166666666666,
		'latitude': 15.443055555555556,
		'magnitude': 6.31,
		'b_v': 0.4,
		'constell': 'Tau',
		'desigNo': '48',
		'bsNo': '1319',
		'serialNo': 1453,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.13923985437610903,
				'y': 0.9258019506970114,
				'z': 0.35142995182387105
			},
			'orthogVtr': {
				'x': - 0.8969456826716165,
				'y': 0.26830100875289253,
				'z': - 0.3514299518238709
			},
			'minZoom': 2.8
		}
	},
	{
		'longitude': 102.88708333333334,
		'latitude': - 8.0625,
		'magnitude': 6.31,
		'b_v': 0.01,
		'letter': 'v592',
		'constell': 'Mon',
		'desigNo': '',
		'bsNo': '2534',
		'serialNo': 1454,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9552100915392645,
				'y': 0.23098953923547683,
				'z': 0.18497976588084428
			},
			'orthogVtr': {
				'x': - 0.19700158063304515,
				'y': - 0.9627942996521893,
				'z': 0.18497976588084433
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 103.74916666666667,
		'latitude': - 42.38861111111111,
		'magnitude': 6.32,
		'b_v': 2.29,
		'letter': 'NP',
		'constell': 'Pup',
		'desigNo': '',
		'bsNo': '2591',
		'serialNo': 1455,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.20331509240283535,
				'y': 0.7378569780928168,
				'z': - 0.6436070641944222
			},
			'orthogVtr': {
				'x': - 0.9632486889934571,
				'y': - 0.03288345980499831,
				'z': 0.26659077482846105
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 207.10458333333332,
		'latitude': - 62.67666666666666,
		'magnitude': 6.4,
		'b_v': null,
		'letter': 'v766',
		'constell': 'Cen',
		'desigNo': '',
		'bsNo': '5171',
		'serialNo': 1456,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.2669431174908216,
				'y': - 0.3354392818299899,
				'z': - 0.903449976606155
			},
			'orthogVtr': {
				'x': - 0.8728038239122163,
				'y': 0.31332403923030866,
				'z': - 0.3742212332359256
			},
			'minZoom': 1.3
		}
	},
	{
		'longitude': 33.73583333333333,
		'latitude': 58.641666666666666,
		'magnitude': 6.43,
		'b_v': 0.55,
		'constell': '',
		'desigNo': '',
		'bsNo': '641',
		'serialNo': 1457,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8919930977183529,
				'y': 0.45204901683646764,
				'z': 1.1723879737390352e-16
			},
			'orthogVtr': {
				'x': - 0.13064466105479242,
				'y': - 0.25779092880271787,
				'z': - 0.9573274306969953
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 35.057916666666664,
		'latitude': - 2.898888888888889,
		'magnitude': 6.47,
		'b_v': 0.97,
		'letter': 'omicron',
		'constell': 'Cet',
		'desigNo': '68',
		'bsNo': '681',
		'serialNo': 1458,
		'main': true,
		'letterLabel': {
			'vtr': {
				'x': 0.5526182789734719,
				'y': 0.3492289846683105,
				'z': 0.7567378370426175
			},
			'orthogVtr': {
				'x': - 0.1620709516510521,
				'y': 0.935671646490801,
				'z': - 0.3134510752639333
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.448530849170702,
				'y': - 0.6807115483405445,
				'z': - 0.5791820657600059
			},
			'orthogVtr': {
				'x': 0.3612118948302902,
				'y': - 0.730803736809743,
				'z': 0.5791820657600055
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 101.45958333333333,
		'latitude': - 52.22027777777778,
		'magnitude': 6.56,
		'b_v': 1.08,
		'constell': '',
		'desigNo': '',
		'bsNo': '2513',
		'serialNo': 1459,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.462653362672967,
				'y': 0.4900026587248366,
				'z': - 0.7388161208649874
			},
			'orthogVtr': {
				'x': - 0.878144285422084,
				'y': 0.3677086984420787,
				'z': - 0.3060276573621581
			},
			'minZoom': 1.8
		}
	},
	{
		'longitude': 84.05791666666667,
		'latitude': - 4.483888888888889,
		'magnitude': 6.57,
		'b_v': - 0.14,
		'letter': 'v1046',
		'constell': 'Ori',
		'desigNo': '',
		'bsNo': '1890',
		'serialNo': 1460,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.9858702454715824,
				'y': - 0.14027876825240926,
				'z': - 0.09155176825921378
			},
			'orthogVtr': {
				'x': 0.13194061634415272,
				'y': - 0.9870207431899981,
				'z': 0.09155176825921373
			},
			'minZoom': 2.4
		}
	},
	{
		'longitude': 115.38916666666667,
		'latitude': - 31.702777777777776,
		'magnitude': 6.6,
		'b_v': 1.07,
		'letter': 'R',
		'constell': 'Pup',
		'desigNo': '',
		'bsNo': '2974',
		'serialNo': 1461,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.890793320055372,
				'y': 0.04325219020139598,
				'z': - 0.45234556368722156
			},
			'orthogVtr': {
				'x': - 0.27095765337666883,
				'y': 0.8496854953976201,
				'z': - 0.45234556368722173
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 43.61541666666667,
		'latitude': - 49.81888888888889,
		'magnitude': 7.22,
		'b_v': 1.04,
		'letter': 'R',
		'constell': 'Hor',
		'desigNo': '',
		'bsNo': '868',
		'serialNo': 1462,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.8531695567627496,
				'y': - 0.5216336908341459,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.23216469006618817,
				'y': - 0.37972210997910677,
				'z': 0.8954946542997819
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 143.17083333333332,
		'latitude': - 62.86666666666667,
		'magnitude': 7.43,
		'b_v': 0.91,
		'letter': 'R',
		'constell': 'Car',
		'desigNo': '',
		'bsNo': '3816',
		'serialNo': 1463,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': 0.8150629089871295,
				'y': - 0.4474043209324046,
				'z': 0.3681057293828122
			},
			'orthogVtr': {
				'x': 0.4499054105091536,
				'y': 0.08844541707035314,
				'z': - 0.8886858442632253
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 297.8095833333333,
		'latitude': 32.95916666666667,
		'magnitude': 7.91,
		'b_v': 2.1,
		'letter': 'chi',
		'constell': 'Cyg',
		'desigNo': '',
		'bsNo': '7564',
		'main': false,
		'serialNo': 1464,
		'letterLabel': {
			'vtr': {
				'x': 0.8117181392252838,
				'y': - 0.5840493664517091,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.433452078359519,
				'y': - 0.6024163961119747,
				'z': 0.6702341243634748
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 240.05875,
		'latitude': 25.87138888888889,
		'magnitude': 10.08,
		'b_v': 1.34,
		'letter': 'T',
		'constell': 'CrB',
		'desigNo': '',
		'bsNo': '5958',
		'main': false,
		'serialNo': 1465,
		'letterLabel': {
			'vtr': {
				'x': 0.8881684539585752,
				'y': 0.12294194910717121,
				'z': 0.4427663882258499
			},
			'orthogVtr': {
				'x': - 0.09734567736239176,
				'y': - 0.8913370544055114,
				'z': 0.44276638822584996
			},
			'minZoom': 1.4
		}
	},
	{
		'longitude': 147.12458333333333,
		'latitude': 11.346944444444444,
		'magnitude': 10.35,
		'b_v': 1.5,
		'letter': 'R',
		'constell': 'Leo',
		'desigNo': '',
		'bsNo': '3882',
		'serialNo': 1466,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.5176332026121298,
				'y': 0.12368171740327859,
				'z': 0.846616028866502
			},
			'orthogVtr': {
				'x': - 0.2323952343256815,
				'y': - 0.9726214346099473,
				'z': 5.551115123125783e-17
			},
			'minZoom': 0.5
		}
	},
	{
		'longitude': 6.2404166666666665,
		'latitude': 38.67361111111111,
		'magnitude': 10.71,
		'b_v': 2.08,
		'letter': 'R',
		'constell': 'And',
		'desigNo': '',
		'bsNo': '90',
		'serialNo': 1467,
		'main': false,
		'letterLabel': {
			'vtr': {
				'x': - 0.39671829934977054,
				'y': 0.588400872773108,
				'z': 0.7045558912399148
			},
			'orthogVtr': {
				'x': - 0.4901994776933477,
				'y': 0.5131329926912696,
				'z': - 0.7045558912399148
			},
			'minZoom': 2.4
		}
	}
];

let mainStars =
[
	0,
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9,
	10,
	11,
	12,
	13,
	14,
	15,
	16,
	17,
	18,
	19,
	20,
	21,
	22,
	23,
	24,
	25,
	26,
	27,
	28,
	29,
	30,
	31,
	32,
	33,
	34,
	35,
	36,
	37,
	38,
	39,
	40,
	41,
	42,
	43,
	44,
	45,
	46,
	47,
	48,
	49,
	50,
	51,
	52,
	53,
	54,
	55,
	56,
	57,
	58,
	59,
	60,
	61,
	62,
	63,
	64,
	65,
	66,
	67,
	68,
	69,
	70,
	71,
	72,
	73,
	74,
	75,
	76,
	77,
	78,
	79,
	80,
	81,
	82,
	83,
	84,
	85,
	86,
	87,
	88,
	89,
	90,
	91,
	92,
	93,
	94,
	95,
	96,
	97,
	98,
	99,
	100,
	101,
	102,
	103,
	104,
	105,
	106,
	107,
	108,
	109,
	110,
	111,
	112,
	113,
	114,
	115,
	116,
	117,
	118,
	119,
	120,
	121,
	122,
	123,
	124,
	125,
	126,
	127,
	128,
	129,
	130,
	131,
	132,
	133,
	134,
	135,
	136,
	137,
	138,
	139,
	140,
	141,
	142,
	143,
	144,
	145,
	146,
	147,
	148,
	149,
	150,
	151,
	152,
	153,
	154,
	155,
	156,
	157,
	158,
	159,
	160,
	161,
	162,
	163,
	164,
	165,
	166,
	167,
	168,
	169,
	170,
	171,
	172,
	173,
	174,
	175,
	176,
	177,
	178,
	179,
	180,
	181,
	182,
	183,
	184,
	185,
	186,
	187,
	188,
	189,
	190,
	191,
	192,
	193,
	194,
	195,
	196,
	197,
	198,
	199,
	201,
	202,
	203,
	204,
	205,
	206,
	207,
	208,
	210,
	211,
	212,
	214,
	215,
	216,
	217,
	218,
	219,
	220,
	221,
	222,
	223,
	224,
	225,
	226,
	227,
	228,
	229,
	230,
	231,
	232,
	233,
	234,
	235,
	236,
	237,
	238,
	239,
	240,
	241,
	242,
	243,
	244,
	245,
	246,
	247,
	248,
	249,
	250,
	251,
	252,
	253,
	254,
	255,
	256,
	257,
	258,
	259,
	260,
	261,
	263,
	264,
	265,
	266,
	267,
	268,
	269,
	270,
	272,
	273,
	274,
	275,
	276,
	277,
	278,
	279,
	280,
	281,
	282,
	283,
	284,
	285,
	286,
	287,
	288,
	289,
	290,
	291,
	292,
	293,
	294,
	295,
	296,
	297,
	298,
	299,
	300,
	301,
	302,
	303,
	304,
	305,
	306,
	307,
	308,
	309,
	310,
	311,
	312,
	313,
	314,
	315,
	316,
	317,
	318,
	319,
	320,
	321,
	322,
	323,
	324,
	325,
	326,
	327,
	328,
	329,
	330,
	331,
	333,
	334,
	335,
	336,
	337,
	338,
	339,
	340,
	341,
	342,
	343,
	344,
	345,
	346,
	347,
	348,
	349,
	350,
	351,
	353,
	354,
	355,
	356,
	357,
	358,
	359,
	360,
	361,
	362,
	363,
	364,
	365,
	368,
	369,
	370,
	371,
	372,
	373,
	374,
	375,
	376,
	378,
	380,
	381,
	382,
	383,
	384,
	387,
	388,
	389,
	390,
	391,
	392,
	393,
	394,
	395,
	396,
	397,
	398,
	399,
	401,
	402,
	403,
	406,
	407,
	409,
	410,
	411,
	412,
	413,
	414,
	415,
	416,
	417,
	418,
	419,
	421,
	422,
	423,
	424,
	426,
	427,
	428,
	429,
	430,
	431,
	433,
	434,
	435,
	436,
	437,
	438,
	439,
	440,
	441,
	442,
	443,
	444,
	445,
	446,
	447,
	448,
	449,
	450,
	452,
	453,
	454,
	455,
	456,
	457,
	458,
	459,
	460,
	461,
	462,
	520,
	527,
	554,
	597,
	598,
	613,
	628,
	638,
	640,
	701,
	740,
	758,
	848,
	942,
	957,
	1024,
	1083,
	1120,
	1458
];

export { colors, constellations, allStars, mainStars };
