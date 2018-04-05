let colors = [

	'hsl(0,100%,65%)',
	'hsl(60,100%,65%)',
	'hsl(120,100%,65%)',
	'hsl(180,100%,65%)',
	'hsl(240,100%,65%)',
	'hsl(300,100%,65%)',
	'green',
	'grey',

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
		'color': 5,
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
				'latitude': - 32,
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
		'color': 3,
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
				'latitude': - 16,
				'longitude': - 10
			}
		],
		'explan': 'Water Bearer',
		'neighbors': [
			'Aql',
			'Cap',
			'Cet',
			'Del',
			'Equ',
			'Peg',
			'Psc',
			'PsA',
			'Scl'
		],
		'color': 0,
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
			'Her',
			'Oph',
			'Sct',
			'Ser',
			'Sge',
			'Sgr'
		],
		'color': 2,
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
				'latitude': - 61,
				'longitude': 258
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
		'color': 0,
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
		'color': 0,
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
				'latitude': 30,
				'longitude': 213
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
		'color': 4,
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
				'latitude': 72,
				'longitude': 88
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
		'color': 2,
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
				'latitude': 40,
				'longitude': - 175
			}
		],
		'explan': 'Hunting Dogs',
		'neighbors': [
			'Boo',
			'Com',
			'UMa'
		],
		'color': 0,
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
				'latitude': - 20,
				'longitude': 108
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
		'color': 4,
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
				'latitude': 4,
				'longitude': 110
			}
		],
		'explan': 'Orion\'s Smaller Hunting Dog',
		'neighbors': [
			'Cnc',
			'Gem',
			'Hya',
			'Mon'
		],
		'color': 5,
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
		'nom': 'Capricornus',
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
		'color': 3,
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
				'latitude': - 60,
				'longitude': 118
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
		'color': 3,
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
		'nom': 'Centaurus',
		'gen': 'Centauri',
		'labelPos': [
			{
				'latitude': - 55.5,
				'longitude': - 147
			},
			{
				'latitude': - 44,
				'longitude': - 164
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
		'color': 2,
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
		'color': 2,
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
		'nom': 'Chamaeleon',
		'gen': 'Chamaeleontis',
		'labelPos': [
			{
				'latitude': - 75,
				'longitude': 160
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
		'color': 0,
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
				'longitude': - 124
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
				'longitude': 90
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
		'color': 5,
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
				'latitude': 22,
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
		'color': 3,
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
				'longitude': 283
			}
		],
		'explan': 'Southern Crown',
		'neighbors': [
			'Ara',
			'Sco',
			'Sgr',
			'Tel'
		],
		'color': 3,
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
				'latitude': 32,
				'longitude': - 120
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
				'latitude': - 20.5,
				'longitude': 187
			}
		],
		'explan': 'Crow or Raven',
		'neighbors': [
			'Crt',
			'Hya',
			'Vir'
		],
		'color': 2,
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
		'color': 4,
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
		'color': 0,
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
				'latitude': 31,
				'longitude': - 58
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
		'color': 0,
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
				'latitude': - 65,
				'longitude': 95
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
				'latitude': 66,
				'longitude': - 90
			},
			{
				'latitude': 68,
				'longitude': - 150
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
		'color': 5,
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
			'Aqr',
			'Del',
			'Peg'
		],
		'color': 5,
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
				'latitude': - 17,
				'longitude': 63
			},
			{
				'latitude': - 45,
				'longitude': 45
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
		'color': 2,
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
			'Cet',
			'Eri',
			'Hor',
			'Phe',
			'Scl'
		],
		'color': 5,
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
		'color': 1,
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
				'latitude': - 48,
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
		'color': 5,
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
				'latitude': 42,
				'longitude': 264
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
		'color': 0,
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
		'nom': 'Horologium',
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
		'color': 3,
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
				'latitude': - 3,
				'longitude': 135
			},
			{
				'latitude': - 25,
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
		'color': 3,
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
				'latitude': - 77,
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
		'color': 5,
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
				'latitude': 49,
				'longitude': 333.5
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
				'latitude': 17,
				'longitude': 160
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
		'color': 1,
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
				'latitude': 33,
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
		'color': 4,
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
				'latitude': - 17,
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
		'color': 3,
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
				'latitude': - 22.5,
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
		'color': 0,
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
		'color': 5,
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
				'latitude': 35,
				'longitude': 137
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
		'color': 3,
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
				'latitude': 34,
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
		'color': 1,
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
				'longitude': 86
			}
		],
		'explan': 'Table',
		'neighbors': [
			'Cha',
			'Dor',
			'Hyi',
			'Oct',
			'Vol'
		],
		'color': 3,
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
		'nom': 'Microscopium',
		'gen': 'Microscopii',
		'labelPos': [
			{
				'latitude': - 42,
				'longitude': - 49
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
		'nom': 'Monoceros',
		'gen': 'Monocerotis',
		'labelPos': [
			{
				'latitude': - 5,
				'longitude': 115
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
		'color': 0,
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
				'longitude': - 177.5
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
		'color': 5,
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
				'latitude': - 48,
				'longitude': - 118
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
		'color': 4,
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
				'latitude': - 85,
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
		'color': 2,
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
		'color': 5,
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
		'color': 5,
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
		'color': 4,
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
		'color': 3,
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
				'latitude': 55,
				'longitude': 54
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
		'color': 2,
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
				'latitude': - 52,
				'longitude': 13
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
		'color': 3,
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
				'latitude': 2,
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
		'color': 4,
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
				'latitude': - 23.5,
				'longitude': 343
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
		'color': 2,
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
		'color': 4,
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
		'nom': 'Reticulum',
		'gen': 'Reticuli',
		'labelPos': [
			{
				'latitude': - 68,
				'longitude': 62
			}
		],
		'explan': 'Crosshairs',
		'neighbors': [
			'Dor',
			'Eri',
			'Hor',
			'Hyi'
		],
		'color': 1,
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
				'latitude': 15,
				'longitude': 299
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
		'color': 1,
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
		'nom': 'Sagittarius',
		'gen': 'Sagittarii',
		'labelPos': [
			{
				'latitude': - 22,
				'longitude': - 66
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
		'color': 0,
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
			'Sgr'
		],
		'color': 1,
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
				'latitude': - 11,
				'longitude': 276
			}
		],
		'explan': 'Shield',
		'neighbors': [
			'Aql',
			'Sgr',
			'Ser'
		],
		'color': 4,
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
				'latitude': 10,
				'longitude': 241
			},
			{
				'latitude': 2,
				'longitude': 280
			},
			{
				'latitude': - 15,
				'longitude': 270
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
		'color': 1,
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
				'longitude': 159
			}
		],
		'neighbors': [
			'Crt',
			'Hya',
			'Leo'
		],
		'color': 2,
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
				'latitude': 20,
				'longitude': 80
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
		'nom': 'Telescopium',
		'gen': 'Telescopii',
		'labelPos': [
			{
				'latitude': - 57.7,
				'longitude': 290
			}
		],
		'neighbors': [
			'Ara',
			'CrA',
			'Ind',
			'Mic',
			'Pav',
			'Sgr'
		],
		'color': 5,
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
				'latitude': 33.5,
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
		'color': 3,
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
				'latitude': - 71,
				'longitude': - 141
			}
		],
		'explan': 'Southern Triangle',
		'neighbors': [
			'Aps',
			'Ara',
			'Cir',
			'Nor'
		],
		'color': 2,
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
				'longitude': 15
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
		'color': 0,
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
		'color': 2,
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
				'latitude': 82,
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
		'color': 3,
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
		'color': 3,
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
				'latitude': - 5,
				'longitude': - 157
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
				'latitude': - 73,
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
		'color': 2,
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
				'longitude': 290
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
				'x': 0.09492525319848438,
				'y': 0.9460923466387464,
				'z': - 0.3096747776891002
			},
			'orthogVtr': {
				'x': - 0.9770747803385722,
				'y': 0.1480960533049709,
				'z': 0.1529458486583468
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4961150581296845,
				'y': 0.853173166218683,
				'z': - 0.16113782157323434
			},
			'orthogVtr': {
				'x': - 0.8470866420652882,
				'y': - 0.4348778194128858,
				'z': 0.30549223069866777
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
				'x': 0.8224671546623497,
				'y': 0.2997258196872599,
				'z': - 0.4834379096786049
			},
			'orthogVtr': {
				'x': - 0.5651747381960126,
				'y': 0.5265816381416006,
				'z': - 0.6350506229248007
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.35301692825183995,
				'y': - 0.5828154011488497,
				'z': 0.7319188865928662
			},
			'orthogVtr': {
				'x': 0.9334097458034967,
				'y': 0.1656804055970315,
				'z': - 0.3182707175350182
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
				'x': - 0.568731135994619,
				'y': - 0.02836425862689576,
				'z': - 0.8220342838244744
			},
			'orthogVtr': {
				'x': 0.2538418937147587,
				'y': 0.9445691322563743,
				'z': - 0.20821490672798923
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6219142719520974,
				'y': 0.3647010547824555,
				'z': 0.6929760305976369
			},
			'orthogVtr': {
				'x': - 0.033368404167975874,
				'y': - 0.8717846737696058,
				'z': 0.48875150351042906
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
				'x': 0.653415346696812,
				'y': - 0.005818820906433125,
				'z': 0.7569772295283022
			},
			'orthogVtr': {
				'x': 0.6596458634100949,
				'y': - 0.4861904170708671,
				'z': - 0.5731371679052116
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.325947287778956,
				'y': 0.19380957197588428,
				'z': 0.9253087135654063
			},
			'orthogVtr': {
				'x': 0.8693921129171274,
				'y': - 0.44592917614662686,
				'z': - 0.21284859374373052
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
				'x': - 0.7517345802298825,
				'y': 0.566559866288336,
				'z': - 0.3374982056218157
			},
			'orthogVtr': {
				'x': 0.6471105394567642,
				'y': 0.5351293080433706,
				'z': - 0.5430327553628779
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8091459389173064,
				'y': 0.5138394981861909,
				'z': - 0.28504704811205156
			},
			'orthogVtr': {
				'x': 0.5737070497414622,
				'y': 0.5859372223364864,
				'z': - 0.5723091756712888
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
				'x': - 0.8523896483612229,
				'y': 0.43099654193749126,
				'z': 0.2960977342104375
			},
			'orthogVtr': {
				'x': - 0.5073492162163197,
				'y': - 0.5445640232094283,
				'z': - 0.6678673501756519
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5621996328889641,
				'y': 0.619195783849483,
				'z': 0.5482044819613738
			},
			'orthogVtr': {
				'x': - 0.8172532732318649,
				'y': - 0.31449097888355876,
				'z': - 0.4829001051901559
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
				'x': - 0.5974377392242729,
				'y': - 0.8019152506752416,
				'z': - 0.00028015184109280247
			},
			'orthogVtr': {
				'x': 0.7787156511715658,
				'y': - 0.5802370763715928,
				'z': 0.2385935242712814
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.40628323629264995,
				'y': - 0.8891860324771041,
				'z': 0.21043319974566121
			},
			'orthogVtr': {
				'x': 0.8934561262516124,
				'y': 0.4348463334436844,
				'z': 0.11244917409233054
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
				'x': - 0.659197253478103,
				'y': - 0.7137288651270841,
				'z': 0.23674899807883165
			},
			'orthogVtr': {
				'x': 0.6225620299114017,
				'y': - 0.6945819565703057,
				'z': - 0.3605168852072829
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5170255651280665,
				'y': - 0.841351232261309,
				'z': 0.15752037638470867
			},
			'orthogVtr': {
				'x': 0.7448550631394557,
				'y': - 0.532898762694197,
				'z': - 0.40150945646959735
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
				'x': - 0.6818810342231904,
				'y': - 0.21228433782891515,
				'z': - 0.6999811533743256
			},
			'orthogVtr': {
				'x': - 0.5401177020620359,
				'y': - 0.4992040590828842,
				'z': 0.6775456997977315
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.38386652319962744,
				'y': - 0.022657511951492654,
				'z': 0.9231105727478143
			},
			'orthogVtr': {
				'x': 0.7805993654114072,
				'y': 0.5419925920568073,
				'z': - 0.3113015593839056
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
				'x': 0.6239320206684215,
				'y': - 0.776233743796897,
				'z': - 0.09038809974589433
			},
			'orthogVtr': {
				'x': 0.7812982860567798,
				'y': 0.6171168577121042,
				'z': 0.09348674843140634
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9801372213159932,
				'y': 0.19810841345207342,
				'z': 0.0091697279384863
			},
			'orthogVtr': {
				'x': - 0.19760871843520603,
				'y': - 0.9716609993207047,
				'z': - 0.1297139036398371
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
				'x': - 0.8525501644542863,
				'y': 0.4763073049700083,
				'z': 0.21515010648655727
			},
			'orthogVtr': {
				'x': 0.30907943962131357,
				'y': 0.12751820172544198,
				'z': 0.9424484114433449
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6375959149186213,
				'y': 0.08359015977821121,
				'z': - 0.7658225215200579
			},
			'orthogVtr': {
				'x': - 0.6448591568604282,
				'y': 0.4859446735250178,
				'z': 0.5899274888373331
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
				'x': 0.8811194718609174,
				'y': 0.02961063037502995,
				'z': - 0.47196576875482377
			},
			'orthogVtr': {
				'x': 0.09899508801380642,
				'y': - 0.9874739701954539,
				'z': 0.12286224292095244
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8315966448699217,
				'y': 0.2657743030190649,
				'z': - 0.48765873323034026
			},
			'orthogVtr': {
				'x': 0.3076013188925119,
				'y': - 0.9514965323633655,
				'z': 0.0059814309390566756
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
				'x': - 0.17743454643379794,
				'y': 0.14801819314489298,
				'z': 0.972937611684302
			},
			'orthogVtr': {
				'x': 0.8764129298087993,
				'y': - 0.42595740146530836,
				'z': 0.2246345222820368
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8940344355757717,
				'y': - 0.4456354888603974,
				'z': 0.045950397961993725
			},
			'orthogVtr': {
				'x': 0.016884010451365956,
				'y': - 0.06897901443998244,
				'z': - 0.9974752256361891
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
				'x': - 0.9027338882285988,
				'y': 0.3660077444066215,
				'z': - 0.22607489484251256
			},
			'orthogVtr': {
				'x': - 0.2636875494197354,
				'y': - 0.8859818657642663,
				'z': - 0.38145118929934446
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.93753854903654,
				'y': 0.02756676824430515,
				'z': - 0.34678745992181464
			},
			'orthogVtr': {
				'x': 0.07403422009968744,
				'y': - 0.9582095849642279,
				'z': - 0.276321055182035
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
				'x': - 0.26251220389696805,
				'y': 0.9534272553151777,
				'z': - 0.14853892293713342
			},
			'orthogVtr': {
				'x': 0.31417406484878807,
				'y': 0.23000302449090743,
				'z': 0.9210826595379074
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3044001729003555,
				'y': - 0.2645906933322959,
				'z': - 0.9150586318592754
			},
			'orthogVtr': {
				'x': - 0.273785563820826,
				'y': 0.9444134091883349,
				'z': - 0.18200213621982447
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
				'x': 0.567738339842632,
				'y': 0.6042078330796828,
				'z': 0.5591118599331321
			},
			'orthogVtr': {
				'x': 0.7493417785307187,
				'y': - 0.6605044611096251,
				'z': - 0.047124895784532966
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5118114035463346,
				'y': 0.6505867300518715,
				'z': 0.5610579238192296
			},
			'orthogVtr': {
				'x': 0.7885993981602952,
				'y': - 0.6148740971784188,
				'z': - 0.006390136167948424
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
				'x': - 0.5409669309715146,
				'y': - 0.8137159415750101,
				'z': - 0.21265264169992124
			},
			'orthogVtr': {
				'x': 0.7423240543452561,
				'y': - 0.34309762618946255,
				'z': - 0.5755336803729014
			},
			'minZoom': 0.6
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.73654482164481,
				'y': 0.3517085781239745,
				'z': 0.5777566977389594
			},
			'orthogVtr': {
				'x': - 0.5488095733244214,
				'y': - 0.8100312899784563,
				'z': - 0.20653658630689367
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
				'x': 0.5186682860890983,
				'y': 0.8524749337730129,
				'z': - 0.06534291311301492
			},
			'orthogVtr': {
				'x': 0.16410321552379817,
				'y': - 0.17426717016677024,
				'z': - 0.9709279520421772
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4622374765165193,
				'y': - 0.8691304268363896,
				'z': - 0.17592275705785096
			},
			'orthogVtr': {
				'x': - 0.2868504342745416,
				'y': - 0.04116868295721536,
				'z': 0.957090365587323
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
				'x': 0.7867990557822394,
				'y': - 0.3889642826320964,
				'z': 0.4792223206995634
			},
			'orthogVtr': {
				'x': 0.37278395145478027,
				'y': - 0.3193370801892972,
				'z': - 0.8712381733796648
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.25100605349882493,
				'y': - 0.02389896728157516,
				'z': 0.9676904466149386
			},
			'orthogVtr': {
				'x': 0.8336765498375306,
				'y': - 0.5026909819264727,
				'z': - 0.22865954373432668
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
				'x': - 0.5146526598796962,
				'y': - 0.2788175582771597,
				'z': 0.8107980074439727
			},
			'orthogVtr': {
				'x': - 0.7257481423847234,
				'y': 0.6451850647330253,
				'z': - 0.23880089210588307
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.1697752994302732,
				'y': 0.5199567636284627,
				'z': - 0.8371507102430099
			},
			'orthogVtr': {
				'x': 0.8733579301749563,
				'y': - 0.4729143289383503,
				'z': - 0.11661030522773673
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
				'x': - 0.7074297974573189,
				'y': 0.48523800709629805,
				'z': 0.513894111796107
			},
			'orthogVtr': {
				'x': 0.6013429728434838,
				'y': 0.03116754986500625,
				'z': 0.798382873593349
			}
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7353175121289282,
				'y': 0.4831981181898772,
				'z': 0.47521335727679764
			},
			'orthogVtr': {
				'x': 0.5669025010310556,
				'y': 0.054285525447730354,
				'z': 0.8219943041479048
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
				'x': 0.1311576201231962,
				'y': 0.9728653809304658,
				'z': 0.19060595287303883
			},
			'orthogVtr': {
				'x': - 0.481408889047394,
				'y': - 0.10557330709604208,
				'z': 0.8701147960901244
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.14133377349442527,
				'y': - 0.9748848459194531,
				'z': - 0.17211711613442418
			},
			'orthogVtr': {
				'x': 0.47852022343894024,
				'y': 0.08492531884414585,
				'z': - 0.873960002505359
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
				'x': 0.656704952013646,
				'y': - 0.7160465776780602,
				'z': 0.23667679353137402
			},
			'orthogVtr': {
				'x': 0.7201618412206258,
				'y': 0.5022769705949729,
				'z': - 0.4786280050933659
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.656704952013646,
				'y': - 0.7160465776780602,
				'z': 0.23667679353137402
			},
			'orthogVtr': {
				'x': 0.7201618412206258,
				'y': 0.5022769705949729,
				'z': - 0.4786280050933659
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
				'x': - 0.8162712205670314,
				'y': 0.24014299799252936,
				'z': 0.5253880803645711
			},
			'orthogVtr': {
				'x': - 0.4636876898345239,
				'y': - 0.8148016357197748,
				'z': - 0.3479827879713333
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.13494320516324648,
				'y': 0.8463321526510454,
				'z': 0.5152787777206798
			},
			'orthogVtr': {
				'x': - 0.9290292302238605,
				'y': - 0.0727478690100828,
				'z': 0.36278428431252807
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
				'x': - 0.842091517718674,
				'y': 0.5389548444975923,
				'z': 0.020237375789275678
			},
			'orthogVtr': {
				'x': 0.05781817517690519,
				'y': 0.052904361457435364,
				'z': 0.9969243638100103
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7411052265981426,
				'y': 0.5118475619194587,
				'z': 0.43448258476723983
			},
			'orthogVtr': {
				'x': 0.40401003539942265,
				'y': - 0.17687076984552558,
				'z': 0.8974924078067783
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
				'x': 0.7133049714010236,
				'y': 0.5174524151459748,
				'z': 0.4726933634336141
			},
			'orthogVtr': {
				'x': 0.6953688845268484,
				'y': - 0.6067381600393752,
				'z': - 0.38513753333571665
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8620480525679751,
				'y': 0.352863592034669,
				'z': 0.36381374421557056
			},
			'orthogVtr': {
				'x': 0.49921440569888437,
				'y': - 0.7151052245682167,
				'z': - 0.4892948956794364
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
				'x': 0.9865046485997631,
				'y': 0.056870612248295926,
				'z': 0.1535392840727151
			},
			'orthogVtr': {
				'x': - 0.07292129785804735,
				'y': 0.9922089435849891,
				'z': 0.10101433853002166
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8929204971660536,
				'y': 0.41278837708139493,
				'z': 0.17971850624583913
			},
			'orthogVtr': {
				'x': - 0.4256781919842403,
				'y': 0.9040567515449703,
				'z': 0.03846383827680247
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
				'x': 0.41599600289202077,
				'y': - 0.8202557799067578,
				'z': - 0.39259111185483847
			},
			'orthogVtr': {
				'x': 0.9008114451777733,
				'y': 0.31262265994861715,
				'z': 0.30134002841206264
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.657489929243783,
				'y': - 0.695692988186427,
				'z': - 0.28934107750412025
			},
			'orthogVtr': {
				'x': 0.7431156889263018,
				'y': 0.5353164841213396,
				'z': 0.4015162944384147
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
				'x': - 0.9644453848516913,
				'y': 0.2642483791540065,
				'z': 0.004230100797105528
			},
			'orthogVtr': {
				'x': - 0.05670430499217376,
				'y': - 0.2225377918476693,
				'z': 0.9732736269903332
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9641898264455185,
				'y': 0.26521308146273825,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.060895460794161395,
				'y': - 0.22138720854420457,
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
				'x': - 0.44908752217432435,
				'y': 0.8912173602457308,
				'z': - 0.0636554335776373
			},
			'orthogVtr': {
				'x': - 0.8879050076918354,
				'y': - 0.4530992161151327,
				'z': - 0.07953488336330083
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.44746101890323936,
				'y': 0.8920454891525226,
				'z': - 0.06350969882397212
			},
			'orthogVtr': {
				'x': - 0.8887257967556627,
				'y': - 0.45146664121522123,
				'z': - 0.0796513028823711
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
				'y': - 0.6384365936744852,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.20265266706271168,
				'y': 0.2443102039114251,
				'z': 0.9482849892290439
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7696744219845948,
				'y': - 0.6384365936744852,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.20265266706271168,
				'y': 0.2443102039114251,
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
				'x': - 0.8917788278060613,
				'y': 0.44410127159067436,
				'z': - 0.08662899542528249
			},
			'orthogVtr': {
				'x': - 0.44534946270800363,
				'y': - 0.8953404895935215,
				'z': - 0.0054095988877230425
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.910644295184341,
				'y': 0.40397471124747125,
				'z': - 0.08678364085896187
			},
			'orthogVtr': {
				'x': - 0.4053795620226494,
				'y': - 0.9141471240487183,
				'z': - 0.001564061310305044
			},
			'minZoom': 0.5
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
				'x': - 0.928254790850803,
				'y': 0.23608691055149877,
				'z': 0.2874126196407884
			},
			'orthogVtr': {
				'x': 0.0767490365286004,
				'y': - 0.6345213136614427,
				'z': 0.7690853580073467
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
				'x': - 0.5812885832247784,
				'y': - 0.2590284871268413,
				'z': - 0.7713675037680223
			},
			'orthogVtr': {
				'x': 0.6040526118120911,
				'y': 0.4977827269347647,
				'z': - 0.6223606662767024
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8351244383941966,
				'y': 0.5500610624255982,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.07309683455018091,
				'y': - 0.11097850233740249,
				'z': 0.9911309826645975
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
				'x': 0.5313105319330371,
				'y': 0.7242521583944908,
				'z': 0.4395087367936555
			},
			'orthogVtr': {
				'x': 0.8422703870263953,
				'y': - 0.39583121238213687,
				'z': - 0.36592109319154276
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5313105319330371,
				'y': 0.7242521583944908,
				'z': 0.4395087367936555
			},
			'orthogVtr': {
				'x': 0.8422703870263953,
				'y': - 0.39583121238213687,
				'z': - 0.36592109319154276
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
				'x': - 0.8315622931705411,
				'y': 0.5349156109790144,
				'z': 0.14956417254108267
			},
			'orthogVtr': {
				'x': - 0.3835763170059614,
				'y': - 0.3583059454723664,
				'z': - 0.8511674679352447
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.4031346521128866,
				'y': 0.3455555191363548,
				'z': 0.8473923739686513
			},
			'orthogVtr': {
				'x': - 0.8222585303034131,
				'y': 0.5432395830794211,
				'z': 0.1696515980442514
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
				'x': 0.8858160418042799,
				'y': 0.4640365719231601,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.05255638269708577,
				'y': 0.10032676239146202,
				'z': 0.9935654821831548
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8858160418042799,
				'y': 0.4640365719231601,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.05255638269708577,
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
				'x': 0.8543136258537012,
				'y': 0.30214283761482075,
				'z': - 0.4229159897175395
			},
			'orthogVtr': {
				'x': - 0.4465628466186511,
				'y': 0.8430326810120884,
				'z': - 0.299795801780841
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9623848972954487,
				'y': 0.1736752676045103,
				'z': 0.20893111515552237
			},
			'orthogVtr': {
				'x': - 0.05554688791534011,
				'y': - 0.8785392973560531,
				'z': 0.47442939015627317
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
				'x': 0.7930993457414804,
				'y': 0.6090922982475118,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.18094184127556104,
				'y': - 0.23560445000831615,
				'z': 0.9548563207164148
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7930993457414804,
				'y': 0.6090922982475118,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.18094184127556104,
				'y': - 0.23560445000831615,
				'z': 0.9548563207164148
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
				'x': - 0.2717633458961797,
				'y': - 0.6894696588891696,
				'z': - 0.6713987438911139
			},
			'orthogVtr': {
				'x': - 0.9599408146404036,
				'y': 0.24368849118178637,
				'z': 0.1383096224167465
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3876554480043861,
				'y': - 0.6543021838438725,
				'z': - 0.6493164912811455
			},
			'orthogVtr': {
				'x': - 0.9192741361627046,
				'y': 0.32655955579395113,
				'z': 0.21975877480084968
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
				'x': 0.07777977023482738,
				'y': 0.40735668568785527,
				'z': - 0.9099510085535505
			},
			'orthogVtr': {
				'x': - 0.9521036075186148,
				'y': 0.30107670314794266,
				'z': 0.053399806849892054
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
				'x': 0.07141228697545805,
				'y': - 0.7058218958120861,
				'z': - 0.7047806301688263
			},
			'orthogVtr': {
				'x': 0.9974437210065037,
				'y': 0.05231249243988981,
				'z': 0.04867675584328814
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9999936797223834,
				'y': 0.0035553502341494586,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0025163111198794386,
				'y': 0.70774889965139,
				'z': 0.7064595977270002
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
				'x': 0.1566705603557313,
				'y': 0.3230230270684814,
				'z': 0.933332984256603
			},
			'orthogVtr': {
				'x': 0.981871542629542,
				'y': - 0.15302346670266265,
				'z': - 0.11185746471551533
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9935382453259911,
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
				'x': 0.4361281292638977,
				'y': 0.8800152611930299,
				'z': 0.18805689280676866
			},
			'orthogVtr': {
				'x': - 0.8853058296110436,
				'y': 0.3821245803939859,
				'z': 0.2649799862544759
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.500953033991307,
				'y': 0.849058558725692,
				'z': 0.16776656874823226
			},
			'orthogVtr': {
				'x': - 0.8503059536504669,
				'y': 0.446705292926519,
				'z': 0.2782699524885922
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
				'x': - 0.7972145042390806,
				'y': 0.05245349300575458,
				'z': 0.601413057143202
			},
			'orthogVtr': {
				'x': 0.4685507620345738,
				'y': - 0.5744186657116297,
				'z': 0.6711954855918592
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.24447170610692198,
				'y': - 0.5408709713961026,
				'z': 0.8047932512230749
			},
			'orthogVtr': {
				'x': 0.8918096025977258,
				'y': - 0.2004164782333779,
				'z': - 0.40559692795559565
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
				'x': - 0.4917926273904867,
				'y': 0.2464116177482367,
				'z': 0.8351175523739509
			},
			'orthogVtr': {
				'x': 0.8062725330180013,
				'y': 0.49098659037511205,
				'z': 0.329934494366015
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4917926273904867,
				'y': 0.2464116177482367,
				'z': 0.8351175523739509
			},
			'orthogVtr': {
				'x': 0.8062725330180013,
				'y': 0.49098659037511205,
				'z': 0.329934494366015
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
				'x': - 0.7999266353925213,
				'y': 0.011477879641688206,
				'z': 0.5999880301043775
			},
			'orthogVtr': {
				'x': - 0.6000391040025346,
				'y': - 0.0013140364236846535,
				'z': - 0.7999695912821393
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.2015298362708311,
				'y': - 0.009467253171944866,
				'z': - 0.9794366218444307
			},
			'orthogVtr': {
				'x': 0.9794464117220584,
				'y': - 0.006621142663479647,
				'z': 0.201595850737593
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
				'x': 0.9815923163046488,
				'y': 0.12729924671603593,
				'z': - 0.14237775934886668
			},
			'orthogVtr': {
				'x': - 0.16437411002874733,
				'y': 0.942684263045101,
				'z': - 0.29039203184552415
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
				'x': - 0.2845360809222419,
				'y': - 0.9024634397784965,
				'z': 0.32341762245829425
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
				'x': - 0.19110257815854442,
				'y': 0.9815700711722813,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5958140304922717,
				'y': - 0.11599945910547448,
				'z': 0.7947010548349561
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.19110257815854442,
				'y': 0.9815700711722813,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5958140304922717,
				'y': - 0.11599945910547448,
				'z': 0.7947010548349561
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
				'x': - 0.6212169521932711,
				'y': 0.6108449366738851,
				'z': - 0.4908746903717695
			},
			'orthogVtr': {
				'x': - 0.1010041741573384,
				'y': - 0.683593388486734,
				'z': - 0.7228403945685516
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5783702436341216,
				'y': 0.14851221113413837,
				'z': - 0.802142122334101
			},
			'orthogVtr': {
				'x': 0.2481938882569625,
				'y': - 0.9046411335921811,
				'z': - 0.34644510855970234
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
				'x': - 0.5169289977307261,
				'y': - 0.4813119624678731,
				'z': 0.7079005622899532
			},
			'orthogVtr': {
				'x': - 0.049474252385709905,
				'y': - 0.8087789134627866,
				'z': - 0.5860281285815806
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5169289977307261,
				'y': - 0.4813119624678731,
				'z': 0.7079005622899532
			},
			'orthogVtr': {
				'x': - 0.049474252385709905,
				'y': - 0.8087789134627866,
				'z': - 0.5860281285815806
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
				'x': - 0.31250994152188344,
				'y': - 0.9499144890199268,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.17429403994867,
				'y': - 0.05734055103019811,
				'z': 0.9830227102391504
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.31250994152188344,
				'y': - 0.9499144890199268,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.17429403994867,
				'y': - 0.05734055103019811,
				'z': 0.9830227102391504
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
				'x': 0.4435284967529852,
				'y': 0.838841824378449,
				'z': 0.31563723836308155
			},
			'orthogVtr': {
				'x': 0.8692790889677016,
				'y': - 0.31685654571890837,
				'z': - 0.37941506944053294
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.4435284967529852,
				'y': 0.838841824378449,
				'z': 0.31563723836308155
			},
			'orthogVtr': {
				'x': 0.8692790889677016,
				'y': - 0.31685654571890837,
				'z': - 0.37941506944053294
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
				'x': - 0.7167441473208791,
				'y': 0.6578913863860109,
				'z': - 0.23120716035702388
			},
			'orthogVtr': {
				'x': 0.14247594901208618,
				'y': 0.4627213430890167,
				'z': 0.8749797498245329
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
				'x': - 0.4531218267059486,
				'y': - 0.25981769525667076,
				'z': 0.852745785914053
			},
			'orthogVtr': {
				'x': - 0.8683444787960652,
				'y': - 0.08773061979816141,
				'z': - 0.48814055813281926
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.018088380441848087,
				'y': 0.186067707338169,
				'z': - 0.9823704081347873
			},
			'orthogVtr': {
				'x': 0.9792927724567035,
				'y': 0.20144653063424867,
				'z': 0.020123645531758976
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
				'x': - 0.0005191078959237705,
				'y': - 0.29386034673749156,
				'z': - 0.9558482239049846
			},
			'orthogVtr': {
				'x': - 0.7624433402846076,
				'y': - 0.618370018126951,
				'z': 0.1905221077390353
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6078152559623116,
				'y': 0.6702763057311595,
				'z': 0.4257819730740828
			},
			'orthogVtr': {
				'x': 0.46030504150707174,
				'y': 0.139517227174259,
				'z': - 0.8767292695494884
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
				'x': 0.2209255890278371,
				'y': - 0.6131767193072131,
				'z': - 0.7584234931832917
			},
			'orthogVtr': {
				'x': 0.5939089010689632,
				'y': - 0.5322429743922841,
				'z': 0.6033155338967422
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.2209255890278371,
				'y': - 0.6131767193072131,
				'z': - 0.7584234931832917
			},
			'orthogVtr': {
				'x': 0.5939089010689632,
				'y': - 0.5322429743922841,
				'z': 0.6033155338967422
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
				'z': 0.1749075986203753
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
				'z': 0.1749075986203753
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
				'x': 0.4879666610573783,
				'y': - 0.8728622673116954,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.030903097742461947,
				'y': 0.01727612933500088,
				'z': 0.9993730704322186
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.1740637532903005,
				'y': - 0.2420623629642147,
				'z': 0.9545195766597321
			},
			'orthogVtr': {
				'x': - 0.4569116693016933,
				'y': 0.8388043960170298,
				'z': 0.29603869962970386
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
				'x': 0.9034349567923479,
				'y': 0.42872517869330773,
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
				'x': 0.9034349567923479,
				'y': 0.42872517869330773,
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
				'x': - 0.7730912217536595,
				'y': 0.6332389930717968,
				'z': 0.03658333638216961
			},
			'orthogVtr': {
				'x': - 0.3752811303372947,
				'y': - 0.41014099076293575,
				'z': - 0.8312330845850397
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.03219579121451166,
				'y': 0.6304143516974469,
				'z': 0.7755908561876934
			},
			'orthogVtr': {
				'x': - 0.8587603827424009,
				'y': 0.41446954028549976,
				'z': - 0.3012401122155738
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
				'x': - 0.5943437411595278,
				'y': 0.10338914493967646,
				'z': - 0.7975375866083921
			},
			'orthogVtr': {
				'x': 0.49831867699746185,
				'y': - 0.731030008858648,
				'z': - 0.46612618710347536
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
				'x': 0.2616816662110068,
				'y': 0.27961201907691374,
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
				'x': - 0.10380628560778027,
				'y': - 0.5432148425355608,
				'z': - 0.8331517808403112
			},
			'orthogVtr': {
				'x': 0.2312942993092569,
				'y': 0.8015272297064734,
				'z': - 0.5514136805938953
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.018327719365268044,
				'y': 0.09801603405190802,
				'z': 0.9950160560370889
			},
			'orthogVtr': {
				'x': - 0.2528574549573576,
				'y': - 0.9632866251436293,
				'z': 0.09023295014508242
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
				'x': 0.029049538150166778,
				'y': 0.1225217960997416,
				'z': 0.9920405908095472
			},
			'orthogVtr': {
				'x': - 0.8809728944452155,
				'y': 0.47204904899499833,
				'z': - 0.03250314747431872
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.18204761174158388,
				'y': 0.03843063329694277,
				'z': 0.982538423413345
			},
			'orthogVtr': {
				'x': - 0.8624475540420439,
				'y': 0.4861738183006001,
				'z': 0.1407808045363828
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
				'x': 0.683916462991738,
				'y': - 0.4979074236770359,
				'z': 0.5332414735334896
			},
			'orthogVtr': {
				'x': 0.34263364757038217,
				'y': - 0.4260769735635242,
				'z': - 0.8372936140635274
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5611971344147684,
				'y': - 0.35929541546486016,
				'z': 0.7456303244574928
			},
			'orthogVtr': {
				'x': 0.5198050799320517,
				'y': - 0.5480512698458868,
				'z': - 0.6553186129640639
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
				'x': - 0.12004270065279517,
				'y': - 0.30981118888979525,
				'z': 0.9431896825446485
			},
			'orthogVtr': {
				'x': 0.914223908769326,
				'y': - 0.4048679243808984,
				'z': - 0.01663154959821432
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3749348718042784,
				'y': - 0.18196153224061656,
				'z': 0.9090180651063853
			},
			'orthogVtr': {
				'x': 0.8424010014539342,
				'y': - 0.47622579701067475,
				'z': 0.25213001211866176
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
				'x': 0.7602150104768628,
				'y': - 0.629621939128646,
				'z': 0.16015414953583643
			},
			'orthogVtr': {
				'x': 0.5159469462189336,
				'y': 0.4352969698818897,
				'z': - 0.7377772676756869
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
				'x': - 0.8495145384340446,
				'y': - 0.2562114929462335,
				'z': - 0.4611731994288636
			},
			'orthogVtr': {
				'x': 0.021989616736303397,
				'y': 0.856197959263816,
				'z': - 0.5161797277191998
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.80149178463483,
				'y': - 0.5447246249573086,
				'z': - 0.246750890835261
			},
			'orthogVtr': {
				'x': - 0.28243479498442214,
				'y': 0.708515601472812,
				'z': - 0.6467118593714876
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
				'x': - 0.5970191879114884,
				'y': - 0.19434762331730113,
				'z': - 0.7783296798763513
			},
			'orthogVtr': {
				'x': 0.5958782725943222,
				'y': 0.5421595725451526,
				'z': - 0.5924458474389571
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.1264779438929433,
				'y': - 0.16559864946780353,
				'z': 0.9780492917041826
			},
			'orthogVtr': {
				'x': - 0.8339701170863979,
				'y': - 0.5516204202944863,
				'z': 0.014448381260000726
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
				'x': - 0.4844017559179885,
				'y': - 0.23039386874454904,
				'z': 0.8439630347998003
			},
			'orthogVtr': {
				'x': 0.6946150853230341,
				'y': - 0.6877636674243424,
				'z': 0.21092894778264237
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7913395153833449,
				'y': 0.6113769470570942,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.301524375942658,
				'y': - 0.3902799323449887,
				'z': 0.8699221948664039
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
				'x': - 0.009484368796429388,
				'y': 0.6947531445333215,
				'z': - 0.7191857304685593
			},
			'orthogVtr': {
				'x': 0.8954238574415821,
				'y': - 0.31424744180076686,
				'z': - 0.3153801846123362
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
				'z': 0.7852978898199755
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
				'x': 0.9686918575017639,
				'y': - 0.14835518821412805,
				'z': 0.19906487218927768
			},
			'orthogVtr': {
				'x': - 0.24813351342534065,
				'y': - 0.6047543271694644,
				'z': 0.7567707468480829
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9686918575017639,
				'y': - 0.14835518821412805,
				'z': 0.19906487218927768
			},
			'orthogVtr': {
				'x': - 0.24813351342534065,
				'y': - 0.6047543271694644,
				'z': 0.7567707468480829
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
				'x': 0.321846658844072,
				'y': - 0.09675389095930152,
				'z': 0.9418351303572952
			},
			'orthogVtr': {
				'x': - 0.7770019608866446,
				'y': 0.5414218187861051,
				'z': 0.3211391706420368
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8392948226929826,
				'y': - 0.5436765588111696,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.053865755648076996,
				'y': 0.0831546791988478,
				'z': 0.9950797855929937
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
				'x': 0.34663107486652245,
				'y': 0.9372934169141719,
				'z': 0.036441028336690155
			},
			'orthogVtr': {
				'x': - 0.9305546020599249,
				'y': 0.3485051969297886,
				'z': - 0.11230432003277555
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5980452412153107,
				'y': 0.7986562742973844,
				'z': 0.0670077979427912
			},
			'orthogVtr': {
				'x': - 0.7927337881897977,
				'y': 0.6017665470954128,
				'z': - 0.09721195327282338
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
				'x': - 0.5713554323707323,
				'y': 0.31978562346613193,
				'z': - 0.7558373667164325
			},
			'orthogVtr': {
				'x': 0.6423257557170314,
				'y': - 0.399020583242162,
				'z': - 0.6543700770142452
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8595907909700893,
				'y': - 0.510983044806201,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.011535971411983178,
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
				'x': 0.7259893837288784,
				'y': - 0.5940507974914918,
				'z': - 0.3464723144966797
			},
			'orthogVtr': {
				'x': - 0.42925801517086415,
				'y': 0.002171294820864922,
				'z': - 0.903179296646226
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.831571148638672,
				'y': 0.5554182430851186,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.14075671787600824,
				'y': 0.21074069319833938,
				'z': 0.9673551088421755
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
				'x': 0.4950946630917529,
				'y': 0.6272093864304755,
				'z': 0.6012401019156743
			},
			'orthogVtr': {
				'x': 0.8339114024524409,
				'y': - 0.5372737063311069,
				'z': - 0.12620910167273566
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2654290916038575,
				'y': 0.8213446725044217,
				'z': 0.5049161576726928
			},
			'orthogVtr': {
				'x': 0.9327777601832519,
				'y': 0.08629935625404389,
				'z': 0.34996867176599356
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
				'x': - 0.2571298824122005,
				'y': - 0.8056603477978985,
				'z': - 0.5336624659434626
			},
			'orthogVtr': {
				'x': - 0.8517162924260114,
				'y': 0.44984120023931223,
				'z': - 0.26874197994236815
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8492707476371637,
				'y': - 0.07974006888402396,
				'z': - 0.5219010621010312
			},
			'orthogVtr': {
				'x': - 0.2650954854784141,
				'y': 0.919286257300166,
				'z': 0.2909246650217496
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
				'x': 0.329289616641553,
				'y': 0.3064031534449736,
				'z': 0.8931323843255462
			},
			'orthogVtr': {
				'x': 0.7933782865814949,
				'y': - 0.6026575407958417,
				'z': - 0.08576003091720277
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7868020491575902,
				'y': - 0.19598045148846918,
				'z': 0.585264212194623
			},
			'orthogVtr': {
				'x': 0.344707546607768,
				'y': - 0.6470476540050905,
				'z': - 0.6800779666759994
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
				'x': - 0.6283831069248674,
				'y': 0.7277972407117964,
				'z': 0.2746740747572399
			},
			'orthogVtr': {
				'x': 0.5248853843907952,
				'y': 0.136083680193422,
				'z': 0.8402241160773365
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6986362516148426,
				'y': 0.10442702518760438,
				'z': - 0.7078152190649972
			},
			'orthogVtr': {
				'x': - 0.42693955514239357,
				'y': 0.733009268708901,
				'z': 0.5295470028634451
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
				'x': - 0.3489617636443159,
				'y': - 0.07188163776707726,
				'z': 0.9343761114594975
			},
			'orthogVtr': {
				'x': - 0.7674129966821042,
				'y': - 0.5503393229879188,
				'z': - 0.328943645776282
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8397456372591867,
				'y': 0.5429799855465783,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0743255317271327,
				'y': 0.11494814296331897,
				'z': 0.990587017764095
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
				'x': 0.6571439641898132,
				'y': 0.7317049661498776,
				'z': 0.18102390129622095
			},
			'orthogVtr': {
				'x': 0.34927786256028376,
				'y': - 0.5084139844029796,
				'z': 0.7870960520729389
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5621380515562963,
				'y': 0.8270434154217606,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4876823002101613,
				'y': - 0.33147567939807543,
				'z': 0.8076446297904236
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
				'y': - 0.11298203881158857,
				'z': 0.8371043330496524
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
				'y': - 0.11298203881158857,
				'z': 0.8371043330496524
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
				'x': 0.8091424299047307,
				'y': 0.4264234811979585,
				'z': 0.4042914082822964
			},
			'orthogVtr': {
				'x': 0.5850144079403732,
				'y': - 0.6492174663456475,
				'z': - 0.4860810877764254
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.012909850224656905,
				'y': 0.7763415321205387,
				'z': 0.6301802609348466
			},
			'orthogVtr': {
				'x': 0.9983920398005657,
				'y': - 0.024781634933591014,
				'z': 0.0509824031689761
			},
			'minZoom': 1.5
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
				'x': 0.6657573608044534,
				'y': 0.7406291049836551,
				'z': - 0.09075056686213419
			},
			'orthogVtr': {
				'x': - 0.1257975268681325,
				'y': - 0.008473505851763152,
				'z': - 0.9920197487613044
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6744491428522087,
				'y': - 0.738321307904574,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0646237954423179,
				'y': - 0.05903319188718455,
				'z': 0.9961620587626496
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
				'x': 0.8049424169921521,
				'y': 0.5933529348767326,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.008073320646033147,
				'y': 0.010952264414636493,
				'z': 0.9999074304144051
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8049424169921521,
				'y': 0.5933529348767326,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.008073320646033147,
				'y': 0.010952264414636493,
				'z': 0.9999074304144051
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
				'x': - 0.6059425482249952,
				'y': - 0.7200524338308126,
				'z': - 0.3381687755913053
			},
			'orthogVtr': {
				'x': - 0.7692655795421126,
				'y': 0.6386608116804318,
				'z': 0.018515824459900854
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8012427469690219,
				'y': 0.5983394190837971,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5629795414108746,
				'y': 0.7538919547338656,
				'z': 0.33867529661956813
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
				'x': - 0.17812701752711907,
				'y': 0.6520269367571039,
				'z': - 0.7369746531394693
			},
			'orthogVtr': {
				'x': 0.4855327884099646,
				'y': - 0.593191013359172,
				'z': - 0.6421700188024689
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.17812701752711907,
				'y': 0.6520269367571039,
				'z': - 0.7369746531394693
			},
			'orthogVtr': {
				'x': 0.4855327884099646,
				'y': - 0.593191013359172,
				'z': - 0.6421700188024689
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
				'x': 0.19111161198568466,
				'y': - 0.8716461335551005,
				'z': 0.45134174371830155
			},
			'orthogVtr': {
				'x': 0.9295824961537122,
				'y': 0.01306446122649449,
				'z': - 0.3683825493932837
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8410008862301027,
				'y': 0.5410337414248595,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.43973261733844016,
				'y': - 0.6835350414781329,
				'z': 0.5825934022284942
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
				'x': - 0.86967704838113,
				'y': 0.19114000069444614,
				'z': 0.4551124384738486
			},
			'orthogVtr': {
				'x': - 0.34755407117380216,
				'y': 0.4176053910897881,
				'z': - 0.8395307647390062
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9301974736436859,
				'y': - 0.36705947750589996,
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
				'x': - 0.5558929054029629,
				'y': 0.5684347178897428,
				'z': - 0.6065187954385759
			},
			'orthogVtr': {
				'x': - 0.7035750572072851,
				'y': 0.06682020779522621,
				'z': 0.7074724013740523
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.81238494882162,
				'y': 0.5380342838187626,
				'z': - 0.22483283648907954
			},
			'orthogVtr': {
				'x': - 0.37955958468951345,
				'y': - 0.19519753612128377,
				'z': 0.9043408890249872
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
				'x': 0.5921613803070611,
				'y': 0.25939976014959365,
				'z': - 0.7629263818398008
			},
			'orthogVtr': {
				'x': 0.5874496059588901,
				'y': - 0.7870333873580273,
				'z': 0.18836509135849616
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7122649020572885,
				'y': - 0.7019107559350558,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4340862231927434,
				'y': - 0.4404895902113871,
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
				'y': - 0.9626018348241147,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.21819489484434337,
				'y': - 0.06141000714390538,
				'z': 0.973971148898391
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.270920112935987,
				'y': - 0.9626018348241147,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.21819489484434337,
				'y': - 0.06141000714390538,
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
				'x': 0.6987336156013714,
				'y': 0.1645712192787855,
				'z': 0.6961951222277625
			},
			'orthogVtr': {
				'x': - 0.16814375526883693,
				'y': 0.9836972578908688,
				'z': - 0.06377603297540174
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.10370097188315137,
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
				'x': - 0.9390605315073494,
				'y': 0.07158580725506924,
				'z': - 0.3362153928135569
			},
			'orthogVtr': {
				'x': 0.004067715112666646,
				'y': 0.9803215593034859,
				'z': 0.19736538211789867
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4718836438413884,
				'y': 0.8816608342639326,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8118971947334694,
				'y': 0.4345446591095146,
				'z': 0.3898639306518603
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
				'x': 0.3778254299106304,
				'y': - 0.6143270425335388,
				'z': - 0.6927122269202725
			},
			'orthogVtr': {
				'x': - 0.7124000235765673,
				'y': 0.28498685413650215,
				'z': - 0.6413023463059266
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.371284299919734,
				'y': - 0.6116909136478992,
				'z': - 0.6985572237073436
			},
			'orthogVtr': {
				'x': - 0.7158308583123248,
				'y': 0.290601872635437,
				'z': - 0.6349304953367874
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
				'x': - 0.15463047668527197,
				'y': 0.10684878933774963,
				'z': 0.9821775561970162
			},
			'orthogVtr': {
				'x': - 0.36232004328869083,
				'y': - 0.9310032601063446,
				'z': 0.044239302691606655
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.3549952452445842,
				'y': 0.9348681061271358,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.170776971346756,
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
				'x': - 0.6963541108574806,
				'y': 0.7127924951368191,
				'z': - 0.08377237712107412
			},
			'orthogVtr': {
				'x': 0.5613764367615601,
				'y': 0.6136814790081027,
				'z': 0.5552040512922449
			},
			'minZoom': 1.4
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.188623322074435,
				'y': 0.8685204810635091,
				'z': 0.4583594837491799
			},
			'orthogVtr': {
				'x': 0.8743419204343471,
				'y': - 0.36104054173202677,
				'z': 0.3243083924245909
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
				'x': 0.620446230458777,
				'y': - 0.4849381456791853,
				'z': 0.6163452522529295
			},
			'orthogVtr': {
				'x': 0.46537668678997923,
				'y': - 0.40491835101791246,
				'z': - 0.7870614133606832
			},
			'minZoom': 1.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7754151591979097,
				'y': 0.6314517644967668,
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
				'x': - 0.302107096211333,
				'y': 0.896184006492711,
				'z': - 0.3249392695957649
			},
			'orthogVtr': {
				'x': - 0.9469262208064633,
				'y': - 0.32139463546247304,
				'z': - 0.006018359006727883
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.302107096211333,
				'y': 0.896184006492711,
				'z': - 0.3249392695957649
			},
			'orthogVtr': {
				'x': - 0.9469262208064633,
				'y': - 0.32139463546247304,
				'z': - 0.006018359006727883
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
				'x': 0.020135109288413444,
				'y': - 0.28283355520210524,
				'z': - 0.9589576411008368
			},
			'orthogVtr': {
				'x': - 0.3102130914262429,
				'y': 0.9100472546572863,
				'z': - 0.27492150188464654
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.015772909640598465,
				'y': - 0.27001441576172985,
				'z': - 0.9627270800192136
			},
			'orthogVtr': {
				'x': - 0.3104654570797731,
				'y': 0.9139327332678143,
				'z': - 0.26141568243292107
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
				'x': - 0.345565170477143,
				'y': - 0.8458970951432103,
				'z': - 0.406254621366184
			},
			'orthogVtr': {
				'x': - 0.9076977221884722,
				'y': 0.19148759269220073,
				'z': 0.3733863240382609
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.345565170477143,
				'y': - 0.8458970951432103,
				'z': - 0.406254621366184
			},
			'orthogVtr': {
				'x': - 0.9076977221884722,
				'y': 0.19148759269220073,
				'z': 0.3733863240382609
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
				'x': 0.12569638515189532,
				'y': - 0.9861278243823624,
				'z': - 0.10840817653044023
			},
			'orthogVtr': {
				'x': - 0.7573483227802549,
				'y': - 0.024799289949651318,
				'z': - 0.6525400472001145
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
				'z': 0.6614838213732691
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
				'x': - 0.6251731297778762,
				'y': - 0.7110825555472655,
				'z': - 0.3217454848169663
			},
			'orthogVtr': {
				'x': - 0.5521103343306658,
				'y': 0.6942950351296794,
				'z': - 0.4616585133186191
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.48838071567282904,
				'y': 0.7604546153658837,
				'z': - 0.4280105775884765
			},
			'orthogVtr': {
				'x': 0.6761298248338704,
				'y': 0.6398380846574223,
				'z': 0.36531587070922755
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
				'x': 0.5664506327316409,
				'y': - 0.6368061182100092,
				'z': 0.5230790078833442
			},
			'orthogVtr': {
				'x': 0.10100413519784102,
				'y': 0.6835934268713396,
				'z': 0.7228403637119574
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5664506327316409,
				'y': - 0.6368061182100092,
				'z': 0.5230790078833442
			},
			'orthogVtr': {
				'x': 0.10100413519784102,
				'y': 0.6835934268713396,
				'z': 0.7228403637119574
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
				'y': 0.9153539907348845,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.1288262626724313,
				'y': 0.05666868015225205,
				'z': 0.9900466932097978
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4026500610278373,
				'y': 0.9153539907348845,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.1288262626724313,
				'y': 0.05666868015225205,
				'z': 0.9900466932097978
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
				'x': - 0.02620974191923038,
				'y': 0.8260935570789861,
				'z': - 0.5629231602813258
			},
			'orthogVtr': {
				'x': - 0.9971191459410681,
				'y': - 0.06170004842348814,
				'z': - 0.044119302151033005
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.20671889003187202,
				'y': 0.8011814128707486,
				'z': - 0.5615831587346808
			},
			'orthogVtr': {
				'x': - 0.9758077896172526,
				'y': - 0.21058443601867594,
				'z': 0.05876523656880521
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
				'x': - 0.6329160660769008,
				'y': - 0.6178030298962429,
				'z': - 0.46662262006118216
			},
			'orthogVtr': {
				'x': 0.774213887504313,
				'y': - 0.5025672635542612,
				'z': - 0.38473237711302777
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
				'y': 0.7963835743974419,
				'z': 0.604777373544847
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
				'x': - 0.8662570870462487,
				'y': 0.39349424806229105,
				'z': - 0.30783264265512883
			},
			'orthogVtr': {
				'x': 0.19529344475130733,
				'y': - 0.3004292839210764,
				'z': - 0.9335966558422528
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.21148306544075351,
				'y': - 0.09343712478487082,
				'z': - 0.9729051427265244
			},
			'orthogVtr': {
				'x': 0.8624475540300791,
				'y': - 0.486173818307172,
				'z': - 0.14078080458698614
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
				'x': 0.5493939805791812,
				'y': 0.589541578511169,
				'z': 0.5921207489270425
			},
			'orthogVtr': {
				'x': 0.0842894967920558,
				'y': - 0.7441368123709683,
				'z': 0.6626882262458846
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
				'x': 0.8277879313543666,
				'y': - 0.5530180317394987,
				'z': 0.09454203972323165
			},
			'orthogVtr': {
				'x': - 0.21992782581135834,
				'y': - 0.4748770928164346,
				'z': - 0.8521288037333911
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.40637730615656437,
				'y': - 0.7247413245630039,
				'z': - 0.5564238470011837
			},
			'orthogVtr': {
				'x': - 0.7539619306722236,
				'y': 0.07802056896409218,
				'z': - 0.6522685013976472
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
				'x': 0.3199913011159164,
				'y': - 0.4769519708230845,
				'z': 0.8186100321509128
			},
			'orthogVtr': {
				'x': 0.718899321721855,
				'y': - 0.44053891550286284,
				'z': - 0.5376887846658307
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7765479425524097,
				'y': 0.6300581662970643,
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
				'y': - 0.3774701688562969,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.30444343464124735,
				'y': 0.7468702529728835,
				'z': 0.5911844215877662
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9260217446818398,
				'y': - 0.3774701688562969,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.30444343464124735,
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
				'x': 0.717014002870159,
				'y': - 0.3075426881619012,
				'z': - 0.6255464927935118
			},
			'orthogVtr': {
				'x': - 0.6030140678155984,
				'y': 0.17649853944429172,
				'z': - 0.7779603457699605
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.27224769422235845,
				'y': - 0.1615645763592365,
				'z': - 0.948566329075869
			},
			'orthogVtr': {
				'x': - 0.896446450874793,
				'y': 0.3156439879574409,
				'z': - 0.3110508536884445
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
				'x': - 0.969709571827609,
				'y': - 0.12102032200225982,
				'z': - 0.212173108494891
			},
			'orthogVtr': {
				'x': - 0.2241365169971078,
				'y': 0.7861275896648147,
				'z': 0.575991522955151
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9302111426441906,
				'y': - 0.22682246533460684,
				'z': - 0.28854600901783467
			},
			'orthogVtr': {
				'x': - 0.3539506491677457,
				'y': 0.7623608560185082,
				'z': 0.5417793491491334
			},
			'minZoom': 0.5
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
				'x': - 0.3025557648590337,
				'y': - 0.6882505327577371,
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
				'x': - 0.3025557648590337,
				'y': - 0.6882505327577371,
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
				'x': 0.9960034454178036,
				'y': 0.06906505341395962,
				'z': - 0.056631750041750126
			},
			'orthogVtr': {
				'x': 0.031481128368000905,
				'y': - 0.8648458328146817,
				'z': - 0.5010495225222327
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9852907687678369,
				'y': 0.1708595130939601,
				'z': 0.003021219320057309
			},
			'orthogVtr': {
				'x': 0.14905041331154772,
				'y': - 0.8506087954666871,
				'z': - 0.5042307521030116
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
				'x': - 0.4349713478717939,
				'y': 0.8999516938061795,
				'z': 0.02978045241401122
			},
			'orthogVtr': {
				'x': 0.7841102700204792,
				'y': 0.3948272047747546,
				'z': - 0.4788345881598
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5541437287849588,
				'y': 0.8257010901167487,
				'z': 0.10555774546813033
			},
			'orthogVtr': {
				'x': 0.7049494427753638,
				'y': 0.5329345950441482,
				'z': - 0.46800320568969817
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
				'x': 0.9794398681762371,
				'y': 0.14785588705360608,
				'z': 0.13724496817918963
			},
			'orthogVtr': {
				'x': - 0.056052554912003186,
				'y': - 0.454076163071754,
				'z': 0.8891979246589989
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.90083103981502,
				'y': 0.33555532991931414,
				'z': - 0.2755105411205349
			},
			'orthogVtr': {
				'x': 0.3885199891782112,
				'y': - 0.3397780831206084,
				'z': 0.8565063176882278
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
				'x': - 0.6536635959617063,
				'y': 0.7070057368541793,
				'z': - 0.2699384955312791
			},
			'orthogVtr': {
				'x': 0.6155068700899754,
				'y': 0.7041963408265574,
				'z': 0.3539192089143082
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6536635959617063,
				'y': 0.7070057368541793,
				'z': - 0.2699384955312791
			},
			'orthogVtr': {
				'x': 0.6155068700899754,
				'y': 0.7041963408265574,
				'z': 0.3539192089143082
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
				'x': 0.5537101012805673,
				'y': - 0.36650678188610186,
				'z': 0.747715121267022
			},
			'orthogVtr': {
				'x': 0.726465806171611,
				'y': - 0.22626806359273366,
				'z': - 0.6488838076739365
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5537101012805673,
				'y': - 0.36650678188610186,
				'z': 0.747715121267022
			},
			'orthogVtr': {
				'x': 0.726465806171611,
				'y': - 0.22626806359273366,
				'z': - 0.6488838076739365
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
				'x': - 0.027442993940846396,
				'y': 0.9996233701167468,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.18445084404375528,
				'y': 0.005063790570328101,
				'z': 0.9828286952244557
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.027442993940846396,
				'y': 0.9996233701167468,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.18445084404375528,
				'y': 0.005063790570328101,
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
				'x': - 0.6585823690962406,
				'y': 0.6427097462029272,
				'z': - 0.39139934242580426
			},
			'orthogVtr': {
				'x': - 0.0551296834182157,
				'y': 0.47751978575069587,
				'z': 0.8768897149715106
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6238645406922863,
				'y': 0.7815324912419205,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.21808955441518096,
				'y': 0.17409172519341348,
				'z': 0.960275490405836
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
				'x': - 0.08950964935010125,
				'y': - 0.9915666356715576,
				'z': 0.0937210205674842
			},
			'orthogVtr': {
				'x': 0.9906745258810901,
				'y': - 0.0789322038566029,
				'z': 0.11105715179409821
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.23268345017037623,
				'y': - 0.9645678089268662,
				'z': 0.12436781737585802
			},
			'orthogVtr': {
				'x': 0.9671124058625816,
				'y': 0.2429889457664611,
				'z': 0.07516626013041618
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
				'x': 0.6295411312820114,
				'y': - 0.6711217072976762,
				'z': 0.3915017471455491
			},
			'orthogVtr': {
				'x': - 0.3307549599255983,
				'y': - 0.687434069501081,
				'z': - 0.6465566924669474
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.36719309196613714,
				'y': 0.9301447377759807,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6090074816482691,
				'y': 0.2404177878290558,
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
				'x': - 0.3704453887428541,
				'y': 0.9235415988903699,
				'z': - 0.09920246508114125
			},
			'orthogVtr': {
				'x': 0.9263568594594754,
				'y': 0.37516277864891207,
				'z': 0.03340446749770608
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5058528666526895,
				'y': 0.8564358541497704,
				'z': - 0.10310434048093939
			},
			'orthogVtr': {
				'x': 0.8599300520436083,
				'y': 0.510091975129296,
				'z': 0.018068826773503466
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
				'x': 0.21977005623258383,
				'y': 0.9747882571493933,
				'z': - 0.038587253169602764
			},
			'orthogVtr': {
				'x': - 0.9501760841976892,
				'y': 0.20492307174803512,
				'z': - 0.23488708709525769
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6862355800177435,
				'y': 0.7217168853946221,
				'z': 0.0905840275876324
			},
			'orthogVtr': {
				'x': - 0.6929748893830414,
				'y': 0.6865350311144276,
				'z': - 0.22012599514203962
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
				'x': 0.7016093499835651,
				'y': 0.7123966067129748,
				'z': - 0.015342579948563908
			},
			'orthogVtr': {
				'x': 0.6192547536799089,
				'y': - 0.5989430863544395,
				'z': 0.5077309615860088
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7016093499835651,
				'y': 0.7123966067129748,
				'z': - 0.015342579948563908
			},
			'orthogVtr': {
				'x': 0.6192547536799089,
				'y': - 0.5989430863544395,
				'z': 0.5077309615860088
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
				'x': 0.9818856450888882,
				'y': 0.07650769844857258,
				'z': 0.1733411435478602
			},
			'orthogVtr': {
				'x': 0.029693186348428414,
				'y': - 0.9656812419949095,
				'z': 0.25802723411230494
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9077981540808353,
				'y': 0.3260013120400053,
				'z': - 0.2638667390855145
			},
			'orthogVtr': {
				'x': 0.3753446640017316,
				'y': 0.9122043814907511,
				'z': - 0.16431539670555262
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
				'x': - 0.42918883655902007,
				'y': - 0.5758163390142416,
				'z': 0.6958681529552497
			},
			'orthogVtr': {
				'x': - 0.8998709581872968,
				'y': 0.2063699046267236,
				'z': - 0.3842443507397778
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5947689127204538,
				'y': - 0.5251709712424013,
				'z': 0.608642252415688
			},
			'orthogVtr': {
				'x': - 0.8001379501543082,
				'y': 0.313605556034519,
				'z': - 0.5113030568529218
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
				'x': - 0.6276514525484018,
				'y': 0.34899439373600505,
				'z': - 0.6958854555562429
			},
			'orthogVtr': {
				'x': - 0.5828642666904973,
				'y': 0.3818926387766869,
				'z': 0.7172358461925394
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5677428001276263,
				'y': 0.31003964430130126,
				'z': - 0.762590015581613
			},
			'orthogVtr': {
				'x': - 0.6413619977625833,
				'y': 0.4141430832121977,
				'z': 0.6458639906772037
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
				'x': - 0.3193443650773745,
				'y': 0.7496353258983812,
				'z': 0.5797120446036607
			},
			'orthogVtr': {
				'x': 0.8386336449295934,
				'y': - 0.06129410322850104,
				'z': 0.5412362169159776
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7683532608237128,
				'y': 0.07319170862125057,
				'z': 0.6358272095236801
			},
			'orthogVtr': {
				'x': 0.4635951687584052,
				'y': - 0.748567340133445,
				'z': - 0.47405322147350276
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
				'x': - 0.9446118135454953,
				'y': - 0.01031388209735179,
				'z': - 0.3280276597276096
			},
			'orthogVtr': {
				'x': 0.16346111397532231,
				'y': 0.8519235155950842,
				'z': - 0.49750054049624837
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
				'x': 0.3835088250783258,
				'y': - 0.7055579690901453,
				'z': 0.5959101722075498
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
				'x': 0.7307442163743231,
				'y': - 0.5985374820112134,
				'z': 0.32827697583466464
			},
			'orthogVtr': {
				'x': 0.670899849652342,
				'y': 0.7185188168440108,
				'z': - 0.18336875845559972
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7307442163743231,
				'y': - 0.5985374820112134,
				'z': 0.32827697583466464
			},
			'orthogVtr': {
				'x': 0.670899849652342,
				'y': 0.7185188168440108,
				'z': - 0.18336875845559972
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
				'x': - 0.8962501667569005,
				'y': 0.3446085134200223,
				'z': 0.27925008695911013
			},
			'orthogVtr': {
				'x': 0.42859924459007404,
				'y': 0.8349352280030397,
				'z': 0.3452330409684603
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8962501667569005,
				'y': 0.3446085134200223,
				'z': 0.27925008695911013
			},
			'orthogVtr': {
				'x': 0.42859924459007404,
				'y': 0.8349352280030397,
				'z': 0.3452330409684603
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
				'x': - 0.5220226808316051,
				'y': - 0.09580299958120218,
				'z': - 0.847534132627488
			},
			'orthogVtr': {
				'x': - 0.823856786442222,
				'y': - 0.20059694100502912,
				'z': 0.5301140091456931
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
				'x': 0.005695910282131196,
				'y': - 0.02515130105799081,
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
				'x': 0.7462533269715278,
				'y': - 0.658744881184759,
				'z': - 0.09571391485465211
			},
			'orthogVtr': {
				'x': - 0.5879202117470067,
				'y': - 0.5848175319486422,
				'z': - 0.5588723279469594
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7462533269715278,
				'y': - 0.658744881184759,
				'z': - 0.09571391485465211
			},
			'orthogVtr': {
				'x': - 0.5879202117470067,
				'y': - 0.5848175319486422,
				'z': - 0.5588723279469594
			},
			'minZoom': 0.5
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
				'x': - 0.47287929819009106,
				'y': - 0.6190484191147041,
				'z': 0.6270280887925459
			},
			'orthogVtr': {
				'x': 0.7364678939956316,
				'y': - 0.6683614575522107,
				'z': - 0.10444138630027719
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8704148153214074,
				'y': 0.13444152669471626,
				'z': 0.4736069310820886
			},
			'orthogVtr': {
				'x': 0.09153053486194711,
				'y': - 0.9010291111000375,
				'z': 0.4239913939435118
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
				'x': 0.26401778852395114,
				'y': - 0.9645178107961108,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.05736794296301493,
				'y': 0.015703346546562746,
				'z': 0.9982295948465119
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.26401778852395114,
				'y': - 0.9645178107961108,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.05736794296301493,
				'y': 0.015703346546562746,
				'z': 0.9982295948465119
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
				'x': - 0.9634524752243493,
				'y': 0.2645010797805753,
				'z': 0.04240880544160948
			},
			'orthogVtr': {
				'x': 0.13935640399579147,
				'y': 0.35968288674936477,
				'z': 0.9226093505081149
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9169203387063108,
				'y': 0.06578135054406631,
				'z': - 0.39361136465719926
			},
			'orthogVtr': {
				'x': - 0.32698313690046427,
				'y': 0.44159417358706776,
				'z': 0.835509792902924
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
				'x': - 0.7509106133900625,
				'y': 0.4656390867514976,
				'z': 0.4683091837529898
			},
			'orthogVtr': {
				'x': 0.6561108714600323,
				'y': 0.44528746509047246,
				'z': 0.6092927028820042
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
				'x': 0.06259844663647139,
				'y': 0.6368126452152557,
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
				'x': - 0.08125358281859879,
				'y': 0.5653529741100849,
				'z': 0.8208372980950749
			},
			'orthogVtr': {
				'x': 0.9933332336954854,
				'y': - 0.021635057577958035,
				'z': 0.11322990382257075
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.09193440818800239,
				'y': 0.5655529958961397,
				'z': 0.819571762217332
			},
			'orthogVtr': {
				'x': 0.9924016941117697,
				'y': - 0.015552166550709665,
				'z': 0.12205329835636775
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
				'x': - 0.648140722213178,
				'y': - 0.3728175823939754,
				'z': - 0.6640185648510827
			},
			'orthogVtr': {
				'x': 0.6218873355119008,
				'y': - 0.762380984762927,
				'z': - 0.1789731153045575
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.78159983193382,
				'y': - 0.17307942342815874,
				'z': - 0.599287256586356
			},
			'orthogVtr': {
				'x': 0.44264201854561425,
				'y': - 0.8308196127054028,
				'z': - 0.33735265607655923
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
				'x': 0.5018741079689957,
				'y': - 0.14965628906963724,
				'z': - 0.8518951666092667
			},
			'orthogVtr': {
				'x': - 0.3138189449729477,
				'y': - 0.9493101267615178,
				'z': - 0.018109472772475252
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5896493514358544,
				'y': 0.29772890270729635,
				'z': - 0.7507803559257432
			},
			'orthogVtr': {
				'x': - 0.05170679669913211,
				'y': - 0.9137528233186332,
				'z': - 0.40296672946080986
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
				'x': - 0.6370648834150435,
				'y': 0.7708101804720645,
				'z': - 2.2036173090745034e-15
			},
			'orthogVtr': {
				'x': - 0.5907206520335547,
				'y': - 0.488223161619562,
				'z': - 0.6424073907725927
			},
			'minZoom': 2.6
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.13522117623865854,
				'y': - 0.9076554288409636,
				'z': - 0.3973372069063755
			},
			'orthogVtr': {
				'x': 0.8582061453498249,
				'y': - 0.09312256631291944,
				'z': 0.5047874797645944
			},
			'minZoom': 0.5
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
				'x': 0.19559353906031787,
				'y': 0.9806850500939942,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.26162073868474217,
				'y': - 0.05217916411188158,
				'z': 0.9637592665819796
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.19559353906031787,
				'y': 0.9806850500939942,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.26162073868474217,
				'y': - 0.05217916411188158,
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
				'x': 0.8904426644234402,
				'y': - 0.4505268115782157,
				'z': 0.06432303960208709
			},
			'orthogVtr': {
				'x': - 0.33014824600481907,
				'y': - 0.5422046006759671,
				'z': 0.7726683031325645
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9147625443781863,
				'y': - 0.40399193977447984,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.25513817897037816,
				'y': - 0.5777116491315293,
				'z': 0.7753410604949336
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
				'x': 0.22757828959984444,
				'y': - 0.1526434508031741,
				'z': 0.9617214248573795
			},
			'orthogVtr': {
				'x': 0.8813067154792151,
				'y': 0.45232288558143674,
				'z': - 0.13675701236324345
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9045685747384146,
				'y': - 0.42632815247847955,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.10123783009165363,
				'y': - 0.21480298484449617,
				'z': 0.9713962010736035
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
				'x': 0.003492856472702102,
				'y': - 0.28694370061746355,
				'z': - 0.9579410799363479
			},
			'orthogVtr': {
				'x': - 0.9726236661485013,
				'y': 0.22161473654590205,
				'z': - 0.06992934000503097
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.970296749329168,
				'y': 0.24191779232055202,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.06732914851488798,
				'y': 0.2700473301795528,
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
				'x': - 0.4527735051898408,
				'y': - 0.4255466424162039,
				'z': - 0.7835216704893366
			},
			'orthogVtr': {
				'x': - 0.769438822091597,
				'y': - 0.2575263449420837,
				'z': 0.5845032769104608
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8874676190353084,
				'y': - 0.46087007405970815,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.09716569923280424,
				'y': 0.18710568683803486,
				'z': 0.9775225260041158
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
				'x': - 0.8212844035303115,
				'y': 0.4908180821472751,
				'z': 0.29084280763864734
			},
			'orthogVtr': {
				'x': - 0.5622739946197397,
				'y': - 0.7826961665710461,
				'z': - 0.2668982311843787
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9947104369520926,
				'y': - 0.004861364872822543,
				'z': 0.10260367318059592
			},
			'orthogVtr': {
				'x': - 0.034803205690796216,
				'y': - 0.9238463324922135,
				'z': - 0.3811780303405887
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
				'x': 0.9509521522966262,
				'y': 0.22410780984874318,
				'z': - 0.21322685948823142
			},
			'orthogVtr': {
				'x': 0.12293049599203333,
				'y': - 0.9063183635184131,
				'z': - 0.40432056230725955
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8985026463080727,
				'y': 0.42329538492886243,
				'z': - 0.1162497813990042
			},
			'orthogVtr': {
				'x': 0.3348356274051837,
				'y': - 0.8321407955291104,
				'z': - 0.44207103392594743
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
				'x': - 0.43857817081830786,
				'y': 0.3277800538684591,
				'z': - 0.8367851721724383
			},
			'orthogVtr': {
				'x': - 0.7166080238079291,
				'y': - 0.6894472101816259,
				'z': 0.10552480555238047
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
				'x': 0.3082815385790379,
				'y': - 0.9128990056633062,
				'z': - 0.267540461295648
			},
			'orthogVtr': {
				'x': 0.8759176343844447,
				'y': 0.3821145131854299,
				'z': - 0.2945450671585249
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6889744031289393,
				'y': 0.704948225996048,
				'z': - 0.1684110165581412
			},
			'orthogVtr': {
				'x': - 0.6225620299114156,
				'y': 0.6945819565702925,
				'z': 0.3605168852072834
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
				'x': 0.04441574077791624,
				'y': 0.3466997598695496,
				'z': - 0.9369239662200695
			},
			'orthogVtr': {
				'x': 0.6465754526114278,
				'y': 0.704954133175728,
				'z': 0.29151304293081914
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6195805204934305,
				'y': - 0.7823650664020549,
				'z': 0.06344195377506556
			},
			'orthogVtr': {
				'x': - 0.19013824595176343,
				'y': 0.0711755312509367,
				'z': - 0.979173881993149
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
				'x': 0.7791522359968797,
				'y': 0.23246738311230575,
				'z': 0.5821346140970997
			},
			'orthogVtr': {
				'x': 0.4373352424824182,
				'y': - 0.8669152865302414,
				'z': - 0.23915637491614916
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7791522359968797,
				'y': 0.23246738311230575,
				'z': 0.5821346140970997
			},
			'orthogVtr': {
				'x': 0.4373352424824182,
				'y': - 0.8669152865302414,
				'z': - 0.23915637491614916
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
				'x': - 0.2715374623993316,
				'y': 0.825825033947526,
				'z': 0.4942473265676801
			},
			'orthogVtr': {
				'x': 0.5406543714132295,
				'y': 0.5557416606429046,
				'z': - 0.6315410179059096
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.11937138481954064,
				'y': - 0.9928496726525446,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.593119056598899,
				'y': 0.07131134259219077,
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
				'x': - 0.3319622029976109,
				'y': - 0.5718863935879385,
				'z': - 0.7501646809934168
			},
			'orthogVtr': {
				'x': 0.8609329573116113,
				'y': - 0.5086728970343913,
				'z': 0.006806382102333308
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3319622029976109,
				'y': - 0.5718863935879385,
				'z': - 0.7501646809934168
			},
			'orthogVtr': {
				'x': 0.8609329573116113,
				'y': - 0.5086728970343913,
				'z': 0.006806382102333308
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
				'x': - 0.8934060488816401,
				'y': 0.4062263574821892,
				'z': - 0.19184832109885455
			},
			'orthogVtr': {
				'x': 0.25044285775491326,
				'y': 0.8048779036223308,
				'z': 0.5380055160126839
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8934060488816401,
				'y': 0.4062263574821892,
				'z': - 0.19184832109885455
			},
			'orthogVtr': {
				'x': 0.25044285775491326,
				'y': 0.8048779036223308,
				'z': 0.5380055160126839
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
				'x': - 0.8953934672800641,
				'y': 0.26183961276604706,
				'z': - 0.3601535171822029
			},
			'orthogVtr': {
				'x': 0.17697236701389865,
				'y': - 0.5329409256646995,
				'z': - 0.8274386690656602
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.02476389395260195,
				'y': - 0.46211000064127944,
				'z': - 0.8864767886773014
			},
			'orthogVtr': {
				'x': 0.9123789944374111,
				'y': - 0.3728811611883026,
				'z': 0.16889111918701213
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
				'x': 0.5392549562917489,
				'y': - 0.397022848142242,
				'z': 0.7426822673039974
			},
			'orthogVtr': {
				'x': 0.7650782043236078,
				'y': - 0.1375859843947773,
				'z': - 0.6290671173786497
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7132896617575379,
				'y': - 0.4188059741704409,
				'z': 0.5619781262904858
			},
			'orthogVtr': {
				'x': 0.6061010023470259,
				'y': - 0.03403822921371849,
				'z': - 0.7946590299656356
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
				'y': - 0.8504698050725402,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.23956020728763355,
				'y': - 0.1481703245923617,
				'z': 0.9595084481100207
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5260238689069874,
				'y': - 0.8504698050725402,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.23956020728763355,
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
				'x': - 0.5244408781528412,
				'y': 0.5873331284684036,
				'z': - 0.6164426668602639
			},
			'orthogVtr': {
				'x': - 0.8401439299189846,
				'y': - 0.23938346494303414,
				'z': 0.48667621036182906
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9843800938804624,
				'y': 0.17605632840625815,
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
				'x': 0.036335619299509625,
				'y': - 0.5070607052364544,
				'z': - 0.8611441017479193
			},
			'orthogVtr': {
				'x': - 0.31124663237886363,
				'y': 0.8131109653033363,
				'z': - 0.4919106544244529
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.0424963892732169,
				'y': 0.28807457679994897,
				'z': 0.9566645677039941
			},
			'orthogVtr': {
				'x': 0.3104654574921365,
				'y': - 0.9139327321487858,
				'z': 0.2614156858554104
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
				'x': - 0.4573699784205891,
				'y': 0.25936717972762086,
				'z': 0.8506123493811325
			},
			'orthogVtr': {
				'x': 0.12655621472019662,
				'y': 0.9657701397191171,
				'z': - 0.2264322453684825
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4573699784205891,
				'y': 0.25936717972762086,
				'z': 0.8506123493811325
			},
			'orthogVtr': {
				'x': 0.12655621472019662,
				'y': 0.9657701397191171,
				'z': - 0.2264322453684825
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
				'x': - 0.02721139371118181,
				'y': 0.9326099256641347,
				'z': 0.35985867587850656
			},
			'orthogVtr': {
				'x': - 0.9958726503747537,
				'y': 0.00589035446815183,
				'z': - 0.09057023771528494
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9723962978746425,
				'y': - 0.2333354663991084,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.21667541529170006,
				'y': 0.9029676239175655,
				'z': 0.371081169779383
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
				'x': - 0.45773374234681224,
				'y': - 0.8889848558524543,
				'z': - 0.013628909794004418
			},
			'orthogVtr': {
				'x': 0.4522877178334781,
				'y': - 0.21962851894610433,
				'z': - 0.86440681045589
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.036919078550528284,
				'y': - 0.7523513974406476,
				'z': - 0.6577266578207733
			},
			'orthogVtr': {
				'x': 0.6424339189557271,
				'y': 0.5220135391333955,
				'z': - 0.5610530498416467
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
				'x': - 0.8291804123446506,
				'y': - 0.4211175742827859,
				'z': - 0.3675864965067919
			},
			'orthogVtr': {
				'x': 0.2680865620269749,
				'y': - 0.8766310264124197,
				'z': 0.39955930572527576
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
				'y': - 0.3600294304608457,
				'z': 0.5429249222551882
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
				'x': 0.11573397110616766,
				'y': - 0.8548890779526042,
				'z': - 0.5057373946321777
			},
			'orthogVtr': {
				'x': - 0.992937884892696,
				'y': - 0.11294182998455837,
				'z': - 0.03631115234412846
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.988485694816147,
				'y': - 0.14161875007334612,
				'z': - 0.05329315876828902
			},
			'orthogVtr': {
				'x': - 0.14905041585659126,
				'y': 0.8506087950348137,
				'z': 0.5042307520792434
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
				'x': - 0.4159612289763575,
				'y': 0.909382348623767,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.2853178504715944,
				'y': 0.13050744157357536,
				'z': 0.9495059409483381
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4159612289763575,
				'y': 0.909382348623767,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.2853178504715944,
				'y': 0.13050744157357536,
				'z': 0.9495059409483381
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
				'x': 0.7534308913877409,
				'y': - 0.5201575143833503,
				'z': - 0.40221642449458606
			},
			'orthogVtr': {
				'x': - 0.6564674062269287,
				'y': - 0.5603494060880178,
				'z': - 0.5050337490292056
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8165381420348262,
				'y': - 0.4602071661708367,
				'z': - 0.34853238989701085
			},
			'orthogVtr': {
				'x': - 0.5760842179212612,
				'y': - 0.6105445609271016,
				'z': - 0.543472458349438
			},
			'minZoom': 0.5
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
				'x': 0.7431143353595636,
				'y': - 0.6673902123677405,
				'z': - 0.048696909746472554
			},
			'orthogVtr': {
				'x': - 0.6093300485482641,
				'y': - 0.7049522293169718,
				'z': 0.36298656492658454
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
				'x': - 0.7027278572612212,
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
				'x': - 0.8448913491970619,
				'y': - 0.2605548135117589,
				'z': - 0.4671935329259399
			},
			'orthogVtr': {
				'x': - 0.4845406116679455,
				'y': 0.742823995406243,
				'z': 0.4619879949664921
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.853072193505126,
				'y': - 0.247784640674407,
				'z': - 0.4592064944164096
			},
			'orthogVtr': {
				'x': - 0.46998811577733646,
				'y': 0.7471807484412968,
				'z': 0.4699277606045133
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
				'x': 0.16499713323136334,
				'y': 0.4689048604126916,
				'z': 0.8677005116437272
			},
			'orthogVtr': {
				'x': - 0.7055897033405665,
				'y': 0.6708229441388253,
				'z': - 0.22834129752782356
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.16499713323136334,
				'y': 0.4689048604126916,
				'z': 0.8677005116437272
			},
			'orthogVtr': {
				'x': - 0.7055897033405665,
				'y': 0.6708229441388253,
				'z': - 0.22834129752782356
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
				'x': 0.523047192068259,
				'y': 0.6436314070155984,
				'z': 0.5587130272086298
			},
			'orthogVtr': {
				'x': - 0.48920255394594375,
				'y': - 0.3100833063736799,
				'z': 0.8151866070545642
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7080055632763842,
				'y': 0.7062068552270573,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1078221975634615,
				'y': 0.10809682057684354,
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
				'x': 0.029283113643450806,
				'y': - 0.2393032497996246,
				'z': 0.970503196228989
			},
			'orthogVtr': {
				'x': - 0.9792927725579215,
				'y': - 0.20144652959304676,
				'z': - 0.020123651029007643
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.029283113643450806,
				'y': - 0.2393032497996246,
				'z': 0.970503196228989
			},
			'orthogVtr': {
				'x': - 0.9792927725579215,
				'y': - 0.20144652959304676,
				'z': - 0.020123651029007643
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
				'x': - 0.022534925478574774,
				'y': 0.5456237177757212,
				'z': 0.8377272442354227
			},
			'orthogVtr': {
				'x': 0.7326843418617164,
				'y': 0.5791211259464977,
				'z': - 0.35748059621904604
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
				'x': - 0.3082945973320172,
				'y': 0.27454531292391327,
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
				'x': - 0.6269789921666173,
				'y': - 0.23962828392402946,
				'z': - 0.7412662334987057
			},
			'orthogVtr': {
				'x': 0.6829045521879509,
				'y': - 0.6269436285933802,
				'z': - 0.3749440747193378
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.42819644250701966,
				'y': - 0.3941710076290961,
				'z': - 0.8131894142012647
			},
			'orthogVtr': {
				'x': 0.8222585302942291,
				'y': - 0.5432395830891492,
				'z': - 0.16965159805761376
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
				'x': - 0.37068795583137093,
				'y': 0.9072362333029206,
				'z': 0.19877841025596354
			},
			'orthogVtr': {
				'x': 0.11701816173375602,
				'y': - 0.16669826064229848,
				'z': 0.9790395496216098
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3865595515976045,
				'y': 0.9222644485551088,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.04092094625795949,
				'y': 0.017151677765752327,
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
				'x': - 0.3907239672259866,
				'y': 0.8735540840298424,
				'z': - 0.2902379088092545
			},
			'orthogVtr': {
				'x': - 0.8855863712513397,
				'y': - 0.27070354366462024,
				'z': 0.37743392865679337
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7050565947670041,
				'y': 0.6989019557313662,
				'z': - 0.12013015629070091
			},
			'orthogVtr': {
				'x': - 0.6631920066515324,
				'y': - 0.5898416758357039,
				'z': 0.46072026193867616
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
				'x': 0.32464672299858954,
				'y': 0.804398550379923,
				'z': - 0.4975414328404776
			},
			'orthogVtr': {
				'x': - 0.9425195866929198,
				'y': 0.31914031451295927,
				'z': - 0.09902670525053799
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.06272149184759737,
				'y': 0.8602644410626731,
				'z': - 0.5059754004924928
			},
			'orthogVtr': {
				'x': - 0.9948892805302141,
				'y': 0.09408857339697965,
				'z': 0.036642323100397896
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
				'x': 0.41558599413698855,
				'y': 0.5913857344457943,
				'z': 0.6910507901530678
			},
			'orthogVtr': {
				'x': - 0.8922000319938949,
				'y': 0.4127619257683333,
				'z': 0.18332129048779316
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.41558599413698855,
				'y': 0.5913857344457943,
				'z': 0.6910507901530678
			},
			'orthogVtr': {
				'x': - 0.8922000319938949,
				'y': 0.4127619257683333,
				'z': 0.18332129048779316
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
				'x': - 0.7317134418630159,
				'y': 0.33509591901084124,
				'z': 0.5935538425949737
			},
			'orthogVtr': {
				'x': 0.5766557086518164,
				'y': - 0.15994165627380721,
				'z': 0.8011784197466024
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6593119696728206,
				'y': 0.31410917008511596,
				'z': 0.6831128427387275
			},
			'orthogVtr': {
				'x': 0.6582128029519749,
				'y': - 0.19800514543255843,
				'z': 0.7263262823362074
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
				'x': 0.7828497919099793,
				'y': 0.5442490858959907,
				'z': 0.3015611642899008
			},
			'orthogVtr': {
				'x': 0.07772927039918337,
				'y': - 0.5664073618952521,
				'z': 0.8204516200935137
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7079721211394164,
				'y': 0.7062403809535074,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3430322315171603,
				'y': - 0.34387336538092816,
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
				'x': 0.12457631420782361,
				'y': - 0.9148198072119564,
				'z': - 0.3841685336816026
			},
			'orthogVtr': {
				'x': - 0.817971398856196,
				'y': - 0.31384273590905676,
				'z': 0.48210530775999183
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.1109105390215509,
				'y': - 0.9199291378886836,
				'z': - 0.37607078269566824
			},
			'orthogVtr': {
				'x': - 0.8199361680901248,
				'y': - 0.29853462749501336,
				'z': 0.4884483150181773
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
				'x': - 0.4789385315034729,
				'y': 0.8325205064209849,
				'z': - 0.2784375862376409
			},
			'orthogVtr': {
				'x': 0.8080777836620758,
				'y': 0.2941874397135932,
				'z': - 0.5103567829142162
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.43756179698155756,
				'y': - 0.8463019164009618,
				'z': 0.3038301172009282
			},
			'orthogVtr': {
				'x': - 0.8312108608705651,
				'y': - 0.2518128463616417,
				'z': 0.49565995922412615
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
				'x': - 0.729196974918203,
				'y': - 0.622281941352882,
				'z': 0.28466990925672137
			},
			'orthogVtr': {
				'x': 0.0027097257334184333,
				'y': - 0.41862179991927306,
				'z': - 0.9081566197626916
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.729196974918203,
				'y': - 0.622281941352882,
				'z': 0.28466990925672137
			},
			'orthogVtr': {
				'x': 0.0027097257334184333,
				'y': - 0.41862179991927306,
				'z': - 0.9081566197626916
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
				'x': - 0.3413232018317736,
				'y': 0.8198614234668974,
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
				'x': - 0.3413232018317736,
				'y': 0.8198614234668974,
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
				'x': - 0.18979669159038112,
				'y': - 0.3355228427356773,
				'z': 0.9227142774791748
			},
			'orthogVtr': {
				'x': - 0.974686005557739,
				'y': 0.17750134613718477,
				'z': - 0.1359428655332323
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.49048176641111024,
				'y': - 0.26147364268113177,
				'z': 0.831299687839047
			},
			'orthogVtr': {
				'x': - 0.8634021255400014,
				'y': 0.2751614799731288,
				'z': - 0.4228746026329854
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
				'x': - 0.5350377550791985,
				'y': - 0.696596222634788,
				'z': - 0.4780045012871287
			},
			'orthogVtr': {
				'x': - 0.8422703870069737,
				'y': 0.3958312124084322,
				'z': 0.36592109320780264
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5350377550791985,
				'y': - 0.696596222634788,
				'z': - 0.4780045012871287
			},
			'orthogVtr': {
				'x': - 0.8422703870069737,
				'y': 0.3958312124084322,
				'z': 0.36592109320780264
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
				'x': 0.3265827472370373,
				'y': - 0.11622804673543513,
				'z': - 0.9379950694748747
			},
			'orthogVtr': {
				'x': - 0.831267651963468,
				'y': 0.43698229036236563,
				'z': - 0.34357032571047813
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8330889880884483,
				'y': 0.4376282618832939,
				'z': - 0.3382960867742521
			},
			'orthogVtr': {
				'x': - 0.3219082756306724,
				'y': 0.11377163679617357,
				'z': 0.9399101429079307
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
				'x': - 0.7172752275659187,
				'y': 0.014307415938318219,
				'z': 0.6966430547772852
			},
			'orthogVtr': {
				'x': - 0.08156833669277122,
				'y': - 0.9946392165972895,
				'z': - 0.06355655163635492
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7165704986353585,
				'y': - 0.21748740683487977,
				'z': 0.6627412378551022
			},
			'orthogVtr': {
				'x': 0.08754350984532973,
				'y': - 0.970675590098124,
				'z': - 0.22388620473718124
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
				'x': 0.04691780217798783,
				'y': 0.6350141665587317,
				'z': - 0.7710743985560062
			},
			'orthogVtr': {
				'x': - 0.39827569586339023,
				'y': 0.7198048200848473,
				'z': 0.5685573771108358
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.29271107608776015,
				'y': 0.9562009338708812,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2741259491770635,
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
				'x': - 0.7975236189147548,
				'y': - 0.5826325522191307,
				'z': - 0.15651002002343184
			},
			'orthogVtr': {
				'x': - 0.41931180904791476,
				'y': 0.34881551132907274,
				'z': 0.838155919772212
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
				'x': - 0.9079601425330153,
				'y': - 0.10581888883176654,
				'z': - 0.4054759454490941
			},
			'orthogVtr': {
				'x': - 0.39335580985447927,
				'y': 0.5488559676004582,
				'z': 0.737582763954725
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.809499846629592,
				'y': 0.41288452033188183,
				'z': 0.41741630439763466
			},
			'orthogVtr': {
				'x': 0.5690609913546295,
				'y': 0.3767849297338428,
				'z': 0.7308917189597576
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
				'x': 0.8584325775922089,
				'y': 0.5092996236073025,
				'z': - 0.06088844818071769
			},
			'orthogVtr': {
				'x': - 0.19545610293227775,
				'y': 0.43455341000122266,
				'z': 0.8791815771971315
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8584325775922089,
				'y': 0.5092996236073025,
				'z': - 0.06088844818071769
			},
			'orthogVtr': {
				'x': - 0.19545610293227775,
				'y': 0.43455341000122266,
				'z': 0.8791815771971315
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
				'x': - 0.94660261064489,
				'y': - 0.3206066480793553,
				'z': - 0.03398344784743004
			},
			'orthogVtr': {
				'x': - 0.271321445460897,
				'y': 0.849122556520281,
				'z': - 0.45318380072711284
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9236633508822771,
				'y': 0.3832049245989975,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.34134710117948175,
				'y': - 0.8227707606297725,
				'z': 0.45445619367445156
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
				'x': 0.7003930303479933,
				'y': - 0.5665809003071193,
				'z': 0.4340917949548569
			},
			'orthogVtr': {
				'x': 0.7131345617145863,
				'y': 0.5808885473020877,
				'z': - 0.392438011030297
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9087466487600685,
				'y': - 0.3537095356975089,
				'z': 0.2215154457910269
			},
			'orthogVtr': {
				'x': 0.41628215003678026,
				'y': - 0.7302978743883951,
				'z': 0.5416402738206859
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
				'x': - 0.3227095254072466,
				'y': 0.7261059377872217,
				'z': 0.6071480291671622
			},
			'orthogVtr': {
				'x': 0.7886483353570051,
				'y': - 0.14840753232123644,
				'z': 0.5966649038521925
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3938501940370861,
				'y': 0.7366750500114543,
				'z': 0.5497198335039142
			},
			'orthogVtr': {
				'x': 0.7556385771695984,
				'y': - 0.08102159730689554,
				'z': 0.6499583382517253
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
				'x': - 0.32801814513875677,
				'y': - 0.8153097760720501,
				'z': - 0.4771520360441452
			},
			'orthogVtr': {
				'x': 0.6970693703054383,
				'y': 0.131999819592502,
				'z': - 0.7047484236303954
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5419482027717705,
				'y': - 0.812591574712683,
				'z': - 0.21444597972079185
			},
			'orthogVtr': {
				'x': 0.5475342510480404,
				'y': - 0.14781378838617087,
				'z': - 0.8236245066122001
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
				'x': - 0.8609439490543517,
				'y': 0.2783116838896357,
				'z': 0.42581465826954973
			},
			'orthogVtr': {
				'x': 0.2664935467708187,
				'y': - 0.4662520326353317,
				'z': 0.8435580783757165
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
				'x': 0.19569962529071477,
				'y': - 0.7611334956816037,
				'z': 0.6183667669050268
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
				'x': - 0.7770268926789076,
				'y': - 0.31717401071517637,
				'z': 0.5437185438998846
			},
			'orthogVtr': {
				'x': - 0.622836781741958,
				'y': 0.2623585382707765,
				'z': - 0.7370497545659603
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7636801949671728,
				'y': - 0.3226519021523713,
				'z': 0.5591853984613313
			},
			'orthogVtr': {
				'x': - 0.6391314484922637,
				'y': 0.2555916777091656,
				'z': - 0.7253853361035053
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
				'x': - 0.13205055476709615,
				'y': - 0.49030313379058854,
				'z': - 0.8614902715532141
			},
			'orthogVtr': {
				'x': 0.8562605655164505,
				'y': 0.3814237056570658,
				'z': - 0.34833001694410554
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8433254408825652,
				'y': 0.5374032012932443,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.19854900108808488,
				'y': 0.3115750398889688,
				'z': 0.9292466242527392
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
				'x': 0.9851612934594461,
				'y': - 0.17161025456592657,
				'z': - 0.00267327460780921
			},
			'orthogVtr': {
				'x': 0.12150147073528166,
				'y': 0.7083340448224007,
				'z': - 0.695341839352919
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
				'y': - 0.707669051229929,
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
				'x': - 0.8689504248904383,
				'y': - 0.4892585796895944,
				'z': - 0.07450638417510133
			},
			'orthogVtr': {
				'x': - 0.4607956511131107,
				'y': 0.7449312121882776,
				'z': 0.4824363761398469
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8689504248904383,
				'y': - 0.4892585796895944,
				'z': - 0.07450638417510133
			},
			'orthogVtr': {
				'x': - 0.4607956511131107,
				'y': 0.7449312121882776,
				'z': 0.4824363761398469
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
				'x': - 0.9749711369251208,
				'y': 0.22061500332892364,
				'z': - 0.02757358281247228
			},
			'orthogVtr': {
				'x': - 0.14337572322830325,
				'y': - 0.7186665162692787,
				'z': - 0.6804129925142081
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.98416504864373,
				'y': 0.07552044872208652,
				'z': - 0.16036152547571772
			},
			'orthogVtr': {
				'x': 0.05044276832595851,
				'y': - 0.7479633701761452,
				'z': - 0.6618204620577675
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
				'x': 0.7417858038761501,
				'y': - 0.4200434836840933,
				'z': - 0.5227975640554811
			},
			'orthogVtr': {
				'x': - 0.5902184141218825,
				'y': - 0.038751218481970606,
				'z': - 0.8063129458824364
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7417858038761501,
				'y': - 0.4200434836840933,
				'z': - 0.5227975640554811
			},
			'orthogVtr': {
				'x': - 0.5902184141218825,
				'y': - 0.038751218481970606,
				'z': - 0.8063129458824364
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
				'x': 0.8868411044215965,
				'y': 0.3341328222473004,
				'z': 0.3191678439400449
			},
			'orthogVtr': {
				'x': - 0.3554863913999879,
				'y': 0.9346352076963079,
				'z': 0.009298067750557915
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.19377408080377362,
				'y': 0.9636142508450889,
				'z': 0.18411730276351257
			},
			'orthogVtr': {
				'x': - 0.9355796730214672,
				'y': 0.2379817008442562,
				'z': - 0.26087427142652425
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
				'x': 0.7181380525482717,
				'y': 0.5414892619563432,
				'z': 0.43711224721820685
			},
			'orthogVtr': {
				'x': 0.6952026622978081,
				'y': - 0.5863579234756263,
				'z': - 0.4157855744387863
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
				'x': - 0.8703726649297904,
				'y': - 0.49239356630952735,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4429197987921655,
				'y': - 0.7829210452814246,
				'z': 0.43687147846174323
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8703726649297904,
				'y': - 0.49239356630952735,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4429197987921655,
				'y': - 0.7829210452814246,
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
				'x': 0.645505487965107,
				'y': - 0.7033862474452482,
				'z': 0.29760788281196676
			},
			'orthogVtr': {
				'x': - 0.7175469792554261,
				'y': - 0.6919964905433077,
				'z': - 0.0791655836658794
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
				'x': - 0.28130480012733367,
				'y': 0.07900337797953003,
				'z': - 0.9563608501466089
			},
			'orthogVtr': {
				'x': 0.9359720416892614,
				'y': - 0.19728835987764956,
				'z': - 0.29160528155851806
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9773232808704613,
				'y': - 0.21175269695708115,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0039061576057592942,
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
				'x': 0.6156033238617082,
				'y': - 0.7880561830544931,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4515594082305147,
				'y': - 0.35274321628983246,
				'z': 0.8195525146078266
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
				'x': - 0.8190666869756659,
				'y': 0.0955501112799404,
				'z': - 0.5656853706090496
			},
			'orthogVtr': {
				'x': - 0.31296138329216217,
				'y': 0.7519774376513036,
				'z': 0.5801595520468796
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8766863802848505,
				'y': 0.3693138510693226,
				'z': - 0.3082665567838862
			},
			'orthogVtr': {
				'x': 0.01536410649805825,
				'y': 0.6619721821274482,
				'z': 0.7493709190520679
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
				'x': - 0.9133616861840564,
				'y': - 0.4013557696940542,
				'z': 0.06843958170759591
			},
			'orthogVtr': {
				'x': - 0.3955080526970001,
				'y': 0.9145305540556651,
				'z': 0.08489550017795762
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.46284580501438394,
				'y': - 0.886438808255024,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8811526260062684,
				'y': 0.46008567396462274,
				'z': 0.10904688117858438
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
				'x': 0.6642735728137537,
				'y': - 0.70519262933479,
				'z': 0.2478789543166907
			},
			'orthogVtr': {
				'x': - 0.6155068687954774,
				'y': - 0.7041963422009526,
				'z': - 0.3539192084309438
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6642735728137537,
				'y': - 0.70519262933479,
				'z': 0.2478789543166907
			},
			'orthogVtr': {
				'x': - 0.6155068687954774,
				'y': - 0.7041963422009526,
				'z': - 0.3539192084309438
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
				'x': - 0.053213357749532356,
				'y': - 0.19602004251136212,
				'z': 0.9791549833866261
			},
			'orthogVtr': {
				'x': - 0.9635892805781808,
				'y': 0.267384274591948,
				'z': 0.0011610580353991137
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9635255040909679,
				'y': - 0.26761652222208965,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.054355920141251075,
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
				'x': - 0.9938332297314242,
				'y': 0.11088512741394267,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.05096818890408445,
				'y': - 0.45681401080068,
				'z': 0.8881008970021559
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9938332297314242,
				'y': 0.11088512741394267,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.05096818890408445,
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
				'x': - 0.02458162573839622,
				'y': - 0.999697826183521,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8378504815488065,
				'y': 0.02060195233273111,
				'z': 0.5455108891016869
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.02458162573839622,
				'y': - 0.999697826183521,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8378504815488065,
				'y': 0.02060195233273111,
				'z': 0.5455108891016869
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
				'x': 0.5194051317453765,
				'y': 0.3967033324664976,
				'z': 0.7568650970460611
			},
			'orthogVtr': {
				'x': 0.5831236026603575,
				'y': - 0.8119856242520985,
				'z': 0.02542066144567423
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
				'y': 0.3692231535918308,
				'z': 0.7572918758014502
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
				'x': 0.6459409483859961,
				'y': - 0.6153987044558518,
				'z': 0.4517131011518914
			},
			'orthogVtr': {
				'x': - 0.0864682093418137,
				'y': - 0.6468953869512193,
				'z': - 0.757660614730931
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
				'x': - 0.9437895771660676,
				'y': 0.32549039921164713,
				'z': 0.05759543431330089
			},
			'orthogVtr': {
				'x': - 0.17927317333768264,
				'y': - 0.6504274095939331,
				'z': 0.738109283351973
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
				'z': 0.7403529889344009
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
				'x': 0.8348728093563534,
				'y': - 0.5341549463961284,
				'z': 0.1329130747442825
			},
			'orthogVtr': {
				'x': - 0.5061470100084559,
				'y': - 0.6500689514726234,
				'z': 0.5667676442694874
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.92260215842588,
				'y': - 0.385600847445754,
				'z': 0.01082791378909139
			},
			'orthogVtr': {
				'x': - 0.31937855408743004,
				'y': - 0.7478122323667107,
				'z': 0.5820431292539578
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
				'x': - 0.9882174029156223,
				'y': - 0.1376258347919619,
				'z': - 0.06697383199816556
			},
			'orthogVtr': {
				'x': - 0.03307287349070522,
				'y': - 0.23522946262291294,
				'z': 0.9713770045421108
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9881517690962391,
				'y': - 0.15347990497773006,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.03497901682726872,
				'y': - 0.22520588193045876,
				'z': 0.9736830999487062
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
				'x': - 0.5349970770106794,
				'y': 0.824622018823034,
				'z': - 0.18378425847240798
			},
			'orthogVtr': {
				'x': - 0.02907563093294724,
				'y': - 0.23537591249847015,
				'z': - 0.9714693960703875
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5202682141081988,
				'y': - 0.8540029188408348,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.128016600926541,
				'y': 0.07798915773104825,
				'z': 0.9887008855885671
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
				'x': - 0.6741586809893716,
				'y': - 0.6193738200778174,
				'z': - 0.40235077214898207
			},
			'orthogVtr': {
				'x': - 0.7241468534478807,
				'y': 0.6614845808733059,
				'z': 0.19506276914983225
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
				'y': 0.8458987767675398,
				'z': 0.4471416193526195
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
				'x': 0.06302301849202258,
				'y': - 0.5829698590592498,
				'z': - 0.8100458274496528
			},
			'orthogVtr': {
				'x': - 0.375241505001743,
				'y': - 0.7659446969612882,
				'z': 0.5220369087726532
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2812758386079178,
				'y': - 0.9596269601336828,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2562459571412425,
				'y': 0.07510814043276869,
				'z': 0.9636891494094452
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
				'x': - 0.91951792483008,
				'y': 0.33157827091274605,
				'z': - 0.2110512643285916
			},
			'orthogVtr': {
				'x': - 0.2487118307509939,
				'y': - 0.07506619892990454,
				'z': 0.9656642744881397
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9514173777908792,
				'y': 0.30790416242319196,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0466450648713769,
				'y': - 0.14413226816276437,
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
				'x': 0.12824653723005908,
				'y': - 0.9434271990155694,
				'z': 0.30577433810922827
			},
			'orthogVtr': {
				'x': 0.9728564151975253,
				'y': 0.17955923013675276,
				'z': 0.14597560851634572
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8226909631913988,
				'y': - 0.5684888557247262,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5348610641892797,
				'y': - 0.774026367694575,
				'z': 0.33883155716056623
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
				'x': 0.9357612687353942,
				'y': 0.35263415593887854,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.14219200941455395,
				'y': - 0.377325261586007,
				'z': 0.9150994915459755
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9357612687353942,
				'y': 0.35263415593887854,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.14219200941455395,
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
				'x': - 0.9688829381427633,
				'y': - 0.24751939757491023,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.13214772159320487,
				'y': - 0.5172753086042359,
				'z': 0.8455549862582075
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9688829381427633,
				'y': - 0.24751939757491023,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.13214772159320487,
				'y': - 0.5172753086042359,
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
				'x': - 0.035345364920308354,
				'y': - 0.17870504309446125,
				'z': 0.9832676201071899
			},
			'orthogVtr': {
				'x': 0.8977961131528754,
				'y': - 0.43786320678318164,
				'z': - 0.047306990531401624
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6362148870636387,
				'y': 0.16657725591203404,
				'z': 0.7533144332159171
			},
			'orthogVtr': {
				'x': 0.6344428840268933,
				'y': - 0.4426191343521665,
				'z': 0.6336959277232077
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
				'x': 0.18032422843821969,
				'y': - 0.5524664376833144,
				'z': - 0.8137960480806413
			},
			'orthogVtr': {
				'x': - 0.9803704464600813,
				'y': - 0.033884953443874544,
				'z': - 0.19423078447498404
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.18032422843821969,
				'y': - 0.5524664376833144,
				'z': - 0.8137960480806413
			},
			'orthogVtr': {
				'x': - 0.9803704464600813,
				'y': - 0.033884953443874544,
				'z': - 0.19423078447498404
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
				'x': 0.7263151624757799,
				'y': - 0.6154309035899522,
				'z': - 0.30612266767463764
			},
			'orthogVtr': {
				'x': 0.6843585047840649,
				'y': 0.6890535286410582,
				'z': 0.2384505642623345
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9973309456675564,
				'y': - 0.007610280344731851,
				'z': - 0.07261589665446942
			},
			'orthogVtr': {
				'x': 0.03480320569081641,
				'y': 0.9238463324922135,
				'z': 0.38117803034058745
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
				'x': 0.8839039520703478,
				'y': 0.46744837925689625,
				'z': - 0.014346297240801416
			},
			'orthogVtr': {
				'x': 0.38932380225679913,
				'y': - 0.7524808486203378,
				'z': - 0.5312245753501295
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8839039520703478,
				'y': 0.46744837925689625,
				'z': - 0.014346297240801416
			},
			'orthogVtr': {
				'x': 0.38932380225679913,
				'y': - 0.7524808486203378,
				'z': - 0.5312245753501295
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
				'x': - 0.3614748634987718,
				'y': - 0.0745364860235127,
				'z': - 0.9293977809903633
			},
			'orthogVtr': {
				'x': - 0.6608324345180505,
				'y': - 0.6827136430961213,
				'z': 0.31177327502428515
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7414836244135078,
				'y': - 0.6709709641456986,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.13253534690458002,
				'y': - 0.146463550044723,
				'z': 0.9802973071110518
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
				'x': - 0.06612948294628829,
				'y': - 0.6357420833487045,
				'z': - 0.7690636481753025
			},
			'orthogVtr': {
				'x': 0.8423214896117077,
				'y': - 0.44874929797657,
				'z': 0.2985273449850942
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6051171941072392,
				'y': - 0.7516070308280477,
				'z': - 0.2625262893609478
			},
			'orthogVtr': {
				'x': 0.5896709097218646,
				'y': 0.20157083168172357,
				'z': 0.7820853010017046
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
				'x': - 0.5581305990034368,
				'y': - 0.32718711640644793,
				'z': - 0.762521360562246
			},
			'orthogVtr': {
				'x': 0.6263632245199934,
				'y': 0.43658711556385826,
				'z': - 0.6458024477288291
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
				'x': 0.9844705368746598,
				'y': - 0.17131479558767504,
				'z': 0.03832757282260668
			},
			'orthogVtr': {
				'x': - 0.09592354019705841,
				'y': - 0.7078076171800507,
				'z': - 0.6998621660712645
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9844705368746598,
				'y': - 0.17131479558767504,
				'z': 0.03832757282260668
			},
			'orthogVtr': {
				'x': - 0.09592354019705841,
				'y': - 0.7078076171800507,
				'z': - 0.6998621660712645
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
				'y': 0.0002532829547945635,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.00024960622795288685,
				'y': 0.9854836862154415,
				'z': 0.16976996760309682
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9999999679238719,
				'y': 0.0002532829547945635,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.00024960622795288685,
				'y': 0.9854836862154415,
				'z': 0.16976996760309682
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
				'x': 0.07213336703833603,
				'y': 0.43637245260844676,
				'z': - 0.8968700351579385
			},
			'orthogVtr': {
				'x': - 0.9760306969029722,
				'y': - 0.1542352892632465,
				'z': - 0.15354333020024546
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4643815905418366,
				'y': 0.2848248008448361,
				'z': - 0.8385848622468293
			},
			'orthogVtr': {
				'x': - 0.8615038492676761,
				'y': - 0.3648071746461793,
				'z': 0.3531668770194194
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
				'x': 0.26921339035848924,
				'y': 0.9630805524210774,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.18057659840833692,
				'y': 0.05047722971323892,
				'z': 0.9822648020710867
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.26921339035848924,
				'y': 0.9630805524210774,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.18057659840833692,
				'y': 0.05047722971323892,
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
				'x': - 0.19512858058875154,
				'y': 0.9070090795088079,
				'z': - 0.373174713406474
			},
			'orthogVtr': {
				'x': - 0.8868114552647235,
				'y': - 0.0006468202755847419,
				'z': 0.46213096026428957
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9034001766411301,
				'y': - 0.10398282148295562,
				'z': - 0.4159996318282249
			},
			'orthogVtr': {
				'x': - 0.0915305467922728,
				'y': 0.9010291124732474,
				'z': - 0.4239913884497889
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
				'x': 0.9181503392342087,
				'y': - 0.39623219778825075,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.08472802220114499,
				'y': 0.19633200623488453,
				'z': 0.9768699532597304
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9181503392342087,
				'y': - 0.39623219778825075,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.08472802220114499,
				'y': 0.19633200623488453,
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
				'x': - 0.7273813868900555,
				'y': - 0.6861419895970802,
				'z': - 0.011202147903860772
			},
			'orthogVtr': {
				'x': 0.6578000746875555,
				'y': - 0.692499951986886,
				'z': - 0.2962142438155318
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.48863524977202677,
				'y': - 0.8664879647100865,
				'z': - 0.10214793043816918
			},
			'orthogVtr': {
				'x': 0.8503059525448962,
				'y': - 0.44670529480033117,
				'z': - 0.2782699528588493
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
				'x': 0.7644130320639241,
				'y': - 0.6286937795667578,
				'z': 0.14288753600263024
			},
			'orthogVtr': {
				'x': 0.6269275825273167,
				'y': 0.7765413246216426,
				'z': 0.06281223942289657
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9435906057738928,
				'y': - 0.29205616774810095,
				'z': 0.15601270325057273
			},
			'orthogVtr': {
				'x': 0.2949614314075071,
				'y': 0.9554975103009761,
				'z': 0.004718240209120955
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
				'y': 0.36533712961628256,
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
				'y': 0.36533712961628256,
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
				'y': - 0.9889987837777293,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.9181894515652983,
				'y': - 0.13733276077703,
				'z': 0.37157481595443986
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.14792364816408626,
				'y': - 0.9889987837777293,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.9181894515652983,
				'y': - 0.13733276077703,
				'z': 0.37157481595443986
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
				'x': - 0.774277897562657,
				'y': 0.6135052302422683,
				'z': 0.1552580748667614
			},
			'orthogVtr': {
				'x': 0.44775638999787826,
				'y': 0.35770827276211525,
				'z': 0.819487038831983
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.49158937128892355,
				'y': - 0.7087503464889826,
				'z': - 0.5059771105371347
			},
			'orthogVtr': {
				'x': - 0.7472161250091844,
				'y': - 0.04490904462156378,
				'z': - 0.6630620183945368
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
				'x': 0.024387509729619353,
				'y': - 0.9993758282338253,
				'z': 0.025557842458682097
			},
			'orthogVtr': {
				'x': - 0.4045012178701146,
				'y': - 0.0332436840976861,
				'z': - 0.9139330512730168
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.013070654100528585,
				'y': 0.9999145753520067,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4050248682372512,
				'y': 0.00529439222643356,
				'z': 0.914290339837598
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
				'x': 0.4224709659892837,
				'y': 0.8715126161835945,
				'z': - 0.2489659469262973
			},
			'orthogVtr': {
				'x': - 0.6168885270218405,
				'y': 0.477722902897209,
				'z': 0.625483311748833
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7425424605765434,
				'y': 0.21340644532751174,
				'z': - 0.6348924187085621
			},
			'orthogVtr': {
				'x': - 0.08754350984525937,
				'y': 0.9706755900981467,
				'z': 0.2238862047371108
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
				'x': 0.4105071937313971,
				'y': 0.0127735658578918,
				'z': - 0.9117678870798465
			},
			'orthogVtr': {
				'x': - 0.8033076428532269,
				'y': 0.4782147883608085,
				'z': - 0.3549752767822294
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2675644465331203,
				'y': 0.34325790848758614,
				'z': - 0.90032398347048
			},
			'orthogVtr': {
				'x': - 0.8615268957630162,
				'y': 0.33320647660636293,
				'z': 0.38307290666988536
			},
			'minZoom': 0.5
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
				'y': 0.9982341782129678,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.24313936730829058,
				'y': - 0.014468365578696822,
				'z': 0.969883454061572
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.05940139263923609,
				'y': 0.9982341782129678,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.24313936730829058,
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
				'x': - 0.24728925983266276,
				'y': - 0.13443291739681146,
				'z': 0.9595706397611361
			},
			'orthogVtr': {
				'x': - 0.8485366000025192,
				'y': 0.5081679549950945,
				'z': - 0.14748209373435311
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8717870465018593,
				'y': 0.39948517222168445,
				'z': 0.2835470732110914
			},
			'orthogVtr': {
				'x': - 0.1454430648879013,
				'y': 0.34164085958609425,
				'z': - 0.9285083941124541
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
				'x': 0.04876985061755218,
				'y': 0.9827579296451123,
				'z': 0.17834896520696233
			},
			'orthogVtr': {
				'x': - 0.9935350559396131,
				'y': 0.06605990097497162,
				'z': - 0.09232649729220388
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5841805678354429,
				'y': 0.8075491024985811,
				'z': 0.08122506520277874
			},
			'orthogVtr': {
				'x': - 0.8051232637762045,
				'y': - 0.5639516875149029,
				'z': - 0.183670967426662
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
				'x': - 0.6106366086926098,
				'y': - 0.6486913093583973,
				'z': - 0.45422738500367504
			},
			'orthogVtr': {
				'x': 0.7005118151241998,
				'y': - 0.7099783595751936,
				'z': 0.07220751904279854
			},
			'minZoom': 2
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.08762095016327243,
				'y': - 0.9409837419468718,
				'z': - 0.32691308704936894
			},
			'orthogVtr': {
				'x': 0.9251575217749125,
				'y': - 0.1985429003864342,
				'z': 0.3235185877340661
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
				'x': - 0.6046195898982747,
				'y': - 0.2970940627559785,
				'z': - 0.7390333344216543
			},
			'orthogVtr': {
				'x': - 0.4241039314662688,
				'y': - 0.665298663453949,
				'z': 0.6144213079974065
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7126511297413718,
				'y': - 0.7015186150618858,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.19379721476907236,
				'y': - 0.19687261475410323,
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
				'x': 0.5387843000020378,
				'y': - 0.6132834132109597,
				'z': - 0.5775767768458401
			},
			'orthogVtr': {
				'x': - 0.7374141916263197,
				'y': - 0.011818313923092322,
				'z': - 0.6753374248804198
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5387305097017961,
				'y': - 0.6132842736373174,
				'z': - 0.577626036138946
			},
			'orthogVtr': {
				'x': - 0.737453489961928,
				'y': - 0.01177357943947327,
				'z': - 0.6752952931645201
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
				'x': - 0.7066545233278131,
				'y': 0.707442719982637,
				'z': 0.012813375976282085
			},
			'orthogVtr': {
				'x': 0.25329824169902504,
				'y': 0.23602395672632734,
				'z': 0.9381538746940351
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6943904024805291,
				'y': 0.7174542757505654,
				'z': 0.05550973923700549
			},
			'orthogVtr': {
				'x': 0.285206212292799,
				'y': 0.20357276932933485,
				'z': 0.9365978561032373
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
				'x': - 0.09979944091825702,
				'y': - 0.7111079575357816,
				'z': 0.6959637521607662
			},
			'orthogVtr': {
				'x': - 0.36398837484133656,
				'y': 0.6770663181339344,
				'z': 0.6396043025409701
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
				'x': - 0.3197797532190442,
				'y': - 0.06543471005937179,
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
				'x': 0.5566894014296397,
				'y': - 0.8240153508541469,
				'z': 0.10533571043395847
			},
			'orthogVtr': {
				'x': 0.6766105711348939,
				'y': 0.5233234037672001,
				'z': 0.5180065154976576
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.41069659081747706,
				'y': - 0.9117720714580492,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7739723928710116,
				'y': 0.34862640904393466,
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
				'x': 0.9502529359865325,
				'y': - 0.2893405849202931,
				'z': - 0.11533162431422739
			},
			'orthogVtr': {
				'x': - 0.00044213339446244615,
				'y': - 0.37152318921118466,
				'z': 0.9284235694963868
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
				'x': 0.5439311890861481,
				'y': - 0.8391298240077808,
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
				'x': 0.5439311890861481,
				'y': - 0.8391298240077808,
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
				'x': - 0.6742592911900349,
				'y': - 0.31200713644488665,
				'z': - 0.6693474098339168
			},
			'orthogVtr': {
				'x': - 0.6284867308656331,
				'y': 0.7183714028651994,
				'z': 0.2982397637326627
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8484991422362401,
				'y': 0.5291967551151127,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3600977204240868,
				'y': 0.5773705223014839,
				'z': 0.7327843555389867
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
				'x': 0.7254731038488464,
				'y': 0.3986668769212688,
				'z': 0.5610289625658935
			},
			'orthogVtr': {
				'x': 0.6336203131396738,
				'y': - 0.0685967216469616,
				'z': - 0.7705970338355002
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.788743048313802,
				'y': 0.028743594929258404,
				'z': - 0.6140506571018339
			},
			'orthogVtr': {
				'x': - 0.5528746054648819,
				'y': - 0.40350290547332057,
				'z': - 0.7290508047500117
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
				'x': - 0.86945101341416,
				'y': 0.41541567907272564,
				'z': - 0.26736631959473933
			},
			'orthogVtr': {
				'x': 0.4915197880704127,
				'y': 0.781785166070884,
				'z': - 0.38369291373015585
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8569687986870833,
				'y': - 0.4743680856667667,
				'z': 0.20144328575970075
			},
			'orthogVtr': {
				'x': - 0.5129729475016306,
				'y': 0.7474845494114113,
				'z': - 0.4220492903947461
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
				'x': 0.44020941982441286,
				'y': 0.897600650673095,
				'z': - 0.022994316886793046
			},
			'orthogVtr': {
				'x': - 0.34683101371817276,
				'y': 0.19360593322779795,
				'z': 0.9177281681098267
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.44020941982441286,
				'y': 0.897600650673095,
				'z': - 0.022994316886793046
			},
			'orthogVtr': {
				'x': - 0.34683101371817276,
				'y': 0.19360593322779795,
				'z': 0.9177281681098267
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
				'x': 0.688182391651613,
				'y': 0.7109787010173644,
				'z': - 0.14461771164116505
			},
			'orthogVtr': {
				'x': 0.6659729243120994,
				'y': - 0.6981019340078218,
				'z': - 0.2629329835104935
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.28203930631251656,
				'y': - 0.9594028505767296,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.9151878330653757,
				'y': 0.2690412493857504,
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
				'x': 0.05703767611385249,
				'y': 0.35088087004596513,
				'z': - 0.9346813994829031
			},
			'orthogVtr': {
				'x': - 0.9226257832312008,
				'y': 0.37622833360132035,
				'z': 0.08493471088187235
			},
			'minZoom': 1.3
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.443191019312056,
				'y': 0.1580530730050737,
				'z': - 0.882383673078097
			},
			'orthogVtr': {
				'x': - 0.8112172044407072,
				'y': 0.4895757041380757,
				'z': - 0.3197534630572614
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
				'x': 0.7389068636443844,
				'y': 0.6623344363799397,
				'z': - 0.12381333225661324
			},
			'orthogVtr': {
				'x': - 0.12468502387524825,
				'y': 0.3149815497217111,
				'z': 0.9408720785293494
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7493479603654335,
				'y': 0.6022093250671485,
				'z': - 0.2753571555241198
			},
			'orthogVtr': {
				'x': - 0.00270972613322365,
				'y': 0.41862179957808315,
				'z': 0.908156619918773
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
				'x': - 0.851644052867483,
				'y': 0.4998680252649775,
				'z': - 0.15758922721156887
			},
			'orthogVtr': {
				'x': 0.07582961120978252,
				'y': - 0.17999601006370378,
				'z': - 0.9807401829357867
			},
			'minZoom': 0.6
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
				'x': - 0.8235500384562051,
				'y': - 0.22174146279557994,
				'z': - 0.5221073240590095
			},
			'orthogVtr': {
				'x': 0.14620711150650753,
				'y': 0.8063503035888451,
				'z': - 0.5730817292909459
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5131881297886945,
				'y': 0.37589657292848927,
				'z': - 0.7715826008306557
			},
			'orthogVtr': {
				'x': 0.6604915811274775,
				'y': 0.7470420703555879,
				'z': - 0.07535924879244502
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
				'x': - 0.39820597337007946,
				'y': - 0.39630307658165453,
				'z': 0.827270133792042
			},
			'orthogVtr': {
				'x': 0.8687809918633621,
				'y': - 0.4523515820641322,
				'z': 0.20148854652557785
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9383369314015335,
				'y': 0.3457221473495061,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.18130695579225012,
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
				'x': 0.1883092100717892,
				'y': - 0.4523303080647372,
				'z': 0.8717436170160346
			},
			'orthogVtr': {
				'x': 0.2856571325932299,
				'y': 0.8744735794186235,
				'z': 0.3920407650964305
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.1883092100717892,
				'y': - 0.4523303080647372,
				'z': 0.8717436170160346
			},
			'orthogVtr': {
				'x': 0.2856571325932299,
				'y': 0.8744735794186235,
				'z': 0.3920407650964305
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
				'x': - 0.6503042422608076,
				'y': - 0.08852215582144912,
				'z': - 0.7544986550195567
			},
			'orthogVtr': {
				'x': 0.10158523404707975,
				'y': - 0.9944007814403506,
				'z': 0.029112301427748934
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.07643639194744441,
				'y': - 0.9970744595997114,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6537374436766337,
				'y': 0.05011594770529814,
				'z': 0.7550600946419697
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
				'x': 0.3769021045609839,
				'y': - 0.6810073315268876,
				'z': - 0.6278326353289776
			},
			'orthogVtr': {
				'x': - 0.6575765292060886,
				'y': 0.2806398898112616,
				'z': - 0.6991669045971765
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.410024074505543,
				'y': - 0.6944630262926081,
				'z': - 0.5912709729374384
			},
			'orthogVtr': {
				'x': - 0.6374498776461546,
				'y': 0.2454604621098098,
				'z': - 0.7303470510858114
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
				'x': 0.14153571387662323,
				'y': - 0.6909444716785953,
				'z': - 0.7089170464548175
			},
			'orthogVtr': {
				'x': 0.5134464781841986,
				'y': 0.6635086358936281,
				'z': - 0.5441773645924833
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.14153571387662323,
				'y': - 0.6909444716785953,
				'z': - 0.7089170464548175
			},
			'orthogVtr': {
				'x': 0.5134464781841986,
				'y': 0.6635086358936281,
				'z': - 0.5441773645924833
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
				'x': 0.2092472878253825,
				'y': - 0.7066842903448232,
				'z': 0.675879343017343
			},
			'orthogVtr': {
				'x': - 0.9440225455766962,
				'y': - 0.32624382768872806,
				'z': - 0.04885077622619857
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9264818772004602,
				'y': 0.3763393830296153,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.2767567979987038,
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
				'x': - 0.30165378042440455,
				'y': - 0.9534175353724439,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.40523689644834854,
				'y': - 0.12821375446314281,
				'z': 0.9051763866359835
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.30165378042440455,
				'y': - 0.9534175353724439,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.40523689644834854,
				'y': - 0.12821375446314281,
				'z': 0.9051763866359835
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
				'x': 0.771898574015836,
				'y': 0.6357456971402317,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3466106794314958,
				'y': - 0.4208416830744453,
				'z': 0.8383038319673275
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.771898574015836,
				'y': 0.6357456971402317,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3466106794314958,
				'y': - 0.4208416830744453,
				'z': 0.8383038319673275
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
				'x': 0.22378151698787077,
				'y': 0.3884659461924232,
				'z': 0.8938769721295167
			},
			'orthogVtr': {
				'x': 0.7704298622142819,
				'y': 0.4912330410396054,
				'z': - 0.40635935672685586
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7939694593840737,
				'y': - 0.60795764454883,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.11512096899466928,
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
				'x': 0.9595384243415946,
				'y': 0.24588106202649945,
				'z': 0.13721703811397087
			},
			'orthogVtr': {
				'x': 0.26827143029592043,
				'y': - 0.6502643907259059,
				'z': - 0.710764842856516
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9929943151633482,
				'y': - 0.11816213460018955,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.08152201024411745,
				'y': 0.6850831952807918,
				'z': 0.7238889261410336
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
				'x': 0.17420782831562645,
				'y': 0.8410244886586471,
				'z': - 0.512181063716743
			},
			'orthogVtr': {
				'x': - 0.9556163031835525,
				'y': 0.26989019855678803,
				'z': 0.11813873967830466
			},
			'minZoom': 1.7
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.15054603911730347,
				'y': 0.8829832894641662,
				'z': - 0.44460814278770455
			},
			'orthogVtr': {
				'x': - 0.9596284575098517,
				'y': - 0.022437030275904435,
				'z': 0.28037439827783983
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
				'x': - 0.6620825392019055,
				'y': 0.3635603950717057,
				'z': - 0.6553400265657995
			},
			'orthogVtr': {
				'x': 0.6438049912073046,
				'y': - 0.17169348045825955,
				'z': - 0.7456785380207025
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9223198893208175,
				'y': - 0.3864272528733383,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.04652071777944585,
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
				'x': 0.5727059604762126,
				'y': - 0.7390217175728322,
				'z': 0.35476017785360303
			},
			'orthogVtr': {
				'x': 0.7987840757075102,
				'y': 0.4058149460522967,
				'z': - 0.4441376250180458
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5727059604762126,
				'y': - 0.7390217175728322,
				'z': 0.35476017785360303
			},
			'orthogVtr': {
				'x': 0.7987840757075102,
				'y': 0.4058149460522967,
				'z': - 0.4441376250180458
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
				'x': - 0.8690302865688022,
				'y': - 0.48132234342244984,
				'z': 0.11452145104069705
			},
			'orthogVtr': {
				'x': 0.37592452292041456,
				'y': - 0.792856333564738,
				'z': - 0.47964527246011707
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.757967933681687,
				'y': 0.6522918146890345,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5674658557279985,
				'y': 0.6593995393091232,
				'z': 0.49312751914875597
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
				'x': 0.7038342324059701,
				'y': 0.41694454407803005,
				'z': - 0.5751300900292583
			},
			'orthogVtr': {
				'x': 0.5330518736896769,
				'y': - 0.8451534701444645,
				'z': 0.03963977621902787
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7637201136703079,
				'y': 0.31049815307228434,
				'z': - 0.5659703922592705
			},
			'orthogVtr': {
				'x': 0.4430107388382231,
				'y': - 0.8897853886597413,
				'z': 0.10965148152963994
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
				'x': - 0.13497265086446242,
				'y': 0.7201094534187984,
				'z': - 0.6806061699804811
			},
			'orthogVtr': {
				'x': 0.47876551808751133,
				'y': - 0.5539883560458708,
				'z': - 0.6810877183270818
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.4338924249289305,
				'y': - 0.9009646849845405,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.24325172431100184,
				'y': - 0.11714674535912059,
				'z': 0.962863042530707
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
				'x': - 0.41945443239468505,
				'y': 0.7907811289114638,
				'z': - 0.4457837876167811
			},
			'orthogVtr': {
				'x': - 0.7215227240079237,
				'y': - 0.5884266566349141,
				'z': - 0.364909616893886
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8345855688926768,
				'y': - 0.11361617210763042,
				'z': - 0.5390345940954964
			},
			'orthogVtr': {
				'x': 0.001997576393770406,
				'y': - 0.9791180161332146,
				'z': 0.20328285754561187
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
				'x': - 0.8955686028675541,
				'y': 0.2794538128181847,
				'z': 0.3462115596845896
			},
			'orthogVtr': {
				'x': 0.3767562636300575,
				'y': 0.8902337981020849,
				'z': 0.2560048877116506
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8818255401332553,
				'y': 0.3104577979295714,
				'z': 0.35496432563486474
			},
			'orthogVtr': {
				'x': 0.4078873881297595,
				'y': 0.8799014743064171,
				'z': 0.24372376600995804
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
				'y': - 0.9924175905103072,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.45135258724679456,
				'y': - 0.05590044741383899,
				'z': 0.8905930507052914
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.12291186291695332,
				'y': - 0.9924175905103072,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.45135258724679456,
				'y': - 0.05590044741383899,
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
				'x': - 0.8289735245629025,
				'y': 0.34761448854380506,
				'z': 0.43814046027294484
			},
			'orthogVtr': {
				'x': 0.2549035166197169,
				'y': - 0.4624710987950347,
				'z': 0.8492023787026362
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8535751983013724,
				'y': 0.520969654437543,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.15356525666996443,
				'y': - 0.25160677459377945,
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
				'x': - 0.9435282193518674,
				'y': - 0.13413947293458067,
				'z': 0.3029209485782179
			},
			'orthogVtr': {
				'x': - 0.2759554172870236,
				'y': 0.8241577390759263,
				'z': - 0.49458328802255563
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9561266798864376,
				'y': - 0.09283340415946839,
				'z': 0.2778555939359558
			},
			'orthogVtr': {
				'x': - 0.22851403688329275,
				'y': 0.8298260878943701,
				'z': - 0.5090874176379012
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
				'x': - 0.0797746766395681,
				'y': - 0.9798380785049536,
				'z': - 0.18317571039516226
			},
			'orthogVtr': {
				'x': 0.5777947906357002,
				'y': 0.10428851238948347,
				'z': - 0.8094918690745668
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.2053295532695423,
				'y': 0.9786928908263971,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5459401008103643,
				'y': 0.11453811309150005,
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
				'y': 0.961774443887866,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7838377449997026,
				'y': 0.22317954215585567,
				'z': 0.5794732793467565
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.27384287298409965,
				'y': 0.961774443887866,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7838377449997026,
				'y': 0.22317954215585567,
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
				'x': - 0.5946941060640152,
				'y': 0.8020416357697229,
				'z': 0.05539074565799687
			},
			'orthogVtr': {
				'x': - 0.7174760576515137,
				'y': - 0.49838051478253365,
				'z': - 0.48666720578023176
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3648331424245158,
				'y': 0.9110254046533217,
				'z': 0.19217047188604283
			},
			'orthogVtr': {
				'x': - 0.857513703260239,
				'y': - 0.24836794297841186,
				'z': - 0.4505370280249815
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
				'x': - 0.11296106055121458,
				'y': 0.9935994156596234,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8376872114959949,
				'y': 0.09523559930634373,
				'z': 0.5377827780069065
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.11296106055121458,
				'y': 0.9935994156596234,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8376872114959949,
				'y': 0.09523559930634373,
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
				'x': - 0.4164233692624618,
				'y': 0.7555101111125936,
				'z': - 0.5057628392228274
			},
			'orthogVtr': {
				'x': - 0.3406110669205921,
				'y': 0.38613474334383957,
				'z': 0.8572537903526602
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5317325767375147,
				'y': 0.8469123135461444,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.08176055413686825,
				'y': - 0.051333236548006915,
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
				'x': - 0.3206018309470776,
				'y': - 0.9047372825171098,
				'z': - 0.28047266465189963
			},
			'orthogVtr': {
				'x': - 0.9429353278072343,
				'y': 0.3329540357896009,
				'z': 0.0038180655416925613
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9472119091922632,
				'y': 0.32060817064502256,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3077371695422945,
				'y': 0.9091855373028541,
				'z': 0.2804986510509767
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
				'x': - 0.804238297213077,
				'y': 0.029482905624232003,
				'z': 0.5935752012776165
			},
			'orthogVtr': {
				'x': 0.552874593385898,
				'y': 0.40350290591613536,
				'z': 0.7290508136650095
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.804238297213077,
				'y': 0.029482905624232003,
				'z': 0.5935752012776165
			},
			'orthogVtr': {
				'x': 0.552874593385898,
				'y': 0.40350290591613536,
				'z': 0.7290508136650095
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
				'x': - 0.09550583819907474,
				'y': - 0.42322682477513707,
				'z': - 0.9009759650848892
			},
			'orthogVtr': {
				'x': - 0.8183799855169627,
				'y': 0.5486542282723034,
				'z': - 0.17097583777884912
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7862246748426392,
				'y': 0.6179407420364726,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.2464100779055884,
				'y': 0.3135149864707188,
				'z': 0.917055301911955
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
				'x': 0.9958406929782105,
				'y': - 0.05946425204098443,
				'z': 0.06903127507067999
			},
			'orthogVtr': {
				'x': 0.075058068470258,
				'y': 0.964918500212338,
				'z': - 0.2515920791787492
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9958406929782105,
				'y': - 0.05946425204098443,
				'z': 0.06903127507067999
			},
			'orthogVtr': {
				'x': 0.075058068470258,
				'y': 0.964918500212338,
				'z': - 0.2515920791787492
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
				'x': - 0.28627725670310744,
				'y': 0.29055538107607665,
				'z': - 0.9130295191406899
			},
			'orthogVtr': {
				'x': 0.9577715477412443,
				'y': 0.06011121240185814,
				'z': - 0.28117664284381927
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.18775109021644704,
				'y': 0.2951509752481853,
				'z': - 0.9368219841210927
			},
			'orthogVtr': {
				'x': 0.981850565763778,
				'y': 0.030359333634494282,
				'z': - 0.18721051618597453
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
				'x': 0.9256623008784434,
				'y': 0.09979114290947472,
				'z': 0.3649534662518597
			},
			'orthogVtr': {
				'x': 0.1278213939886831,
				'y': 0.8253944151340393,
				'z': - 0.5498961271952435
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5445185648441254,
				'y': - 0.5299835192087422,
				'z': 0.6500899952369756
			},
			'orthogVtr': {
				'x': 0.7594001162555073,
				'y': 0.6405869824658934,
				'z': - 0.11384103533596185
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
				'x': - 0.15231013163338034,
				'y': - 0.9883327495341954,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.08650033702069458,
				'y': - 0.013330406914233206,
				'z': 0.9961626332817385
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.15231013163338034,
				'y': - 0.9883327495341954,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.08650033702069458,
				'y': - 0.013330406914233206,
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
				'x': - 0.8265459950932981,
				'y': - 0.34470120435875373,
				'z': - 0.4449750529061763
			},
			'orthogVtr': {
				'x': - 0.2268573383077736,
				'y': - 0.5194881574548252,
				'z': 0.8238129656178659
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5212100354989608,
				'y': 0.03951801917314385,
				'z': - 0.852513005798623
			},
			'orthogVtr': {
				'x': - 0.6804282716378193,
				'y': - 0.6221938541827745,
				'z': 0.3871591080849764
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
				'x': 0.863409664849261,
				'y': 0.2326102784727197,
				'z': 0.44767868945676936
			},
			'orthogVtr': {
				'x': 0.451433230777907,
				'y': - 0.7523809346410857,
				'z': - 0.47971967578787844
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8584061547530325,
				'y': 0.240848817544398,
				'z': 0.4529135906214099
			},
			'orthogVtr': {
				'x': 0.4608764310396064,
				'y': - 0.7497842753419247,
				'z': - 0.47478042900079587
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
				'x': - 0.1589554761546465,
				'y': 0.8802658683276539,
				'z': - 0.44706281175894197
			},
			'orthogVtr': {
				'x': - 0.2616964686075116,
				'y': 0.3990561889261666,
				'z': 0.8787884366547397
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.26033584424081635,
				'y': 0.9655181242231661,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.16117423269435496,
				'y': - 0.04345794127076619,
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
				'x': - 0.14661276377087157,
				'y': - 0.9102560289457582,
				'z': - 0.3872191359777636
			},
			'orthogVtr': {
				'x': 0.9026122945306548,
				'y': 0.03705230537082797,
				'z': - 0.42885682042939877
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.13481690237195731,
				'y': - 0.9096947517428293,
				'z': - 0.39278475210525
			},
			'orthogVtr': {
				'x': 0.904449368164552,
				'y': 0.04893230238754813,
				'z': - 0.4237652300623504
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
				'x': - 0.153818338883999,
				'y': 0.6125891859784798,
				'z': - 0.7752898863297462
			},
			'orthogVtr': {
				'x': 0.7178030262557011,
				'y': 0.6084884277277456,
				'z': 0.3383794450311272
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.11914384389687338,
				'y': 0.6411245735670147,
				'z': - 0.7581319315462124
			},
			'orthogVtr': {
				'x': 0.7243659367614914,
				'y': 0.5783450169447938,
				'z': 0.3752479594012116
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
				'x': - 0.6592641240014157,
				'y': 0.7349262048414962,
				'z': 0.15891597856075138
			},
			'orthogVtr': {
				'x': 0.55253723531486,
				'y': 0.3301675095697612,
				'z': 0.7653051804444504
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.48827757947500683,
				'y': 0.7963186880746316,
				'z': 0.35701757996648575
			},
			'orthogVtr': {
				'x': 0.7081748279816019,
				'y': 0.12248941979338768,
				'z': 0.6953306803614435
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
				'x': - 0.8575410240918797,
				'y': - 0.5013591312122183,
				'z': 0.11516255272257488
			},
			'orthogVtr': {
				'x': 0.15192508031354232,
				'y': - 0.4607186594135969,
				'z': - 0.8744467318481224
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8486782373100012,
				'y': - 0.5242003381954979,
				'z': 0.0704219777634417
			},
			'orthogVtr': {
				'x': 0.1954561013251195,
				'y': - 0.43455341100658457,
				'z': - 0.879181577057508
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
				'x': 0.758081223486479,
				'y': - 0.2628011287337861,
				'z': - 0.5968655002037655
			},
			'orthogVtr': {
				'x': - 0.33988304378998657,
				'y': - 0.9403017005813257,
				'z': - 0.01766998664179789
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.13383686008117862,
				'y': 0.9295745250200709,
				'z': 0.3434805632307608
			},
			'orthogVtr': {
				'x': 0.8199361680901227,
				'y': 0.29853462749502696,
				'z': - 0.48844831501817243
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
				'x': - 0.8628636117787051,
				'y': 0.3019692107689519,
				'z': 0.4053159054562064
			},
			'orthogVtr': {
				'x': - 0.38761672881322135,
				'y': - 0.9099882264445733,
				'z': - 0.14722329732891376
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6589143267019607,
				'y': 0.7522179937138579,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6786842056910974,
				'y': 0.5945015277131438,
				'z': 0.43122579061575406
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
				'x': - 0.11994162020605725,
				'y': 0.9826340397436129,
				'z': - 0.14157807626710375
			},
			'orthogVtr': {
				'x': - 0.9765110239516033,
				'y': - 0.1424822571067303,
				'z': - 0.16163238076190986
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6877447814245748,
				'y': 0.6947323316850122,
				'z': - 0.21060413798111852
			},
			'orthogVtr': {
				'x': - 0.7035388317498378,
				'y': - 0.7093784863981897,
				'z': - 0.042606047170405864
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
				'x': 0.337409059399741,
				'y': - 0.5500266289027402,
				'z': - 0.763954078549797
			},
			'orthogVtr': {
				'x': 0.7261158705600149,
				'y': - 0.3644092060780762,
				'z': 0.5830623234667267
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
				'x': 0.459946931846538,
				'y': - 0.8095304613725868,
				'z': 0.36484140663422926
			},
			'orthogVtr': {
				'x': 0.8859391455941581,
				'y': 0.4459922105697176,
				'z': - 0.1272901347906817
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.459946931846538,
				'y': - 0.8095304613725868,
				'z': 0.36484140663422926
			},
			'orthogVtr': {
				'x': 0.8859391455941581,
				'y': 0.4459922105697176,
				'z': - 0.1272901347906817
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
				'x': - 0.011821741008761419,
				'y': 0.6003943205627552,
				'z': 0.7996167246096779
			},
			'orthogVtr': {
				'x': - 0.0452228052614774,
				'y': - 0.7991753891768277,
				'z': 0.5993943570124336
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.029094519132339014,
				'y': 0.9995766648719137,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.03658366620028259,
				'y': 0.0010648349582386626,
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
				'x': 0.5375771656294356,
				'y': - 0.2585863964343682,
				'z': 0.8025857378329807
			},
			'orthogVtr': {
				'x': 0.6861402681175658,
				'y': - 0.41910295180723944,
				'z': - 0.5946126875992588
			},
			'minZoom': 1.4
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8288693878286527,
				'y': - 0.48236034571284325,
				'z': - 0.28337966547432536
			},
			'orthogVtr': {
				'x': - 0.2697280379552281,
				'y': 0.09921041033197983,
				'z': - 0.957812131904051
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
				'x': - 0.24598101486239068,
				'y': 0.5708364470041066,
				'z': - 0.7833511926964791
			},
			'orthogVtr': {
				'x': - 0.8879763522969988,
				'y': 0.19128008664662757,
				'z': 0.41822234064403513
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.23169871521164923,
				'y': 0.5676931882901533,
				'z': - 0.7899621189261115
			},
			'orthogVtr': {
				'x': - 0.8918096025950193,
				'y': 0.20041647822665248,
				'z': 0.4055969279648697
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
				'x': - 0.25823391567597637,
				'y': 0.46419311802847146,
				'z': - 0.8472543856302299
			},
			'orthogVtr': {
				'x': - 0.28565713259316217,
				'y': - 0.8744735794187415,
				'z': - 0.3920407650962162
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.25823391567597637,
				'y': 0.46419311802847146,
				'z': - 0.8472543856302299
			},
			'orthogVtr': {
				'x': - 0.28565713259316217,
				'y': - 0.8744735794187415,
				'z': - 0.3920407650962162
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
				'x': 0.47859445590162164,
				'y': - 0.7583631189841327,
				'z': 0.44252991598861297
			},
			'orthogVtr': {
				'x': 0.6356962929524159,
				'y': - 0.048385497481264694,
				'z': - 0.7704213566354754
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7316317294553623,
				'y': 0.6817000898152762,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.31285370790094347,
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
				'x': 0.9448760499135667,
				'y': 0.3274282368699056,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2641568528470538,
				'y': 0.7622906505002905,
				'z': 0.5908757240349141
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9448760499135667,
				'y': 0.3274282368699056,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.2641568528470538,
				'y': 0.7622906505002905,
				'z': 0.5908757240349141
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
				'x': - 0.925829065896884,
				'y': - 0.1349440117964427,
				'z': - 0.3530306706516939
			},
			'orthogVtr': {
				'x': - 0.37343403647618234,
				'y': 0.47047128923517123,
				'z': 0.7995022116332768
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.925829065896884,
				'y': - 0.1349440117964427,
				'z': - 0.3530306706516939
			},
			'orthogVtr': {
				'x': - 0.37343403647618234,
				'y': 0.47047128923517123,
				'z': 0.7995022116332768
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
				'x': - 0.4407738755898246,
				'y': 0.8612912310626171,
				'z': 0.25277619724208106
			},
			'orthogVtr': {
				'x': 0.7375995641605706,
				'y': 0.18705690135213293,
				'z': 0.6488116819283349
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.4407738755898246,
				'y': 0.8612912310626171,
				'z': 0.25277619724208106
			},
			'orthogVtr': {
				'x': 0.7375995641605706,
				'y': 0.18705690135213293,
				'z': 0.6488116819283349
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
				'x': 0.6512228923243187,
				'y': - 0.1401518250309038,
				'z': 0.7458325619421934
			},
			'orthogVtr': {
				'x': 0.695803993871167,
				'y': - 0.28203721055487097,
				'z': - 0.6605390328931064
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.48677266508489675,
				'y': - 0.0763768563868203,
				'z': 0.8701832843341765
			},
			'orthogVtr': {
				'x': 0.8193209541446291,
				'y': - 0.3055390286126025,
				'z': - 0.4851382030865041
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
				'x': - 0.7296813978141029,
				'y': - 0.27603118541553917,
				'z': - 0.625597188582357
			},
			'orthogVtr': {
				'x': - 0.6833882071464358,
				'y': 0.325639129899014,
				'z': 0.6534062407199625
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.4578970012633926,
				'y': - 0.38869130566573823,
				'z': - 0.7995307405809088
			},
			'orthogVtr': {
				'x': - 0.888698329140297,
				'y': - 0.17650248480732036,
				'z': - 0.4231573615572419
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
				'x': - 0.4926382424050476,
				'y': 0.4609458258478254,
				'z': 0.7381304137844015
			},
			'orthogVtr': {
				'x': - 0.04630760150123542,
				'y': - 0.8608810896994701,
				'z': 0.5066945385940684
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.24062795373952842,
				'y': 0.9706174261155253,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4323598266673941,
				'y': - 0.1071872991055998,
				'z': 0.8953076919107685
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
				'x': - 0.5643083057616886,
				'y': - 0.2370101874859746,
				'z': - 0.7908111703031488
			},
			'orthogVtr': {
				'x': 0.5060282210103362,
				'y': - 0.8561635762629889,
				'z': - 0.10449579044958707
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5755912388654469,
				'y': - 0.8177375653235822,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4931563141153653,
				'y': 0.34712414573208145,
				'z': 0.7976851993724843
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
				'x': 0.5693992486980753,
				'y': - 0.7665024515394167,
				'z': 0.2970833003824545
			},
			'orthogVtr': {
				'x': 0.5449057771021675,
				'y': 0.622509057375442,
				'z': 0.5617474232840074
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5744065404784047,
				'y': - 0.7607216312248645,
				'z': 0.3022577146115748
			},
			'orthogVtr': {
				'x': 0.5396248109500531,
				'y': 0.6295602707580732,
				'z': 0.5589802580504443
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
				'x': 0.7569330260882798,
				'y': 0.2566493361711884,
				'z': - 0.600985450955119
			},
			'orthogVtr': {
				'x': - 0.5511144045756858,
				'y': 0.7449092415175952,
				'z': - 0.376009487873469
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
				'x': 0.12603004366747134,
				'y': - 0.9259163662595408,
				'z': - 0.35608329192185273
			},
			'orthogVtr': {
				'x': 0.4450250103997027,
				'y': - 0.26803124139326007,
				'z': 0.8544659114066122
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.287519060714302,
				'y': - 0.9577749160037371,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.36230321764241313,
				'y': 0.10876154625656274,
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
				'x': - 0.629001419121268,
				'y': - 0.46526145857656165,
				'z': - 0.622807345739147
			},
			'orthogVtr': {
				'x': - 0.750122184543689,
				'y': 0.5736084946572848,
				'z': 0.3290744643882408
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.629001419121268,
				'y': - 0.46526145857656165,
				'z': - 0.622807345739147
			},
			'orthogVtr': {
				'x': - 0.750122184543689,
				'y': 0.5736084946572848,
				'z': 0.3290744643882408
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
				'x': - 0.8054271886381434,
				'y': - 0.12632902959163544,
				'z': - 0.5790751420022209
			},
			'orthogVtr': {
				'x': 0.33381464026706587,
				'y': - 0.9040104655081775,
				'z': - 0.26708213005563997
			},
			'minZoom': 3.3
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7836205638636664,
				'y': - 0.1811074433187283,
				'z': - 0.5942549165674132
			},
			'orthogVtr': {
				'x': 0.3822093433501641,
				'y': - 0.8946474386262053,
				'z': - 0.2313481757339073
			},
			'minZoom': 2.2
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
				'x': 0.16293803729006126,
				'y': 0.0930486518716154,
				'z': - 0.9822388428426854
			},
			'orthogVtr': {
				'x': 0.6795693705554745,
				'y': - 0.7323290037562958,
				'z': 0.04335551706700863
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6860933410670835,
				'y': - 0.7275135238216583,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.13281287865454783,
				'y': - 0.12525132340381537,
				'z': 0.9831952223485859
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
				'x': 0.7658609005658782,
				'y': - 0.31305297535206306,
				'z': - 0.5616537328351363
			},
			'orthogVtr': {
				'x': - 0.5090525096722964,
				'y': 0.2384568949646323,
				'z': - 0.8270452536833537
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.861424656575136,
				'y': - 0.37672253827060787,
				'z': 0.34062837551114167
			},
			'orthogVtr': {
				'x': 0.321908275233257,
				'y': - 0.11377163658796266,
				'z': - 0.9399101430692436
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
				'x': - 0.498004745729354,
				'y': - 0.6080742977139195,
				'z': 0.6182531210521827
			},
			'orthogVtr': {
				'x': - 0.6097664654860337,
				'y': 0.7524781263504248,
				'z': 0.2489207241931125
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.12261447440657908,
				'y': - 0.904529622566747,
				'z': 0.40840158247153824
			},
			'orthogVtr': {
				'x': - 0.7776821714982847,
				'y': 0.343225646004754,
				'z': 0.5266940250831899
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
				'x': - 0.08377434412753858,
				'y': - 0.9752361293212101,
				'z': 0.20468598225717546
			},
			'orthogVtr': {
				'x': - 0.37451115919644384,
				'y': 0.22116283467610395,
				'z': 0.9004601002794994
			},
			'minZoom': 0.6
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.30432870440648757,
				'y': 0.6068810382222737,
				'z': - 0.7342202974043444
			},
			'orthogVtr': {
				'x': 0.23379646868789972,
				'y': - 0.7947917417925534,
				'z': - 0.5600404435462023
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
				'x': - 0.10690826890887278,
				'y': - 0.6395340916514987,
				'z': - 0.761292826482951
			},
			'orthogVtr': {
				'x': - 0.9940171365986641,
				'y': 0.05151879676954181,
				'z': 0.09631067296832413
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9995748773255911,
				'y': - 0.02915586766895597,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.01869519811151238,
				'y': 0.6409430366152356,
				'z': 0.7673607452704445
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
				'x': - 0.757547279148245,
				'y': - 0.5758559141636285,
				'z': - 0.3074281801947616
			},
			'orthogVtr': {
				'x': - 0.38288200967296293,
				'y': 0.7734048937773647,
				'z': - 0.5052189989994603
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8467092776566351,
				'y': - 0.09788589185159191,
				'z': - 0.5229739489750879
			},
			'orthogVtr': {
				'x': 0.05966500319530041,
				'y': 0.9592619641017897,
				'z': - 0.27614592450601483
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
				'x': - 0.3059964466691746,
				'y': - 0.8605080197568626,
				'z': - 0.40729856685233
			},
			'orthogVtr': {
				'x': 0.8621098655784668,
				'y': - 0.4319566181635923,
				'z': 0.26491519340526803
			},
			'minZoom': 1.6
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8399158086760787,
				'y': - 0.4880799109084843,
				'z': 0.23731716099678615
			},
			'orthogVtr': {
				'x': 0.3625033517609065,
				'y': 0.8299629947225181,
				'z': 0.4239725785393885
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
				'x': 0.7269962292290232,
				'y': 0.08906162459455688,
				'z': - 0.6808410311602554
			},
			'orthogVtr': {
				'x': 0.5823275487293813,
				'y': 0.4454200406164561,
				'z': 0.6800703003425929
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9231541750978041,
				'y': 0.38378791323120237,
				'z': 0.02220825650815386
			},
			'orthogVtr': {
				'x': - 0.12415820682452366,
				'y': 0.24297700141335668,
				'z': 0.9620534893977009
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
				'x': - 0.8200027976539526,
				'y': - 0.10689536173066078,
				'z': - 0.5622888879216466
			},
			'orthogVtr': {
				'x': 0.19922004979364086,
				'y': 0.8676693895715619,
				'z': - 0.45547909080520066
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8200027976539526,
				'y': - 0.10689536173066078,
				'z': - 0.5622888879216466
			},
			'orthogVtr': {
				'x': 0.19922004979364086,
				'y': 0.8676693895715619,
				'z': - 0.45547909080520066
			},
			'minZoom': 0.5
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
				'x': 0.3360357710427847,
				'y': - 0.8657987805492035,
				'z': - 0.37077275004939797
			},
			'orthogVtr': {
				'x': - 0.7991847640362015,
				'y': - 0.05380370779048668,
				'z': - 0.5986725932931929
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.3360357710427847,
				'y': - 0.8657987805492035,
				'z': - 0.37077275004939797
			},
			'orthogVtr': {
				'x': - 0.7991847640362015,
				'y': - 0.05380370779048668,
				'z': - 0.5986725932931929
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
				'x': 0.46597968132546286,
				'y': - 0.1835786926745773,
				'z': - 0.8655413336101943
			},
			'orthogVtr': {
				'x': - 0.8062725333172294,
				'y': - 0.4909865902572521,
				'z': - 0.329934493810173
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.46597968132546286,
				'y': - 0.1835786926745773,
				'z': - 0.8655413336101943
			},
			'orthogVtr': {
				'x': - 0.8062725333172294,
				'y': - 0.4909865902572521,
				'z': - 0.329934493810173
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
				'x': 0.295644467771157,
				'y': - 0.1148980361506564,
				'z': 0.948363216265283
			},
			'orthogVtr': {
				'x': - 0.8803247730431905,
				'y': - 0.41828334226154035,
				'z': 0.22375732290356543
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
				'x': 0.0855901214599406,
				'y': - 0.20788025781798136,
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
				'x': - 0.11116463346103589,
				'y': - 0.9845284887927288,
				'z': - 0.13544769847797056
			},
			'orthogVtr': {
				'x': 0.9504330385666545,
				'y': - 0.14514459081240674,
				'z': 0.27497288404287334
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.20611153014942418,
				'y': - 0.9649591397352176,
				'z': - 0.1623942603078442
			},
			'orthogVtr': {
				'x': 0.9344509477072798,
				'y': - 0.24334575428403135,
				'z': 0.2599697486264562
			},
			'minZoom': 0.5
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
				'x': - 0.587693310571721,
				'y': 0.8090661876889309,
				'z': - 0.005336351539269752
			},
			'orthogVtr': {
				'x': 0.6847604413965618,
				'y': 0.49386481219793926,
				'z': - 0.5359110795375297
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.786143606968643,
				'y': - 0.326760637307451,
				'z': 0.524600529096912
			},
			'orthogVtr': {
				'x': - 0.4430107432271758,
				'y': 0.8897853868744048,
				'z': - 0.10965147828493232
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
				'x': 0.14912203796531004,
				'y': 0.742130146009383,
				'z': 0.6534565511012682
			},
			'orthogVtr': {
				'x': 0.383768473863674,
				'y': 0.5656076980307743,
				'z': - 0.729938141486438
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.36707697507191783,
				'y': - 0.9301905688470781,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.18646747199077762,
				'y': 0.07358483074336024,
				'z': 0.9797015640356197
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
				'x': - 0.5820311002939839,
				'y': 0.7925379802624725,
				'z': - 0.18199820914518705
			},
			'orthogVtr': {
				'x': - 0.5994371133844143,
				'y': - 0.2669337713029713,
				'z': 0.7546002311391999
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7063523634080109,
				'y': 0.7078603949282071,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.44626381583092967,
				'y': - 0.44531309178220774,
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
				'x': 0.81443149342344,
				'y': - 0.5722852169809954,
				'z': 0.09586956214086007
			},
			'orthogVtr': {
				'x': - 0.022087906904163707,
				'y': 0.13452289425449926,
				'z': 0.9906642798092531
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
				'x': 0.7399640485139226,
				'y': 0.6726464204222642,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.02573601530558979,
				'y': 0.028311644126769463,
				'z': 0.999267786092912
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7399640485139226,
				'y': 0.6726464204222642,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.02573601530558979,
				'y': 0.028311644126769463,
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
				'x': - 0.6160770342210715,
				'y': - 0.34938689989254534,
				'z': 0.7059588388063748
			},
			'orthogVtr': {
				'x': 0.010680881481918203,
				'y': 0.8924562266638376,
				'z': 0.45100754124483783
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6139962552878254,
				'y': - 0.2891454799881605,
				'z': 0.7344409369683473
			},
			'orthogVtr': {
				'x': 0.05170678694707087,
				'y': 0.9137528187261558,
				'z': 0.40296674112588415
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
				'x': 0.49171444582388574,
				'y': 0.004084256668971831,
				'z': 0.8707469337388283
			},
			'orthogVtr': {
				'x': 0.680428269824161,
				'y': 0.6221938541768713,
				'z': - 0.38715911128195013
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.49171444582388574,
				'y': 0.004084256668971831,
				'z': 0.8707469337388283
			},
			'orthogVtr': {
				'x': 0.680428269824161,
				'y': 0.6221938541768713,
				'z': - 0.38715911128195013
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
				'x': - 0.7958539395074242,
				'y': 0.17794312873300133,
				'z': 0.5787510258368652
			},
			'orthogVtr': {
				'x': 0.4684767704591479,
				'y': - 0.4245922417287515,
				'z': 0.7747586358369428
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3906852948015067,
				'y': 0.4057500298725908,
				'z': - 0.8262759307182146
			},
			'orthogVtr': {
				'x': - 0.8367908806357656,
				'y': 0.21750687818532938,
				'z': 0.5024657003486833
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
				'x': 0.9817386507965576,
				'y': - 0.1610126422548574,
				'z': 0.10131214421906155
			},
			'orthogVtr': {
				'x': 0.05109200917801733,
				'y': 0.7361640568033374,
				'z': 0.6748719049338222
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9740172670094585,
				'y': - 0.22206490580141675,
				'z': 0.04446955339142912
			},
			'orthogVtr': {
				'x': 0.1330846927227818,
				'y': 0.7201039974242929,
				'z': 0.6809836249546951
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
				'x': - 0.333901356191288,
				'y': - 0.8234057653949867,
				'z': 0.4588167715416635
			},
			'orthogVtr': {
				'x': - 0.9425894323994004,
				'y': 0.2886134045120245,
				'z': - 0.16801031118641194
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5584158409710698,
				'y': 0.7221855125139597,
				'z': - 0.4081909284483456
			},
			'orthogVtr': {
				'x': 0.82954005466281,
				'y': 0.48963541259254784,
				'z': - 0.26855252827956694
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
				'x': - 0.09040368155847277,
				'y': 0.9812416169197159,
				'z': 0.17027055994932214
			},
			'orthogVtr': {
				'x': 0.16816516215755298,
				'y': 0.18355611312815948,
				'z': - 0.9685182659969848
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.059920421576281135,
				'y': - 0.998203157217067,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.18127848874293545,
				'y': - 0.010881836417419523,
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
				'x': 0.7316851610487887,
				'y': 0.6154203050298178,
				'z': 0.2930779303496161
			},
			'orthogVtr': {
				'x': - 0.33017673024643984,
				'y': 0.6961358615999981,
				'z': - 0.6374779909912169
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
				'x': 0.42240893337426555,
				'y': - 0.8396337689336192,
				'z': 0.3414466679760411
			},
			'orthogVtr': {
				'x': - 0.7356761728341008,
				'y': - 0.5376424463433404,
				'z': - 0.4119722910756477
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5123448041172478,
				'y': - 0.7646250658797791,
				'z': 0.3909620318169048
			},
			'orthogVtr': {
				'x': - 0.6761298247853541,
				'y': - 0.6398380847308712,
				'z': - 0.36531587067037835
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
				'x': - 0.5765794122600436,
				'y': 0.7904962224361514,
				'z': - 0.20657178818037453
			},
			'orthogVtr': {
				'x': - 0.8169554449434846,
				'y': - 0.5614495714517044,
				'z': 0.13175044475784853
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9594989187149969,
				'y': 0.27014451035124853,
				'z': - 0.07989848879569623
			},
			'orthogVtr': {
				'x': - 0.2814637501521214,
				'y': - 0.9311991422333957,
				'z': 0.2316167413079038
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
				'x': 0.9168129797630952,
				'y': 0.2853671701160679,
				'z': 0.2793197779568456
			},
			'orthogVtr': {
				'x': - 0.28579811433530145,
				'y': 0.9574503694884103,
				'z': - 0.04010271572964063
			},
			'minZoom': 1.6
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2110816041083277,
				'y': - 0.9718145382064879,
				'z': - 0.10498123516879607
			},
			'orthogVtr': {
				'x': 0.9368410529149301,
				'y': - 0.23178035970301117,
				'z': 0.26192881939410145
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
				'x': 0.41148592539104123,
				'y': - 0.9045707626113397,
				'z': - 0.11149470226794535
			},
			'orthogVtr': {
				'x': - 0.7732871221777309,
				'y': - 0.41124911868223785,
				'z': 0.48259837241454295
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.41148592539104123,
				'y': - 0.9045707626113397,
				'z': - 0.11149470226794535
			},
			'orthogVtr': {
				'x': - 0.7732871221777309,
				'y': - 0.41124911868223785,
				'z': 0.48259837241454295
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
				'x': 0.7020736359729486,
				'y': - 0.6604379991529985,
				'z': 0.26629731306663146
			},
			'orthogVtr': {
				'x': 0.6151429762637624,
				'y': 0.37408667765183623,
				'z': - 0.6940160490628235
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
				'x': 0.8328611445700732,
				'y': - 0.28609395411464816,
				'z': - 0.47380646184330694
			},
			'orthogVtr': {
				'x': 0.1871762797559509,
				'y': - 0.660022021482232,
				'z': 0.7275547893150247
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
				'x': 0.8493169112521463,
				'y': - 0.3953645745168236,
				'z': 0.3497822715322276
			},
			'orthogVtr': {
				'x': 0.15752092486441113,
				'y': 0.8222393462989377,
				'z': 0.5469091475078435
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8499427040266259,
				'y': - 0.3920590711212133,
				'z': 0.351975971656417
			},
			'orthogVtr': {
				'x': 0.15410858957544504,
				'y': 0.8238205958438675,
				'z': 0.5454999252818667
			},
			'minZoom': 0.5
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
				'x': - 0.4196860377195623,
				'y': - 0.5307067205188393,
				'z': - 0.7363518225273794
			},
			'orthogVtr': {
				'x': 0.9076659881725432,
				'y': - 0.2431815210619463,
				'z': - 0.34206023114176753
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9999953856987365,
				'y': 0.0030378580011771617,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0017733931374437802,
				'y': 0.5837616352661656,
				'z': 0.8119231541643289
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
				'x': 0.8090929496638973,
				'y': 0.12104767821890536,
				'z': 0.5750791757679863
			},
			'orthogVtr': {
				'x': - 0.001997575919253425,
				'y': 0.9791180162042064,
				'z': - 0.20328285720834
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8090929496638973,
				'y': 0.12104767821890536,
				'z': 0.5750791757679863
			},
			'orthogVtr': {
				'x': - 0.001997575919253425,
				'y': 0.9791180162042064,
				'z': - 0.20328285720834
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
				'x': - 0.6146974863321465,
				'y': 0.7199981056335566,
				'z': - 0.32210204622298
			},
			'orthogVtr': {
				'x': - 0.5045451805695866,
				'y': - 0.6728115253495108,
				'z': - 0.5410719103047837
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.58414373431616,
				'y': 0.7581071733272072,
				'z': - 0.289913110101981
			},
			'orthogVtr': {
				'x': - 0.5396248109550076,
				'y': - 0.6295602707516391,
				'z': - 0.5589802580529076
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
				'x': 0.8963445699071018,
				'y': 0.25318528995636697,
				'z': - 0.36395552056228414
			},
			'orthogVtr': {
				'x': 0.4431140806120967,
				'y': - 0.48435452428510883,
				'z': 0.7543544302036294
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8974035100909743,
				'y': 0.2520242568288801,
				'z': - 0.362147365096378
			},
			'orthogVtr': {
				'x': 0.44096555025880363,
				'y': - 0.4849596583382935,
				'z': 0.755224147700109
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
				'x': 0.7664110386489537,
				'y': 0.061962001430055494,
				'z': - 0.6393550110977578
			},
			'orthogVtr': {
				'x': - 0.6160970695252611,
				'y': - 0.2107415344238846,
				'z': - 0.7589548119559244
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9830824522335415,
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
				'x': - 0.434059997401778,
				'y': 0.7350899054981822,
				'z': - 0.5208020252363098
			},
			'orthogVtr': {
				'x': 0.5060992521502343,
				'y': 0.6772253357767762,
				'z': 0.5340687142634419
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.09250498221885611,
				'y': 0.9941299094668422,
				'z': 0.0561119538791602
			},
			'orthogVtr': {
				'x': 0.6602933913315711,
				'y': - 0.1034265327986093,
				'z': 0.7438518600347188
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
				'x': - 0.27943317433156956,
				'y': 0.5960981499671463,
				'z': - 0.7527178068099148
			},
			'orthogVtr': {
				'x': - 0.41005030964521877,
				'y': - 0.7829483913973451,
				'z': - 0.46781466412263134
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.20076697568811286,
				'y': - 0.979639026107601,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.45378053817920155,
				'y': - 0.09299766939496742,
				'z': 0.8862475143304485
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
				'x': 0.6718898657500847,
				'y': - 0.7331445700752243,
				'z': 0.10518102334331879
			},
			'orthogVtr': {
				'x': - 0.4442930425784958,
				'y': - 0.28533722380672377,
				'z': 0.8492269196313873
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
				'x': - 0.05046914028462568,
				'y': - 0.9408662049283547,
				'z': 0.3349979855202804
			},
			'orthogVtr': {
				'x': - 0.9197569161431061,
				'y': - 0.08693835847207597,
				'z': - 0.3827387320785606
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6819262929076979,
				'y': - 0.7307904440114643,
				'z': - 0.03036211426583241
			},
			'orthogVtr': {
				'x': - 0.6192547536800266,
				'y': 0.5989430863543136,
				'z': - 0.5077309615860143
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
				'x': - 0.1732214549663486,
				'y': - 0.4472492695222918,
				'z': 0.8774750244030413
			},
			'orthogVtr': {
				'x': 0.8539902438010061,
				'y': - 0.5120200124197339,
				'z': - 0.09239139772940841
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
				'x': - 0.37279523997160824,
				'y': - 0.9275619391035793,
				'z': 0.025545218357236672
			},
			'orthogVtr': {
				'x': - 0.9266228735091391,
				'y': 0.37068401170201337,
				'z': - 0.06295564913625855
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5080615771630016,
				'y': - 0.8588270747287401,
				'z': 0.06549419457874488
			},
			'orthogVtr': {
				'x': - 0.8599300404489114,
				'y': - 0.5100919947597351,
				'z': - 0.018068824410240318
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
				'x': 0.333516278762869,
				'y': 0.036100410740735916,
				'z': - 0.942052892434665
			},
			'orthogVtr': {
				'x': 0.7342024151391019,
				'y': - 0.6367674984262591,
				'z': 0.23552912039039656
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7931728563693015,
				'y': - 0.6089965680682967,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1454754773660679,
				'y': - 0.18947101833452612,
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
				'x': - 0.4983587276821833,
				'y': 0.8040989689676312,
				'z': - 0.3241348895879431
			},
			'orthogVtr': {
				'x': - 0.8663689385712958,
				'y': - 0.475827242770115,
				'z': 0.15163540917818766
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.701705747340357,
				'y': 0.6572100714838942,
				'z': - 0.27510719018165614
			},
			'orthogVtr': {
				'x': - 0.7117342223946166,
				'y': - 0.6641247162974377,
				'z': 0.22885095122192203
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
				'x': 0.42062365623431563,
				'y': 0.436662807614204,
				'z': - 0.795236651734914
			},
			'orthogVtr': {
				'x': - 0.9057002084617813,
				'y': 0.1511398325582011,
				'z': - 0.3960604542321342
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9982354919986164,
				'y': - 0.05937931049010622,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.027258582243370445,
				'y': - 0.4582485723108802,
				'z': 0.888405997092051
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
				'x': - 0.269013134431667,
				'y': - 0.9150319096574184,
				'z': - 0.3005803350386511
			},
			'orthogVtr': {
				'x': - 0.92658614458834,
				'y': 0.16071924813840757,
				'z': 0.3400109409044667
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2508086356745781,
				'y': - 0.9180049640353646,
				'z': - 0.30718384442787006
			},
			'orthogVtr': {
				'x': - 0.9316785809016388,
				'y': 0.14276189414513318,
				'z': 0.3340569763815788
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
				'x': - 0.8977436027016047,
				'y': 0.4020632849998925,
				'z': - 0.18000427401436458
			},
			'orthogVtr': {
				'x': 0.371210893538502,
				'y': 0.47044739105168215,
				'z': - 0.8005508883081779
			},
			'minZoom': 1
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
				'x': 0.8840401027872553,
				'y': - 0.45134541107025616,
				'z': - 0.12149245478514549
			},
			'orthogVtr': {
				'x': 0.1475843900427976,
				'y': 0.5161694220366552,
				'z': - 0.8436752785106606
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
				'x': - 0.6171213429263285,
				'y': - 0.7257231685416432,
				'z': 0.3041169688568572
			},
			'orthogVtr': {
				'x': - 0.29848775195220034,
				'y': 0.5735094833455933,
				'z': 0.7628839587035452
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.46272028593992076,
				'y': - 0.8865043355673327,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5057901016630826,
				'y': 0.26400247700689017,
				'z': 0.8212667442395772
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
				'x': 0.5345444061068201,
				'y': - 0.1746011244530928,
				'z': - 0.8269079303281731
			},
			'orthogVtr': {
				'x': 0.2809626068493505,
				'y': - 0.886063273290664,
				'z': 0.3687165432657602
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.47429970714328074,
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
				'x': 0.30781078444978405,
				'y': 0.5315313121584676,
				'z': 0.7891305248002428
			},
			'orthogVtr': {
				'x': - 0.8609329571762896,
				'y': 0.5086728972675526,
				'z': - 0.006806381793842353
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.30781078444978405,
				'y': 0.5315313121584676,
				'z': 0.7891305248002428
			},
			'orthogVtr': {
				'x': - 0.8609329571762896,
				'y': 0.5086728972675526,
				'z': - 0.006806381793842353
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
				'x': - 0.0073844329538559905,
				'y': - 0.9989718755159509,
				'z': 0.04472876119560275
			},
			'orthogVtr': {
				'x': 0.9960314704563586,
				'y': - 0.003380538295830607,
				'z': 0.08893751638861075
			},
			'minZoom': 1.3
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.3083932094492122,
				'y': - 0.9486362576072154,
				'z': 0.07058951139221316
			},
			'orthogVtr': {
				'x': 0.947115013266668,
				'y': 0.3131221596501969,
				'z': 0.07019732744824604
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
				'x': - 0.5825285383829468,
				'y': 0.7889644302707318,
				'z': 0.19543702243179803
			},
			'orthogVtr': {
				'x': 0.5262936942536445,
				'y': 0.549356715414112,
				'z': - 0.6490162914891039
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.10740107438966234,
				'y': 0.8980277439543627,
				'z': - 0.42662768347610047
			},
			'orthogVtr': {
				'x': 0.7776821714953143,
				'y': - 0.3432256460278569,
				'z': - 0.5266940250725206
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
				'x': - 0.12292969985031829,
				'y': - 0.4765823514899274,
				'z': - 0.8704927059677422
			},
			'orthogVtr': {
				'x': - 0.9807426117063713,
				'y': 0.19247573504661147,
				'z': 0.03312130736599597
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.12292969985031829,
				'y': - 0.4765823514899274,
				'z': - 0.8704927059677422
			},
			'orthogVtr': {
				'x': - 0.9807426117063713,
				'y': 0.19247573504661147,
				'z': 0.03312130736599597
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
				'x': - 0.24647685025195903,
				'y': 0.5032111834738404,
				'z': 0.8282678715951322
			},
			'orthogVtr': {
				'x': - 0.8784589571507081,
				'y': 0.24496989870906166,
				'z': - 0.41024335378914134
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.002355338155891895,
				'y': 0.41736241574577004,
				'z': 0.9087370721529009
			},
			'orthogVtr': {
				'x': - 0.9123789944374037,
				'y': 0.3728811611888244,
				'z': - 0.16889111918590172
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
				'x': - 0.4186637634491351,
				'y': 0.3991499707301789,
				'z': - 0.8157205122103428
			},
			'orthogVtr': {
				'x': - 0.875862668851695,
				'y': 0.0598781533758152,
				'z': 0.47883106839499123
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9672827286437747,
				'y': 0.25370085310746177,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.0823339807179324,
				'y': - 0.3139139524107624,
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
				'x': 0.7561372302910897,
				'y': 0.4359218668695353,
				'z': 0.4880866879486665
			},
			'orthogVtr': {
				'x': - 0.5270297099061838,
				'y': 0.8477755318042214,
				'z': 0.05929867241577588
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6331669352889171,
				'y': 0.5992090915837635,
				'z': 0.489947034504957
			},
			'orthogVtr': {
				'x': - 0.6697786635993395,
				'y': 0.7414173527132424,
				'z': - 0.04119284989862754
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
				'x': 0.928380074792422,
				'y': 0.32067630667976554,
				'z': - 0.18782210482965403
			},
			'orthogVtr': {
				'x': - 0.17616115842676078,
				'y': 0.8247411683041902,
				'z': 0.5373725444847186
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
				'x': - 0.4726115489529305,
				'y': 0.6727495292957769,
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
				'x': - 0.7265924593553144,
				'y': - 0.37944763117934455,
				'z': 0.5727852068623804
			},
			'orthogVtr': {
				'x': - 0.18363806705451236,
				'y': 0.9105879562392337,
				'z': 0.37027913022547965
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.24024239685098164,
				'y': - 0.9707129291172006,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7098895212769499,
				'y': 0.1756910359132337,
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
				'x': - 0.964408405341875,
				'y': 0.011286519900486597,
				'z': 0.26417615746784906
			},
			'orthogVtr': {
				'x': 0.24547007571414572,
				'y': - 0.3331678377974211,
				'z': 0.9103535762473189
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9946095570893286,
				'y': 0.10369102635507799,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.033029673200563735,
				'y': - 0.31682229203056916,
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
				'x': 0.304301739002454,
				'y': 0.9525756933913874,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6011182780916594,
				'y': - 0.19202813869647556,
				'z': 0.7757460987287566
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.304301739002454,
				'y': 0.9525756933913874,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6011182780916594,
				'y': - 0.19202813869647556,
				'z': 0.7757460987287566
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
				'x': 0.8667832001510271,
				'y': - 0.4985445764868975,
				'z': - 0.011840151664760499
			},
			'orthogVtr': {
				'x': 0.06267074274750789,
				'y': 0.1324541430106522,
				'z': - 0.9892058825152575
			},
			'minZoom': 1.9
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
				'x': 0.8905612164576351,
				'y': 0.4548634077846856,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.12411444762221038,
				'y': 0.24299935225109245,
				'z': 0.962053490559118
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8905612164576351,
				'y': 0.4548634077846856,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.12411444762221038,
				'y': 0.24299935225109245,
				'z': 0.962053490559118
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
				'x': 0.2762089266572608,
				'y': 0.6761206272487892,
				'z': 0.6830589478540984
			},
			'orthogVtr': {
				'x': - 0.5414491777062167,
				'y': - 0.4777244679366572,
				'z': 0.6918179823449948
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.3747798577339949,
				'y': 0.1485703368006092,
				'z': - 0.9151321834903636
			},
			'orthogVtr': {
				'x': 0.4785380250730145,
				'y': 0.8144241062736368,
				'z': 0.32819922863956763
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
				'x': - 0.523327737963202,
				'y': 0.7065148966873069,
				'z': 0.4764082067274266
			},
			'orthogVtr': {
				'x': - 0.7062495269180482,
				'y': - 0.04679026906702494,
				'z': - 0.7064150879254127
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.523327737963202,
				'y': 0.7065148966873069,
				'z': 0.4764082067274266
			},
			'orthogVtr': {
				'x': - 0.7062495269180482,
				'y': - 0.04679026906702494,
				'z': - 0.7064150879254127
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
				'x': - 0.8998776850332457,
				'y': 0.37624967804146414,
				'z': - 0.2205818028598493
			},
			'orthogVtr': {
				'x': 0.3887061233694672,
				'y': 0.4624900813983217,
				'z': - 0.7968754446356436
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
				'x': 0.2124973793399303,
				'y': - 0.6683230724081389,
				'z': 0.7128738560647371
			},
			'orthogVtr': {
				'x': - 0.9009550223682512,
				'y': 0.14844563268144298,
				'z': 0.40773023165719574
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
				'x': - 0.6381979839329567,
				'y': - 0.7698722837613454,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5023914386717763,
				'y': - 0.416465445072311,
				'z': 0.7577330502294493
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6381979839329567,
				'y': - 0.7698722837613454,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5023914386717763,
				'y': - 0.416465445072311,
				'z': 0.7577330502294493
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
				'x': - 0.4653526738800725,
				'y': 0.7265438800230081,
				'z': - 0.5055500759705015
			},
			'orthogVtr': {
				'x': 0.6692859550302669,
				'y': 0.662601322113822,
				'z': 0.3361782240601531
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.29963704134521474,
				'y': 0.9540532707631613,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7580992310654296,
				'y': - 0.23809426329079433,
				'z': 0.6071216333207197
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
				'x': 0.3376829562200674,
				'y': 0.03292594040493502,
				'z': - 0.9406838488710895
			},
			'orthogVtr': {
				'x': - 0.811498261984972,
				'y': 0.5165431823408905,
				'z': - 0.27322831400225567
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
				'x': - 0.669800480967292,
				'y': - 0.7162348308007037,
				'z': 0.19589533645258606
			},
			'orthogVtr': {
				'x': 0.6757050280953303,
				'y': - 0.47853168999308987,
				'z': 0.5607407036046576
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5731678936621043,
				'y': 0.5758760523939355,
				'z': - 0.5829625527888769
			},
			'orthogVtr': {
				'x': - 0.7594001152042797,
				'y': - 0.6405869835228724,
				'z': 0.11384103640073803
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
				'x': - 0.6312346882985317,
				'y': - 0.7748644485208405,
				'z': 0.03358354816199585
			},
			'orthogVtr': {
				'x': - 0.5901505424056332,
				'y': 0.45176195878576003,
				'z': - 0.6690541606569604
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6035216614144024,
				'y': - 0.7947566373011237,
				'z': 0.06421441948199316
			},
			'orthogVtr': {
				'x': - 0.6184630131354719,
				'y': 0.41577117318696255,
				'z': - 0.6668116922566143
			},
			'minZoom': 0.5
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
				'x': - 0.42977096392704983,
				'y': 0.3304682929951226,
				'z': 0.8402902033762528
			},
			'orthogVtr': {
				'x': - 0.5886998526775332,
				'y': 0.6030738342194348,
				'z': - 0.5382698523392523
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
				'x': 0.9226193721061602,
				'y': 0.35425533216841215,
				'z': 0.15256688318466252
			},
			'orthogVtr': {
				'x': - 0.1577314306065157,
				'y': - 0.014438398872653163,
				'z': 0.9873764876868479
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9358851041385455,
				'y': 0.35230536733291984,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.01499272618062416,
				'y': 0.03982757688052691,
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
				'x': 0.8556228212304477,
				'y': 0.39709119220279165,
				'z': 0.3320062843751832
			},
			'orthogVtr': {
				'x': 0.3565534406918516,
				'y': - 0.9171501234133318,
				'z': 0.17805980751902642
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.09017890092165262,
				'y': 0.9959255824751981,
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
				'x': 0.2698446953141562,
				'y': 0.7724430166489967,
				'z': 0.5749048846905094
			},
			'orthogVtr': {
				'x': - 0.7418997095651316,
				'y': - 0.21381286718556622,
				'z': 0.6355067889275934
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5687157305770741,
				'y': 0.7877405919701221,
				'z': 0.23670060742791943
			},
			'orthogVtr': {
				'x': - 0.5475342513817754,
				'y': 0.14781378794441388,
				'z': 0.8236245064696184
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
				'x': - 0.49256703615231723,
				'y': - 0.19764452707219446,
				'z': - 0.8475342800232513
			},
			'orthogVtr': {
				'x': 0.1429998298202168,
				'y': - 0.9790141764275861,
				'z': 0.14519742086278592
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
				'x': 0.5096405965690387,
				'y': 0.029492634487595332,
				'z': 0.8598817632905909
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
				'x': 0.9822563866055242,
				'y': - 0.1204934600121955,
				'z': 0.14371401138006173
			},
			'orthogVtr': {
				'x': 0.12575119689933825,
				'y': - 0.14535703250643978,
				'z': - 0.9813551699457775
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9901113197375248,
				'y': 0.14028390687323034,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.01790382854515264,
				'y': 0.12636362719220903,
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
				'x': 0.7570988808139646,
				'y': - 0.48344732519735256,
				'z': 0.4394086576636465
			},
			'orthogVtr': {
				'x': 0.11685871847050552,
				'y': - 0.5615345290837801,
				'z': - 0.8191599432126113
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.3512623373075202,
				'y': 0.16928947544050943,
				'z': 0.9208451791122845
			},
			'orthogVtr': {
				'x': 0.6807859030573302,
				'y': - 0.7213760580299949,
				'z': - 0.1270713858408767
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
				'x': - 0.3144535549687354,
				'y': 0.9492728594916874,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.35871165212171174,
				'y': - 0.11882584979705545,
				'z': 0.9258543989484089
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.3144535549687354,
				'y': 0.9492728594916874,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.35871165212171174,
				'y': - 0.11882584979705545,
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
				'x': 0.8160048900496576,
				'y': - 0.4591567474364936,
				'z': 0.35115680357724255
			},
			'orthogVtr': {
				'x': 0.46822646972639614,
				'y': 0.16879676648735775,
				'z': - 0.8673359353047518
			},
			'minZoom': 1.8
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
				'x': 0.7648243013518407,
				'y': 0.15341460049140082,
				'z': 0.6257058002110358
			},
			'orthogVtr': {
				'x': - 0.44264201854894825,
				'y': 0.8308196127046213,
				'z': 0.3373526560741078
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7648243013518407,
				'y': 0.15341460049140082,
				'z': 0.6257058002110358
			},
			'orthogVtr': {
				'x': - 0.44264201854894825,
				'y': 0.8308196127046213,
				'z': 0.3373526560741078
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
				'x': - 0.3911745044190172,
				'y': - 0.42284989815666163,
				'z': 0.8174230671576607
			},
			'orthogVtr': {
				'x': 0.8890470422754403,
				'y': 0.05593681180148516,
				'z': 0.45438577190178064
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.4485902963742712,
				'y': - 0.22101286978031343,
				'z': 0.865979247667237
			},
			'orthogVtr': {
				'x': 0.861503849257225,
				'y': 0.3648071746513274,
				'z': - 0.3531668770395951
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
				'x': 0.7111334455689273,
				'y': 0.10590949209208815,
				'z': - 0.6950341013778113
			},
			'orthogVtr': {
				'x': 0.6861887728996011,
				'y': - 0.3198092443995756,
				'z': 0.6533506065988708
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9574859397393388,
				'y': - 0.06617834736281789,
				'z': - 0.2807865764985956
			},
			'orthogVtr': {
				'x': 0.2445127494869545,
				'y': - 0.3303258991646852,
				'z': 0.9116459376750232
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
				'x': - 0.43482905836214003,
				'y': 0.8952713004158304,
				'z': 0.09702055790213959
			},
			'orthogVtr': {
				'x': - 0.821214955910241,
				'y': - 0.3500227361631237,
				'z': - 0.450655167903599
			},
			'minZoom': 2.8
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.07887438168039401,
				'y': 0.9422444690506963,
				'z': 0.3255060559465938
			},
			'orthogVtr': {
				'x': - 0.9258775003861471,
				'y': 0.1902681731734013,
				'z': - 0.32641825401768887
			},
			'minZoom': 1.4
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
				'x': 0.7753471181902907,
				'y': - 0.5499525933822228,
				'z': - 0.31046576517577446
			},
			'orthogVtr': {
				'x': - 0.10384980278320446,
				'y': 0.3738847461770396,
				'z': - 0.921642780603212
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
				'x': 0.9680593231732473,
				'y': - 0.2327869098318465,
				'z': 0.09312035990208721
			},
			'orthogVtr': {
				'x': - 0.24874057193748164,
				'y': - 0.8451194896399682,
				'z': 0.4731819693340969
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9766317495287149,
				'y': - 0.20123016863267484,
				'z': 0.07547744725775112
			},
			'orthogVtr': {
				'x': - 0.21260562345082115,
				'y': - 0.8531841046283302,
				'z': 0.47631474099238397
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
				'x': 0.3066013658585765,
				'y': - 0.29378626204873753,
				'z': - 0.905364697061403
			},
			'orthogVtr': {
				'x': 0.25160102068560186,
				'y': 0.942358108718909,
				'z': - 0.22058585929674704
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.17187192625078124,
				'y': 0.985119302910488,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3574458170453633,
				'y': 0.06236290459882823,
				'z': 0.9318494277547046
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
				'x': 0.5956036267630572,
				'y': - 0.22488562353475874,
				'z': - 0.7711567779084066
			},
			'orthogVtr': {
				'x': - 0.7443694446424993,
				'y': 0.20634227909514788,
				'z': - 0.6350881779252684
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.5045213018034712,
				'y': - 0.1992275011227317,
				'z': - 0.8400991958232805
			},
			'orthogVtr': {
				'x': - 0.8088805884413475,
				'y': 0.23121220255684832,
				'z': - 0.5406043942029979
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
				'y': - 0.16545164413719168,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.15408545428462922,
				'y': 0.9184667489879437,
				'z': 0.3642478603662859
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.9862179036360574,
				'y': - 0.16545164413719168,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.15408545428462922,
				'y': 0.9184667489879437,
				'z': 0.3642478603662859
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
				'x': 0.4587675828105173,
				'y': - 0.7284520615804768,
				'z': 0.5088122433092077
			},
			'orthogVtr': {
				'x': - 0.7402474644419408,
				'y': - 0.6300710171889481,
				'z': - 0.2346150137688589
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8688348992862057,
				'y': 0.08630390186083159,
				'z': 0.4875218500805115
			},
			'orthogVtr': {
				'x': - 0.05966507716290999,
				'y': - 0.9592619711246549,
				'z': 0.276145884128635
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
				'x': 0.8611602056268718,
				'y': 0.5016826637410904,
				'z': - 0.08196099771432803
			},
			'orthogVtr': {
				'x': - 0.38785831751098476,
				'y': 0.5442459006117897,
				'z': - 0.7438832739111765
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
				'x': 0.6131966375985584,
				'y': - 0.2417791624725991,
				'z': - 0.752019095656401
			},
			'orthogVtr': {
				'x': - 0.4263603970289934,
				'y': 0.700125030994464,
				'z': - 0.5727492931643656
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
				'x': - 0.9700421018285,
				'y': 0.16481892523141473,
				'z': 0.17847420700400232
			},
			'orthogVtr': {
				'x': 0.18664493539869548,
				'y': 0.9758795340874219,
				'z': 0.11323781629532238
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6772912396469406,
				'y': - 0.7357150105152883,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7190928924188779,
				'y': 0.6619890984507311,
				'z': 0.21136661421577593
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
				'x': 0.3603064613853907,
				'y': 0.851584127597521,
				'z': - 0.3807672878647895
			},
			'orthogVtr': {
				'x': 0.9275806443709764,
				'y': - 0.3703301258567203,
				'z': 0.049494909549067934
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9662865766955875,
				'y': - 0.25746893346173333,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.23773272729193135,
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
				'x': - 0.6122219382232454,
				'y': 0.43363162959959056,
				'z': - 0.6611716177884348
			},
			'orthogVtr': {
				'x': - 0.44812144907744395,
				'y': 0.4986458756966529,
				'z': 0.7419834617614128
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5526583154583972,
				'y': 0.36922067271629905,
				'z': - 0.7471578689899547
			},
			'orthogVtr': {
				'x': - 0.5198050799287963,
				'y': 0.5480512698438003,
				'z': 0.655318612968391
			},
			'minZoom': 0.5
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
				'x': 0.44612700120953364,
				'y': 0.5736263663289264,
				'z': - 0.6869668773995303
			},
			'orthogVtr': {
				'x': - 0.894334409717471,
				'y': 0.25682414459985764,
				'z': - 0.36634317565071983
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
				'x': 0.9390925992469682,
				'y': 0.34366421117069074,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.017743150296437454,
				'y': - 0.04848471440756213,
				'z': 0.9986663171882665
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9390925992469682,
				'y': 0.34366421117069074,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.017743150296437454,
				'y': - 0.04848471440756213,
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
				'x': 0.9535277654558687,
				'y': 0.19845696619732647,
				'z': - 0.2267148717497177
			},
			'orthogVtr': {
				'x': - 0.2897324349298782,
				'y': 0.810460252540708,
				'z': - 0.509126011122252
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.05792583830947709,
				'y': - 0.829082823881906,
				'z': 0.5561171355030782
			},
			'orthogVtr': {
				'x': 0.9948892805743776,
				'y': - 0.09408857276311328,
				'z': - 0.03664232352891411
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
				'y': - 0.795806069207502,
				'z': 0.6053810665819297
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
				'y': - 0.795806069207502,
				'z': 0.6053810665819297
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
				'x': 0.6452032578201125,
				'y': - 0.7606970659910445,
				'z': 0.07108255686826348
			},
			'orthogVtr': {
				'x': 0.10384859257555885,
				'y': 0.17949436911996378,
				'z': 0.9782623580994527
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.27266094751236714,
				'y': 0.57235974125971,
				'z': 0.7733436068700484
			},
			'orthogVtr': {
				'x': - 0.5939089002391437,
				'y': 0.5322429720891345,
				'z': - 0.6033155367454545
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
				'x': 0.9252743701112929,
				'y': - 0.03023191071016809,
				'z': 0.3780917502273259
			},
			'orthogVtr': {
				'x': 0.32698314455445654,
				'y': - 0.44159417383714217,
				'z': - 0.8355097897753033
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9252743701112929,
				'y': - 0.03023191071016809,
				'z': 0.3780917502273259
			},
			'orthogVtr': {
				'x': 0.32698314455445654,
				'y': - 0.44159417383714217,
				'z': - 0.8355097897753033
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
				'x': - 0.25509880707995547,
				'y': - 0.8161037245912885,
				'z': 0.5185550205471063
			},
			'orthogVtr': {
				'x': - 0.3247786007092643,
				'y': 0.5774609031323595,
				'z': 0.7490378934839625
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.24972625778426774,
				'y': - 0.8254846830135173,
				'z': 0.5061737194710314
			},
			'orthogVtr': {
				'x': - 0.32892755589240236,
				'y': 0.563969344954393,
				'z': 0.7574597289139295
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
				'x': 0.2422045745189746,
				'y': - 0.7738431739976701,
				'z': 0.5852381448088415
			},
			'orthogVtr': {
				'x': 0.9650736510864646,
				'y': 0.2542315198161102,
				'z': - 0.06323908847091449
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.820639736536622,
				'y': - 0.411412756184324,
				'z': 0.3965979915051536
			},
			'orthogVtr': {
				'x': 0.5626549837657,
				'y': 0.7029981989021136,
				'z': - 0.4349860935524316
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
				'x': 0.9611061808281974,
				'y': - 0.11323809674613701,
				'z': - 0.2518968888635759
			},
			'orthogVtr': {
				'x': - 0.26751213606439644,
				'y': - 0.15500318993735696,
				'z': - 0.9510053986006112
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.997562715917673,
				'y': 0.06977555310390732,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.012508460291184579,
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
				'x': 0.17618540339423228,
				'y': 0.9645448822766183,
				'z': - 0.1964990425035099
			},
			'orthogVtr': {
				'x': - 0.9254172431152259,
				'y': 0.09426448938518271,
				'z': - 0.36703832522771473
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
				'x': 0.7326995300579214,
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
				'x': - 0.588724330099275,
				'y': - 0.34639128287133747,
				'z': - 0.7303538473232746
			},
			'orthogVtr': {
				'x': - 0.2990606477900998,
				'y': 0.9327557784982858,
				'z': - 0.20131911638347438
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.131863311761448,
				'y': 0.9912679087972652,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6470283416657863,
				'y': 0.086070878698261,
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
				'x': - 0.7684032809129484,
				'y': 0.4317410930468903,
				'z': - 0.47239393143529396
			},
			'orthogVtr': {
				'x': - 0.18070842231532072,
				'y': 0.5617371045582303,
				'z': 0.8073387711901638
			},
			'minZoom': 1.8
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.6683487840192208,
				'y': - 0.22636089350931085,
				'z': 0.7085694382272605
			},
			'orthogVtr': {
				'x': 0.4200107604734725,
				'y': - 0.671349158003832,
				'z': - 0.610640048747248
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
				'x': - 0.05481083894686595,
				'y': 0.9984585206512583,
				'z': 0.008738104648114095
			},
			'orthogVtr': {
				'x': 0.878474132646508,
				'y': 0.05238046067342026,
				'z': - 0.47490997632246645
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.03864081663990113,
				'y': - 0.9992531647632653,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8793337916198238,
				'y': - 0.03400357087215277,
				'z': 0.47499035788471233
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
				'x': - 0.6374986151328647,
				'y': 0.7704515012015224,
				'z': - 2.224635385436222e-15
			},
			'orthogVtr': {
				'x': - 0.5864562190818613,
				'y': - 0.48525446042703496,
				'z': - 0.6485346650225221
			},
			'minZoom': 5.8
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.0785333145164781,
				'y': 0.85350380405328,
				'z': 0.5151347153683551
			},
			'orthogVtr': {
				'x': - 0.8626516676545455,
				'y': 0.317172923709753,
				'z': - 0.39399674714169763
			},
			'minZoom': 1.9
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
				'x': 0.7254495557496029,
				'y': - 0.6879847614842508,
				'z': - 0.019997750577563353
			},
			'orthogVtr': {
				'x': - 0.5268681622513318,
				'y': - 0.5363949420162172,
				'z': - 0.6593105533702031
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7254495557496029,
				'y': - 0.6879847614842508,
				'z': - 0.019997750577563353
			},
			'orthogVtr': {
				'x': - 0.5268681622513318,
				'y': - 0.5363949420162172,
				'z': - 0.6593105533702031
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
				'x': - 0.8706537154055095,
				'y': 0.25390392419192853,
				'z': 0.42130144211778026
			},
			'orthogVtr': {
				'x': 0.1720726551885084,
				'y': - 0.6451606875658613,
				'z': 0.7444183558698171
			},
			'minZoom': 1.8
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
				'x': - 0.30677469602423346,
				'y': - 0.3889717524717714,
				'z': - 0.868671549930282
			},
			'orthogVtr': {
				'x': - 0.8448878949246537,
				'y': 0.5315260294592239,
				'z': 0.060369901582660646
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.48174463036821263,
				'y': 0.6584415921092872,
				'z': 0.5782532152024591
			},
			'orthogVtr': {
				'x': 0.7588599213440961,
				'y': - 0.01654128151733575,
				'z': 0.6510437817715466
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
				'x': - 0.577894064808401,
				'y': - 0.6619799639815066,
				'z': - 0.47730595758513944
			},
			'orthogVtr': {
				'x': - 0.43677004592178864,
				'y': - 0.24317782989749737,
				'z': 0.8660810989923649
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
				'x': - 0.10359622130352467,
				'y': 0.10653814224746816,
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
				'x': - 0.3540748994315956,
				'y': - 0.3832102672228693,
				'z': 0.8531007306804295
			},
			'orthogVtr': {
				'x': 0.6220763867454419,
				'y': 0.5846253815575749,
				'z': 0.5208014326904213
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.7154489843552461,
				'y': - 0.6986649774999794,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.021927520124394778,
				'y': - 0.022454284253038755,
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
				'x': - 0.0004542868305559278,
				'y': 0.7323785224807402,
				'z': 0.6808975645663624
			},
			'orthogVtr': {
				'x': - 0.6424339189556445,
				'y': - 0.5220135391284153,
				'z': 0.5610530498463754
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.0004542868305559278,
				'y': 0.7323785224807402,
				'z': 0.6808975645663624
			},
			'orthogVtr': {
				'x': - 0.6424339189556445,
				'y': - 0.5220135391284153,
				'z': 0.5610530498463754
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
				'x': 0.851833735695499,
				'y': 0.05466622643222124,
				'z': - 0.5209519079710832
			},
			'orthogVtr': {
				'x': 0.33879065688909815,
				'y': - 0.8160111134264875,
				'z': 0.46834469525032285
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
				'x': 0.9134368355214172,
				'y': 0.23551435051080738,
				'z': - 0.3319128473200336
			},
			'orthogVtr': {
				'x': - 0.3447773642594587,
				'y': 0.8811366666799065,
				'z': - 0.32361511665329196
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9287609530786455,
				'y': 0.19345893122573798,
				'z': - 0.3161909770462168
			},
			'orthogVtr': {
				'x': - 0.30106706134933814,
				'y': 0.8913150265721428,
				'z': - 0.33899284354861314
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
				'x': 0.05189532255302433,
				'y': 0.9986525299107382,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6570590952767542,
				'y': 0.034144302111599606,
				'z': 0.7530654101387243
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.05189532255302433,
				'y': 0.9986525299107382,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6570590952767542,
				'y': 0.034144302111599606,
				'z': 0.7530654101387243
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
				'x': - 0.2121743627784799,
				'y': - 0.9772318249932029,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6746768555112073,
				'y': - 0.14648431235901943,
				'z': 0.7234317430623395
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.2121743627784799,
				'y': - 0.9772318249932029,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6746768555112073,
				'y': - 0.14648431235901943,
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
				'x': 0.010788303598577381,
				'y': - 0.9995356226213932,
				'z': - 0.028498273918417028
			},
			'orthogVtr': {
				'x': - 0.09096961798539442,
				'y': 0.027400682229052464,
				'z': - 0.9954766351939027
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.01338707613555152,
				'y': 0.9999103890812122,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.09062364527806535,
				'y': 0.0012132943634413427,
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
				'y': 0.5740982202547084,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.05517853105692329,
				'y': - 0.07869634739609584,
				'z': 0.9953703906671694
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8187864394946806,
				'y': 0.5740982202547084,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.05517853105692329,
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
				'x': - 0.025994802941869944,
				'y': 0.9996620780143725,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5705697644224154,
				'y': - 0.014836862292716281,
				'z': 0.8211151024334267
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.025994802941869944,
				'y': 0.9996620780143725,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5705697644224154,
				'y': - 0.014836862292716281,
				'z': 0.8211151024334267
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
				'x': 0.02117551247166688,
				'y': - 0.4476918673532232,
				'z': - 0.8939371284253421
			},
			'orthogVtr': {
				'x': - 0.7036541624972505,
				'y': 0.6285094110467444,
				'z': - 0.33143135009526153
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
				'x': - 0.4121581775546234,
				'y': 0.9111123073885303,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7136435133220728,
				'y': 0.3228295869666867,
				'z': 0.6216864110403633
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
				'x': 0.2132625610735085,
				'y': - 0.9769949232439071,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.8499455517977629,
				'y': 0.18552968990625476,
				'z': 0.4931240139584418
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
				'x': - 0.4380774679980597,
				'y': - 0.8072769720191819,
				'z': 0.39546431252383535
			},
			'orthogVtr': {
				'x': 0.6736036861559456,
				'y': - 0.5861091271404006,
				'z': - 0.450260108248377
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
				'x': 0.7680532949359253,
				'y': - 0.6378735261482182,
				'z': - 0.05667010479350433
			},
			'orthogVtr': {
				'x': - 0.0949981224912468,
				'y': - 0.02597539668386329,
				'z': - 0.995138500657197
			},
			'minZoom': 0.5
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
				'x': 0.940024321833274,
				'y': 0.3377711450982512,
				'z': 0.04759125866069949
			},
			'orthogVtr': {
				'x': 0.17732656665818053,
				'y': - 0.6030826156540678,
				'z': 0.7777188743068217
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
				'x': 0.6225680830360231,
				'y': - 0.5813610413662055,
				'z': 0.5238590665116454
			},
			'orthogVtr': {
				'x': - 0.7514122657782882,
				'y': - 0.6310856404150257,
				'z': 0.19264091284017557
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
				'x': 0.12216282343728711,
				'y': - 0.992510072780035,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6460635597425899,
				'y': - 0.07952055172299591,
				'z': 0.7591300011370933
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
				'x': 0.9230496810496723,
				'y': - 0.08094500297369589,
				'z': - 0.3760680693806463
			},
			'orthogVtr': {
				'x': - 0.18714517237797101,
				'y': - 0.9486139493169636,
				'z': - 0.25516320192553804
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
				'x': - 0.620993841842437,
				'y': 0.7829892041393562,
				'z': - 0.035979919329930145
			},
			'orthogVtr': {
				'x': 0.7837873953466642,
				'y': 0.6199287127370257,
				'z': - 0.03695551406632999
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
				'x': - 0.792574619140901,
				'y': - 0.2795300958406096,
				'z': - 0.5419302525353199
			},
			'orthogVtr': {
				'x': - 0.42245862307588056,
				'y': 0.8926040946788625,
				'z': 0.15743773992076926
			},
			'minZoom': 1.7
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
				'x': - 0.6835877199652508,
				'y': - 0.7243535310091929,
				'z': 0.08955328708218575
			},
			'orthogVtr': {
				'x': 0.12354725912704786,
				'y': 0.006088366472965408,
				'z': 0.9923200121714189
			},
			'minZoom': 0.5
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
				'x': - 0.4875889458398612,
				'y': 0.17262713614264225,
				'z': 0.8558369539590837
			},
			'orthogVtr': {
				'x': 0.7146808986083728,
				'y': - 0.48413434944157685,
				'z': 0.5048218941915159
			},
			'minZoom': 0.5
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
				'x': - 0.7805959580729538,
				'y': - 0.6250359591576851,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.1602448795416499,
				'y': - 0.20012689420408572,
				'z': 0.9665768488831652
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
				'x': 0.8665469636660529,
				'y': - 0.24509019079270503,
				'z': 0.434772536090241
			},
			'orthogVtr': {
				'x': - 0.24382982493722563,
				'y': 0.5521955903672763,
				'z': 0.7972622193795573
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
				'x': 0.8107956176852711,
				'y': 0.5170509234591899,
				'z': 0.2743516154360293
			},
			'orthogVtr': {
				'x': - 0.4669797720285857,
				'y': 0.8539958822678457,
				'z': - 0.2293925142320346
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
				'x': - 0.2861966361055611,
				'y': - 0.22456773039866726,
				'z': 0.9314831291791886
			},
			'orthogVtr': {
				'x': 0.9495933242442172,
				'y': - 0.1962635848675075,
				'z': 0.24444452091583538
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
				'x': 0.7510505200861423,
				'y': 0.568687679613243,
				'z': - 0.33543619264241714
			},
			'orthogVtr': {
				'x': - 0.37180196662531023,
				'y': - 0.05554795050430536,
				'z': - 0.9266486512202579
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
				'x': - 0.6996773169057133,
				'y': - 0.02245478974139553,
				'z': 0.714106038782261
			},
			'orthogVtr': {
				'x': - 0.48275790106846345,
				'y': 0.7516738806796763,
				'z': - 0.44936754006039176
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
				'x': - 0.5075285029593751,
				'y': - 0.8584670110140589,
				'z': 0.0738187624144662
			},
			'orthogVtr': {
				'x': 0.5890185127669109,
				'y': - 0.4082022172959263,
				'z': - 0.6974440059334843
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
				'x': 0.6890483294978151,
				'y': 0.41497156005493696,
				'z': - 0.5941472914705936
			},
			'orthogVtr': {
				'x': - 0.6138890521056793,
				'y': 0.7699319700674658,
				'z': - 0.17419814342530038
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
				'y': 0.9309319923544089,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8283519842774082,
				'y': - 0.3249517758355193,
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
				'x': 0.30547920729149836,
				'y': - 0.9122523638118578,
				'z': 0.2729067214859976
			},
			'orthogVtr': {
				'x': 0.9397353965473254,
				'y': 0.24261319731955003,
				'z': - 0.2409070795191093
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
				'x': 0.582806983431114,
				'y': - 0.2816717699589067,
				'z': - 0.7622316144533381
			},
			'orthogVtr': {
				'x': 0.7708902615736047,
				'y': - 0.10504734225835345,
				'z': 0.628246178257724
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
				'x': 0.7954898801225754,
				'y': - 0.5457789512743971,
				'z': - 0.26328916986535905
			},
			'orthogVtr': {
				'x': 0.5203228127377005,
				'y': 0.3925202729437189,
				'z': 0.7584141387612154
			},
			'minZoom': 1.3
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
				'x': 0.8702870724361941,
				'y': - 0.4250616508019109,
				'z': 0.24884333338064937
			},
			'orthogVtr': {
				'x': 0.3525306540811892,
				'y': 0.18471894943238615,
				'z': - 0.917388166292592
			},
			'minZoom': 1.8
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
				'x': - 0.12382037466648912,
				'y': 0.6360291140209914,
				'z': - 0.7616662529842865
			},
			'orthogVtr': {
				'x': 0.9183584380684043,
				'y': - 0.21730340599587947,
				'z': - 0.33075218664606093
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
				'x': 0.6191450585951097,
				'y': - 0.11635998009733961,
				'z': - 0.7766078492064094
			},
			'orthogVtr': {
				'x': 0.5776915230487369,
				'y': 0.7373716978181843,
				'z': 0.3500792531047202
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
				'y': - 0.0014913352854216697,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0010939708804082009,
				'y': - 0.733550446074452,
				'z': 0.6796341267856444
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
				'x': - 0.04666043576258777,
				'y': 0.6800400946099983,
				'z': 0.7316886451608158
			},
			'orthogVtr': {
				'x': 0.9656501630072225,
				'y': 0.21815162945372613,
				'z': - 0.1411723388302733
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
				'x': 0.12480718943585464,
				'y': 0.6584667675206083,
				'z': 0.7421891144015008
			},
			'orthogVtr': {
				'x': 0.3509984268799105,
				'y': 0.6703638101777818,
				'z': - 0.6537678994350788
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
				'x': 0.9608425894462683,
				'y': 0.16407820634925727,
				'z': - 0.22329321643838754
			},
			'orthogVtr': {
				'x': - 0.02913537827311126,
				'y': - 0.741547197167713,
				'z': - 0.6702677704511771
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
				'x': - 0.9401408059012779,
				'y': - 0.25172717516249066,
				'z': - 0.22971437561460586
			},
			'orthogVtr': {
				'x': 0.062577753395726,
				'y': - 0.7901299045802654,
				'z': 0.6097366305774357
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
				'x': - 0.7677692116199709,
				'y': - 0.17450663001810846,
				'z': - 0.616504561027874
			},
			'orthogVtr': {
				'x': - 0.4650535285813597,
				'y': 0.8136527117138314,
				'z': 0.3488473595639727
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
				'x': 0.32431414430037636,
				'y': - 0.8137713287671995,
				'z': 0.482282656004942
			},
			'orthogVtr': {
				'x': 0.7860293013799483,
				'y': - 0.05182301233120548,
				'z': - 0.616013240738436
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
				'x': - 0.039366434729638196,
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
				'x': 0.47408001066456384,
				'y': 0.6859504011658167,
				'z': 0.5520146652297766
			},
			'orthogVtr': {
				'x': 0.5694113851773321,
				'y': 0.23934491338729524,
				'z': - 0.7864379739471259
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
				'x': 0.6324424869511146,
				'y': 0.5905815449340518,
				'z': 0.5012284304410495
			},
			'orthogVtr': {
				'x': - 0.7742138875157596,
				'y': 0.5025672635428572,
				'z': 0.3847323771048902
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
				'x': 0.78704899332021,
				'y': - 0.5972556917879008,
				'z': 0.1544005205321544
			},
			'orthogVtr': {
				'x': 0.10248571941278806,
				'y': - 0.12021734343720425,
				'z': - 0.987443399721394
			},
			'minZoom': 1.4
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
				'x': - 0.6165321400997316,
				'y': 0.3510207578054109,
				'z': - 0.7047499895805323
			},
			'orthogVtr': {
				'x': - 0.7776180121304037,
				'y': - 0.1313236356780062,
				'z': 0.6148693600454245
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
				'x': 0.11518881428827504,
				'y': - 0.7294336136337577,
				'z': 0.6742834273241922
			},
			'orthogVtr': {
				'x': - 0.47876551811417734,
				'y': 0.5539883561977711,
				'z': 0.6810877181847833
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
				'x': - 0.8737183716202175,
				'y': 0.02153099202716946,
				'z': - 0.4859553718970928
			},
			'orthogVtr': {
				'x': 0.2694186300278596,
				'y': - 0.8103692620057711,
				'z': - 0.52030304726201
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
				'x': 0.8257858319369238,
				'y': - 0.46541579930074256,
				'z': - 0.31853711484455544
			},
			'orthogVtr': {
				'x': 0.03513401923985529,
				'y': - 0.5212488278883832,
				'z': 0.8526812183442534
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
				'x': 0.4293152871018079,
				'y': - 0.19062956380900187,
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
				'x': 0.5746104085541894,
				'y': 0.16975785953957812,
				'z': 0.8006279707240614
			},
			'orthogVtr': {
				'x': - 0.6192643520984843,
				'y': - 0.5494168954308888,
				'z': 0.5609391564466939
			},
			'minZoom': 0.5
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
				'x': - 0.8532101839025971,
				'y': - 0.5215672363990058,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.04965168392999577,
				'y': 0.08122312795080712,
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
				'x': - 0.5084355432827554,
				'y': 0.033481710407336565,
				'z': 0.8604488790131397
			},
			'orthogVtr': {
				'x': 0.8239157910972745,
				'y': - 0.2715531889405362,
				'z': 0.49741495228508964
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
				'x': 0.7749548386330276,
				'y': 0.6202020005355457,
				'z': - 0.12163254749845973
			},
			'orthogVtr': {
				'x': - 0.6283388512263312,
				'y': 0.7767744942648676,
				'z': - 0.042563753348759836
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
				'x': - 0.9428911610570339,
				'y': 0.21685746975948733,
				'z': 0.2528420380594013
			},
			'orthogVtr': {
				'x': 0.17131427735399812,
				'y': - 0.33527074433888765,
				'z': 0.9264151047803171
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
				'x': - 0.14776543282522034,
				'y': 0.027530862135299688,
				'z': 0.9886391801319946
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
				'x': 0.657457630173894,
				'y': 0.525664066814086,
				'z': 0.5398395626356071
			},
			'orthogVtr': {
				'x': 0.6227299368688233,
				'y': - 0.7824291310441904,
				'z': 0.0034757187435925097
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
				'x': 0.12440727581903183,
				'y': - 0.8406743736250459,
				'z': 0.5270573282418375
			},
			'orthogVtr': {
				'x': - 0.8418054590232984,
				'y': 0.19176315582402337,
				'z': 0.5045695801641092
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
				'x': - 0.39900276638656224,
				'y': - 0.46100771289795495,
				'z': - 0.7926340145770095
			},
			'orthogVtr': {
				'x': - 0.8770302157896381,
				'y': 0.4441503557387157,
				'z': 0.18316239267151152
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
				'x': 0.35444983869607716,
				'y': - 0.8313157772237705,
				'z': - 0.42811142286461257
			},
			'orthogVtr': {
				'x': 0.8974416459320701,
				'y': 0.4310167511211413,
				'z': - 0.0939311045379157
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
				'x': - 0.4738220768171884,
				'y': - 0.30378419894312825,
				'z': - 0.8265638511289545
			},
			'orthogVtr': {
				'x': - 0.8784149472726671,
				'y': 0.09665285025175985,
				'z': 0.468022870110178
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
				'x': 0.7581398067381755,
				'y': - 0.22434182804380526,
				'z': 0.6122865159620662
			},
			'orthogVtr': {
				'x': 0.26020769028616453,
				'y': - 0.7568845741027093,
				'z': - 0.5995145531188546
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
				'x': - 0.617402955216064,
				'y': 0.7459547615548447,
				'z': - 0.2497300234335583
			},
			'orthogVtr': {
				'x': - 0.7207204241553878,
				'y': - 0.6636179659363323,
				'z': - 0.20043269566565874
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
				'x': - 0.9429607601143261,
				'y': - 0.11782166243715597,
				'z': - 0.3113568061648196
			},
			'orthogVtr': {
				'x': 0.21194817269584781,
				'y': 0.5087525078953579,
				'z': - 0.8344152789834776
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.8849571972937318,
				'y': - 0.39656262135682446,
				'z': 0.24410826757942236
			},
			'orthogVtr': {
				'x': - 0.3885199891672496,
				'y': 0.33977808312467006,
				'z': - 0.8565063176915889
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
				'x': - 0.23825530115860505,
				'y': - 0.820519254031915,
				'z': 0.5195984653871991
			},
			'orthogVtr': {
				'x': 0.9272616772167905,
				'y': - 0.35128757882631423,
				'z': - 0.12954851958803248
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
				'x': - 0.8157783801275666,
				'y': 0.5749654159522345,
				'z': - 0.06261313740196238
			},
			'orthogVtr': {
				'x': - 0.11197274323772917,
				'y': - 0.26321905073303653,
				'z': - 0.9582159652724516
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
				'x': - 0.6083357590564269,
				'y': - 0.7887285074256656,
				'z': 0.08851522935248271
			},
			'orthogVtr': {
				'x': - 0.7468899118336416,
				'y': 0.6066274629861865,
				'z': 0.27232073140339125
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
				'x': - 0.6125295294276876,
				'y': 0.7904477057839407,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5129947536666066,
				'y': - 0.39752716436900953,
				'z': 0.7607946742053814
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
				'x': 0.40491866905887697,
				'y': - 0.8921439116058117,
				'z': - 0.2003000559966698
			},
			'orthogVtr': {
				'x': - 0.11701816173372669,
				'y': 0.16669826064221346,
				'z': - 0.9790395496216279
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
				'x': - 0.7791364321064389,
				'y': 0.6258504977038345,
				'z': 0.03546229953501543
			},
			'orthogVtr': {
				'x': 0.5741523423658579,
				'y': 0.7351935191102326,
				'z': - 0.360332592494921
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
				'x': 0.007620058164826415,
				'y': - 0.6503761961998942,
				'z': - 0.7595740504586248
			},
			'orthogVtr': {
				'x': 0.7303063138109743,
				'y': - 0.515258395727423,
				'z': 0.4485102826471532
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.18854322543028218,
				'y': - 0.4883410575276619,
				'z': - 0.8520413509197257
			},
			'orthogVtr': {
				'x': 0.7055897033141532,
				'y': - 0.6708229442139008,
				'z': 0.22834129738888653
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
				'x': 0.668871111799623,
				'y': 0.28722289336745166,
				'z': 0.6856489227918073
			},
			'orthogVtr': {
				'x': - 0.7340807009703656,
				'y': 0.40062383910838434,
				'z': 0.5482937752709912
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
				'x': 0.9842211231801822,
				'y': 0.173488755418432,
				'z': - 0.034791269440827687
			},
			'orthogVtr': {
				'x': 0.17477403792336826,
				'y': - 0.9838709048664123,
				'z': 0.03810614419366695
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
				'x': - 0.4450518716253435,
				'y': 0.40130161012470084,
				'z': 0.8005534643445755
			},
			'orthogVtr': {
				'x': 0.725617549545028,
				'y': - 0.3622887238314116,
				'z': 0.5850008994667241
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
				'x': - 0.7746436499220777,
				'y': 0.3503989658326737,
				'z': 0.5264482694233065
			},
			'orthogVtr': {
				'x': 0.16507562419650135,
				'y': 0.9156406948542333,
				'z': - 0.3665407974878001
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
				'x': 0.11207607905329843,
				'y': - 0.9208722493187138,
				'z': - 0.3734076230324326
			},
			'orthogVtr': {
				'x': 0.04609420534277268,
				'y': - 0.3705528540276478,
				'z': 0.9276669157654502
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
				'x': 0.6336180599988065,
				'y': 0.7736460133958869,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.504812423485965,
				'y': 0.41344266356194165,
				'z': 0.7577793749113482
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
				'x': 0.35732924557484674,
				'y': 0.0014194197653661941,
				'z': - 0.9339774063136862
			},
			'orthogVtr': {
				'x': 0.00006797890634087367,
				'y': - 0.9999988820465546,
				'z': - 0.0014937484758968797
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
				'x': 0.7613858284150178,
				'y': 0.19279065036525414,
				'z': 0.6189696159106031
			},
			'orthogVtr': {
				'x': - 0.4153466058709419,
				'y': - 0.5880178374481327,
				'z': 0.6940621152564875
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
				'x': 0.7091344245318458,
				'y': 0.6506339385052682,
				'z': 0.2716686327293058
			},
			'orthogVtr': {
				'x': - 0.5444361536285645,
				'y': 0.750122965988982,
				'z': - 0.37537289528950624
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
				'x': 0.05475645241761256,
				'y': - 0.026380541949966356,
				'z': - 0.9981511899131634
			},
			'orthogVtr': {
				'x': 0.11332002075846909,
				'y': 0.9933564710136046,
				'z': - 0.02003732493868081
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
				'x': - 0.17390556812094787,
				'y': - 0.9534456328062375,
				'z': 0.2463702065170287
			},
			'orthogVtr': {
				'x': - 0.4916612979135573,
				'y': - 0.132705311282523,
				'z': - 0.8606151686389014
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
				'x': 0.8396270759992464,
				'y': - 0.15433442419667906,
				'z': 0.5207756318769488
			},
			'orthogVtr': {
				'x': - 0.323324465078297,
				'y': 0.6283997302260969,
				'z': 0.7075132997573981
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
				'x': - 0.37007722335277127,
				'y': 0.22053439591816437,
				'z': - 0.9024452498476091
			},
			'orthogVtr': {
				'x': - 0.9201824901752403,
				'y': 0.04651087950078382,
				'z': 0.388717021576053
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
				'x': 0.030438508841932166,
				'y': 0.9176140728681772,
				'z': 0.39630532478602293
			},
			'orthogVtr': {
				'x': - 0.1914546603853647,
				'y': - 0.38379526494007904,
				'z': 0.9033528145892386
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
				'x': - 0.4921886799141675,
				'y': 0.7882882643371277,
				'z': 0.3692586027064337
			},
			'orthogVtr': {
				'x': 0.5872324619702546,
				'y': - 0.012457512432963697,
				'z': 0.8093224610699594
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
				'x': 0.0524853273936883,
				'y': 0.8534563861993155,
				'z': 0.5185146933925615
			},
			'orthogVtr': {
				'x': 0.3688082713837746,
				'y': 0.46595649898868113,
				'z': - 0.8042791803901946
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
				'x': - 0.8416425967679951,
				'y': 0.5336270122029364,
				'z': 0.08294547096130934
			},
			'orthogVtr': {
				'x': - 0.23849324473163913,
				'y': - 0.5050838630357836,
				'z': 0.8294644437938401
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
				'x': 0.4588371984068631,
				'y': 0.174733620588239,
				'z': 0.8711696661352863
			},
			'orthogVtr': {
				'x': 0.7350436478830102,
				'y': - 0.6254852321054734,
				'z': - 0.26168503993312175
			},
			'minZoom': 0.5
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
				'x': 0.7659811364546592,
				'y': - 0.3484270493948118,
				'z': 0.5402513210031552
			},
			'orthogVtr': {
				'x': 0.4731220817554204,
				'y': - 0.2634209248409322,
				'z': - 0.8406931141096405
			},
			'minZoom': 0.5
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
				'x': - 0.7717947962523721,
				'y': 0.5808359223183964,
				'z': - 0.25877098721127434
			},
			'orthogVtr': {
				'x': 0.16300170289004948,
				'y': 0.5740775652830689,
				'z': 0.8024122343867947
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
				'x': - 0.5867854428987893,
				'y': - 0.7314130295437733,
				'z': - 0.3474447067026223
			},
			'orthogVtr': {
				'x': 0.7660344137962306,
				'y': - 0.6404796965438176,
				'z': 0.054562213985548585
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
				'x': 0.2117903570476166,
				'y': - 0.8645836100370288,
				'z': 0.4556753514476969
			},
			'orthogVtr': {
				'x': 0.2616964687296225,
				'y': - 0.3990561896023181,
				'z': - 0.8787884363113367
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
				'x': 0.11778128963205603,
				'y': - 0.07950139914452478,
				'z': - 0.989852057302844
			},
			'orthogVtr': {
				'x': - 0.920549581299554,
				'y': 0.36511162188781615,
				'z': - 0.13885954029761235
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
				'x': 0.3275505669163241,
				'y': - 0.7556456790844481,
				'z': - 0.5671950579772344
			},
			'orthogVtr': {
				'x': 0.8708898626207267,
				'y': 0.474269917132501,
				'z': - 0.12891428504080846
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
				'x': - 0.4730117833309113,
				'y': 0.5739833432586542,
				'z': 0.6684332236594238
			},
			'orthogVtr': {
				'x': 0.8677391480640875,
				'y': 0.17208793454183774,
				'z': 0.4662772927155431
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
				'x': - 0.1512526216669551,
				'y': - 0.5141209587671223,
				'z': - 0.8442761895228647
			},
			'orthogVtr': {
				'x': - 0.8670254150616307,
				'y': 0.4792066446166279,
				'z': - 0.13648414337380071
			},
			'minZoom': 1.3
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
				'x': 0.25546569559596544,
				'y': 0.08172894351882198,
				'z': - 0.9633574924009087
			},
			'orthogVtr': {
				'x': 0.8378108308450987,
				'y': - 0.5159916456607944,
				'z': 0.1783974028031545
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.0972498452146815,
				'y': 0.17510461391007512,
				'z': - 0.9797350875584299
			},
			'orthogVtr': {
				'x': 0.8704781315538062,
				'y': - 0.4922046045983734,
				'z': - 0.001565151351686278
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
				'x': - 0.9423610490079202,
				'y': 0.2968304146448782,
				'z': - 0.1544258989109087
			},
			'orthogVtr': {
				'x': - 0.015085645597779015,
				'y': 0.42336617536196525,
				'z': 0.9058330446921663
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
				'x': - 0.1278499258886184,
				'y': 0.9917935251100779,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5548058792603292,
				'y': 0.07151880784675442,
				'z': 0.8289001727966718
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
				'y': - 0.24272024350208146,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1695219028935485,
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
				'x': 0.8696620092213475,
				'y': - 0.4819574928689816,
				'z': - 0.10679402972326836
			},
			'orthogVtr': {
				'x': 0.43549268802277413,
				'y': 0.8509117938289424,
				'z': - 0.2937605109634547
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
				'x': 0.05730989420866758,
				'y': 0.3138036853608391,
				'z': 0.947756732014997
			},
			'orthogVtr': {
				'x': - 0.4507166110434601,
				'y': 0.8552004401477861,
				'z': - 0.25590377820683136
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
				'x': - 0.5160793688737622,
				'y': - 0.05313876136379317,
				'z': 0.854890845116253
			},
			'orthogVtr': {
				'x': 0.7511859955339666,
				'y': - 0.5076442216267023,
				'z': 0.42192054271232576
			},
			'minZoom': 1.8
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
				'x': 0.3951484904962734,
				'y': 0.9185983963765935,
				'z': - 0.005886988437817528
			},
			'orthogVtr': {
				'x': 0.5998442568431015,
				'y': - 0.26287478348937543,
				'z': - 0.7557008109945106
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
				'x': - 0.4823434510656035,
				'y': - 0.3630670461072135,
				'z': 0.797199545437092
			},
			'orthogVtr': {
				'x': - 0.4872329925641018,
				'y': 0.8674949156238203,
				'z': 0.10028251255254267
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
				'x': 0.20637694603605763,
				'y': - 0.9498964732826212,
				'z': 0.23474506638067744
			},
			'orthogVtr': {
				'x': 0.6101261662494248,
				'y': 0.31248552704080235,
				'z': 0.7280788807868355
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
				'x': - 0.1300214324786881,
				'y': - 0.2595996662586945,
				'z': 0.9569234245092784
			},
			'orthogVtr': {
				'x': 0.9459033468941501,
				'y': 0.2568663858255779,
				'z': 0.19820826967447788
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
				'x': 0.004418017401895652,
				'y': - 0.618326787285496,
				'z': 0.78590868760145
			},
			'orthogVtr': {
				'x': 0.3982756962750241,
				'y': - 0.7198048145137347,
				'z': - 0.5685573838756234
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
				'x': - 0.31120258243017807,
				'y': - 0.9157037121694607,
				'z': 0.2542433169384354
			},
			'orthogVtr': {
				'x': 0.7032865029653257,
				'y': - 0.041975010978952926,
				'z': 0.709666254798775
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
				'x': 0.03598615114102699,
				'y': 0.9392942874644387,
				'z': - 0.3412202198913889
			},
			'orthogVtr': {
				'x': 0.857996287489174,
				'y': 0.146026581627847,
				'z': 0.49246178340342356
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
				'x': - 0.8252669168341333,
				'y': - 0.5389861318524778,
				'z': - 0.16860743058888988
			},
			'orthogVtr': {
				'x': 0.5566694596527835,
				'y': - 0.826670635593488,
				'z': - 0.08206566235239236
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
				'x': 0.6281464000082193,
				'y': - 0.4649743350774435,
				'z': - 0.6238837775387365
			},
			'orthogVtr': {
				'x': - 0.7733238653310406,
				'y': - 0.46172487797948825,
				'z': - 0.4344885917538982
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
				'y': - 0.7171872674249815,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.22241564243863546,
				'y': 0.21611806274305337,
				'z': 0.9506967260671506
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
				'x': - 0.7961365465979768,
				'y': 0.5542634736019711,
				'z': - 0.2428139225862564
			},
			'orthogVtr': {
				'x': - 0.5149981413304684,
				'y': - 0.40994190946119496,
				'z': 0.7528110953575754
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
				'x': 0.8716803447270934,
				'y': - 0.41197523524700097,
				'z': 0.26542377843673653
			},
			'orthogVtr': {
				'x': - 0.023747231550857284,
				'y': 0.5054550086586943,
				'z': 0.8625261174106611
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
				'x': - 0.41740727282574003,
				'y': - 0.7509268165623284,
				'z': - 0.5117422053727302
			},
			'orthogVtr': {
				'x': - 0.8773730351121589,
				'y': 0.18639400879107265,
				'z': 0.4421242254670877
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
				'x': - 0.9195232522651972,
				'y': 0.3583290618483216,
				'z': 0.16148458743340324
			},
			'orthogVtr': {
				'x': - 0.2878425905147065,
				'y': - 0.8937205822397045,
				'z': 0.34410777957917005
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
				'x': 0.770476735378245,
				'y': 0.000714877743268727,
				'z': - 0.6374677161948629
			},
			'orthogVtr': {
				'x': - 0.4355703682129197,
				'y': 0.7307446794998582,
				'z': - 0.5256335869381933
			},
			'minZoom': 1.8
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
				'x': - 0.8721772946814397,
				'y': 0.4800906300426071,
				'z': - 0.0939135431525062
			},
			'orthogVtr': {
				'x': - 0.09506559797044496,
				'y': 0.02197786339231437,
				'z': 0.9952283685683555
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
				'x': 0.7162896563447037,
				'y': 0.121513133106606,
				'z': 0.6871416787651602
			},
			'orthogVtr': {
				'x': 0.37922416351536736,
				'y': 0.7588269688937284,
				'z': - 0.5295003919598421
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
				'x': - 0.24835474517453787,
				'y': - 0.35578818924077044,
				'z': - 0.9009631984415701
			},
			'orthogVtr': {
				'x': - 0.7704298620855065,
				'y': - 0.49123304085512454,
				'z': 0.4063593571940175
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
				'x': - 0.2079874313310711,
				'y': - 0.6975809137994383,
				'z': 0.6856545027278996
			},
			'orthogVtr': {
				'x': 0.5330267238203235,
				'y': - 0.6685883515266517,
				'z': - 0.5185288110570585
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
				'x': - 0.818914120789788,
				'y': 0.1915928368163231,
				'z': - 0.5409915412016738
			},
			'orthogVtr': {
				'x': - 0.5440088354925071,
				'y': 0.04118728503031853,
				'z': 0.8380680130263399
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
				'x': 0.05737824012551329,
				'y': 0.78227481024745,
				'z': 0.620285304365995
			},
			'orthogVtr': {
				'x': 0.9691925094838507,
				'y': 0.10541996877046951,
				'z': - 0.22260393020975458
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
				'x': - 0.7873328706634093,
				'y': 0.3742401803617361,
				'z': 0.48995024050992164
			},
			'orthogVtr': {
				'x': 0.5711154650020482,
				'y': 0.1433687381122679,
				'z': 0.8082527640333746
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
				'x': - 0.30041219016869153,
				'y': 0.1499695523545212,
				'z': - 0.9419456721938025
			},
			'orthogVtr': {
				'x': - 0.910322044708178,
				'y': - 0.339877669681955,
				'z': 0.23621376879827716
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
				'x': 0.14587761145325753,
				'y': 0.8814606548859911,
				'z': 0.4491623719376461
			},
			'orthogVtr': {
				'x': - 0.04425091865531322,
				'y': - 0.44775102756420115,
				'z': 0.8930626369484745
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
				'x': - 0.4786043679831812,
				'y': - 0.6833021479423794,
				'z': - 0.5513946259846485
			},
			'orthogVtr': {
				'x': - 0.5682554873414604,
				'y': - 0.23767959075532122,
				'z': 0.787777959354476
			},
			'minZoom': 0.5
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
				'x': - 0.032827035962790185,
				'y': - 0.7073161513031649,
				'z': - 0.70613472355888
			},
			'orthogVtr': {
				'x': - 0.9313594786317181,
				'y': - 0.23468482969894114,
				'z': 0.2783748413058064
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
				'x': - 0.9534515234654917,
				'y': 0.1729293651561291,
				'z': - 0.24703365573951924
			},
			'orthogVtr': {
				'x': 0.08175239407388069,
				'y': - 0.640303452468298,
				'z': - 0.763759147127134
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
				'x': - 0.12260215807504748,
				'y': - 0.8653386836464664,
				'z': - 0.4859605677627989
			},
			'orthogVtr': {
				'x': - 0.7821465319171007,
				'y': - 0.2171644206641486,
				'z': 0.5840260413779992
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
				'x': - 0.31019070215734157,
				'y': 0.9364725097120681,
				'z': 0.16371000839507735
			},
			'orthogVtr': {
				'x': - 0.9505653550078893,
				'y': - 0.3081294290371031,
				'z': - 0.038493646488669785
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
				'x': - 0.8449163995376522,
				'y': - 0.5318339196024198,
				'z': - 0.057174817469383056
			},
			'orthogVtr': {
				'x': 0.5129631273417518,
				'y': - 0.8359217921318981,
				'z': 0.19520140221516127
			},
			'minZoom': 0.8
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
				'x': 0.10546994750558769,
				'y': - 0.24660960287219538,
				'z': - 0.9633586009085022
			},
			'orthogVtr': {
				'x': 0.07555588492843746,
				'y': - 0.9639742369475359,
				'z': 0.2550391710190746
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
				'x': - 0.8577000646458115,
				'y': 0.021739695130975067,
				'z': - 0.513690553506859
			},
			'orthogVtr': {
				'x': - 0.13051050736559758,
				'y': 0.9571762819437923,
				'z': 0.25841937379274094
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
				'x': - 0.6330281579773945,
				'y': - 0.7492457538452442,
				'z': - 0.19469502189994106
			},
			'orthogVtr': {
				'x': 0.7643741529788428,
				'y': - 0.5651603651969431,
				'z': - 0.31036416653398374
			},
			'minZoom': 0.8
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
				'x': - 0.35146515095624287,
				'y': - 0.09543846040958887,
				'z': - 0.9313236536983008
			},
			'orthogVtr': {
				'x': - 0.9250625906923745,
				'y': - 0.11759214244891532,
				'z': 0.3611527257764866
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
				'x': - 0.2320869218283324,
				'y': 0.7154402933561761,
				'z': 0.6589998841871508
			},
			'orthogVtr': {
				'x': 0.763351828797185,
				'y': 0.5538626032811431,
				'z': - 0.3324608280062903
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
				'x': - 0.5594122557977458,
				'y': 0.013719922661474288,
				'z': 0.8287760202765525
			},
			'orthogVtr': {
				'x': - 0.3528994422585631,
				'y': 0.9007748188351967,
				'z': - 0.2531140245146719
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
				'x': 0.7871566025667127,
				'y': 0.6034471732377643,
				'z': 0.12742053267421927
			},
			'orthogVtr': {
				'x': 0.34779589400266897,
				'y': - 0.6049284987951702,
				'z': 0.7163096589187568
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.7871566025667127,
				'y': 0.6034471732377643,
				'z': 0.12742053267421927
			},
			'orthogVtr': {
				'x': 0.34779589400266897,
				'y': - 0.6049284987951702,
				'z': 0.7163096589187568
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
				'x': 0.21160436353688455,
				'y': 0.8921939595999591,
				'z': - 0.3990157036828211
			},
			'orthogVtr': {
				'x': 0.866630320177958,
				'y': 0.017467506258464216,
				'z': 0.49864493818082706
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8870257354193427,
				'y': 0.3190815437272478,
				'z': 0.3337249064070743
			},
			'orthogVtr': {
				'x': 0.09492029932197782,
				'y': - 0.833367952212094,
				'z': 0.5445071101486619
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
				'x': 0.8971684138113947,
				'y': - 0.4255302069789321,
				'z': - 0.11837601196025006
			},
			'orthogVtr': {
				'x': - 0.11322242164054748,
				'y': 0.03748616263085155,
				'z': - 0.992862261771019
			},
			'minZoom': 0.5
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
				'x': 0.7029306832815456,
				'y': 0.4850254470483691,
				'z': - 0.5202295360865906
			},
			'orthogVtr': {
				'x': - 0.32052229556786904,
				'y': 0.8689569169158913,
				'z': 0.3770667508385385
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
				'x': - 0.37287629425482394,
				'y': 0.92778804306083,
				'z': - 0.013138353631472187
			},
			'orthogVtr': {
				'x': - 0.7186560008242088,
				'y': - 0.2977253254718802,
				'z': - 0.6284052697519475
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
				'x': 0.6285205024281957,
				'y': - 0.7736124669919529,
				'z': 0.0805340235057997
			},
			'orthogVtr': {
				'x': - 0.31547051001133464,
				'y': - 0.1589133142603827,
				'z': 0.9355345615550335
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
				'x': 0.33191802696706385,
				'y': - 0.9054067564856694,
				'z': - 0.2647055509134468
			},
			'orthogVtr': {
				'x': 0.8001090414471095,
				'y': 0.12158244411362948,
				'z': 0.5874038058081885
			},
			'minZoom': 2.5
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
				'x': - 0.22701919271676574,
				'y': 0.30772517327021776,
				'z': - 0.9239954025178061
			},
			'orthogVtr': {
				'x': 0.6647748162325282,
				'y': - 0.6443899413818817,
				'z': - 0.3779365649799759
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
				'x': - 0.10742704512465558,
				'y': 0.9938795076889533,
				'z': 0.02574789645290049
			},
			'orthogVtr': {
				'x': - 0.943939780625662,
				'y': - 0.11009172135213668,
				'z': 0.31121938153351025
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
				'x': 0.5862134332620069,
				'y': 0.7490039143267765,
				'z': 0.3087830095493233
			},
			'orthogVtr': {
				'x': - 0.8098900374820354,
				'y': 0.5320086913867716,
				'z': 0.24707261984340168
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
				'x': 0.9296902155106117,
				'y': 0.028286011547482004,
				'z': - 0.36725468647053106
			},
			'orthogVtr': {
				'x': 0.1710323536248491,
				'y': 0.8498969586446365,
				'z': 0.4984205991932333
			},
			'minZoom': 0.5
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
				'x': 0.8163332285962391,
				'y': 0.4730357430502675,
				'z': 0.33141702685064595
			},
			'orthogVtr': {
				'x': 0.5629546309154663,
				'y': - 0.7799556316125915,
				'z': - 0.27340683284555056
			},
			'minZoom': 0.5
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
				'x': 0.4027768036777176,
				'y': - 0.13460597993707918,
				'z': 0.9053463848629097
			},
			'orthogVtr': {
				'x': - 0.7978445761709098,
				'y': 0.4331196142898194,
				'z': 0.41934643433812524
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
				'x': - 0.249199784300064,
				'y': 0.6444820491563212,
				'z': 0.7228709122796896
			},
			'orthogVtr': {
				'x': 0.3723688311973551,
				'y': 0.7528022209514047,
				'z': - 0.5427985535015248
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
				'x': - 0.9007120629878943,
				'y': - 0.30679793756917517,
				'z': - 0.30755943342936487
			},
			'orthogVtr': {
				'x': 0.0275826535346414,
				'y': - 0.7469430273108059,
				'z': 0.6643156713308491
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
				'x': - 0.3767871119805846,
				'y': 0.8838298998397515,
				'z': - 0.27726554130397335
			},
			'orthogVtr': {
				'x': 0.42950659960113746,
				'y': 0.4319019551069151,
				'z': 0.793085608288218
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
				'x': 0.8527825676573284,
				'y': - 0.5166414182082226,
				'z': 0.07644303298254543
			},
			'orthogVtr': {
				'x': - 0.18746641760387908,
				'y': - 0.1661943314581056,
				'z': 0.968109387653049
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.8150017294359608,
				'y': - 0.5357287462890122,
				'z': 0.22083226987013538
			},
			'orthogVtr': {
				'x': - 0.3132953023041535,
				'y': - 0.08679643550638214,
				'z': 0.9456809358010427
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
				'x': - 0.474962745447309,
				'y': - 0.8800059036376715,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.26307238043467013,
				'y': 0.14198720661544093,
				'z': 0.9542706931526193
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
				'x': 0.7030970189928563,
				'y': 0.6778207048633871,
				'z': - 0.2149736587162719
			},
			'orthogVtr': {
				'x': 0.41970122082866035,
				'y': - 0.15152275014215635,
				'z': 0.8949255507718449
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
				'x': 0.7098527966158086,
				'y': - 0.663977373262584,
				'z': - 0.23503841160975078
			},
			'orthogVtr': {
				'x': - 0.643038232178404,
				'y': - 0.4747460366632881,
				'z': - 0.6009309716010426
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
				'x': - 0.022102706127994365,
				'y': 0.9351328271444579,
				'z': - 0.3536072199187013
			},
			'orthogVtr': {
				'x': 0.9818579893131637,
				'y': - 0.04632177008299686,
				'z': - 0.1838727343525659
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
				'x': 0.6350270419624741,
				'y': - 0.7691374270152244,
				'z': 0.07189071108836285
			},
			'orthogVtr': {
				'x': - 0.2529366979780638,
				'y': - 0.2949583238998739,
				'z': - 0.9214242312735923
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
				'x': 0.0697836869428369,
				'y': 0.7046043542540615,
				'z': - 0.7061607047994677
			},
			'orthogVtr': {
				'x': 0.36398837484133995,
				'y': - 0.6770663181338834,
				'z': - 0.6396043025410217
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
				'x': - 0.1450734952597202,
				'y': 0.9197163779325397,
				'z': - 0.364795100208018
			},
			'orthogVtr': {
				'x': - 0.8800588668052531,
				'y': 0.048544862848697634,
				'z': 0.4723767429165574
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
				'x': 0.49462151880989325,
				'y': 0.42448998501761814,
				'z': - 0.758391591296961
			},
			'orthogVtr': {
				'x': - 0.30951104932618506,
				'y': - 0.72936535191238,
				'z': - 0.6101058053934036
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
				'x': - 0.7706984768739926,
				'y': - 0.6166667832245838,
				'z': - 0.16045540256268112
			},
			'orthogVtr': {
				'x': 0.6253317623369156,
				'y': - 0.780345788998264,
				'z': - 0.004542753051249723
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
				'x': - 0.1914622678093858,
				'y': 0.6624592710609057,
				'z': - 0.7242167591203207
			},
			'orthogVtr': {
				'x': 0.9440225455767848,
				'y': 0.32624382768842586,
				'z': 0.0488507762265083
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
				'x': - 0.19937538208489164,
				'y': 0.2467063513200762,
				'z': 0.9483593376125101
			},
			'orthogVtr': {
				'x': - 0.6423234159921363,
				'y': - 0.7637857914747489,
				'z': 0.06365448931132091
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
				'x': - 0.9589963687261235,
				'y': 0.2294140213364221,
				'z': 0.16641866356980814
			},
			'orthogVtr': {
				'x': - 0.06583677447977791,
				'y': 0.3907992108307202,
				'z': - 0.9181184541986864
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
				'x': 0.5341792073411736,
				'y': - 0.8333775361829928,
				'z': - 0.1418959359175589
			},
			'orthogVtr': {
				'x': 0.7614068277334541,
				'y': 0.4013681508107098,
				'z': 0.5090807894584802
			},
			'minZoom': 1.3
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
				'x': - 0.1586322192842197,
				'y': 0.4571233903608545,
				'z': 0.8751422884251229
			},
			'orthogVtr': {
				'x': - 0.9395281654563401,
				'y': 0.20258925096457958,
				'z': - 0.2761239245481174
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
				'x': 0.9989627081137118,
				'y': 0.0455357859064604,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.005989666582074059,
				'y': - 0.1314011261783888,
				'z': 0.9913111862242284
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9989627081137118,
				'y': 0.0455357859064604,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.005989666582074059,
				'y': - 0.1314011261783888,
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
				'x': 0.7896822226329447,
				'y': 0.11540753529745526,
				'z': - 0.6025637626459615
			},
			'orthogVtr': {
				'x': - 0.5176437534019631,
				'y': - 0.4018479383435929,
				'z': - 0.7553563258574932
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
				'x': 0.47200621810097965,
				'y': 0.5317087470960197,
				'z': 0.7032040517058982
			},
			'orthogVtr': {
				'x': 0.7971737579950855,
				'y': - 0.5980321303189995,
				'z': - 0.08289493754212143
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
				'x': 0.9318765741159513,
				'y': - 0.35952365847367185,
				'z': - 0.048464312763353674
			},
			'orthogVtr': {
				'x': 0.17479470007108563,
				'y': 0.5620409594073067,
				'z': - 0.8084285823593652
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
				'x': - 0.841765710848071,
				'y': - 0.4270335642749108,
				'z': - 0.3302617492582317
			},
			'orthogVtr': {
				'x': 0.1987122043081686,
				'y': - 0.8139202357284078,
				'z': 0.5459370931992085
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
				'x': 0.03033407809405242,
				'y': 0.6013580345256226,
				'z': - 0.7984036310148295
			},
			'orthogVtr': {
				'x': 0.8088424670586152,
				'y': - 0.484056534643199,
				'z': - 0.33386095122333564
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
				'x': 0.9341214687995558,
				'y': - 0.06540522805941769,
				'z': - 0.3509120084440772
			},
			'orthogVtr': {
				'x': - 0.34001140598687746,
				'y': - 0.46231903993459883,
				'z': - 0.8189342764305191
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
				'x': 0.6620372128868464,
				'y': - 0.7494132981148891,
				'z': 0.009297169546744576
			},
			'orthogVtr': {
				'x': - 0.48623381811931665,
				'y': - 0.42003642561671456,
				'z': 0.7662545760204279
			},
			'minZoom': 0.7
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
				'x': - 0.7004963711290969,
				'y': 0.7126294921728585,
				'z': - 0.03826278767183889
			},
			'orthogVtr': {
				'x': 0.6100079451312787,
				'y': 0.6257254917949738,
				'z': 0.4861665514971726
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
				'x': - 0.06880165983151798,
				'y': 0.9927456683929647,
				'z': 0.09860207650670261
			},
			'orthogVtr': {
				'x': 0.9757819382467493,
				'y': 0.08753687310940762,
				'z': - 0.2004667175309764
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
				'x': - 0.03057490043607298,
				'y': - 0.3177146021682023,
				'z': 0.9476933085299407
			},
			'orthogVtr': {
				'x': - 0.9991238520805076,
				'y': 0.036823210207806996,
				'z': - 0.01988917780603095
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.09933631938197068,
				'y': - 0.3198066116080676,
				'z': 0.9422611245421355
			},
			'orthogVtr': {
				'x': - 0.9946434496765716,
				'y': - 0.004716822306802853,
				'z': 0.10325773386442011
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
				'x': - 0.0003327344520758363,
				'y': 0.8801891813221975,
				'z': 0.4746228970152457
			},
			'orthogVtr': {
				'x': 0.21917069158314034,
				'y': 0.4631473809154753,
				'z': - 0.8587541624365519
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
				'x': 0.5600834994002083,
				'y': 0.5830929918057637,
				'z': - 0.5884802771602635
			},
			'orthogVtr': {
				'x': 0.8062559012315791,
				'y': - 0.5469322961045723,
				'z': 0.2254251210647
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9590626220816307,
				'y': 0.05505240524856353,
				'z': - 0.27779150383381995
			},
			'orthogVtr': {
				'x': 0.20962106644380035,
				'y': - 0.7975597822681155,
				'z': 0.5656477722146531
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
				'x': 0.5306714195713925,
				'y': 0.214389716573449,
				'z': 0.8200151790531925
			},
			'orthogVtr': {
				'x': - 0.623674470864701,
				'y': 0.7539145301351549,
				'z': 0.20650190227386359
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
				'x': - 0.7483687506400626,
				'y': - 0.32626052230687863,
				'z': - 0.5774931035514403
			},
			'orthogVtr': {
				'x': - 0.509705193120642,
				'y': - 0.27425495772292646,
				'z': 0.8154660227564634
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
				'x': 0.4589625676834119,
				'y': 0.8397647025310191,
				'z': 0.29008379108188487
			},
			'orthogVtr': {
				'x': - 0.8005191797233464,
				'y': 0.24924491137395852,
				'z': 0.5450192813554839
			},
			'minZoom': 1.3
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
				'x': 0.02961972800687729,
				'y': 0.9995612396010554,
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
				'x': - 0.6445301659324945,
				'y': 0.7330953726032572,
				'z': - 0.21714520457685207
			},
			'orthogVtr': {
				'x': 0.156884601447895,
				'y': 0.40476908579930126,
				'z': 0.9008602605341927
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
				'x': - 0.09120723830447983,
				'y': - 0.27734806124270334,
				'z': 0.9564304954390485
			},
			'orthogVtr': {
				'x': - 0.8988000327786194,
				'y': 0.4364511872100521,
				'z': 0.04085171061398918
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
				'x': - 0.12996177350178323,
				'y': 0.495769908921885,
				'z': - 0.8586746385190711
			},
			'orthogVtr': {
				'x': 0.8282901289499466,
				'y': - 0.42174944821523563,
				'z': - 0.3688670020674469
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
				'x': 0.33639330260468897,
				'y': 0.049965690429238985,
				'z': 0.9403951168219875
			},
			'orthogVtr': {
				'x': - 0.4246528519108299,
				'y': - 0.8832524684627612,
				'z': 0.19883418297274127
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
				'x': - 0.924434049999315,
				'y': - 0.3763704355817448,
				'z': - 0.06137574783146568
			},
			'orthogVtr': {
				'x': - 0.1928366847579207,
				'y': 0.600224958478578,
				'z': - 0.7762370850654868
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
				'x': 0.17410286967826577,
				'y': 0.1899176235376298,
				'z': 0.9662398703425625
			},
			'orthogVtr': {
				'x': 0.9823250054354608,
				'y': - 0.10199590971351098,
				'z': - 0.1569535539512737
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
				'x': - 0.1390671766729418,
				'y': 0.2660750996883588,
				'z': 0.953868104979953
			},
			'orthogVtr': {
				'x': 0.19832717638240283,
				'y': 0.9511962102184605,
				'z': - 0.23641510267794108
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
				'x': - 0.38671882829264936,
				'y': 0.08657101181680685,
				'z': 0.9181252680092051
			},
			'orthogVtr': {
				'x': 0.9038307358629956,
				'y': - 0.16212873709628928,
				'z': 0.39598519355768613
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
				'x': - 0.5157699839393318,
				'y': 0.42218369280657875,
				'z': - 0.7454812225639366
			},
			'orthogVtr': {
				'x': - 0.4479247885649589,
				'y': - 0.8746323256796047,
				'z': - 0.18542297232361077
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
				'x': 0.3774159015583303,
				'y': - 0.041024847064638194,
				'z': - 0.9251346924498269
			},
			'orthogVtr': {
				'x': 0.9240596005013453,
				'y': - 0.04867998180266955,
				'z': 0.3791360100188137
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
				'x': 0.3244667760732326,
				'y': 0.9162027848453583,
				'z': 0.23514626993905907
			},
			'orthogVtr': {
				'x': 0.942935338343411,
				'y': - 0.33295400605652914,
				'z': - 0.0038180563256721423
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
				'x': - 0.9328104297864424,
				'y': 0.33958176779783544,
				'z': - 0.12061892497004623
			},
			'orthogVtr': {
				'x': 0.1902326427928959,
				'y': 0.7482898913087309,
				'z': 0.6355106452146951
			},
			'minZoom': 1.8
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
				'x': 0.30762505633583853,
				'y': 0.619887368679088,
				'z': - 0.7218770496881644
			},
			'orthogVtr': {
				'x': - 0.7841788731628934,
				'y': - 0.26452666679220754,
				'z': - 0.5613280123428539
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
				'x': 0.5862108965532187,
				'y': 0.5603491400420514,
				'z': 0.5851201808316007
			},
			'orthogVtr': {
				'x': - 0.32259749094375795,
				'y': - 0.5010545194324161,
				'z': 0.8030412364213575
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
				'x': 0.9079769416337464,
				'y': - 0.4189212545572804,
				'z': 0.009102523912780042
			},
			'orthogVtr': {
				'x': - 0.11939310066325758,
				'y': - 0.2378296274367955,
				'z': 0.96394105412483
			},
			'minZoom': 0.5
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
				'x': 0.6615256933070603,
				'y': - 0.6600655818895999,
				'z': 0.3559454799535417
			},
			'orthogVtr': {
				'x': 0.11165254907299035,
				'y': - 0.38266272684003966,
				'z': - 0.917116647855031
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
				'x': 0.3511693272560919,
				'y': - 0.47592039455404794,
				'z': - 0.806337324971394
			},
			'orthogVtr': {
				'x': 0.8322301624713924,
				'y': 0.5532671930602169,
				'z': 0.035893867945781394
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
				'x': 0.9266382600980236,
				'y': - 0.2810423834998453,
				'z': 0.2497132627619793
			},
			'orthogVtr': {
				'x': 0.3091088190471033,
				'y': 0.947609600718119,
				'z': - 0.08054677283512005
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
				'x': 0.019906888276021023,
				'y': 0.5846109961201031,
				'z': 0.8110694785372131
			},
			'orthogVtr': {
				'x': - 0.9538798705368001,
				'y': 0.2541396249952889,
				'z': - 0.15976934496940057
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
				'x': - 0.9512759078197829,
				'y': - 0.15401930842481576,
				'z': - 0.26711832553007164
			},
			'orthogVtr': {
				'x': 0.2357897762285457,
				'y': 0.19486658292605402,
				'z': - 0.952066277254276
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
				'x': 0.8758683710426545,
				'y': 0.14208251904526925,
				'z': 0.4611584916152337
			},
			'orthogVtr': {
				'x': - 0.4043281752915958,
				'y': 0.7377159204705328,
				'z': 0.5406421620163224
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
				'x': 0.4972027719550957,
				'y': - 0.8673448373628038,
				'z': 0.02241286818460836
			},
			'orthogVtr': {
				'x': 0.793803691629082,
				'y': 0.46516948546063674,
				'z': 0.39178188951549053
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
				'x': - 0.25527341439474593,
				'y': 0.9529344399131062,
				'z': - 0.16355866571583116
			},
			'orthogVtr': {
				'x': - 0.3945722405146086,
				'y': - 0.2571098280180806,
				'z': - 0.8821605768519669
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
				'x': - 0.9938048785957743,
				'y': 0.10544841310719828,
				'z': - 0.03510691459544738
			},
			'orthogVtr': {
				'x': - 0.008456014860250431,
				'y': - 0.38670964082053433,
				'z': - 0.9221627565181413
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
				'x': - 0.29363709329211807,
				'y': 0.48747080752424826,
				'z': 0.8222830834053522
			},
			'orthogVtr': {
				'x': - 0.7047123880542399,
				'y': 0.47081707084819147,
				'z': - 0.5307652361645586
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
				'x': - 0.9444792282689473,
				'y': - 0.3285711298463302,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.18425947159909667,
				'y': - 0.5296547010035567,
				'z': 0.8279579366313574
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
				'x': - 0.4729867526406927,
				'y': - 0.7304838397856337,
				'z': 0.4926224635950425
			},
			'orthogVtr': {
				'x': 0.7461569272294604,
				'y': - 0.03476671046072907,
				'z': 0.6648617268208705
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
				'x': 0.6953104063627816,
				'y': 0.4518672598118828,
				'z': - 0.5588912401476014
			},
			'orthogVtr': {
				'x': - 0.1993526438565364,
				'y': 0.8683748889176959,
				'z': 0.45407441646121005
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
				'x': - 0.2281670125522398,
				'y': 0.796953321104544,
				'z': - 0.5592899233523019
			},
			'orthogVtr': {
				'x': - 0.8024915089260574,
				'y': - 0.47921630699506546,
				'z': - 0.3554702648768118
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
				'x': - 0.8127818818604464,
				'y': 0.42669164184949476,
				'z': - 0.39663567072966827
			},
			'orthogVtr': {
				'x': 0.44678468403348726,
				'y': 0.019632942111771717,
				'z': - 0.8944260694418141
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
				'x': - 0.6498993038732571,
				'y': - 0.5603491175958771,
				'z': - 0.5134586266044984
			},
			'orthogVtr': {
				'x': - 0.7562415457101241,
				'y': 0.5440614949590068,
				'z': 0.3634498785870384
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
				'x': - 0.9518553933086453,
				'y': 0.07548070940411417,
				'z': - 0.29710936157767914
			},
			'orthogVtr': {
				'x': 0.05040748990498624,
				'y': - 0.917479064476552,
				'z': - 0.3945773070118323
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
				'x': - 0.8345852475854442,
				'y': - 0.3811774214637851,
				'z': - 0.3977074777760191
			},
			'orthogVtr': {
				'x': 0.43554023950190673,
				'y': - 0.8986251944763313,
				'z': - 0.052701609339732614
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
				'x': 0.08751356470472547,
				'y': 0.7297512085038004,
				'z': 0.6780888951162044
			},
			'orthogVtr': {
				'x': - 0.29293531894602687,
				'y': 0.6694560871691752,
				'z': - 0.6826547050054862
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
				'x': 0.5724265286487673,
				'y': 0.2141885984758782,
				'z': 0.7914866477598098
			},
			'orthogVtr': {
				'x': 0.6974423107716637,
				'y': - 0.6347672985197963,
				'z': - 0.33263298073907477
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
				'x': 0.4905736339479727,
				'y': 0.5678018028509935,
				'z': - 0.6610133299368796
			},
			'orthogVtr': {
				'x': 0.5903587809696884,
				'y': - 0.7745154268362688,
				'z': - 0.22716153575069875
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
				'x': 0.5130149098239901,
				'y': - 0.20752914309019355,
				'z': 0.8329149758928178
			},
			'orthogVtr': {
				'x': 0.5990751625368076,
				'y': - 0.6083725132815823,
				'z': - 0.520568760794334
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
				'x': - 0.17301448514754636,
				'y': 0.7540701476671221,
				'z': 0.6335962439333221
			},
			'orthogVtr': {
				'x': 0.030049158578192417,
				'y': 0.6470395089879621,
				'z': - 0.7618641098498862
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
				'x': - 0.1678164525091163,
				'y': 0.982821041242254,
				'z': 0.07681431610544545
			},
			'orthogVtr': {
				'x': - 0.6542134771244462,
				'y': - 0.05273979112198726,
				'z': - 0.7544688467929945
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
				'x': 0.021527092733552994,
				'y': - 0.6807845364004295,
				'z': - 0.7321673301073284
			},
			'orthogVtr': {
				'x': - 0.9664825793249128,
				'y': - 0.20156647729204372,
				'z': 0.1590043367129958
			},
			'minZoom': 0.5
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
				'x': - 0.7031157147603668,
				'y': 0.675168783446257,
				'z': - 0.2231040239814598
			},
			'orthogVtr': {
				'x': - 0.5654421827791142,
				'y': - 0.7211273925936174,
				'z': - 0.40031290459479557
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
				'x': - 0.6682735990769255,
				'y': - 0.15702757775744874,
				'z': 0.7271538603352121
			},
			'orthogVtr': {
				'x': - 0.67929535763409,
				'y': 0.5272796848668558,
				'z': - 0.5104252648757536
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
				'x': 0.5555186304918894,
				'y': 0.6843463679846787,
				'z': 0.47230191594211657
			},
			'orthogVtr': {
				'x': 0.4367700459219274,
				'y': 0.2431778298976658,
				'z': - 0.8660810989922474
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
				'x': - 0.1385611632868651,
				'y': - 0.1047121270681006,
				'z': - 0.9848026068575696
			},
			'orthogVtr': {
				'x': 0.9825036790851115,
				'y': 0.11042162050318875,
				'z': - 0.14997861950848274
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
				'x': - 0.27364044325438786,
				'y': - 0.8150637157925815,
				'z': - 0.5106780267584773
			},
			'orthogVtr': {
				'x': - 0.95445495051524,
				'y': 0.29573940830694145,
				'z': 0.03942017010632182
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
				'x': 0.0732984033045665,
				'y': - 0.6177917829132606,
				'z': 0.782918039795901
			},
			'orthogVtr': {
				'x': 0.6117382288601927,
				'y': - 0.5921509294067784,
				'z': - 0.5245318066177528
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
				'x': - 0.36218858253920405,
				'y': - 0.9321048388879022,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5640396144161476,
				'y': 0.21916923925111398,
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
				'x': - 0.46748825118419784,
				'y': 0.8621757913350899,
				'z': 0.19521178202263265
			},
			'orthogVtr': {
				'x': - 0.8062842825571227,
				'y': - 0.3253248504385152,
				'z': - 0.49403380186835755
			},
			'minZoom': 0.5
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
				'x': 0.615035791673122,
				'y': - 0.6860934015267268,
				'z': 0.3885959589888989
			},
			'orthogVtr': {
				'x': - 0.31246662895803695,
				'y': 0.24040900285020886,
				'z': 0.919003872209562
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
				'x': 0.4506126195507671,
				'y': - 0.0890365035364317,
				'z': - 0.8882684099637917
			},
			'orthogVtr': {
				'x': - 0.25244601433518354,
				'y': - 0.9671102584283862,
				'z': - 0.031124875724417772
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
				'x': - 0.2982509234190474,
				'y': 0.12045760112817024,
				'z': 0.9468560360530698
			},
			'orthogVtr': {
				'x': 0.5432932265100839,
				'y': 0.8370505464289477,
				'z': 0.06464404652605547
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
				'x': - 0.8015337403125539,
				'y': 0.5617262876406041,
				'z': - 0.20495668057926955
			},
			'orthogVtr': {
				'x': - 0.27757527531035653,
				'y': - 0.045945103479407945,
				'z': 0.9596046133708646
			},
			'minZoom': 1.8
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
				'x': - 0.12237247960316536,
				'y': 0.14191549548374877,
				'z': 0.9822855839201626
			},
			'orthogVtr': {
				'x': 0.5461821453282277,
				'y': - 0.8167456048517412,
				'z': 0.18604214866534546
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
				'x': 0.6153755385247809,
				'y': 0.6497556023761768,
				'z': 0.4462405223263658
			},
			'orthogVtr': {
				'x': - 0.5321300190817717,
				'y': 0.7601014976435464,
				'z': - 0.3729388100909736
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
				'x': - 0.9768201912669106,
				'y': - 0.1698803556615035,
				'z': - 0.13024200049752516
			},
			'orthogVtr': {
				'x': 0.13330115338872495,
				'y': - 0.9588047361867106,
				'z': 0.25084712549911375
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
				'x': - 0.18856266431030147,
				'y': 0.15153664403521297,
				'z': - 0.9702993183254051
			},
			'orthogVtr': {
				'x': 0.9748061319267902,
				'y': 0.14875622816712633,
				'z': - 0.16620646720094637
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.24289880019502824,
				'y': 0.14296150398925647,
				'z': - 0.9594593171369725
			},
			'orthogVtr': {
				'x': 0.9627061057652465,
				'y': 0.15701521671830027,
				'z': - 0.22032515889298576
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
				'x': - 0.11829914047868034,
				'y': 0.9580065260410543,
				'z': 0.26120644981461694
			},
			'orthogVtr': {
				'x': 0.9260634831128842,
				'y': 0.011510870678315799,
				'z': 0.3771921593843911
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
				'x': - 0.7182424943213617,
				'y': 0.3626155990025436,
				'z': 0.5938330124799862
			},
			'orthogVtr': {
				'x': 0.41932341981114185,
				'y': 0.9066473836584181,
				'z': - 0.04645849010928471
			},
			'minZoom': 0.5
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
				'x': - 0.07135808492107192,
				'y': 0.6934862978369563,
				'z': 0.7169273173961147
			},
			'orthogVtr': {
				'x': - 0.9974437223594517,
				'y': - 0.0523124791807465,
				'z': - 0.04867674236927634
			},
			'minZoom': 0.5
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
				'x': - 0.8826641743049702,
				'y': 0.46962325151355216,
				'z': - 0.01891975254499694
			},
			'orthogVtr': {
				'x': 0.13447913847182166,
				'y': 0.2909175612476308,
				'z': 0.9472498793209781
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
				'x': - 0.016141376344314475,
				'y': 0.9998697194983511,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.09649390168721529,
				'y': - 0.0015577473261677189,
				'z': 0.9953323567333909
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
				'x': 0.203234708052481,
				'y': 0.7790385372439907,
				'z': 0.5931227621087949
			},
			'orthogVtr': {
				'x': - 0.44092958760515466,
				'y': - 0.4680462478522389,
				'z': 0.7658418953320515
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
				'x': - 0.9259021890463289,
				'y': 0.10839097047066348,
				'z': - 0.36187917022073
			},
			'orthogVtr': {
				'x': 0.016982350767387785,
				'y': - 0.9450405178647341,
				'z': - 0.32651189772559414
			},
			'minZoom': 1.6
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
				'x': 0.2552641230280521,
				'y': 0.8053400351256536,
				'z': 0.5350398632985497
			},
			'orthogVtr': {
				'x': - 0.5617495799999885,
				'y': 0.5739233741329742,
				'z': - 0.595860193328652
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
				'x': 0.8374174254000685,
				'y': - 0.4026837762615315,
				'z': - 0.36956438136280567
			},
			'orthogVtr': {
				'x': - 0.3245298437120559,
				'y': 0.1777291667990627,
				'z': - 0.9290278380162456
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
				'x': - 0.020626386775322136,
				'y': 0.4957583375780515,
				'z': 0.8682155394200461
			},
			'orthogVtr': {
				'x': 0.31180360712687377,
				'y': - 0.8218988798723011,
				'z': 0.47671872403685495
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
				'x': 0.5322078118459634,
				'y': 0.817817474618412,
				'z': 0.2189278950222985
			},
			'orthogVtr': {
				'x': - 0.07597768223045769,
				'y': 0.3036863742454856,
				'z': - 0.9497378469348888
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
				'x': - 0.702008349894079,
				'y': - 0.4147230275864028,
				'z': 0.5789551684444662
			},
			'orthogVtr': {
				'x': 0.2786241962214664,
				'y': - 0.9080865457131553,
				'z': - 0.3126457784373417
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
				'x': 0.23278615489087706,
				'y': 0.7804159055702264,
				'z': 0.5803116580115586
			},
			'orthogVtr': {
				'x': - 0.8333605305756046,
				'y': 0.46766015648757,
				'z': - 0.2946255320110063
			},
			'minZoom': 7.5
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
				'x': 0.4209864439777867,
				'y': 0.8445722757769237,
				'z': - 0.33085961520851404
			},
			'orthogVtr': {
				'x': 0.642646209610029,
				'y': - 0.5351320346799439,
				'z': - 0.5483060776000628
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
				'x': 0.5937962570117459,
				'y': - 0.8039251594023632,
				'z': - 0.03332181325687163
			},
			'orthogVtr': {
				'x': - 0.6756185898768836,
				'y': - 0.4756795374593428,
				'z': - 0.5632659217947038
			},
			'minZoom': 2.5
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
				'x': - 0.1203317256071794,
				'y': 0.07647580109877365,
				'z': 0.9897836772036098
			},
			'orthogVtr': {
				'x': 0.9889623488406645,
				'y': - 0.07759022762259672,
				'z': 0.12622689552163602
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
				'x': - 0.40390393944654795,
				'y': - 0.7948900639168686,
				'z': 0.4527818392844353
			},
			'orthogVtr': {
				'x': - 0.7677696043996012,
				'y': 0.025443635551114285,
				'z': - 0.6402206306969669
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
				'x': 0.9229673377884243,
				'y': - 0.3782708660704697,
				'z': 0.07101017714416445
			},
			'orthogVtr': {
				'x': 0.20650754682370615,
				'y': 0.33102534266458217,
				'z': - 0.9207479870293777
			},
			'minZoom': 0.5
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
				'x': - 0.7082944941793423,
				'y': 0.6168746145363369,
				'z': 0.34319763905929646
			},
			'orthogVtr': {
				'x': - 0.5901880240448991,
				'y': - 0.25074635991756883,
				'z': - 0.767335884252826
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
				'x': 0.9920142667574162,
				'y': 0.1261257093131529,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.10950089810006756,
				'y': 0.8612554389550543,
				'z': 0.4962344427643204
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
				'x': - 0.9896683128254952,
				'y': 0.1224532992895177,
				'z': - 0.07457761113262945
			},
			'orthogVtr': {
				'x': - 0.09146876437879496,
				'y': - 0.9397917777281953,
				'z': - 0.3292793337843942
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
				'x': 0.6181320949615661,
				'y': 0.7365798491031033,
				'z': 0.2745229299597306
			},
			'orthogVtr': {
				'x': 0.7692655542861726,
				'y': - 0.6386608416925196,
				'z': - 0.01851583855487335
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
				'x': - 0.5244343641852628,
				'y': - 0.5520467336265976,
				'z': 0.6482383832771735
			},
			'orthogVtr': {
				'x': 0.5525377634161796,
				'y': - 0.7999080102799614,
				'z': - 0.2341990501453822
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
				'x': - 0.8657738471323111,
				'y': 0.4354049325474179,
				'z': 0.24669452838499648
			},
			'orthogVtr': {
				'x': 0.2239416601333604,
				'y': - 0.1037647757675119,
				'z': 0.9690629516015108
			},
			'minZoom': 0.5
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
				'x': - 0.8788384554912616,
				'y': - 0.45550331367033065,
				'z': - 0.1419848597037101
			},
			'orthogVtr': {
				'x': 0.35618240437252224,
				'y': - 0.8243540717911244,
				'z': 0.4399709753345136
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
				'x': 0.026811214335850986,
				'y': - 0.7999985246941927,
				'z': - 0.5994026353570298
			},
			'orthogVtr': {
				'x': 0.674841261643949,
				'y': 0.4568479125271921,
				'z': - 0.5795509092412421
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
				'x': - 0.3791025247537467,
				'y': - 0.33052040476673783,
				'z': - 0.864313333090591
			},
			'orthogVtr': {
				'x': - 0.7602697486006589,
				'y': 0.6437139118314594,
				'z': 0.08730583644482867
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
				'x': - 0.7276176497607985,
				'y': - 0.520997505605022,
				'z': 0.446244501265749
			},
			'orthogVtr': {
				'x': - 0.6821819381734544,
				'y': 0.6179420090054697,
				'z': - 0.39086503647191717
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
				'x': 0.6178175850182883,
				'y': - 0.33749439249685537,
				'z': - 0.710210508705235
			},
			'orthogVtr': {
				'x': - 0.7860705536492705,
				'y': - 0.28790174014661246,
				'z': - 0.5469969585894259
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
				'x': - 0.3097427646278623,
				'y': 0.9085183546589493,
				'z': 0.28045288197571544
			},
			'orthogVtr': {
				'x': - 0.8739361458308539,
				'y': - 0.38822460241077394,
				'z': 0.29243336179941753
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
				'x': 0.7376754810211305,
				'y': - 0.6613211229480914,
				'z': - 0.13597520745679736
			},
			'orthogVtr': {
				'x': - 0.3749698872622419,
				'y': - 0.23381580445357267,
				'z': - 0.8970661922256741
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
				'x': - 0.43199823481895216,
				'y': 0.5149725999926438,
				'z': 0.7403922922141518
			},
			'orthogVtr': {
				'x': 0.6380776953962667,
				'y': - 0.405652809025532,
				'z': 0.6544483579072411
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
				'x': - 0.2608745396325861,
				'y': - 0.8970507835786927,
				'z': 0.356713282977155
			},
			'orthogVtr': {
				'x': - 0.9451258176889831,
				'y': 0.31260801867587606,
				'z': 0.09493900882816618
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
				'x': 0.5682023627629753,
				'y': - 0.7584795605463848,
				'z': 0.31914703693428753
			},
			'orthogVtr': {
				'x': - 0.07409219618348463,
				'y': 0.33910603960305463,
				'z': 0.9378259115472551
			},
			'minZoom': 1.5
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
				'x': 0.33001221545897097,
				'y': - 0.5436788562868922,
				'z': 0.7716898592533393
			},
			'orthogVtr': {
				'x': - 0.7110202750789099,
				'y': 0.3945566202827634,
				'z': 0.5820440205154203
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
				'x': 0.5422914820130808,
				'y': - 0.7421571564583349,
				'z': - 0.39385619666794
			},
			'orthogVtr': {
				'x': - 0.2745312102539881,
				'y': - 0.5995581675892525,
				'z': 0.7517729832027076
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
				'x': - 0.6427457298258096,
				'y': 0.2699698060620995,
				'z': - 0.7169339095101305
			},
			'orthogVtr': {
				'x': 0.541337004647928,
				'y': - 0.5021306894496927,
				'z': - 0.6744027121176084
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
				'x': - 0.985484467428001,
				'y': - 0.10478379691132117,
				'z': - 0.13356915947551723
			},
			'orthogVtr': {
				'x': - 0.09384434030858549,
				'y': 0.9918883860464542,
				'z': - 0.08573604503478514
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
				'x': 0.3656584420657025,
				'y': 0.6946690296972353,
				'z': - 0.6194585078321106
			},
			'orthogVtr': {
				'x': 0.917618544645207,
				'y': - 0.38046021913131545,
				'z': 0.11500533979674295
			},
			'minZoom': 1.4
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.5670311060048432,
				'y': - 0.5884586247470686,
				'z': 0.5763611470108937
			},
			'orthogVtr': {
				'x': - 0.8088297809512384,
				'y': 0.5301240289995688,
				'z': - 0.2544855581828491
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
				'x': 0.7921330617071712,
				'y': - 0.47202468548784227,
				'z': 0.3869339851195895
			},
			'orthogVtr': {
				'x': 0.10848802268055649,
				'y': - 0.5149705908121496,
				'z': - 0.8503150237020682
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
				'x': 0.6226520716175739,
				'y': - 0.21509358978891988,
				'z': 0.7523557305836511
			},
			'orthogVtr': {
				'x': 0.7726404284352315,
				'y': 0.01685852822637697,
				'z': - 0.6346200110093143
			},
			'minZoom': 1.3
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
				'x': 0.8692674095225146,
				'y': - 0.11805726580032078,
				'z': 0.48003817841268587
			},
			'orthogVtr': {
				'x': 0.2540771988116894,
				'y': - 0.7262889057345936,
				'z': - 0.6387090123450995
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
				'x': 0.870457168842042,
				'y': - 0.48440819775326116,
				'z': 0.08748151325242473
			},
			'orthogVtr': {
				'x': 0.4747636054888463,
				'y': 0.7792404071600812,
				'z': - 0.40912578353389295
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
				'x': - 0.8387713512025797,
				'y': 0.3985411596660982,
				'z': 0.37098189235298296
			},
			'orthogVtr': {
				'x': 0.13080844049680873,
				'y': - 0.5138945120030036,
				'z': 0.8478216690012045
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
				'x': 0.49938182799994585,
				'y': - 0.8660918384864794,
				'z': 0.022421355234299535
			},
			'orthogVtr': {
				'x': 0.11833927135894273,
				'y': 0.09382455076043589,
				'z': 0.9885306118319438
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
				'x': - 0.9492570330365333,
				'y': 0.10502179962450334,
				'z': - 0.29644815201702407
			},
			'orthogVtr': {
				'x': - 0.31332030488737883,
				'y': - 0.3974076157591139,
				'z': 0.8624949701197895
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
				'x': - 0.3040014990879176,
				'y': 0.4857235038787979,
				'z': - 0.8195460733430441
			},
			'orthogVtr': {
				'x': - 0.8621630961413053,
				'y': 0.22570288520121762,
				'z': 0.4535780013006413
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
				'x': 0.9040800048779198,
				'y': - 0.29078847857755813,
				'z': 0.3131795100361599
			},
			'orthogVtr': {
				'x': 0.38143368620518986,
				'y': 0.21855104067779813,
				'z': - 0.8981891703013191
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
				'x': 0.7833292042700706,
				'y': - 0.5840634896756172,
				'z': 0.21275619324841877
			},
			'orthogVtr': {
				'x': - 0.565016888325712,
				'y': - 0.5263272873546198,
				'z': 0.6354018433185868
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
				'x': 0.479399898363234,
				'y': 0.8150066099872928,
				'z': 0.32548419796718503
			},
			'orthogVtr': {
				'x': - 0.06670265606178852,
				'y': - 0.3359699215671528,
				'z': 0.9395078325785602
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
				'x': - 0.33132285953907537,
				'y': 0.9420346104234645,
				'z': 0.052876795583333386
			},
			'orthogVtr': {
				'x': - 0.8976460534144947,
				'y': - 0.29745775100124067,
				'z': - 0.3251929414342602
			},
			'minZoom': 1.3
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
				'x': - 0.6691814961988315,
				'y': - 0.45438301934610237,
				'z': - 0.5879899632434323
			},
			'orthogVtr': {
				'x': 0.7311100397536947,
				'y': - 0.2610209207874439,
				'z': - 0.6303540185345264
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
				'x': 0.04783703553542684,
				'y': 0.7740587842812781,
				'z': 0.6313039018635734
			},
			'orthogVtr': {
				'x': 0.8280237391362566,
				'y': - 0.38421692675060554,
				'z': 0.4083552872501254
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
				'x': 0.222855055155943,
				'y': - 0.5988080638439538,
				'z': 0.7692623265615554
			},
			'orthogVtr': {
				'x': 0.9704523308596287,
				'y': 0.06138960345783291,
				'z': - 0.2333529303788658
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
				'x': - 0.3526637552689871,
				'y': - 0.9149460600269927,
				'z': 0.19621922169007416
			},
			'orthogVtr': {
				'x': 0.653133335107313,
				'y': - 0.39084343042841785,
				'z': - 0.6485817292080813
			},
			'minZoom': 1.3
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
				'x': - 0.6214285097953006,
				'y': - 0.051702430203966365,
				'z': 0.7817630497309245
			},
			'orthogVtr': {
				'x': - 0.7834229567963084,
				'y': 0.029971161244563078,
				'z': - 0.6207658175658368
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.24626648572311877,
				'y': - 0.0594409316565004,
				'z': 0.9673776892472723
			},
			'orthogVtr': {
				'x': - 0.9691634227680405,
				'y': 0.006179598623766906,
				'z': - 0.2463413739699151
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
				'x': 0.6200256505862921,
				'y': - 0.761937395372108,
				'z': 0.18713524026386155
			},
			'orthogVtr': {
				'x': 0.47074209817067236,
				'y': 0.5520876019093319,
				'z': 0.6881868618535782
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
				'x': 0.051959274272728104,
				'y': 0.4769635571842034,
				'z': 0.8773858894096958
			},
			'orthogVtr': {
				'x': 0.9973133739231705,
				'y': 0.02064426188769351,
				'z': - 0.07028405683435303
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
				'x': 0.5362222377117175,
				'y': 0.09745333894578077,
				'z': 0.8384322026924762
			},
			'orthogVtr': {
				'x': - 0.18323164186969468,
				'y': 0.9830654238217071,
				'z': 0.002921969196218774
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
				'x': - 0.20508523857842711,
				'y': - 0.9780849651432477,
				'z': 0.03591442437185444
			},
			'orthogVtr': {
				'x': 0.9367060850830113,
				'y': - 0.18550577182962935,
				'z': 0.29693318909537897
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
				'x': - 0.8195530432223765,
				'y': 0.5380350383821262,
				'z': - 0.1971068411245164
			},
			'orthogVtr': {
				'x': - 0.36348289808465145,
				'y': - 0.7540747117877395,
				'z': - 0.5470388577077687
			},
			'minZoom': 0.5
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
				'x': 0.7806504284542823,
				'y': 0.42892234771021226,
				'z': - 0.4545443082790776
			},
			'orthogVtr': {
				'x': - 0.4320183212174182,
				'y': - 0.15519582586007133,
				'z': - 0.888411180573553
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
				'x': 0.6514271555344072,
				'y': 0.7056579350523354,
				'z': - 0.2787284336590462
			},
			'orthogVtr': {
				'x': 0.6363809053398877,
				'y': - 0.7082185565065853,
				'z': - 0.3056890896622149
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
				'x': 0.8068763939285382,
				'y': - 0.5636529081560736,
				'z': - 0.17676505324322236
			},
			'orthogVtr': {
				'x': 0.43218722794436476,
				'y': 0.3592924348291681,
				'z': 0.8271173715237117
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
				'x': 0.1134369765748017,
				'y': 0.42824819453994434,
				'z': 0.8965129872003227
			},
			'orthogVtr': {
				'x': 0.760801768888732,
				'y': - 0.6177746086751627,
				'z': 0.1988346079836869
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
				'x': - 0.9349610296718986,
				'y': 0.2859997334522887,
				'z': - 0.20988574382287842
			},
			'orthogVtr': {
				'x': - 0.35468978505947796,
				'y': - 0.7645765823310691,
				'z': 0.5381615056146278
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
				'x': 0.4275970559195588,
				'y': - 0.8570116256790649,
				'z': 0.28756187372433817
			},
			'orthogVtr': {
				'x': 0.8828734527631443,
				'y': 0.46424750483763283,
				'z': 0.07077231561928923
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
				'x': - 0.24656544570765312,
				'y': - 0.2690641586660786,
				'z': 0.9310262936696803
			},
			'orthogVtr': {
				'x': 0.8118272919206778,
				'y': 0.4673306066712835,
				'z': 0.3500550701832338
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
				'x': - 0.7339130944807009,
				'y': 0.5239255955564768,
				'z': 0.4322887230434692
			},
			'orthogVtr': {
				'x': - 0.4190048460706407,
				'y': - 0.8501159661587372,
				'z': 0.3189636077224418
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
				'x': 0.027242765379811795,
				'y': - 0.9548809855389815,
				'z': 0.29573659765163285
			},
			'orthogVtr': {
				'x': 0.9716209826073583,
				'y': - 0.04424645476223142,
				'z': - 0.23236806449700673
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
				'x': - 0.380121108930342,
				'y': 0.1482417642857416,
				'z': 0.912979913178279
			},
			'orthogVtr': {
				'x': 0.5867580898238962,
				'y': - 0.724383191314049,
				'z': 0.361917029397466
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
				'x': 0.544181499544721,
				'y': 0.7765236246684211,
				'z': 0.3176122728816946
			},
			'orthogVtr': {
				'x': 0.731331272803206,
				'y': - 0.2535441044105706,
				'z': - 0.6331429195202962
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
				'x': - 0.7184263070818888,
				'y': 0.6906642437801558,
				'z': - 0.0827438436154933
			},
			'orthogVtr': {
				'x': - 0.6237442586476745,
				'y': - 0.5869816982598648,
				'z': 0.5161352397502306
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
				'x': 0.4291807677889775,
				'y': - 0.7527198307150649,
				'z': 0.49921611052563974
			},
			'orthogVtr': {
				'x': 0.9011415330810081,
				'y': 0.31938398307911314,
				'z': - 0.2931515115242135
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
				'x': - 0.9865202592199515,
				'y': 0.16230891265123681,
				'z': - 0.020822944618205004
			},
			'orthogVtr': {
				'x': 0.1589821870004396,
				'y': 0.9205120012454253,
				'z': - 0.35690659811734976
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
				'x': - 0.042879418156024404,
				'y': - 0.5166116450166324,
				'z': 0.8551454634925044
			},
			'orthogVtr': {
				'x': 0.09456272669994528,
				'y': 0.8499914941285097,
				'z': 0.5182396652401816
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
				'x': - 0.6143081039444839,
				'y': - 0.7890662541435496,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.07091256539466799,
				'y': 0.055207231794141255,
				'z': 0.995953598129338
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
				'x': - 0.8647426861092845,
				'y': 0.1853536827899922,
				'z': - 0.4667591446310257
			},
			'orthogVtr': {
				'x': 0.4894464064699315,
				'y': 0.10279553793832086,
				'z': - 0.8659534009250396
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
				'x': - 0.08604435995834366,
				'y': - 0.5464801102649932,
				'z': - 0.8330401294080135
			},
			'orthogVtr': {
				'x': - 0.36586988099446704,
				'y': - 0.7603873926671268,
				'z': 0.5366099544864811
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
				'x': - 0.1029720953880683,
				'y': 0.9946842451609408,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3011970960489531,
				'y': 0.031180644768273907,
				'z': 0.9530519800742836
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
				'x': - 0.6162166230390335,
				'y': - 0.6914687557748328,
				'z': 0.3770252422286531
			},
			'orthogVtr': {
				'x': 0.501127433398322,
				'y': 0.02505937240488859,
				'z': 0.8650105914671127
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
				'x': - 0.6831114335245557,
				'y': 0.4000834991394664,
				'z': 0.6109762377575313
			},
			'orthogVtr': {
				'x': - 0.6962606471733959,
				'y': - 0.10429159733964424,
				'z': - 0.7101720734596861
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
				'x': 0.8500138779662441,
				'y': - 0.5267581143942892,
				'z': 0.0015153166533527788
			},
			'orthogVtr': {
				'x': 0.5163858134022274,
				'y': 0.8338376201152301,
				'z': 0.19509104284279322
			},
			'minZoom': 0.5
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
				'x': 0.6277124080899392,
				'y': - 0.7675509974600205,
				'z': - 0.12977903924770573
			},
			'orthogVtr': {
				'x': 0.7710287107960702,
				'y': 0.6359892606581108,
				'z': - 0.03213078672706487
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
				'x': - 0.4271059047651424,
				'y': - 0.726714436243533,
				'z': 0.5380210723289498
			},
			'orthogVtr': {
				'x': 0.24117994382512775,
				'y': - 0.6650269072293234,
				'z': - 0.7068036837464199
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
				'x': - 0.6908395482016653,
				'y': 0.6471237171900678,
				'z': - 0.3224462952037569
			},
			'orthogVtr': {
				'x': 0.6681997895316564,
				'y': 0.7417879258263285,
				'z': 0.05709390832762855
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
				'x': 0.8660487361504554,
				'y': 0.4630871700540985,
				'z': 0.18844059950946096
			},
			'orthogVtr': {
				'x': - 0.4996080868161503,
				'y': 0.8157439645823685,
				'z': 0.29146791218819396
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
				'x': - 0.7574016841598981,
				'y': 0.45082534862999535,
				'z': 0.4723337737917895
			},
			'orthogVtr': {
				'x': - 0.405792402284931,
				'y': - 0.8917210806426645,
				'z': 0.2004146715819569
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
				'x': 0.2955938913503669,
				'y': - 0.9368757118826603,
				'z': 0.18678370346661857
			},
			'orthogVtr': {
				'x': - 0.8628931627567384,
				'y': - 0.17794565818979458,
				'z': 0.4730229723798556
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
				'x': 0.38188425577246,
				'y': - 0.8281979887674014,
				'z': 0.4101859414884251
			},
			'orthogVtr': {
				'x': - 0.609333000788719,
				'y': - 0.5593220906330038,
				'z': - 0.5620249932874346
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
				'x': - 0.305854019351534,
				'y': 0.9027085744845801,
				'z': 0.3026062596816674
			},
			'orthogVtr': {
				'x': 0.9395863997721892,
				'y': 0.23487092671472815,
				'z': 0.24902418586816183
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
				'x': - 0.6264314285068491,
				'y': 0.7793469359356906,
				'z': 0.014213332702755684
			},
			'orthogVtr': {
				'x': 0.6659368890010466,
				'y': 0.5445723229789288,
				'z': - 0.50987159649557
			},
			'minZoom': 1.4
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
				'x': - 0.8681314219951662,
				'y': - 0.49633439750298414,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.1892357043098603,
				'y': 0.3309894738330887,
				'z': 0.9244651515476646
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
				'x': 0.42337492205695965,
				'y': - 0.8683792310186234,
				'z': 0.25820764223540665
			},
			'orthogVtr': {
				'x': 0.8073882731792212,
				'y': 0.2323797131563323,
				'z': - 0.5423318589628088
			},
			'minZoom': 0.5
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
				'x': 0.454837163310566,
				'y': 0.5294072067847155,
				'z': 0.7161362749337609
			},
			'orthogVtr': {
				'x': 0.7391796780097931,
				'y': 0.22409294914343958,
				'z': - 0.6351344375496693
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
				'x': - 0.9943740780313663,
				'y': - 0.1059254121505793,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.039691548960932854,
				'y': 0.3726041428808224,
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
				'x': - 0.20304923994637947,
				'y': - 0.10957436545433917,
				'z': - 0.9730182241831222
			},
			'orthogVtr': {
				'x': 0.41339086421243615,
				'y': - 0.9104085295492566,
				'z': 0.01625738938625322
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
				'x': - 0.7237428931639008,
				'y': - 0.3391772186698547,
				'z': 0.6009617616205944
			},
			'orthogVtr': {
				'x': 0.4687302594361061,
				'y': - 0.8807663113699397,
				'z': 0.06739917391742725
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
				'x': 0.4509774573729327,
				'y': 0.4945194040616447,
				'z': - 0.7430140590513483
			},
			'orthogVtr': {
				'x': - 0.32562855004808233,
				'y': - 0.6839337483863718,
				'z': - 0.6528404668919893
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
				'x': 0.7702488935043014,
				'y': - 0.6005348125450161,
				'z': 0.21464990327722464
			},
			'orthogVtr': {
				'x': - 0.13541818452153162,
				'y': - 0.48291380814152307,
				'z': - 0.8651336134997556
			},
			'minZoom': 2.1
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
				'x': 0.2299100801391133,
				'y': 0.807895290775252,
				'z': - 0.5426292972127451
			},
			'orthogVtr': {
				'x': 0.05690419284654824,
				'y': - 0.5677709547818118,
				'z': - 0.8212174229414725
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
				'x': 0.7384630068338165,
				'y': - 0.1484258015694061,
				'z': - 0.6577554020807721
			},
			'orthogVtr': {
				'x': 0.6284558768094434,
				'y': - 0.2020159378559848,
				'z': 0.7511542929091469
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
				'x': - 0.5386108141513752,
				'y': - 0.4330677891762047,
				'z': 0.7227383211489667
			},
			'orthogVtr': {
				'x': 0.8326361380630505,
				'y': - 0.4048159438901002,
				'z': 0.3779432671232763
			},
			'minZoom': 0.5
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
				'x': - 0.6231235241298959,
				'y': 0.66752425315682,
				'z': - 0.4075885733474
			},
			'orthogVtr': {
				'x': 0.7741211915700983,
				'y': 0.6007362581131338,
				'z': - 0.19963048101510428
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
				'x': 0.06928314823031768,
				'y': 0.8624024620275447,
				'z': - 0.5014597081123521
			},
			'orthogVtr': {
				'x': 0.9975921635209273,
				'y': - 0.05832259781588834,
				'z': 0.03752798776435888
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
				'x': 0.12754570437908058,
				'y': - 0.7449751422975393,
				'z': 0.6547855608160625
			},
			'orthogVtr': {
				'x': - 0.7704688153190722,
				'y': 0.3413148412591208,
				'z': 0.5384068942325005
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
				'x': 0.9632604131938176,
				'y': 0.12363310021010143,
				'z': - 0.23842028627219358
			},
			'orthogVtr': {
				'x': 0.0184126879840861,
				'y': 0.8552532506459567,
				'z': 0.5178830468172567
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
				'x': - 0.8051500459943361,
				'y': 0.5244076843608498,
				'z': - 0.2770017762011823
			},
			'orthogVtr': {
				'x': - 0.5483730624824694,
				'y': - 0.48039091477408075,
				'z': 0.684479037915786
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
				'x': 0.8734652788623196,
				'y': 0.4778543521575161,
				'z': 0.09334679826373897
			},
			'orthogVtr': {
				'x': - 0.4855420073293684,
				'y': 0.8406569396966581,
				'z': 0.23988511595848805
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
				'x': - 0.3437425888960804,
				'y': - 0.5324721949307571,
				'z': 0.7735078501247691
			},
			'orthogVtr': {
				'x': 0.8388208147458032,
				'y': - 0.5444039576066257,
				'z': - 0.0019929102916025343
			},
			'minZoom': 1.9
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
				'x': 0.2579676937228543,
				'y': - 0.2742833180628322,
				'z': - 0.9264023588202671
			},
			'orthogVtr': {
				'x': 0.33250815521129407,
				'y': - 0.8750775679869572,
				'z': 0.3516782289593919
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
				'x': - 0.029652735194451385,
				'y': 0.8895374910942986,
				'z': - 0.45589885636306265
			},
			'orthogVtr': {
				'x': - 0.9572209569230248,
				'y': 0.10606789978009096,
				'z': 0.26921671616675186
			},
			'minZoom': 1.8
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
				'x': - 0.1945016311596513,
				'y': - 0.9805937711122735,
				'z': 0.02459616905221316
			},
			'orthogVtr': {
				'x': - 0.980834507659607,
				'y': 0.1947216273324337,
				'z': 0.006867054182474453
			},
			'minZoom': 0.5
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
				'x': 0.5027298810085694,
				'y': - 0.8550174022626864,
				'z': - 0.12731028461627622
			},
			'orthogVtr': {
				'x': - 0.5729025779401202,
				'y': - 0.21926075673518097,
				'z': - 0.7897514525124221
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
				'x': - 0.829320002144872,
				'y': 0.5301462447216988,
				'z': 0.17655960254234335
			},
			'orthogVtr': {
				'x': - 0.008243511191772246,
				'y': 0.3043343958841257,
				'z': - 0.9525295900942267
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
				'x': - 0.11209880586946541,
				'y': - 0.7409473686183936,
				'z': - 0.662141113857249
			},
			'orthogVtr': {
				'x': 0.39791830076522394,
				'y': 0.577111501009333,
				'z': - 0.7131643157918599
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
				'x': 0.06408275564300003,
				'y': 0.9430472171053343,
				'z': - 0.32642816474545233
			},
			'orthogVtr': {
				'x': - 0.9851256755403596,
				'y': 0.11203965483810749,
				'z': 0.1302862968040315
			},
			'minZoom': 0.6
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
				'x': 0.46318070329179895,
				'y': 0.8698636412980569,
				'z': 0.16970822503874106
			},
			'orthogVtr': {
				'x': 0.7006032783093422,
				'y': - 0.4766502877206364,
				'z': 0.5309986343090133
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
				'x': - 0.17451630507547783,
				'y': - 0.5453641445087791,
				'z': - 0.8198304758588879
			},
			'orthogVtr': {
				'x': 0.9721879961797957,
				'y': - 0.22750411761255113,
				'z': - 0.0556091409144983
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
				'x': - 0.6438304446424082,
				'y': - 0.7375034094233147,
				'z': - 0.20388987135349748
			},
			'orthogVtr': {
				'x': 0.6300495901137362,
				'y': - 0.6621742451342805,
				'z': 0.4056633864158304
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
				'x': 0.6043242121151369,
				'y': 0.6417992691689017,
				'z': - 0.47210797996399395
			},
			'orthogVtr': {
				'x': 0.43308634548481206,
				'y': - 0.7619776699689715,
				'z': - 0.4814833827073031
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
				'x': 0.8353580991406351,
				'y': - 0.07250149649476756,
				'z': - 0.5449040091669027
			},
			'orthogVtr': {
				'x': - 0.30803985016087304,
				'y': - 0.8827455953890075,
				'z': - 0.3547839688235271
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
				'x': 0.08233898965339354,
				'y': - 0.951376811542061,
				'z': 0.2968205741570487
			},
			'orthogVtr': {
				'x': 0.8399865344974639,
				'y': 0.2265283356202803,
				'z': 0.4930593625761981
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
				'x': - 0.5210573100114311,
				'y': 0.7259404642699483,
				'z': - 0.44889834263358935
			},
			'orthogVtr': {
				'x': 0.8169683509221468,
				'y': 0.27192562740140536,
				'z': - 0.5085461304089336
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
				'x': - 0.8591581321220195,
				'y': 0.4082759888950508,
				'z': 0.30847693738814697
			},
			'orthogVtr': {
				'x': 0.1142603100432786,
				'y': 0.7406791796646599,
				'z': - 0.6620716988061794
			},
			'minZoom': 0.5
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
				'x': 0.5489286462965794,
				'y': - 0.8149330345046065,
				'z': - 0.18590720951086984
			},
			'orthogVtr': {
				'x': - 0.5445216141775399,
				'y': - 0.5173824712641636,
				'z': 0.660160276086098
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
				'x': 0.016736980427413117,
				'y': 0.9094792997372829,
				'z': - 0.415412177042939
			},
			'orthogVtr': {
				'x': - 0.9281621054717485,
				'y': 0.16862576373387655,
				'z': 0.3317837515180902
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
				'x': - 0.18447018464124185,
				'y': - 0.357847125226647,
				'z': - 0.9153776193164493
			},
			'orthogVtr': {
				'x': - 0.27261093407279624,
				'y': - 0.8761879896971552,
				'z': 0.3974643195739908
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
				'x': 0.22556626270578523,
				'y': - 0.08910896002601217,
				'z': 0.9701440379510804
			},
			'orthogVtr': {
				'x': - 0.11069023608784262,
				'y': 0.9870156404295171,
				'z': 0.11639500497155283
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
				'x': 0.09604820101167803,
				'y': 0.5149255700411955,
				'z': 0.8518370738587105
			},
			'orthogVtr': {
				'x': - 0.9942428484308947,
				'y': 0.008794939574332007,
				'z': 0.10678861073122445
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
				'x': - 0.42008097515716813,
				'y': - 0.731743560586558,
				'z': 0.5367339525790306
			},
			'orthogVtr': {
				'x': - 0.8391060667752164,
				'y': 0.5384422573821298,
				'z': 0.07733656422587287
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
				'x': - 0.2602995427954843,
				'y': 0.6514095644633554,
				'z': - 0.7126778566407993
			},
			'orthogVtr': {
				'x': - 0.9322246362489351,
				'y': - 0.3617463272963758,
				'z': 0.0098398301877764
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
				'x': - 0.37943676785646396,
				'y': 0.7691565500959638,
				'z': - 0.5142236290205994
			},
			'orthogVtr': {
				'x': - 0.8248168136686087,
				'y': - 0.029405229457887677,
				'z': 0.5646348876664397
			},
			'minZoom': 0.5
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
				'x': - 0.881196773263914,
				'y': 0.40390287547230086,
				'z': 0.24567196416048967
			},
			'orthogVtr': {
				'x': - 0.11899501782187549,
				'y': - 0.6924374942226393,
				'z': 0.7115971489039593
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
				'x': - 0.08758399129087413,
				'y': - 0.40866781334781727,
				'z': - 0.9084710577685312
			},
			'orthogVtr': {
				'x': - 0.862870112679329,
				'y': 0.486837077297229,
				'z': - 0.13581174033732965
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
				'x': 0.1725971108679593,
				'y': 0.4992715958631868,
				'z': - 0.8490807446198859
			},
			'orthogVtr': {
				'x': - 0.9595366532083704,
				'y': - 0.1094833588289432,
				'z': - 0.2594278421627336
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
				'x': 0.7258569714650697,
				'y': - 0.6878402724660091,
				'z': - 0.0027233342511424103
			},
			'orthogVtr': {
				'x': - 0.5955889315947265,
				'y': - 0.6265164412838059,
				'z': - 0.5027434468622417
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
				'x': - 0.6113076712708488,
				'y': 0.7328016104896697,
				'z': - 0.29883897120214764
			},
			'orthogVtr': {
				'x': - 0.5852033329510874,
				'y': - 0.1643622767524303,
				'z': 0.7940542179748787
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
				'x': 0.43698743714071514,
				'y': - 0.32210149544034655,
				'z': 0.8398170076964876
			},
			'orthogVtr': {
				'x': 0.05685244861974001,
				'y': 0.9417063730920374,
				'z': 0.33159750596737114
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
				'x': - 0.30700926047371246,
				'y': 0.37918601981548083,
				'z': - 0.8729050786654171
			},
			'orthogVtr': {
				'x': - 0.8099107412373827,
				'y': 0.3775724387630216,
				'z': 0.44886929580319657
			},
			'minZoom': 1.8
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
				'x': 0.4139489192471017,
				'y': 0.9038944091529848,
				'z': - 0.1078016203780498
			},
			'orthogVtr': {
				'x': - 0.8883221993187156,
				'y': 0.37524670695596096,
				'z': - 0.26471414604487525
			},
			'minZoom': 0.5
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
				'x': - 0.7323269501136925,
				'y': - 0.550832531944341,
				'z': 0.4003507960388785
			},
			'orthogVtr': {
				'x': - 0.5517016693687216,
				'y': 0.8245716134298173,
				'z': 0.12532726096709318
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
				'x': 0.7015946931456339,
				'y': - 0.36160623539718395,
				'z': - 0.6140079943060677
			},
			'orthogVtr': {
				'x': 0.3120040498024196,
				'y': 0.9305748374067941,
				'z': - 0.19153053253256572
			},
			'minZoom': 0.5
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
				'x': 0.9254364573018431,
				'y': - 0.16269029590954218,
				'z': 0.342197649193386
			},
			'orthogVtr': {
				'x': 0.34604456110010023,
				'y': - 0.004974210245858111,
				'z': - 0.9382048917829566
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
				'x': - 0.06022522686543762,
				'y': 0.9976262091229,
				'z': - 0.033389652889458526
			},
			'orthogVtr': {
				'x': - 0.18551098385142845,
				'y': 0.02168111966515216,
				'z': 0.9824029743035904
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
				'x': 0.6611751595467265,
				'y': 0.14435460519038731,
				'z': - 0.7362127113536469
			},
			'orthogVtr': {
				'x': 0.7445518612017273,
				'y': - 0.24677741148248178,
				'z': 0.6202769020067161
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.05752926827411116,
				'y': 0.2662217800493158,
				'z': - 0.9621935081464743
			},
			'orthogVtr': {
				'x': 0.9940827173391765,
				'y': - 0.10422718784002803,
				'z': 0.030598111093963435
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
				'x': - 0.6511372340338837,
				'y': - 0.7589600137390001,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.4328818488553301,
				'y': - 0.37138384713909905,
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
				'x': - 0.9974255431283757,
				'y': 0.031609274211892024,
				'z': 0.0643672253469256
			},
			'orthogVtr': {
				'x': - 0.04638760622981171,
				'y': - 0.9689156137378742,
				'z': - 0.2430035461536039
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
				'x': 0.8844844897952359,
				'y': 0.4475367876577434,
				'z': - 0.13190152009984266
			},
			'orthogVtr': {
				'x': - 0.08472206444883415,
				'y': 0.43206244050714493,
				'z': 0.8978553443058283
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
				'x': - 0.43627772418726657,
				'y': - 0.267383586091731,
				'z': 0.8591669018687262
			},
			'orthogVtr': {
				'x': 0.40087104541081636,
				'y': 0.7970826560816986,
				'z': 0.45162112918350505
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
				'x': - 0.42533752691617016,
				'y': 0.8784681439413051,
				'z': 0.21767339818442435
			},
			'orthogVtr': {
				'x': - 0.08164229043038972,
				'y': - 0.27677620696695127,
				'z': 0.957459903949125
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
				'x': - 0.6438657497544736,
				'y': 0.5071211141827641,
				'z': - 0.572944213552368
			},
			'orthogVtr': {
				'x': - 0.4311437433715082,
				'y': 0.3781493590724644,
				'z': 0.8192180019901221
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
				'x': 0.9500924906158089,
				'y': - 0.31196836261943167,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.07295801180715247,
				'y': 0.22219195102419503,
				'z': 0.9722694407484013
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
				'x': - 0.3481782527597513,
				'y': 0.937160844844642,
				'z': - 0.022393195288823973
			},
			'orthogVtr': {
				'x': - 0.9162289221554812,
				'y': - 0.3452587427832676,
				'z': - 0.20327558323006367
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
				'x': 0.11422270033898549,
				'y': 0.6155793350571809,
				'z': 0.7797533308539502
			},
			'orthogVtr': {
				'x': 0.9582234331501189,
				'y': - 0.2754387374303351,
				'z': 0.07708017958452648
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
				'x': - 0.48907318870182925,
				'y': 0.5085990537878945,
				'z': - 0.7086144357681993
			},
			'orthogVtr': {
				'x': - 0.5158815237321729,
				'y': 0.4864156036837306,
				'z': 0.7051709820779382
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
				'x': 0.3300982801038551,
				'y': 0.6135953359074887,
				'z': 0.7173115705361603
			},
			'orthogVtr': {
				'x': - 0.7617405737089993,
				'y': 0.6219469006434439,
				'z': - 0.1814754835935115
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
				'x': - 0.9436908428063208,
				'y': 0.3193257081983635,
				'z': - 0.08647939226838679
			},
			'orthogVtr': {
				'x': - 0.3134988093229099,
				'y': - 0.7796696446999236,
				'z': 0.5420643335311894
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
				'x': 0.3595682609684211,
				'y': 0.8145033910527161,
				'z': 0.4552964876514774
			},
			'orthogVtr': {
				'x': 0.6045122757448705,
				'y': - 0.5750250701436108,
				'z': 0.551281304943396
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
				'x': 0.5886671889602575,
				'y': 0.8010704775869064,
				'z': - 0.10842984174254922
			},
			'orthogVtr': {
				'x': - 0.40090050870449334,
				'y': 0.40577744225381823,
				'z': 0.821354642939594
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
				'x': - 0.44846444062993496,
				'y': - 0.7549214941474758,
				'z': - 0.4785114242780652
			},
			'orthogVtr': {
				'x': - 0.5796175987500428,
				'y': - 0.1619005671203756,
				'z': 0.7986436286513124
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
				'x': 0.7615957687891455,
				'y': - 0.032245068824215434,
				'z': - 0.6472496740045468
			},
			'orthogVtr': {
				'x': - 0.6112426914193912,
				'y': 0.29607312058508733,
				'z': - 0.7339775742169425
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
				'x': 0.8845910002965416,
				'y': 0.4608115250243845,
				'z': - 0.0717739548796423
			},
			'orthogVtr': {
				'x': - 0.44293740557929495,
				'y': 0.8783075303894309,
				'z': 0.1799509288664612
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
				'x': - 0.04951175464617899,
				'y': - 0.5843268382416478,
				'z': 0.810006624826227
			},
			'orthogVtr': {
				'x': 0.9451052574489125,
				'y': - 0.28967968040476966,
				'z': - 0.15120097586661135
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
				'x': 0.6694399712566791,
				'y': - 0.12066056322444599,
				'z': - 0.7330014688704357
			},
			'orthogVtr': {
				'x': 0.0500746454849926,
				'y': - 0.9771470263670129,
				'z': 0.20658223239585877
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
				'x': - 0.7014231565715034,
				'y': - 0.6807508533074978,
				'z': - 0.21114883647887261
			},
			'orthogVtr': {
				'x': 0.6632426877890819,
				'y': - 0.7318856425467852,
				'z': 0.15637309016641543
			},
			'minZoom': 0.5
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
				'x': 0.10441953140158652,
				'y': 0.4691445173503562,
				'z': 0.8769264412149829
			},
			'orthogVtr': {
				'x': - 0.86063141746645,
				'y': - 0.3992596125529554,
				'z': 0.31607803633557563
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
				'x': 0.6962680405333318,
				'y': 0.4465148790985334,
				'z': 0.5619922405829967
			},
			'orthogVtr': {
				'x': - 0.10215588784102633,
				'y': 0.8366307253759127,
				'z': - 0.5381572297538944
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
				'x': 0.18582866052142594,
				'y': - 0.601608862874359,
				'z': 0.7768748194141918
			},
			'orthogVtr': {
				'x': - 0.7125291278309749,
				'y': - 0.6269307762545633,
				'z': - 0.3150556201328281
			},
			'minZoom': 0.5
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
				'x': - 0.2461343574231886,
				'y': 0.15728215112707045,
				'z': 0.9563891483244232
			},
			'orthogVtr': {
				'x': - 0.0278390473175407,
				'y': 0.9851913356742492,
				'z': - 0.16918339031016197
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
				'x': 0.9475805683294204,
				'y': - 0.28311868883762725,
				'z': 0.1481042692003027
			},
			'orthogVtr': {
				'x': 0.015085645603225312,
				'y': - 0.4233661753636794,
				'z': - 0.9058330446912745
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
				'x': - 0.13700069005817095,
				'y': - 0.8977816378919374,
				'z': - 0.41859161671927314
			},
			'orthogVtr': {
				'x': - 0.9157015117951008,
				'y': 0.2759451946556768,
				'z': - 0.29213865003215045
			},
			'minZoom': 0.5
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
				'x': 0.3745712186821879,
				'y': - 0.9193981138431202,
				'z': - 0.12001462576141862
			},
			'orthogVtr': {
				'x': 0.8463057283571815,
				'y': 0.2861399359876178,
				'z': 0.44932232437619046
			},
			'minZoom': 1.8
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
				'x': - 0.44112900608893324,
				'y': - 0.8725247844809804,
				'z': 0.21001357206954188
			},
			'orthogVtr': {
				'x': - 0.09684869951744286,
				'y': 0.2789295836328972,
				'z': 0.9554154158145862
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
				'y': 0.9999592165198774,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4662240814126916,
				'y': - 0.004210804953669862,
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
				'x': 0.044408034556040095,
				'y': 0.13555194897028888,
				'z': 0.9897745175529757
			},
			'orthogVtr': {
				'x': - 0.7577561509803543,
				'y': 0.6502115995278753,
				'z': - 0.055049900007542514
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
				'x': - 0.9613569148753746,
				'y': 0.17185420552732986,
				'z': 0.21507908839278667
			},
			'orthogVtr': {
				'x': - 0.17680625602359182,
				'y': - 0.9842381373612433,
				'z': - 0.003851855992980005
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
				'x': 0.6708665513372454,
				'y': 0.7175586263234407,
				'z': - 0.18721027772450968
			},
			'orthogVtr': {
				'x': - 0.16657837468448355,
				'y': 0.39181085190447684,
				'z': 0.9048402629289681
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
				'x': 0.3503439508671323,
				'y': - 0.6788350905949533,
				'z': 0.6453232026417073
			},
			'orthogVtr': {
				'x': 0.9117076168278697,
				'y': 0.08931050602961083,
				'z': - 0.4010147814367713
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
				'x': - 0.7760487655147484,
				'y': 0.613853051393757,
				'z': - 0.1446815290132389
			},
			'orthogVtr': {
				'x': - 0.5113846107957543,
				'y': - 0.4782208566835656,
				'z': 0.7139962129270097
			},
			'minZoom': 1.4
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
				'x': - 0.5978393627828733,
				'y': - 0.3447025510405708,
				'z': 0.7237183482636672
			},
			'orthogVtr': {
				'x': - 0.7574741398258082,
				'y': 0.5383796530973586,
				'z': - 0.3692970032723251
			},
			'minZoom': 0.5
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
				'x': 0.24664994514846977,
				'y': 0.9031896279013208,
				'z': 0.3513008690705597
			},
			'orthogVtr': {
				'x': 0.7062739358524951,
				'y': 0.0806878102934708,
				'z': - 0.7033253904171743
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
				'x': 0.21313432004156077,
				'y': 0.9178629295069477,
				'z': 0.33481547792380406
			},
			'orthogVtr': {
				'x': 0.14697700464569807,
				'y': 0.30866860265083595,
				'z': - 0.9397454196977811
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
				'x': 0.7038349598768029,
				'y': 0.7097331167892629,
				'z': 0.02992076516096604
			},
			'orthogVtr': {
				'x': - 0.6845311632190184,
				'y': 0.6663826082853525,
				'z': 0.29555254347886795
			},
			'minZoom': 0.5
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
				'x': 0.07932403081372483,
				'y': - 0.5890952508669367,
				'z': - 0.8041607324045886
			},
			'orthogVtr': {
				'x': - 0.017456382654993493,
				'y': - 0.8073999387059544,
				'z': 0.5897462282051694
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
				'x': 0.5770027033947354,
				'y': 0.777429594283023,
				'z': - 0.2503419785175898
			},
			'orthogVtr': {
				'x': - 0.7524783390292786,
				'y': 0.386838314075613,
				'z': - 0.5330407752272575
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
				'x': - 0.24980243968463753,
				'y': - 0.11550389809408167,
				'z': 0.9613831653678336
			},
			'orthogVtr': {
				'x': 0.8748504102912654,
				'y': 0.39861826282670415,
				'z': 0.2752094477924506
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
				'x': - 0.3917963005031514,
				'y': 0.6132569647798366,
				'z': - 0.6858655510091366
			},
			'orthogVtr': {
				'x': 0.6272293191455254,
				'y': - 0.3673479439466009,
				'z': - 0.6867596881606008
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
				'x': - 0.184544427246651,
				'y': - 0.4491507960321841,
				'z': 0.874189291169745
			},
			'orthogVtr': {
				'x': 0.9550677836624929,
				'y': 0.12793899382961246,
				'z': 0.2673520945642293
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
				'x': - 0.5898242030341599,
				'y': - 0.8075316770970151,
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
				'x': 0.7941269579831393,
				'y': - 0.05075407294035633,
				'z': - 0.6056289282096838
			},
			'orthogVtr': {
				'x': - 0.48626807271103506,
				'y': 0.5446965425658151,
				'z': - 0.68326352015803
			},
			'minZoom': 1.3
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
				'x': - 0.72479246346672,
				'y': 0.5905666941099809,
				'z': 0.35483357325632486
			},
			'orthogVtr': {
				'x': - 0.025819346335417104,
				'y': 0.49137806651227595,
				'z': - 0.8705635859059746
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
				'x': 0.7112084710195531,
				'y': - 0.3769340215407853,
				'z': 0.5933828900087366
			},
			'orthogVtr': {
				'x': 0.7025736486259672,
				'y': 0.40986137598987593,
				'z': - 0.5817249528154018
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
				'x': 0.6163440979809693,
				'y': 0.7124240931289736,
				'z': - 0.33551730866437396
			},
			'orthogVtr': {
				'x': 0.2793026729898963,
				'y': - 0.5961369722695126,
				'z': - 0.7527354961432585
			},
			'minZoom': 0.5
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
				'x': - 0.26473570261902735,
				'y': 0.46951545107385895,
				'z': - 0.84230056925169
			},
			'orthogVtr': {
				'x': 0.4550624915876634,
				'y': 0.8309185777026478,
				'z': 0.3201444142549375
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
				'x': 0.3450540158716002,
				'y': 0.9105964507671636,
				'z': - 0.22749028546539352
			},
			'orthogVtr': {
				'x': 0.03681556152134951,
				'y': 0.229058783126868,
				'z': 0.9727161396328872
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
				'x': - 0.5623464726245665,
				'y': 0.38622335634483695,
				'z': 0.731162063936879
			},
			'orthogVtr': {
				'x': 0.3984741688298943,
				'y': 0.9013526654812865,
				'z': - 0.16965172915448068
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
				'x': - 0.5592908585174022,
				'y': 0.8025874811883009,
				'z': - 0.20747787982984126
			},
			'orthogVtr': {
				'x': - 0.11189334240705431,
				'y': - 0.32108255683667264,
				'z': - 0.9404179239147896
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
				'x': - 0.36294834364653417,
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
				'x': 0.5595323199720704,
				'y': - 0.6921072316142256,
				'z': 0.45597276547395404
			},
			'orthogVtr': {
				'x': - 0.22722603360722382,
				'y': 0.40097514478935103,
				'z': 0.8874611331840332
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
				'x': 0.5480666919663982,
				'y': - 0.3576948007857691,
				'z': 0.7560934668728717
			},
			'orthogVtr': {
				'x': - 0.6423257557264653,
				'y': 0.3990205832452401,
				'z': 0.6543700770031083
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
				'x': - 0.06542366477183978,
				'y': 0.151409219995371,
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
				'x': - 0.3072800170906824,
				'y': - 0.07837597220596326,
				'z': 0.9483861017947912
			},
			'orthogVtr': {
				'x': - 0.6709510057822269,
				'y': 0.7245794457993624,
				'z': - 0.15750991894133914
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
				'x': 0.42550395390916035,
				'y': - 0.8714085712753706,
				'z': 0.24411777304303037
			},
			'orthogVtr': {
				'x': - 0.4295066063409729,
				'y': - 0.4319019404050741,
				'z': - 0.7930856126445572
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
				'x': - 0.6844852371499737,
				'y': 0.46883282397280424,
				'z': 0.5582792699800252
			},
			'orthogVtr': {
				'x': 0.035658315787969824,
				'y': 0.7864011253385766,
				'z': - 0.6166861070118135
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
				'x': 0.7654395675745076,
				'y': - 0.5083712794247153,
				'z': 0.3945388582223918
			},
			'orthogVtr': {
				'x': - 0.5372197910787938,
				'y': - 0.16730001415613416,
				'z': 0.8266834952608006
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
				'x': 0.27023773862334355,
				'y': 0.8904742042566784,
				'z': - 0.3660973315624912
			},
			'orthogVtr': {
				'x': 0.7397396119667868,
				'y': 0.05134418561683857,
				'z': 0.6709315025325397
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
				'x': 0.16439324057546162,
				'y': 0.9591155446612447,
				'z': 0.23037411842970157
			},
			'orthogVtr': {
				'x': 0.9260794011583815,
				'y': - 0.06965629618972288,
				'z': - 0.37084355616791176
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
				'x': - 0.9970536118474741,
				'y': 0.0190691676015241,
				'z': 0.07429981123052562
			},
			'orthogVtr': {
				'x': 0.06664009920265486,
				'y': 0.6950312716695587,
				'z': 0.7158845078500139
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
				'x': - 0.8329342261300846,
				'y': 0.483091557048834,
				'z': 0.2698946506494903
			},
			'orthogVtr': {
				'x': 0.31974779785344554,
				'y': 0.022092082087777284,
				'z': 0.9472451032741733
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
				'x': - 0.46494482106908525,
				'y': 0.6653587132341121,
				'z': 0.584058298532332
			},
			'orthogVtr': {
				'x': - 0.4945853413754691,
				'y': 0.3519626001229812,
				'z': - 0.7946745674873339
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
				'x': - 0.9115267232962909,
				'y': 0.3804897961072866,
				'z': 0.15603380330864955
			},
			'orthogVtr': {
				'x': 0.4089098241741827,
				'y': 0.7982448007864669,
				'z': 0.4422646195562255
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
				'x': 0.8730147250813778,
				'y': 0.10246719530307236,
				'z': - 0.4768078896975263
			},
			'orthogVtr': {
				'x': - 0.34991260071601155,
				'y': 0.8126311028481809,
				'z': - 0.46603847753582156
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
				'x': - 0.29296714948427177,
				'y': 0.7956729152517135,
				'z': - 0.5301649377862514
			},
			'orthogVtr': {
				'x': 0.7905760035079217,
				'y': - 0.11026464390300214,
				'z': - 0.6023547882953921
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
				'x': 0.6778170030507896,
				'y': 0.7173266916949066,
				'z': 0.16126539541168272
			},
			'orthogVtr': {
				'x': 0.7216782874974041,
				'y': - 0.6910409868924713,
				'z': 0.0405315160029031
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
				'x': - 0.90041163890029,
				'y': 0.43280513865780457,
				'z': - 0.04402945019293518
			},
			'orthogVtr': {
				'x': - 0.41079964605713865,
				'y': - 0.8125659324430404,
				'z': 0.4134975891493221
			},
			'minZoom': 1.4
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
				'x': 0.5175802157587913,
				'y': 0.32598618873683544,
				'z': 0.7911028536213957
			},
			'orthogVtr': {
				'x': - 0.8085289358847603,
				'y': - 0.11621030157773587,
				'z': 0.5768675113440422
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
				'x': 0.6848665049282325,
				'y': - 0.7155050997497308,
				'z': - 0.13787792665802318
			},
			'orthogVtr': {
				'x': - 0.527812261011115,
				'y': - 0.35666898596980573,
				'z': - 0.7708446351720983
			},
			'minZoom': 0.6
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
				'x': - 0.24117780372714662,
				'y': 0.957579984378307,
				'z': 0.15771442707435243
			},
			'orthogVtr': {
				'x': 0.08659223606048172,
				'y': 0.18309671340469225,
				'z': - 0.9792739035604114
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
				'x': - 0.5146880072900285,
				'y': 0.11688885432631341,
				'z': 0.8493722687291488
			},
			'orthogVtr': {
				'x': - 0.5586593316018739,
				'y': - 0.7972093651124025,
				'z': - 0.22881647534919283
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
				'x': - 0.2757701693850708,
				'y': 0.49658002131198725,
				'z': 0.823018284190039
			},
			'orthogVtr': {
				'x': - 0.025487380617167113,
				'y': 0.8521407684466483,
				'z': - 0.522691595666538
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
				'y': 0.33510591034234066,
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
				'x': 0.4337131637892555,
				'y': - 0.5132871803969775,
				'z': - 0.7405600326752958
			},
			'orthogVtr': {
				'x': 0.8454084500471559,
				'y': - 0.05253482398506956,
				'z': 0.5315304740630808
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
				'x': 0.22000854067887596,
				'y': 0.9667767073083647,
				'z': 0.13015006813040086
			},
			'orthogVtr': {
				'x': - 0.8995370756416862,
				'y': 0.14944612734034313,
				'z': 0.4104861807283863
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
				'x': 0.17452593343904968,
				'y': 0.5073464392668279,
				'z': 0.8438840495710885
			},
			'orthogVtr': {
				'x': 0.24028751228173337,
				'y': 0.8091818330395987,
				'z': - 0.5361778366550886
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
				'x': - 0.5868519955167338,
				'y': 0.30574308337324674,
				'z': - 0.7497505600714461
			},
			'orthogVtr': {
				'x': 0.7657551791291222,
				'y': - 0.09131426861471008,
				'z': - 0.636616611458016
			},
			'minZoom': 0.6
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
				'x': - 0.21922939102074238,
				'y': - 0.22554484325974591,
				'z': - 0.9492460154204553
			},
			'orthogVtr': {
				'x': 0.9737709582490387,
				'y': 0.010145898028586425,
				'z': - 0.22730416103525825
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
				'x': - 0.5510067306966531,
				'y': 0.7030887353734334,
				'z': 0.4495084125107918
			},
			'orthogVtr': {
				'x': 0.6158747777198428,
				'y': - 0.020861112244888264,
				'z': 0.7875678206760611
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
				'x': 0.7442406354301082,
				'y': 0.44138260551933217,
				'z': - 0.5012856193025632
			},
			'orthogVtr': {
				'x': - 0.6227298769328956,
				'y': 0.18720287516946882,
				'z': - 0.7597121717488966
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
				'x': 0.32247768997982584,
				'y': 0.8354502810237966,
				'z': 0.44500670489615646
			},
			'orthogVtr': {
				'x': - 0.94633196660312,
				'y': 0.29524325359179193,
				'z': 0.131480911898284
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
				'x': 0.5131280067913818,
				'y': - 0.23813862874804428,
				'z': - 0.8246148447271034
			},
			'orthogVtr': {
				'x': 0.6395239097652712,
				'y': 0.7468509668499255,
				'z': 0.18227123238150528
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
				'x': - 0.7747220535049953,
				'y': 0.1751561237136923,
				'z': - 0.6075574640629451
			},
			'orthogVtr': {
				'x': 0.6318249881387116,
				'y': 0.25176034487292775,
				'z': - 0.733085201810118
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
				'x': - 0.8897456288209886,
				'y': - 0.3992849445069279,
				'z': - 0.22118826615361634
			},
			'orthogVtr': {
				'x': 0.10518353689338872,
				'y': - 0.6508839795359552,
				'z': 0.7518553509485952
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
				'x': 0.5308633702344693,
				'y': 0.8474574220238448,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7544247980317382,
				'y': - 0.472585973599885,
				'z': 0.45552795926421474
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
				'x': - 0.27593157077026453,
				'y': 0.266310297364059,
				'z': 0.923547829714369
			},
			'orthogVtr': {
				'x': - 0.3325081552676497,
				'y': 0.8750775680415046,
				'z': - 0.3516782287703783
			},
			'minZoom': 0.5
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
				'x': - 0.258656006626754,
				'y': 0.10531838367359343,
				'z': - 0.9602109707227275
			},
			'orthogVtr': {
				'x': 0.8888292383459008,
				'y': 0.41519900128712556,
				'z': - 0.19388753026334604
			},
			'minZoom': 0.5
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
				'y': - 0.17544620856383888,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.04752700035124485,
				'y': 0.26669034526074276,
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
				'x': 0.44709894596599603,
				'y': 0.8066834917379329,
				'z': - 0.3864767479080622
			},
			'orthogVtr': {
				'x': - 0.15006750540620734,
				'y': - 0.35829553754738946,
				'z': - 0.9214684213768722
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
				'x': - 0.09879913524992345,
				'y': - 0.8873831358162891,
				'z': 0.450321997178371
			},
			'orthogVtr': {
				'x': - 0.8707101435925182,
				'y': - 0.1420003487408637,
				'z': - 0.4708500258071244
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.19981695378794473,
				'y': - 0.787921583969238,
				'z': 0.582454086168441
			},
			'orthogVtr': {
				'x': - 0.8532119363088768,
				'y': - 0.4321949864228931,
				'z': - 0.2919535672859176
			},
			'minZoom': 0.5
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
				'x': - 0.5279916825168417,
				'y': - 0.8295407597289658,
				'z': - 0.18189807899294888
			},
			'orthogVtr': {
				'x': - 0.7617307264282763,
				'y': 0.3678886416159397,
				'z': 0.5333143986290165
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
				'x': 0.2941434305018919,
				'y': 0.43014846121764927,
				'z': - 0.853493962254372
			},
			'orthogVtr': {
				'x': - 0.6684940174833339,
				'y': - 0.5456294680081238,
				'z': - 0.5053753379718523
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
				'x': 0.7391316663674887,
				'y': - 0.179827818399398,
				'z': 0.649111959143053
			},
			'orthogVtr': {
				'x': - 0.5507277865662679,
				'y': - 0.7161845483646134,
				'z': 0.42869406082612593
			},
			'minZoom': 0.6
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
				'x': - 0.16825290451735525,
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
				'x': 0.5156098308857172,
				'y': - 0.45019439206977496,
				'z': - 0.7290209267523997
			},
			'orthogVtr': {
				'x': 0.04336740364801056,
				'y': 0.8634629259792489,
				'z': - 0.5025445689291494
			},
			'minZoom': 1.3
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
				'x': 0.48134499572781514,
				'y': - 0.13286907551470947,
				'z': 0.8664022182910524
			},
			'orthogVtr': {
				'x': 0.01406073611273874,
				'y': 0.989487478729266,
				'z': 0.14393340521911038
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
				'x': - 0.0031801720320028676,
				'y': 0.23657130291257344,
				'z': - 0.971608926031505
			},
			'orthogVtr': {
				'x': - 0.10137745717799326,
				'y': - 0.9666843380618728,
				'z': - 0.2350404257186475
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
				'x': 0.5955735411033493,
				'y': 0.573033048372503,
				'z': 0.5629611732708873
			},
			'orthogVtr': {
				'x': 0.554074177572742,
				'y': - 0.8004616547826422,
				'z': 0.2286109029983564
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
				'x': 0.676806703339282,
				'y': 0.46330583510358236,
				'z': - 0.5720842503285555
			},
			'orthogVtr': {
				'x': - 0.5610242607706093,
				'y': 0.8277726120392157,
				'z': 0.006654440965648711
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
				'x': - 0.46396651196511723,
				'y': 0.6153292300764107,
				'z': 0.6372636929784204
			},
			'orthogVtr': {
				'x': 0.8787788532250257,
				'y': 0.41043620881773435,
				'z': 0.24349506281613623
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
				'x': 0.287197506297892,
				'y': - 0.957871386135045,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.9257801666533471,
				'y': - 0.277575631855656,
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
				'x': 0.20315305765369188,
				'y': 0.9154697830460545,
				'z': - 0.3473383242539834
			},
			'orthogVtr': {
				'x': - 0.16854209607361764,
				'y': 0.38213573146802776,
				'z': 0.9086065400306705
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
				'x': 0.3650336642500084,
				'y': - 0.7806902529467697,
				'z': 0.5072210099336588
			},
			'orthogVtr': {
				'x': - 0.22042279716997815,
				'y': 0.456853578906992,
				'z': 0.8617996274817223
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
				'y': - 0.13049543872847813,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.06474107164959161,
				'y': - 0.491875160716748,
				'z': 0.8682553886452626
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.9914489096625513,
				'y': - 0.13049543872847813,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.06474107164959161,
				'y': - 0.491875160716748,
				'z': 0.8682553886452626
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
				'x': - 0.9559250614293571,
				'y': - 0.2883896799063728,
				'z': - 0.055124127700851754
			},
			'orthogVtr': {
				'x': - 0.032303223912719815,
				'y': 0.2899070867557173,
				'z': - 0.9565094786637809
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
				'x': - 0.6657684907023295,
				'y': - 0.7050728507100702,
				'z': - 0.24418147345676625
			},
			'orthogVtr': {
				'x': 0.7458817008708482,
				'y': - 0.6199652518880092,
				'z': - 0.24352325301179756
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
				'x': 0.9563847074307088,
				'y': - 0.06146158686369946,
				'z': 0.2855709451832826
			},
			'orthogVtr': {
				'x': - 0.0040677145710143955,
				'y': - 0.980321559343677,
				'z': - 0.19736538192943207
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
				'x': - 0.11360993139292101,
				'y': - 0.9933764605686753,
				'z': - 0.017204391211161473
			},
			'orthogVtr': {
				'x': - 0.0056697181363429315,
				'y': 0.017964462916488295,
				'z': - 0.9998225504400151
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
				'x': - 0.5851931835925545,
				'y': - 0.6906155696256095,
				'z': - 0.42496949639651305
			},
			'orthogVtr': {
				'x': 0.7310392555127477,
				'y': - 0.6760963189996043,
				'z': 0.09206179628137395
			},
			'minZoom': 1.9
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
				'x': - 0.9317562145800534,
				'y': 0.33931754594219965,
				'z': - 0.12920510673813396
			},
			'orthogVtr': {
				'x': - 0.28354088805674027,
				'y': - 0.9022763232681412,
				'z': - 0.32481071606355577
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
				'x': 0.5452351057565461,
				'y': 0.22752635927433185,
				'z': 0.8068149944603261
			},
			'orthogVtr': {
				'x': - 0.5084312718808668,
				'y': 0.8549825792826584,
				'z': 0.10248136853485856
			},
			'minZoom': 0.5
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
				'x': 0.33657209992608533,
				'y': 0.7021779666333907,
				'z': - 0.6274275453994208
			},
			'orthogVtr': {
				'x': 0.828068725042697,
				'y': - 0.537949440865926,
				'z': - 0.1578372125900614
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
				'x': - 0.2026497690451091,
				'y': 0.8492262269133631,
				'z': 0.4875939772274234
			},
			'orthogVtr': {
				'x': 0.978974271470057,
				'y': 0.18753484824493755,
				'z': 0.08024996257581299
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
				'x': 0.27062056769970244,
				'y': - 0.5942644280567979,
				'z': 0.757373288335559
			},
			'orthogVtr': {
				'x': 0.4100503096248789,
				'y': 0.7829483914381895,
				'z': 0.46781466407210115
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
				'x': 0.45801198517836256,
				'y': - 0.7712569562197584,
				'z': 0.44202684184968793
			},
			'orthogVtr': {
				'x': 0.06417611345597218,
				'y': 0.5246386302040865,
				'z': 0.8489026647144335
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
				'x': - 0.21431278941620954,
				'y': 0.3824704188718572,
				'z': - 0.8987693847593106
			},
			'orthogVtr': {
				'x': - 0.0605074592731545,
				'y': 0.9131833215862957,
				'z': 0.40303234181505576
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
				'x': - 0.5539042900772503,
				'y': - 0.8313785135943226,
				'z': - 0.04471917449721024
			},
			'orthogVtr': {
				'x': 0.8130474406515952,
				'y': - 0.5285623069976031,
				'z': - 0.24408143491724657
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
				'x': - 0.3174126041883266,
				'y': 0.6994430187802259,
				'z': 0.640334835989726
			},
			'orthogVtr': {
				'x': - 0.72460352678997,
				'y': - 0.6144848956043852,
				'z': 0.31202250245391716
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
				'x': - 0.44417156478493874,
				'y': - 0.8574738735519756,
				'z': 0.25971171943574195
			},
			'orthogVtr': {
				'x': - 0.8959349311920943,
				'y': 0.42622853427673457,
				'z': - 0.12501934105618923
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
				'x': - 0.7021441359315483,
				'y': - 0.005270074099673117,
				'z': 0.7120153359977038
			},
			'orthogVtr': {
				'x': 0.37617228498186084,
				'y': 0.8462852447688816,
				'z': 0.37722101810211994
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
				'x': - 0.892266355879528,
				'y': - 0.4515094131526691,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4332348744190034,
				'y': 0.8561524773948865,
				'z': 0.2816211622690111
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
				'x': - 0.5131326056175437,
				'y': - 0.2089834414881267,
				'z': 0.8324787386089385
			},
			'orthogVtr': {
				'x': - 0.847455299033489,
				'y': 0.27711803144072933,
				'z': - 0.4527969884953685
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
				'x': 0.7555689738678334,
				'y': 0.1460791678379532,
				'z': 0.6385737251501039
			},
			'orthogVtr': {
				'x': 0.563328106872384,
				'y': 0.352629063511241,
				'z': - 0.7472042475620445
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
				'x': 0.4947774249160486,
				'y': 0.296271619257212,
				'z': - 0.8169568087825413
			},
			'orthogVtr': {
				'x': 0.3451773826018639,
				'y': 0.7957482480904293,
				'z': 0.49763169131511253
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
				'x': 0.27567464847453593,
				'y': - 0.8179583993450218,
				'z': - 0.5049233061855738
			},
			'orthogVtr': {
				'x': 0.5097402503410815,
				'y': 0.5697342999697549,
				'z': - 0.6446454099892318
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
				'x': 0.23298236828890187,
				'y': - 0.82027412798261,
				'z': - 0.5223691903518651
			},
			'orthogVtr': {
				'x': - 0.5406543714114541,
				'y': - 0.5557416606491694,
				'z': 0.6315410179019164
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
				'x': - 0.9610179249311065,
				'y': 0.02865851298910188,
				'z': - 0.2749967956074466
			},
			'orthogVtr': {
				'x': - 0.26459612477075867,
				'y': 0.1932094337569223,
				'z': 0.9448063322520796
			},
			'minZoom': 0.5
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
				'x': 0.6663588987809255,
				'y': 0.5451306245993534,
				'z': 0.5087223409084678
			},
			'orthogVtr': {
				'x': 0.0009709961988650373,
				'y': 0.6816357684880958,
				'z': - 0.7316910114823232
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
				'x': 0.2585679388397761,
				'y': - 0.7112524795495855,
				'z': - 0.6536532194816425
			},
			'orthogVtr': {
				'x': 0.43968606296181356,
				'y': 0.6891618465256664,
				'z': - 0.5759619044090276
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
				'x': - 0.9569925769816073,
				'y': 0.28077902047264697,
				'z': 0.07299554277162068
			},
			'orthogVtr': {
				'x': - 0.25856259213565924,
				'y': - 0.7113705945153959,
				'z': - 0.6535267884386233
			},
			'minZoom': 0.5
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
				'x': 0.6452646029928804,
				'y': 0.7267292964071648,
				'z': 0.23558039364087033
			},
			'orthogVtr': {
				'x': 0.21517369928405708,
				'y': 0.12299781604121414,
				'z': - 0.968799162048309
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
				'x': - 0.4976766732001485,
				'y': - 0.5086685106521779,
				'z': - 0.7025484148607325
			},
			'orthogVtr': {
				'x': - 0.7218969461985308,
				'y': - 0.20609051356602728,
				'z': 0.6605993485368621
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
				'x': - 0.6826089374831206,
				'y': 0.11750651962676337,
				'z': 0.7212747439869017
			},
			'orthogVtr': {
				'x': - 0.05007464548645443,
				'y': 0.9771470263672761,
				'z': - 0.20658223239425982
			},
			'minZoom': 0.5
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
				'x': - 0.1555030937405465,
				'y': - 0.9793958597294878,
				'z': - 0.12885083539448408
			},
			'orthogVtr': {
				'x': - 0.9703211756381221,
				'y': 0.12698776710700538,
				'z': 0.2057933991007234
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
				'x': 0.5193827161958998,
				'y': - 0.682738504995869,
				'z': - 0.5139160708841233
			},
			'orthogVtr': {
				'x': - 0.24741555458693637,
				'y': 0.4554913420227611,
				'z': - 0.8551685101140843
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
				'x': - 0.17271668428885634,
				'y': 0.9849715462734258,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.09480476574763322,
				'y': - 0.016624200827591685,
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
				'x': 0.9872462985901004,
				'y': - 0.09568366148751553,
				'z': 0.12723750565178812
			},
			'orthogVtr': {
				'x': - 0.129263808571698,
				'y': - 0.015260121162802308,
				'z': 0.9914928121250481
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
				'x': - 0.6363760331305489,
				'y': - 0.3168106405565626,
				'z': - 0.703318251211475
			},
			'orthogVtr': {
				'x': 0.3316405687973105,
				'y': - 0.9355682510140835,
				'z': 0.121353124484893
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
				'x': 0.9449302606571052,
				'y': 0.18581461503831553,
				'z': 0.2694062570406594
			},
			'orthogVtr': {
				'x': 0.1726395225905304,
				'y': 0.41632730303726206,
				'z': - 0.8926741689919305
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
				'x': 0.7028281106991684,
				'y': 0.6069674874287657,
				'z': 0.37097589681197446
			},
			'orthogVtr': {
				'x': - 0.6551420063180551,
				'y': 0.7554884849624929,
				'z': 0.005108879195169808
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
				'x': - 0.42340357359221803,
				'y': 0.7862935063495249,
				'z': 0.4499688164105479
			},
			'orthogVtr': {
				'x': - 0.9008114444816868,
				'y': - 0.31262266124131377,
				'z': - 0.301340029151814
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
				'x': 0.18417366982458025,
				'y': - 0.3810936208791964,
				'z': - 0.9060064632597993
			},
			'orthogVtr': {
				'x': - 0.26408297467334274,
				'y': 0.8686946280963631,
				'z': - 0.41908212274469603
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
				'x': 0.66367645245392,
				'y': 0.0379871360151357,
				'z': - 0.7470545789669905
			},
			'orthogVtr': {
				'x': - 0.3761723190762628,
				'y': - 0.8462852450720775,
				'z': - 0.3772209834222909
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
				'x': - 0.5346164103641037,
				'y': 0.8450948430616534,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.4822902939183792,
				'y': - 0.3051022116689,
				'z': 0.8211630245127145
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
				'x': 0.92201052721336,
				'y': - 0.38538445702465157,
				'z': 0.037086493384476484
			},
			'orthogVtr': {
				'x': - 0.05120474429070808,
				'y': - 0.21632887599652978,
				'z': - 0.9749768671985002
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
				'x': 0.7940723664839326,
				'y': 0.5944731039565999,
				'z': 0.1266917734456838
			},
			'orthogVtr': {
				'x': - 0.5857768406087188,
				'y': 0.8040900678021156,
				'z': - 0.10151185087691225
			},
			'minZoom': 0.5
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
				'x': 0.9375606936394704,
				'y': - 0.34782171545531115,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.04792299231976763,
				'y': 0.12917742603213955,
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
				'x': - 0.29550098176734946,
				'y': - 0.5414646448128532,
				'z': 0.7870801790111497
			},
			'orthogVtr': {
				'x': 0.9549710144032502,
				'y': - 0.1903889463492548,
				'z': 0.22755748890697478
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
				'x': 0.6749682742422294,
				'y': 0.7376004195799375,
				'z': 0.019064359469091623
			},
			'orthogVtr': {
				'x': 0.1756509670034903,
				'y': - 0.18572355518663966,
				'z': 0.9667747922032173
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
				'x': - 0.1874797408170072,
				'y': - 0.5961099632489196,
				'z': - 0.7807075371088457
			},
			'orthogVtr': {
				'x': - 0.9246694802949981,
				'y': 0.37527026139126474,
				'z': - 0.06448707720396601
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
				'x': 0.9239910602688279,
				'y': 0.16642030561986937,
				'z': 0.34430335813157076
			},
			'orthogVtr': {
				'x': - 0.0859076675095322,
				'y': - 0.7869981882262288,
				'z': 0.6109449438302156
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
				'x': 0.7246272719781484,
				'y': 0.29988582676348785,
				'z': - 0.6204706339641596
			},
			'orthogVtr': {
				'x': 0.11908761155722769,
				'y': - 0.9412991998070943,
				'z': - 0.31587015879332275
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
				'x': - 0.6698298372757593,
				'y': - 0.6841268450346213,
				'z': - 0.2886147068291998
			},
			'orthogVtr': {
				'x': - 0.2498880845714808,
				'y': - 0.15832540050431013,
				'z': 0.9552429077173754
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
				'x': 0.5639422067993181,
				'y': 0.7506125735246721,
				'z': 0.3443108361016015
			},
			'orthogVtr': {
				'x': - 0.5660554529830116,
				'y': 0.6549318549594176,
				'z': - 0.5006450733879381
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
				'x': - 0.7967466061590285,
				'y': - 0.269215564367309,
				'z': 0.5410340335657835
			},
			'orthogVtr': {
				'x': - 0.510467351639003,
				'y': 0.7790069204233963,
				'z': - 0.36410342053202277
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
				'x': - 0.4509150126765942,
				'y': 0.6216824041875666,
				'z': - 0.6404581482551642
			},
			'orthogVtr': {
				'x': - 0.002134808975255892,
				'y': 0.7167931624034956,
				'z': 0.6972825861315017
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
				'x': 0.09211049010370011,
				'y': - 0.24908832169479594,
				'z': - 0.9640905899385838
			},
			'orthogVtr': {
				'x': 0.9571078344162751,
				'y': 0.2892496047748069,
				'z': 0.016711057315641667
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
				'x': 0.025595278032725266,
				'y': - 0.9033006392536025,
				'z': 0.42824389880821495
			},
			'orthogVtr': {
				'x': 0.6515512574211356,
				'y': 0.3399695682167683,
				'z': 0.6781604910634661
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
				'x': - 0.24903404400094095,
				'y': 0.6334655194589487,
				'z': - 0.7326004917996862
			},
			'orthogVtr': {
				'x': 0.8424466780792759,
				'y': - 0.2314713004505347,
				'z': - 0.48652300219098754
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
				'x': 0.1954330712252655,
				'y': - 0.7636340283828267,
				'z': - 0.6153608578446279
			},
			'orthogVtr': {
				'x': 0.5159409112290757,
				'y': - 0.45355566639753403,
				'z': 0.7266995483683747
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
				'x': - 0.8124105995081041,
				'y': - 0.06107929268725826,
				'z': - 0.579877864564347
			},
			'orthogVtr': {
				'x': - 0.24331863119329228,
				'y': 0.9392839013264112,
				'z': 0.2419541204924182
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
				'x': - 0.7482592587866888,
				'y': - 0.21303941167630222,
				'z': - 0.6282692820062191
			},
			'orthogVtr': {
				'x': 0.415346597809371,
				'y': 0.5880178351528937,
				'z': - 0.6940621220253161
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
				'x': 0.7629445997520905,
				'y': 0.25025763189354155,
				'z': 0.596059271707235
			},
			'orthogVtr': {
				'x': - 0.645672534208974,
				'y': 0.24938037332139615,
				'z': 0.7217453899889094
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
				'x': - 0.06422219813958774,
				'y': - 0.8980728106319279,
				'z': 0.4351330096301462
			},
			'orthogVtr': {
				'x': 0.7270751087607232,
				'y': 0.25655734789863804,
				'z': 0.6368203148925132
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
				'x': - 0.7669914328508962,
				'y': 0.13847524884227844,
				'z': 0.6265371077529235
			},
			'orthogVtr': {
				'x': - 0.5165639346538523,
				'y': 0.4459791438166817,
				'z': - 0.7309338579484947
			},
			'minZoom': 2.2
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
				'x': - 0.7704954129177427,
				'y': - 0.23176799247160434,
				'z': 0.5938185045436017
			},
			'orthogVtr': {
				'x': 0.4741959628491161,
				'y': - 0.8309512624593678,
				'z': 0.2909608018870975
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
				'x': - 0.7185578980304439,
				'y': - 0.6540140552458911,
				'z': 0.23651672820097674
			},
			'orthogVtr': {
				'x': 0.2382467830622799,
				'y': 0.08802059536603254,
				'z': 0.9672077569746245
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
				'x': 0.2483175353793015,
				'y': 0.495992606871439,
				'z': 0.8320635405736894
			},
			'orthogVtr': {
				'x': - 0.5809453139432795,
				'y': - 0.6110948910836451,
				'z': 0.5376481900823367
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
				'x': 0.28244728458893026,
				'y': - 0.3716061884688615,
				'z': 0.88438248067224
			},
			'orthogVtr': {
				'x': 0.060507459598236585,
				'y': - 0.9131833220213611,
				'z': - 0.40303234078048766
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
				'x': 0.7024515665934741,
				'y': 0.28060945824112454,
				'z': - 0.6540796041278134
			},
			'orthogVtr': {
				'x': 0.7107926562946926,
				'y': - 0.22939690257639642,
				'z': 0.664944253938547
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.26675825927568075,
				'y': 0.3386449447469481,
				'z': - 0.9023079477127227
			},
			'orthogVtr': {
				'x': 0.9630703166229866,
				'y': 0.129167365705733,
				'z': - 0.23624427374296766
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
				'x': 0.8944292714816946,
				'y': - 0.3188086086553784,
				'z': - 0.3136197528280812
			},
			'orthogVtr': {
				'x': - 0.013060696171394298,
				'y': - 0.7196042257474915,
				'z': 0.6942616052338426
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
				'x': 0.09944996952639094,
				'y': 0.9950425636932322,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.332678910111866,
				'y': - 0.03324974094565263,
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
				'y': - 0.9998226323859445,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.2329547944035178,
				'y': - 0.0043881512781810865,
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
				'y': 0.8439965820620942,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.41463252836117587,
				'y': - 0.26349343233844014,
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
				'x': 0.1281697185597342,
				'y': 0.027186855841363357,
				'z': 0.9913795429167274
			},
			'orthogVtr': {
				'x': 0.9657842888255705,
				'y': 0.2238303339785346,
				'z': - 0.13099881315777126
			},
			'minZoom': 0.5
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
				'x': - 0.0742067850460634,
				'y': 0.534409506469771,
				'z': 0.8419618948906554
			},
			'orthogVtr': {
				'x': - 0.9395500852887757,
				'y': - 0.32047009957318,
				'z': 0.120600798145828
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
				'x': - 0.36933614269521053,
				'y': - 0.614559549317371,
				'z': - 0.6970705660418126
			},
			'orthogVtr': {
				'x': 0.2464509991616196,
				'y': 0.6584719136790826,
				'z': - 0.7111094458014509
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
				'y': - 0.9376060460830956,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.05947098312800644,
				'y': 0.022054068196118246,
				'z': 0.9979863827937681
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
				'x': - 0.8981655492883063,
				'y': - 0.20421177159130488,
				'z': - 0.3893535647906356
			},
			'orthogVtr': {
				'x': 0.08590765837784076,
				'y': 0.786998186581523,
				'z': - 0.610944947232916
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
				'x': - 0.09866459460386481,
				'y': 0.16755146238465662,
				'z': 0.9809137603400301
			},
			'orthogVtr': {
				'x': 0.9299664874410719,
				'y': - 0.3352883841949966,
				'z': 0.15081124513915822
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
				'x': 0.962297537933274,
				'y': - 0.25768478996396726,
				'z': - 0.08707466628580958
			},
			'orthogVtr': {
				'x': 0.04713032655610586,
				'y': - 0.1573201210554841,
				'z': 0.9864223800329159
			},
			'minZoom': 0.5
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
				'x': 0.7629103168860711,
				'y': 0.15506713826741875,
				'z': 0.6276320825279311
			},
			'orthogVtr': {
				'x': - 0.02042920959806671,
				'y': 0.9761062912306744,
				'z': - 0.21633112493373677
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
				'x': - 0.6823347682951859,
				'y': - 0.23495598044032837,
				'z': - 0.6922535310353273
			},
			'orthogVtr': {
				'x': 0.29235476874290084,
				'y': 0.7802202294726175,
				'z': - 0.5529783745454979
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
				'x': 0.18627468594474042,
				'y': 0.07705295009914179,
				'z': 0.9794715842009954
			},
			'orthogVtr': {
				'x': - 0.36430139562224595,
				'y': - 0.9204390519244573,
				'z': 0.1416913717912635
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
				'x': - 0.209612142233863,
				'y': 0.8798830827021299,
				'z': 0.4264604443588265
			},
			'orthogVtr': {
				'x': 0.33922376922529834,
				'y': 0.47450040881987177,
				'z': - 0.8122663334291015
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
				'x': 0.2870443939060504,
				'y': - 0.3896920292415911,
				'z': - 0.8750689334404915
			},
			'orthogVtr': {
				'x': - 0.7589807288340027,
				'y': - 0.649856392226887,
				'z': 0.04043417787541917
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
				'x': - 0.6239082385437557,
				'y': - 0.7700971080001985,
				'z': - 0.13299982754484604
			},
			'orthogVtr': {
				'x': - 0.3935131318566876,
				'y': 0.45661409635756267,
				'z': - 0.7979041183399844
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
				'x': 0.3830607614767074,
				'y': 0.17942317992542206,
				'z': - 0.9061301095992423
			},
			'orthogVtr': {
				'x': 0.9052833436054619,
				'y': 0.12210600176069333,
				'z': 0.4068810540250467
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
				'x': 0.8461570558705193,
				'y': - 0.1406380981824563,
				'z': 0.5140419848029504
			},
			'orthogVtr': {
				'x': 0.5272262745257554,
				'y': 0.3616891298362052,
				'z': - 0.7689040439534841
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
				'x': - 0.7214830865058444,
				'y': 0.6328479519200001,
				'z': 0.28100823054967844
			},
			'orthogVtr': {
				'x': 0.35102538554732887,
				'y': 0.6840942049560871,
				'z': - 0.6393717990706564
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
				'x': - 0.6955320075177338,
				'y': 0.6566495344039427,
				'z': - 0.29162752868245573
			},
			'orthogVtr': {
				'x': 0.5462491071922986,
				'y': 0.21960685522681378,
				'z': - 0.8083221771230864
			},
			'minZoom': 0.5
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
				'x': 0.9822016884128548,
				'y': 0.17990012134134106,
				'z': 0.05399805200474922
			},
			'orthogVtr': {
				'x': - 0.11424726986283176,
				'y': 0.8003941495079006,
				'z': - 0.5884868450206965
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
				'y': 0.9987224248614515,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.6043951827810484,
				'y': 0.030580575998527027,
				'z': 0.7960975388748929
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
				'x': - 0.4713561879445917,
				'y': - 0.48353689176965153,
				'z': - 0.7375740087503673
			},
			'orthogVtr': {
				'x': 0.7125536560060243,
				'y': 0.2840171071140356,
				'z': - 0.6415618210110564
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
				'x': - 0.2843045146975537,
				'y': 0.9587340313781444,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.9256293120445322,
				'y': 0.2744875885675694,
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
				'x': - 0.8391062170173659,
				'y': - 0.39816783775573816,
				'z': - 0.3706253223131493
			},
			'orthogVtr': {
				'x': - 0.3565534400317218,
				'y': 0.9171501237320432,
				'z': - 0.17805980719927655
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
				'x': 0.2896832065059855,
				'y': - 0.7708461485823287,
				'z': - 0.567344564690807
			},
			'orthogVtr': {
				'x': 0.9446657953590776,
				'y': 0.13494565966492197,
				'z': 0.2989919798526388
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
				'x': - 0.4874036610826279,
				'y': 0.09911810003771851,
				'z': 0.8675328658950989
			},
			'orthogVtr': {
				'x': 0.5471886988548162,
				'y': - 0.7395806360808523,
				'z': 0.39192475117019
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
				'x': - 0.4495100576467281,
				'y': 0.25548529536834946,
				'z': 0.8559602630525455
			},
			'orthogVtr': {
				'x': - 0.07911465991457999,
				'y': 0.9430746036911732,
				'z': - 0.3230343053908318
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
				'x': 0.23604798765552046,
				'y': 0.8867675493213404,
				'z': - 0.39739735906822987
			},
			'orthogVtr': {
				'x': 0.6033258553457779,
				'y': 0.18684439689206123,
				'z': 0.7752980611489544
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
				'x': - 0.19777178861114858,
				'y': - 0.9802480908573845,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3626246206843161,
				'y': 0.07316200918529567,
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
				'x': 0.4603237782653794,
				'y': - 0.30988416238932315,
				'z': 0.831909745743944
			},
			'orthogVtr': {
				'x': - 0.8845764918137559,
				'y': - 0.08092982361171744,
				'z': 0.45931992530331706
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
				'x': 0.9781927148152693,
				'y': 0.00971722866353969,
				'z': - 0.2074718972522158
			},
			'orthogVtr': {
				'x': 0.10166487734724282,
				'y': - 0.8934600968741344,
				'z': 0.4374852089015499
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
				'x': - 0.24707103288605142,
				'y': 0.8345880081052133,
				'z': - 0.4923603979155842
			},
			'orthogVtr': {
				'x': - 0.8379457308665594,
				'y': 0.0711511935545843,
				'z': 0.5410956105701338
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
				'x': - 0.2467964016320008,
				'y': - 0.13158208984499675,
				'z': - 0.9600925422965847
			},
			'orthogVtr': {
				'x': 0.7195605038845765,
				'y': - 0.68849325825454,
				'z': - 0.09060747533962886
			},
			'minZoom': 1.3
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
				'x': 0.09306663120006398,
				'y': - 0.9956598827697495,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.7621353295923978,
				'y': 0.07123855130770354,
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
				'x': 0.07244230378841512,
				'y': - 0.8691327567214817,
				'z': - 0.48924468705908764
			},
			'orthogVtr': {
				'x': 0.24923474028774867,
				'y': 0.4907458934232883,
				'z': - 0.8348955098225628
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
				'x': - 0.43609681869583755,
				'y': - 0.5389596259254691,
				'z': 0.720653929667804
			},
			'orthogVtr': {
				'x': - 0.8827583688045908,
				'y': 0.10064891047000607,
				'z': - 0.45891988312412285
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
				'x': 0.8835494853855311,
				'y': 0.45496587502404734,
				'z': - 0.1111141729869145
			},
			'orthogVtr': {
				'x': 0.45869274729445975,
				'y': - 0.888547623074808,
				'z': 0.009169793213040421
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
				'x': - 0.9814774223608456,
				'y': - 0.19157784160990696,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.11160630916296568,
				'y': 0.5717731848107983,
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
				'x': 0.7241453897641413,
				'y': - 0.35039702501850734,
				'z': 0.593999477559972
			},
			'orthogVtr': {
				'x': - 0.6862766225094468,
				'y': - 0.45117971904655757,
				'z': 0.570492119593335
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
				'x': 0.9200427496053071,
				'y': 0.33849149917694854,
				'z': 0.1973444802462132
			},
			'orthogVtr': {
				'x': 0.3867401737022033,
				'y': - 0.8653481425685592,
				'z': - 0.31875481203886813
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
				'x': 0.9023162944228443,
				'y': 0.40110176260278546,
				'z': - 0.15793251994432778
			},
			'orthogVtr': {
				'x': 0.36649455568955036,
				'y': - 0.520913479678989,
				'z': 0.7709285877035865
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
				'x': - 0.0026335840512297197,
				'y': - 0.0915585066452581,
				'z': - 0.9957962161486332
			},
			'orthogVtr': {
				'x': 0.9727047117843263,
				'y': 0.23082312577696784,
				'z': - 0.023795551666671678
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
				'x': 0.23230887184460003,
				'y': - 0.8561827184936823,
				'z': - 0.46150161496473346
			},
			'orthogVtr': {
				'x': - 0.8748239379790049,
				'y': - 0.39130668312256645,
				'z': 0.28559089145580496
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
				'x': 0.22084992303240458,
				'y': 0.7768866908330361,
				'z': 0.5896374997429147
			},
			'orthogVtr': {
				'x': - 0.7591448593225445,
				'y': 0.5164832155078249,
				'z': - 0.3961617985909949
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
				'x': 0.3904752749583268,
				'y': - 0.03678924111224288,
				'z': 0.9198780415819288
			},
			'orthogVtr': {
				'x': - 0.6482964114780935,
				'y': 0.6984456708165186,
				'z': 0.30312605922666924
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
				'x': 0.19759442258174184,
				'y': - 0.9762393765355006,
				'z': 0.08895574105230929
			},
			'orthogVtr': {
				'x': 0.6051908833936032,
				'y': 0.19287121140635438,
				'z': 0.7723630561257548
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
				'x': - 0.2547382274182827,
				'y': - 0.9343796764420846,
				'z': - 0.24908443496890093
			},
			'orthogVtr': {
				'x': - 0.9131141887298136,
				'y': 0.14763167379613074,
				'z': 0.3800360078103746
			},
			'minZoom': 2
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
				'y': - 0.3447671086977678,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.21029649027857494,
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
				'x': 0.5769216716775335,
				'y': 0.8167658613582265,
				'z': 0.007410294768374637
			},
			'orthogVtr': {
				'x': 0.7941930306229908,
				'y': - 0.5588115384341809,
				'z': - 0.2387196988576613
			},
			'minZoom': 0.5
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
				'x': 0.0996496039361079,
				'y': 0.9258103412797722,
				'z': - 0.3646164675584584
			},
			'orthogVtr': {
				'x': 0.2332789827943039,
				'y': 0.33449000452740435,
				'z': 0.9130702892207762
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
				'x': 0.41855668397249546,
				'y': 0.8745702695649773,
				'z': 0.24482064025525177
			},
			'orthogVtr': {
				'x': - 0.4590400030895388,
				'y': 0.43632615087756954,
				'z': - 0.7738874373085021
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
				'x': 0.058583383617785575,
				'y': 0.9607960064860226,
				'z': - 0.27099634883961493
			},
			'orthogVtr': {
				'x': - 0.014543480564456012,
				'y': - 0.2706123480492586,
				'z': - 0.9625785392664529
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
				'x': 0.8482887266943395,
				'y': - 0.5089738161924944,
				'z': - 0.14612286129742122
			},
			'orthogVtr': {
				'x': 0.47458012666275373,
				'y': 0.6083256756048425,
				'z': 0.6361710271433908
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
				'x': - 0.7434473048361662,
				'y': 0.590090197662037,
				'z': - 0.3147692226934187
			},
			'orthogVtr': {
				'x': 0.6291170332106084,
				'y': 0.7767405908688754,
				'z': - 0.029762611124577176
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
				'x': - 0.46674942721420454,
				'y': 0.7733175968666797,
				'z': - 0.42909773545377183
			},
			'orthogVtr': {
				'x': 0.8117158817276398,
				'y': 0.18197964167857505,
				'z': - 0.5549781413404111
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
				'x': - 0.6786884529080447,
				'y': 0.717148813453484,
				'z': 0.15836528423724897
			},
			'orthogVtr': {
				'x': 0.09015507054552388,
				'y': 0.2953534237712182,
				'z': - 0.9511248174249007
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
				'x': - 0.686052950828945,
				'y': 0.373977592199574,
				'z': - 0.6240770058185978
			},
			'orthogVtr': {
				'x': 0.7243377309721397,
				'y': 0.43162499288046646,
				'z': - 0.5376194909144099
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.6283165124681996,
				'y': 0.4060638635012589,
				'z': - 0.6635740342405132
			},
			'orthogVtr': {
				'x': 0.7749530050337049,
				'y': 0.40158624566198065,
				'z': - 0.4880331210935851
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
				'x': - 0.19888276607166294,
				'y': - 0.9466140062553791,
				'z': - 0.2537076437966057
			},
			'orthogVtr': {
				'x': 0.8819016972600578,
				'y': - 0.05996128633042691,
				'z': - 0.4676045770856292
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
				'x': - 0.6373017870451575,
				'y': - 0.16386790844883387,
				'z': - 0.7529898676673236
			},
			'orthogVtr': {
				'x': - 0.7596359208518583,
				'y': 0.297937404061207,
				'z': 0.5780887224404385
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
				'x': - 0.5479342568108925,
				'y': 0.8352214256414818,
				'z': 0.0466178116443227
			},
			'orthogVtr': {
				'x': 0.7069848994535004,
				'y': 0.43257777107062717,
				'z': 0.5595076620746957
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
				'x': - 0.3510763262195187,
				'y': 0.2039024665026255,
				'z': - 0.9138759200910985
			},
			'orthogVtr': {
				'x': - 0.4745555569298314,
				'y': 0.8026192914224657,
				'z': 0.36138524654932536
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
				'x': 0.9385961238451777,
				'y': 0.03874036098245981,
				'z': 0.34283596767806723
			},
			'orthogVtr': {
				'x': 0.1394657738989577,
				'y': - 0.951475815737258,
				'z': - 0.27430470279943187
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
				'x': 0.7196320322518398,
				'y': - 0.3911346074158315,
				'z': - 0.5737102553020562
			},
			'orthogVtr': {
				'x': 0.6508517500923388,
				'y': 0.6678388431977652,
				'z': 0.3610862485861387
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
				'x': - 0.2316263606031304,
				'y': - 0.9612423223124689,
				'z': 0.14954071976916664
			},
			'orthogVtr': {
				'x': 0.92394666915973,
				'y': - 0.26548244191315257,
				'z': - 0.275393583048825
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
				'x': - 0.21162858931082462,
				'y': 0.9773495191042797,
				'z': - 0.001121469100474249
			},
			'orthogVtr': {
				'x': 0.6888463318731979,
				'y': 0.14997188598735042,
				'z': 0.70922434002101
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
				'x': 0.11817704336972806,
				'y': - 0.35407827411204584,
				'z': 0.9277191181722106
			},
			'orthogVtr': {
				'x': - 0.6739201386326448,
				'y': - 0.7147591585857608,
				'z': - 0.186951843968258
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
				'x': - 0.03286722410346632,
				'y': - 0.7603129145176515,
				'z': - 0.6487249167385255
			},
			'orthogVtr': {
				'x': - 0.8280237391228953,
				'y': 0.38421692686049513,
				'z': - 0.40835528717382463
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
				'x': - 0.5920182614914814,
				'y': - 0.6917858073594285,
				'z': 0.4134571015192116
			},
			'orthogVtr': {
				'x': - 0.5267399229037608,
				'y': 0.7204171996625712,
				'z': 0.451158632910509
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
				'x': 0.3082232946383665,
				'y': 0.750937471503877,
				'z': 0.5840302342632911
			},
			'orthogVtr': {
				'x': 0.2655471102225489,
				'y': - 0.6574315321327967,
				'z': 0.7051726829720344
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
				'x': - 0.954802955913219,
				'y': - 0.27761307617238207,
				'z': 0.10621814966137778
			},
			'orthogVtr': {
				'x': 0.2962588573755838,
				'y': - 0.9178196782305967,
				'z': 0.2642682873127186
			},
			'minZoom': 1.5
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
				'x': 0.8402158443591843,
				'y': 0.39779344573386805,
				'z': 0.36850740754964356
			},
			'orthogVtr': {
				'x': - 0.5371034069007624,
				'y': 0.5170982478743408,
				'z': 0.66643029068379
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
				'x': 0.49763521131955885,
				'y': - 0.8436690465477583,
				'z': - 0.20144909121694843
			},
			'orthogVtr': {
				'x': 0.08164229577555002,
				'y': 0.27677619577657286,
				'z': - 0.9574599067281855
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
				'x': 0.8463305915412159,
				'y': 0.484209235817948,
				'z': 0.2219593335953551
			},
			'orthogVtr': {
				'x': 0.42448005018633794,
				'y': - 0.3613741458704137,
				'z': - 0.8301960091991727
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
				'x': 0.8982008209825787,
				'y': - 0.40283609912449075,
				'z': 0.1759498861277986
			},
			'orthogVtr': {
				'x': 0.3633419841958825,
				'y': 0.45505789051780154,
				'z': - 0.8129605887114627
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
				'x': 0.7341068733201566,
				'y': - 0.5598526997032822,
				'z': - 0.3842551927808527
			},
			'orthogVtr': {
				'x': 0.4580888342413778,
				'y': 0.8260366835854817,
				'z': - 0.3283565399295018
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
				'x': - 0.28384174179565275,
				'y': - 0.9588711412981464,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.8663452061160827,
				'y': 0.25645253226350073,
				'z': 0.42857681054312824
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
				'x': - 0.8883603690740582,
				'y': - 0.06304142278780561,
				'z': - 0.4547984539018268
			},
			'orthogVtr': {
				'x': 0.30547643791661316,
				'y': - 0.8206441894870175,
				'z': - 0.482936082871195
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
				'x': - 0.2506540374674381,
				'y': 0.4646716213455925,
				'z': - 0.8492660583217316
			},
			'orthogVtr': {
				'x': - 0.8998775444234919,
				'y': 0.21160558188916825,
				'z': 0.38137053210190874
			},
			'minZoom': 1.9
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
				'x': 0.3416969483357039,
				'y': - 0.7995646165143606,
				'z': 0.49390243926944793
			},
			'orthogVtr': {
				'x': - 0.8356995512187012,
				'y': - 0.01808272493407273,
				'z': 0.5488891282871432
			},
			'minZoom': 0.5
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
				'x': - 0.9122129830975929,
				'y': - 0.02081960257019677,
				'z': 0.4091870203427889
			},
			'orthogVtr': {
				'x': - 0.339792163091191,
				'y': - 0.5195867560107659,
				'z': - 0.7839457180698283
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
				'x': - 0.49545957446319844,
				'y': - 0.7100125511847406,
				'z': - 0.5004018257689337
			},
			'orthogVtr': {
				'x': 0.08742584366687059,
				'y': 0.5323948700608246,
				'z': - 0.8419693724786272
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
				'x': 0.053708237816451676,
				'y': - 0.820875645745583,
				'z': 0.5685759398817573
			},
			'orthogVtr': {
				'x': - 0.7836391373503191,
				'y': - 0.3875529379498931,
				'z': - 0.4855022375841889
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
				'x': 0.6575608370470831,
				'y': 0.30110050426355806,
				'z': 0.6906172832431654
			},
			'orthogVtr': {
				'x': - 0.5300690574725723,
				'y': - 0.46651261779030206,
				'z': 0.7080909346634644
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
				'x': - 0.7474861622525668,
				'y': 0.12032897342131536,
				'z': - 0.6532881258650748
			},
			'orthogVtr': {
				'x': 0.6489653128570154,
				'y': 0.34222055345266117,
				'z': - 0.6795065235175822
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
				'x': 0.23135830231426086,
				'y': - 0.7940442051338157,
				'z': - 0.5621095411427118
			},
			'orthogVtr': {
				'x': 0.7832504161641439,
				'y': - 0.190684737115711,
				'z': 0.5917415961463309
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
				'x': 0.037986804728654455,
				'y': - 0.8579609399330086,
				'z': 0.5123085283457378
			},
			'orthogVtr': {
				'x': 0.5860695986688239,
				'y': - 0.39611792561157755,
				'z': - 0.7068330881653354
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
				'x': 0.44038546685140595,
				'y': - 0.8978087995704147,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7200257519362946,
				'y': - 0.3531808521627556,
				'z': 0.5973493133955737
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
				'x': - 0.6072778953087727,
				'y': 0.45852176783855364,
				'z': 0.6488230469762575
			},
			'orthogVtr': {
				'x': - 0.6493470642162937,
				'y': - 0.7569998685070582,
				'z': - 0.07279827796024757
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
				'x': - 0.6499874988826385,
				'y': - 0.3909065375281114,
				'z': - 0.6516965016125797
			},
			'orthogVtr': {
				'x': 0.6580138136816394,
				'y': 0.13950878385022275,
				'z': - 0.7399696752116107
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
				'x': - 0.1058315556037115,
				'y': - 0.8815764187847992,
				'z': 0.46002467290468974
			},
			'orthogVtr': {
				'x': 0.09721622083856445,
				'y': - 0.4695794126661276,
				'z': - 0.8775216131845427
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
				'x': 0.029457999994532063,
				'y': - 0.9987637118739153,
				'z': - 0.04004090508668421
			},
			'orthogVtr': {
				'x': - 0.13875124195274452,
				'y': - 0.043756304785687185,
				'z': 0.9893601359707561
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
				'x': 0.3748764877070438,
				'y': - 0.39636047310894995,
				'z': - 0.8380727858135475
			},
			'orthogVtr': {
				'x': 0.7854272997615407,
				'y': - 0.34446930264758424,
				'z': 0.5142420211561697
			},
			'minZoom': 1.3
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
				'x': - 0.07423896760196275,
				'y': 0.9672649416547365,
				'z': 0.24266666094676867
			},
			'orthogVtr': {
				'x': 0.8699747457225617,
				'y': - 0.056131656079845944,
				'z': 0.4898909868437037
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
				'x': 0.728587739360145,
				'y': - 0.07554705232801073,
				'z': 0.6807734931228023
			},
			'orthogVtr': {
				'x': - 0.676513514154671,
				'y': - 0.23490536662371325,
				'z': 0.697960553253174
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': 0.24841012730054643,
				'y': - 0.19035259132131904,
				'z': 0.9497674976707643
			},
			'orthogVtr': {
				'x': - 0.9627061012761658,
				'y': - 0.1570152201582103,
				'z': 0.22032517605646815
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
				'z': 0.8551083076236972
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
				'x': - 0.35795231005600026,
				'y': - 0.576677238075177,
				'z': 0.7343796748355438
			},
			'orthogVtr': {
				'x': - 0.8866357628407422,
				'y': - 0.036729805293985535,
				'z': - 0.4610075329697786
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
				'y': - 0.45951666850802714,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.03183560948418548,
				'y': - 0.061532928000263346,
				'z': 0.9975972096695566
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
				'x': 0.41959551874622153,
				'y': 0.5082124753279289,
				'z': 0.7521035038936785
			},
			'orthogVtr': {
				'x': - 0.9076659881732789,
				'y': 0.24318152106080598,
				'z': 0.3420602311406251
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
				'x': 0.41394012063292307,
				'y': 0.15390778357500123,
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
				'x': 0.09466525433126398,
				'y': 0.86435872627167,
				'z': 0.4938850898138285
			},
			'orthogVtr': {
				'x': 0.052158472137477485,
				'y': - 0.499738089730096,
				'z': 0.8646047278711807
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
				'x': - 0.21443624181268398,
				'y': 0.2541073043937111,
				'z': - 0.943104753487657
			},
			'orthogVtr': {
				'x': 0.6942866437320753,
				'y': - 0.6394970606651162,
				'z': - 0.3301659669559046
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
				'x': - 0.655959989606214,
				'y': - 0.7512914738767266,
				'z': - 0.07264718381294111
			},
			'orthogVtr': {
				'x': 0.621619503688302,
				'y': - 0.4831199979351388,
				'z': - 0.6165908369652118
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
				'x': - 0.4383480526487433,
				'y': - 0.49022847574664946,
				'z': - 0.7533438964418385
			},
			'orthogVtr': {
				'x': - 0.0026657005024227354,
				'y': 0.8388667752041661,
				'z': - 0.5443302559103202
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
				'x': 0.21092942354140481,
				'y': - 0.8362828347024093,
				'z': - 0.5061025574590525
			},
			'orthogVtr': {
				'x': - 0.6905330124420799,
				'y': 0.2389777942910658,
				'z': - 0.6826813111279989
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
				'x': 0.545437143377901,
				'y': 0.5594818746321539,
				'z': - 0.6240820095002305
			},
			'orthogVtr': {
				'x': - 0.5525377634166119,
				'y': 0.7999080102795159,
				'z': 0.23419905014588405
			},
			'minZoom': 0.5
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
				'x': 0.2495801627891968,
				'y': 0.8881320818543762,
				'z': 0.38591598505779706
			},
			'orthogVtr': {
				'x': - 0.36296104468020046,
				'y': 0.4552720913692362,
				'z': - 0.8130108257981191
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
				'x': 0.38175670415810126,
				'y': 0.10219431348706867,
				'z': 0.9185957441231976
			},
			'orthogVtr': {
				'x': - 0.7789031005241402,
				'y': 0.57060902799627,
				'z': 0.260221630851537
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
				'x': 0.8899690601001312,
				'y': - 0.05592071825610573,
				'z': 0.4525792144301491
			},
			'orthogVtr': {
				'x': 0.26544780192159106,
				'y': - 0.7434566468900259,
				'z': - 0.6138482537647524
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
				'x': - 0.028691970012320198,
				'y': 0.2447141681073441,
				'z': - 0.9691706489490602
			},
			'orthogVtr': {
				'x': 0.7832605270310486,
				'y': - 0.5968770194980302,
				'z': - 0.17389873602241002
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
				'x': - 0.553102529053307,
				'y': 0.8288256718359074,
				'z': 0.08441325761153895
			},
			'orthogVtr': {
				'x': - 0.641589084382219,
				'y': - 0.48839269322321033,
				'z': 0.59146937706678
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
				'x': 0.6853019544446297,
				'y': - 0.33036821298071006,
				'z': 0.6490131547867908
			},
			'orthogVtr': {
				'x': - 0.7277813929857583,
				'y': - 0.2784054601578757,
				'z': 0.6267572446952574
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
				'x': 0.6155861179524724,
				'y': 0.15112027677036133,
				'z': - 0.7734444991937394
			},
			'orthogVtr': {
				'x': 0.061763589082897696,
				'y': 0.9691714470948768,
				'z': 0.2385203664252208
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
				'x': 0.5466404253827858,
				'y': 0.804302999537482,
				'z': - 0.23298268234428113
			},
			'orthogVtr': {
				'x': - 0.6874900227809736,
				'y': 0.2722325767383243,
				'z': - 0.6732361344573157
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
				'x': - 0.01939516499481385,
				'y': - 0.7730022932139503,
				'z': - 0.6341066805047852
			},
			'orthogVtr': {
				'x': - 0.2376311114479394,
				'y': - 0.6124879134653867,
				'z': 0.7539164481100237
			},
			'minZoom': 0.5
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
				'x': 0.512631523552975,
				'y': 0.613976591059352,
				'z': - 0.6002013551225064
			},
			'orthogVtr': {
				'x': 0.8582343790378739,
				'y': - 0.38705391373809955,
				'z': 0.33708013661071035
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
				'x': 0.8015322138093102,
				'y': - 0.29043849452526804,
				'z': 0.5226773298353797
			},
			'orthogVtr': {
				'x': - 0.3985543711576492,
				'y': - 0.9111260678247395,
				'z': 0.10489853078742067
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
				'x': - 0.22194635604165452,
				'y': 0.08048466924848524,
				'z': 0.9717314613903336
			},
			'orthogVtr': {
				'x': 0.8600877864458351,
				'y': - 0.4533169414361134,
				'z': 0.23399305590916852
			},
			'minZoom': 2.6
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
				'x': 0.7466034381346588,
				'y': - 0.3787080808030306,
				'z': - 0.5469584039943004
			},
			'orthogVtr': {
				'x': - 0.4626198504313733,
				'y': - 0.8863788165541191,
				'z': - 0.017761406221732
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
				'x': 0.9404981458958692,
				'y': 0.3391268970875869,
				'z': - 0.021358493349892142
			},
			'orthogVtr': {
				'x': - 0.01950885797807647,
				'y': 0.11664262414669456,
				'z': 0.9929823274825005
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
				'x': 0.3856334578958838,
				'y': 0.8937261320577112,
				'z': - 0.2292170085932239
			},
			'orthogVtr': {
				'x': 0.9085549356803279,
				'y': - 0.32457433234789446,
				'z': 0.2630198312520059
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
				'x': - 0.5904502122227092,
				'y': - 0.6591755420215067,
				'z': - 0.4656781632058889
			},
			'orthogVtr': {
				'x': 0.23293574897625513,
				'y': 0.4132558026909534,
				'z': - 0.8803184528289333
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
				'x': - 0.03264831022494661,
				'y': - 0.015713408771083737,
				'z': - 0.9993433727324401
			},
			'orthogVtr': {
				'x': 0.7214506448411967,
				'y': - 0.6923496955929198,
				'z': - 0.012683298885266906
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
				'x': - 0.32002664656098523,
				'y': 0.5421749440338682,
				'z': - 0.7769358246038099
			},
			'orthogVtr': {
				'x': - 0.7048268750401026,
				'y': 0.41174458697724425,
				'z': 0.5776551491297746
			},
			'minZoom': 1.8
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
				'x': - 0.22025547654708047,
				'y': 0.2174506352507778,
				'z': - 0.950895759944302
			},
			'orthogVtr': {
				'x': 0.9753784881562643,
				'y': 0.06024068102867525,
				'z': - 0.2121505719794358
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
				'x': 0.45683645235267906,
				'y': 0.3237664076067038,
				'z': - 0.8285383329136125
			},
			'orthogVtr': {
				'x': - 0.47907927930599903,
				'y': 0.8743425505155671,
				'z': 0.07751224740373394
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
				'y': 0.8649302348359603,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.7478037316473775,
				'y': - 0.4339272425936333,
				'z': 0.5024905243577669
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
				'x': - 0.3073509128512732,
				'y': - 0.9494165531842137,
				'z': 0.06437099431650861
			},
			'orthogVtr': {
				'x': - 0.16124312224335147,
				'y': - 0.014707354800958597,
				'z': - 0.9868051222222016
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
				'x': - 0.7890549363453215,
				'y': - 0.5330214704565701,
				'z': 0.3054184334014504
			},
			'orthogVtr': {
				'x': - 0.4758059496452373,
				'y': 0.8447392213862701,
				'z': 0.24499866557577768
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
				'x': 0.560296268827245,
				'y': - 0.8250287111275838,
				'z': 0.07345554406187002
			},
			'orthogVtr': {
				'x': - 0.5595524782272643,
				'y': - 0.31162917438031856,
				'z': 0.7679767456015629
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
				'x': 0.056284455203869446,
				'y': - 0.22994464664934372,
				'z': - 0.9715747627330138
			},
			'orthogVtr': {
				'x': 0.6739137774842993,
				'y': 0.7267474093968057,
				'z': - 0.13296023259559234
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
				'x': 0.2536704861302329,
				'y': 0.613393571608928,
				'z': 0.7479302178514345
			},
			'orthogVtr': {
				'x': 0.37654764881715225,
				'y': - 0.7748496702690428,
				'z': 0.5077596445703718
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
				'x': - 0.41439557177547603,
				'y': 0.765378746444739,
				'z': - 0.49241413930101186
			},
			'orthogVtr': {
				'x': 0.8709790960687055,
				'y': 0.4904435220288692,
				'z': 0.029335403717336922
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
				'x': - 0.69975424265871,
				'y': - 0.707223216495015,
				'z': - 0.10089262575421595
			},
			'orthogVtr': {
				'x': 0.7105165610386762,
				'y': - 0.6743154232988958,
				'z': - 0.20115895801828965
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
				'x': 0.7760920306081515,
				'y': - 0.41639068560811077,
				'z': - 0.4736031640153217
			},
			'orthogVtr': {
				'x': 0.12326008893906854,
				'y': - 0.6363650891000133,
				'z': 0.7614764762285604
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
				'x': - 0.016559288860087784,
				'y': - 0.9868585148513993,
				'z': - 0.1607359997565535
			},
			'orthogVtr': {
				'x': - 0.3536377229113837,
				'y': - 0.14458668846205627,
				'z': 0.9241401681853397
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
				'x': - 0.5575330059500109,
				'y': 0.3187542934921319,
				'z': - 0.7665198286128527
			},
			'orthogVtr': {
				'x': 0.6930999340785863,
				'y': 0.6869375697776073,
				'z': - 0.21847026481490467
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
				'x': - 0.9161558492111406,
				'y': - 0.4008222298678229,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3016227456031195,
				'y': - 0.6894164595874507,
				'z': 0.6585807957910259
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
				'x': - 0.7210844230835824,
				'y': - 0.3564013696448156,
				'z': - 0.5941509223265724
			},
			'orthogVtr': {
				'x': - 0.49076218904067637,
				'y': 0.8680684884068361,
				'z': 0.07489708434294354
			},
			'minZoom': 0.5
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
				'x': - 0.6847590465799643,
				'y': 0.5008856513612128,
				'z': - 0.5293567911979141
			},
			'orthogVtr': {
				'x': 0.5714180933904115,
				'y': - 0.08180338144368335,
				'z': - 0.816571839662896
			},
			'minZoom': 0.5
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
				'x': 0.9816332607324529,
				'y': 0.19060144746420637,
				'z': 0.008199368775802327
			},
			'orthogVtr': {
				'x': - 0.11391771969965361,
				'y': 0.6200892473500863,
				'z': - 0.7762165151935604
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
				'x': - 0.4315076378027255,
				'y': - 0.05271694204545634,
				'z': - 0.9005676446215952
			},
			'orthogVtr': {
				'x': 0.9017912269516063,
				'y': 0.0012994270623575797,
				'z': - 0.43216998331955725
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
				'x': 0.510779969153396,
				'y': - 0.1904308389267575,
				'z': - 0.8383554846825464
			},
			'orthogVtr': {
				'x': 0.7732721273470159,
				'y': - 0.3243918868821935,
				'z': 0.5448120050010195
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
				'x': - 0.03974482043014193,
				'y': - 0.3750749814440119,
				'z': - 0.926142055812039
			},
			'orthogVtr': {
				'x': 0.9669088666589357,
				'y': - 0.2482004588662858,
				'z': 0.05902351899792148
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
				'x': - 0.6041246660445753,
				'y': - 0.27972264484578124,
				'z': 0.746182705399295
			},
			'orthogVtr': {
				'x': 0.7967741491964048,
				'y': - 0.22798155188259717,
				'z': 0.5596207351175864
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
				'x': - 0.9415363709645578,
				'y': 0.1143239218760099,
				'z': 0.31692160393033936
			},
			'orthogVtr': {
				'x': - 0.15397310407227854,
				'y': 0.6906741578714543,
				'z': - 0.7065843834043497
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
				'x': - 0.7134365038508336,
				'y': - 0.027042518233964308,
				'z': 0.700197870020086
			},
			'orthogVtr': {
				'x': 0.652109246859487,
				'y': 0.3400717731152074,
				'z': 0.6775726671661362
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
				'x': - 0.9896949836193796,
				'y': - 0.059694718155577475,
				'z': 0.13015521512011077
			},
			'orthogVtr': {
				'x': 0.06985039803661582,
				'y': - 0.9947409466049619,
				'z': 0.07490908517390328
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
				'x': 0.8741745315538205,
				'y': 0.3800263955232482,
				'z': - 0.3023223893268018
			},
			'orthogVtr': {
				'x': 0.24478948116321475,
				'y': - 0.8825230553860557,
				'z': - 0.40153600912484194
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
				'x': 0.3292775478204943,
				'y': - 0.9442331790936612,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.02575094223235592,
				'y': - 0.008979992760343667,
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
				'x': 0.848233920504059,
				'y': - 0.3544761795223976,
				'z': - 0.39350457971606734
			},
			'orthogVtr': {
				'x': 0.43205914441181664,
				'y': 0.8928519903397325,
				'z': 0.12704416191430246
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
				'x': - 0.6312218477269249,
				'y': 0.7562385478822693,
				'z': 0.17222728485673675
			},
			'orthogVtr': {
				'x': 0.2627046961561451,
				'y': 0.4173942761305046,
				'z': - 0.869924284562168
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
				'x': - 0.637098282522699,
				'y': - 0.3121325469402755,
				'z': 0.7047546037786514
			},
			'orthogVtr': {
				'x': - 0.7694339895820087,
				'y': 0.20348145513033866,
				'z': - 0.6054474651808801
			},
			'minZoom': 0.6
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
				'x': 0.8489036300162214,
				'y': - 0.4568648072447864,
				'z': 0.26577655059554534
			},
			'orthogVtr': {
				'x': - 0.336826204003142,
				'y': - 0.0800974656217426,
				'z': 0.9381537743343613
			},
			'minZoom': 2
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
				'x': - 0.31059557923336684,
				'y': - 0.7073091925429328,
				'z': 0.6350150331330384
			},
			'orthogVtr': {
				'x': 0.9122522692029867,
				'y': - 0.03410714030929943,
				'z': 0.40820644325380673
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
				'x': 0.2994067290935152,
				'y': - 0.9541255737970356,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.19706178043502257,
				'y': 0.06183842539152564,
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
				'x': 0.5190305140438052,
				'y': 0.18769602037296726,
				'z': - 0.833892996389569
			},
			'orthogVtr': {
				'x': - 0.31108159083003206,
				'y': 0.9501675641195365,
				'z': 0.020244602782046067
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
				'x': - 0.53151846077037,
				'y': - 0.7159176230959745,
				'z': - 0.45271412922605686
			},
			'orthogVtr': {
				'x': 0.5264579624358059,
				'y': - 0.6979053613821199,
				'z': 0.4855616545218871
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
				'x': 0.6599651111101432,
				'y': - 0.6321695609704822,
				'z': - 0.40596514419314883
			},
			'orthogVtr': {
				'x': - 0.4051938182304727,
				'y': - 0.7545282241915381,
				'z': 0.5162413472070738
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
				'x': 0.09468467506067083,
				'y': 0.9543369269194828,
				'z': 0.28332991763407767
			},
			'orthogVtr': {
				'x': 0.5500593005720036,
				'y': 0.18706346104014648,
				'z': - 0.8139054167395128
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
				'x': - 0.045176530769616446,
				'y': 0.43236168584873413,
				'z': 0.9005678506795934
			},
			'orthogVtr': {
				'x': - 0.8090178868059463,
				'y': - 0.544687478327922,
				'z': 0.22091991712113812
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
				'x': 0.7861856949410241,
				'y': - 0.13561026724937436,
				'z': - 0.6029277804900453
			},
			'orthogVtr': {
				'x': 0.6173556482996506,
				'y': 0.12813602964542253,
				'z': 0.7761785628444176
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
				'x': - 0.9193011965153263,
				'y': 0.3641638789006063,
				'z': - 0.14923129494028353
			},
			'orthogVtr': {
				'x': - 0.28145284495946443,
				'y': - 0.8733846118324463,
				'z': - 0.3974715283872682
			},
			'minZoom': 0.5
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
				'x': 0.3814867904397389,
				'y': 0.15361529146701636,
				'z': - 0.9115208011600671
			},
			'orthogVtr': {
				'x': 0.31177986043964095,
				'y': 0.90692856163731,
				'z': 0.2833264948971739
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
				'x': 0.8296994915285658,
				'y': - 0.17063308555373632,
				'z': - 0.5314913958585318
			},
			'orthogVtr': {
				'x': 0.493128454954777,
				'y': - 0.2221197222700168,
				'z': 0.8411225569990409
			},
			'minZoom': 0.5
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
				'x': - 0.8151730237095791,
				'y': 0.1608909748646024,
				'z': - 0.5564234319502551
			},
			'orthogVtr': {
				'x': - 0.5791103046864402,
				'y': - 0.20790794537889376,
				'z': 0.7882928017268114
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
				'x': - 0.4284317374513084,
				'y': 0.9035741509939584,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3000668067530057,
				'y': - 0.14227735845169812,
				'z': 0.9432481459070362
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
				'x': 0.3429610098364926,
				'y': 0.3396891198739313,
				'z': - 0.8757791088917384
			},
			'orthogVtr': {
				'x': 0.5436993256635064,
				'y': - 0.832064442335642,
				'z': - 0.10981715291212829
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
				'x': 0.30870780226829025,
				'y': 0.11438670114214482,
				'z': 0.9442537664317256
			},
			'orthogVtr': {
				'x': 0.9388549451908618,
				'y': 0.12250385899972305,
				'z': - 0.32178284046984246
			},
			'minZoom': 0.5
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
				'x': - 0.8620310265989277,
				'y': 0.49242184038753456,
				'z': 0.12009679550326127
			},
			'orthogVtr': {
				'x': - 0.4841456917078263,
				'y': - 0.8700898814882108,
				'z': 0.09244753827215649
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
				'x': 0.6601460666664164,
				'y': 0.2164424169907202,
				'z': - 0.7192773114676109
			},
			'orthogVtr': {
				'x': - 0.7062728567787762,
				'y': - 0.14712517714433374,
				'z': - 0.692483092954474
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
				'x': 0.6880446495064542,
				'y': - 0.17269678404230854,
				'z': - 0.7048193960632645
			},
			'orthogVtr': {
				'x': 0.41222734337650063,
				'y': - 0.7063215079751499,
				'z': 0.5754811419538116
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
				'x': 0.5670518432042058,
				'y': - 0.22428928819288657,
				'z': - 0.7925569520991166
			},
			'orthogVtr': {
				'x': 0.6338344614594502,
				'y': - 0.4956785950345822,
				'z': 0.5937647731980666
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
				'x': - 0.5235720098848544,
				'y': 0.8478511301902897,
				'z': 0.08379028285059381
			},
			'orthogVtr': {
				'x': 0.284555688008866,
				'y': 0.08132155475159268,
				'z': 0.9552040960729729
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
				'x': - 0.4519806646551334,
				'y': 0.892027734309816,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.03597049182977163,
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
				'x': 0.5961395673560936,
				'y': 0.18716565302908839,
				'z': 0.7807602926370454
			},
			'orthogVtr': {
				'x': 0.03205197122541477,
				'y': - 0.977221219558567,
				'z': 0.20978884428165515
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
				'x': - 0.9772342457562924,
				'y': - 0.011216865824520514,
				'z': 0.21186649296716373
			},
			'orthogVtr': {
				'x': - 0.19368931441499135,
				'y': - 0.3603876106471395,
				'z': - 0.9124720376940307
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
				'x': 0.5511842594112029,
				'y': - 0.30243696739328185,
				'z': - 0.7776424582874052
			},
			'orthogVtr': {
				'x': 0.44698828969524357,
				'y': - 0.6799514272135634,
				'z': 0.5812637314554894
			},
			'minZoom': 0.5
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
				'x': 0.5121002299174531,
				'y': 0.6429638238668527,
				'z': 0.5695181083310753
			},
			'orthogVtr': {
				'x': - 0.0208391559762367,
				'y': 0.672164052671627,
				'z': - 0.7401089216286019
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
				'x': 0.19504700138795275,
				'y': - 0.34065017667419806,
				'z': - 0.9197358992566319
			},
			'orthogVtr': {
				'x': 0.7328690699137455,
				'y': 0.6738237686506722,
				'z': - 0.09415123560085076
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
				'x': - 0.8190996775069858,
				'y': - 0.573651216601126,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.3050367366118642,
				'y': 0.4355529725308543,
				'z': 0.8469038891377941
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
				'x': 0.13379786217247835,
				'y': - 0.33776964129353443,
				'z': 0.9316704360977177
			},
			'orthogVtr': {
				'x': 0.9268652696521134,
				'y': 0.3753822949422455,
				'z': 0.0029840503696351856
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
				'x': 0.3251861242083496,
				'y': - 0.5934668465568306,
				'z': - 0.736241187831979
			},
			'orthogVtr': {
				'x': - 0.9448469289056627,
				'y': - 0.17182564024950295,
				'z': - 0.27881935063834135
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
				'x': 0.7419158225760453,
				'y': - 0.5266625234841351,
				'z': - 0.4149548150927193
			},
			'orthogVtr': {
				'x': 0.4766127655162137,
				'y': 0.8495437086266866,
				'z': - 0.22608794501211738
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
				'x': 0.38428787874046694,
				'y': 0.22922944284619373,
				'z': - 0.8943023475232389
			},
			'orthogVtr': {
				'x': - 0.4632743201864967,
				'y': - 0.7900118478384919,
				'z': - 0.4015696509082217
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
				'x': 0.5745031241358638,
				'y': 0.7378926280139857,
				'z': - 0.3542042205857323
			},
			'orthogVtr': {
				'x': - 0.5011274334670243,
				'y': - 0.025059372482007652,
				'z': - 0.8650105914250767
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
				'x': - 0.4874281393331792,
				'y': - 0.2514885005153753,
				'z': 0.8361622707912162
			},
			'orthogVtr': {
				'x': 0.2100774775855334,
				'y': 0.8957183326657217,
				'z': 0.39186237627238407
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
				'x': 0.604532144932638,
				'y': 0.11443867233088184,
				'z': 0.7883176238156099
			},
			'orthogVtr': {
				'x': - 0.7507699445736554,
				'y': 0.41261922431937553,
				'z': 0.515838992367723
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
				'x': - 0.8497028022359261,
				'y': - 0.15446348623328066,
				'z': 0.5041291295819712
			},
			'orthogVtr': {
				'x': - 0.11793175430779022,
				'y': - 0.8762270379747997,
				'z': - 0.4672454165080659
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
				'x': - 0.7904182252332277,
				'y': - 0.55766433653194,
				'z': - 0.25347488431705767
			},
			'orthogVtr': {
				'x': - 0.038978636255413285,
				'y': 0.4587399922501322,
				'z': - 0.8877152051339534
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
				'x': - 0.48881099597096833,
				'y': 0.05593549969972311,
				'z': 0.8705946416623597
			},
			'orthogVtr': {
				'x': 0.8567869859910373,
				'y': 0.21867566599187094,
				'z': 0.4670085799419598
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
				'x': - 0.07037585136625218,
				'y': - 0.9244847978973821,
				'z': - 0.3746666491711152
			},
			'orthogVtr': {
				'x': 0.334839327715395,
				'y': - 0.3756989368578093,
				'z': 0.8641371033921723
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
				'x': 0.6897365805588551,
				'y': 0.6254640106947336,
				'z': - 0.36477146374769537
			},
			'orthogVtr': {
				'x': - 0.5938921546900853,
				'y': 0.7768879366122015,
				'z': 0.209134508257255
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
				'x': - 0.8888750393597515,
				'y': 0.002909634083996304,
				'z': 0.4581404789283492
			},
			'orthogVtr': {
				'x': - 0.2541685024845596,
				'y': - 0.8351175774612793,
				'z': - 0.48782886769845885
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
				'x': - 0.43249898130827424,
				'y': - 0.4223134900790353,
				'z': 0.7966153069484478
			},
			'orthogVtr': {
				'x': 0.8886486150962968,
				'y': - 0.3490702636037477,
				'z': 0.29741148255412786
			},
			'minZoom': 1.4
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
				'x': - 0.9555961668217403,
				'y': - 0.21372085956920933,
				'z': 0.20287769749431522
			},
			'orthogVtr': {
				'x': - 0.2007018824439537,
				'y': - 0.03206598240734389,
				'z': - 0.9791274315203844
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
				'x': - 0.3782187002992708,
				'y': 0.5980094953178229,
				'z': 0.7066365814572957
			},
			'orthogVtr': {
				'x': - 0.8529576026902131,
				'y': - 0.521765263742409,
				'z': - 0.01497790254939571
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
				'x': - 0.45080051014815564,
				'y': - 0.8926247252066025,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.6475530604519006,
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
				'x': - 0.6341258089314805,
				'y': 0.6599899593600846,
				'z': - 0.4028619018855834
			},
			'orthogVtr': {
				'x': 0.3203213535376548,
				'y': 0.6984260406468439,
				'z': 0.6399963251567764
			},
			'minZoom': 0.5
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
				'x': - 0.4638544319256528,
				'y': 0.8067139912688442,
				'z': 0.36613058090525724
			},
			'orthogVtr': {
				'x': - 0.6196543902454139,
				'y': - 0.00007781398753933799,
				'z': - 0.7848747865708056
			},
			'minZoom': 1.4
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
				'x': 0.2507905208421556,
				'y': - 0.4444605683076416,
				'z': - 0.859976114712129
			},
			'orthogVtr': {
				'x': 0.041636341038598465,
				'y': - 0.8825924558732322,
				'z': 0.4682915458777517
			},
			'minZoom': 1.4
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
				'x': 0.9180471042650755,
				'y': 0.13653504757788593,
				'z': 0.372219955313272
			},
			'orthogVtr': {
				'x': - 0.3037152396366634,
				'y': - 0.3612801892061288,
				'z': 0.8816085741981122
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
				'x': - 0.6590118988516506,
				'y': 0.7227631997796143,
				'z': 0.20812658219524713
			},
			'orthogVtr': {
				'x': 0.15131732162292613,
				'y': - 0.14365161781113361,
				'z': 0.9779914523538066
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
				'x': 0.47954653817825055,
				'y': 0.8775164486898555,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.5488278272671246,
				'y': 0.2999242749406973,
				'z': 0.7802778000933669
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
				'x': 0.5865584384661536,
				'y': 0.5031683475594958,
				'z': 0.6346422711090036
			},
			'orthogVtr': {
				'x': - 0.6301284529631552,
				'y': - 0.20876240399602874,
				'z': 0.7479013246706145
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
				'x': - 0.46678928910023787,
				'y': - 0.5515086595402946,
				'z': 0.6913363566552552
			},
			'orthogVtr': {
				'x': 0.8840601255573146,
				'y': - 0.27035256193688345,
				'z': 0.38124426114205195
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
				'x': - 0.013588833044043055,
				'y': 0.13873171074921326,
				'z': 0.9902367676718017
			},
			'orthogVtr': {
				'x': - 0.6210309102865487,
				'y': 0.7749894692550062,
				'z': - 0.1170979547750717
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
				'x': - 0.6112321963892882,
				'y': 0.4593025861131327,
				'z': - 0.6445435101580923
			},
			'orthogVtr': {
				'x': 0.5181345466420753,
				'y': 0.8478273724777432,
				'z': 0.11280664011261565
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
				'x': - 0.09635663893031149,
				'y': 0.5703341715497982,
				'z': 0.8157415834053446
			},
			'orthogVtr': {
				'x': - 0.9065436964662226,
				'y': 0.28809825047189597,
				'z': - 0.3085091967387522
			},
			'minZoom': 1.4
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
				'x': 0.626429623407455,
				'y': - 0.3887360075769697,
				'z': 0.675625816062939
			},
			'orthogVtr': {
				'x': 0.314242176251246,
				'y': 0.9191558837539597,
				'z': 0.23749592843953826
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
				'x': - 0.6243322404915468,
				'y': - 0.006981493051915505,
				'z': - 0.7811277182622388
			},
			'orthogVtr': {
				'x': 0.7478879179393044,
				'y': - 0.2940686725666808,
				'z': - 0.5951363524565465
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
				'x': 0.8566248711698043,
				'y': 0.31519252465867315,
				'z': - 0.40846970817015044
			},
			'orthogVtr': {
				'x': 0.3717737397106561,
				'y': - 0.9260381245517394,
				'z': 0.06509745262489626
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
				'x': - 0.32096476118310624,
				'y': - 0.46995024324589285,
				'z': - 0.8222702663673288
			},
			'orthogVtr': {
				'x': - 0.27189223602009926,
				'y': - 0.7859382519012021,
				'z': 0.5553158346296936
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
				'x': 0.20303114018771398,
				'y': - 0.09199876988095526,
				'z': 0.9748407985176184
			},
			'orthogVtr': {
				'x': 0.19845359801046084,
				'y': 0.9787804904152053,
				'z': 0.05103842688869539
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
				'x': - 0.13544889333238347,
				'y': 0.39679870566797876,
				'z': 0.907857028653328
			},
			'orthogVtr': {
				'x': 0.26408297467333175,
				'y': - 0.8686946280963391,
				'z': 0.41908212274475243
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
				'x': 0.5773547424910704,
				'y': 0.7917948181013807,
				'z': 0.19930496067803058
			},
			'orthogVtr': {
				'x': - 0.7097188589744671,
				'y': 0.6073572249732884,
				'z': - 0.3569542582582921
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
				'x': 0.6831964132059929,
				'y': - 0.31929021868384555,
				'z': 0.6567316173561986
			},
			'orthogVtr': {
				'x': - 0.48335599001251117,
				'y': 0.47639539527417285,
				'z': 0.7344483741425192
			},
			'minZoom': 0.5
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
				'x': 0.7255739363713649,
				'y': 0.6839844441659059,
				'z': 0.07554960620426526
			},
			'orthogVtr': {
				'x': - 0.2077094997639108,
				'y': 0.11301659179420576,
				'z': 0.9716398580168725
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
				'x': 0.9855195374676822,
				'y': - 0.16741977569766814,
				'z': 0.026867451960101218
			},
			'orthogVtr': {
				'x': - 0.06015348549285329,
				'y': - 0.19705816476986618,
				'z': 0.9785446529824755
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
				'x': - 0.22823568746997325,
				'y': - 0.23498859276166822,
				'z': 0.9448221167166863
			},
			'orthogVtr': {
				'x': 0.9731551351034531,
				'y': - 0.02553415792044745,
				'z': 0.2287292937099961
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
				'x': 0.4949480225283064,
				'y': 0.46101658755796054,
				'z': - 0.7365393139485036
			},
			'orthogVtr': {
				'x': 0.8313086009814934,
				'y': - 0.004536578215804887,
				'z': 0.5557926136539457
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
				'x': - 0.47679977899939796,
				'y': - 0.8790119286711217,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.47109346122902923,
				'y': - 0.2555337997990948,
				'z': 0.8442591000086938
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
				'x': 0.912429537152919,
				'y': - 0.059192725336287166,
				'z': - 0.40493031622511677
			},
			'orthogVtr': {
				'x': - 0.3277621319184135,
				'y': 0.48677726946616906,
				'z': - 0.8097035721863634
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
				'x': - 0.05337857486816102,
				'y': 0.9985743476301823,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.38019740385898926,
				'y': - 0.02032336964666696,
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
				'x': 0.8073685442592416,
				'y': - 0.2869224403033543,
				'z': - 0.5155885442783624
			},
			'orthogVtr': {
				'x': 0.4182266113480891,
				'y': - 0.3381165122864603,
				'z': 0.8430680433271887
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
				'x': - 0.6460049894192199,
				'y': - 0.05952203266904438,
				'z': 0.7610089889563846
			},
			'orthogVtr': {
				'x': - 0.5088945116500561,
				'y': 0.776662355476095,
				'z': - 0.3712438034483196
			},
			'minZoom': 0.7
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
				'x': - 0.8071889331255606,
				'y': 0.5267693692692486,
				'z': - 0.26638329121642984
			},
			'orthogVtr': {
				'x': - 0.5533576819894697,
				'y': - 0.5181292786809778,
				'z': 0.6521789067094784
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
				'x': - 0.4833432980252392,
				'y': - 0.7925112952304121,
				'z': 0.3718939407765323
			},
			'orthogVtr': {
				'x': - 0.40131830323495116,
				'y': - 0.1769564928582823,
				'z': - 0.8986823794444375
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
				'x': - 0.6174799431714244,
				'y': 0.5850961215932671,
				'z': - 0.525719552877322
			},
			'orthogVtr': {
				'x': 0.04137143041526434,
				'y': 0.6915882820136714,
				'z': 0.7211061315276506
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
				'x': 0.9199470167863872,
				'y': 0.38325240469992394,
				'z': - 0.08255350142514958
			},
			'orthogVtr': {
				'x': - 0.30245216577758616,
				'y': 0.827783602606304,
				'z': 0.472543114088626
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
				'x': - 0.8782525334490882,
				'y': - 0.4781971220012287,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.17971939960386576,
				'y': - 0.33007103294870643,
				'z': 0.9266898351736681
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
				'x': 0.9028096442135148,
				'y': - 0.4299117225008697,
				'z': - 0.010519371245561961
			},
			'orthogVtr': {
				'x': 0.4166145651362995,
				'y': 0.8804267749563511,
				'z': - 0.22645308135737685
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
				'x': 0.5534347715391801,
				'y': 0.34662677586195517,
				'z': 0.7573373303270622
			},
			'orthogVtr': {
				'x': 0.42410393145335323,
				'y': 0.6652986634458099,
				'z': - 0.6144213080151347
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
				'x': - 0.1888255938514629,
				'y': - 0.881720517212366,
				'z': - 0.4323353150430811
			},
			'orthogVtr': {
				'x': - 0.44916431569440374,
				'y': - 0.31395658487865885,
				'z': 0.8364703702571346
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
				'x': - 0.34377406658577114,
				'y': 0.3269382091887021,
				'z': - 0.8803015384034986
			},
			'orthogVtr': {
				'x': 0.013773080410960384,
				'y': - 0.9355797300000464,
				'z': - 0.3528468096342007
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
				'x': - 0.8958969946718841,
				'y': 0.44425014766662435,
				'z': 0.0032219925618828266
			},
			'orthogVtr': {
				'x': - 0.4442602308074634,
				'y': - 0.8958507365142181,
				'z': - 0.009181786854018872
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
				'x': 0.9497359214266546,
				'y': - 0.21938171091297812,
				'z': - 0.22332340779407253
			},
			'orthogVtr': {
				'x': - 0.028242901863846454,
				'y': 0.6504199340943968,
				'z': - 0.7590495687548668
			},
			'minZoom': 1.8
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
				'x': - 0.8804727092136827,
				'y': 0.20316650531287483,
				'z': 0.42835870418245425
			},
			'orthogVtr': {
				'x': - 0.4530096128572049,
				'y': - 0.6269997050058933,
				'z': - 0.6337615171194035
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
				'x': - 0.8295930960445528,
				'y': 0.5395545714160281,
				'z': 0.14372250853390997
			},
			'orthogVtr': {
				'x': 0.12102363962446867,
				'y': 0.42503016315869324,
				'z': - 0.8970521941656135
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
				'x': 0.6539295593368567,
				'y': - 0.6061842368298171,
				'z': - 0.45267737125303303
			},
			'orthogVtr': {
				'x': - 0.6063990206106673,
				'y': - 0.06218134608180931,
				'z': - 0.7927254934729155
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
				'x': - 0.14378904242132262,
				'y': - 0.9885241471552888,
				'z': - 0.046311140889294444
			},
			'orthogVtr': {
				'x': - 0.19135311795484036,
				'y': 0.07368719611781159,
				'z': - 0.9787513378674156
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
				'x': - 0.31086958974373874,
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
				'y': 0.4067949195694316,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.041174619618783825,
				'y': - 0.09246383494471516,
				'z': 0.9948643575516037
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
				'x': - 0.5507242370238312,
				'y': 0.834682148003439,
				'z': 0.0029200272060627315
			},
			'orthogVtr': {
				'x': 0.5044613489238324,
				'y': 0.3300529589239354,
				'z': 0.7978620129743629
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
				'x': - 0.5138512560949707,
				'y': 0.521465549071983,
				'z': 0.6811978917617673
			},
			'orthogVtr': {
				'x': - 0.8122294023545907,
				'y': - 0.5512978541699767,
				'z': - 0.190667443309769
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
				'x': - 0.6637424673511214,
				'y': - 0.4605499270820803,
				'z': 0.5893553272002688
			},
			'orthogVtr': {
				'x': 0.19935264370832054,
				'y': - 0.8683748890197929,
				'z': - 0.4540744163310303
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
				'x': 0.6747281158903926,
				'y': 0.7379012322095161,
				'z': - 0.015612210947803145
			},
			'orthogVtr': {
				'x': - 0.43125745107037755,
				'y': 0.41132647542903544,
				'z': 0.8030115450648316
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
				'x': - 0.562365828794504,
				'y': - 0.7458495422604491,
				'z': - 0.3570057911493162
			},
			'orthogVtr': {
				'x': 0.6138452451715444,
				'y': - 0.6658332666405891,
				'z': 0.4240991346548689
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
				'x': 0.46037227694723853,
				'y': 0.8876485878926498,
				'z': - 0.011719685601584437
			},
			'orthogVtr': {
				'x': - 0.6910872587352419,
				'y': 0.3500784992812408,
				'z': - 0.6323317524486677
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
				'x': - 0.11244488726676388,
				'y': - 0.7243150006191746,
				'z': - 0.6802381400697922
			},
			'orthogVtr': {
				'x': 0.9821694593191093,
				'y': 0.02278137409865151,
				'z': - 0.1866123312511439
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
				'x': - 0.26819217547978064,
				'y': - 0.8885623706099757,
				'z': - 0.3721960109235496
			},
			'orthogVtr': {
				'x': - 0.17094640916489418,
				'y': - 0.3363238478365558,
				'z': 0.9261012874248918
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
				'x': 0.07211980776543117,
				'y': - 0.5351633590297431,
				'z': - 0.8416643704469612
			},
			'orthogVtr': {
				'x': - 0.43609539610871156,
				'y': - 0.7758447449876604,
				'z': 0.4559448839145125
			},
			'minZoom': 1.3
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
				'y': - 0.8183890934990482,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.036880281459301376,
				'y': - 0.025896958798687243,
				'z': 0.9989840801356457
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
				'x': - 0.7548804035635974,
				'y': - 0.39589196195665666,
				'z': 0.5229006892075869
			},
			'orthogVtr': {
				'x': 0.6289674227717772,
				'y': - 0.2110048957627351,
				'z': 0.7482492332478436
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
				'x': - 0.461354374299764,
				'y': - 0.5761478362926851,
				'z': 0.6746894189549223
			},
			'orthogVtr': {
				'x': - 0.7927372702197806,
				'y': - 0.07378208917009513,
				'z': - 0.6050816669856945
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
				'x': - 0.8347025778415597,
				'y': 0.27115021119904736,
				'z': 0.47932157213228715
			},
			'orthogVtr': {
				'x': - 0.32697585185843236,
				'y': - 0.9443779073345269,
				'z': - 0.03517329157063086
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
				'x': - 0.02870910577194269,
				'y': 0.045357305720405,
				'z': 0.9985582116549646
			},
			'orthogVtr': {
				'x': - 0.9921444800838611,
				'y': - 0.12297618783816872,
				'z': - 0.022938785144741843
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
				'x': 0.5762752888802496,
				'y': - 0.326684804532532,
				'z': 0.7491220393991396
			},
			'orthogVtr': {
				'x': - 0.687630607407143,
				'y': - 0.6891936227160869,
				'z': 0.22842131722840475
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
				'x': 0.29711386009947294,
				'y': - 0.8006106089225782,
				'z': 0.5203325926918372
			},
			'orthogVtr': {
				'x': - 0.9252427099025697,
				'y': - 0.1067679409807731,
				'z': 0.3640419406481556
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
				'x': - 0.573533173060661,
				'y': - 0.8191823358684989,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.3008348654837555,
				'y': - 0.210623163383094,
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
				'x': - 0.4250517763779624,
				'y': - 0.2810712148683039,
				'z': - 0.8604242904348961
			},
			'orthogVtr': {
				'x': 0.8883830602222743,
				'y': - 0.3117533494809639,
				'z': - 0.33702431276913397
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
				'x': - 0.3655120874888856,
				'y': 0.4073549094907767,
				'z': - 0.8369366114666501
			},
			'orthogVtr': {
				'x': - 0.6471147085089484,
				'y': 0.535100119352749,
				'z': 0.5430565498178367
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
				'x': 0.8096257119114543,
				'y': 0.3629326813624133,
				'z': - 0.46128741085245334
			},
			'orthogVtr': {
				'x': - 0.5636266180126579,
				'y': 0.7000624077124129,
				'z': - 0.4384491541507561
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
				'y': - 0.15128313967086732,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.017654929991370052,
				'y': - 0.11535806372160029,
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
				'x': - 0.4915382527656038,
				'y': - 0.8555870212994757,
				'z': 0.1623606942952268
			},
			'orthogVtr': {
				'x': 0.8663229237041972,
				'y': - 0.49940416342966604,
				'z': - 0.008948374921039504
			},
			'minZoom': 0.5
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
				'x': - 0.5740216007884333,
				'y': 0.009140132998738157,
				'z': 0.8187891424518585
			},
			'orthogVtr': {
				'x': - 0.816707645989933,
				'y': 0.0657285093304864,
				'z': - 0.5732960701441925
			},
			'minZoom': 1.8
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
				'x': 0.29546465831172464,
				'y': 0.8220683904268156,
				'z': - 0.4867280525609765
			},
			'orthogVtr': {
				'x': 0.9324826046158082,
				'y': - 0.13734549438162574,
				'z': 0.3340844313373271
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
				'x': - 0.6124508174636678,
				'y': 0.4370898174051072,
				'z': - 0.658677833017671
			},
			'orthogVtr': {
				'x': 0.6816653370147607,
				'y': - 0.1299184786886072,
				'z': - 0.7200371915448469
			},
			'minZoom': 1.9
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
				'x': - 0.7991973533240324,
				'y': 0.14992362823133604,
				'z': - 0.5820708686558825
			},
			'orthogVtr': {
				'x': 0.10263311452607168,
				'y': - 0.9201336569823795,
				'z': - 0.3779159921079167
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
				'x': 0.2845793738150832,
				'y': - 0.9498972735598826,
				'z': 0.12926619698326566
			},
			'orthogVtr': {
				'x': - 0.31703770634272777,
				'y': - 0.22050850547745976,
				'z': - 0.9224224041994203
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
				'x': - 0.6959276007278454,
				'y': - 0.5249754639722616,
				'z': - 0.4899852413821187
			},
			'orthogVtr': {
				'x': - 0.0009709961996511862,
				'y': - 0.6816357684887334,
				'z': 0.7316910114817279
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
				'x': - 0.5033586608462542,
				'y': 0.807376260650169,
				'z': - 0.30785326421789977
			},
			'orthogVtr': {
				'x': - 0.711263722071084,
				'y': - 0.5894546783931588,
				'z': - 0.382945296075047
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
				'x': 0.754741312489521,
				'y': 0.6560225234102828,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.038848753781536405,
				'y': - 0.0446947450298464,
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
				'x': - 0.7855257358064186,
				'y': - 0.483463762974245,
				'z': 0.3862798315684731
			},
			'orthogVtr': {
				'x': - 0.5237954639997049,
				'y': 0.8518434955188453,
				'z': 0.0009854113705526635
			},
			'minZoom': 1.3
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
				'x': 0.10242816658560722,
				'y': 0.09865180112118294,
				'z': 0.9898364980265468
			},
			'orthogVtr': {
				'x': - 0.9593255782962724,
				'y': 0.2729481581410587,
				'z': 0.07206759184214936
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
				'x': - 0.4618897040362845,
				'y': - 0.886937371692767,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.36022979296815105,
				'y': - 0.18759659674905116,
				'z': 0.9138063324065427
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
				'x': 0.6565175384750781,
				'y': - 0.12508383862295785,
				'z': 0.7438674310587676
			},
			'orthogVtr': {
				'x': - 0.30327188063906163,
				'y': 0.8591701464962307,
				'z': 0.41213204896403377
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
				'x': - 0.2615980688422445,
				'y': 0.03605488157875588,
				'z': 0.964503237885882
			},
			'orthogVtr': {
				'x': 0.9651054638860921,
				'y': 0.02192947100135398,
				'z': 0.2609416445851681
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
				'x': 0.7618947899729797,
				'y': 0.22732982207711522,
				'z': 0.6064960684179383
			},
			'orthogVtr': {
				'x': - 0.6260877975072949,
				'y': 0.49836166409877036,
				'z': 0.5997080302690377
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
				'x': - 0.8886713701214428,
				'y': - 0.33322655593382045,
				'z': 0.3149972354592369
			},
			'orthogVtr': {
				'x': - 0.2007573291563095,
				'y': 0.9003541247984174,
				'z': 0.3860815260388678
			},
			'minZoom': 1.4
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
				'x': 0.45678626791613575,
				'y': - 0.8723553702214241,
				'z': 0.17419073881550226
			},
			'orthogVtr': {
				'x': - 0.7267915251292677,
				'y': - 0.2530627326773982,
				'z': 0.6385400005717112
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
				'x': 0.7571310502221167,
				'y': - 0.2651556920595183,
				'z': - 0.5970301765890839
			},
			'orthogVtr': {
				'x': 0.0533904776791527,
				'y': - 0.8857460944458526,
				'z': 0.46108926800253164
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
				'x': - 0.7375137099751053,
				'y': 0.07994645876831123,
				'z': 0.6705833962522207
			},
			'orthogVtr': {
				'x': - 0.017733357266158913,
				'y': - 0.9949184432938414,
				'z': 0.09911013688735444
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
				'x': 0.7594944697289933,
				'y': - 0.4113228604141832,
				'z': - 0.5039659263797206
			},
			'orthogVtr': {
				'x': - 0.2838157013668398,
				'y': - 0.906618513965515,
				'z': 0.3122363172224046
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
				'x': - 0.17428782107789106,
				'y': 0.9366182731028149,
				'z': - 0.3039242766114975
			},
			'orthogVtr': {
				'x': 0.08423935657862902,
				'y': - 0.29333457656952727,
				'z': - 0.9522912143834968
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
				'x': - 0.5866509445039962,
				'y': 0.09541854829095703,
				'z': 0.804198961672182
			},
			'orthogVtr': {
				'x': - 0.5958606433615286,
				'y': - 0.7233658927472784,
				'z': - 0.3488436310192842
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
				'x': - 0.512422755175991,
				'y': - 0.7688824310484558,
				'z': 0.3824169546488009
			},
			'orthogVtr': {
				'x': 0.15006750494979376,
				'y': 0.3582955367239135,
				'z': 0.9214684217713954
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
				'x': - 0.8294759757594452,
				'y': 0.3682736117283166,
				'z': - 0.41993350966849186
			},
			'orthogVtr': {
				'x': 0.19885273523524025,
				'y': - 0.5078638308217169,
				'z': - 0.8381717717941555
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
				'x': 0.830713076158176,
				'y': - 0.5230749395925656,
				'z': 0.190547612606546
			},
			'orthogVtr': {
				'x': 0.06298090871130929,
				'y': 0.42838660556027275,
				'z': 0.9013979816454247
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
				'x': - 0.15843355575410967,
				'y': - 0.11949062070286709,
				'z': 0.98011264657444
			},
			'orthogVtr': {
				'x': - 0.541752171202423,
				'y': - 0.819366153928263,
				'z': - 0.18746650579307989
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
				'x': - 0.8829155497724147,
				'y': - 0.3712342804491177,
				'z': 0.2874808532572221
			},
			'orthogVtr': {
				'x': - 0.2533060989037292,
				'y': - 0.1389267135538122,
				'z': - 0.9573585475250698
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
				'x': 0.5913086929739837,
				'y': 0.677667227394687,
				'z': 0.43717405976178036
			},
			'orthogVtr': {
				'x': 0.47255342161574704,
				'y': - 0.7304411936573045,
				'z': 0.49310133474544765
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
				'x': - 0.14245578668580328,
				'y': 0.574270420883006,
				'z': 0.8061760555477844
			},
			'orthogVtr': {
				'x': - 0.315662530689757,
				'y': - 0.7983118960262738,
				'z': 0.5128891531134911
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
				'x': 0.2096152372059159,
				'y': 0.7637674549426761,
				'z': 0.6105085806944035
			},
			'orthogVtr': {
				'x': 0.9076750243135614,
				'y': 0.0801726143441435,
				'z': - 0.41194465908250466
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
				'x': - 0.32765732976831136,
				'y': 0.4348660821897414,
				'z': 0.8387682426093905
			},
			'orthogVtr': {
				'x': 0.7589807288341188,
				'y': 0.6498563922267301,
				'z': - 0.04043417787575651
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
				'x': - 0.8118924682680033,
				'y': 0.03009993562919111,
				'z': 0.5830305428061275
			},
			'orthogVtr': {
				'x': 0.21600600352557472,
				'y': - 0.9123100501224739,
				'z': 0.34789621855725655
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
				'x': - 0.10228874880047256,
				'y': 0.7663945789031836,
				'z': 0.6341737626996606
			},
			'orthogVtr': {
				'x': 0.7973384420336276,
				'y': - 0.3180286348535929,
				'z': 0.5129417084509189
			},
			'minZoom': 1.8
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
				'x': 0.7672886014435487,
				'y': - 0.06218189014380704,
				'z': - 0.6382802007213966
			},
			'orthogVtr': {
				'x': 0.2679458530742336,
				'y': 0.9353355570256148,
				'z': 0.2309814182654181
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
				'x': 0.35807581927053417,
				'y': - 0.2203422653178861,
				'z': - 0.9073207777673332
			},
			'orthogVtr': {
				'x': 0.9111990454279282,
				'y': 0.29448170856094447,
				'z': 0.28809169188690553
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
				'x': - 0.5855345340270076,
				'y': 0.5909509303348759,
				'z': - 0.5549110806229408
			},
			'orthogVtr': {
				'x': 0.7733621432916133,
				'y': 0.612428175472175,
				'z': - 0.163837496353018
			},
			'minZoom': 0.5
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
				'x': - 0.29434773951448445,
				'y': 0.9047509674201022,
				'z': 0.30787188113743386
			},
			'orthogVtr': {
				'x': 0.6172144424193562,
				'y': - 0.06598824061116007,
				'z': 0.7840228849784976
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
				'x': - 0.6640057625010456,
				'y': 0.7457230896464102,
				'z': 0.05471216440259803
			},
			'orthogVtr': {
				'x': - 0.2043309820234897,
				'y': - 0.25135219689231725,
				'z': 0.9460818795974915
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
				'x': 0.49089920173435697,
				'y': - 0.8442764688876304,
				'z': 0.21497724953865432
			},
			'orthogVtr': {
				'x': 0.6784054331646235,
				'y': 0.5252540989210418,
				'z': 0.5136868694247145
			},
			'minZoom': 0.5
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
				'x': 0.8617675864825804,
				'y': 0.20088636265828594,
				'z': - 0.4658339792092368
			},
			'orthogVtr': {
				'x': 0.2273362524794098,
				'y': 0.6679693258039546,
				'z': 0.7086149928512862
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
				'x': 0.43688198811421214,
				'y': - 0.8577354027712396,
				'z': - 0.27096883085372125
			},
			'orthogVtr': {
				'x': - 0.8433966009921076,
				'y': - 0.49533494806904654,
				'z': 0.20814769433360175
			},
			'minZoom': 0.5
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
				'x': - 0.8927005750928302,
				'y': 0.394439776483226,
				'z': - 0.21795170556064225
			},
			'orthogVtr': {
				'x': 0.15818383383863638,
				'y': - 0.17860040138151323,
				'z': - 0.9711229434723869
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
				'x': - 0.8889208613567797,
				'y': - 0.45806080627436435,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.06352838255927852,
				'y': - 0.12328429713187919,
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
				'x': - 0.5749987034945993,
				'y': - 0.690679098839275,
				'z': 0.4385645601346476
			},
			'orthogVtr': {
				'x': - 0.03657468550757373,
				'y': - 0.5138057967708278,
				'z': - 0.8571265341737568
			},
			'minZoom': 0.5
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
				'x': 0.9967315953135941,
				'y': 0.07486308217711718,
				'z': 0.030358620366541345
			},
			'orthogVtr': {
				'x': 0.06688116876272313,
				'y': - 0.5539278196039329,
				'z': - 0.8298740144948298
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
				'x': 0.1925965164615761,
				'y': 0.9704565409168768,
				'z': 0.1453295704201872
			},
			'orthogVtr': {
				'x': - 0.5593702660818548,
				'y': - 0.013105648002517109,
				'z': 0.828814302129222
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
				'x': - 0.1020008741300567,
				'y': - 0.4109157108990262,
				'z': - 0.9059492812586434
			},
			'orthogVtr': {
				'x': 0.9944391547276055,
				'y': - 0.01813087165077537,
				'z': - 0.10374024791674999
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
				'x': - 0.2518038416913339,
				'y': 0.20462885964857974,
				'z': - 0.9458973808550311
			},
			'orthogVtr': {
				'x': - 0.8813067153257813,
				'y': - 0.45232288571321705,
				'z': 0.13675701291615855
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
				'x': - 0.7485075388306277,
				'y': 0.6529948429696547,
				'z': - 0.11547380382039972
			},
			'orthogVtr': {
				'x': - 0.1736605439741941,
				'y': - 0.024967323308681455,
				'z': 0.9844890290061066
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
				'x': - 0.24593619069070263,
				'y': - 0.7900425139107669,
				'z': - 0.5615587380872121
			},
			'orthogVtr': {
				'x': 0.6266922898067618,
				'y': 0.3123662500820903,
				'z': - 0.7139216341493027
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
				'x': - 0.0008647011799564567,
				'y': 0.2465095411955918,
				'z': - 0.9691399787396082
			},
			'orthogVtr': {
				'x': 0.9987561074580938,
				'y': - 0.048103317149817956,
				'z': - 0.013126640634245745
			},
			'minZoom': 0.5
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
				'x': - 0.3864374583441875,
				'y': - 0.685517739198469,
				'z': - 0.6170344561146518
			},
			'orthogVtr': {
				'x': 0.24598975689325478,
				'y': - 0.721377227447985,
				'z': 0.647382371727139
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
				'x': - 0.7268939366442538,
				'y': 0.06339326497725858,
				'z': 0.6838175917782042
			},
			'orthogVtr': {
				'x': - 0.6720597659340054,
				'y': - 0.27051228336394334,
				'z': - 0.6893176158796146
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
				'x': 0.834065852553462,
				'y': 0.4892372148793108,
				'z': 0.25491390935255387
			},
			'orthogVtr': {
				'x': - 0.18250761310206423,
				'y': - 0.19135227247276923,
				'z': 0.9644041056420771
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
				'x': 0.8136951539876793,
				'y': 0.5743906170680106,
				'z': - 0.08930630101620367
			},
			'orthogVtr': {
				'x': 0.5658688648438751,
				'y': - 0.8178571766986361,
				'z': - 0.10441296051180671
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
				'x': - 0.1251110853422723,
				'y': 0.23531342153970072,
				'z': - 0.9638333932624238
			},
			'orthogVtr': {
				'x': 0.1171100695542495,
				'y': - 0.9611724849373111,
				'z': - 0.24986533534773028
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
				'x': 0.23868265648391163,
				'y': - 0.9596160354358119,
				'z': - 0.1488880587160623
			},
			'orthogVtr': {
				'x': - 0.9484156767013344,
				'y': - 0.26329514091021655,
				'z': 0.17658814501607742
			},
			'minZoom': 1.7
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
				'x': 0.6349422661662509,
				'y': 0.75236078758402,
				'z': - 0.1755037433834928
			},
			'orthogVtr': {
				'x': 0.6204586952600761,
				'y': - 0.6319555754666805,
				'z': - 0.4643954759822072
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
				'x': - 0.2778982382536602,
				'y': 0.9543008437247842,
				'z': - 0.10992028403200671
			},
			'orthogVtr': {
				'x': 0.9471968178668166,
				'y': 0.2531621927202584,
				'z': - 0.19679200288641668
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
				'x': 0.8900973136319758,
				'y': - 0.2986486079541378,
				'z': 0.3442902572426295
			},
			'orthogVtr': {
				'x': - 0.43316046857383905,
				'y': - 0.7892846019563182,
				'z': 0.4352032003323833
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
				'x': 0.6225865763023218,
				'y': - 0.5799000871673491,
				'z': 0.5254539408087582
			},
			'orthogVtr': {
				'x': 0.6782405343849365,
				'y': 0.7348034544928822,
				'z': 0.0073253520435917485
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
				'x': 0.6885962179132841,
				'y': 0.06716136428951647,
				'z': 0.7220281156729924
			},
			'orthogVtr': {
				'x': - 0.4737418977157426,
				'y': - 0.7121739146895845,
				'z': 0.5180510878131608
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
				'x': 0.9891284699514481,
				'y': - 0.09565513774605508,
				'z': - 0.11169138084154256
			},
			'orthogVtr': {
				'x': - 0.13714704486226834,
				'y': - 0.32599726897920545,
				'z': - 0.9353696962718253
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
				'x': - 0.345826530048092,
				'y': 0.8826993792334196,
				'z': 0.3181914785405665
			},
			'orthogVtr': {
				'x': - 0.8456482874157885,
				'y': - 0.14627664889428146,
				'z': - 0.5133050905446032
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
				'x': 0.666984362729454,
				'y': 0.20048387430986048,
				'z': 0.7175918589393919
			},
			'orthogVtr': {
				'x': - 0.5823889789508616,
				'y': - 0.46042203566829903,
				'z': 0.669951211856231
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
				'x': 0.6030297713894027,
				'y': 0.013760755274822983,
				'z': 0.797599985225872
			},
			'orthogVtr': {
				'x': - 0.25384189536118645,
				'y': - 0.9445691322925118,
				'z': 0.2082149045568352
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
				'x': 0.8764152342980692,
				'y': - 0.4802888731087135,
				'z': - 0.034913256196213036
			},
			'orthogVtr': {
				'x': 0.4632257820070887,
				'y': 0.8210230644181483,
				'z': 0.3336809892357583
			},
			'minZoom': 1.8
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
				'x': 0.7495922042028292,
				'y': - 0.2763731848963037,
				'z': - 0.6014394317540359
			},
			'orthogVtr': {
				'x': - 0.6396969049617165,
				'y': - 0.0691161223159496,
				'z': - 0.7655134430030656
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
				'x': 0.44603680369196513,
				'y': - 0.384078596773921,
				'z': - 0.8084149932135296
			},
			'orthogVtr': {
				'x': - 0.5991581352267502,
				'y': - 0.79912471172474,
				'z': 0.049083847673695336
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
				'x': - 0.3697390611274582,
				'y': 0.5513374886944067,
				'z': - 0.7478769953921104
			},
			'orthogVtr': {
				'x': 0.4757213481043169,
				'y': 0.8037428841982031,
				'z': 0.35733258325902106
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
				'x': - 0.012819500171211879,
				'y': 0.0787828173780451,
				'z': - 0.9968093740035445
			},
			'orthogVtr': {
				'x': - 0.4671877682464114,
				'y': - 0.8818612266291791,
				'z': - 0.06368960801431703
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
				'x': 0.9954530086086192,
				'y': - 0.08817649038692416,
				'z': 0.036030739585707884
			},
			'orthogVtr': {
				'x': 0.062078752978391064,
				'y': 0.3136570795296274,
				'z': - 0.9475048627260935
			},
			'minZoom': 0.5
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
				'y': 0.6956085999615383,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.09736672385754902,
				'y': - 0.10055984819963382,
				'z': 0.9901552595503973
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
				'x': - 0.008704081527529078,
				'y': 0.2112867732887071,
				'z': - 0.9773853581868355
			},
			'orthogVtr': {
				'x': 0.5610171028211383,
				'y': 0.810132106868978,
				'z': 0.17013459307914847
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
				'x': - 0.40421309169187836,
				'y': - 0.6917583451287419,
				'z': - 0.5983996728355034
			},
			'orthogVtr': {
				'x': - 0.5340798596242259,
				'y': - 0.352612074756437,
				'z': 0.7683901536847855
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
				'x': 0.8415252782861895,
				'y': - 0.404739048680416,
				'z': 0.3578009341500147
			},
			'orthogVtr': {
				'x': - 0.059223032673857146,
				'y': 0.5892165506453926,
				'z': 0.8058017677111764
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
				'x': - 0.9986844787755841,
				'y': 0.051276815938005364,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.002771184274305427,
				'y': - 0.05397251510159712,
				'z': 0.9985385761958954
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
				'x': 0.3657397478830592,
				'y': 0.8703446822068152,
				'z': - 0.32974925469628336
			},
			'orthogVtr': {
				'x': - 0.2323937942060052,
				'y': 0.42847250026663497,
				'z': 0.8731577411497854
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
				'x': - 0.9023918421147243,
				'y': - 0.1478029222290998,
				'z': - 0.4047755667840309
			},
			'orthogVtr': {
				'x': 0.4273256546441292,
				'y': - 0.42794981616811856,
				'z': - 0.7963992338799932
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
				'x': 0.9351142627840963,
				'y': - 0.32846139793133244,
				'z': 0.13294519775738878
			},
			'orthogVtr': {
				'x': - 0.05875369645958002,
				'y': - 0.5137147240929376,
				'z': - 0.855946952446501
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
				'x': - 0.9736667737654765,
				'y': - 0.047422002368366356,
				'z': - 0.22298916421320328
			},
			'orthogVtr': {
				'x': 0.0837779612025289,
				'y': - 0.9841145883719243,
				'z': - 0.1565238964832699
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
				'x': 0.023616744423425467,
				'y': 0.178337780619749,
				'z': 0.9836858672291988
			},
			'orthogVtr': {
				'x': - 0.9989732367658568,
				'y': - 0.03384234098459946,
				'z': 0.03011923276296119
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
				'x': 0.1556460345221709,
				'y': - 0.18366974858603258,
				'z': - 0.9705873146666749
			},
			'orthogVtr': {
				'x': 0.978679747529807,
				'y': - 0.10463092074072565,
				'z': 0.17674366240389316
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
				'x': 0.7968517251049455,
				'y': - 0.588079638787522,
				'z': - 0.13852677228900467
			},
			'orthogVtr': {
				'x': - 0.43813090536790406,
				'y': - 0.40458417034251226,
				'z': - 0.8027159889212132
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
				'x': - 0.6317955541412071,
				'y': - 0.540316484606735,
				'z': 0.5557809588584562
			},
			'orthogVtr': {
				'x': 0.7671760327336515,
				'y': - 0.3333919391580726,
				'z': 0.5479879101800288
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
				'x': 0.5251540511482445,
				'y': - 0.8323651499628804,
				'z': 0.17714818568040344
			},
			'orthogVtr': {
				'x': 0.09842433837319461,
				'y': 0.26617292224451794,
				'z': 0.958887180579453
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
				'x': - 0.9396190746750629,
				'y': - 0.34222214204633017,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.02890850725762902,
				'y': - 0.07937237689305732,
				'z': 0.9964257744531112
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
				'x': - 0.5771166259201802,
				'y': 0.6997538490986047,
				'z': - 0.42104744478288164
			},
			'orthogVtr': {
				'x': 0.14972003369498313,
				'y': - 0.41617540772560657,
				'z': - 0.8968734255817808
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
				'x': - 0.6832370357940568,
				'y': - 0.019321849266002923,
				'z': - 0.7299409695723982
			},
			'orthogVtr': {
				'x': - 0.7300402354042089,
				'y': - 0.0026147655896825283,
				'z': 0.6833991642458151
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
				'x': 0.1241949723878668,
				'y': - 0.03049734023766795,
				'z': - 0.9917890506917311
			},
			'orthogVtr': {
				'x': - 0.9889623495228065,
				'y': 0.07759022811944942,
				'z': - 0.12622688987177957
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
				'x': - 0.5853896544784583,
				'y': 0.6343457106326559,
				'z': - 0.50490045734931
			},
			'orthogVtr': {
				'x': - 0.25593450165529463,
				'y': 0.4463272831868065,
				'z': 0.8574902256851331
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
				'x': - 0.8723580089766697,
				'y': 0.122441609788057,
				'z': 0.4732859139745971
			},
			'orthogVtr': {
				'x': - 0.4554470543197022,
				'y': 0.1482544885635703,
				'z': - 0.877831753431294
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
				'y': - 0.8842980048449051,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.5263800347990494,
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
				'x': - 0.2007521464017924,
				'y': - 0.12871070828434872,
				'z': 0.9711499005241234
			},
			'orthogVtr': {
				'x': 0.9519754212084497,
				'y': - 0.2595633304002065,
				'z': 0.16238742231634953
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
				'x': 0.045982115404074264,
				'y': 0.263606144935139,
				'z': 0.9635338320035269
			},
			'orthogVtr': {
				'x': 0.5037464410387525,
				'y': - 0.8390502476873409,
				'z': 0.20550962263748832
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
				'x': 0.9989017727387898,
				'y': - 0.046853478198565314,
				'z': 0
			},
			'orthogVtr': {
				'x': 0.0301752859721013,
				'y': 0.6433278341191517,
				'z': 0.764995914998285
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
				'x': - 0.3353200195262709,
				'y': 0.9370364971935734,
				'z': - 0.09758630760562444
			},
			'orthogVtr': {
				'x': 0.5438502901531114,
				'y': 0.10794836507501634,
				'z': - 0.8322103173945921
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
				'x': 0.0645643103923314,
				'y': - 0.15415794804588034,
				'z': 0.985934468855738
			},
			'orthogVtr': {
				'x': 0.9903289700726691,
				'y': - 0.11168202549828407,
				'z': - 0.08231437429396504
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
				'x': 0.942613416535624,
				'y': - 0.10872161374755485,
				'z': - 0.3156890205109544
			},
			'orthogVtr': {
				'x': - 0.2947249339489686,
				'y': - 0.7152433319845868,
				'z': - 0.6336909257361686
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
				'x': 0.04160763897820656,
				'y': 0.6802279137960358,
				'z': - 0.731818822982405
			},
			'orthogVtr': {
				'x': - 0.9953370569768527,
				'y': - 0.03557572242248998,
				'z': - 0.08965774357396958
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
				'x': 0.9334949197140051,
				'y': 0.1544976071726685,
				'z': - 0.32360118084775724
			},
			'orthogVtr': {
				'x': - 0.35104316051152856,
				'y': 0.20955341350247664,
				'z': - 0.9126094818417883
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
				'y': - 0.7513234374005276,
				'z': 0
			},
			'orthogVtr': {
				'x': - 0.22407730169804033,
				'y': 0.19682104667561223,
				'z': 0.954489831506466
			},
			'minZoom': 1.3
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
				'x': 0.7782170148379226,
				'y': 0.3061499930862806,
				'z': 0.5483160216061744
			},
			'orthogVtr': {
				'x': 0.4114379125847173,
				'y': - 0.9081910013949972,
				'z': - 0.07686318412011472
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
				'x': 0.10036573001147947,
				'y': - 0.5944886725236919,
				'z': - 0.7978157296520804
			},
			'orthogVtr': {
				'x': 0.9395500853107808,
				'y': 0.3204700994804687,
				'z': - 0.12060079822075505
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
				'x': 0.6079926118552165,
				'y': - 0.7091745773444529,
				'z': 0.35695434270756404
			},
			'orthogVtr': {
				'x': - 0.7937974898057393,
				'y': - 0.5515768050812005,
				'z': 0.25621977533852225
			},
			'minZoom': 0.5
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
				'x': - 0.014167496734885793,
				'y': - 0.9520645870691644,
				'z': - 0.30556882053817047
			},
			'orthogVtr': {
				'x': 0.998749418851889,
				'y': - 0.02812814797634006,
				'z': 0.041332863854751954
			},
			'minZoom': 0.5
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
				'x': - 0.576632288587742,
				'y': - 0.40944600983550794,
				'z': - 0.7070001193690455
			},
			'orthogVtr': {
				'x': - 0.4215984392486295,
				'y': 0.8903631016586077,
				'z': - 0.17177981030372605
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
				'x': - 0.8133435468134174,
				'y': 0.03559900412086711,
				'z': - 0.5806935385920641
			},
			'orthogVtr': {
				'x': 0.5707666409522452,
				'y': 0.24214998916652342,
				'z': - 0.7845946879266668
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
				'x': 0.5834192235033069,
				'y': 0.645025547899226,
				'z': - 0.49352208887151316
			},
			'orthogVtr': {
				'x': 0.28402829851724787,
				'y': - 0.7313286169135396,
				'z': - 0.6200696571553285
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
				'x': - 0.7210020909508467,
				'y': - 0.0332118709248366,
				'z': - 0.6921365157786279
			},
			'orthogVtr': {
				'x': 0.5830778643535117,
				'y': 0.5106140566596725,
				'z': - 0.6318967393827097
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
				'x': 0.12474610773872934,
				'y': - 0.9188487124003822,
				'z': 0.37437341295048854
			},
			'orthogVtr': {
				'x': 0.9914175751777872,
				'y': 0.10056218340828049,
				'z': - 0.08353705104177486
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
				'x': - 0.0286467874994401,
				'y': 0.3602956281847524,
				'z': 0.9323982099279882
			},
			'orthogVtr': {
				'x': 0.06085545829072216,
				'y': 0.9316794027148054,
				'z': - 0.35814815894153346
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
				'x': - 0.31913231875210146,
				'y': 0.16720224664109828,
				'z': 0.9328440233211963
			},
			'orthogVtr': {
				'x': - 0.9395450072125315,
				'y': 0.07311183349586253,
				'z': - 0.3345292800710839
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
				'x': - 0.5662598284525808,
				'y': - 0.7971335335774963,
				'z': - 0.2095899242022582
			},
			'orthogVtr': {
				'x': 0.0759776821990244,
				'y': - 0.303686374289724,
				'z': 0.949737846923258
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
				'x': - 0.5082438806892987,
				'y': - 0.03664996254029666,
				'z': - 0.8604329944787548
			},
			'orthogVtr': {
				'x': 0.8094109672771799,
				'y': 0.32095083617133835,
				'z': - 0.4917768262254118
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
				'x': 0.9352398433036881,
				'y': 0.04025627587343072,
				'z': - 0.3517184495446534
			},
			'orthogVtr': {
				'x': - 0.35111373587204703,
				'y': - 0.0214509905125727,
				'z': - 0.9360870683264478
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
				'x': - 0.07118026975882435,
				'y': - 0.7743875123935304,
				'z': - 0.6286949577068522
			},
			'orthogVtr': {
				'x': 0.43110535326604527,
				'y': 0.5445003528901629,
				'z': - 0.7194911674842481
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
				'x': - 0.48317708400026127,
				'y': 0.5840258933511041,
				'z': - 0.6522680901228032
			},
			'orthogVtr': {
				'x': 0.010261580986765245,
				'y': - 0.7411754569604152,
				'z': - 0.6712329267513416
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
				'x': 0.8284623200475503,
				'y': - 0.5490850036903873,
				'z': - 0.11025353955205933
			},
			'orthogVtr': {
				'x': - 0.39583375479380034,
				'y': - 0.7133569491113607,
				'z': 0.5783057164859887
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
				'x': 0.0062837531831715365,
				'y': - 0.9794622163916458,
				'z': 0.2015298516525484
			},
			'orthogVtr': {
				'x': 0.5731445296352101,
				'y': 0.16867384000615168,
				'z': 0.8019067800229733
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
				'x': - 0.13066500449628052,
				'y': 0.19765798769599538,
				'z': - 0.9715235336830275
			},
			'orthogVtr': {
				'x': - 0.967111740110997,
				'y': - 0.24110337924477354,
				'z': 0.08101877965157299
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
				'x': 0.9006260384434475,
				'y': - 0.1420577180207802,
				'z': 0.4107217350328449
			},
			'orthogVtr': {
				'x': - 0.019426688743051035,
				'y': 0.9309638257015319,
				'z': 0.3645942388459376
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
				'x': 0.07387723370635696,
				'y': 0.5288176699001413,
				'z': - 0.8455140604042499
			},
			'orthogVtr': {
				'x': - 0.6082144288939757,
				'y': 0.6957919042596625,
				'z': 0.3820325044441741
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
				'x': 0.697725585513919,
				'y': 0.08037021660752205,
				'z': - 0.7118424232944527
			},
			'orthogVtr': {
				'x': - 0.652109261269832,
				'y': - 0.3400717760292617,
				'z': - 0.6775726518347813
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
				'x': - 0.665254591423194,
				'y': - 0.4432790721636362,
				'z': - 0.6007828166418422
			},
			'orthogVtr': {
				'x': - 0.6539685413326162,
				'y': 0.7341960347596077,
				'z': 0.18243171185558613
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
				'x': 0.10081833563150294,
				'y': 0.41094525237053414,
				'z': 0.9060682439830963
			},
			'orthogVtr': {
				'x': - 0.24880591331875823,
				'y': - 0.8713567296017568,
				'z': 0.42288658914104793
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
				'x': - 0.8288329894811135,
				'y': 0.2429548751622459,
				'z': 0.5039928612418015
			},
			'orthogVtr': {
				'x': - 0.11365165209246031,
				'y': 0.8089078064690317,
				'z': - 0.5768461342594867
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
				'x': 0.24279886294977626,
				'y': - 0.9580088097917651,
				'z': - 0.1525379707209366
			},
			'orthogVtr': {
				'x': 0.8808997928306098,
				'y': 0.15188060564648015,
				'z': 0.44827205647848134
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
				'x': - 0.7980334144676113,
				'y': 0.14068864172743797,
				'z': - 0.5859602166376608
			},
			'orthogVtr': {
				'x': - 0.579253069973275,
				'y': - 0.4471997101821229,
				'z': 0.6815264485987037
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
				'x': 0.6370260994104098,
				'y': 0.30231335982440505,
				'z': - 0.7090870053397105
			},
			'orthogVtr': {
				'x': 0.7007879551906965,
				'y': - 0.6102921893547504,
				'z': 0.3693774295652455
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
				'x': 0.48691756048686335,
				'y': - 0.8147764366214938,
				'z': - 0.31472312850488565
			},
			'orthogVtr': {
				'x': - 0.7314706539370583,
				'y': - 0.577299527777501,
				'z': 0.36287179231343775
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
				'x': 0.8974439573374602,
				'y': - 0.3351877285842381,
				'z': 0.28678132792254374
			},
			'orthogVtr': {
				'x': 0.21038608309356205,
				'y': 0.8966318985045082,
				'z': 0.38960099412700333
			},
			'minZoom': 2.1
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
				'x': - 0.9731123878979838,
				'y': 0.17434555398849355,
				'z': - 0.15051879724449307
			},
			'orthogVtr': {
				'x': - 0.12575119689510617,
				'y': 0.14535703250593188,
				'z': 0.9813551699463948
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
				'x': 0.029783836528937457,
				'y': 0.44269793241809896,
				'z': - 0.8961760227289938
			},
			'orthogVtr': {
				'x': - 0.9324139185188187,
				'y': - 0.310750778145939,
				'z': - 0.18449454852129227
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
				'x': - 0.15021539991144864,
				'y': - 0.9044275251993895,
				'z': 0.39930713153054403
			},
			'orthogVtr': {
				'x': - 0.9866276689232478,
				'y': 0.11129542140963217,
				'z': - 0.11907632883294043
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
				'x': - 0.48115084840885275,
				'y': 0.05153130639439968,
				'z': - 0.8751219260975741
			},
			'orthogVtr': {
				'x': - 0.6566258838110778,
				'y': 0.6402080976474382,
				'z': 0.39871799610247016
			},
			'minZoom': 1.6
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
				'x': 0.37003998160083834,
				'y': - 0.4785788327474918,
				'z': 0.7962617112877521
			},
			'orthogVtr': {
				'x': - 0.8013396067381099,
				'y': 0.26921617199135894,
				'z': 0.5342073449617954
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
				'x': - 0.417919569801948,
				'y': 0.8386425606940813,
				'z': - 0.3493163159215861
			},
			'orthogVtr': {
				'x': - 0.4844287478504244,
				'y': - 0.5309945934749729,
				'z': - 0.6952506957611897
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
				'x': - 0.5207571155422765,
				'y': 0.6924412711011304,
				'z': 0.49933667268481224
			},
			'orthogVtr': {
				'x': - 0.8037420506986493,
				'y': - 0.594827902468421,
				'z': - 0.013359729927989977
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
				'x': 0.11542545069131782,
				'y': - 0.0032649890063715624,
				'z': - 0.9933107797560111
			},
			'orthogVtr': {
				'x': 0.9431780092736682,
				'y': - 0.31333096089589463,
				'z': 0.11062979601633487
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
				'x': 0.7148325948097324,
				'y': - 0.19133370092028645,
				'z': - 0.672611162775144
			},
			'orthogVtr': {
				'x': 0.3071980021389415,
				'y': - 0.778142659776863,
				'z': 0.5478351837160809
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
				'x': 0.1960161990926717,
				'y': 0.4765753727101213,
				'z': - 0.857002662667667
			},
			'orthogVtr': {
				'x': 0.8471291780145043,
				'y': - 0.5224959001580416,
				'z': - 0.09679974212005021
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
				'x': 0.18550253350593293,
				'y': - 0.12357252061295276,
				'z': 0.974842880782458
			},
			'orthogVtr': {
				'x': 0.9554434289734458,
				'y': 0.254483728150857,
				'z': - 0.1495522856324999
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
				'x': 0.40041329485848814,
				'y': 0.45002404517109595,
				'z': - 0.7982152291634211
			},
			'orthogVtr': {
				'x': 0.8743601572520352,
				'y': - 0.44826494304027775,
				'z': 0.18588398600012074
			},
			'minZoom': 6.6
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
				'x': 0.8686728126371879,
				'y': 0.09194354565915197,
				'z': 0.48677913779929066
			},
			'orthogVtr': {
				'x': - 0.20616042353655656,
				'y': 0.9605881537595091,
				'z': 0.1864625394660429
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
				'x': 0.6263816756606486,
				'y': - 0.7786486113476111,
				'z': 0.03677412735871443
			},
			'orthogVtr': {
				'x': - 0.23231151010897566,
				'y': - 0.14143454110075682,
				'z': 0.9623032956685257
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
				'x': - 0.13912694933191114,
				'y': - 0.5642592657331426,
				'z': 0.8137906198795183
			},
			'orthogVtr': {
				'x': - 0.8104376843971878,
				'y': 0.5371183463828285,
				'z': 0.23386885574590735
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
				'x': 0.8684864168264074,
				'y': - 0.4937560388393839,
				'z': - 0.04400361232522447
			},
			'orthogVtr': {
				'x': 0.28694496275252157,
				'y': 0.4283568749996783,
				'z': 0.8568389440212578
			},
			'minZoom': 1.8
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
				'x': 0.18514205573746406,
				'y': - 0.9138376024400229,
				'z': - 0.3614183940587088
			},
			'orthogVtr': {
				'x': 0.12027969276237285,
				'y': 0.3860838342506246,
				'z': - 0.9145884694436756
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
				'x': - 0.6098563249293512,
				'y': - 0.6759799430623006,
				'z': 0.4136742432411698
			},
			'orthogVtr': {
				'x': 0.09621264545034183,
				'y': 0.4549664335867143,
				'z': 0.8852958099781296
			},
			'minZoom': 1.8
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
				'x': - 0.40981988782209067,
				'y': - 0.8103229993193384,
				'z': - 0.41883683734791105
			},
			'orthogVtr': {
				'x': - 0.33981313641668975,
				'y': 0.5617416310651493,
				'z': - 0.7543032362696835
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
				'x': 0.7703674855114976,
				'y': - 0.6119283681035811,
				'z': - 0.17910223219374102
			},
			'orthogVtr': {
				'x': - 0.45288570480475543,
				'y': - 0.7228848103768913,
				'z': 0.5218544713901241
			},
			'minZoom': 0.5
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
				'x': - 0.7815553806172248,
				'y': 0.6104161924775655,
				'z': - 0.12869832551147217
			},
			'orthogVtr': {
				'x': - 0.6152427090510412,
				'y': - 0.7883326555212323,
				'z': - 0.0028342897484499585
			},
			'minZoom': 2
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
				'x': 0.9186566746839243,
				'y': - 0.034313140836728984,
				'z': - 0.3935638733732976
			},
			'orthogVtr': {
				'x': 0.28427786010023537,
				'y': - 0.6343612131744308,
				'z': 0.7188685202988757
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
				'x': 0.09459465601460969,
				'y': 0.9864284635742416,
				'z': - 0.1342040882538197
			},
			'orthogVtr': {
				'x': 0.11612078097932405,
				'y': - 0.1448215198961351,
				'z': - 0.9826203191465794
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
				'x': - 0.5801756716655815,
				'y': - 0.7899991815161951,
				'z': 0.19823592815413982
			},
			'orthogVtr': {
				'x': - 0.4624836572586914,
				'y': 0.5198726391010475,
				'z': 0.7182209311087622
			},
			'minZoom': 0.5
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
				'x': - 0.03938610864763725,
				'y': - 0.44865405958921806,
				'z': - 0.8928372019913323
			},
			'orthogVtr': {
				'x': 0.9725462496582884,
				'y': - 0.22230482491517076,
				'z': 0.06880666461203819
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
				'x': - 0.9667110512424648,
				'y': 0.23745383078072457,
				'z': 0.09531747821489892
			},
			'orthogVtr': {
				'x': - 0.21196644937130202,
				'y': - 0.9518507008304474,
				'z': 0.22147340172018296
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
				'x': 0.902746778955269,
				'y': - 0.02281052640370218,
				'z': 0.42956714605643787
			},
			'orthogVtr': {
				'x': - 0.09459147845244348,
				'y': 0.9636256343089871,
				'z': 0.24995617437219583
			},
			'minZoom': 1.9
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
				'x': - 0.5155578702940714,
				'y': 0.8568297047174726,
				'z': - 0.0065528231786115675
			},
			'orthogVtr': {
				'x': - 0.8279106377672711,
				'y': - 0.49615712006655355,
				'z': 0.2615188101820858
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
				'x': 0.8370818640258639,
				'y': 0.28134085816453747,
				'z': - 0.4691921508787488
			},
			'orthogVtr': {
				'x': - 0.5181496082844917,
				'y': 0.6829067019558762,
				'z': - 0.5149363260233013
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
				'x': - 0.6289296686106439,
				'y': 0.10801663814615306,
				'z': - 0.7699219946364104
			},
			'orthogVtr': {
				'x': - 0.6614322451716513,
				'y': 0.4461209154902049,
				'z': 0.6028959394533774
			},
			'minZoom': 0.5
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
				'x': - 0.900853851039662,
				'y': 0.39739441357909416,
				'z': - 0.1747570288232739
			},
			'orthogVtr': {
				'x': 0.03438099629614143,
				'y': - 0.33597939914809194,
				'z': - 0.9412416217113289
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
				'x': - 0.05620768430756051,
				'y': 0.984373633063249,
				'z': - 0.16688093586339223
			},
			'orthogVtr': {
				'x': - 0.5731445296340716,
				'y': - 0.16867384002602595,
				'z': - 0.8019067800196062
			},
			'minZoom': 0.5
		},
		'shortNameLabel': {
			'vtr': {
				'x': - 0.16471437948254034,
				'y': - 0.9750569556439844,
				'z': - 0.14877199481746137
			},
			'orthogVtr': {
				'x': 0.5518361430862981,
				'y': - 0.21611628126902063,
				'z': 0.8054629874513713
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
				'x': - 0.9924069853661296,
				'y': 0.08610750146207219,
				'z': 0.08782866040461725
			},
			'orthogVtr': {
				'x': 0.017717093683116823,
				'y': - 0.6065457861195107,
				'z': 0.7948511268986717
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
				'x': - 0.962968599000948,
				'y': - 0.25749411715348636,
				'z': - 0.07992657236174844
			},
			'orthogVtr': {
				'x': 0.2490781895020601,
				'y': - 0.9631120702914567,
				'z': 0.10185870396426486
			},
			'minZoom': 1.5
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
				'x': 0.6994210818415271,
				'y': - 0.6995643439858528,
				'z': 0.14635531729073473
			},
			'orthogVtr': {
				'x': 0.614606328680637,
				'y': 0.48419616032137236,
				'z': - 0.6227464484649823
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
				'x': 0.23216469006618823,
				'y': - 0.3797221099791068,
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
				'x': 0.9033718252946177,
				'y': - 0.2676072004653401,
				'z': - 0.33512047314805204
			},
			'orthogVtr': {
				'x': - 0.22508169467071892,
				'y': 0.3692960931946587,
				'z': - 0.9016421830611738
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
				'x': 0.1567710316657867,
				'y': - 0.834147555443785,
				'z': 0.5287917353529671
			},
			'orthogVtr': {
				'x': - 0.9067468695352572,
				'y': 0.09064784886769142,
				'z': 0.41181680646092067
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
				'x': 0.3354964100915919,
				'y': - 0.7264290128750714,
				'z': 0.5997858351686907
			},
			'orthogVtr': {
				'x': - 0.8281072046081734,
				'y': - 0.5309400688024148,
				'z': - 0.179836317289151
			},
			'minZoom': 0.5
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
				'x': - 0.5360108198113909,
				'y': 0.03795347591681948,
				'z': 0.8433575367013401
			},
			'orthogVtr': {
				'x': - 0.1861291982169889,
				'y': - 0.9797189168064315,
				'z': - 0.07420758467120045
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
				'x': - 0.5436601973930066,
				'y': 0.5947945007678281,
				'z': - 0.5921596842296403
			},
			'orthogVtr': {
				'x': 0.31955363671909925,
				'y': - 0.5057079761332661,
				'z': - 0.801339451253209
			},
			'minZoom': 0.5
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
