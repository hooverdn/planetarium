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
		'color': 1,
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
		'color': 4,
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
		'color': 4,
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
		'color': 0,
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
		'color': 1,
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
		'color': 5,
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
		'color': 3,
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
		'color': 1,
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
		'color': 2,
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
		'color': 5,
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
		'color': 3,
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
		'color': 1,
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
		'color': 0,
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
				'latitude': 66,
				'longitude': 5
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
		'color': 2,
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
		'color': 3,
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
		'explan': '&AElig;thiopian King<br>Andromeda\'s Father',
		'color': 1,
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
		'color': 2,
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
		'color': 2,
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
		'color': 0,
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
		'color': 1,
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
		'color': 4,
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
		'color': 1,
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
		'color': 5,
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
		'color': 1,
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
		'color': 3,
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
		'color': 5,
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
			'Aqr',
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
			'Cet',
			'Eri',
			'Hor',
			'Phe',
			'Scl'
		],
		'color': 4,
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
		'color': 5,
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
		'color': 2,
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
		'color': 3,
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
		'color': 4,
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
		'color': 1,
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
		'color': 0,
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
		'color': 5,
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
		'color': 2,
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
				'longitude': 157
			}
		],
		'explan': 'Lesser Lion',
		'neighbors': [
			'Cnc',
			'Leo',
			'Lyn',
			'UMa'
		],
		'color': 0,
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
		'color': 1,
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
		'color': 2,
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
		'color': 4,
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
		'color': 5,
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
		'color': 3,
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
		'color': 2,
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
		'color': 5,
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
		'color': 4,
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
		'color': 3,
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
		'color': 2,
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
		'color': 4,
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
		'color': 3,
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
		'color': 1,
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
		'color': 0,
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
		'color': 1,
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
		'color': 0,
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
		'color': 5,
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
		'color': 2,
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
		'color': 0,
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
			'For',
			'Gru',
			'Phe',
			'PsA'
		],
		'color': 5,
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
		'color': 5,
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
		'color': 3,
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
		'color': 3,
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
		'color': 0,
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
		'color': 4,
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
		'color': 0,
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
		'color': 5,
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
		'color': 3,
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
		'color': 1,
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
		'color': 1,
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
		'letterVtr': {
			'x': - 0.06340117427041231,
			'y': 0.9575948392149545,
			'z': - 0.28105589303556344
		},
		'letterOrthogVtr': {
			'x': - 0.9796255515091458,
			'y': - 0.005940814910775416,
			'z': 0.20074482695351686
		},
		'shortNameVtr': {
			'x': - 0.6062505490204771,
			'y': 0.7864277138615757,
			'z': - 0.11828661244124718
		},
		'shortNameOrthogVtr': {
			'x': - 0.7721050458848432,
			'y': - 0.5464015192542702,
			'z': 0.32449834803245103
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
		'letterVtr': {
			'x': 0.8818037301130119,
			'y': 0.23742135521997998,
			'z': - 0.40749635782947374
		},
		'letterOrthogVtr': {
			'x': - 0.4672225238064739,
			'y': 0.5574539341511544,
			'z': - 0.6862566754118388
		},
		'shortNameVtr': {
			'x': 0.401540037164903,
			'y': - 0.5733121596713416,
			'z': 0.7141979880443452
		},
		'shortNameOrthogVtr': {
			'x': 0.9135865058914352,
			'y': 0.19605345237478855,
			'z': - 0.35626217883043054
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
		'letterVtr': {
			'x': - 0.5687311360182139,
			'y': - 0.028364258714694317,
			'z': - 0.8220342838051209
		},
		'letterOrthogVtr': {
			'x': 0.2538418936618947,
			'y': 0.944569132253738,
			'z': - 0.20821490680439805
		},
		'shortNameVtr': {
			'x': 0.6202835529461328,
			'y': 0.48577445489881194,
			'z': 0.615850219543912
		},
		'shortNameOrthogVtr': {
			'x': 0.05602790375292438,
			'y': - 0.8105791483542961,
			'z': 0.5829428087336508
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
		'letterVtr': {
			'x': 0.8903009661594987,
			'y': - 0.23919760762414366,
			'z': 0.38749025040941254
		},
		'letterOrthogVtr': {
			'x': 0.2635307763211494,
			'y': - 0.42331960128863744,
			'z': - 0.8668056558977919
		},
		'shortNameVtr': {
			'x': 0.8794387588624076,
			'y': - 0.2226408578036853,
			'z': 0.4207356864433863
		},
		'shortNameOrthogVtr': {
			'x': 0.29777802105513584,
			'y': - 0.4322569013500235,
			'z': - 0.8511652139342651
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
		'letterVtr': {
			'x': - 0.7873868073285238,
			'y': 0.5351465959139455,
			'z': - 0.30600675895592727
		},
		'letterOrthogVtr': {
			'x': 0.6032237934916166,
			'y': 0.5665435369831257,
			'z': - 0.5613817557315465
		},
		'shortNameVtr': {
			'x': - 0.8298046426484688,
			'y': 0.49182400580834845,
			'z': - 0.2636918700864261
		},
		'shortNameOrthogVtr': {
			'x': 0.543397814155034,
			'y': 0.6045350326707818,
			'z': - 0.5824570454937151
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
		'letterVtr': {
			'x': - 0.8523896483613335,
			'y': 0.43099654193737263,
			'z': 0.2960977342102921
		},
		'letterOrthogVtr': {
			'x': - 0.507349216216134,
			'y': - 0.5445640232095224,
			'z': - 0.6678673501757165
		},
		'shortNameVtr': {
			'x': - 0.6303865999324356,
			'y': 0.5898621970414704,
			'z': 0.5046536665149997
		},
		'shortNameOrthogVtr': {
			'x': - 0.7658877688371228,
			'y': - 0.3665659327290577,
			'z': - 0.5282474254628877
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
		'letterVtr': {
			'x': - 0.6186624419547812,
			'y': - 0.7856270262807973,
			'z': - 0.006852626630622489
		},
		'letterOrthogVtr': {
			'x': 0.7619624010038247,
			'y': - 0.6021073904537139,
			'z': 0.23849526162485055
		},
		'shortNameVtr': {
			'x': 0.35802018068091723,
			'y': - 0.9111266328066174,
			'z': 0.2041318427283674
		},
		'shortNameOrthogVtr': {
			'x': 0.913866219888978,
			'y': 0.3867704655894305,
			'z': 0.12351979231510105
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
		'letterVtr': {
			'x': - 0.08333056307408687,
			'y': - 0.994680231078739,
			'z': - 0.06055786620169429
		},
		'letterOrthogVtr': {
			'x': 0.9028734780345666,
			'y': - 0.049640963022244945,
			'z': - 0.4270307453240218
		},
		'shortNameVtr': {
			'x': - 0.5330328353249064,
			'y': - 0.8296150107335206,
			'z': 0.1661774065001361
		},
		'shortNameOrthogVtr': {
			'x': 0.7334851713197549,
			'y': - 0.5509917615302878,
			'z': - 0.39800450020041267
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
		'letterVtr': {
			'x': - 0.68188103862784,
			'y': - 0.21228434189991482,
			'z': - 0.6999811478489534
		},
		'letterOrthogVtr': {
			'x': - 0.540117696501309,
			'y': - 0.4992040573517095,
			'z': 0.6775457055060646
		},
		'shortNameVtr': {
			'x': 0.47824976903533933,
			'y': 0.04513466739988342,
			'z': 0.8770632931643798
		},
		'shortNameOrthogVtr': {
			'x': 0.7266127134393582,
			'y': 0.5405850483420631,
			'z': - 0.4240303882710562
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
		'letterVtr': {
			'x': 0.37203579418165655,
			'y': - 0.92125139874483,
			'z': - 0.11351311888199608
		},
		'letterOrthogVtr': {
			'x': 0.9280665633769299,
			'y': 0.3669712541768119,
			'z': 0.06343936120132844
		},
		'shortNameVtr': {
			'x': - 0.9638404660819065,
			'y': 0.265853845456802,
			'z': 0.018256198915558908
		},
		'shortNameOrthogVtr': {
			'x': - 0.26595062352559856,
			'y': - 0.9553500792574624,
			'z': - 0.12874972586031536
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
		'letterVtr': {
			'x': - 0.7494357801959002,
			'y': 0.4930501555159189,
			'z': 0.4418682558273343
		},
		'letterOrthogVtr': {
			'x': 0.5106054193502241,
			'y': 0.005575364096730789,
			'z': 0.8597970813194067
		},
		'shortNameVtr': {
			'x': - 0.6375959162111702,
			'y': 0.08359016075223372,
			'z': - 0.7658225203376132
		},
		'shortNameOrthogVtr': {
			'x': - 0.6448591555824373,
			'y': 0.4859446733574704,
			'z': 0.5899274903723398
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
		'letterVtr': {
			'x': 0.8839306469544774,
			'y': - 0.1578162519142482,
			'z': - 0.44018250988240964
		},
		'letterOrthogVtr': {
			'x': - 0.0695569012964355,
			'y': - 0.9752310812707504,
			'z': 0.20996708219509347
		},
		'shortNameVtr': {
			'x': 0.8434224671363009,
			'y': 0.22684399719254045,
			'z': - 0.48701164551520365
		},
		'shortNameOrthogVtr': {
			'x': 0.2735143379661087,
			'y': - 0.9615214153530275,
			'z': 0.025816172149881772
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
		'letterVtr': {
			'x': - 0.2500841439245153,
			'y': 0.18311132887938925,
			'z': 0.9507513671794358
		},
		'letterOrthogVtr': {
			'x': 0.8585106654909727,
			'y': - 0.41209141534492183,
			'z': 0.3051886345152224
		},
		'shortNameVtr': {
			'x': 0.8865560348879765,
			'y': - 0.45093903721366513,
			'z': - 0.10330722007934456
		},
		'shortNameOrthogVtr': {
			'x': - 0.11662349166407308,
			'y': - 0.0017544462857418189,
			'z': - 0.9931746488459674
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
		'letterVtr': {
			'x': - 0.891087189730092,
			'y': 0.4022465334353528,
			'z': - 0.21014601266302496
		},
		'letterOrthogVtr': {
			'x': - 0.3007045343426603,
			'y': - 0.8701283019003544,
			'z': - 0.39045296932891826
		},
		'shortNameVtr': {
			'x': - 0.9385315245114556,
			'y': 0.04174451624518569,
			'z': - 0.342660141921494
		},
		'shortNameOrthogVtr': {
			'x': 0.06015126078073987,
			'y': - 0.9576966799525873,
			'z': - 0.2814229824201978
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
		'letterVtr': {
			'x': - 0.2858458309577372,
			'y': 0.9329673399447818,
			'z': - 0.21877866331166443
		},
		'letterOrthogVtr': {
			'x': 0.2931043519679204,
			'y': 0.302484487286796,
			'z': 0.9069691140321756
		},
		'shortNameVtr': {
			'x': - 0.20914462990596203,
			'y': 0.9778847190653397,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.3519609694269409,
			'y': 0.07527548519471516,
			'z': 0.932982892302291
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
		'letterVtr': {
			'x': 0.5949097438856593,
			'y': 0.5795105821766584,
			'z': 0.5570007915390873
		},
		'letterOrthogVtr': {
			'x': 0.7279576362733947,
			'y': - 0.6822761419292285,
			'z': - 0.0676531296055064
		},
		'shortNameVtr': {
			'x': 0.5258885173417834,
			'y': 0.6394415330947875,
			'z': 0.5608527374288624
		},
		'shortNameOrthogVtr': {
			'x': 0.7792824846658042,
			'y': - 0.6264565223971652,
			'z': - 0.01646312968851224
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
		'letterVtr': {
			'x': - 0.6086210360534614,
			'y': - 0.7776971088986704,
			'z': - 0.15737738491873932
		},
		'letterOrthogVtr': {
			'x': 0.6879466960001549,
			'y': - 0.418374021039547,
			'z': - 0.593036695307863
		},
		'shortNameVtr': {
			'x': - 0.7255127670002247,
			'y': 0.36770851417084827,
			'z': 0.5817402113709731
		},
		'shortNameOrthogVtr': {
			'x': - 0.5633129210163705,
			'y': - 0.8028948021231775,
			'z': - 0.1950345860087065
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
		'letterVtr': {
			'x': 0.5411946316528261,
			'y': 0.7992700585522936,
			'z': - 0.2612962766133015
		},
		'letterOrthogVtr': {
			'x': 0.05527229875818962,
			'y': - 0.34387487958711027,
			'z': - 0.937387347993846
		},
		'shortNameVtr': {
			'x': - 0.5340147955063439,
			'y': - 0.8269987214495756,
			'z': 0.1757876926894619
		},
		'shortNameOrthogVtr': {
			'x': - 0.1038019967060867,
			'y': 0.2704730560148338,
			'z': 0.9571151819137684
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
		'letterVtr': {
			'x': 0.792559637978579,
			'y': - 0.39393414811938254,
			'z': 0.46547299297888384
		},
		'letterOrthogVtr': {
			'x': 0.3603745952329702,
			'y': - 0.31318568117457624,
			'z': - 0.8786608448189152
		},
		'shortNameVtr': {
			'x': 0.25455896863055705,
			'y': - 0.026042465934663916,
			'z': 0.9667065332652869
		},
		'shortNameOrthogVtr': {
			'x': 0.8325985588095927,
			'y': - 0.5025844943045586,
			'z': - 0.23278416173103517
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
		'letterVtr': {
			'x': - 0.44857015112605103,
			'y': - 0.33468920921996714,
			'z': 0.8287146389140624
		},
		'letterOrthogVtr': {
			'x': - 0.7683505358980852,
			'y': 0.6180502663941732,
			'z': - 0.16628686717602542
		},
		'shortNameVtr': {
			'x': 0.08240307972606144,
			'y': 0.5642567967341194,
			'z': - 0.8214767189586148
		},
		'shortNameOrthogVtr': {
			'x': 0.8858823053587781,
			'y': - 0.4190671376969875,
			'z': - 0.19898561544662208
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
		'letterVtr': {
			'x': - 0.8746525982879721,
			'y': 0.4426822598719243,
			'z': 0.1975227812248127
		},
		'letterOrthogVtr': {
			'x': 0.3115335000073688,
			'y': 0.20114610732017854,
			'z': 0.9287018476793819
		},
		'shortNameVtr': {
			'x': - 0.8905554137462149,
			'y': 0.4308699682173012,
			'z': 0.1458153816842703
		},
		'shortNameOrthogVtr': {
			'x': 0.2626429979383607,
			'y': 0.22534065364198375,
			'z': 0.938211194481367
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
		'letterVtr': {
			'x': 0.09447101913414838,
			'y': 0.9621302899182911,
			'z': 0.25569617080726914
		},
		'letterOrthogVtr': {
			'x': - 0.4899306750081914,
			'y': - 0.17865631196775636,
			'z': 0.8532583758042445
		},
		'shortNameVtr': {
			'x': - 0.11829624138659599,
			'y': - 0.9697103158852497,
			'z': - 0.21370049728424545
		},
		'shortNameOrthogVtr': {
			'x': 0.4847296556267534,
			'y': 0.13143316115008818,
			'z': - 0.86473260902204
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
		'letterVtr': {
			'x': 0.658328550304628,
			'y': - 0.714911208954932,
			'z': 0.23559601686871623
		},
		'letterOrthogVtr': {
			'x': 0.7186779469298705,
			'y': 0.5038916747725876,
			'z': - 0.47916092149876255
		},
		'shortNameVtr': {
			'x': 0.635313307692873,
			'y': - 0.7304616959868913,
			'z': 0.2506046922232204
		},
		'shortNameOrthogVtr': {
			'x': 0.7391018012546495,
			'y': 0.4810723098355171,
			'z': - 0.4714848460890897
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
		'letterVtr': {
			'x': - 0.8432187705041994,
			'y': 0.18962650703270212,
			'z': 0.5030148038576625
		},
		'letterOrthogVtr': {
			'x': - 0.4126585565566948,
			'y': - 0.828017000361126,
			'z': - 0.37960606266695485
		},
		'shortNameVtr': {
			'x': 0.17853890687342208,
			'y': 0.8488188796976054,
			'z': 0.4976247262760822
		},
		'shortNameOrthogVtr': {
			'x': - 0.9216446375705294,
			'y': - 0.03281576641437123,
			'z': 0.3866449114007906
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
		'letterVtr': {
			'x': - 0.8385467201898539,
			'y': 0.540816112027376,
			'z': 0.06601008279370653
		},
		'letterOrthogVtr': {
			'x': 0.09643891151068718,
			'y': 0.028091437133684456,
			'z': 0.9949424141659649
		},
		'shortNameVtr': {
			'x': - 0.7351573692505111,
			'y': 0.5092238820848852,
			'z': 0.4474758991846
		},
		'shortNameOrthogVtr': {
			'x': 0.4147345030633387,
			'y': - 0.18428845265789645,
			'z': 0.8910853259849831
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
		'letterVtr': {
			'x': 0.7716871609055205,
			'y': 0.4620963382262768,
			'z': 0.43699645295064327
		},
		'letterOrthogVtr': {
			'x': 0.6299530089515454,
			'y': - 0.6498885835173865,
			'z': - 0.4252105778630857
		},
		'shortNameVtr': {
			'x': 0.8830617263975091,
			'y': 0.3212423359363796,
			'z': 0.34206044637459765
		},
		'shortNameOrthogVtr': {
			'x': 0.46102478801619673,
			'y': - 0.72985721781079,
			'z': - 0.5047420989417408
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
		'letterVtr': {
			'x': 0.9809130062737472,
			'y': 0.11203620123011877,
			'z': 0.15892628397129216
		},
		'letterOrthogVtr': {
			'x': - 0.12774432086493548,
			'y': 0.9875022753803966,
			'z': 0.0923073377651849
		},
		'shortNameVtr': {
			'x': 0.9467219048183504,
			'y': 0.27233569205986075,
			'z': 0.1719037689156091
		},
		'shortNameOrthogVtr': {
			'x': - 0.2867517608095172,
			'y': 0.9557960687813134,
			'z': 0.0650177097015005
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
		'letterVtr': {
			'x': 0.6485569166368178,
			'y': - 0.7020444382669632,
			'z': - 0.2941216288901033
		},
		'letterOrthogVtr': {
			'x': 0.750924670035517,
			'y': 0.5269592761136445,
			'z': 0.39802771417306265
		},
		'shortNameVtr': {
			'x': - 0.8604644732492097,
			'y': 0.4881798934478111,
			'z': 0.1458810539763264
		},
		'shortNameOrthogVtr': {
			'x': - 0.4940797754020769,
			'y': - 0.7295429141709733,
			'z': - 0.4729189274300164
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
		'letterVtr': {
			'x': - 0.9389340996719956,
			'y': 0.29965242856386093,
			'z': - 0.16914839203763993
		},
		'letterOrthogVtr': {
			'x': - 0.2275368872062531,
			'y': - 0.17192642828179833,
			'z': 0.9584718400760411
		},
		'shortNameVtr': {
			'x': - 0.9641898264455185,
			'y': 0.26521308146273825,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.060895460794161395,
			'y': - 0.22138720854420457,
			'z': 0.9732828195070905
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
		'letterVtr': {
			'x': - 0.39346923503484965,
			'y': 0.9174664179615608,
			'z': - 0.058628772747457814
		},
		'letterOrthogVtr': {
			'x': - 0.9139129424283272,
			'y': - 0.3972689954681831,
			'z': - 0.08330953667916904
		},
		'shortNameVtr': {
			'x': - 0.3890688518026667,
			'y': 0.919366629983933,
			'z': - 0.0582273838407724
		},
		'shortNameOrthogVtr': {
			'x': - 0.9157949190806134,
			'y': - 0.3928514764125274,
			'z': - 0.0835905716371782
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
		'letterVtr': {
			'x': - 0.7706612668552436,
			'y': - 0.4379298910305993,
			'z': 0.4629239919371194
		},
		'letterOrthogVtr': {
			'x': 0.198866867763389,
			'y': 0.5248868167708628,
			'z': 0.8276145228825612
		},
		'shortNameVtr': {
			'x': - 0.7696744219845948,
			'y': - 0.6384365936744852,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.20265266706271162,
			'y': 0.24431020391142505,
			'z': 0.9482849892290437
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
		'letterVtr': {
			'x': - 0.8789353806284803,
			'y': 0.4690417641970671,
			'z': - 0.08644316120070761
		},
		'letterOrthogVtr': {
			'x': - 0.47018955575058086,
			'y': - 0.8825306539565203,
			'z': - 0.007837505352352305
		},
		'shortNameVtr': {
			'x': - 0.8951334257528704,
			'y': 0.4372926756363138,
			'z': - 0.08666755987544641
		},
		'shortNameOrthogVtr': {
			'x': - 0.438567864483241,
			'y': - 0.8986855109374213,
			'z': - 0.0047519126418291945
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
		'letterVtr': {
			'x': - 0.9213154390314473,
			'y': 0.19440227261146262,
			'z': 0.3367278102648937
		},
		'letterOrthogVtr': {
			'x': 0.13684017373501173,
			'y': - 0.6485075814729485,
			'z': 0.748807507724301
		},
		'shortNameVtr': {
			'x': - 0.8963879764662336,
			'y': 0.4432703414923798,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.25305328883914463,
			'y': - 0.5117281809492451,
			'z': 0.8210348968406088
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
		'letterVtr': {
			'x': - 0.5563846367959118,
			'y': - 0.2386858176145689,
			'z': - 0.795905281052429
		},
		'letterOrthogVtr': {
			'x': 0.6270662730222062,
			'y': 0.5078508450790402,
			'z': - 0.5906567602174249
		},
		'shortNameVtr': {
			'x': - 0.08526324658291866,
			'y': 0.1029480939697319,
			'z': - 0.9910256650209115
		},
		'shortNameOrthogVtr': {
			'x': 0.8339701155356943,
			'y': 0.5516204223248355,
			'z': - 0.014448393251533562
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
		'letterVtr': {
			'x': 0.8272575958684304,
			'y': 0.501468254819312,
			'z': 0.253326783989491
		},
		'letterOrthogVtr': {
			'x': 0.5543962087555662,
			'y': - 0.6555555865397413,
			'z': - 0.5127296721216651
		},
		'shortNameVtr': {
			'x': 0.7456034699142755,
			'y': 0.5847056671181332,
			'z': 0.31967913365080736
		},
		'shortNameOrthogVtr': {
			'x': 0.6601407061046551,
			'y': - 0.5825313901198197,
			'z': - 0.47420610252159096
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
		'letterVtr': {
			'x': - 0.8218283278561971,
			'y': 0.5436076312425062,
			'z': 0.17055480875073048
		},
		'letterOrthogVtr': {
			'x': - 0.40401093787667874,
			'y': - 0.34497623785531967,
			'z': - 0.8472110465469606
		},
		'shortNameVtr': {
			'x': 0.8055284588689064,
			'y': - 0.03390592000882878,
			'z': 0.5915862494519624
		},
		'shortNameOrthogVtr': {
			'x': - 0.435603650516374,
			'y': 0.6429372053461004,
			'z': 0.6299850868382164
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
		'letterVtr': {
			'x': - 0.7760469056644428,
			'y': - 0.33801536679636823,
			'z': 0.5324441867634203
		},
		'letterOrthogVtr': {
			'x': - 0.430329447619667,
			'y': - 0.33337818036528377,
			'z': - 0.8388537151182467
		},
		'shortNameVtr': {
			'x': 0.8858160418042799,
			'y': 0.4640365719231601,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.052556382697085756,
			'y': 0.10032676239146199,
			'z': 0.9935654821831545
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
		'letterVtr': {
			'x': 0.8744109833171009,
			'y': 0.2620745450656572,
			'z': - 0.40831650111531065
		},
		'letterOrthogVtr': {
			'x': - 0.40580238978334227,
			'y': 0.8563359903711829,
			'z': - 0.3193948841812184
		},
		'shortNameVtr': {
			'x': - 0.9491182835661901,
			'y': 0.276071311304989,
			'z': 0.15152265465834713
		},
		'shortNameOrthogVtr': {
			'x': - 0.16865536190652175,
			'y': - 0.8519266556756571,
			'z': 0.4957583506603501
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
		'letterVtr': {
			'x': 0.2962410952596958,
			'y': 0.5372767711409486,
			'z': - 0.7896675785871499
		},
		'letterOrthogVtr': {
			'x': 0.7576197830172404,
			'y': 0.37126345880050404,
			'z': 0.5368199964051228
		},
		'shortNameVtr': {
			'x': 0.7930993457414804,
			'y': 0.6090922982475118,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.18094184127556104,
			'y': - 0.23560445000831615,
			'z': 0.9548563207164148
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
		'letterVtr': {
			'x': - 0.021433881043382466,
			'y': - 0.7286064771631943,
			'z': - 0.684597100621422
		},
		'letterOrthogVtr': {
			'x': - 0.9974378539681487,
			'y': 0.06233051178229647,
			'z': - 0.03510889876328803
		},
		'shortNameVtr': {
			'x': - 0.026472557481312067,
			'y': - 0.7282822923754152,
			'z': - 0.6847657309714096
		},
		'shortNameOrthogVtr': {
			'x': - 0.9973168440799377,
			'y': 0.06601055881912843,
			'z': - 0.031649939001832175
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
		'letterVtr': {
			'x': 0.5049814901638964,
			'y': 0.2243532194701226,
			'z': - 0.8334622531976128
		},
		'letterOrthogVtr': {
			'x': - 0.8108912792104704,
			'y': 0.454150067121452,
			'z': - 0.3690569736964574
		},
		'shortNameVtr': {
			'x': 0.808548361535859,
			'y': 0.003355947829122847,
			'z': - 0.5884201599808135
		},
		'shortNameOrthogVtr': {
			'x': - 0.5087244039412897,
			'y': 0.5065327118431707,
			'z': - 0.6961494758077342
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
		'letterVtr': {
			'x': 0.07141227766634917,
			'y': - 0.7058218963003166,
			'z': - 0.7047806306231246
		},
		'letterOrthogVtr': {
			'x': 0.9974437216729918,
			'y': 0.05231248585247766,
			'z': 0.048676749265594094
		},
		'shortNameVtr': {
			'x': - 0.9790691307900494,
			'y': - 0.14577483328121937,
			'z': - 0.14203286632272746
		},
		'shortNameOrthogVtr': {
			'x': 0.2035124773579783,
			'y': - 0.6925827340144088,
			'z': - 0.6920345570162989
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
		'letterVtr': {
			'x': 0.20903654649584177,
			'y': 0.3143631140712617,
			'z': 0.926001919404334
		},
		'letterOrthogVtr': {
			'x': 0.9720705287873854,
			'y': - 0.1701055257468278,
			'z': - 0.16168796236395694
		},
		'shortNameVtr': {
			'x': - 0.9935382453259911,
			'y': 0.11349781969073673,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.03871880399038906,
			'y': 0.3389370181960578,
			'z': 0.9400119956223535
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
		'letterVtr': {
			'x': 0.45151675836923316,
			'y': 0.8732102732718623,
			'z': 0.18340238701886943
		},
		'letterOrthogVtr': {
			'x': - 0.8775572767576284,
			'y': 0.397429079870102,
			'z': 0.26822258011461214
		},
		'shortNameVtr': {
			'x': 0.5009530358836473,
			'y': 0.8490585577315576,
			'z': 0.16776656812894752
		},
		'shortNameOrthogVtr': {
			'x': - 0.850305952535605,
			'y': 0.4467052948160833,
			'z': 0.27826995286195366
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
		'letterVtr': {
			'x': - 0.8702792454863654,
			'y': 0.15807084374303323,
			'z': 0.4665057804937129
		},
		'letterOrthogVtr': {
			'x': 0.31257769793768914,
			'y': - 0.5547267622936533,
			'z': 0.7710858589983192
		},
		'shortNameVtr': {
			'x': 0.26981358498695085,
			'y': - 0.5463682805615281,
			'z': 0.7928949056165819
		},
		'shortNameOrthogVtr': {
			'x': 0.8844723917278774,
			'y': - 0.1849050416907897,
			'z': - 0.42839084237235414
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
		'letterVtr': {
			'x': - 0.9434212971785169,
			'y': - 0.3120037432357487,
			'z': 0.1122939011562312
		},
		'letterOrthogVtr': {
			'x': - 0.043493009609665206,
			'y': 0.45215061815324575,
			'z': 0.8908805624878855
		},
		'shortNameVtr': {
			'x': - 0.4917926268027576,
			'y': 0.24641161810613935,
			'z': 0.8351175526144553
		},
		'shortNameOrthogVtr': {
			'x': 0.8062725333764915,
			'y': 0.4909865901954913,
			'z': 0.3299344937572595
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
		'letterVtr': {
			'x': - 0.87521291684845,
			'y': 0.01118592286619303,
			'z': 0.48360854553167226
		},
		'letterOrthogVtr': {
			'x': - 0.48366506853833463,
			'y': - 0.00288851907098256,
			'z': - 0.8752483978467968
		},
		'shortNameVtr': {
			'x': 0.2610208301021056,
			'y': - 0.009854262687237249,
			'z': - 0.9652828703337166
		},
		'shortNameOrthogVtr': {
			'x': 0.9652966769834919,
			'y': - 0.006030084550217721,
			'z': 0.26108612273528736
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
		'letterVtr': {
			'x': 0.9810222266025227,
			'y': 0.1305347827218298,
			'z': - 0.14337385191028867
		},
		'letterOrthogVtr': {
			'x': - 0.1677430010101687,
			'y': 0.9422416826415188,
			'z': - 0.28990153001490415
		},
		'shortNameVtr': {
			'x': 0.9794893541007778,
			'y': - 0.19824586678510078,
			'z': - 0.03604416049605228
		},
		'shortNameOrthogVtr': {
			'x': 0.17647359201679397,
			'y': 0.9303533169231889,
			'z': - 0.3214028266999383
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
		'letterVtr': {
			'x': - 0.19110257815854442,
			'y': 0.9815700711722813,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.5958140304922717,
			'y': - 0.11599945910547448,
			'z': 0.7947010548349561
		},
		'shortNameVtr': {
			'x': - 0.19110257815854442,
			'y': 0.9815700711722813,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.5958140304922717,
			'y': - 0.11599945910547448,
			'z': 0.7947010548349561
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
		'letterVtr': {
			'x': - 0.6212169590079599,
			'y': 0.6108448905522529,
			'z': - 0.4908747391413707
		},
		'letterOrthogVtr': {
			'x': - 0.1010041322442077,
			'y': - 0.6835934297000693,
			'z': - 0.7228403614495327
		},
		'shortNameVtr': {
			'x': - 0.6151099492323607,
			'y': 0.31845128337790496,
			'z': - 0.7212686950577627
		},
		'shortNameOrthogVtr': {
			'x': 0.1332369890265669,
			'y': - 0.8596628627304211,
			'z': - 0.4931811707651377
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
		'letterVtr': {
			'x': - 0.5177378223079031,
			'y': - 0.49583259835222127,
			'z': 0.6972069863126409
		},
		'letterOrthogVtr': {
			'x': - 0.04013524256670126,
			'y': - 0.799959105509779,
			'z': - 0.5987107747619934
		},
		'shortNameVtr': {
			'x': - 0.5122803436881167,
			'y': - 0.42433030898962665,
			'z': 0.7466676893662623
		},
		'shortNameOrthogVtr': {
			'x': - 0.085041988539797,
			'y': - 0.8400763804259044,
			'z': - 0.5357607070658581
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
		'letterVtr': {
			'x': 0.17854406970992215,
			'y': 0.8443898942666905,
			'z': - 0.5051016943465002
		},
		'letterOrthogVtr': {
			'x': - 0.3101014206401802,
			'y': - 0.43889768933399786,
			'z': - 0.8433302598710773
		},
		'shortNameVtr': {
			'x': - 0.31250994152188344,
			'y': - 0.9499144890199268,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.1742940399486699,
			'y': - 0.057340551030198084,
			'z': 0.98302271023915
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
		'letterVtr': {
			'x': 0.47217200135525583,
			'y': 0.8278484841474204,
			'z': 0.30285390608507967
		},
		'letterOrthogVtr': {
			'x': 0.8540592854624623,
			'y': - 0.3445585061877027,
			'z': - 0.38969497395918107
		},
		'shortNameVtr': {
			'x': 0.47217200135525583,
			'y': 0.8278484841474204,
			'z': 0.30285390608507967
		},
		'shortNameOrthogVtr': {
			'x': 0.8540592854624623,
			'y': - 0.3445585061877027,
			'z': - 0.38969497395918107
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
		'letterVtr': {
			'x': - 0.6921557359981437,
			'y': 0.7124371986086895,
			'z': - 0.11555810297625702
		},
		'letterOrthogVtr': {
			'x': 0.234397111523365,
			'y': 0.37331669621062225,
			'z': 0.8976038315648445
		},
		'shortNameVtr': {
			'x': - 0.6565606893473991,
			'y': 0.7542732006399724,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.32085764751568047,
			'y': 0.27929206295085224,
			'z': 0.9050117753948621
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
		'letterVtr': {
			'x': - 0.513946306627738,
			'y': - 0.26541698687321374,
			'z': 0.8157285191672847
		},
		'letterOrthogVtr': {
			'x': - 0.8337869737508813,
			'y': - 0.06896172487548476,
			'z': - 0.5477623233716837
		},
		'shortNameVtr': {
			'x': - 0.3783132582120075,
			'y': 0.09856270753530982,
			'z': - 0.9204153797847601
		},
		'shortNameOrthogVtr': {
			'x': 0.9034492804546147,
			'y': 0.25590484384232903,
			'z': - 0.34393619836253414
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
		'letterVtr': {
			'x': - 0.04940930176748756,
			'y': - 0.3329081947640625,
			'z': - 0.9416638756784623
		},
		'letterOrthogVtr': {
			'x': - 0.7608408752927296,
			'y': - 0.5982537225642124,
			'z': 0.2514232406160095
		},
		'shortNameVtr': {
			'x': 0.6078152539823232,
			'y': 0.6702763051310301,
			'z': 0.42578197684530766
		},
		'shortNameOrthogVtr': {
			'x': 0.4603050441215709,
			'y': 0.1395172300574326,
			'z': - 0.8767292677179999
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
		'letterVtr': {
			'x': 0.12746774739709266,
			'y': - 0.524535456663038,
			'z': - 0.8417924495247084
		},
		'letterOrthogVtr': {
			'x': 0.620715612845167,
			'y': - 0.6197828874643122,
			'z': 0.48018881742148944
		},
		'shortNameVtr': {
			'x': 0.2209255912112771,
			'y': - 0.6131767212639452,
			'z': - 0.7584234909652693
		},
		'shortNameOrthogVtr': {
			'x': 0.5939089002567549,
			'y': - 0.5322429721380081,
			'z': 0.6033155366850019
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
		'letterVtr': {
			'x': - 0.5162693007654576,
			'y': - 0.8481346839356438,
			'z': 0.11888467938523857
		},
		'letterOrthogVtr': {
			'x': 0.8550192124372323,
			'y': - 0.5024769102163801,
			'z': 0.12829302811382748
		},
		'shortNameVtr': {
			'x': - 0.9598350110597857,
			'y': - 0.2805650575960254,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.27624010587440107,
			'y': - 0.9450390128726717,
			'z': 0.1749075986203753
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
		'letterVtr': {
			'x': - 0.43644043607431154,
			'y': 0.7439568601599588,
			'z': - 0.5060117943093819
		},
		'letterOrthogVtr': {
			'x': 0.22042279717132557,
			'y': - 0.456853578909314,
			'z': - 0.8617996274801469
		},
		'shortNameVtr': {
			'x': 0.17897980079578935,
			'y': - 0.25109181063196584,
			'z': 0.9512723761051094
		},
		'shortNameOrthogVtr': {
			'x': - 0.45500845559249353,
			'y': 0.8361458634561764,
			'z': 0.3063125860366492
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
		'letterVtr': {
			'x': 0.8140668393381564,
			'y': - 0.5423005684725692,
			'z': 0.20785878505445077
		},
		'letterOrthogVtr': {
			'x': - 0.5715458388879932,
			'y': - 0.8116062932801563,
			'z': 0.12095692935034721
		},
		'shortNameVtr': {
			'x': 0.921132893060289,
			'y': - 0.34738722539590555,
			'z': 0.17560270201257328
		},
		'shortNameOrthogVtr': {
			'x': - 0.37534471913506123,
			'y': - 0.9122043616916998,
			'z': 0.16431538068014412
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
		'letterVtr': {
			'x': - 0.7974832982415503,
			'y': 0.6029491639951949,
			'z': - 0.021741542338892583
		},
		'letterOrthogVtr': {
			'x': - 0.32019736564435036,
			'y': - 0.4534970344865346,
			'z': - 0.8317536214206325
		},
		'shortNameVtr': {
			'x': - 0.8463478746333672,
			'y': 0.496564899825948,
			'z': - 0.19266181605193106
		},
		'shortNameOrthogVtr': {
			'x': - 0.1490008021568518,
			'y': - 0.5680057701392055,
			'z': - 0.8094246141829284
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
		'letterVtr': {
			'x': 0.004429243120039478,
			'y': - 0.4968849333596063,
			'z': - 0.8678051306633322
		},
		'letterOrthogVtr': {
			'x': 0.7755942033727354,
			'y': - 0.5460765075916122,
			'z': 0.31662924620312577
		},
		'shortNameVtr': {
			'x': 0.7301292297046023,
			'y': - 0.6833090866737863,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.2616816662110068,
			'y': 0.27961201907691374,
			'z': 0.9237639440662115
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
		'letterVtr': {
			'x': - 0.11587390967201157,
			'y': - 0.584778040241109,
			'z': - 0.8028747602889817
		},
		'letterOrthogVtr': {
			'x': 0.22549065364659052,
			'y': 0.7717272243245247,
			'z': - 0.5946352296613426
		},
		'shortNameVtr': {
			'x': - 0.11994145934745883,
			'y': - 0.3037100083567477,
			'z': 0.9451847846604102
		},
		'shortNameOrthogVtr': {
			'x': - 0.2233536302687871,
			'y': - 0.9193957232529483,
			'z': - 0.32376636624260713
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
		'letterVtr': {
			'x': - 0.8729003371893802,
			'y': 0.44403917523230013,
			'z': - 0.2021737178608663
		},
		'letterOrthogVtr': {
			'x': 0.12248313250641871,
			'y': - 0.2016707862721014,
			'z': - 0.9717647741175885
		},
		'shortNameVtr': {
			'x': - 0.33576182123035175,
			'y': 0.3057840670823209,
			'z': 0.8909321543881284
		},
		'shortNameOrthogVtr': {
			'x': - 0.8149976170627715,
			'y': 0.37991841162963347,
			'z': - 0.4375395807087865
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
		'letterVtr': {
			'x': 0.6431113853471133,
			'y': - 0.44920876920422437,
			'z': 0.6201767713377716
		},
		'letterOrthogVtr': {
			'x': 0.4141826780967922,
			'y': - 0.47714240182966483,
			'z': - 0.7751050493583356
		},
		'shortNameVtr': {
			'x': 0.56119713399448,
			'y': - 0.35929541502173323,
			'z': 0.7456303249873506
		},
		'shortNameOrthogVtr': {
			'x': 0.5198050803858076,
			'y': - 0.5480512701363951,
			'z': - 0.6553186123611845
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
		'letterVtr': {
			'x': - 0.19437874526462834,
			'y': - 0.27567623832082644,
			'z': 0.9413923278923765
		},
		'letterOrthogVtr': {
			'x': 0.9013503806704863,
			'y': - 0.4288398542335871,
			'z': 0.060529915629259134
		},
		'shortNameVtr': {
			'x': - 0.37493487180752494,
			'y': - 0.18196153223878123,
			'z': 0.9090180651054136
		},
		'shortNameOrthogVtr': {
			'x': 0.8424010014524892,
			'y': - 0.47622579701137596,
			'z': 0.252130012122165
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
		'letterVtr': {
			'x': 0.7938577967265348,
			'y': - 0.5982363435042564,
			'z': 0.10910121854108401
		},
		'letterOrthogVtr': {
			'x': 0.46251260744272876,
			'y': 0.47751493749528773,
			'z': - 0.7470351882109704
		},
		'shortNameVtr': {
			'x': - 0.8523635308934403,
			'y': 0.5229497214865566,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.34293516102879695,
			'y': - 0.558955120754434,
			'z': 0.7549600309371014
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
		'letterVtr': {
			'x': - 0.8495005314243872,
			'y': - 0.2556726090043074,
			'z': - 0.46149795678270833
		},
		'letterOrthogVtr': {
			'x': 0.022524239492185072,
			'y': 0.856359031931229,
			'z': - 0.5158893942165386
		},
		'shortNameVtr': {
			'x': - 0.8050848953561074,
			'y': - 0.5354963341839951,
			'z': - 0.25511171542081
		},
		'shortNameOrthogVtr': {
			'x': - 0.2720235385485284,
			'y': 0.7155158633047655,
			'z': - 0.6434595899003861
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
		'letterVtr': {
			'x': - 0.5936980416390537,
			'y': - 0.19133126828321856,
			'z': - 0.7816105047471454
		},
		'letterOrthogVtr': {
			'x': 0.599187334511035,
			'y': 0.5432313932097087,
			'z': - 0.588110696717038
		},
		'shortNameVtr': {
			'x': 0.12647795108984897,
			'y': - 0.1655986447074889,
			'z': 0.9780492915794975
		},
		'shortNameOrthogVtr': {
			'x': - 0.833970115994932,
			'y': - 0.5516204217235516,
			'z': 0.01444838970026538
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
		'letterVtr': {
			'x': - 0.5834405746454101,
			'y': - 0.12424194952203838,
			'z': 0.8025964327334112
		},
		'letterOrthogVtr': {
			'x': 0.6137852016399469,
			'y': - 0.7146076790540565,
			'z': 0.3355645858620732
		},
		'shortNameVtr': {
			'x': - 0.7913395153833449,
			'y': 0.6113769470570942,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.3015243759426581,
			'y': - 0.3902799323449888,
			'z': 0.8699221948664041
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
		'letterVtr': {
			'x': - 0.011224338147089456,
			'y': 0.6953624783242777,
			'z': - 0.7185715259957622
		},
		'letterOrthogVtr': {
			'x': 0.895403736847345,
			'y': - 0.3128968044834956,
			'z': - 0.31677711057434105
		},
		'shortNameVtr': {
			'x': - 0.13071484691661736,
			'y': - 0.6370369989904252,
			'z': 0.7596693298487429
		},
		'shortNameOrthogVtr': {
			'x': - 0.8858823096340702,
			'y': 0.4190671168614133,
			'z': 0.19898564029313331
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
		'letterVtr': {
			'x': 0.8498193006531106,
			'y': - 0.32276004239494616,
			'z': 0.4166930660218264
		},
		'letterOrthogVtr': {
			'x': - 0.5270116806224303,
			'y': - 0.5325063503221845,
			'z': 0.6623410566725181
		},
		'shortNameVtr': {
			'x': 0.8986064171446465,
			'y': - 0.2674488288456631,
			'z': 0.3478183879778997
		},
		'shortNameOrthogVtr': {
			'x': - 0.43868059262005477,
			'y': - 0.5623239120376475,
			'z': 0.700964446751184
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
		'letterVtr': {
			'x': 0.4450736751198414,
			'y': - 0.18435061352070398,
			'z': 0.8763128864793999
		},
		'letterOrthogVtr': {
			'x': - 0.713601249120334,
			'y': 0.5181831264793927,
			'z': 0.47144406315695664
		},
		'shortNameVtr': {
			'x': 0.7670373436651425,
			'y': - 0.5382887686312039,
			'z': - 0.3491402511722538
		},
		'shortNameOrthogVtr': {
			'x': 0.34492177729726686,
			'y': - 0.11288978181802248,
			'z': 0.931818042703174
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
		'letterVtr': {
			'x': 0.39363403283146436,
			'y': 0.9183017489532219,
			'z': 0.042120613318083644
		},
		'letterOrthogVtr': {
			'x': - 0.9116672735570054,
			'y': 0.3958493647173992,
			'z': - 0.11029987659996725
		},
		'shortNameVtr': {
			'x': 0.622796792052752,
			'y': 0.7792417366714062,
			'z': 0.07004621073357334
		},
		'shortNameOrthogVtr': {
			'x': - 0.7734398006870523,
			'y': 0.6267033887789706,
			'z': - 0.0950459741710682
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
		'letterVtr': {
			'x': - 0.687106143137936,
			'y': 0.3923856307959631,
			'z': - 0.6114888918099526
		},
		'letterOrthogVtr': {
			'x': 0.5166377402195004,
			'y': - 0.32789295139022406,
			'z': - 0.7909308805511995
		},
		'shortNameVtr': {
			'x': - 0.37396521864639226,
			'y': 0.2457963720389336,
			'z': 0.8942785688672485
		},
		'shortNameOrthogVtr': {
			'x': - 0.7740668070649703,
			'y': 0.44840206770156177,
			'z': - 0.4469408952884105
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
		'letterVtr': {
			'x': 0.617243482468025,
			'y': - 0.5798092730559834,
			'z': - 0.5318192270208338
		},
		'letterOrthogVtr': {
			'x': - 0.5747464764800315,
			'y': 0.12931462175550226,
			'z': - 0.8080496373206415
		},
		'shortNameVtr': {
			'x': - 0.831571148638672,
			'y': 0.5554182430851186,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.14075671787600827,
			'y': 0.21074069319833943,
			'z': 0.9673551088421757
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
		'letterVtr': {
			'x': 0.5003644566667831,
			'y': 0.6237951916369507,
			'z': 0.6004289878038658
		},
		'letterOrthogVtr': {
			'x': 0.8307601116247022,
			'y': - 0.5412339686603915,
			'z': - 0.13001318433695253
		},
		'shortNameVtr': {
			'x': - 0.24312708538707914,
			'y': 0.8231678410569787,
			'z': 0.5131120012246613
		},
		'shortNameOrthogVtr': {
			'x': 0.9388376712261375,
			'y': 0.06670348859580494,
			'z': 0.33783793702873655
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
		'letterVtr': {
			'x': - 0.2500995471146882,
			'y': - 0.809341485498703,
			'z': - 0.5314288065054253
		},
		'letterOrthogVtr': {
			'x': - 0.8538071420093949,
			'y': 0.4431840038825054,
			'z': - 0.2731323908957354
		},
		'shortNameVtr': {
			'x': - 0.8460225795327132,
			'y': - 0.09078535212205474,
			'z': - 0.5253606520866297
		},
		'shortNameOrthogVtr': {
			'x': - 0.27528569547660314,
			'y': 0.918261248930091,
			'z': 0.284629697289852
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
		'letterVtr': {
			'x': 0.19971331439314033,
			'y': 0.3978308585717545,
			'z': 0.8954580950676404
		},
		'letterOrthogVtr': {
			'x': 0.8354611596603616,
			'y': - 0.5466348066919782,
			'z': 0.056524674362504884
		},
		'shortNameVtr': {
			'x': 0.7616961802117129,
			'y': - 0.15178536812424642,
			'z': 0.6299048587479483
		},
		'shortNameOrthogVtr': {
			'x': 0.39711419805619547,
			'y': - 0.6588172781147308,
			'z': - 0.638952351713085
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
		'letterVtr': {
			'x': - 0.7771662003106239,
			'y': 0.6270723676464772,
			'z': - 0.05284830015230539
		},
		'letterOrthogVtr': {
			'x': 0.25764839007913365,
			'y': 0.3936849468000159,
			'z': 0.8823998355352856
		},
		'shortNameVtr': {
			'x': - 0.6986514825795386,
			'y': 0.104453175811696,
			'z': - 0.7077963266026913
		},
		'shortNameOrthogVtr': {
			'x': - 0.4269146304649621,
			'y': 0.7330055427249792,
			'z': 0.5295722543991743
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
		'letterVtr': {
			'x': - 0.34948556567456873,
			'y': - 0.07225731651095553,
			'z': 0.9341513365594262
		},
		'letterOrthogVtr': {
			'x': - 0.76717459508738,
			'y': - 0.5502901239214761,
			'z': - 0.3295814317691473
		},
		'shortNameVtr': {
			'x': 0.8397456372591867,
			'y': 0.5429799855465783,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.0743255317271327,
			'y': 0.11494814296331897,
			'z': 0.990587017764095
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
		'letterVtr': {
			'x': 0.653429009604062,
			'y': 0.7370188772487323,
			'z': 0.17272435840631387
		},
		'letterOrthogVtr': {
			'x': 0.35617937103885966,
			'y': - 0.5006796496802369,
			'z': 0.7889588988296145
		},
		'shortNameVtr': {
			'x': 0.23954697080275858,
			'y': - 0.6190170402734801,
			'z': 0.7479539776151223
		},
		'shortNameOrthogVtr': {
			'x': - 0.7045924096419187,
			'y': - 0.640854773623453,
			'z': - 0.3047206842323435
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
		'letterVtr': {
			'x': 0.20653218072314375,
			'y': - 0.978439808228254,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.5352489089157243,
			'y': - 0.11298203881158857,
			'z': 0.8371043330496524
		},
		'shortNameVtr': {
			'x': 0.20653218072314375,
			'y': - 0.978439808228254,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.5352489089157243,
			'y': - 0.11298203881158857,
			'z': 0.8371043330496524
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
		'letterVtr': {
			'x': 0.8415055662782263,
			'y': 0.3883084506544536,
			'z': 0.37561273816671803
		},
		'letterOrthogVtr': {
			'x': 0.5374213535883358,
			'y': - 0.6727085929847969,
			'z': - 0.5085680265526883
		},
		'shortNameVtr': {
			'x': - 0.2141087726608621,
			'y': 0.7653720905549606,
			'z': 0.6069291527593552
		},
		'shortNameOrthogVtr': {
			'x': 0.9752490773333841,
			'y': 0.13238529723793624,
			'z': 0.17709706444661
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
		'letterVtr': {
			'x': 0.665272363570576,
			'y': 0.7405913682193153,
			'z': - 0.09453627657287018
		},
		'letterOrthogVtr': {
			'x': - 0.12833769321859076,
			'y': - 0.011300299524914716,
			'z': - 0.9916661432810836
		},
		'shortNameVtr': {
			'x': 0.4354082319452601,
			'y': 0.5676664617666075,
			'z': - 0.6986948259001804
		},
		'shortNameOrthogVtr': {
			'x': - 0.5191122737768318,
			'y': - 0.47577101596849186,
			'z': - 0.7100453419173716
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
		'letterVtr': {
			'x': - 0.5979323228772403,
			'y': - 0.45194888547944356,
			'z': - 0.6619812249395872
		},
		'letterOrthogVtr': {
			'x': 0.538956779749591,
			'y': 0.3846165133435238,
			'z': - 0.7493969090044486
		},
		'shortNameVtr': {
			'x': - 0.5979323228772403,
			'y': - 0.45194888547944356,
			'z': - 0.6619812249395872
		},
		'shortNameOrthogVtr': {
			'x': 0.538956779749591,
			'y': 0.3846165133435238,
			'z': - 0.7493969090044486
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
		'letterVtr': {
			'x': - 0.6059425802914482,
			'y': - 0.7200524072085535,
			'z': - 0.33816877481948204
		},
		'letterOrthogVtr': {
			'x': - 0.7692655542836979,
			'y': 0.6386608416954592,
			'z': 0.018515838556298264
		},
		'shortNameVtr': {
			'x': - 0.8012427469690219,
			'y': 0.5983394190837971,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.5629795414108746,
			'y': 0.7538919547338656,
			'z': 0.33867529661956813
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
		'letterVtr': {
			'x': - 0.17812701690367905,
			'y': 0.6520269359954272,
			'z': - 0.7369746539640366
		},
		'letterOrthogVtr': {
			'x': 0.48553278863868543,
			'y': - 0.593191014196396,
			'z': - 0.6421700178561692
		},
		'shortNameVtr': {
			'x': - 0.17812701690367905,
			'y': 0.6520269359954272,
			'z': - 0.7369746539640366
		},
		'shortNameOrthogVtr': {
			'x': 0.48553278863868543,
			'y': - 0.593191014196396,
			'z': - 0.6421700178561692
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
		'letterVtr': {
			'x': 0.033454506978502135,
			'y': - 0.8616245954359671,
			'z': 0.5064423486465477
		},
		'letterOrthogVtr': {
			'x': 0.9484345319282501,
			'y': - 0.13244137883796236,
			'z': - 0.2879778113284785
		},
		'shortNameVtr': {
			'x': - 0.6112642706773975,
			'y': - 0.5502973737123863,
			'z': 0.5687959140838474
		},
		'shortNameOrthogVtr': {
			'x': 0.725949899637959,
			'y': - 0.6760994473995264,
			'z': 0.1260407888014534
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
		'serialNo': 89,
		'main': true,
		'letterVtr': {
			'x': - 0.8449588850697755,
			'y': 0.1632851943350187,
			'z': 0.5092960120132666
		},
		'letterOrthogVtr': {
			'x': - 0.40395109037115007,
			'y': 0.4292629821492916,
			'z': - 0.8078098840347624
		},
		'shortNameVtr': {
			'x': 0.5550978861467846,
			'y': 0.058148067714258005,
			'z': - 0.8297500461081454
		},
		'shortNameOrthogVtr': {
			'x': 0.7543197847503207,
			'y': - 0.4555738850656673,
			'z': 0.47270931615571515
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
		'letterVtr': {
			'x': - 0.5985580802301144,
			'y': 0.5714893002590984,
			'z': - 0.5613628098481463
		},
		'letterOrthogVtr': {
			'x': - 0.6676548569379407,
			'y': 0.0313520072970577,
			'z': 0.7438104890666865
		},
		'shortNameVtr': {
			'x': - 0.8123849566810825,
			'y': 0.538034279776847,
			'z': - 0.22483281776307762
		},
		'shortNameOrthogVtr': {
			'x': - 0.37955956786762435,
			'y': - 0.19519754726224958,
			'z': 0.9043408936805546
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
		'letterVtr': {
			'x': 0.5187507363578315,
			'y': 0.3504051331010216,
			'z': - 0.7798165914012491
		},
		'letterOrthogVtr': {
			'x': 0.6531843640172554,
			'y': - 0.7509500856104702,
			'z': 0.09707808982979216
		},
		'shortNameVtr': {
			'x': 0.7122649020572885,
			'y': - 0.7019107559350558,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.43408622319274354,
			'y': - 0.4404895902113872,
			'z': 0.7858359063759204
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
		'letterVtr': {
			'x': 0.270920112935987,
			'y': - 0.9626018348241147,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.21819489484434337,
			'y': - 0.06141000714390538,
			'z': 0.973971148898391
		},
		'shortNameVtr': {
			'x': 0.270920112935987,
			'y': - 0.9626018348241147,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.21819489484434337,
			'y': - 0.06141000714390538,
			'z': 0.973971148898391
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
		'letterVtr': {
			'x': 0.7143479575276469,
			'y': 0.039352142404434604,
			'z': 0.6986833363293132
		},
		'letterOrthogVtr': {
			'x': - 0.07879075823566262,
			'y': 0.9965918875272373,
			'z': 0.02442593153900598
		},
		'shortNameVtr': {
			'x': 0.10370097188315137,
			'y': - 0.9946085201879632,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.7111589811271186,
			'y': 0.07414764302680303,
			'z': 0.6991101705709972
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
		'letterVtr': {
			'x': - 0.9390605315090096,
			'y': 0.07158580685498164,
			'z': - 0.33621539289410546
		},
		'letterOrthogVtr': {
			'x': 0.004067714729418435,
			'y': 0.9803215593327015,
			'z': 0.19736538198068287
		},
		'shortNameVtr': {
			'x': - 0.4718836438413884,
			'y': 0.8816608342639326,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.8118971947334694,
			'y': 0.4345446591095146,
			'z': 0.3898639306518603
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
		'letterVtr': {
			'x': 0.3666463794378455,
			'y': - 0.6097984399045409,
			'z': - 0.7026494824128939
		},
		'letterOrthogVtr': {
			'x': - 0.7182174333195804,
			'y': 0.29455234663572516,
			'z': - 0.6303987893129412
		},
		'shortNameVtr': {
			'x': 0.37841990871696474,
			'y': - 0.6145646951182044,
			'z': - 0.6921767174652094
		},
		'shortNameOrthogVtr': {
			'x': - 0.7120844203924773,
			'y': 0.28447400185762584,
			'z': - 0.6418803007581844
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
		'letterVtr': {
			'x': - 0.15463047870426327,
			'y': 0.10684878414982928,
			'z': 0.9821775564435352
		},
		'letterOrthogVtr': {
			'x': - 0.36232004242702837,
			'y': - 0.9310032607017485,
			'z': 0.04423929721852279
		},
		'shortNameVtr': {
			'x': 0.3535962563797318,
			'y': 0.5265340166917143,
			'z': - 0.7731310475855491
		},
		'shortNameOrthogVtr': {
			'x': 0.1736550764097386,
			'y': 0.7752068519937592,
			'z': 0.6073699457983198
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
		'letterVtr': {
			'x': - 0.7606896118154772,
			'y': 0.6310479123784278,
			'z': - 0.1520849984674577
		},
		'letterOrthogVtr': {
			'x': 0.4705357222732795,
			'y': 0.6974644299774525,
			'z': 0.5404993089551461
		},
		'shortNameVtr': {
			'x': 0.14047393351566523,
			'y': 0.8869834234296865,
			'z': 0.43991758383086993
		},
		'shortNameOrthogVtr': {
			'x': 0.8833570203840886,
			'y': - 0.31295128272927497,
			'z': 0.3489152750686717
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
		'letterVtr': {
			'x': 0.6447079060365669,
			'y': - 0.5061282825391956,
			'z': 0.5728750976503252
		},
		'letterOrthogVtr': {
			'x': 0.43113884236063643,
			'y': - 0.37809792083500865,
			'z': - 0.819244323061304
		},
		'shortNameVtr': {
			'x': - 0.7754151591979097,
			'y': 0.6314517644967668,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.016134323171568633,
			'y': 0.019812754471599033,
			'z': 0.9996735158920855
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
		'letterVtr': {
			'x': 0.1320428273622917,
			'y': 0.9475281737519043,
			'z': - 0.2911272087740219
		},
		'letterOrthogVtr': {
			'x': - 0.9851409325442863,
			'y': 0.09290126556599751,
			'z': - 0.14445309924681476
		},
		'shortNameVtr': {
			'x': 0.1320428273622917,
			'y': 0.9475281737519043,
			'z': - 0.2911272087740219
		},
		'shortNameOrthogVtr': {
			'x': - 0.9851409325442863,
			'y': 0.09290126556599751,
			'z': - 0.14445309924681476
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
		'letterVtr': {
			'x': 0.09427313569845772,
			'y': - 0.49373632562200276,
			'z': - 0.8644865624443585
		},
		'letterOrthogVtr': {
			'x': - 0.29622653595493953,
			'y': 0.8151105853924421,
			'z': - 0.4978399069754525
		},
		'shortNameVtr': {
			'x': 0.0157729082686299,
			'y': - 0.2700144117229972,
			'z': - 0.9627270811744278
		},
		'shortNameOrthogVtr': {
			'x': - 0.3104654571494747,
			'y': 0.913932734461027,
			'z': - 0.2614156781785628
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
		'letterVtr': {
			'x': - 0.23459956662738357,
			'y': - 0.862720173146713,
			'z': - 0.4479698049913069
		},
		'letterOrthogVtr': {
			'x': - 0.9424932282256897,
			'y': 0.08901290115753686,
			'z': 0.3221540286512605
		},
		'shortNameVtr': {
			'x': - 0.23459956662738357,
			'y': - 0.862720173146713,
			'z': - 0.4479698049913069
		},
		'shortNameOrthogVtr': {
			'x': - 0.9424932282256897,
			'y': 0.08901290115753686,
			'z': 0.3221540286512605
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
		'letterVtr': {
			'x': 0.48350091557811,
			'y': 0.6725229367489549,
			'z': 0.5603032787532928
		},
		'letterOrthogVtr': {
			'x': 0.5963245155898321,
			'y': - 0.7216481070089901,
			'z': 0.35159789782774964
		},
		'shortNameVtr': {
			'x': - 0.24811593340282506,
			'y': 0.9687303461705145,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.7265084630270756,
			'y': 0.18607688521536817,
			'z': 0.661483821373269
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
		'letterVtr': {
			'x': - 0.5848153841294728,
			'y': - 0.7581296583002983,
			'z': - 0.2884967724099705
		},
		'letterOrthogVtr': {
			'x': - 0.5946917100115675,
			'y': 0.6425911747097263,
			'z': - 0.4831338864421456
		},
		'shortNameVtr': {
			'x': - 0.540883149826685,
			'y': 0.7068551030903052,
			'z': - 0.45585225837847737
		},
		'shortNameOrthogVtr': {
			'x': 0.6349115542377134,
			'y': 0.6985984968811105,
			'z': 0.32992038198769147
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
		'letterVtr': {
			'x': 0.5664506326359987,
			'y': - 0.6368061188573134,
			'z': 0.5230790071988765
		},
		'letterOrthogVtr': {
			'x': 0.1010041357342211,
			'y': 0.683593426268339,
			'z': 0.7228403642072683
		},
		'shortNameVtr': {
			'x': 0.5664506326359987,
			'y': - 0.6368061188573134,
			'z': 0.5230790071988765
		},
		'shortNameOrthogVtr': {
			'x': 0.1010041357342211,
			'y': 0.683593426268339,
			'z': 0.7228403642072683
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
		'letterVtr': {
			'x': - 0.42251718281894385,
			'y': 0.8428599344166698,
			'z': - 0.33326620167348214
		},
		'letterOrthogVtr': {
			'x': - 0.014230524326617117,
			'y': 0.3614849908635269,
			'z': 0.9322693245826473
		},
		'shortNameVtr': {
			'x': - 0.4026500610278373,
			'y': 0.9153539907348845,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.12882626267243133,
			'y': 0.056668680152252064,
			'z': 0.990046693209798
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
		'letterVtr': {
			'x': - 0.13939345471296993,
			'y': 0.8137241001697646,
			'z': - 0.5642894235993532
		},
		'letterOrthogVtr': {
			'x': - 0.9876755573349485,
			'y': - 0.15521130701653105,
			'z': 0.020160446853162893
		},
		'shortNameVtr': {
			'x': - 0.23105673470254223,
			'y': 0.7956646687479707,
			'z': - 0.559937961076744
		},
		'shortNameOrthogVtr': {
			'x': - 0.9703331011164759,
			'y': - 0.23055410629406514,
			'z': 0.07279063778143567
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
		'letterVtr': {
			'x': - 0.6329160660561348,
			'y': - 0.6178030299097227,
			'z': - 0.46662262007150135
		},
		'letterOrthogVtr': {
			'x': 0.774213887521289,
			'y': - 0.5025672635376904,
			'z': - 0.38473237710051206
		},
		'shortNameVtr': {
			'x': 0.9999861796168233,
			'y': 0.005257430489351338,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.004186989151050134,
			'y': 0.7963835743974419,
			'z': 0.604777373544847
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
		'letterVtr': {
			'x': - 0.8656551108275358,
			'y': 0.39257260056198406,
			'z': - 0.3106895273197468
		},
		'letterOrthogVtr': {
			'x': 0.19794468802888004,
			'y': - 0.3016326096154715,
			'z': - 0.932649810645834
		},
		'shortNameVtr': {
			'x': - 0.21148306536455688,
			'y': - 0.0934371248278239,
			'z': - 0.9729051427389621
		},
		'shortNameOrthogVtr': {
			'x': 0.8624475540487633,
			'y': - 0.4861738182989168,
			'z': - 0.14078080450103067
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
		'letterVtr': {
			'x': 0.5498484884803505,
			'y': 0.5854470332895141,
			'z': 0.5957502924282795
		},
		'letterOrthogVtr': {
			'x': 0.081271796350085,
			'y': - 0.7473624552595433,
			'z': 0.6594272178083473
		},
		'shortNameVtr': {
			'x': - 0.5227077216980114,
			'y': - 0.16139753354778053,
			'z': - 0.8370946624139751
		},
		'shortNameOrthogVtr': {
			'x': 0.18898439841259335,
			'y': 0.935547809833233,
			'z': - 0.2983876550276015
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
		'letterVtr': {
			'x': 0.8163682842576838,
			'y': - 0.5750173968347614,
			'z': 0.053831382998584754
		},
		'letterOrthogVtr': {
			'x': - 0.25912146248471685,
			'y': - 0.44798681905631177,
			'z': - 0.855665751115229
		},
		'shortNameVtr': {
			'x': 0.392237737840424,
			'y': - 0.7231592879390695,
			'z': - 0.5684981981337187
		},
		'shortNameOrthogVtr': {
			'x': - 0.7614135964611347,
			'y': 0.09153054669494734,
			'z': - 0.641772151270094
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
		'letterVtr': {
			'x': 0.26760484136022017,
			'y': - 0.4441263807571258,
			'z': 0.8550669019416831
		},
		'letterOrthogVtr': {
			'x': 0.7399988624603229,
			'y': - 0.47361321398377343,
			'z': - 0.47758999895034304
		},
		'shortNameVtr': {
			'x': - 0.7765479425524097,
			'y': 0.6300581662970643,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.12721619582277915,
			'y': - 0.15679421426456938,
			'z': 0.9794037032263745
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
		'letterVtr': {
			'x': - 0.156755587368967,
			'y': - 0.7964787005698591,
			'z': - 0.583994319636038
		},
		'letterOrthogVtr': {
			'x': 0.9620965452325294,
			'y': - 0.2567500393198199,
			'z': 0.09192200476981939
		},
		'shortNameVtr': {
			'x': 0.7157703313804162,
			'y': 0.46964697899294267,
			'z': 0.5168215822103132
		},
		'shortNameOrthogVtr': {
			'x': - 0.6617211718203726,
			'y': 0.6926258862293428,
			'z': 0.2870443737293768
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
		'letterVtr': {
			'x': 0.7140734472516747,
			'y': - 0.3066808507885687,
			'z': - 0.629321831569277
		},
		'letterOrthogVtr': {
			'x': - 0.6064933290857479,
			'y': 0.17799184033942755,
			'z': - 0.7749095086183097
		},
		'shortNameVtr': {
			'x': 0.33715336163941,
			'y': - 0.1842418820311833,
			'z': - 0.9232456550890735
		},
		'shortNameOrthogVtr': {
			'x': - 0.8741067766758523,
			'y': 0.30296727277616,
			'z': - 0.37966850619445247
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
		'letterVtr': {
			'x': - 0.9640030144998629,
			'y': - 0.14000430148549237,
			'z': - 0.22604641912832094
		},
		'letterOrthogVtr': {
			'x': - 0.24753185649701034,
			'y': 0.7829695403623957,
			'z': 0.570689651985948
		},
		'shortNameVtr': {
			'x': - 0.9304405429915511,
			'y': - 0.2263278994070322,
			'z': - 0.2881945140136914
		},
		'shortNameOrthogVtr': {
			'x': - 0.35334717757931333,
			'y': 0.7625078278416176,
			'z': 0.5419664053951971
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
		'letterVtr': {
			'x': 0.5004410040105874,
			'y': 0.5802765757363335,
			'z': - 0.6425246276654227
		},
		'letterOrthogVtr': {
			'x': - 0.8241035669476213,
			'y': 0.5467357632271197,
			'z': - 0.14809900793950698
		},
		'shortNameVtr': {
			'x': - 0.9154495598892836,
			'y': 0.40243273139559266,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.3025557648590337,
			'y': - 0.6882505327577371,
			'z': 0.6593718323596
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
		'letterVtr': {
			'x': 0.9956048107288594,
			'y': 0.07841260806308933,
			'z': - 0.05121058240536395
		},
		'letterOrthogVtr': {
			'x': 0.04224908970629337,
			'y': - 0.8640484703051894,
			'z': - 0.5016325900320393
		},
		'shortNameVtr': {
			'x': 0.9818936147574828,
			'y': 0.18893297210823395,
			'z': 0.013757228966354652
		},
		'shortNameOrthogVtr': {
			'x': 0.1699966294546501,
			'y': - 0.8467777915075136,
			'z': - 0.5040520982832188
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
		'letterVtr': {
			'x': - 0.3913033146735445,
			'y': 0.920255227662993,
			'z': 0.00346870068323607
		},
		'letterOrthogVtr': {
			'x': 0.8067903723684926,
			'y': 0.3448650297925125,
			'z': - 0.47974723165404365
		},
		'shortNameVtr': {
			'x': - 0.5485542935154966,
			'y': 0.8298877648110032,
			'z': 0.10185521529461224
		},
		'shortNameOrthogVtr': {
			'x': 0.7093075327999194,
			'y': 0.5263913664108246,
			'z': - 0.4688229444912405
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
		'letterVtr': {
			'x': 0.9465679297002808,
			'y': 0.28436092979328076,
			'z': - 0.15214472080892344
		},
		'letterOrthogVtr': {
			'x': 0.2577857613371461,
			'y': - 0.3836474772671857,
			'z': 0.8867700459749148
		},
		'shortNameVtr': {
			'x': 0.9008310523030411,
			'y': 0.3355553189979815,
			'z': - 0.2755105135902414
		},
		'shortNameOrthogVtr': {
			'x': 0.38851996022320834,
			'y': - 0.3397780939062108,
			'z': 0.8565063265438375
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
		'letterVtr': {
			'x': - 0.6536635959721978,
			'y': 0.7070057368421759,
			'z': - 0.26993849553731186
		},
		'letterOrthogVtr': {
			'x': 0.6155068700788334,
			'y': 0.7041963408386085,
			'z': 0.35391920890970696
		},
		'shortNameVtr': {
			'x': - 0.6536635959721978,
			'y': 0.7070057368421759,
			'z': - 0.26993849553731186
		},
		'shortNameOrthogVtr': {
			'x': 0.6155068700788334,
			'y': 0.7041963408386085,
			'z': 0.35391920890970696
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
		'letterVtr': {
			'x': 0.7118635666383466,
			'y': - 0.4100957352426338,
			'z': 0.5701506383656305
		},
		'letterOrthogVtr': {
			'x': 0.572361517128499,
			'y': - 0.13170400793565679,
			'z': - 0.8093555139764278
		},
		'shortNameVtr': {
			'x': 0.5552018244836692,
			'y': - 0.3669709904699358,
			'z': 0.7463800816229754
		},
		'shortNameOrthogVtr': {
			'x': 0.7253263940369948,
			'y': - 0.2255144117878639,
			'z': - 0.6504189974080279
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
		'letterVtr': {
			'x': - 0.027442993940846396,
			'y': 0.9996233701167468,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.18445084404375528,
			'y': 0.005063790570328101,
			'z': 0.9828286952244557
		},
		'shortNameVtr': {
			'x': - 0.027442993940846396,
			'y': 0.9996233701167468,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.18445084404375528,
			'y': 0.005063790570328101,
			'z': 0.9828286952244557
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
		'letterVtr': {
			'x': - 0.655446102584386,
			'y': 0.7287673921593715,
			'z': - 0.19821325569236647
		},
		'letterOrthogVtr': {
			'x': 0.08461929735673895,
			'y': 0.3316610495262452,
			'z': 0.9395959358905304
		},
		'shortNameVtr': {
			'x': - 0.6238645406922863,
			'y': 0.7815324912419205,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.21808955441518096,
			'y': 0.17409172519341348,
			'z': 0.960275490405836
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
		'letterVtr': {
			'x': - 0.07768191444446124,
			'y': - 0.9924379091642329,
			'z': 0.0950395529343928
		},
		'letterOrthogVtr': {
			'x': 0.9916720797343969,
			'y': - 0.0670945768031761,
			'z': 0.1099309057492883
		},
		'shortNameVtr': {
			'x': - 0.09426911829033686,
			'y': - 0.9911758934094825,
			'z': 0.09318627399288323
		},
		'shortNameOrthogVtr': {
			'x': 0.9902329659697575,
			'y': - 0.08369608178753457,
			'z': 0.11150622852626421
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
		'letterVtr': {
			'x': 0.6305023072605463,
			'y': - 0.6691156145186479,
			'z': 0.39338420780003375
		},
		'letterOrthogVtr': {
			'x': - 0.32891901743491003,
			'y': - 0.6893868582474556,
			'z': - 0.645413076754226
		},
		'shortNameVtr': {
			'x': - 0.36719309196613714,
			'y': 0.9301447377759807,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.6090074816482691,
			'y': 0.2404177878290558,
			'z': 0.7558499683084047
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
		'letterVtr': {
			'x': - 0.4238882187240469,
			'y': 0.9000673108069569,
			'z': - 0.1009832364488653
		},
		'letterOrthogVtr': {
			'x': 0.9031531404670091,
			'y': 0.42843322861478206,
			'z': 0.02755673208660482
		},
		'shortNameVtr': {
			'x': - 0.5058528874466689,
			'y': 0.8564358418152296,
			'z': - 0.10310434091786191
		},
		'shortNameOrthogVtr': {
			'x': 0.8599300398115733,
			'y': 0.5100919958387822,
			'z': 0.018068824280336078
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
		'letterVtr': {
			'x': 0.5054643459710096,
			'y': 0.8620673765752005,
			'z': 0.0366828733450812
		},
		'letterOrthogVtr': {
			'x': - 0.834049916701529,
			'y': 0.4990445369461067,
			'z': - 0.23519202068611714
		},
		'shortNameVtr': {
			'x': 0.795584861579993,
			'y': 0.5923314349345983,
			'z': 0.12723285429897022
		},
		'shortNameOrthogVtr': {
			'x': - 0.564072864639375,
			'y': 0.800842732875389,
			'z': - 0.20117833028983814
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
		'letterVtr': {
			'x': 0.7016093430112106,
			'y': 0.7123966134566351,
			'z': - 0.015342585665242442
		},
		'letterOrthogVtr': {
			'x': 0.6192547615795161,
			'y': - 0.5989430783333761,
			'z': 0.5077309614132628
		},
		'shortNameVtr': {
			'x': 0.7016093430112106,
			'y': 0.7123966134566351,
			'z': - 0.015342585665242442
		},
		'shortNameOrthogVtr': {
			'x': 0.6192547615795161,
			'y': - 0.5989430783333761,
			'z': 0.5077309614132628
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
		'letterVtr': {
			'x': 0.9766714524257026,
			'y': 0.15075336362305392,
			'z': 0.15292579041157012
		},
		'letterOrthogVtr': {
			'x': 0.10532796097814245,
			'y': - 0.9569049651972049,
			'z': 0.27062688007129415
		},
		'shortNameVtr': {
			'x': - 0.9077981312845406,
			'y': 0.32600136744209324,
			'z': - 0.2638667490650935
		},
		'shortNameOrthogVtr': {
			'x': 0.3753447191362103,
			'y': 0.9122043616912899,
			'z': - 0.16431538067979237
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
		'letterVtr': {
			'x': - 0.4147511427174585,
			'y': - 0.5790412472845854,
			'z': 0.701920738800097
		},
		'letterOrthogVtr': {
			'x': - 0.906615843910954,
			'y': 0.19714012213275756,
			'z': - 0.3730730274558994
		},
		'shortNameVtr': {
			'x': - 0.5796330209770088,
			'y': - 0.5309695147384347,
			'z': 0.6181398995466136
		},
		'shortNameOrthogVtr': {
			'x': - 0.811169747838808,
			'y': 0.3036846526083233,
			'z': - 0.49977922321889956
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
		'letterVtr': {
			'x': - 0.7047093166132123,
			'y': 0.40012529756091736,
			'z': - 0.585904877373731
		},
		'letterOrthogVtr': {
			'x': - 0.48689000641757796,
			'y': 0.3279311218270844,
			'z': 0.8095673542009467
		},
		'shortNameVtr': {
			'x': - 0.5847107160095782,
			'y': 0.3210165185925902,
			'z': - 0.7450246797081687
		},
		'shortNameOrthogVtr': {
			'x': - 0.6259316878496693,
			'y': 0.4056938121313607,
			'z': 0.6660495874512559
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
		'letterVtr': {
			'x': - 0.3764356015096597,
			'y': 0.7520778281820519,
			'z': 0.5409946194492405
		},
		'letterOrthogVtr': {
			'x': 0.8146063170824464,
			'y': - 0.009435532964606974,
			'z': 0.5799375129158717
		},
		'shortNameVtr': {
			'x': 0.7737351400594532,
			'y': 0.06441130367247003,
			'z': 0.6302262427068482
		},
		'shortNameOrthogVtr': {
			'x': 0.4545559887975789,
			'y': - 0.7493739206061092,
			'z': - 0.4814743816276046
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
		'letterVtr': {
			'x': - 0.9523680933989729,
			'y': - 0.058660821256322805,
			'z': - 0.2992556143585927
		},
		'letterOrthogVtr': {
			'x': 0.10957202538681032,
			'y': 0.8499640937341643,
			'z': - 0.5153202990522427
		},
		'shortNameVtr': {
			'x': 0.878596605478763,
			'y': 0.477564660377205,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.3835088250783259,
			'y': - 0.7055579690901455,
			'z': 0.5959101722075499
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
		'letterVtr': {
			'x': 0.7195305525442851,
			'y': - 0.6103575624544249,
			'z': 0.3312694219362981
		},
		'letterOrthogVtr': {
			'x': 0.682912514150513,
			'y': 0.7085055070258338,
			'z': - 0.17790571809442218
		},
		'shortNameVtr': {
			'x': 0.7195305525442851,
			'y': - 0.6103575624544249,
			'z': 0.3312694219362981
		},
		'shortNameOrthogVtr': {
			'x': 0.682912514150513,
			'y': 0.7085055070258338,
			'z': - 0.17790571809442218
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
		'letterVtr': {
			'x': - 0.27319608184873057,
			'y': 0.8535736749954184,
			'z': 0.443594276583138
		},
		'letterOrthogVtr': {
			'x': 0.9551573560086608,
			'y': 0.29543839262502913,
			'z': 0.0197631329926113
		},
		'shortNameVtr': {
			'x': - 0.4525913200085823,
			'y': 0.7804100399906428,
			'z': 0.43141774017150974
		},
		'shortNameOrthogVtr': {
			'x': 0.8843770524656567,
			'y': 0.45478789777636824,
			'z': 0.10509613269910947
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
		'letterVtr': {
			'x': - 0.48018209270429146,
			'y': - 0.08565457745146898,
			'z': - 0.8729767758696318
		},
		'letterOrthogVtr': {
			'x': - 0.8489245206233873,
			'y': - 0.2051356644538956,
			'z': 0.48707958020575104
		},
		'shortNameVtr': {
			'x': - 0.975302640453505,
			'y': - 0.22087272245440648,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.005695910282131196,
			'y': - 0.02515130105799081,
			'z': 0.9996674290288488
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
		'letterVtr': {
			'x': 0.8540216445883804,
			'y': - 0.5196331850441167,
			'z': 0.025067580167715323
		},
		'letterOrthogVtr': {
			'x': - 0.4161625090890303,
			'y': - 0.7112929896762165,
			'z': - 0.5664548074349731
		},
		'shortNameVtr': {
			'x': 0.7452628650024372,
			'y': - 0.6597281321210402,
			'z': - 0.09665430014460002
		},
		'shortNameOrthogVtr': {
			'x': - 0.5891752417108838,
			'y': - 0.5837081084323799,
			'z': - 0.5587104605296155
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
		'letterVtr': {
			'x': - 0.5832173504472591,
			'y': - 0.5057691594010914,
			'z': 0.6356532699011251
		},
		'letterOrthogVtr': {
			'x': 0.6525774373056372,
			'y': - 0.7577107235274181,
			'z': - 0.004140986737955932
		},
		'shortNameVtr': {
			'x': - 0.8704148153279322,
			'y': 0.1344415267589457,
			'z': 0.4736069310518647
		},
		'shortNameOrthogVtr': {
			'x': 0.09153053479990005,
			'y': - 0.9010291110904539,
			'z': 0.4239913939772727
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
		'letterVtr': {
			'x': 0.26401778852395114,
			'y': - 0.9645178107961108,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.057367942963014916,
			'y': 0.015703346546562743,
			'z': 0.9982295948465116
		},
		'shortNameVtr': {
			'x': 0.26401778852395114,
			'y': - 0.9645178107961108,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.057367942963014916,
			'y': 0.015703346546562743,
			'z': 0.9982295948465116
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
		'letterVtr': {
			'x': - 0.9677683392044398,
			'y': 0.2516497808701809,
			'z': 0.009840194178463546
		},
		'letterOrthogVtr': {
			'x': 0.10528685095511044,
			'y': 0.36878854105494724,
			'z': 0.9235310990987362
		},
		'shortNameVtr': {
			'x': - 0.9169203387063838,
			'y': 0.06578135054416462,
			'z': - 0.3936113646570133
		},
		'shortNameOrthogVtr': {
			'x': - 0.32698313690026015,
			'y': 0.44159417358705316,
			'z': 0.8355097929030117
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
		'letterVtr': {
			'x': - 0.7509106133918547,
			'y': 0.4656390867502811,
			'z': 0.4683091837513252
		},
		'letterOrthogVtr': {
			'x': 0.6561108714579809,
			'y': 0.44528746509174444,
			'z': 0.6092927028832834
		},
		'shortNameVtr': {
			'x': - 0.9952033256719873,
			'y': 0.097828117488871,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.06259844663647139,
			'y': 0.6368126452152557,
			'z': 0.7684732196847525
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
		'letterVtr': {
			'x': - 0.09267217930142965,
			'y': 0.5655644017897965,
			'z': 0.8194807957552596
		},
		'letterOrthogVtr': {
			'x': 0.9923330716389092,
			'y': - 0.015131704453552768,
			'z': 0.1226625715204844
		},
		'shortNameVtr': {
			'x': - 0.10101744849675805,
			'y': 0.5656716900763387,
			'z': 0.8184198275612484
		},
		'shortNameOrthogVtr': {
			'x': 0.9915182968478158,
			'y': - 0.010373046693170594,
			'z': 0.1295525643061833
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
		'letterVtr': {
			'x': - 0.6609774376344846,
			'y': - 0.35682663876536025,
			'z': - 0.6601390586880662
		},
		'letterOrthogVtr': {
			'x': 0.6082261756939291,
			'y': - 0.7699951074764009,
			'z': - 0.19279121780606037
		},
		'shortNameVtr': {
			'x': - 0.8216226306065119,
			'y': - 0.08988294695375064,
			'z': - 0.5629007982958848
		},
		'shortNameOrthogVtr': {
			'x': 0.3629965657362979,
			'y': - 0.843883150392925,
			'z': - 0.39508824551809363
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
		'letterVtr': {
			'x': 0.5231981892982226,
			'y': - 0.08080801227517903,
			'z': - 0.8483712158407991
		},
		'letterOrthogVtr': {
			'x': - 0.27680969128386806,
			'y': - 0.9576308196701891,
			'z': - 0.07949596234483419
		},
		'shortNameVtr': {
			'x': 0.5896493514686592,
			'y': 0.2977289032870186,
			'z': - 0.7507803556700845
		},
		'shortNameOrthogVtr': {
			'x': - 0.05170679632503436,
			'y': - 0.9137528231297416,
			'z': - 0.40296672993713567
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
		'letterVtr': {
			'x': - 0.5346237589147174,
			'y': 0.8388481080489295,
			'z': 0.10252457279418259
		},
		'letterOrthogVtr': {
			'x': - 0.684821137833427,
			'y': - 0.35894852205282773,
			'z': - 0.634173452371369
		},
		'shortNameVtr': {
			'x': 0.16195251334988264,
			'y': - 0.9101205745814267,
			'z': - 0.38138159780360364
		},
		'shortNameOrthogVtr': {
			'x': 0.8535654268064209,
			'y': - 0.06473584466701154,
			'z': 0.5169480946633047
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
		'letterVtr': {
			'x': 0.3255282884209447,
			'y': 0.6112621823528894,
			'z': 0.7213805360992998
		},
		'letterOrthogVtr': {
			'x': 0.027084624232587562,
			'y': - 0.7686510112336141,
			'z': 0.6390947082081981
		},
		'shortNameVtr': {
			'x': 0.19559353906031787,
			'y': 0.9806850500939942,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.26162073868474217,
			'y': - 0.05217916411188158,
			'z': 0.9637592665819796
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
		'letterVtr': {
			'x': 0.8935044631928657,
			'y': - 0.4454140114887881,
			'z': 0.05706253257519336
		},
		'letterOrthogVtr': {
			'x': - 0.32176975808798913,
			'y': - 0.5464124772683031,
			'z': 0.7732384027358661
		},
		'shortNameVtr': {
			'x': 0.9147625443781863,
			'y': - 0.40399193977447984,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.25513817897037816,
			'y': - 0.5777116491315293,
			'z': 0.7753410604949336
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
		'letterVtr': {
			'x': 0.22757828940623773,
			'y': - 0.15264345090254106,
			'z': 0.9617214248874225
		},
		'letterOrthogVtr': {
			'x': 0.88130671552921,
			'y': 0.4523228855479038,
			'z': - 0.1367570121519711
		},
		'shortNameVtr': {
			'x': - 0.9101266044115681,
			'y': - 0.39609339106144636,
			'z': - 0.12157133502480426
		},
		'shortNameOrthogVtr': {
			'x': - 0.012765915095360222,
			'y': - 0.26646958822961886,
			'z': 0.96375878204067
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
		'letterVtr': {
			'x': - 0.31140133648509893,
			'y': - 0.19980128601028052,
			'z': - 0.9290364114198821
		},
		'letterOrthogVtr': {
			'x': - 0.921432690777674,
			'y': 0.3025379726364812,
			'z': 0.2437879641803989
		},
		'shortNameVtr': {
			'x': - 0.970296749329168,
			'y': 0.24191779232055202,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.06732914851488798,
			'y': 0.2700473301795528,
			'z': 0.9604900963691171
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
		'letterVtr': {
			'x': - 0.452773501641783,
			'y': - 0.4255466412286912,
			'z': - 0.7835216731846145
		},
		'letterOrthogVtr': {
			'x': - 0.7694388241794388,
			'y': - 0.2575263469043763,
			'z': 0.5845032732974638
		},
		'shortNameVtr': {
			'x': - 0.8874676190353084,
			'y': - 0.46087007405970815,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.09716569923280427,
			'y': 0.18710568683803488,
			'z': 0.977522526004116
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
		'letterVtr': {
			'x': - 0.8469212569532613,
			'y': 0.45330796256198225,
			'z': 0.2779141514903705
		},
		'letterOrthogVtr': {
			'x': - 0.5228618374183439,
			'y': - 0.8050015962752153,
			'z': - 0.2803353865744898
		},
		'shortNameVtr': {
			'x': - 0.9947104369520828,
			'y': - 0.004861364872565066,
			'z': 0.10260367318070217
		},
		'shortNameOrthogVtr': {
			'x': - 0.034803205691073445,
			'y': - 0.9238463324922148,
			'z': - 0.3811780303405601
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
		'letterVtr': {
			'x': 0.9480765641120008,
			'y': 0.24362210720344926,
			'z': - 0.20444827576512956
		},
		'letterOrthogVtr': {
			'x': 0.14343197476161407,
			'y': - 0.9012688585364779,
			'z': - 0.40882968733732883
		},
		'shortNameVtr': {
			'x': 0.896456341679636,
			'y': 0.4283320981191503,
			'z': - 0.11356778232936537
		},
		'shortNameOrthogVtr': {
			'x': 0.3402762558051861,
			'y': - 0.8295594615256588,
			'z': - 0.44276762475192594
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
		'letterVtr': {
			'x': - 0.40517572684667974,
			'y': 0.3591240492304124,
			'z': - 0.8407511805752146
		},
		'letterOrthogVtr': {
			'x': - 0.7360098518895675,
			'y': - 0.6736520886968208,
			'z': 0.06695043925104516
		},
		'shortNameVtr': {
			'x': - 0.7658503105040733,
			'y': - 0.643018897001336,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.3454723919578132,
			'y': - 0.41146557260653327,
			'z': 0.8434126563874443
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
		'letterVtr': {
			'x': 0.30774167578356404,
			'y': - 0.9131343191061192,
			'z': - 0.26735889036373556
		},
		'letterOrthogVtr': {
			'x': 0.8761074535924371,
			'y': 0.38155184575440765,
			'z': - 0.29470988914724283
		},
		'shortNameVtr': {
			'x': 0.6889744031289743,
			'y': 0.7049482259960094,
			'z': - 0.16841101655816137
		},
		'shortNameOrthogVtr': {
			'x': - 0.6225620299113773,
			'y': 0.6945819565703321,
			'z': 0.3605168852072741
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
		'letterVtr': {
			'x': 0.08223726261949367,
			'y': 0.3874233484571941,
			'z': - 0.9182266505101383
		},
		'letterOrthogVtr': {
			'x': 0.64286048765294,
			'y': 0.6834209555210906,
			'z': 0.3459280141434966
		},
		'shortNameVtr': {
			'x': 0.6305776565994454,
			'y': 0.7761261617788384,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.149680970554294,
			'y': - 0.12161099612121176,
			'z': 0.981226973068072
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
		'letterVtr': {
			'x': - 0.8004796957728996,
			'y': 0.5849411711605715,
			'z': - 0.13067548712985627
		},
		'letterOrthogVtr': {
			'x': 0.3969541256007035,
			'y': 0.6807547462281797,
			'z': 0.6156300818319291
		},
		'shortNameVtr': {
			'x': - 0.8451040577729976,
			'y': 0.4919632360617053,
			'z': - 0.20921593127510377
		},
		'shortNameOrthogVtr': {
			'x': 0.29006801394105297,
			'y': 0.7507032520207897,
			'z': 0.5935530091691087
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
		'letterVtr': {
			'x': - 0.27153746239943355,
			'y': 0.8258250339474213,
			'z': 0.4942473265677992
		},
		'letterOrthogVtr': {
			'x': 0.5406543714131784,
			'y': 0.5557416606430604,
			'z': - 0.6315410179058164
		},
		'shortNameVtr': {
			'x': - 0.11937138481954064,
			'y': - 0.9928496726525446,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.593119056598899,
			'y': 0.07131134259219077,
			'z': 0.8019504206102341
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
		'letterVtr': {
			'x': - 0.8492777066874051,
			'y': - 0.03268666328957209,
			'z': - 0.5269335432165769
		},
		'letterOrthogVtr': {
			'x': 0.3607379078058275,
			'y': - 0.7646788511469198,
			'z': - 0.5339797903296543
		},
		'shortNameVtr': {
			'x': - 0.33196221830347944,
			'y': - 0.5718863845446319,
			'z': - 0.7501646811144219
		},
		'shortNameOrthogVtr': {
			'x': 0.8609329514099089,
			'y': - 0.5086729072015219,
			'z': 0.006806368765729182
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
		'letterVtr': {
			'x': - 0.9020084628051456,
			'y': 0.3763646099879417,
			'z': - 0.2114956580559587
		},
		'letterOrthogVtr': {
			'x': 0.2174321186178565,
			'y': 0.8192667292166514,
			'z': 0.5305895779149836
		},
		'shortNameVtr': {
			'x': - 0.8938988130529189,
			'y': 0.4046363138174666,
			'z': - 0.19291025261192163
		},
		'shortNameOrthogVtr': {
			'x': 0.2486783167092256,
			'y': 0.8056784388283815,
			'z': 0.5376256578751873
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
		'letterVtr': {
			'x': - 0.9084581627643694,
			'y': 0.3129874016347157,
			'z': - 0.27702464317229186
		},
		'letterOrthogVtr': {
			'x': 0.08804797806368853,
			'y': - 0.5046037053765751,
			'z': - 0.8588496108627672
		},
		'shortNameVtr': {
			'x': 0.024628151302914212,
			'y': - 0.4816046278094809,
			'z': - 0.8760424856340542
		},
		'shortNameOrthogVtr': {
			'x': 0.9123826686745633,
			'y': - 0.34733700570816184,
			'z': 0.21659840804578953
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
		'letterVtr': {
			'x': 0.593616892554978,
			'y': - 0.40599986421616857,
			'z': 0.6948259459244623
		},
		'letterOrthogVtr': {
			'x': 0.7237123402911018,
			'y': - 0.10826428453238951,
			'z': - 0.6815565223846557
		},
		'shortNameVtr': {
			'x': 0.8164477894266772,
			'y': - 0.4175434865326416,
			'z': 0.3988363624275729
		},
		'shortNameOrthogVtr': {
			'x': 0.4577702193858233,
			'y': 0.047058281981213784,
			'z': - 0.8878242755976162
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
		'letterVtr': {
			'x': 0.5260238689069874,
			'y': - 0.8504698050725402,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.23956020728763355,
			'y': - 0.1481703245923617,
			'z': 0.9595084481100207
		},
		'shortNameVtr': {
			'x': 0.5260238689069874,
			'y': - 0.8504698050725402,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.23956020728763355,
			'y': - 0.1481703245923617,
			'z': 0.9595084481100207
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
		'letterVtr': {
			'x': - 0.5260053467106425,
			'y': 0.5868860832256628,
			'z': - 0.6155348085590749
		},
		'letterOrthogVtr': {
			'x': - 0.8391653191649758,
			'y': - 0.2404773843850092,
			'z': 0.48782393822985826
		},
		'shortNameVtr': {
			'x': - 0.9313769381555709,
			'y': 0.31403204323934536,
			'z': - 0.18417620609317562
		},
		'shortNameOrthogVtr': {
			'x': - 0.3367744894278559,
			'y': - 0.5510431225444494,
			'z': 0.7635014213261623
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
		'letterVtr': {
			'x': 0.03477842898892257,
			'y': - 0.5029874948582036,
			'z': - 0.8635936781226059
		},
		'letterOrthogVtr': {
			'x': - 0.3114244760357233,
			'y': 0.8156369172050038,
			'z': - 0.4875973902905891
		},
		'shortNameVtr': {
			'x': 0.04249639177353963,
			'y': 0.2880745694396235,
			'z': 0.956664569809296
		},
		'shortNameOrthogVtr': {
			'x': 0.3104654571498932,
			'y': - 0.9139327344687842,
			'z': 0.26141567815094563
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
		'letterVtr': {
			'x': - 0.4573699784206616,
			'y': 0.2593671797270675,
			'z': 0.8506123493812623
		},
		'letterOrthogVtr': {
			'x': 0.12655621471993456,
			'y': 0.9657701397192657,
			'z': - 0.22643224536799517
		},
		'shortNameVtr': {
			'x': - 0.4573699784206616,
			'y': 0.2593671797270675,
			'z': 0.8506123493812623
		},
		'shortNameOrthogVtr': {
			'x': 0.12655621471993456,
			'y': 0.9657701397192657,
			'z': - 0.22643224536799517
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
		'letterVtr': {
			'x': - 0.042866421447314465,
			'y': 0.9325872535406368,
			'z': 0.358390128834254
		},
		'letterOrthogVtr': {
			'x': - 0.9953216895177371,
			'y': - 0.008774067275525717,
			'z': - 0.09621720282258305
		},
		'shortNameVtr': {
			'x': - 0.2815901585251624,
			'y': - 0.8852280695099788,
			'z': - 0.37024079674370003
		},
		'shortNameOrthogVtr': {
			'x': 0.9556201014701999,
			'y': - 0.29354256024409714,
			'z': - 0.024959707358570116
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
		'letterVtr': {
			'x': - 0.43687996647273797,
			'y': - 0.8979816856743487,
			'z': - 0.052581242741445766
		},
		'letterOrthogVtr': {
			'x': 0.47246190690955525,
			'y': - 0.17933112519282246,
			'z': - 0.8629137234141449
		},
		'shortNameVtr': {
			'x': 0.03691907855204146,
			'y': - 0.752351397439418,
			'z': - 0.6577266578220947
		},
		'shortNameOrthogVtr': {
			'x': 0.6424339189556401,
			'y': 0.5220135391351675,
			'z': - 0.5610530498400975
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
		'letterVtr': {
			'x': - 0.8291804172928094,
			'y': - 0.42111755810252766,
			'z': - 0.36758650388158526
		},
		'letterOrthogVtr': {
			'x': 0.2680865467225278,
			'y': - 0.8766310341851209,
			'z': 0.3995592989406146
		},
		'shortNameVtr': {
			'x': - 0.4287181159681156,
			'y': - 0.9034383083757016,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.758690541654657,
			'y': - 0.3600294304608456,
			'z': 0.5429249222551881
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
		'letterVtr': {
			'x': 0.14261480126542606,
			'y': - 0.8515123528460958,
			'z': - 0.5045668750626908
		},
		'letterOrthogVtr': {
			'x': - 0.9894346940466596,
			'y': - 0.13608051114476552,
			'z': - 0.05001080586605712
		},
		'shortNameVtr': {
			'x': - 0.9884856948634961,
			'y': - 0.14161874980313172,
			'z': - 0.05329315860810915
		},
		'shortNameOrthogVtr': {
			'x': - 0.14905041554257725,
			'y': 0.850608795079802,
			'z': 0.5042307520961732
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
		'letterVtr': {
			'x': 0.3803156483376214,
			'y': - 0.9183629994356632,
			'z': - 0.10940479375725094
		},
		'letterOrthogVtr': {
			'x': - 0.3313457822860998,
			'y': - 0.024856579855049285,
			'z': - 0.9431819140542942
		},
		'shortNameVtr': {
			'x': - 0.4159612289763575,
			'y': 0.909382348623767,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.2853178504715944,
			'y': 0.13050744157357536,
			'z': 0.9495059409483381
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
		'letterVtr': {
			'x': 0.7466956735011817,
			'y': - 0.5258460657013168,
			'z': - 0.4073468870153092
		},
		'letterOrthogVtr': {
			'x': - 0.6641183137892327,
			'y': - 0.5550146050863038,
			'z': - 0.5009048347047975
		},
		'shortNameVtr': {
			'x': 0.8044404199316355,
			'y': - 0.4727446222640682,
			'z': - 0.35970561977903154
		},
		'shortNameOrthogVtr': {
			'x': - 0.5928601642173733,
			'y': - 0.6008891901116734,
			'z': - 0.5361427113102316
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
		'letterVtr': {
			'x': 0.711433489228616,
			'y': - 0.7020988124399845,
			'z': - 0.030325698250160717
		},
		'letterOrthogVtr': {
			'x': - 0.6460374709602473,
			'y': - 0.6703913772965681,
			'z': 0.3649808041002949
		},
		'shortNameVtr': {
			'x': 0.6554964394333265,
			'y': - 0.7551982639613463,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.7027278572612212,
			'y': - 0.6099532140197271,
			'z': 0.3662384951586297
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
		'letterVtr': {
			'x': - 0.8487721920822939,
			'y': - 0.25455468291803623,
			'z': - 0.46345191697986976
		},
		'letterOrthogVtr': {
			'x': - 0.47770991433232374,
			'y': 0.74490147831773,
			'z': 0.46574137173829094
		},
		'shortNameVtr': {
			'x': - 0.8536064359596808,
			'y': - 0.2469342708309864,
			'z': - 0.4586714710742107
		},
		'shortNameOrthogVtr': {
			'x': - 0.4690171092740535,
			'y': 0.747462216359202,
			'z': 0.47044998280752465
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
		'letterVtr': {
			'x': 0.21979219664101518,
			'y': 0.41488468293306047,
			'z': 0.8829281342007692
		},
		'letterOrthogVtr': {
			'x': - 0.690486983027569,
			'y': 0.7055110845119736,
			'z': - 0.15963031009249076
		},
		'shortNameVtr': {
			'x': 0.1649971333443127,
			'y': 0.46890486030530754,
			'z': 0.8677005116802796
		},
		'shortNameOrthogVtr': {
			'x': - 0.705589703314154,
			'y': 0.6708229442138866,
			'z': - 0.22834129738892378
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
		'letterVtr': {
			'x': 0.11447542604487373,
			'y': 0.31944106173280756,
			'z': 0.9406661389201065
		},
		'letterOrthogVtr': {
			'x': - 0.7069603105900419,
			'y': - 0.6390386944994244,
			'z': 0.30304565032830005
		},
		'shortNameVtr': {
			'x': 0.7080055632763842,
			'y': 0.7062068552270573,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.10782219756346147,
			'y': 0.10809682057684351,
			'z': 0.9882759994524624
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
		'letterVtr': {
			'x': 0.40166070755641464,
			'y': - 0.14404450846868053,
			'z': 0.9043892168669951
		},
		'letterOrthogVtr': {
			'x': - 0.8936109394664528,
			'y': - 0.27766513866483133,
			'z': 0.35264934373414614
		},
		'shortNameVtr': {
			'x': 0.029283113647236923,
			'y': - 0.2393032497988458,
			'z': 0.9705031962290667
		},
		'shortNameOrthogVtr': {
			'x': - 0.9792927725578081,
			'y': - 0.20144652959397194,
			'z': - 0.02012365102525551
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
		'letterVtr': {
			'x': - 0.02253492547877462,
			'y': 0.545623717775563,
			'z': 0.8377272442355199
		},
		'letterOrthogVtr': {
			'x': 0.7326843418617099,
			'y': 0.5791211259466463,
			'z': - 0.3574805962188174
		},
		'shortNameVtr': {
			'x': - 0.6650478245446343,
			'y': - 0.7468007706667484,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.3082945973320172,
			'y': 0.27454531292391327,
			'z': 0.9108124463397501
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
		'letterVtr': {
			'x': - 0.6074285682052584,
			'y': - 0.257251005056404,
			'z': - 0.7515666669867548
		},
		'letterOrthogVtr': {
			'x': 0.7003512108545271,
			'y': - 0.6199209209953147,
			'z': - 0.3538449281350777
		},
		'shortNameVtr': {
			'x': - 0.4281964424506161,
			'y': - 0.39417100766636,
			'z': - 0.8131894142129019
		},
		'shortNameOrthogVtr': {
			'x': 0.8222585303236014,
			'y': - 0.5432395830621106,
			'z': - 0.16965159800183238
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
		'letterVtr': {
			'x': - 0.3667537678913016,
			'y': 0.9014376205435509,
			'z': 0.23000410867268156
		},
		'letterOrthogVtr': {
			'x': 0.12881958124260934,
			'y': - 0.1956428107230636,
			'z': 0.9721776617989424
		},
		'shortNameVtr': {
			'x': - 0.3865595515976045,
			'y': 0.9222644485551088,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.04092094625795949,
			'y': 0.017151677765752327,
			'z': 0.9990151631017284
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
		'letterVtr': {
			'x': - 0.3927821565127661,
			'y': 0.8729222579961362,
			'z': - 0.2893594806121067
		},
		'letterOrthogVtr': {
			'x': - 0.8846754303336962,
			'y': - 0.27273407886204315,
			'z': 0.3781077957291577
		},
		'shortNameVtr': {
			'x': - 0.7457510802219678,
			'y': 0.6600316794017319,
			'z': - 0.09062840908841689
		},
		'shortNameOrthogVtr': {
			'x': - 0.6170767908929143,
			'y': - 0.6330365933055759,
			'z': 0.4674194108906615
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
		'letterVtr': {
			'x': 0.32568865922362056,
			'y': 0.8040451883514049,
			'z': - 0.49743163584765543
		},
		'letterOrthogVtr': {
			'x': - 0.9421600518524632,
			'y': 0.3200295350271693,
			'z': - 0.09957677140607651
		},
		'shortNameVtr': {
			'x': 0.0627214918955198,
			'y': 0.8602644410581409,
			'z': - 0.5059754004942579
		},
		'shortNameOrthogVtr': {
			'x': - 0.9948892805271929,
			'y': 0.0940885734384174,
			'z': 0.03664232307602575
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
		'letterVtr': {
			'x': 0.26560594332868726,
			'y': 0.6504263117585645,
			'z': 0.7116172397016735
		},
		'letterOrthogVtr': {
			'x': - 0.9477268058260325,
			'y': 0.3115366868317848,
			'z': 0.06898401464585936
		},
		'shortNameVtr': {
			'x': 0.38253373637566834,
			'y': 0.606147998663915,
			'z': 0.6973181083624614
		},
		'shortNameOrthogVtr': {
			'x': - 0.9068630305328402,
			'y': 0.39076092177405014,
			'z': 0.1578142764995864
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
		'letterVtr': {
			'x': - 0.661149979294733,
			'y': 0.3146616318767037,
			'z': 0.681079116038118
		},
		'letterOrthogVtr': {
			'x': 0.6563665684678981,
			'y': - 0.19712601496002174,
			'z': 0.7282336589472213
		},
		'shortNameVtr': {
			'x': - 0.6324742614664364,
			'y': 0.3059432558734202,
			'z': 0.7116003321865841
		},
		'shortNameOrthogVtr': {
			'x': 0.6840414285013997,
			'y': - 0.21040278642380153,
			'z': 0.6984396835510314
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
		'letterVtr': {
			'x': 0.7828497918938713,
			'y': 0.5442490860133692,
			'z': 0.3015611641198759
		},
		'letterOrthogVtr': {
			'x': 0.07772927056141593,
			'y': - 0.5664073617824656,
			'z': 0.8204516201560073
		},
		'shortNameVtr': {
			'x': 0.7079721211394164,
			'y': 0.7062403809535074,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.3430322315171602,
			'y': - 0.3438733653809281,
			'z': 0.8741166951397004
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
		'letterVtr': {
			'x': 0.1715146493894479,
			'y': - 0.895210057122738,
			'z': - 0.41131700508381464
		},
		'letterOrthogVtr': {
			'x': - 0.8094314007086598,
			'y': - 0.3660484888324319,
			'z': 0.4591615308040409
		},
		'shortNameVtr': {
			'x': 0.11091053902133269,
			'y': - 0.919929137888763,
			'z': - 0.3760707826955382
		},
		'shortNameOrthogVtr': {
			'x': - 0.8199361680901542,
			'y': - 0.29853462749476856,
			'z': 0.4884483150182774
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
		'letterVtr': {
			'x': - 0.47682775844765524,
			'y': 0.8332855212246674,
			'z': - 0.2797687060611293
		},
		'letterOrthogVtr': {
			'x': 0.8093250954843175,
			'y': 0.2920134986846093,
			'z': - 0.5096283022019807
		},
		'shortNameVtr': {
			'x': 0.39140883298756335,
			'y': - 0.8588163822267869,
			'z': 0.3305049879778025
		},
		'shortNameOrthogVtr': {
			'x': - 0.853915070054528,
			'y': - 0.20511232268097837,
			'z': 0.47828651268688815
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
		'letterVtr': {
			'x': - 0.7275222624538542,
			'y': - 0.5907377163056889,
			'z': 0.34891303811689944
		},
		'letterOrthogVtr': {
			'x': - 0.04946643788907912,
			'y': - 0.46206923337905004,
			'z': - 0.8854632093356918
		},
		'shortNameVtr': {
			'x': - 0.7291969749161011,
			'y': - 0.6222819416775797,
			'z': 0.284669908552323
		},
		'shortNameOrthogVtr': {
			'x': 0.002709726299009313,
			'y': - 0.4186217994366091,
			'z': - 0.9081566199834914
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
		'letterVtr': {
			'x': 0.9777213474823283,
			'y': 0.17956540630681586,
			'z': - 0.10870709054706734
		},
		'letterOrthogVtr': {
			'x': - 0.11333276920416327,
			'y': 0.8874948995670819,
			'z': 0.4466637288463561
		},
		'shortNameVtr': {
			'x': 0.9231911079453973,
			'y': 0.3843412262697688,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.34132320183177356,
			'y': 0.8198614234668972,
			'z': 0.45970177093648373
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
		'letterVtr': {
			'x': - 0.19676566519596828,
			'y': - 0.33424424070156955,
			'z': 0.9217179940512277
		},
		'letterOrthogVtr': {
			'x': - 0.9733030702554796,
			'y': 0.1798974525549873,
			'z': - 0.14254136240222653
		},
		'shortNameVtr': {
			'x': - 0.49048172404377754,
			'y': - 0.26147365618336577,
			'z': 0.8312997085895956
		},
		'shortNameOrthogVtr': {
			'x': - 0.8634021496080484,
			'y': 0.2751614671425593,
			'z': - 0.4228745618409264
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
		'letterVtr': {
			'x': - 0.37695391062013067,
			'y': - 0.7558192981943797,
			'z': - 0.5353904535431555
		},
		'letterOrthogVtr': {
			'x': - 0.9238996446894305,
			'y': 0.26583046210458955,
			'z': 0.27521557361458343
		},
		'shortNameVtr': {
			'x': - 0.5350377550745403,
			'y': - 0.696596222636977,
			'z': - 0.4780045012891524
		},
		'shortNameOrthogVtr': {
			'x': - 0.8422703870099325,
			'y': 0.3958312124045797,
			'z': 0.365921093205159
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
		'letterVtr': {
			'x': 0.3514639023869034,
			'y': - 0.12933275889546936,
			'z': - 0.9272249796006661
		},
		'letterOrthogVtr': {
			'x': - 0.8210574433696568,
			'y': 0.43328456978613916,
			'z': - 0.3716573102638011
		},
		'shortNameVtr': {
			'x': - 0.833088988239736,
			'y': 0.43762826193676324,
			'z': - 0.3382960863325216
		},
		'shortNameOrthogVtr': {
			'x': - 0.3219082752391448,
			'y': 0.11377163659050099,
			'z': 0.9399101430669201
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
		'letterVtr': {
			'x': - 0.717445689452792,
			'y': 0.012209324177339654,
			'z': 0.6965074407992642
		},
		'letterOrthogVtr': {
			'x': - 0.08005515796108173,
			'y': - 0.9946671834072109,
			'z': - 0.06502588666516987
		},
		'shortNameVtr': {
			'x': - 0.7165704986353765,
			'y': - 0.2174874068346798,
			'z': 0.6627412378551482
		},
		'shortNameOrthogVtr': {
			'x': 0.08754350984518211,
			'y': - 0.9706755900981687,
			'z': - 0.22388620473704474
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
		'letterVtr': {
			'x': 0.04691779868230386,
			'y': 0.6350141728764914,
			'z': - 0.7710743935657521
		},
		'letterOrthogVtr': {
			'x': - 0.3982756962751899,
			'y': 0.7198048145112989,
			'z': 0.5685573838785909
		},
		'shortNameVtr': {
			'x': - 0.29271107608776015,
			'y': 0.9562009338708812,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.27412594917706345,
			'y': - 0.0839151047911776,
			'z': 0.9580256881606357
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
		'letterVtr': {
			'x': - 0.875751819367659,
			'y': - 0.20704738016201496,
			'z': 0.436107937605223
		},
		'letterOrthogVtr': {
			'x': 0.2119553415419318,
			'y': 0.6467335882859235,
			'z': 0.7326735964770783
		},
		'shortNameVtr': {
			'x': - 0.8609409981089529,
			'y': - 0.5087048238174668,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.26579487148754743,
			'y': 0.44983591905713854,
			'z': 0.8526433792723296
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
		'letterVtr': {
			'x': - 0.8877480804531297,
			'y': - 0.13239564783081897,
			'z': - 0.4408795051794104
		},
		'letterOrthogVtr': {
			'x': - 0.4370626490866392,
			'y': 0.5430579184945957,
			'z': 0.7169828017000734
		},
		'shortNameVtr': {
			'x': - 0.8116602891733262,
			'y': 0.4114471792614008,
			'z': 0.41463091256792356
		},
		'shortNameOrthogVtr': {
			'x': 0.5659752543653469,
			'y': 0.37835397326057213,
			'z': 0.732475448301183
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
		'letterVtr': {
			'x': 0.85592545713903,
			'y': 0.5146852119303381,
			'z': - 0.04990735859135029
		},
		'letterOrthogVtr': {
			'x': - 0.20615816808077198,
			'y': 0.42816107409531495,
			'z': 0.8798732319846573
		},
		'shortNameVtr': {
			'x': 0.858432577463433,
			'y': 0.5092996238936076,
			'z': - 0.06088844760147013
		},
		'shortNameOrthogVtr': {
			'x': - 0.19545610349785497,
			'y': 0.43455340966567135,
			'z': 0.879181577237248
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
		'letterVtr': {
			'x': - 0.9562017350898007,
			'y': - 0.28820867787745735,
			'z': - 0.05112729024095556
		},
		'letterOrthogVtr': {
			'x': - 0.2352659581366731,
			'y': 0.860658757452886,
			'z': - 0.4515710709973433
		},
		'shortNameVtr': {
			'x': 0.9236633508822771,
			'y': 0.3832049245989975,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.3413471011794817,
			'y': - 0.8227707606297723,
			'z': 0.45445619367445145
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
		'letterVtr': {
			'x': 0.747732965740653,
			'y': - 0.5253330278895817,
			'z': 0.40610420060995633
		},
		'letterOrthogVtr': {
			'x': 0.6633300174246507,
			'y': 0.6184420997861639,
			'z': - 0.42133437694483633
		},
		'shortNameVtr': {
			'x': - 0.9073605277461803,
			'y': - 0.35613053369599895,
			'z': 0.22331125286822565
		},
		'shortNameOrthogVtr': {
			'x': 0.41929485181680126,
			'y': - 0.7291203357121229,
			'z': 0.5409023602194472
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
		'letterVtr': {
			'x': - 0.3188848128017016,
			'y': 0.725378395587875,
			'z': 0.6100316871923817
		},
		'letterOrthogVtr': {
			'x': 0.7902025758084877,
			'y': - 0.15192370372624422,
			'z': 0.5937163274087476
		},
		'shortNameVtr': {
			'x': - 0.39514286163310197,
			'y': 0.7368126362543549,
			'z': 0.5486066513963448
		},
		'shortNameOrthogVtr': {
			'x': 0.7549634120607093,
			'y': - 0.07976068953718257,
			'z': 0.6508982092879073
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
		'letterVtr': {
			'x': - 0.46538090361436557,
			'y': - 0.8249636367400992,
			'z': - 0.3207111045904496
		},
		'letterOrthogVtr': {
			'x': 0.6139399197880581,
			'y': - 0.039862029397148946,
			'z': - 0.7883456053679592
		},
		'shortNameVtr': {
			'x': - 0.541948202952898,
			'y': - 0.8125915746637853,
			'z': - 0.2144459794483319
		},
		'shortNameOrthogVtr': {
			'x': 0.5475342508687607,
			'y': - 0.147813788654981,
			'z': - 0.82362450668314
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
		'letterVtr': {
			'x': - 0.862250456438572,
			'y': 0.2806125203351637,
			'z': 0.42164056233078556
		},
		'letterOrthogVtr': {
			'x': 0.2622354748222796,
			'y': - 0.4648709119284731,
			'z': 0.8456521690314069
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
		'letterVtr': {
			'x': 0.3679968008685221,
			'y': 0.7729143547526037,
			'z': - 0.5168962708009213
		},
		'letterOrthogVtr': {
			'x': 0.916988219586442,
			'y': - 0.20961131051307935,
			'z': 0.3394049257813982
		},
		'shortNameVtr': {
			'x': 0.9684991982293293,
			'y': 0.24901667219113352,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.19569962529071483,
			'y': - 0.7611334956816039,
			'z': 0.6183667669050269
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
		'letterVtr': {
			'x': - 0.607402012428701,
			'y': - 0.37028806976724093,
			'z': 0.7028154385652146
		},
		'letterOrthogVtr': {
			'x': - 0.789150963969811,
			'y': 0.1797723590121133,
			'z': - 0.5873011620972138
		},
		'shortNameVtr': {
			'x': - 0.7636801949666159,
			'y': - 0.3226519021525939,
			'z': 0.5591853984619632
		},
		'shortNameOrthogVtr': {
			'x': - 0.6391314484929289,
			'y': 0.25559167770888447,
			'z': - 0.7253853361030181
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
		'letterVtr': {
			'x': - 0.12265567396779141,
			'y': - 0.48609222867056107,
			'z': - 0.8652571472513785
		},
		'letterOrthogVtr': {
			'x': 0.8576567441094112,
			'y': 0.386775841370847,
			'z': - 0.338864807578948
		},
		'shortNameVtr': {
			'x': 0.8433254408825652,
			'y': 0.5374032012932443,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.19854900108808488,
			'y': 0.3115750398889688,
			'z': 0.9292466242527392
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
		'letterVtr': {
			'x': 0.9761489378225876,
			'y': - 0.21359770000824585,
			'z': 0.03884937244051303
		},
		'letterOrthogVtr': {
			'x': 0.18010728111145285,
			'y': 0.6968236656987422,
			'z': - 0.6942608632299592
		},
		'shortNameVtr': {
			'x': - 0.3253521376516991,
			'y': 0.7114243393955276,
			'z': - 0.6229136343355368
		},
		'shortNameOrthogVtr': {
			'x': - 0.9377906845597239,
			'y': - 0.158311742591262,
			'z': 0.30900812952206064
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
		'letterVtr': {
			'x': - 0.9459098458001864,
			'y': - 0.3232462217869268,
			'z': 0.027684719950621592
		},
		'letterOrthogVtr': {
			'x': - 0.26955896687050884,
			'y': 0.83054701780974,
			'z': 0.48737010021856203
		},
		'shortNameVtr': {
			'x': - 0.9459098458001864,
			'y': - 0.3232462217869268,
			'z': 0.027684719950621592
		},
		'shortNameOrthogVtr': {
			'x': - 0.26955896687050884,
			'y': 0.83054701780974,
			'z': 0.48737010021856203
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
		'letterVtr': {
			'x': - 0.97890861040288,
			'y': 0.19847738398712372,
			'z': - 0.04842169477341991
		},
		'letterOrthogVtr': {
			'x': - 0.11341626130059196,
			'y': - 0.7250925936361993,
			'z': - 0.6792477326620427
		},
		'shortNameVtr': {
			'x': - 0.9845131753443406,
			'y': 0.08108444394989697,
			'z': - 0.15543204471002653
		},
		'shortNameOrthogVtr': {
			'x': 0.043117553521801535,
			'y': - 0.7473806622128903,
			'z': - 0.6629954919367977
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
		'letterVtr': {
			'x': 0.9066387908657554,
			'y': - 0.3765088374314514,
			'z': - 0.19038696970511992
		},
		'letterOrthogVtr': {
			'x': - 0.2767852201585508,
			'y': - 0.19020851835636432,
			'z': - 0.9419186065931916
		},
		'shortNameVtr': {
			'x': 0.7417858100237298,
			'y': - 0.4200434832804693,
			'z': - 0.5227975556571097
		},
		'shortNameOrthogVtr': {
			'x': - 0.5902184063956111,
			'y': - 0.03875122285704741,
			'z': - 0.8063129513277759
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
		'letterVtr': {
			'x': 0.8604378437275747,
			'y': 0.39730339187549424,
			'z': 0.3190560011748239
		},
		'letterOrthogVtr': {
			'x': - 0.4153365334806756,
			'y': 0.9095810734468337,
			'z': - 0.012563231413991183
		},
		'shortNameVtr': {
			'x': 0.20142477307493392,
			'y': 0.9616342329850627,
			'z': 0.1862462422250217
		},
		'shortNameOrthogVtr': {
			'x': - 0.9339624081053872,
			'y': 0.24586035939064438,
			'z': - 0.25935863958289357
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
		'letterVtr': {
			'x': 0.698992932411044,
			'y': 0.5572137828515868,
			'z': 0.4482428813039134
		},
		'letterOrthogVtr': {
			'x': 0.7144493576336911,
			'y': - 0.571435941674041,
			'z': - 0.4037611669538168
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
		'letterVtr': {
			'x': - 0.8703726649297904,
			'y': - 0.49239356630952735,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.4429197987921655,
			'y': - 0.7829210452814246,
			'z': 0.43687147846174323
		},
		'shortNameVtr': {
			'x': - 0.8703726649297904,
			'y': - 0.49239356630952735,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.4429197987921655,
			'y': - 0.7829210452814246,
			'z': 0.43687147846174323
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
		'letterVtr': {
			'x': 0.6539677281284751,
			'y': - 0.6951321322525578,
			'z': 0.2985255923308645
		},
		'letterOrthogVtr': {
			'x': - 0.7098430904067029,
			'y': - 0.7002875657395143,
			'z': - 0.07563142384278633
		},
		'shortNameVtr': {
			'x': 0.5274947776229164,
			'y': 0.8495582732105844,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.8082699190321311,
			'y': - 0.5018586418891398,
			'z': 0.30795720733403964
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
		'serialNo': 212,
		'main': true,
		'letterVtr': {
			'x': - 0.32950613729178535,
			'y': 0.08913690515752257,
			'z': - 0.9399363370069199
		},
		'letterOrthogVtr': {
			'x': 0.9201096450345964,
			'y': - 0.19292185675637763,
			'z': - 0.34085099134369706
		},
		'shortNameVtr': {
			'x': 0.9773232808704613,
			'y': - 0.21175269695708115,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.0039061576057592942,
			'y': - 0.01802847766152202,
			'z': 0.999829843486364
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
		'letterVtr': {
			'x': 0.41624394348290433,
			'y': 0.3964803250413191,
			'z': - 0.8182568859282093
		},
		'letterOrthogVtr': {
			'x': 0.6400111960152546,
			'y': - 0.7669834914416621,
			'z': - 0.0460650934122703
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
		'letterVtr': {
			'x': - 0.8714794517068304,
			'y': 0.2818193098033377,
			'z': - 0.401374440983395
		},
		'letterOrthogVtr': {
			'x': - 0.09663658933447195,
			'y': 0.7036886862272262,
			'z': 0.7039059613880259
		},
		'shortNameVtr': {
			'x': - 0.8511030543135936,
			'y': 0.5078496631407252,
			'z': - 0.13308760492970068
		},
		'shortNameOrthogVtr': {
			'x': 0.21080478192751992,
			'y': 0.5627509308300441,
			'z': 0.799295148093875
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
		'letterVtr': {
			'x': - 0.9264498918654416,
			'y': - 0.36959893910860486,
			'z': 0.07132476478969563
		},
		'letterOrthogVtr': {
			'x': - 0.36379497989893606,
			'y': 0.9278196012037372,
			'z': 0.08248636385773644
		},
		'shortNameVtr': {
			'x': - 0.46284580501438394,
			'y': - 0.886438808255024,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.8811526260062684,
			'y': 0.46008567396462274,
			'z': 0.10904688117858438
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
		'letterVtr': {
			'x': 0.6642735716216339,
			'y': - 0.7051926306986843,
			'z': 0.2478789536312165
		},
		'letterOrthogVtr': {
			'x': - 0.6155068700820489,
			'y': - 0.7041963408351286,
			'z': - 0.3539192089110382
		},
		'shortNameVtr': {
			'x': 0.6642735716216339,
			'y': - 0.7051926306986843,
			'z': 0.2478789536312165
		},
		'shortNameOrthogVtr': {
			'x': - 0.6155068700820489,
			'y': - 0.7041963408351286,
			'z': - 0.3539192089110382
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
		'serialNo': 217,
		'main': true,
		'letterVtr': {
			'x': - 0.05285037100451719,
			'y': - 0.19612075195106968,
			'z': 0.9791544765453674
		},
		'letterOrthogVtr': {
			'x': - 0.9636092576209722,
			'y': 0.26731041509706566,
			'z': 0.0015299045047708695
		},
		'shortNameVtr': {
			'x': 0.9635255040909679,
			'y': - 0.26761652222208965,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.054355920141251075,
			'y': - 0.19570284719178796,
			'z': 0.9791556717634973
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
		'letterVtr': {
			'x': 0.5601384721669118,
			'y': - 0.43093779962798795,
			'z': 0.7074867524203586
		},
		'letterOrthogVtr': {
			'x': 0.8225248548202503,
			'y': 0.18779553987568015,
			'z': - 0.5368293009940198
		},
		'shortNameVtr': {
			'x': - 0.19285130203408196,
			'y': - 0.43621081522590216,
			'z': 0.8789360044870804
		},
		'shortNameOrthogVtr': {
			'x': 0.9762738448316206,
			'y': - 0.1751989629688595,
			'z': 0.12725841140105737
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
		'letterVtr': {
			'x': - 0.25987650042901156,
			'y': 0.9478979241336918,
			'z': 0.18426537913511554
		},
		'letterOrthogVtr': {
			'x': 0.7969077049949257,
			'y': 0.31829186219414324,
			'z': - 0.5134475632240405
		},
		'shortNameVtr': {
			'x': - 0.02458162573839622,
			'y': - 0.999697826183521,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.8378504815488065,
			'y': 0.02060195233273111,
			'z': 0.5455108891016869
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
		'letterVtr': {
			'x': 0.5198680346654623,
			'y': 0.3960583981240546,
			'z': 0.7568850453064043
		},
		'letterOrthogVtr': {
			'x': 0.5827109518415594,
			'y': - 0.8123003959481385,
			'z': 0.02481961616144479
		},
		'shortNameVtr': {
			'x': - 0.565359663547199,
			'y': 0.8248445010023392,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.5386866229050284,
			'y': 0.36922315359183083,
			'z': 0.7572918758014504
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
		'letterVtr': {
			'x': 0.6048997969859904,
			'y': - 0.7554669730563907,
			'z': 0.25172581954841705
		},
		'letterOrthogVtr': {
			'x': - 0.24251328960468824,
			'y': - 0.475876937585468,
			'z': - 0.8454161369641515
		},
		'shortNameVtr': {
			'x': - 0.510539566600595,
			'y': 0.8598542614509022,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.4050503807723879,
			'y': 0.24049918122403685,
			'z': 0.8820965552969307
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
		'letterVtr': {
			'x': - 0.6603916692683074,
			'y': 0.6445697208512465,
			'z': - 0.3852437126323605
		},
		'letterOrthogVtr': {
			'x': - 0.6976822197869789,
			'y': - 0.3369416716462623,
			'z': 0.6322260909685208
		},
		'shortNameVtr': {
			'x': - 0.9269828614399094,
			'y': 0.3751036851280961,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.25215156402954453,
			'y': - 0.6231348493972662,
			'z': 0.7403529889344009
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
		'letterVtr': {
			'x': 0.8647734876879085,
			'y': - 0.49263386222419364,
			'z': 0.09735857836967896
		},
		'letterOrthogVtr': {
			'x': - 0.4531712905019034,
			'y': - 0.6820725960029775,
			'z': 0.5739449061073707
		},
		'shortNameVtr': {
			'x': 0.9224939425877224,
			'y': - 0.3858540845461743,
			'z': 0.011025031881739452
		},
		'shortNameOrthogVtr': {
			'x': - 0.3196909905393479,
			'y': - 0.7476815992567962,
			'z': 0.5820394288197064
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
		'letterVtr': {
			'x': - 0.5818410171905362,
			'y': - 0.27193311576125795,
			'z': 0.7664942343338639
		},
		'letterOrthogVtr': {
			'x': 0.7994551151258658,
			'y': - 0.018059652278574603,
			'z': 0.6004543012242193
		},
		'shortNameVtr': {
			'x': - 0.9881517690962391,
			'y': - 0.15347990497773006,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.03497901682726872,
			'y': - 0.22520588193045876,
			'z': 0.9736830999487062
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
		'letterVtr': {
			'x': - 0.5343186600157268,
			'y': 0.8291088663855083,
			'z': - 0.16456627005536573
		},
		'letterOrthogVtr': {
			'x': - 0.039633751817332266,
			'y': - 0.2190474418777842,
			'z': - 0.9749089105776401
		},
		'shortNameVtr': {
			'x': - 0.28290381686281896,
			'y': 0.19042948434386642,
			'z': - 0.9400542760378136
		},
		'shortNameOrthogVtr': {
			'x': 0.45500845610666224,
			'y': - 0.8361458638328559,
			'z': - 0.3063125842446547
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
		'letterVtr': {
			'x': - 0.7059287602509923,
			'y': - 0.5891123075588129,
			'z': - 0.39320640194842693
		},
		'letterOrthogVtr': {
			'x': - 0.6932122171184615,
			'y': 0.6885727767009471,
			'z': 0.21289516956487056
		},
		'shortNameVtr': {
			'x': - 0.9457055359919909,
			'y': 0.3250246747465513,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.2907226026746064,
			'y': 0.84589877676754,
			'z': 0.4471416193526196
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
		'letterVtr': {
			'x': 0.046394052647244506,
			'y': - 0.6162190470818354,
			'z': - 0.7862071469355384
		},
		'letterOrthogVtr': {
			'x': - 0.3776581520565704,
			'y': - 0.73945873541952,
			'z': 0.5572926509447085
		},
		'shortNameVtr': {
			'x': - 0.2812758386079178,
			'y': - 0.9596269601336828,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.25624595714124254,
			'y': 0.0751081404327687,
			'z': 0.9636891494094454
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
		'letterVtr': {
			'x': - 0.9430249918355004,
			'y': 0.3199151948824818,
			'z': - 0.09142282459516339
		},
		'letterOrthogVtr': {
			'x': - 0.13444200836413422,
			'y': - 0.11503630751451499,
			'z': 0.9842215169058458
		},
		'shortNameVtr': {
			'x': - 0.9514173777908792,
			'y': 0.30790416242319196,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.0466450648713769,
			'y': - 0.14413226816276437,
			'z': 0.9884584600262178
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
		'letterVtr': {
			'x': 0.12848407884485855,
			'y': - 0.943383327344769,
			'z': 0.3058099723215385
		},
		'letterOrthogVtr': {
			'x': 0.9728250718324791,
			'y': 0.17978958439681023,
			'z': 0.14590094227438663
		},
		'shortNameVtr': {
			'x': - 0.0054037846912549665,
			'y': - 0.9590893017507054,
			'z': 0.2830521336756795
		},
		'shortNameOrthogVtr': {
			'x': 0.9812581607372703,
			'y': 0.0494379230652942,
			'z': 0.18624798992069502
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
		'letterVtr': {
			'x': 0.5164871466189087,
			'y': - 0.1976917844787335,
			'z': 0.8331620404981687
		},
		'letterOrthogVtr': {
			'x': - 0.7931637579870132,
			'y': - 0.47711964884637476,
			'z': 0.3784812990104411
		},
		'shortNameVtr': {
			'x': 0.9357612687353942,
			'y': 0.35263415593887854,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.14219200941455395,
			'y': - 0.377325261586007,
			'z': 0.9150994915459755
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
		'letterVtr': {
			'x': - 0.9357943525081647,
			'y': - 0.3262050429985859,
			'z': 0.13371312477133906
		},
		'letterOrthogVtr': {
			'x': 0.28370071899847854,
			'y': - 0.4716247099015748,
			'z': 0.8349155855833581
		},
		'shortNameVtr': {
			'x': - 0.9688829381427633,
			'y': - 0.24751939757491023,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.13214772159320487,
			'y': - 0.5172753086042359,
			'z': 0.8455549862582075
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
		'letterVtr': {
			'x': - 0.07737150752644871,
			'y': - 0.15799332569550892,
			'z': 0.9844042659694022
		},
		'letterOrthogVtr': {
			'x': 0.8951540679887708,
			'y': - 0.4457553020632703,
			'z': - 0.0011854305705478602
		},
		'shortNameVtr': {
			'x': - 0.07737150752644871,
			'y': - 0.15799332569550892,
			'z': 0.9844042659694022
		},
		'shortNameOrthogVtr': {
			'x': 0.8951540679887708,
			'y': - 0.4457553020632703,
			'z': - 0.0011854305705478602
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
		'letterVtr': {
			'x': 0.1823558049560944,
			'y': - 0.5523950194034615,
			'z': - 0.8133917278513866
		},
		'letterOrthogVtr': {
			'x': - 0.9799945918488493,
			'y': - 0.03502994968072777,
			'z': - 0.19591708085915538
		},
		'shortNameVtr': {
			'x': 0.17147864966220444,
			'y': - 0.5527494667736216,
			'z': - 0.8155140095004525
		},
		'shortNameOrthogVtr': {
			'x': - 0.981956268050775,
			'y': - 0.02890297247450488,
			'z': - 0.1868863446534633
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
		'letterVtr': {
			'x': 0.7286030116181816,
			'y': 0.6490610009671922,
			'z': 0.21876349897636568
		},
		'letterOrthogVtr': {
			'x': - 0.6819222314702865,
			'y': 0.6574722651562611,
			'z': 0.32048758287471907
		},
		'shortNameVtr': {
			'x': 0.9973309456675562,
			'y': - 0.007610280344731561,
			'z': - 0.07261589665446927
		},
		'shortNameOrthogVtr': {
			'x': 0.034803205690816075,
			'y': 0.9238463324922133,
			'z': 0.38117803034058734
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
		'letterVtr': {
			'x': 0.877375096373851,
			'y': 0.4797724337434647,
			'z': - 0.005599293066869869
		},
		'letterOrthogVtr': {
			'x': 0.4038219406523704,
			'y': - 0.7446837091209634,
			'z': - 0.5313887594008723
		},
		'shortNameVtr': {
			'x': 0.877375096373851,
			'y': 0.4797724337434647,
			'z': - 0.005599293066869869
		},
		'shortNameOrthogVtr': {
			'x': 0.4038219406523704,
			'y': - 0.7446837091209634,
			'z': - 0.5313887594008723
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
		'letterVtr': {
			'x': 0.3706172913746787,
			'y': 0.5406084483614091,
			'z': - 0.7552385907078412
		},
		'letterOrthogVtr': {
			'x': - 0.6557487375409925,
			'y': - 0.4235517816968557,
			'z': - 0.624977984760114
		},
		'shortNameVtr': {
			'x': - 0.7414836244135078,
			'y': - 0.6709709641456986,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.13253534690458002,
			'y': - 0.146463550044723,
			'z': 0.9802973071110518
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
		'letterVtr': {
			'x': - 0.025776097676371262,
			'y': - 0.6564729360316971,
			'z': - 0.753909064175847
		},
		'letterOrthogVtr': {
			'x': 0.84452009636539,
			'y': - 0.4178363474291565,
			'z': 0.334960585147049
		},
		'shortNameVtr': {
			'x': 0.6051172008797246,
			'y': - 0.7516070285129672,
			'z': - 0.2625262803785452
		},
		'shortNameOrthogVtr': {
			'x': 0.5896709027719753,
			'y': 0.20157084031407715,
			'z': 0.7820853040168703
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
		'letterVtr': {
			'x': - 0.5173309585913124,
			'y': - 0.2988731943070689,
			'z': - 0.8018999270530476
		},
		'letterOrthogVtr': {
			'x': 0.6604614552402073,
			'y': 0.4564367780354967,
			'z': - 0.5962014204935799
		},
		'shortNameVtr': {
			'x': 0.6429356453985065,
			'y': 0.3869494234072565,
			'z': 0.6609870646244127
		},
		'shortNameOrthogVtr': {
			'x': - 0.5389567797616284,
			'y': - 0.38461651335262226,
			'z': 0.7493969089911219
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
		'letterVtr': {
			'x': 0.6845929589588442,
			'y': - 0.590973363508017,
			'z': - 0.42671180458008845
		},
		'letterOrthogVtr': {
			'x': - 0.7139440062653317,
			'y': - 0.4255477244086371,
			'z': - 0.556051337709423
		},
		'shortNameVtr': {
			'x': 0.8603241933416169,
			'y': - 0.4444173407925722,
			'z': - 0.24967080236574551
		},
		'shortNameOrthogVtr': {
			'x': - 0.4880838512892165,
			'y': - 0.5769173331840595,
			'z': - 0.654935527195219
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
		'letterVtr': {
			'x': - 0.9999999679238719,
			'y': 0.0002532829547945635,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.00024960622795288685,
			'y': 0.9854836862154415,
			'z': 0.16976996760309682
		},
		'shortNameVtr': {
			'x': - 0.9999999679238719,
			'y': 0.0002532829547945635,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.00024960622795288685,
			'y': 0.9854836862154415,
			'z': 0.16976996760309682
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
		'letterVtr': {
			'x': 0.11596139926372656,
			'y': 0.4428681843056501,
			'z': - 0.8890560866506767
		},
		'letterOrthogVtr': {
			'x': - 0.9717983833172328,
			'y': - 0.13445152724846673,
			'z': - 0.193728389769202
		},
		'shortNameVtr': {
			'x': - 0.46438159061523554,
			'y': 0.2848248008137549,
			'z': - 0.8385848622167399
		},
		'shortNameOrthogVtr': {
			'x': - 0.8615038492281113,
			'y': - 0.364807174670446,
			'z': 0.35316687709086575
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
		'letterVtr': {
			'x': - 0.3220880557718462,
			'y': - 0.8321424607791235,
			'z': 0.45144015029411927
		},
		'letterOrthogVtr': {
			'x': 0.03664753429836988,
			'y': - 0.48745361434671475,
			'z': - 0.8723794656513725
		},
		'shortNameVtr': {
			'x': 0.21504477061732233,
			'y': 0.07911851918671996,
			'z': - 0.9733940653978963
		},
		'shortNameOrthogVtr': {
			'x': 0.24256855540482028,
			'y': 0.9611515807056199,
			'z': 0.13171231846682852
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
		'letterVtr': {
			'x': - 0.2482390501074659,
			'y': 0.9053201731558699,
			'z': - 0.3446342381116086
		},
		'letterOrthogVtr': {
			'x': - 0.873434081172163,
			'y': - 0.055328769775857045,
			'z': 0.4837888310844201
		},
		'shortNameVtr': {
			'x': 0.9034001770371899,
			'y': - 0.1039828253817771,
			'z': - 0.4159996299935819
		},
		'shortNameOrthogVtr': {
			'x': - 0.09153054288319154,
			'y': 0.9010291120233058,
			'z': - 0.423991390249851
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
		'letterVtr': {
			'x': - 0.48620826160879016,
			'y': 0.395589156312234,
			'z': 0.7791731166766042
		},
		'letterOrthogVtr': {
			'x': - 0.7834413886982028,
			'y': 0.19762446873931636,
			'z': - 0.5892063813555777
		},
		'shortNameVtr': {
			'x': 0.9181503392342087,
			'y': - 0.39623219778825075,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.08472802220114499,
			'y': 0.19633200623488453,
			'z': 0.9768699532597304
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
		'letterVtr': {
			'x': - 0.7204315380452762,
			'y': - 0.6933783495637743,
			'z': - 0.01431304810074134
		},
		'letterOrthogVtr': {
			'x': 0.6654044027828279,
			'y': - 0.6852543161092056,
			'z': - 0.2960802306992703
		},
		'shortNameVtr': {
			'x': - 0.4886352497727545,
			'y': - 0.866487964709704,
			'z': - 0.10214793043793101
		},
		'shortNameOrthogVtr': {
			'x': 0.8503059525444778,
			'y': - 0.4467052948010728,
			'z': - 0.27826995285893674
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
		'letterVtr': {
			'x': 0.7723652068773469,
			'y': - 0.6187151000022174,
			'z': 0.1436788510343777
		},
		'letterOrthogVtr': {
			'x': 0.6171040953745326,
			'y': 0.7845150873885831,
			'z': 0.06098043236697602
		},
		'shortNameVtr': {
			'x': 0.9583104372761803,
			'y': - 0.23936057433993296,
			'z': 0.15603724317993306
		},
		'shortNameOrthogVtr': {
			'x': 0.24291270681099314,
			'y': 0.97004062428474,
			'z': - 0.003821532026384744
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
		'letterVtr': {
			'x': 0.94517241676369,
			'y': 0.3265717418716531,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.12622964939846382,
			'y': 0.36533712961628256,
			'z': 0.9222769959922434
		},
		'shortNameVtr': {
			'x': 0.94517241676369,
			'y': 0.3265717418716531,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.12622964939846382,
			'y': 0.36533712961628256,
			'z': 0.9222769959922434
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
		'letterVtr': {
			'x': - 0.3961678422244942,
			'y': - 0.8939025701273384,
			'z': 0.20973611016448082
		},
		'letterOrthogVtr': {
			'x': - 0.8414299230709257,
			'y': 0.4448787212445741,
			'z': 0.3067223629679594
		},
		'shortNameVtr': {
			'x': - 0.667968216122326,
			'y': - 0.6789977531809199,
			'z': 0.30459893864821636
		},
		'shortNameOrthogVtr': {
			'x': - 0.6471257504552828,
			'y': 0.7320798676863959,
			'z': 0.2128082010307778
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
		'letterVtr': {
			'x': - 0.7762443214742349,
			'y': 0.6119223003213923,
			'z': 0.15164383188372837
		},
		'letterOrthogVtr': {
			'x': 0.44433861054041324,
			'y': 0.36040945368629074,
			'z': 0.8201635354467819
		},
		'shortNameVtr': {
			'x': 0.7790135680592789,
			'y': - 0.6096517464061079,
			'z': - 0.14650122485335798
		},
		'shortNameOrthogVtr': {
			'x': - 0.4394654801204888,
			'y': - 0.3642370437518093,
			'z': - 0.8210977211887821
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
		'letterVtr': {
			'x': 0.02438750972963521,
			'y': - 0.9993758282338242,
			'z': 0.02555784245871791
		},
		'letterOrthogVtr': {
			'x': - 0.4045012178701138,
			'y': - 0.03324368409772526,
			'z': - 0.913933051273016
		},
		'shortNameVtr': {
			'x': - 0.013070654100528585,
			'y': 0.9999145753520067,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.40502486823725103,
			'y': 0.005294392226433557,
			'z': 0.9142903398375976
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
		'letterVtr': {
			'x': 0.44058294824329347,
			'y': 0.8569591485005122,
			'z': - 0.2674092061214877
		},
		'letterOrthogVtr': {
			'x': - 0.6040859521561001,
			'y': 0.5033631193492295,
			'z': 0.6178233829232035
		},
		'shortNameVtr': {
			'x': 0.7425424605765614,
			'y': 0.21340644532731054,
			'z': - 0.6348924187086085
		},
		'shortNameOrthogVtr': {
			'x': - 0.08754350984510546,
			'y': 0.9706755900981909,
			'z': 0.22388620473697918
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
		'letterVtr': {
			'x': 0.41040055837995393,
			'y': 0.012837044380180691,
			'z': - 0.9118149987651022
		},
		'letterOrthogVtr': {
			'x': - 0.8033621268475729,
			'y': 0.4782130885737863,
			'z': - 0.35485424481562056
		},
		'shortNameVtr': {
			'x': 0.41040055837995393,
			'y': 0.012837044380180691,
			'z': - 0.9118149987651022
		},
		'shortNameOrthogVtr': {
			'x': - 0.8033621268475729,
			'y': 0.4782130885737863,
			'z': - 0.35485424481562056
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
		'letterVtr': {
			'x': 0.07383526986567143,
			'y': - 0.8640981329918146,
			'z': 0.49787826773612437
		},
		'letterOrthogVtr': {
			'x': - 0.23915189797787517,
			'y': - 0.5000152244833137,
			'z': - 0.8323407625356826
		},
		'shortNameVtr': {
			'x': 0.05940139263923609,
			'y': 0.9982341782129678,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.24313936730829058,
			'y': - 0.014468365578696822,
			'z': 0.969883454061572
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
		'serialNo': 254,
		'main': true,
		'letterVtr': {
			'x': - 0.22547439407578906,
			'y': - 0.1474046208997762,
			'z': 0.9630333199601917
		},
		'letterOrthogVtr': {
			'x': - 0.8545920881851043,
			'y': 0.5045579822984744,
			'z': - 0.12285603489578925
		},
		'shortNameVtr': {
			'x': 0.8762547244471199,
			'y': - 0.48184816891226423,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.11551622161637405,
			'y': - 0.2100695643819265,
			'z': 0.9708381845930167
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
		'letterVtr': {
			'x': 0.03145680827872119,
			'y': 0.9837594841465515,
			'z': 0.1767137418669723
		},
		'letterOrthogVtr': {
			'x': - 0.9942338130053233,
			'y': 0.04893195427204605,
			'z': - 0.0954190176433118
		},
		'shortNameVtr': {
			'x': - 0.08821007883167048,
			'y': 0.9825133357327219,
			'z': 0.16397111666348568
		},
		'shortNameOrthogVtr': {
			'x': - 0.990812488669122,
			'y': - 0.06960318889627397,
			'z': - 0.11595692472970798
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
		'letterVtr': {
			'x': - 0.5662130211745058,
			'y': - 0.691296059724507,
			'z': - 0.44890151755347174
		},
		'letterOrthogVtr': {
			'x': 0.7368830881874352,
			'y': - 0.6685652127590589,
			'z': 0.10011928201791634
		},
		'shortNameVtr': {
			'x': - 0.0934556108264321,
			'y': - 0.939712499014889,
			'z': - 0.3289475155708742
		},
		'shortNameOrthogVtr': {
			'x': 0.9245863506505332,
			'y': - 0.20447519433267847,
			'z': 0.3214498018250165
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
		'letterVtr': {
			'x': - 0.7025461276663219,
			'y': - 0.710146493111257,
			'z': 0.04605319557685306
		},
		'letterOrthogVtr': {
			'x': 0.2277233665545985,
			'y': - 0.1630311382535477,
			'z': 0.959980685370697
		},
		'shortNameVtr': {
			'x': - 0.7126511297413718,
			'y': - 0.7015186150618858,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.19379721476907236,
			'y': - 0.19687261475410323,
			'z': 0.9610847065205192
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
		'letterVtr': {
			'x': 0.5364342168016797,
			'y': - 0.6133179263547389,
			'z': - 0.5797235998786763
		},
		'letterOrthogVtr': {
			'x': - 0.7391255258648242,
			'y': - 0.009866036468241302,
			'z': - 0.6734954478980941
		},
		'shortNameVtr': {
			'x': 0.5387305445611091,
			'y': - 0.6132842730807815,
			'z': - 0.5776260042178404
		},
		'shortNameOrthogVtr': {
			'x': - 0.7374534644962185,
			'y': - 0.011773608429326926,
			'z': - 0.6752953204688137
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
		'letterVtr': {
			'x': - 0.6939511528617567,
			'y': 0.7177663673672581,
			'z': 0.056949445284819114
		},
		'letterOrthogVtr': {
			'x': 0.2862733170054712,
			'y': 0.2024696324923639,
			'z': 0.9365114179170971
		},
		'shortNameVtr': {
			'x': - 0.6850364607418802,
			'y': 0.7235257206059023,
			'z': 0.08506220709544506
		},
		'shortNameOrthogVtr': {
			'x': 0.30699456353771953,
			'y': 0.18081217278406025,
			'z': 0.9343774912375579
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
		'letterVtr': {
			'x': - 0.06623287320570154,
			'y': - 0.7698189983298188,
			'z': 0.6348164430111998
		},
		'letterOrthogVtr': {
			'x': - 0.3715651651247079,
			'y': 0.6094850582521505,
			'z': 0.7003337003409312
		},
		'shortNameVtr': {
			'x': 0.20047038399325018,
			'y': - 0.9796997627546915,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.3197797532190442,
			'y': - 0.06543471005937179,
			'z': 0.9452297118429007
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
		'letterVtr': {
			'x': 0.6751933245538998,
			'y': - 0.7094674521077899,
			'z': 0.20191559840074985
		},
		'letterOrthogVtr': {
			'x': 0.5584074937833748,
			'y': 0.6704659706304649,
			'z': 0.4885247722614676
		},
		'shortNameVtr': {
			'x': 0.827619638368983,
			'y': - 0.43087636244069544,
			'z': 0.35971001442254635
		},
		'shortNameOrthogVtr': {
			'x': 0.2876641945421287,
			'y': 0.875907668458066,
			'z': 0.38734360394200806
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
		'serialNo': 262,
		'main': true,
		'letterVtr': {
			'x': 0.9501509522297648,
			'y': - 0.28368894921271187,
			'z': - 0.12935898914052546
		},
		'letterOrthogVtr': {
			'x': 0.013928596836521659,
			'y': - 0.3758564011670604,
			'z': 0.9265732350396871
		},
		'shortNameVtr': {
			'x': - 0.577912190706479,
			'y': - 0.11916328901908066,
			'z': 0.8073522220090765
		},
		'shortNameOrthogVtr': {
			'x': - 0.7543197847503413,
			'y': 0.4555738850656631,
			'z': - 0.47270931615568634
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
		'letterVtr': {
			'x': 0.5439311890861481,
			'y': - 0.8391298240077808,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.34816296880238656,
			'y': 0.22568223914621538,
			'z': 0.9098626677079673
		},
		'shortNameVtr': {
			'x': - 0.1595084893199998,
			'y': 0.7670610266352247,
			'z': 0.6214293389052105
		},
		'shortNameOrthogVtr': {
			'x': - 0.6258079842418234,
			'y': 0.4082752944064751,
			'z': - 0.6645868271614268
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
		'letterVtr': {
			'x': - 0.6271604680714934,
			'y': - 0.36302062099677296,
			'z': - 0.6891195658370634
		},
		'letterOrthogVtr': {
			'x': - 0.6754930865068899,
			'y': 0.6939898806021383,
			'z': 0.24917290322831095
		},
		'shortNameVtr': {
			'x': - 0.8484991422362401,
			'y': 0.5291967551151127,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.3600977204240867,
			'y': 0.5773705223014838,
			'z': 0.7327843555389866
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
		'letterVtr': {
			'x': 0.741198640856227,
			'y': 0.396813079685426,
			'z': 0.5414461696082535
		},
		'letterOrthogVtr': {
			'x': 0.6151507948659249,
			'y': - 0.07861404941507963,
			'z': - 0.7844802934493538
		},
		'shortNameVtr': {
			'x': 0.7887430483137571,
			'y': 0.02874359492922553,
			'z': - 0.6140506571018933
		},
		'shortNameOrthogVtr': {
			'x': - 0.5528746054649462,
			'y': - 0.40350290547332296,
			'z': - 0.7290508047499619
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
		'letterVtr': {
			'x': - 0.8795289249000197,
			'y': 0.39899387801936453,
			'z': - 0.2592927989113543
		},
		'letterOrthogVtr': {
			'x': 0.47325007877010317,
			'y': 0.7902924253787341,
			'z': - 0.3891943541896376
		},
		'shortNameVtr': {
			'x': - 0.8569687987019392,
			'y': - 0.4743680856451194,
			'z': 0.2014432857474781
		},
		'shortNameOrthogVtr': {
			'x': - 0.5129729474768127,
			'y': 0.7474845494251492,
			'z': - 0.4220492904005799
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
		'letterVtr': {
			'x': 0.44020941982448963,
			'y': 0.8976006506730521,
			'z': - 0.022994316886996283
		},
		'letterOrthogVtr': {
			'x': - 0.34683101371807523,
			'y': 0.1936059332279967,
			'z': 0.9177281681098216
		},
		'shortNameVtr': {
			'x': 0.44020941982448963,
			'y': 0.8976006506730521,
			'z': - 0.022994316886996283
		},
		'shortNameOrthogVtr': {
			'x': - 0.34683101371807523,
			'y': 0.1936059332279967,
			'z': 0.9177281681098216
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
		'letterVtr': {
			'x': 0.7333052689942784,
			'y': 0.6601338692489012,
			'z': - 0.16274721851909985
		},
		'letterOrthogVtr': {
			'x': 0.6159369469039605,
			'y': - 0.7463647219933929,
			'z': - 0.2521138219184997
		},
		'shortNameVtr': {
			'x': - 0.28203930631251656,
			'y': - 0.9594028505767296,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.9151878330653757,
			'y': 0.2690412493857504,
			'z': 0.3000800498834546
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
		'letterVtr': {
			'x': 0.10723642946704975,
			'y': 0.32985475611745774,
			'z': - 0.9379212056787344
		},
		'letterOrthogVtr': {
			'x': - 0.9181459473169902,
			'y': 0.3947923300107693,
			'z': 0.033867913872191305
		},
		'shortNameVtr': {
			'x': 0.10723642946704975,
			'y': 0.32985475611745774,
			'z': - 0.9379212056787344
		},
		'shortNameOrthogVtr': {
			'x': - 0.9181459473169902,
			'y': 0.3947923300107693,
			'z': 0.033867913872191305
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
		'letterVtr': {
			'x': 0.7438406185602523,
			'y': 0.6472186928797207,
			'z': - 0.16676060016372884
		},
		'letterOrthogVtr': {
			'x': - 0.09072399076018095,
			'y': 0.34497571779313563,
			'z': 0.9342167369693489
		},
		'shortNameVtr': {
			'x': 0.7493479603520232,
			'y': 0.6022093271388673,
			'z': - 0.2753571510297401
		},
		'shortNameOrthogVtr': {
			'x': - 0.002709729841674502,
			'y': 0.4186217965978071,
			'z': 0.9081566212814888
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
		'letterVtr': {
			'x': - 0.8409247866077733,
			'y': 0.48099678393373396,
			'z': - 0.2479669274602483
		},
		'letterOrthogVtr': {
			'x': 0.1545743380689379,
			'y': - 0.2256295640348711,
			'z': - 0.9618721712597699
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
		'letterVtr': {
			'x': - 0.726795288019977,
			'y': 0.06157965953252329,
			'z': - 0.6840881192096654
		},
		'letterOrthogVtr': {
			'x': 0.41398042780819005,
			'y': 0.8340132096989861,
			'z': - 0.3647494639329073
		},
		'shortNameVtr': {
			'x': - 0.3470882412275594,
			'y': 0.5379993975674834,
			'z': - 0.7681708150005337
		},
		'shortNameOrthogVtr': {
			'x': 0.7610130998201363,
			'y': 0.6402552121127724,
			'z': 0.10455776042253415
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
		'letterVtr': {
			'x': - 0.23725706940866356,
			'y': - 0.4704713373495388,
			'z': 0.8499210573624758
		},
		'letterOrthogVtr': {
			'x': 0.9257739962141474,
			'y': - 0.37461287089012896,
			'z': 0.051065691977527555
		},
		'shortNameVtr': {
			'x': - 0.9383369314015335,
			'y': 0.3457221473495061,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.18130695579225012,
			'y': - 0.49209173853668214,
			'z': 0.8514537618950855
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
		'letterVtr': {
			'x': - 0.195490238911415,
			'y': - 0.9798513670340133,
			'z': - 0.040925114684421504
		},
		'letterOrthogVtr': {
			'x': 0.2807915997490046,
			'y': - 0.0959064503395603,
			'z': 0.9549649366828397
		},
		'shortNameVtr': {
			'x': 0.18830921007179527,
			'y': - 0.4523303080647186,
			'z': 0.8717436170160429
		},
		'shortNameOrthogVtr': {
			'x': 0.2856571325932259,
			'y': 0.8744735794186329,
			'z': 0.3920407650964119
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
		'letterVtr': {
			'x': - 0.6484820341564151,
			'y': - 0.10542548878291004,
			'z': - 0.7538942350829078
		},
		'letterOrthogVtr': {
			'x': 0.11263311526882744,
			'y': - 0.9927510022736523,
			'z': 0.041943161891990086
		},
		'shortNameVtr': {
			'x': 0.07643639194744441,
			'y': - 0.9970744595997114,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.6537374436766336,
			'y': 0.050115947705298126,
			'z': 0.7550600946419694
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
		'letterVtr': {
			'x': 0.4206521674755394,
			'y': - 0.6984801509588923,
			'z': - 0.5789449306407077
		},
		'letterOrthogVtr': {
			'x': - 0.6304869881158178,
			'y': 0.2337845419677967,
			'z': - 0.7401560279789338
		},
		'shortNameVtr': {
			'x': 0.44422801157369957,
			'y': - 0.7068328868049936,
			'z': - 0.5504986320275431
		},
		'shortNameOrthogVtr': {
			'x': - 0.614103868998154,
			'y': 0.20716419448729198,
			'z': - 0.7615506776334258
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
		'letterVtr': {
			'x': 0.14153571387630032,
			'y': - 0.6909444716790123,
			'z': - 0.7089170464544753
		},
		'letterOrthogVtr': {
			'x': 0.5134464781842876,
			'y': 0.6635086358931935,
			'z': - 0.544177364592929
		},
		'shortNameVtr': {
			'x': 0.4952799160789593,
			'y': 0.11429929946618424,
			'z': - 0.86118144131789
		},
		'shortNameOrthogVtr': {
			'x': 0.1958505782251892,
			'y': 0.9510960219610717,
			'z': 0.23887006513727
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
		'letterVtr': {
			'x': 0.2092472878260409,
			'y': - 0.7066842903445957,
			'z': 0.6758793430173772
		},
		'letterOrthogVtr': {
			'x': - 0.9440225455765504,
			'y': - 0.326243827689221,
			'z': - 0.0488507762257272
		},
		'shortNameVtr': {
			'x': 0.9264818772004602,
			'y': 0.3763393830296153,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.27675679799870384,
			'y': - 0.6813269333484825,
			'z': 0.6776424460255257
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
		'letterVtr': {
			'x': - 0.30165378042440455,
			'y': - 0.9534175353724439,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.40523689644834854,
			'y': - 0.12821375446314281,
			'z': 0.9051763866359835
		},
		'shortNameVtr': {
			'x': - 0.30165378042440455,
			'y': - 0.9534175353724439,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.40523689644834854,
			'y': - 0.12821375446314281,
			'z': 0.9051763866359835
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
		'letterVtr': {
			'x': - 0.3588149398545869,
			'y': 0.41070117585587457,
			'z': - 0.8381982958034162
		},
		'letterOrthogVtr': {
			'x': 0.7663016446548926,
			'y': 0.6423432554295663,
			'z': - 0.013301563943907052
		},
		'shortNameVtr': {
			'x': 0.771898574015836,
			'y': 0.6357456971402317,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.3466106794314958,
			'y': - 0.4208416830744453,
			'z': 0.8383038319673275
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
		'letterVtr': {
			'x': - 0.49701234316305193,
			'y': - 0.8257449020843878,
			'z': - 0.2666909961457593
		},
		'letterOrthogVtr': {
			'x': 0.2672286275486191,
			'y': 0.1467508873817886,
			'z': - 0.9523933208875097
		},
		'shortNameVtr': {
			'x': - 0.29905478820960024,
			'y': - 0.20025943397566484,
			'z': 0.9329857409160428
		},
		'shortNameOrthogVtr': {
			'x': - 0.47853802595703615,
			'y': - 0.8144241065743597,
			'z': - 0.3281992266043583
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
		'letterVtr': {
			'x': 0.06489100282800753,
			'y': 0.282172710947481,
			'z': 0.9571665053419517
		},
		'letterOrthogVtr': {
			'x': 0.7996433565589633,
			'y': 0.559101290605506,
			'z': - 0.21903481265399774
		},
		'shortNameVtr': {
			'x': - 0.657084169869881,
			'y': - 0.610533074024188,
			'z': - 0.44214223868454916
		},
		'shortNameOrthogVtr': {
			'x': - 0.46030504412109086,
			'y': - 0.13951723005696737,
			'z': 0.876729267718326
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
		'letterVtr': {
			'x': 0.9704258858666951,
			'y': 0.2169938498633007,
			'z': 0.10576988778165258
		},
		'letterOrthogVtr': {
			'x': 0.22573690026402138,
			'y': - 0.660465702085215,
			'z': - 0.7161200375832778
		},
		'shortNameVtr': {
			'x': - 0.9929943151633482,
			'y': - 0.11816213460018955,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.08152201024411745,
			'y': 0.6850831952807918,
			'z': 0.7238889261410336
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
		'letterVtr': {
			'x': 0.014683921521218501,
			'y': 0.8739578738128216,
			'z': - 0.485779803253831
		},
		'letterOrthogVtr': {
			'x': - 0.9712544820001628,
			'y': 0.1279083445328464,
			'z': 0.20075902618179312
		},
		'shortNameVtr': {
			'x': - 0.43561605971165807,
			'y': 0.8342163096730324,
			'z': - 0.3381150650249058
		},
		'shortNameOrthogVtr': {
			'x': - 0.8682105360325543,
			'y': - 0.29025171571597724,
			'z': 0.40244801732148755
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
		'serialNo': 285,
		'main': true,
		'letterVtr': {
			'x': - 0.7443515267129366,
			'y': 0.3837226262031346,
			'z': - 0.5465324791994433
		},
		'letterOrthogVtr': {
			'x': 0.546606769167379,
			'y': - 0.12004898265431048,
			'z': - 0.8287395740907181
		},
		'shortNameVtr': {
			'x': 0.9223198893208175,
			'y': - 0.3864272528733383,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.04652071777944585,
			'y': - 0.11103508604639585,
			'z': 0.9927270684754974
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
		'letterVtr': {
			'x': - 0.4777616187159345,
			'y': - 0.6825180629617988,
			'z': 0.5530939607451919
		},
		'letterOrthogVtr': {
			'x': 0.8589481663353222,
			'y': - 0.4949827908267127,
			'z': 0.1311490920082418
		},
		'shortNameVtr': {
			'x': 0.5727059515804996,
			'y': - 0.7390217220922175,
			'z': 0.3547601827997716
		},
		'shortNameOrthogVtr': {
			'x': 0.7987840820854886,
			'y': 0.4058149378221313,
			'z': - 0.444137621067235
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
		'letterVtr': {
			'x': - 0.866978538293849,
			'y': - 0.48561561259889413,
			'z': 0.1119182332690328
		},
		'letterOrthogVtr': {
			'x': 0.380632499984771,
			'y': - 0.7902340417569963,
			'z': - 0.48025936659657664
		},
		'shortNameVtr': {
			'x': 0.5334111417220888,
			'y': - 0.6875847753871246,
			'z': - 0.4926456439902572
		},
		'shortNameOrthogVtr': {
			'x': 0.7823077653925812,
			'y': 0.622510675095002,
			'z': - 0.021794944350272044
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
		'letterVtr': {
			'x': 0.7077816960424955,
			'y': 0.4106433944782962,
			'z': - 0.574819165754371
		},
		'letterOrthogVtr': {
			'x': 0.5277992018730084,
			'y': - 0.8482329535599339,
			'z': 0.04391877727357993
		},
		'shortNameVtr': {
			'x': 0.7637201111858437,
			'y': 0.31049815806232106,
			'z': - 0.5659703928742107
		},
		'shortNameOrthogVtr': {
			'x': 0.4430107431212687,
			'y': - 0.8897853869184256,
			'z': 0.10965147835560149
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
		'letterVtr': {
			'x': - 0.1368776478388844,
			'y': 0.7223092911577361,
			'z': - 0.6778892220925948
		},
		'letterOrthogVtr': {
			'x': 0.47822436921708367,
			'y': - 0.5511170578422845,
			'z': - 0.6837919575734908
		},
		'shortNameVtr': {
			'x': 0.108129316674836,
			'y': - 0.6881752283067372,
			'z': 0.7174419182208434
		},
		'shortNameOrthogVtr': {
			'x': - 0.485532788456574,
			'y': 0.593191013656223,
			'z': 0.6421700184928337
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
		'letterVtr': {
			'x': - 0.46440760930552744,
			'y': 0.7518357296576219,
			'z': - 0.4680476557246235
		},
		'letterOrthogVtr': {
			'x': - 0.6934425964234432,
			'y': - 0.6374352984352399,
			'z': - 0.3358773671658905
		},
		'shortNameVtr': {
			'x': - 0.83458556889043,
			'y': - 0.11361617320883655,
			'z': - 0.5390345938668657
		},
		'shortNameOrthogVtr': {
			'x': 0.0019975773324220764,
			'y': - 0.9791180160054312,
			'z': 0.2032828581518597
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
		'letterVtr': {
			'x': - 0.9140943131676946,
			'y': 0.23238312468242045,
			'z': 0.33230959961655504
		},
		'letterOrthogVtr': {
			'x': 0.329271910829188,
			'y': 0.9036640593410359,
			'z': 0.2738088322062964
		},
		'shortNameVtr': {
			'x': - 0.9034186592949912,
			'y': 0.26035745117797443,
			'z': 0.3406592485956446
		},
		'shortNameOrthogVtr': {
			'x': 0.35752360854112103,
			'y': 0.8960048249858888,
			'z': 0.26334810221025284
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
		'letterVtr': {
			'x': 0.12291186291695332,
			'y': - 0.9924175905103072,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.45135258724679445,
			'y': - 0.055900447413838976,
			'z': 0.8905930507052912
		},
		'shortNameVtr': {
			'x': 0.12291186291695332,
			'y': - 0.9924175905103072,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.45135258724679445,
			'y': - 0.055900447413838976,
			'z': 0.8905930507052912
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
		'letterVtr': {
			'x': - 0.8349834251639001,
			'y': 0.5426383447701691,
			'z': - 0.0913581221712274
		},
		'letterOrthogVtr': {
			'x': - 0.23446873333751983,
			'y': - 0.20064639705548892,
			'z': 0.951191587660315
		},
		'shortNameVtr': {
			'x': - 0.8535751983013724,
			'y': 0.520969654437543,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.15356525666996443,
			'y': - 0.25160677459377945,
			'z': 0.9555688059592586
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
		'letterVtr': {
			'x': - 0.960070229464783,
			'y': - 0.0779397170454139,
			'z': 0.2686830009552518
		},
		'letterOrthogVtr': {
			'x': - 0.21133397156822648,
			'y': 0.8313571901323705,
			'z': - 0.5139875240474323
		},
		'shortNameVtr': {
			'x': - 0.9523506253416762,
			'y': - 0.10609003341528192,
			'z': 0.2859601217324935
		},
		'shortNameOrthogVtr': {
			'x': - 0.24377280294298437,
			'y': 0.8282356439370706,
			'z': - 0.5045795662306065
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
		'letterVtr': {
			'x': - 0.06951564879386729,
			'y': - 0.9778345643155575,
			'z': - 0.19750225163924498
		},
		'letterOrthogVtr': {
			'x': 0.5791186352479673,
			'y': 0.12164834045105338,
			'z': - 0.8061161749859859
		},
		'shortNameVtr': {
			'x': 0.4959318208924682,
			'y': - 0.3016248689500161,
			'z': - 0.8142936002801241
		},
		'shortNameOrthogVtr': {
			'x': 0.30702190173500876,
			'y': 0.9380731273923038,
			'z': - 0.1604878796652307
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
		'letterVtr': {
			'x': 0.27384287298409965,
			'y': 0.961774443887866,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.7838377449997024,
			'y': 0.22317954215585561,
			'z': 0.5794732793467564
		},
		'shortNameVtr': {
			'x': - 0.7281434178787521,
			'y': 0.37828027239936823,
			'z': 0.5715865625723797
		},
		'shortNameOrthogVtr': {
			'x': - 0.3989971084735496,
			'y': - 0.9119886098335723,
			'z': 0.09527897440450935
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
		'letterVtr': {
			'x': - 0.5759279264825826,
			'y': 0.8146702445883878,
			'z': 0.06796628634675608
		},
		'letterOrthogVtr': {
			'x': - 0.7326254135558699,
			'y': - 0.47745818204882884,
			'z': - 0.48507080700318184
		},
		'shortNameVtr': {
			'x': - 0.37286818770251534,
			'y': 0.9086533432214448,
			'z': 0.18793194633146695
		},
		'shortNameOrthogVtr': {
			'x': - 0.8540505182305543,
			'y': - 0.25691053866193925,
			'z': - 0.4523214425986834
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
		'letterVtr': {
			'x': - 0.11296106055121458,
			'y': 0.9935994156596234,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.8376872114959951,
			'y': 0.09523559930634376,
			'z': 0.5377827780069067
		},
		'shortNameVtr': {
			'x': - 0.11296106055121458,
			'y': 0.9935994156596234,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.8376872114959951,
			'y': 0.09523559930634376,
			'z': 0.5377827780069067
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
		'letterVtr': {
			'x': - 0.2849607788473622,
			'y': 0.5914600379684096,
			'z': - 0.7543025772229023
		},
		'letterOrthogVtr': {
			'x': - 0.45631313359949405,
			'y': 0.6083342761155122,
			'z': 0.649390277573992
		},
		'shortNameVtr': {
			'x': - 0.5317325767375147,
			'y': 0.8469123135461444,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.08176055413686824,
			'y': - 0.0513332365480069,
			'z': 0.995329146871897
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
		'letterVtr': {
			'x': - 0.3206017999853318,
			'y': - 0.904737293449819,
			'z': - 0.2804726647772675
		},
		'letterOrthogVtr': {
			'x': - 0.9429353383343528,
			'y': 0.3329540060821067,
			'z': 0.0038180563322345457
		},
		'shortNameVtr': {
			'x': - 0.9472119091922632,
			'y': 0.32060817064502256,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.3077371695422945,
			'y': 0.9091855373028541,
			'z': 0.2804986510509767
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
		'letterVtr': {
			'x': - 0.8042382889092162,
			'y': 0.02948291168461541,
			'z': 0.5935752122275437
		},
		'letterOrthogVtr': {
			'x': 0.5528746054650981,
			'y': 0.403502905473319,
			'z': 0.7290508047498487
		},
		'shortNameVtr': {
			'x': - 0.8042382889092162,
			'y': 0.02948291168461541,
			'z': 0.5935752122275437
		},
		'shortNameOrthogVtr': {
			'x': 0.5528746054650981,
			'y': 0.403502905473319,
			'z': 0.7290508047498487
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
		'letterVtr': {
			'x': - 0.08354699103933677,
			'y': - 0.43119227822297607,
			'z': - 0.8983836148823913
		},
		'letterOrthogVtr': {
			'x': - 0.8196871757647091,
			'y': 0.5424164697086558,
			'z': - 0.184112213814495
		},
		'shortNameVtr': {
			'x': 0.16928016576572974,
			'y': 0.37176230548666667,
			'z': 0.9127633941485415
		},
		'shortNameOrthogVtr': {
			'x': 0.8063568634935646,
			'y': - 0.5847522514959305,
			'z': 0.08861948469304853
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
		'letterVtr': {
			'x': 0.9981480504114572,
			'y': - 0.017889462662780894,
			'z': 0.058141522042723534
		},
		'letterOrthogVtr': {
			'x': 0.03213827770145547,
			'y': 0.9665835072296955,
			'z': - 0.25432942153420907
		},
		'shortNameVtr': {
			'x': 0.9921645267301303,
			'y': - 0.09697710110510151,
			'z': 0.07877178276278438
		},
		'shortNameOrthogVtr': {
			'x': 0.11376269745476635,
			'y': 0.9618727312820924,
			'z': - 0.24871448989502518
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
		'letterVtr': {
			'x': - 0.23800108512427304,
			'y': 0.2931989039077347,
			'z': - 0.9259535011149164
		},
		'letterOrthogVtr': {
			'x': 0.9708946847355708,
			'y': 0.045499341489612544,
			'z': - 0.23514531906084846
		},
		'shortNameVtr': {
			'x': - 0.16943682146215489,
			'y': 0.2956650879886296,
			'z': - 0.9401453713535358
		},
		'shortNameOrthogVtr': {
			'x': 0.9851762121067058,
			'y': 0.02485846080032469,
			'z': - 0.16973475785979136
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
		'letterVtr': {
			'x': 0.9271976237373692,
			'y': 0.11017081274721988,
			'z': 0.3580041320353614
		},
		'letterOrthogVtr': {
			'x': 0.11616182920632413,
			'y': 0.8240731792482138,
			'z': - 0.5544455110100378
		},
		'shortNameVtr': {
			'x': 0.5445185648092955,
			'y': - 0.5299835192381228,
			'z': 0.6500899952421968
		},
		'shortNameOrthogVtr': {
			'x': 0.7594001162804815,
			'y': 0.6405869824415855,
			'z': - 0.1138410353061454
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
		'letterVtr': {
			'x': - 0.16247276891976134,
			'y': - 0.6043601422156779,
			'z': - 0.7799688569812204
		},
		'letterOrthogVtr': {
			'x': - 0.06544680177378584,
			'y': - 0.7821305147169282,
			'z': 0.6196681160800641
		},
		'shortNameVtr': {
			'x': - 0.15231013163338034,
			'y': - 0.9883327495341954,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.08650033702069458,
			'y': - 0.013330406914233206,
			'z': 0.9961626332817385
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
		'letterVtr': {
			'x': - 0.8411031492304589,
			'y': - 0.38230541517478217,
			'z': - 0.38260692869136803
		},
		'letterOrthogVtr': {
			'x': - 0.16488792042918787,
			'y': - 0.4924727764559397,
			'z': 0.8545657014801822
		},
		'shortNameVtr': {
			'x': - 0.48317329441089873,
			'y': 0.07352519481868801,
			'z': - 0.8724320107005434
		},
		'shortNameOrthogVtr': {
			'x': - 0.707944984809538,
			'y': - 0.6190968516710924,
			'z': 0.3399014367930276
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
		'letterVtr': {
			'x': 0.8600881989167606,
			'y': 0.23810137713107357,
			'z': 0.4511718345513262
		},
		'letterOrthogVtr': {
			'x': 0.4577297251542828,
			'y': - 0.7506612729259691,
			'z': - 0.47643588450005375
		},
		'shortNameVtr': {
			'x': 0.8569952124684818,
			'y': 0.24313660226655834,
			'z': 0.45436086808216153
		},
		'shortNameOrthogVtr': {
			'x': 0.46349478639116776,
			'y': - 0.7490455293911201,
			'z': - 0.47339558287692396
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
		'letterVtr': {
			'x': - 0.15895548622907013,
			'y': 0.880265883689959,
			'z': - 0.4470627779285766
		},
		'letterOrthogVtr': {
			'x': - 0.2616964624882664,
			'y': 0.39905615503892516,
			'z': 0.8787884538651365
		},
		'shortNameVtr': {
			'x': - 0.26033584424081635,
			'y': 0.9655181242231661,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.16117423269435494,
			'y': - 0.04345794127076618,
			'z': 0.9859686983144508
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
		'letterVtr': {
			'x': - 0.15701158872066945,
			'y': - 0.9106227776556161,
			'z': - 0.3822479794873763
		},
		'letterOrthogVtr': {
			'x': 0.9008615974420477,
			'y': 0.026553123736469647,
			'z': - 0.4332935654657217
		},
		'shortNameVtr': {
			'x': - 0.16559615743179407,
			'y': - 0.9108346051146938,
			'z': - 0.378098181388623
		},
		'shortNameOrthogVtr': {
			'x': 0.8993231729374326,
			'y': 0.017867111992530216,
			'z': - 0.43691943985910625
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
		'letterVtr': {
			'x': - 0.15430688708745213,
			'y': 0.6121748669225978,
			'z': - 0.7755200299835457
		},
		'letterOrthogVtr': {
			'x': 0.7176981611208544,
			'y': 0.6089052551626236,
			'z': 0.3378516534798734
		},
		'shortNameVtr': {
			'x': - 0.1191438418178094,
			'y': 0.6411245752269716,
			'z': - 0.7581319304691816
		},
		'shortNameOrthogVtr': {
			'x': 0.7243659371034563,
			'y': 0.5783450151046481,
			'z': 0.3752479615771902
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
		'letterVtr': {
			'x': - 0.655346331891495,
			'y': 0.73723913340871,
			'z': 0.16431568837800234
		},
		'letterOrthogVtr': {
			'x': 0.5571783977157634,
			'y': 0.3249701080237959,
			'z': 0.7641640282098452
		},
		'shortNameVtr': {
			'x': - 0.36165884406567694,
			'y': 0.8055667168728113,
			'z': 0.46932413657922817
		},
		'shortNameOrthogVtr': {
			'x': 0.7804674638406275,
			'y': - 0.013761380925720768,
			'z': 0.6250449282101215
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
		'letterVtr': {
			'x': - 0.8578761845106345,
			'y': - 0.5003351006588499,
			'z': 0.11710354007532929
		},
		'letterOrthogVtr': {
			'x': 0.15002096546250426,
			'y': - 0.4618305410325639,
			'z': - 0.8741889162482372
		},
		'shortNameVtr': {
			'x': - 0.848678238005498,
			'y': - 0.5242003366492151,
			'z': 0.07042198089185736
		},
		'shortNameOrthogVtr': {
			'x': 0.19545609830524485,
			'y': - 0.43455341287186083,
			'z': - 0.8791815768069238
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
		'letterVtr': {
			'x': 0.7476444762413726,
			'y': - 0.2906322236115131,
			'z': - 0.5971269946538935
		},
		'letterOrthogVtr': {
			'x': - 0.3622642157382735,
			'y': - 0.9320754432869223,
			'z': 0.0000775694616832745
		},
		'shortNameVtr': {
			'x': - 0.1338368626689531,
			'y': 0.929574524077875,
			'z': 0.3434805647723369
		},
		'shortNameOrthogVtr': {
			'x': 0.8199361676677243,
			'y': 0.2985346304288275,
			'z': - 0.48844831393412425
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
		'letterVtr': {
			'x': - 0.8628636010953354,
			'y': 0.3019692358497585,
			'z': 0.40531590951392804
		},
		'letterOrthogVtr': {
			'x': - 0.38761675259519424,
			'y': - 0.9099882181217933,
			'z': - 0.14722328615772534
		},
		'shortNameVtr': {
			'x': 0.6589143267019607,
			'y': 0.7522179937138579,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.6786842056910974,
			'y': 0.5945015277131438,
			'z': 0.43122579061575406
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
		'letterVtr': {
			'x': - 0.05986496181484586,
			'y': 0.9895194934491056,
			'z': - 0.1314053211674959
		},
		'letterOrthogVtr': {
			'x': - 0.9820264550935326,
			'y': - 0.08198793653523767,
			'z': - 0.17000594036422412
		},
		'shortNameVtr': {
			'x': - 0.664570213504141,
			'y': 0.7173692676171698,
			'z': - 0.20911184854394455
		},
		'shortNameOrthogVtr': {
			'x': - 0.7254696433895238,
			'y': - 0.686478101275988,
			'z': - 0.049412680445319296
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
		'letterVtr': {
			'x': 0.4511083850821378,
			'y': - 0.6020101043931876,
			'z': - 0.6588513179140565
		},
		'letterOrthogVtr': {
			'x': 0.6615061267688546,
			'y': - 0.27001332593979505,
			'z': 0.6996445154949749
		},
		'shortNameVtr': {
			'x': 0.7819174137965245,
			'y': - 0.6233820321454211,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.17232030886085667,
			'y': 0.2161439427206132,
			'z': 0.96103460248801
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
		'letterVtr': {
			'x': 0.549240022323332,
			'y': - 0.7589792697351831,
			'z': 0.34969396047188783
		},
		'letterOrthogVtr': {
			'x': 0.833531491720269,
			'y': 0.5274458151234351,
			'z': - 0.16439636376562206
		},
		'shortNameVtr': {
			'x': 0.48768910505032037,
			'y': - 0.7950457062143648,
			'z': 0.3606406270032813
		},
		'shortNameOrthogVtr': {
			'x': 0.8709757095501391,
			'y': 0.4713289136145572,
			'z': - 0.1387456974632115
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
		'letterVtr': {
			'x': - 0.011821741008766337,
			'y': 0.6003943205626682,
			'z': 0.7996167246097432
		},
		'letterOrthogVtr': {
			'x': - 0.045222805261476116,
			'y': - 0.799175389176893,
			'z': 0.5993943570123466
		},
		'shortNameVtr': {
			'x': 0.029094519132339014,
			'y': 0.9995766648719137,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.03658366620028259,
			'y': 0.0010648349582386626,
			'z': 0.9993300263145595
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
		'letterVtr': {
			'x': 0.35514295236645765,
			'y': - 0.1492359173025524,
			'z': 0.9228229106233232
		},
		'letterOrthogVtr': {
			'x': 0.79602208507243,
			'y': - 0.46930038314635897,
			'z': - 0.38223813317828725
		},
		'shortNameVtr': {
			'x': 0.8596007207773101,
			'y': - 0.49172019664332367,
			'z': - 0.1389166982481947
		},
		'shortNameOrthogVtr': {
			'x': - 0.144444720837252,
			'y': 0.026934306144850685,
			'z': - 0.9891462307337292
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
		'letterVtr': {
			'x': - 0.18674570737956675,
			'y': 0.5569438811641918,
			'z': - 0.8092833582924289
		},
		'letterOrthogVtr': {
			'x': - 0.9022941331332708,
			'y': 0.22859534992991493,
			'z': 0.3655262826442164
		},
		'shortNameVtr': {
			'x': - 0.2316987153712954,
			'y': 0.5676931883260303,
			'z': - 0.7899621188535041
		},
		'shortNameOrthogVtr': {
			'x': - 0.891809602553542,
			'y': 0.2004164781250276,
			'z': 0.4055969281062837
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
		'letterVtr': {
			'x': - 0.3830737098148625,
			'y': - 0.24082285610811938,
			'z': - 0.8917728885902544
		},
		'letterOrthogVtr': {
			'x': - 0.03923372854283888,
			'y': - 0.9603039330869931,
			'z': 0.2761830382957621
		},
		'shortNameVtr': {
			'x': - 0.25823391720316374,
			'y': 0.4641931133533386,
			'z': - 0.8472543877261682
		},
		'shortNameOrthogVtr': {
			'x': - 0.28565713121258546,
			'y': - 0.8744735819004226,
			'z': - 0.3920407605666033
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
		'letterVtr': {
			'x': 0.10118858730677005,
			'y': - 0.6349913252351087,
			'z': 0.765863490887913
		},
		'letterOrthogVtr': {
			'x': 0.789254901721917,
			'y': - 0.41742279942285326,
			'z': - 0.4503719647468244
		},
		'shortNameVtr': {
			'x': - 0.7316317294553623,
			'y': 0.6817000898152762,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.3128537079009434,
			'y': - 0.33576891480257026,
			'z': 0.8884716052327926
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
		'letterVtr': {
			'x': 0.9448760499135667,
			'y': 0.3274282368699056,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.2641568528470538,
			'y': 0.7622906505002905,
			'z': 0.5908757240349141
		},
		'shortNameVtr': {
			'x': 0.9798424503108923,
			'y': 0.151678066655375,
			'z': - 0.13000975603559067
		},
		'shortNameOrthogVtr': {
			'x': - 0.0497831816487382,
			'y': 0.8156531433370305,
			'z': 0.5763953370641977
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
		'letterVtr': {
			'x': - 0.925664575928858,
			'y': - 0.13515111855926126,
			'z': - 0.35338260854579084
		},
		'letterOrthogVtr': {
			'x': - 0.3738415864090545,
			'y': 0.4704118360187199,
			'z': 0.7993467162656377
		},
		'shortNameVtr': {
			'x': - 0.925664575928858,
			'y': - 0.13515111855926126,
			'z': - 0.35338260854579084
		},
		'shortNameOrthogVtr': {
			'x': - 0.3738415864090545,
			'y': 0.4704118360187199,
			'z': 0.7993467162656377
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
		'letterVtr': {
			'x': - 0.4391417462908848,
			'y': 0.8617027636236745,
			'z': 0.2542102944963353
		},
		'letterOrthogVtr': {
			'x': 0.7385724427007345,
			'y': 0.18515187336924624,
			'z': 0.6482511324100627
		},
		'shortNameVtr': {
			'x': - 0.4935134883583381,
			'y': 0.8453129720257704,
			'z': 0.20467148343954422
		},
		'shortNameOrthogVtr': {
			'x': 0.7034054046285985,
			'y': 0.24951723061500009,
			'z': 0.6655538959133953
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
		'letterVtr': {
			'x': 0.6383952141705413,
			'y': - 0.1349729408375337,
			'z': 0.7577821954663596
		},
		'letterOrthogVtr': {
			'x': 0.7075916929264127,
			'y': - 0.28455197669096116,
			'z': - 0.6467953066177892
		},
		'shortNameVtr': {
			'x': 0.4771669476014706,
			'y': - 0.0728018941593076,
			'z': 0.8757919777684152
		},
		'shortNameOrthogVtr': {
			'x': 0.8249522152773537,
			'y': - 0.30641051940800373,
			'z': - 0.4749383497940588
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
		'letterVtr': {
			'x': - 0.7439800252906387,
			'y': - 0.2690781106926508,
			'z': - 0.6116295384582189
		},
		'letterOrthogVtr': {
			'x': - 0.6677934605484716,
			'y': 0.3314076471498028,
			'z': 0.6664989613340208
		},
		'shortNameVtr': {
			'x': 0.4578970118633604,
			'y': - 0.3886913035605011,
			'z': - 0.7995307355336905
		},
		'shortNameOrthogVtr': {
			'x': - 0.8886983236787209,
			'y': - 0.17650248944344402,
			'z': - 0.4231573710936614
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
		'letterVtr': {
			'x': - 0.4944645500162715,
			'y': 0.4117200775888592,
			'z': 0.7655007423167072
		},
		'letterOrthogVtr': {
			'x': - 0.018483522768612815,
			'y': - 0.8854794648544393,
			'z': 0.464310754459939
		},
		'shortNameVtr': {
			'x': - 0.24062795373952842,
			'y': 0.9706174261155253,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.4323598266673941,
			'y': - 0.1071872991055998,
			'z': 0.8953076919107685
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
		'letterVtr': {
			'x': - 0.5314493237031672,
			'y': - 0.29025745211364057,
			'z': - 0.7958091654586191
		},
		'letterOrthogVtr': {
			'x': 0.5404350476661919,
			'y': - 0.8396073545319056,
			'z': - 0.05467585820063556
		},
		'shortNameVtr': {
			'x': 0.5755912388654469,
			'y': - 0.8177375653235822,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.4931563141153653,
			'y': 0.34712414573208145,
			'z': 0.7976851993724843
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
		'letterVtr': {
			'x': 0.5702601723695258,
			'y': - 0.765517147090188,
			'z': 0.2979711954534836
		},
		'letterOrthogVtr': {
			'x': 0.5440047298933423,
			'y': 0.623720315719551,
			'z': 0.5612769562456447
		},
		'shortNameVtr': {
			'x': 0.5744065316353658,
			'y': - 0.76072164154171,
			'z': 0.30225770545135094
		},
		'shortNameOrthogVtr': {
			'x': 0.5396248203630734,
			'y': 0.629560258291836,
			'z': 0.5589802630036573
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
		'letterVtr': {
			'x': 0.7053950372698711,
			'y': 0.32132647599264597,
			'z': - 0.6317967530948418
		},
		'letterOrthogVtr': {
			'x': - 0.6157049084659065,
			'y': 0.7193802580565983,
			'z': - 0.32155794191624554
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
		'letterVtr': {
			'x': 0.1260300436723287,
			'y': - 0.9259163662624661,
			'z': - 0.3560832919125264
		},
		'letterOrthogVtr': {
			'x': 0.4450250103983271,
			'y': - 0.26803124138315393,
			'z': 0.8544659114104985
		},
		'shortNameVtr': {
			'x': 0.287519060714302,
			'y': - 0.9577749160037371,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.36230321764241313,
			'y': 0.10876154625656274,
			'z': 0.925692878087455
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
		'letterVtr': {
			'x': - 0.6343155867960335,
			'y': - 0.46117389698254607,
			'z': - 0.6204533609301631
		},
		'letterOrthogVtr': {
			'x': - 0.7456338332913606,
			'y': 0.5768999624906538,
			'z': 0.3334915590078908
		},
		'shortNameVtr': {
			'x': - 0.6343155867960335,
			'y': - 0.46117389698254607,
			'z': - 0.6204533609301631
		},
		'shortNameOrthogVtr': {
			'x': - 0.7456338332913606,
			'y': 0.5768999624906538,
			'z': 0.3334915590078908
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
		'letterVtr': {
			'x': - 0.8063403832866022,
			'y': - 0.12384729602936473,
			'z': - 0.5783398944802531
		},
		'letterOrthogVtr': {
			'x': 0.33160270887824406,
			'y': - 0.9043537984285193,
			'z': - 0.2686705244951885
		},
		'shortNameVtr': {
			'x': - 0.781380573315456,
			'y': - 0.18631644674419848,
			'z': - 0.5955926303421037
		},
		'shortNameOrthogVtr': {
			'x': 0.38676810868966893,
			'y': - 0.8935771523145009,
			'z': - 0.2278822129129965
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
		'letterVtr': {
			'x': 0.18399705720503937,
			'y': 0.07022469024675936,
			'z': - 0.9804150018332196
		},
		'letterOrthogVtr': {
			'x': 0.6741723936301356,
			'y': - 0.7348689095597666,
			'z': 0.07388686912742368
		},
		'shortNameVtr': {
			'x': 0.6860933410670835,
			'y': - 0.7275135238216583,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.13281287865454783,
			'y': - 0.12525132340381537,
			'z': 0.9831952223485859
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
		'letterVtr': {
			'x': 0.7827476767410736,
			'y': - 0.3209897885051483,
			'z': - 0.5331712953937712
		},
		'letterOrthogVtr': {
			'x': - 0.48268359323235055,
			'y': 0.22766073839898956,
			'z': - 0.8456873754620755
		},
		'shortNameVtr': {
			'x': 0.8614246565724228,
			'y': - 0.37672253826964897,
			'z': 0.3406283755190637
		},
		'shortNameOrthogVtr': {
			'x': 0.3219082752405175,
			'y': - 0.11377163659113787,
			'z': - 0.9399101430663728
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
		'letterVtr': {
			'x': - 0.4839942492162931,
			'y': - 0.6250469972356809,
			'z': 0.6124261734872338
		},
		'letterOrthogVtr': {
			'x': - 0.620945598201522,
			'y': 0.7384402030109012,
			'z': 0.2629308476603172
		},
		'shortNameVtr': {
			'x': - 0.12261447441789292,
			'y': - 0.9045296225617537,
			'z': 0.4084015824792006
		},
		'shortNameOrthogVtr': {
			'x': - 0.7776821714965009,
			'y': 0.34322564601791317,
			'z': 0.5266940250772484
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
		'letterVtr': {
			'x': - 0.10158341449061947,
			'y': - 0.9635474681925503,
			'z': 0.247501689772319
		},
		'letterOrthogVtr': {
			'x': - 0.3700777742543996,
			'y': 0.2675346405890496,
			'z': 0.889644680244758
		},
		'shortNameVtr': {
			'x': 0.3043287044150362,
			'y': 0.6068810381932127,
			'z': - 0.734220297424822
		},
		'shortNameOrthogVtr': {
			'x': 0.23379646867677215,
			'y': - 0.7947917418147437,
			'z': - 0.5600404435193561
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
		'letterVtr': {
			'x': - 0.5158578191442569,
			'y': - 0.5582575659084266,
			'z': - 0.649799354057643
		},
		'letterOrthogVtr': {
			'x': - 0.8563820153650066,
			'y': 0.31623809212536014,
			'z': 0.40817069082466234
		},
		'shortNameVtr': {
			'x': - 0.9995748773255911,
			'y': - 0.02915586766895597,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.018695198111512382,
			'y': 0.6409430366152357,
			'z': 0.7673607452704447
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
		'letterVtr': {
			'x': - 0.7195649791426646,
			'y': - 0.643841516300608,
			'z': - 0.26018136497287936
		},
		'letterOrthogVtr': {
			'x': - 0.45022522615634575,
			'y': 0.7177975100846608,
			'z': - 0.5310969593668644
		},
		'shortNameVtr': {
			'x': - 0.8467092790619156,
			'y': - 0.09788591444494438,
			'z': - 0.5229739424710644
		},
		'shortNameOrthogVtr': {
			'x': 0.05966498325288437,
			'y': 0.9592619617962979,
			'z': - 0.2761459368235414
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
		'letterVtr': {
			'x': - 0.3353307522759115,
			'y': - 0.845215918459687,
			'z': - 0.41612899173263485
		},
		'letterOrthogVtr': {
			'x': 0.8511289751147911,
			'y': - 0.46116225260048394,
			'z': 0.25081635611836267
		},
		'shortNameVtr': {
			'x': 0.8406974404436288,
			'y': - 0.486284706987077,
			'z': 0.23823307365272386
		},
		'shortNameOrthogVtr': {
			'x': 0.36068692703425564,
			'y': 0.8310160983950297,
			'z': 0.4234585987731132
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
		'letterVtr': {
			'x': 0.5198372274525525,
			'y': - 0.04806777439053257,
			'z': - 0.8529119216071399
		},
		'letterOrthogVtr': {
			'x': 0.7729153564762646,
			'y': 0.4516862568457536,
			'z': 0.4456247043194983
		},
		'shortNameVtr': {
			'x': 0.9231541745302493,
			'y': 0.38378791434190423,
			'z': 0.022208260905914084
		},
		'shortNameOrthogVtr': {
			'x': - 0.12415821104446649,
			'y': 0.2429769996589769,
			'z': 0.962053489296182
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
		'letterVtr': {
			'x': - 0.8379703463419926,
			'y': - 0.2101286552412161,
			'z': - 0.5036384088788294
		},
		'letterOrthogVtr': {
			'x': 0.09949329149028394,
			'y': 0.848600457344641,
			'z': - 0.5195944079211163
		},
		'shortNameVtr': {
			'x': - 0.8379703463419926,
			'y': - 0.2101286552412161,
			'z': - 0.5036384088788294
		},
		'shortNameOrthogVtr': {
			'x': 0.09949329149028394,
			'y': 0.848600457344641,
			'z': - 0.5195944079211163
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
		'letterVtr': {
			'x': 0.386744872223013,
			'y': - 0.8605451466889331,
			'z': - 0.3314972915716333
		},
		'letterOrthogVtr': {
			'x': - 0.7759154143958759,
			'y': - 0.10938198152627773,
			'z': - 0.6212816203786025
		},
		'shortNameVtr': {
			'x': 0.3522871929225704,
			'y': - 0.8645193884809831,
			'z': - 0.35846891168301154
		},
		'shortNameOrthogVtr': {
			'x': - 0.792155325798327,
			'y': - 0.07147443118317887,
			'z': - 0.6061199101633169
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
		'letterVtr': {
			'x': 0.46597968184364613,
			'y': - 0.18357869235902494,
			'z': - 0.8655413333981483
		},
		'letterOrthogVtr': {
			'x': - 0.8062725330177486,
			'y': - 0.4909865903752362,
			'z': - 0.3299344943664478
		},
		'shortNameVtr': {
			'x': 0.46597968184364613,
			'y': - 0.18357869235902494,
			'z': - 0.8655413333981483
		},
		'shortNameOrthogVtr': {
			'x': - 0.8062725330177486,
			'y': - 0.4909865903752362,
			'z': - 0.3299344943664478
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
		'letterVtr': {
			'x': 0.2940975915388512,
			'y': - 0.1156326351514825,
			'z': 0.9487548157131912
		},
		'letterOrthogVtr': {
			'x': - 0.8808427578224632,
			'y': - 0.4180808615718814,
			'z': 0.22209103804303099
		},
		'shortNameVtr': {
			'x': 0.9246900499441464,
			'y': 0.3807207789631294,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.0855901214599406,
			'y': - 0.20788025781798136,
			'z': 0.9744024474096944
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
		'letterVtr': {
			'x': - 0.1565809372513491,
			'y': - 0.9764422613417347,
			'z': - 0.14846858373180663
		},
		'letterOrthogVtr': {
			'x': 0.9440142724668199,
			'y': - 0.19215568623497642,
			'z': 0.2681664513441348
		},
		'shortNameVtr': {
			'x': - 0.18953735288236373,
			'y': - 0.9691156998214546,
			'z': - 0.15776676526416644
		},
		'shortNameOrthogVtr': {
			'x': 0.9379531589551349,
			'y': - 0.22622567901581722,
			'z': 0.2628037552241522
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
		'letterVtr': {
			'x': - 0.6354135339978237,
			'y': 0.7714573122383173,
			'z': 0.03321530078785201
		},
		'letterOrthogVtr': {
			'x': 0.6407260960853391,
			'y': 0.5507668873333226,
			'z': - 0.5349073804056208
		},
		'shortNameVtr': {
			'x': - 0.7861436080174897,
			'y': - 0.32676063520084664,
			'z': 0.5246005288373076
		},
		'shortNameOrthogVtr': {
			'x': - 0.44301074136594787,
			'y': 0.8897853876480245,
			'z': - 0.10965147952694618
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
		'letterVtr': {
			'x': 0.15302340258358463,
			'y': 0.7478529766939253,
			'z': 0.6459874329364138
		},
		'letterOrthogVtr': {
			'x': 0.3822295933079006,
			'y': 0.5580189485471038,
			'z': - 0.7365564411924331
		},
		'shortNameVtr': {
			'x': 0.39842285227926927,
			'y': 0.8930361401745204,
			'z': - 0.20915468707118592
		},
		'shortNameOrthogVtr': {
			'x': 0.10380199670638487,
			'y': - 0.2704730560144093,
			'z': - 0.9571151819138561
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
		'letterVtr': {
			'x': - 0.675648709276313,
			'y': 0.7354731227213192,
			'z': - 0.050775066792702696
		},
		'letterOrthogVtr': {
			'x': - 0.4915118271876239,
			'y': - 0.39805699865106947,
			'z': 0.7745752058771218
		},
		'shortNameVtr': {
			'x': - 0.7063523634080109,
			'y': 0.7078603949282071,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.44626381583092967,
			'y': - 0.44531309178220774,
			'z': 0.7762376291879887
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
		'letterVtr': {
			'x': 0.8017870406301297,
			'y': - 0.5454546842359017,
			'z': 0.24416537207943992
		},
		'letterOrthogVtr': {
			'x': - 0.14465156269090376,
			'y': 0.21928512511956857,
			'z': 0.9648782095748534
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
		'letterVtr': {
			'x': 0.7399640485139226,
			'y': 0.6726464204222642,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.02573601530558979,
			'y': 0.028311644126769463,
			'z': 0.999267786092912
		},
		'shortNameVtr': {
			'x': 0.7399640485139226,
			'y': 0.6726464204222642,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.02573601530558979,
			'y': 0.028311644126769463,
			'z': 0.999267786092912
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
		'letterVtr': {
			'x': - 0.6144757429521626,
			'y': - 0.4294721676554049,
			'z': 0.6617954506739643
		},
		'letterOrthogVtr': {
			'x': - 0.045656923322207416,
			'y': 0.8567980973000269,
			'z': 0.5136267767706466
		},
		'shortNameVtr': {
			'x': - 0.6139962544858943,
			'y': - 0.28914546581658507,
			'z': 0.7344409432180392
		},
		'shortNameOrthogVtr': {
			'x': 0.051706796469661725,
			'y': 0.9137528232105709,
			'z': 0.4029667297352926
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
		'letterVtr': {
			'x': 0.15588098506443734,
			'y': - 0.2607583889561852,
			'z': 0.9527361550210612
		},
		'letterOrthogVtr': {
			'x': 0.8249041429785237,
			'y': 0.5649309125167277,
			'z': 0.019652454805567696
		},
		'shortNameVtr': {
			'x': 0.6169415838498798,
			'y': 0.1274515621717582,
			'z': 0.7766203586159587
		},
		'shortNameOrthogVtr': {
			'x': 0.5693406789652341,
			'y': 0.6090139346747216,
			'z': - 0.5522256953885977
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
		'letterVtr': {
			'x': - 0.740482751521212,
			'y': 0.13094984461405787,
			'z': 0.6591945334232747
		},
		'letterOrthogVtr': {
			'x': 0.5518507698544007,
			'y': - 0.4413552616601393,
			'z': 0.7075777418884904
		},
		'shortNameVtr': {
			'x': - 0.37980648135753614,
			'y': 0.4028967486188602,
			'z': - 0.8327191883649364
		},
		'shortNameOrthogVtr': {
			'x': - 0.8417844226452087,
			'y': 0.22274770201258406,
			'z': 0.4917137856924349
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
		'letterVtr': {
			'x': 0.9814997152139459,
			'y': - 0.1643115779239394,
			'z': 0.09828537223355156
		},
		'letterOrthogVtr': {
			'x': 0.055493070780365,
			'y': 0.7354347658733458,
			'z': 0.6753193498191666
		},
		'shortNameVtr': {
			'x': 0.9754253068250809,
			'y': - 0.21411238629924564,
			'z': 0.051974578771156035
		},
		'shortNameOrthogVtr': {
			'x': 0.12233823063494292,
			'y': 0.7225084605236679,
			'z': 0.6804519687654895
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
		'letterVtr': {
			'x': - 0.31319565028434443,
			'y': - 0.8295240521388959,
			'z': 0.46238331670382854
		},
		'letterOrthogVtr': {
			'x': - 0.9496701734709645,
			'y': 0.27052652120040177,
			'z': - 0.15793024709293976
		},
		'shortNameVtr': {
			'x': - 0.5997592392446615,
			'y': 0.6964296654665645,
			'z': - 0.3940489512722932
		},
		'shortNameOrthogVtr': {
			'x': 0.8001586146996544,
			'y': 0.525623889114502,
			'z': - 0.28890434145937627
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
		'letterVtr': {
			'x': - 0.07279353370131195,
			'y': - 0.7638322514910539,
			'z': 0.6412966497911741
		},
		'letterOrthogVtr': {
			'x': - 0.17650339615451546,
			'y': 0.6427194170274025,
			'z': 0.7454919866248588
		},
		'shortNameVtr': {
			'x': 0.059920421576281135,
			'y': - 0.998203157217067,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.18127848874293545,
			'y': - 0.010881836417419523,
			'z': 0.9833715956622207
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
		'letterVtr': {
			'x': 0.8023099382669783,
			'y': 0.3032808817108677,
			'z': 0.5141200927280669
		},
		'letterOrthogVtr': {
			'x': - 0.026050164169528378,
			'y': 0.8782755811459432,
			'z': - 0.47744464863426456
		},
		'shortNameVtr': {
			'x': - 0.5268732839832033,
			'y': - 0.8499438467479806,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.6056272704559932,
			'y': - 0.37542342364829984,
			'z': 0.7016215947761388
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
		'letterVtr': {
			'x': 0.4234772362376737,
			'y': - 0.8388518264840464,
			'z': 0.34204479764042695
		},
		'letterOrthogVtr': {
			'x': - 0.735061744793399,
			'y': - 0.5388616513058849,
			'z': - 0.4114758220031627
		},
		'shortNameVtr': {
			'x': 0.5123448037644087,
			'y': - 0.7646250662136794,
			'z': 0.3909620316262644
		},
		'shortNameOrthogVtr': {
			'x': - 0.6761298250527219,
			'y': - 0.6398380843318507,
			'z': - 0.36531587087440237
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
		'letterVtr': {
			'x': - 0.6014854178293041,
			'y': 0.7728158382584007,
			'z': - 0.20241287576553202
		},
		'letterOrthogVtr': {
			'x': - 0.7987961628623734,
			'y': - 0.5855472475437766,
			'z': 0.13805473947045682
		},
		'shortNameVtr': {
			'x': - 0.959498918723982,
			'y': 0.27014451032152204,
			'z': - 0.07989848878830237
		},
		'shortNameOrthogVtr': {
			'x': - 0.2814637501214915,
			'y': - 0.9311991422420194,
			'z': 0.23161674131045434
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
		'letterVtr': {
			'x': 0.8972775148858549,
			'y': 0.3443230935720982,
			'z': 0.27628729343421565
		},
		'letterOrthogVtr': {
			'x': - 0.34222750225539156,
			'y': 0.9378631238333697,
			'z': - 0.057385517803270635
		},
		'shortNameVtr': {
			'x': - 0.16091134038613786,
			'y': - 0.9827750062808768,
			'z': - 0.09088909486158969
		},
		'shortNameOrthogVtr': {
			'x': 0.9467492500946785,
			'y': - 0.1797189996721798,
			'z': 0.2671459125683844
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
		'letterVtr': {
			'x': - 0.9984378649649368,
			'y': 0.04866958600732051,
			'z': 0.02744268941147994
		},
		'letterOrthogVtr': {
			'x': 0.043400815306275084,
			'y': 0.9848886720383881,
			'z': - 0.16766237777513232
		},
		'shortNameVtr': {
			'x': 0.9783158848035483,
			'y': - 0.20711839498473053,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.20410739943970999,
			'y': - 0.9640935615232646,
			'z': 0.1698934198941976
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
		'letterVtr': {
			'x': 0.3650788754495338,
			'y': - 0.9272884167648906,
			'z': - 0.08278651360074235
		},
		'letterOrthogVtr': {
			'x': - 0.7962481113455415,
			'y': - 0.3570858360700409,
			'z': 0.4883427596031476
		},
		'shortNameVtr': {
			'x': 0.4199805102036861,
			'y': - 0.8999849948269499,
			'z': - 0.11680488061458147
		},
		'shortNameOrthogVtr': {
			'x': - 0.7687067133633543,
			'y': - 0.4211901129828585,
			'z': 0.4813407083922957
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
		'letterVtr': {
			'x': 0.7033792512638293,
			'y': - 0.6596415605877315,
			'z': 0.26482190324238053
		},
		'letterOrthogVtr': {
			'x': 0.6136496561283569,
			'y': 0.3754892870205312,
			'z': - 0.6945803732228273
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
		'letterVtr': {
			'x': 0.8269572323636957,
			'y': - 0.266436504140426,
			'z': - 0.4951296043490079
		},
		'letterOrthogVtr': {
			'x': 0.21174130839122265,
			'y': - 0.6681993779433464,
			'z': 0.7132147009399749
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
		'letterVtr': {
			'x': 0.8473872571644737,
			'y': - 0.40509692390191443,
			'z': 0.3432656677276018
		},
		'letterOrthogVtr': {
			'x': 0.16759144937703532,
			'y': 0.8174883311890021,
			'z': 0.551022626092182
		},
		'shortNameVtr': {
			'x': 0.8451680200560815,
			'y': - 0.41554873491573097,
			'z': 0.33616999685340543
		},
		'shortNameOrthogVtr': {
			'x': 0.17844628150653238,
			'y': 0.8122253002061122,
			'z': 0.5553800377413493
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
		'letterVtr': {
			'x': - 0.41968603771681007,
			'y': - 0.5307067205195766,
			'z': - 0.7363518225284164
		},
		'letterOrthogVtr': {
			'x': 0.9076659881738154,
			'y': - 0.24318152106033708,
			'z': - 0.34206023113953476
		},
		'shortNameVtr': {
			'x': 0.9999953856987365,
			'y': 0.0030378580011771617,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.0017733931374437797,
			'y': 0.5837616352661655,
			'z': 0.8119231541643287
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
		'letterVtr': {
			'x': 0.7947186900527397,
			'y': - 0.06728981475602933,
			'z': 0.6032365079394294
		},
		'letterOrthogVtr': {
			'x': 0.15184727586044108,
			'y': 0.9842747131202487,
			'z': - 0.09025349813617049
		},
		'shortNameVtr': {
			'x': 0.8090929496627259,
			'y': 0.12104767879304038,
			'z': 0.5750791756487853
		},
		'shortNameOrthogVtr': {
			'x': - 0.0019975763936891794,
			'y': 0.9791180161332265,
			'z': - 0.20328285754555478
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
		'letterVtr': {
			'x': - 0.6059446849139589,
			'y': 0.7314430443178744,
			'z': - 0.31276526620378314
		},
		'letterOrthogVtr': {
			'x': - 0.5150241526021662,
			'y': - 0.6603511896544486,
			'z': - 0.5465221208316964
		},
		'shortNameVtr': {
			'x': - 0.5841437367073431,
			'y': 0.7581071705375023,
			'z': - 0.2899131125789319
		},
		'shortNameOrthogVtr': {
			'x': - 0.5396248083665524,
			'y': - 0.6295602741109603,
			'z': - 0.5589802567682458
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
		'letterVtr': {
			'x': 0.8963445117983609,
			'y': 0.2531853534732536,
			'z': - 0.36395561948619737
		},
		'letterOrthogVtr': {
			'x': 0.44311419815619646,
			'y': - 0.48435449108309847,
			'z': 0.7543543824755206
		},
		'shortNameVtr': {
			'x': 0.8974034965998071,
			'y': 0.2520242716660289,
			'z': - 0.362147388202162
		},
		'shortNameOrthogVtr': {
			'x': 0.44096557771450895,
			'y': - 0.48495965062771074,
			'z': 0.7552241366203531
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
		'letterVtr': {
			'x': 0.736979205413809,
			'y': 0.05211047921771382,
			'z': - 0.6739036642898826
		},
		'letterOrthogVtr': {
			'x': - 0.6510169967275914,
			'y': - 0.21339114768015033,
			'z': - 0.7284511569511957
		},
		'shortNameVtr': {
			'x': - 0.9830824522335415,
			'y': - 0.18316356654773552,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.022591399936011558,
			'y': 0.12125341991904716,
			'z': 0.9923644677268865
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
		'letterVtr': {
			'x': - 0.5382428219795508,
			'y': 0.5608486439225728,
			'z': - 0.6290814440099953
		},
		'letterOrthogVtr': {
			'x': 0.3934961231815985,
			'y': 0.8273089647728382,
			'z': 0.4008998351802446
		},
		'shortNameVtr': {
			'x': 0.04257524213155571,
			'y': 0.9990932632929916,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.6653810059874699,
			'y': - 0.028354467476122924,
			'z': 0.7459652411776623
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
		'letterVtr': {
			'x': - 0.13586228302717138,
			'y': - 0.9907277325535229,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.2809280886477413,
			'y': 0.03852474321251501,
			'z': 0.9589552925810132
		},
		'shortNameVtr': {
			'x': - 0.13586228302717138,
			'y': - 0.9907277325535229,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.2809280886477413,
			'y': 0.03852474321251501,
			'z': 0.9589552925810132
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
		'letterVtr': {
			'x': - 0.28479831102243774,
			'y': 0.5857564095898584,
			'z': - 0.758801259002095
		},
		'letterOrthogVtr': {
			'x': - 0.4063423155369422,
			'y': - 0.7907152563409551,
			'z': - 0.45788132304532125
		},
		'shortNameVtr': {
			'x': - 0.20076697568811286,
			'y': - 0.979639026107601,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.45378053817920166,
			'y': - 0.09299766939496744,
			'z': 0.8862475143304487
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
		'letterVtr': {
			'x': 0.6719427261295295,
			'y': - 0.7331106134397216,
			'z': 0.10507997555981326
		},
		'letterOrthogVtr': {
			'x': - 0.44421309321421365,
			'y': - 0.2854244565249251,
			'z': 0.8492394288035098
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
		'letterVtr': {
			'x': - 0.13965667749757543,
			'y': - 0.9448613470756506,
			'z': 0.2961976489317986
		},
		'letterOrthogVtr': {
			'x': - 0.9104921368932759,
			'y': 0.004952630865591334,
			'z': - 0.4134967232071194
		},
		'shortNameVtr': {
			'x': - 0.6819263054852197,
			'y': - 0.7307904318464872,
			'z': - 0.030362124578223727
		},
		'shortNameOrthogVtr': {
			'x': - 0.6192547398295991,
			'y': 0.5989431011972078,
			'z': - 0.5077309609693372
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
		'letterVtr': {
			'x': - 0.13572714115814033,
			'y': - 0.4692026942330163,
			'z': 0.8725978311212541
		},
		'letterOrthogVtr': {
			'x': 0.8607456953833685,
			'y': - 0.4919809284220341,
			'z': - 0.13065838644340633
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
		'letterVtr': {
			'x': - 0.33957283001998007,
			'y': - 0.9401697254396704,
			'z': 0.02777013645837631
		},
		'letterOrthogVtr': {
			'x': - 0.9393064110118939,
			'y': 0.3374295108193497,
			'z': - 0.06200638241479463
		},
		'shortNameVtr': {
			'x': 0.5080615823957668,
			'y': - 0.8588270716247765,
			'z': 0.0654941946886956
		},
		'shortNameOrthogVtr': {
			'x': - 0.8599300373573031,
			'y': - 0.5100919999857887,
			'z': - 0.01806882401170122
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
		'letterVtr': {
			'x': 0.3636387586405362,
			'y': 0.009696264417329487,
			'z': - 0.9314895789383362
		},
		'letterOrthogVtr': {
			'x': 0.7197590901199453,
			'y': - 0.6377162920641396,
			'z': 0.2743442782812743
		},
		'shortNameVtr': {
			'x': 0.7931728563693015,
			'y': - 0.6089965680682967,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.1454754773660679,
			'y': - 0.18947101833452612,
			'z': 0.9710497508863243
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
		'letterVtr': {
			'x': - 0.512077845300943,
			'y': 0.7964277680045023,
			'z': - 0.3216816605019786
		},
		'letterOrthogVtr': {
			'x': - 0.8583314275558724,
			'y': - 0.48855862207966827,
			'z': 0.15677255264080578
		},
		'shortNameVtr': {
			'x': - 0.7017057473325073,
			'y': 0.6572100714912187,
			'z': - 0.27510719018418006
		},
		'shortNameOrthogVtr': {
			'x': - 0.7117342224023555,
			'y': - 0.6641247162901894,
			'z': 0.22885095121888796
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
		'letterVtr': {
			'x': 0.22591631430024434,
			'y': 0.45837895471401396,
			'z': - 0.8595641644509625
		},
		'letterOrthogVtr': {
			'x': - 0.9727173005167695,
			'y': 0.05836429057675972,
			'z': - 0.22453209761822512
		},
		'shortNameVtr': {
			'x': - 0.9982354919986164,
			'y': - 0.05937931049010622,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.027258582243370445,
			'y': - 0.4582485723108802,
			'z': 0.888405997092051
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
		'letterVtr': {
			'x': - 0.30496832232055304,
			'y': - 0.9080627823180405,
			'z': - 0.2870824023687387
		},
		'letterOrthogVtr': {
			'x': - 0.9153820362126526,
			'y': 0.19630602584306023,
			'z': 0.3514821076482872
		},
		'shortNameVtr': {
			'x': - 0.28710201652862816,
			'y': - 0.9117100169089435,
			'z': - 0.2938660871435994
		},
		'shortNameOrthogVtr': {
			'x': - 0.9211418902346317,
			'y': 0.17860268049884173,
			'z': 0.345830450616482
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
		'letterVtr': {
			'x': - 0.8825421325486847,
			'y': 0.4201510173348193,
			'z': - 0.2111693796669783
		},
		'letterOrthogVtr': {
			'x': 0.40603015645359375,
			'y': 0.4543663230530578,
			'z': - 0.7929002185177622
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
		'letterVtr': {
			'x': 0.8856414479242466,
			'y': - 0.44552143275067707,
			'z': - 0.13095754532835396
		},
		'letterOrthogVtr': {
			'x': 0.1376491236406881,
			'y': 0.5212045714492698,
			'z': - 0.8422579850979944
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
		'letterVtr': {
			'x': - 0.6158638378450145,
			'y': - 0.7281225014459133,
			'z': 0.3009142006003631
		},
		'letterOrthogVtr': {
			'x': - 0.3010737836402949,
			'y': 0.5704602244973768,
			'z': 0.7641529356555005
		},
		'shortNameVtr': {
			'x': - 0.46272028593992076,
			'y': - 0.8865043355673327,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.5057901016630826,
			'y': 0.26400247700689017,
			'z': 0.8212667442395772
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
		'letterVtr': {
			'x': 0.5345444061589498,
			'y': - 0.1746011246174931,
			'z': - 0.8269079302597612
		},
		'letterOrthogVtr': {
			'x': 0.28096260675017093,
			'y': - 0.8860632732582683,
			'z': 0.3687165434191848
		},
		'shortNameVtr': {
			'x': 0.47429970714328074,
			'y': - 0.8803634407469441,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.3737880366617874,
			'y': - 0.20137996208921177,
			'z': 0.9053886538484308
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
		'letterVtr': {
			'x': 0.3078107844250085,
			'y': 0.5315313121731058,
			'z': 0.7891305248000466
		},
		'letterOrthogVtr': {
			'x': - 0.8609329571851473,
			'y': 0.5086728972522563,
			'z': - 0.006806381816551549
		},
		'shortNameVtr': {
			'x': 0.16797833000838536,
			'y': 0.6051965788032393,
			'z': 0.7781519014000083
		},
		'shortNameOrthogVtr': {
			'x': - 0.8987415181371647,
			'y': 0.4183428656309592,
			'z': - 0.13135041055200938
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
		'letterVtr': {
			'x': 0.2225047246134769,
			'y': - 0.9728265339967402,
			'z': 0.06403266569939138
		},
		'letterOrthogVtr': {
			'x': 0.970888699859148,
			'y': 0.22707877677782998,
			'z': 0.07622572809030853
		},
		'shortNameVtr': {
			'x': 0.34110273127443846,
			'y': - 0.9371884069419752,
			'z': 0.07298504374651525
		},
		'shortNameOrthogVtr': {
			'x': 0.9358323283081347,
			'y': 0.3458816647418433,
			'z': 0.06770322952996347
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
		'letterVtr': {
			'x': - 0.5850344997360071,
			'y': 0.7863327329069182,
			'z': 0.19853329009961418
		},
		'letterOrthogVtr': {
			'x': 0.5235066234159422,
			'y': 0.553117081784806,
			'z': - 0.6480758513303048
		},
		'shortNameVtr': {
			'x': 0.10740107438096823,
			'y': 0.8980277439581998,
			'z': - 0.4266276834702123
		},
		'shortNameOrthogVtr': {
			'x': 0.7776821714965149,
			'y': - 0.34322564601781735,
			'z': - 0.5266940250772901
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
		'letterVtr': {
			'x': - 0.12292953150690226,
			'y': - 0.4765823845281732,
			'z': - 0.870492711652966
		},
		'letterOrthogVtr': {
			'x': - 0.9807426328071075,
			'y': 0.1924756532417607,
			'z': 0.03312115794685899
		},
		'shortNameVtr': {
			'x': - 0.12292953150690226,
			'y': - 0.4765823845281732,
			'z': - 0.870492711652966
		},
		'shortNameOrthogVtr': {
			'x': - 0.9807426328071075,
			'y': 0.1924756532417607,
			'z': 0.03312115794685899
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
		'letterVtr': {
			'x': - 0.13804863862217603,
			'y': 0.4697633229426566,
			'z': 0.8719317598255252
		},
		'letterOrthogVtr': {
			'x': - 0.901877791323747,
			'y': 0.3042271632588786,
			'z': - 0.3066957493224445
		},
		'shortNameVtr': {
			'x': 0.0023553493850782246,
			'y': 0.41736241115650163,
			'z': 0.9087370742315433
		},
		'shortNameOrthogVtr': {
			'x': - 0.9123789944084149,
			'y': 0.3728811663255497,
			'z': - 0.16889110800153864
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
		'letterVtr': {
			'x': - 0.18634885508702204,
			'y': 0.3714966633857073,
			'z': - 0.9095407265763544
		},
		'letterOrthogVtr': {
			'x': - 0.9527270678012478,
			'y': 0.15778568210990135,
			'z': 0.25964362653442924
		},
		'shortNameVtr': {
			'x': - 0.9672827286437747,
			'y': 0.25370085310746177,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.08233398071793241,
			'y': - 0.3139139524107625,
			'z': 0.9458748046654976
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
		'letterVtr': {
			'x': 0.7634200392131185,
			'y': 0.42404583651988015,
			'z': 0.4872114245971618
		},
		'letterOrthogVtr': {
			'x': - 0.516423924585139,
			'y': 0.853777696400595,
			'z': 0.06610578828647698
		},
		'shortNameVtr': {
			'x': 0.6204139103330967,
			'y': 0.613094619700799,
			'z': 0.4890823725704385
		},
		'shortNameOrthogVtr': {
			'x': - 0.6816086898076295,
			'y': 0.7299768582872228,
			'z': - 0.05043193773635024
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
		'letterVtr': {
			'x': 0.8740552740258775,
			'y': - 0.18143812183765073,
			'z': - 0.4506745898001954
		},
		'letterOrthogVtr': {
			'x': 0.3590956626825089,
			'y': 0.8660897738142171,
			'z': 0.3477625752392689
		},
		'shortNameVtr': {
			'x': 0.6880806982719236,
			'y': - 0.47888421322496066,
			'z': - 0.5451741584021865
		},
		'shortNameOrthogVtr': {
			'x': 0.6476629290575953,
			'y': 0.7441110123398567,
			'z': 0.1638033321977612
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
		'letterVtr': {
			'x': - 0.7174378485103895,
			'y': - 0.4206782944034983,
			'z': 0.5552591342270263
		},
		'letterOrthogVtr': {
			'x': - 0.21666212218176256,
			'y': 0.8922895849853476,
			'z': 0.39607678717436945
		},
		'shortNameVtr': {
			'x': - 0.24024239685098164,
			'y': - 0.9707129291172006,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.7098895212769498,
			'y': 0.17569103591323368,
			'z': 0.6820480389832652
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
		'letterVtr': {
			'x': - 0.9733836660612725,
			'y': 0.02448896082210985,
			'z': 0.22786954479036925
		},
		'letterOrthogVtr': {
			'x': 0.20703470484506575,
			'y': - 0.3324582447043927,
			'z': 0.920113116153547
		},
		'shortNameVtr': {
			'x': - 0.9946095570893286,
			'y': 0.10369102635507799,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.033029673200563735,
			'y': - 0.31682229203056916,
			'z': 0.9479096349129282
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
		'letterVtr': {
			'x': 0.6667394724754242,
			'y': 0.12142327562439345,
			'z': 0.735333165293009
		},
		'letterOrthogVtr': {
			'x': - 0.09695982909943807,
			'y': - 0.9641222151926372,
			'z': 0.24711767584098468
		},
		'shortNameVtr': {
			'x': 0.3577928375504934,
			'y': - 0.6561418760931224,
			'z': 0.6644261613110698
		},
		'shortNameOrthogVtr': {
			'x': - 0.5709001821801822,
			'y': - 0.7167657191358364,
			'z': - 0.4003996576650907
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
		'letterVtr': {
			'x': 0.8690298430525852,
			'y': - 0.488706620480173,
			'z': - 0.0771554987207495
		},
		'letterOrthogVtr': {
			'x': 0.005279199236547821,
			'y': 0.16509583230364877,
			'z': - 0.986263401030063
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
		'letterVtr': {
			'x': - 0.890555116790601,
			'y': - 0.45487534745621455,
			'z': - 0.00004727226984260713
		},
		'letterOrthogVtr': {
			'x': 0.12415820683768201,
			'y': - 0.2429770014065854,
			'z': - 0.9620534893977133
		},
		'shortNameVtr': {
			'x': - 0.890555116790601,
			'y': - 0.45487534745621455,
			'z': - 0.00004727226984260713
		},
		'shortNameOrthogVtr': {
			'x': 0.12415820683768201,
			'y': - 0.2429770014065854,
			'z': - 0.9620534893977133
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
		'letterVtr': {
			'x': 0.21021721591228293,
			'y': 0.614859293518673,
			'z': 0.7601031320207853
		},
		'letterOrthogVtr': {
			'x': - 0.5703221066537603,
			'y': - 0.5543535144926718,
			'z': 0.6061558179475309
		},
		'shortNameVtr': {
			'x': 0.37477985637261635,
			'y': 0.14857033448367857,
			'z': - 0.9151321844240474
		},
		'shortNameOrthogVtr': {
			'x': 0.4785380261392143,
			'y': 0.8144241066962998,
			'z': 0.32819922603613555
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
		'letterVtr': {
			'x': - 0.8329737310367407,
			'y': 0.5531714082164838,
			'z': - 0.012496260821698385
		},
		'letterOrthogVtr': {
			'x': - 0.28074023401782,
			'y': - 0.4419887121321456,
			'z': - 0.8519570994782466
		},
		'shortNameVtr': {
			'x': - 0.5233277379279183,
			'y': 0.7065148966896445,
			'z': 0.47640820676271844
		},
		'shortNameOrthogVtr': {
			'x': - 0.7062495269441932,
			'y': - 0.04679026903172806,
			'z': - 0.7064150879016118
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
		'letterVtr': {
			'x': - 0.9022994502394036,
			'y': 0.37333971913106256,
			'z': - 0.21557633501107984
		},
		'letterOrthogVtr': {
			'x': 0.38305091105932987,
			'y': 0.464842284799125,
			'z': - 0.7982441041431791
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
		'letterVtr': {
			'x': 0.19465290031459334,
			'y': - 0.6652592769598751,
			'z': 0.7207914697177965
		},
		'letterOrthogVtr': {
			'x': - 0.9049780864507332,
			'y': 0.16162279973466762,
			'z': 0.39356414172266335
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
		'letterVtr': {
			'x': - 0.6381979839329567,
			'y': - 0.7698722837613454,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.5023914386717763,
			'y': - 0.416465445072311,
			'z': 0.7577330502294493
		},
		'shortNameVtr': {
			'x': - 0.6381979839329567,
			'y': - 0.7698722837613454,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.5023914386717763,
			'y': - 0.416465445072311,
			'z': 0.7577330502294493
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
		'letterVtr': {
			'x': - 0.5292970452404988,
			'y': 0.6574111986282879,
			'z': - 0.5363349269046306
		},
		'letterOrthogVtr': {
			'x': 0.6199527712558327,
			'y': 0.7312434872079137,
			'z': 0.2845022387051166
		},
		'shortNameVtr': {
			'x': - 0.31013941022655256,
			'y': 0.8522947920671512,
			'z': - 0.4211972621462983
		},
		'shortNameOrthogVtr': {
			'x': 0.7538636129383322,
			'y': 0.4904081046241829,
			'z': 0.4372522658677491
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
		'letterVtr': {
			'x': 0.39794116675683044,
			'y': - 0.006136606427601998,
			'z': - 0.9173904129986126
		},
		'letterOrthogVtr': {
			'x': - 0.7837104286191211,
			'y': 0.5175551360347576,
			'z': - 0.34341614003665694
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
		'letterVtr': {
			'x': - 0.6585466553783672,
			'y': - 0.7240422804639749,
			'z': 0.20513185708342055
		},
		'letterOrthogVtr': {
			'x': 0.6866777060508756,
			'y': - 0.46663442573419506,
			'z': 0.5574280587954157
		},
		'shortNameVtr': {
			'x': - 0.5731678922404132,
			'y': 0.5758760535931937,
			'z': - 0.5829625530020014
		},
		'shortNameOrthogVtr': {
			'x': - 0.7594001162773212,
			'y': - 0.640586982444761,
			'z': 0.1138410353093599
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
		'letterVtr': {
			'x': - 0.6755162527978608,
			'y': - 0.7371023201736976,
			'z': - 0.01891987844803955
		},
		'letterOrthogVtr': {
			'x': - 0.5388995143985049,
			'y': 0.5110615917695294,
			'z': - 0.6696292726569311
		},
		'shortNameVtr': {
			'x': - 0.6454391507609293,
			'y': - 0.763616719857342,
			'z': 0.01725710924007473
		},
		'shortNameOrthogVtr': {
			'x': - 0.5745808881941847,
			'y': 0.47052447985388246,
			'z': - 0.6696741870344228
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
		'letterVtr': {
			'x': - 0.41559555619170285,
			'y': 0.31597805874766016,
			'z': 0.8528998769279834
		},
		'letterOrthogVtr': {
			'x': - 0.598791225429234,
			'y': 0.6107906421887133,
			'z': - 0.5180577764725236
		},
		'shortNameVtr': {
			'x': 0.7275328573296534,
			'y': - 0.6860728397960018,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.0443456816734735,
			'y': - 0.0470255323147999,
			'z': 0.9979088434458454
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
		'letterVtr': {
			'x': 0.9273699109025757,
			'y': 0.35453986292488043,
			'z': 0.11952628978494971
		},
		'letterOrthogVtr': {
			'x': - 0.12684935293209978,
			'y': - 0.002606401535606699,
			'z': 0.9919185694056458
		},
		'shortNameVtr': {
			'x': 0.9358851041385455,
			'y': 0.35230536733291984,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.014992726180624156,
			'y': 0.039827576880526905,
			'z': 0.9990940807959471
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
		'letterVtr': {
			'x': 0.855622821012051,
			'y': 0.39709119276456595,
			'z': 0.33200628426611767
		},
		'letterOrthogVtr': {
			'x': 0.356553441215939,
			'y': - 0.9171501231701048,
			'z': 0.17805980772238744
		},
		'shortNameVtr': {
			'x': 0.09017890092165262,
			'y': 0.9959255824751981,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.9225445973545728,
			'y': - 0.08353441191246411,
			'z': 0.3767405843791291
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
		'letterVtr': {
			'x': 0.3039430356915791,
			'y': 0.7815233861220285,
			'z': 0.5448300909448252
		},
		'letterOrthogVtr': {
			'x': - 0.7285945166528527,
			'y': - 0.17777894444583084,
			'z': 0.6614715997041162
		},
		'shortNameVtr': {
			'x': 0.5687157297122228,
			'y': 0.7877405922035999,
			'z': 0.23670060872886606
		},
		'shortNameOrthogVtr': {
			'x': - 0.5475342522800838,
			'y': 0.14781378670014736,
			'z': 0.8236245060957409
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
		'letterVtr': {
			'x': - 0.4925670312180622,
			'y': - 0.19764456085338966,
			'z': - 0.8475342750131675
		},
		'letterOrthogVtr': {
			'x': 0.14299984681639882,
			'y': - 0.9790141696077981,
			'z': 0.14519745010722557
		},
		'shortNameVtr': {
			'x': 0.2731479156148703,
			'y': 0.7981393284753158,
			'z': 0.5369951848352307
		},
		'shortNameOrthogVtr': {
			'x': - 0.4341214722030468,
			'y': 0.6004212929841408,
			'z': - 0.6715897693559008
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
		'letterVtr': {
			'x': - 0.8808315857846435,
			'y': 0.2875478486334755,
			'z': - 0.3761009867447442
		},
		'letterOrthogVtr': {
			'x': 0.46952664597936855,
			'y': 0.6323806194967763,
			'z': - 0.616148911222148
		},
		'shortNameVtr': {
			'x': 0.9964622638892022,
			'y': 0.08404139839868281,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.05815935389368629,
			'y': - 0.6895839735116097,
			'z': 0.7218666310549399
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
		'letterVtr': {
			'x': 0.9369866367900186,
			'y': - 0.08884505615842735,
			'z': 0.3378795620826087
		},
		'letterOrthogVtr': {
			'x': 0.3204637499404365,
			'y': - 0.16659500833156624,
			'z': - 0.9324961598704408
		},
		'shortNameVtr': {
			'x': - 0.9901113197375248,
			'y': 0.14028390687323034,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.01790382854515264,
			'y': 0.12636362719220903,
			'z': 0.9918224068079196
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
		'letterVtr': {
			'x': 0.7511836826317473,
			'y': - 0.45811575140003896,
			'z': 0.4752399743992337
		},
		'letterOrthogVtr': {
			'x': 0.1502589443598387,
			'y': - 0.582385011751672,
			'z': - 0.7989054685799014
		},
		'shortNameVtr': {
			'x': 0.364885788477575,
			'y': 0.1547441927219328,
			'z': 0.9181027154877256
		},
		'shortNameOrthogVtr': {
			'x': 0.6735822420309378,
			'y': - 0.7246354796810978,
			'z': - 0.14556917533571578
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
		'letterVtr': {
			'x': - 0.3144535549687354,
			'y': 0.9492728594916874,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.3587116521217118,
			'y': - 0.11882584979705547,
			'z': 0.9258543989484092
		},
		'shortNameVtr': {
			'x': - 0.3144535549687354,
			'y': 0.9492728594916874,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.3587116521217118,
			'y': - 0.11882584979705547,
			'z': 0.9258543989484092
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
		'letterVtr': {
			'x': 0.800837853854832,
			'y': - 0.46425003930690706,
			'z': 0.37832609325385147
		},
		'letterOrthogVtr': {
			'x': 0.4937192920785902,
			'y': 0.15423737580944127,
			'z': - 0.8558341501323915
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
		'letterVtr': {
			'x': 0.7924899132935574,
			'y': 0.09799099701518527,
			'z': 0.6019613790202321
		},
		'letterOrthogVtr': {
			'x': - 0.3909576778263706,
			'y': 0.8391632934075244,
			'z': 0.3780966293767354
		},
		'shortNameVtr': {
			'x': 0.7275915859226184,
			'y': 0.21836424854349798,
			'z': 0.6503287930367548
		},
		'shortNameOrthogVtr': {
			'x': - 0.5014964133650683,
			'y': 0.8161582710826538,
			'z': 0.2870313988492297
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
		'letterVtr': {
			'x': - 0.37091813412078267,
			'y': - 0.42147305586772504,
			'z': 0.8275144717513273
		},
		'letterOrthogVtr': {
			'x': 0.8976869577233083,
			'y': 0.06550898001904248,
			'z': 0.4357369613314157
		},
		'shortNameVtr': {
			'x': 0.4485903027124721,
			'y': - 0.22101286709637738,
			'z': 0.8659792450689402
		},
		'shortNameOrthogVtr': {
			'x': 0.8615038459568851,
			'y': 0.3648071762773491,
			'z': - 0.3531668834107221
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
		'letterVtr': {
			'x': 0.7039317299267016,
			'y': 0.10924213783549198,
			'z': - 0.7018164111243997
		},
		'letterOrthogVtr': {
			'x': 0.693574746557713,
			'y': - 0.3186862542372402,
			'z': 0.6460597049016764
		},
		'shortNameVtr': {
			'x': 0.9579572189356895,
			'y': - 0.06681732182628243,
			'z': - 0.27902224318674446
		},
		'shortNameOrthogVtr': {
			'x': 0.24265979508190977,
			'y': - 0.3301972423001055,
			'z': 0.91218748348583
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
		'letterVtr': {
			'x': - 0.33049394454248887,
			'y': 0.931532528651757,
			'z': 0.15172640074954047
		},
		'letterOrthogVtr': {
			'x': - 0.8684722600218795,
			'y': - 0.23722092075328385,
			'z': - 0.4352954954159914
		},
		'shortNameVtr': {
			'x': 0.08491415471781921,
			'y': 0.9409828891545846,
			'z': 0.3276290412140672
		},
		'shortNameOrthogVtr': {
			'x': - 0.9253431256216921,
			'y': 0.19641237104027487,
			'z': - 0.32428734228614986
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
		'letterVtr': {
			'x': 0.7791068826426575,
			'y': - 0.5655774776542556,
			'z': - 0.27039708243450084
		},
		'letterOrthogVtr': {
			'x': - 0.07028798363119562,
			'y': 0.34979962144340815,
			'z': - 0.9341840419291634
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
		'letterVtr': {
			'x': 0.9660945878722822,
			'y': - 0.23935566974655742,
			'z': 0.09679933183685693
		},
		'letterOrthogVtr': {
			'x': - 0.256265433865584,
			'y': - 0.8432826101127411,
			'z': 0.47244308322498113
		},
		'shortNameVtr': {
			'x': 0.9766317505280555,
			'y': - 0.20123016462233204,
			'z': 0.07547744501886104
		},
		'shortNameOrthogVtr': {
			'x': - 0.21260561886021978,
			'y': - 0.8531841055742011,
			'z': 0.4763147413471614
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
		'letterVtr': {
			'x': 0.13922011610354795,
			'y': - 0.7265130668137187,
			'z': - 0.6729015700836488
		},
		'letterOrthogVtr': {
			'x': 0.37138286232471196,
			'y': 0.6682274587187912,
			'z': - 0.6446292213247321
		},
		'shortNameVtr': {
			'x': - 0.39626803521023635,
			'y': - 0.4088965096362313,
			'z': 0.8220555265174768
		},
		'shortNameOrthogVtr': {
			'x': 0.0167067479480644,
			'y': - 0.8984168393591895,
			'z': - 0.438825782434036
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
		'letterVtr': {
			'x': 0.5871106861582422,
			'y': - 0.2225274892288955,
			'z': - 0.7783203445473347
		},
		'letterOrthogVtr': {
			'x': - 0.7510862750240401,
			'y': 0.20888321223181366,
			'z': - 0.6262884408307655
		},
		'shortNameVtr': {
			'x': 0.4969512801301116,
			'y': - 0.1970612742461492,
			'z': - 0.8451072590917248
		},
		'shortNameOrthogVtr': {
			'x': - 0.813553302192139,
			'y': 0.23306122373162194,
			'z': - 0.532741485605341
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
		'letterVtr': {
			'x': - 0.9862179036360574,
			'y': - 0.16545164413719168,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.1540854542846292,
			'y': 0.9184667489879434,
			'z': 0.36424786036628587
		},
		'shortNameVtr': {
			'x': - 0.9862179036360574,
			'y': - 0.16545164413719168,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.1540854542846292,
			'y': 0.9184667489879434,
			'z': 0.36424786036628587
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
		'letterVtr': {
			'x': 0.4928645492998281,
			'y': - 0.6982071553999899,
			'z': 0.5192218256118782
		},
		'letterOrthogVtr': {
			'x': - 0.7179961975484302,
			'y': - 0.6634294694016967,
			'z': - 0.2105773003801183
		},
		'shortNameVtr': {
			'x': 0.8688349057352462,
			'y': 0.0863040055450051,
			'z': 0.487521820232606
		},
		'shortNameOrthogVtr': {
			'x': - 0.05966498325276662,
			'y': - 0.9592619617962812,
			'z': 0.2761459368236237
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
		'letterVtr': {
			'x': 0.8611602056269049,
			'y': 0.5016826637410436,
			'z': - 0.08196099771426432
		},
		'letterOrthogVtr': {
			'x': - 0.387858317510911,
			'y': 0.5442459006118326,
			'z': - 0.7438832739111834
		},
		'shortNameVtr': {
			'x': - 0.8984573910087098,
			'y': - 0.43906072079135294,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.2912134797010438,
			'y': - 0.5959150769105206,
			'z': 0.7483848811615172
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
		'letterVtr': {
			'x': 0.6132868798060988,
			'y': - 0.2419273660542288,
			'z': - 0.7518978338921875
		},
		'letterOrthogVtr': {
			'x': - 0.4262305802902913,
			'y': 0.7000738332383334,
			'z': - 0.5729084747500147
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
		'letterVtr': {
			'x': - 0.9768873284562108,
			'y': 0.12461273394659522,
			'z': 0.17367444843742022
		},
		'letterOrthogVtr': {
			'x': 0.14666001067613535,
			'y': 0.9818237162054485,
			'z': 0.12047004426411781
		},
		'shortNameVtr': {
			'x': - 0.6772912396469406,
			'y': - 0.7357150105152883,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.7190928924188779,
			'y': 0.6619890984507311,
			'z': 0.21136661421577593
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
		'letterVtr': {
			'x': 0.3626509217579058,
			'y': 0.850644935412106,
			'z': - 0.38064091057829724
		},
		'letterOrthogVtr': {
			'x': 0.9266665564677936,
			'y': - 0.3724823785775897,
			'z': 0.05045761363067611
		},
		'shortNameVtr': {
			'x': 0.9662865766955875,
			'y': - 0.25746893346173333,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.2377327272919313,
			'y': - 0.8922161603530628,
			'z': 0.3839706676025889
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
		'letterVtr': {
			'x': - 0.6021085750403515,
			'y': 0.42243920754426234,
			'z': - 0.6775030478103056
		},
		'letterOrthogVtr': {
			'x': - 0.4616208385980566,
			'y': 0.50816258763102,
			'z': 0.7271017713526582
		},
		'shortNameVtr': {
			'x': - 0.5526583149864481,
			'y': 0.3692206722187043,
			'z': - 0.7471578695849413
		},
		'shortNameOrthogVtr': {
			'x': - 0.519805080430574,
			'y': 0.5480512701790285,
			'z': 0.6553186122900204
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
		'letterVtr': {
			'x': 0.44815898693819817,
			'y': 0.5730410318849948,
			'z': - 0.6861322745671627
		},
		'letterOrthogVtr': {
			'x': - 0.8933178941672647,
			'y': 0.25812753664294796,
			'z': - 0.3679039477733382
		},
		'shortNameVtr': {
			'x': 0.9536856499755036,
			'y': 0.21284369001222422,
			'z': - 0.2125588028117902
		},
		'shortNameOrthogVtr': {
			'x': - 0.2989097165428213,
			'y': 0.5913572634365425,
			'z': - 0.7489656656597375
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
		'letterVtr': {
			'x': - 0.4960347780175788,
			'y': - 0.13429968864300182,
			'z': - 0.8578537711215382
		},
		'letterOrthogVtr': {
			'x': 0.7975959054182266,
			'y': 0.32003039105864434,
			'z': - 0.5112937711912117
		},
		'shortNameVtr': {
			'x': 0.9390925992469682,
			'y': 0.34366421117069074,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.017743150296437454,
			'y': - 0.04848471440756213,
			'z': 0.9986663171882665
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
		'letterVtr': {
			'x': 0.9755519971918141,
			'y': 0.12544934585560347,
			'z': - 0.1804460096523717
		},
		'letterOrthogVtr': {
			'x': - 0.20361332009650313,
			'y': 0.8249202688775419,
			'z': - 0.5273027269740624
		},
		'shortNameVtr': {
			'x': - 0.057925839215286844,
			'y': - 0.8290828237962418,
			'z': 0.5561171355364395
		},
		'shortNameOrthogVtr': {
			'x': 0.9948892805216383,
			'y': - 0.09408857351796239,
			'z': - 0.036642323022590094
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
		'letterVtr': {
			'x': - 0.3165594751064912,
			'y': - 0.757137291198584,
			'z': 0.5714308540819035
		},
		'letterOrthogVtr': {
			'x': - 0.9485097044970157,
			'y': 0.2457159451396739,
			'z': - 0.19988250243355724
		},
		'shortNameVtr': {
			'x': - 0.9719233100331779,
			'y': - 0.19353227089947453,
			'z': 0.13382951667940693
		},
		'shortNameOrthogVtr': {
			'x': - 0.23504391125673563,
			'y': 0.7721259376163352,
			'z': - 0.5904031641524552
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
		'letterVtr': {
			'x': 0.12427545218816446,
			'y': - 0.4300529512872995,
			'z': - 0.8942091875352831
		},
		'letterOrthogVtr': {
			'x': 0.6415819402578585,
			'y': - 0.6526352073266055,
			'z': 0.4030383357606579
		},
		'shortNameVtr': {
			'x': - 0.2726609475131959,
			'y': 0.5723597412604529,
			'z': 0.7733436068692066
		},
		'shortNameOrthogVtr': {
			'x': - 0.5939089002387633,
			'y': 0.5322429720883358,
			'z': - 0.6033155367465337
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
		'letterVtr': {
			'x': 0.9252743694390534,
			'y': - 0.030231909802301348,
			'z': 0.3780917519450379
		},
		'letterOrthogVtr': {
			'x': 0.32698314645671417,
			'y': - 0.44159417389929556,
			'z': - 0.8355097889979903
		},
		'shortNameVtr': {
			'x': 0.9252743694390534,
			'y': - 0.030231909802301348,
			'z': 0.3780917519450379
		},
		'shortNameOrthogVtr': {
			'x': 0.32698314645671417,
			'y': - 0.44159417389929556,
			'z': - 0.8355097889979903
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
		'letterVtr': {
			'x': - 0.26172752703243407,
			'y': - 0.8040489606173765,
			'z': 0.5338576313246848
		},
		'letterOrthogVtr': {
			'x': - 0.3194608621502336,
			'y': 0.5941310064862216,
			'z': 0.7382093908139471
		},
		'shortNameVtr': {
			'x': - 0.2631158719500475,
			'y': - 0.8014546934580248,
			'z': 0.5370664877480903
		},
		'shortNameOrthogVtr': {
			'x': - 0.31831836073379466,
			'y': 0.5976259350733681,
			'z': 0.7358781576779081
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
		'letterVtr': {
			'x': 0.292405866799327,
			'y': - 0.7594694071614758,
			'z': 0.5811239357031601
		},
		'letterOrthogVtr': {
			'x': 0.9510673041381511,
			'y': 0.2944030285112462,
			'z': - 0.09379680059999909
		},
		'shortNameVtr': {
			'x': 0.8167133482114746,
			'y': - 0.4162838734155714,
			'z': 0.3996086130044387
		},
		'shortNameOrthogVtr': {
			'x': 0.5683392602948338,
			'y': 0.7001247462737807,
			'z': - 0.43222196249449807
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
		'letterVtr': {
			'x': 0.9735717753698949,
			'y': - 0.10513163788357476,
			'z': - 0.20274451143995864
		},
		'letterOrthogVtr': {
			'x': - 0.21782064174685226,
			'y': - 0.16061193654694766,
			'z': - 0.9626826963582696
		},
		'shortNameVtr': {
			'x': - 0.997562715917673,
			'y': 0.06977555310390732,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.012508460291184579,
			'y': 0.17883016421870124,
			'z': 0.9838004425627467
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
		'letterVtr': {
			'x': 0.0019928351207786875,
			'y': 0.9653389707256402,
			'z': - 0.2609917627177971
		},
		'letterOrthogVtr': {
			'x': - 0.94203736594275,
			'y': - 0.08575135849318197,
			'z': - 0.32436446427470894
		},
		'shortNameVtr': {
			'x': - 0.5921062141854911,
			'y': - 0.8058599326948358,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.7326995300579213,
			'y': - 0.5383515512768021,
			'z': 0.41632800277036597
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
		'letterVtr': {
			'x': - 0.5887243291766955,
			'y': - 0.34639128574881795,
			'z': - 0.7303538467022205
		},
		'letterOrthogVtr': {
			'x': - 0.29906064960626944,
			'y': 0.9327557774296951,
			'z': - 0.20131911863656038
		},
		'shortNameVtr': {
			'x': - 0.131863311761448,
			'y': 0.9912679087972652,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.6470283416657863,
			'y': 0.086070878698261,
			'z': 0.75759232369483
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
		'letterVtr': {
			'x': - 0.783609433389151,
			'y': 0.4908650081714564,
			'z': - 0.38079889660602967
		},
		'letterOrthogVtr': {
			'x': - 0.09515982301900966,
			'y': 0.5108820703602972,
			'z': 0.8543676715954127
		},
		'shortNameVtr': {
			'x': 0.6862260539764411,
			'y': - 0.2557556672612467,
			'z': 0.6809426124921816
		},
		'shortNameOrthogVtr': {
			'x': 0.39011913418518507,
			'y': - 0.6607102123673754,
			'z': - 0.641302640269054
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
		'letterVtr': {
			'x': - 0.05481083894682059,
			'y': 0.9984585206512611,
			'z': 0.00873810464808958
		},
		'letterOrthogVtr': {
			'x': 0.8784741326465109,
			'y': 0.052380460673368705,
			'z': - 0.4749099763224669
		},
		'shortNameVtr': {
			'x': 0.05650804946389703,
			'y': - 0.9983554519327169,
			'z': - 0.009655668905184543
		},
		'shortNameOrthogVtr': {
			'x': - 0.878366592113384,
			'y': - 0.05430949933188334,
			'z': 0.4748922068653481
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
		'letterVtr': {
			'x': - 0.5524842749123028,
			'y': 0.8289116897524375,
			'z': 0.08755876064898295
		},
		'letterOrthogVtr': {
			'x': - 0.6671555344675929,
			'y': - 0.37679280468152704,
			'z': - 0.6425968216303977
		},
		'shortNameVtr': {
			'x': 0.05251551063918414,
			'y': 0.8626695074004108,
			'z': 0.5030342355584143
		},
		'shortNameOrthogVtr': {
			'x': - 0.8646256428873819,
			'y': 0.2913223782505302,
			'z': - 0.409333323334464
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
		'letterVtr': {
			'x': 0.8029408720767912,
			'y': - 0.589242750664118,
			'z': 0.08988290570707205
		},
		'letterOrthogVtr': {
			'x': - 0.39893993818613116,
			'y': - 0.6433005103720241,
			'z': - 0.6534610769396594
		},
		'shortNameVtr': {
			'x': 0.6879423004392433,
			'y': - 0.7228680349884171,
			'z': - 0.06478576431860941
		},
		'shortNameOrthogVtr': {
			'x': - 0.5749804427958864,
			'y': - 0.48836909182206334,
			'z': - 0.6564244972235111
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
		'letterVtr': {
			'x': - 0.8726228591103005,
			'y': 0.26149637815947147,
			'z': 0.41249119986691074
		},
		'letterOrthogVtr': {
			'x': 0.16179071843343268,
			'y': - 0.6421208295250938,
			'z': 0.7493361086447121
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
		'letterVtr': {
			'x': - 0.31947888199905894,
			'y': - 0.3809132870266312,
			'z': - 0.867662556368084
		},
		'letterOrthogVtr': {
			'x': - 0.8401663603522844,
			'y': 0.5373304495189306,
			'z': 0.07346070345551875
		},
		'shortNameVtr': {
			'x': - 0.4317125917206671,
			'y': 0.6559974404184028,
			'z': 0.6191054807658617
		},
		'shortNameOrthogVtr': {
			'x': 0.7883974297654692,
			'y': - 0.0590449183093065,
			'z': 0.6123260490629563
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
		'letterVtr': {
			'x': - 0.6156819520662712,
			'y': - 0.6815714016055487,
			'z': - 0.39546954170114457
		},
		'letterOrthogVtr': {
			'x': - 0.38166131197065717,
			'y': - 0.18114456707298904,
			'z': 0.9063781157799298
		},
		'shortNameVtr': {
			'x': - 0.7169361520295436,
			'y': - 0.6971388340302607,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.10359622130352467,
			'y': 0.10653814224746816,
			'z': 0.9888970862420869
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
		'letterVtr': {
			'x': - 0.2899662576489495,
			'y': - 0.32270730581611595,
			'z': 0.900988104359856
		},
		'letterOrthogVtr': {
			'x': 0.6544216032335898,
			'y': 0.6200781728453815,
			'z': 0.4327070888972252
		},
		'shortNameVtr': {
			'x': - 0.4928189455086724,
			'y': - 0.5121317082638014,
			'z': 0.7034561822448651
		},
		'shortNameOrthogVtr': {
			'x': 0.5191122733103882,
			'y': 0.47577101536050265,
			'z': 0.7100453426657745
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
		'letterVtr': {
			'x': - 0.00045428683644118485,
			'y': 0.732378522475958,
			'z': 0.6808975645715021
		},
		'letterOrthogVtr': {
			'x': - 0.6424339189556403,
			'y': - 0.5220135391351245,
			'z': 0.5610530498401376
		},
		'shortNameVtr': {
			'x': - 0.00045428683644118485,
			'y': 0.732378522475958,
			'z': 0.6808975645715021
		},
		'shortNameOrthogVtr': {
			'x': - 0.6424339189556403,
			'y': - 0.5220135391351245,
			'z': 0.5610530498401376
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
		'letterVtr': {
			'x': 0.8589033234237529,
			'y': 0.03715399389595975,
			'z': - 0.5107882748744447
		},
		'letterOrthogVtr': {
			'x': 0.32044485247219695,
			'y': - 0.8169957859655419,
			'z': 0.47940899265514253
		},
		'shortNameVtr': {
			'x': 0.33140597788553267,
			'y': 0.6351422020797586,
			'z': - 0.6976850729082634
		},
		'shortNameOrthogVtr': {
			'x': 0.8547338183820912,
			'y': - 0.5152251126305372,
			'z': - 0.06303318989882017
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
		'letterVtr': {
			'x': 0.9215082596360227,
			'y': 0.21413472230637925,
			'z': - 0.3239889629684298
		},
		'letterOrthogVtr': {
			'x': - 0.32258457932094153,
			'y': 0.8865749575569312,
			'z': - 0.331547935926703
		},
		'shortNameVtr': {
			'x': 0.9405089245556979,
			'y': 0.15611824912335825,
			'z': - 0.30177815547474895
		},
		'shortNameOrthogVtr': {
			'x': - 0.262071070941004,
			'y': 0.8986077714748306,
			'z': - 0.35188467829798165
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
		'letterVtr': {
			'x': 0.6026019750034936,
			'y': - 0.3636176373991653,
			'z': - 0.710389381602891
		},
		'letterOrthogVtr': {
			'x': 0.26700306910348054,
			'y': 0.930728167961008,
			'z': - 0.24990886029364204
		},
		'shortNameVtr': {
			'x': 0.05189532255302433,
			'y': 0.9986525299107382,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.6570590952767542,
			'y': 0.034144302111599606,
			'z': 0.7530654101387243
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
		'letterVtr': {
			'x': 0.46873986125255845,
			'y': - 0.6292951375328228,
			'z': 0.619895614075852
		},
		'letterOrthogVtr': {
			'x': 0.5296128416644339,
			'y': 0.7618578105029745,
			'z': 0.37293821810017935
		},
		'shortNameVtr': {
			'x': - 0.2121743627784799,
			'y': - 0.9772318249932029,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.6746768555112073,
			'y': - 0.14648431235901943,
			'z': 0.7234317430623395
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
		'letterVtr': {
			'x': 0.01078830533844425,
			'y': - 0.9995356231454529,
			'z': - 0.028498254879128264
		},
		'letterOrthogVtr': {
			'x': - 0.09096961777905943,
			'y': 0.027400663112132313,
			'z': - 0.9954766357389546
		},
		'shortNameVtr': {
			'x': - 0.01338707613555152,
			'y': 0.9999103890812122,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': 0.09062364527806537,
			'y': 0.001213294363441343,
			'z': 0.9958844726339011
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
		'letterVtr': {
			'x': - 0.5286942325121122,
			'y': 0.2760376216802807,
			'z': 0.8026740558442902
		},
		'letterOrthogVtr': {
			'x': 0.6276450527952918,
			'y': - 0.5094949587681952,
			'z': 0.5886226080362444
		},
		'shortNameVtr': {
			'x': - 0.8187864394946806,
			'y': 0.5740982202547084,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.055178531056923275,
			'y': - 0.07869634739609582,
			'z': 0.9953703906671691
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
		'letterVtr': {
			'x': - 0.0164801004412947,
			'y': - 0.9980003132659382,
			'z': 0.06102279091072617
		},
		'letterOrthogVtr': {
			'x': 0.5709238058992478,
			'y': - 0.05949602863885742,
			'z': - 0.8188444482523665
		},
		'shortNameVtr': {
			'x': - 0.025994802941869944,
			'y': 0.9996620780143725,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.5705697644224152,
			'y': - 0.014836862292716278,
			'z': 0.8211151024334264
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
		'letterVtr': {
			'x': 0.07489706192572225,
			'y': - 0.4944220298655693,
			'z': - 0.865989195370534
		},
		'letterOrthogVtr': {
			'x': - 0.6999771516578519,
			'y': 0.592451638745435,
			'z': - 0.3987894719081856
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
		'letterVtr': {
			'x': - 0.6550199821943985,
			'y': - 0.4367912005204156,
			'z': - 0.6165730046588028
		},
		'letterOrthogVtr': {
			'x': - 0.5001102382054078,
			'y': 0.8622981074105796,
			'z': - 0.07957212827531512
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
		'letterVtr': {
			'x': - 0.21423681818872273,
			'y': - 0.948510320000713,
			'z': - 0.23330400464740703
		},
		'letterOrthogVtr': {
			'x': 0.8497005041241342,
			'y': - 0.29877837728527856,
			'z': 0.4344427862883308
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
		'letterVtr': {
			'x': - 0.6352192330124748,
			'y': - 0.569649117505861,
			'z': 0.5215327496292418
		},
		'letterOrthogVtr': {
			'x': 0.49208771573928983,
			'y': - 0.8189749088919244,
			'z': - 0.29517753746508674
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
		'letterVtr': {
			'x': 0.7561629384724617,
			'y': - 0.6375791493504486,
			'z': - 0.14734462594289194
		},
		'letterOrthogVtr': {
			'x': - 0.1647668583771801,
			'y': 0.03240655654654232,
			'z': - 0.9858000291505933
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
		'letterVtr': {
			'x': 0.9345618084915691,
			'y': 0.3548998603558416,
			'z': 0.02530445076211239
		},
		'letterOrthogVtr': {
			'x': 0.2041682222821483,
			'y': - 0.5931644602338716,
			'z': 0.7787626468479389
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
		'letterVtr': {
			'x': 0.5804632372106072,
			'y': - 0.6150648147280463,
			'z': 0.5336269332881691
		},
		'letterOrthogVtr': {
			'x': - 0.7843939325518725,
			'y': - 0.5982850655331418,
			'z': 0.16364943915520283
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
		'letterVtr': {
			'x': 0.11616215538407523,
			'y': - 0.9932052791407527,
			'z': 0.00704465353763358
		},
		'letterOrthogVtr': {
			'x': - 0.6471694000135998,
			'y': - 0.07030672942968703,
			'z': 0.759097313579055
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
		'letterVtr': {
			'x': 0.9307792204996591,
			'y': - 0.03657662778403842,
			'z': - 0.36374743021222156
		},
		'letterOrthogVtr': {
			'x': - 0.1438543427093161,
			'y': - 0.9513583282050389,
			'z': - 0.27243946013487924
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
		'letterVtr': {
			'x': - 0.6527505969161997,
			'y': 0.756790212371149,
			'z': - 0.03442720849526358
		},
		'letterOrthogVtr': {
			'x': 0.7575438541339256,
			'y': 0.6516534946839456,
			'z': - 0.038406144431830755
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
		'letterVtr': {
			'x': - 0.8409161710964949,
			'y': - 0.16068824115642777,
			'z': - 0.5167584371275078
		},
		'letterOrthogVtr': {
			'x': - 0.31544541256122866,
			'y': 0.9214436680949007,
			'z': 0.22679452864187627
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
		'letterVtr': {
			'x': - 0.6823470968142519,
			'y': - 0.7242593809277204,
			'z': 0.09925113907334994
		},
		'letterOrthogVtr': {
			'x': 0.13022494228932524,
			'y': 0.013170240316335104,
			'z': 0.9913969987728186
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
		'letterVtr': {
			'x': - 0.3790056827664433,
			'y': 0.10073189322153095,
			'z': 0.9198955256542714
		},
		'letterOrthogVtr': {
			'x': 0.7777316114005141,
			'y': - 0.5040230968219961,
			'z': 0.37562515690289494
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
		'letterVtr': {
			'x': - 0.10593348872806213,
			'y': - 0.39491568026106555,
			'z': 0.9125895580433964
		},
		'letterOrthogVtr': {
			'x': 0.7898015998623023,
			'y': 0.5241777651788375,
			'z': 0.3185138982007966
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
		'letterVtr': {
			'x': 0.848921047439288,
			'y': - 0.20878429047566213,
			'z': 0.48553287763565145
		},
		'letterOrthogVtr': {
			'x': - 0.2994823517043295,
			'y': 0.5669200046694804,
			'z': 0.7674060394101684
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
		'letterVtr': {
			'x': 0.8842858930011256,
			'y': 0.3468049500163017,
			'z': 0.31267360950900897
		},
		'letterOrthogVtr': {
			'x': - 0.3057745911299886,
			'y': 0.9361500686453147,
			'z': - 0.17356540091464315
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
		'letterVtr': {
			'x': - 0.20168595837463166,
			'y': - 0.24093805503789817,
			'z': 0.9493532681931742
		},
		'letterOrthogVtr': {
			'x': 0.9710606418560211,
			'y': - 0.1757808690273447,
			'z': 0.1616858556651254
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
		'letterVtr': {
			'x': 0.747056731681575,
			'y': 0.5680652201236551,
			'z': - 0.34526532599597404
		},
		'letterOrthogVtr': {
			'x': - 0.379762854630829,
			'y': - 0.061588614491530524,
			'z': - 0.9230314278547928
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
		'letterVtr': {
			'x': - 0.6895788700297694,
			'y': - 0.03794230447386466,
			'z': 0.7232159867838092
		},
		'letterOrthogVtr': {
			'x': - 0.49707597089868716,
			'y': 0.7510514110296225,
			'z': - 0.43455409001129036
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
		'letterVtr': {
			'x': - 0.506561767989243,
			'y': - 0.8591353510001022,
			'z': 0.07267478155139959
		},
		'letterOrthogVtr': {
			'x': 0.5898501207170684,
			'y': - 0.40679369201925214,
			'z': - 0.6975641384298693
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
		'letterVtr': {
			'x': 0.6439868205435743,
			'y': 0.46829502953844704,
			'z': - 0.6049634206096791
		},
		'letterOrthogVtr': {
			'x': - 0.6610055549275795,
			'y': 0.7387126636900049,
			'z': - 0.13181523758238498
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
		'letterVtr': {
			'x': - 0.08973387064200264,
			'y': - 0.9703179368885253,
			'z': 0.2245683277134159
		},
		'letterOrthogVtr': {
			'x': 0.9008221067041895,
			'y': - 0.1752459196672006,
			'z': - 0.397251053759487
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
		'letterVtr': {
			'x': 0.2809434362694398,
			'y': - 0.9182517706103694,
			'z': 0.2790778948394887
		},
		'letterOrthogVtr': {
			'x': 0.9473599881927252,
			'y': 0.21881321844179863,
			'z': - 0.2337302466661549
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
		'letterVtr': {
			'x': 0.5561655284527901,
			'y': - 0.2779236456455271,
			'z': - 0.7832230538945647
		},
		'letterOrthogVtr': {
			'x': 0.7903263125354767,
			'y': - 0.11459658502078665,
			'z': 0.6018736930749253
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
		'letterVtr': {
			'x': 0.8314484970451564,
			'y': - 0.5155775552281225,
			'z': - 0.20705840071424902
		},
		'letterOrthogVtr': {
			'x': 0.4606879373220573,
			'y': 0.4314239363676806,
			'z': 0.7756545697247992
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
		'letterVtr': {
			'x': 0.870620725251578,
			'y': - 0.4248864279148036,
			'z': 0.24797394245407098
		},
		'letterOrthogVtr': {
			'x': 0.3517058476609238,
			'y': 0.18512163740537868,
			'z': - 0.9176235481315105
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
		'letterVtr': {
			'x': - 0.11169482119191242,
			'y': 0.6331071518240828,
			'z': - 0.7659631852955496
		},
		'letterOrthogVtr': {
			'x': 0.9199119375640777,
			'y': - 0.2256748511663073,
			'z': - 0.3206756752205714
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
		'letterVtr': {
			'x': 0.5670950639961784,
			'y': - 0.17942889982385768,
			'z': - 0.8038709214165981
		},
		'letterOrthogVtr': {
			'x': 0.628865079151547,
			'y': 0.7246115756869504,
			'z': 0.28189852181980896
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
		'letterVtr': {
			'x': - 0.7411406696535651,
			'y': 0.4919588764871529,
			'z': - 0.4568226916769385
		},
		'letterOrthogVtr': {
			'x': - 0.6713490005033289,
			'y': - 0.5441276916886872,
			'z': 0.5032053007080929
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
		'letterVtr': {
			'x': - 0.044540579827888796,
			'y': 0.6805173309363032,
			'z': 0.7313769883199263
		},
		'letterOrthogVtr': {
			'x': 0.9657502629199877,
			'y': 0.21665831626277637,
			'z': - 0.14277816242042773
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
		'letterVtr': {
			'x': 0.11362998610194941,
			'y': 0.6369090105723346,
			'z': 0.7625189430500993
		},
		'letterOrthogVtr': {
			'x': 0.3547745149605872,
			'y': 0.6908784510873686,
			'z': - 0.6299380996237637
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
		'letterVtr': {
			'x': 0.9606193609318808,
			'y': 0.15897172229217807,
			'z': - 0.22790005466055346
		},
		'letterOrthogVtr': {
			'x': - 0.03574626363344734,
			'y': - 0.7426586665067195,
			'z': - 0.6687154175721606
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
		'letterVtr': {
			'x': - 0.9417273559476794,
			'y': - 0.22465278767482566,
			'z': - 0.2503611632217
		},
		'letterOrthogVtr': {
			'x': 0.030500773769754824,
			'y': - 0.7982499369353163,
			'z': 0.6015536060753106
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
		'letterVtr': {
			'x': - 0.33597482180741545,
			'y': - 0.6272773122975426,
			'z': - 0.702598101753945
		},
		'letterOrthogVtr': {
			'x': - 0.8323852869128578,
			'y': 0.5468148431382593,
			'z': - 0.09015687136697026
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
		'letterVtr': {
			'x': 0.308145861204921,
			'y': - 0.8125391095108113,
			'z': 0.4947992762097124
		},
		'letterOrthogVtr': {
			'x': 0.7925073217601288,
			'y': - 0.06848062241241273,
			'z': - 0.6060054036975216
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
		'letterVtr': {
			'x': - 0.9878703010093035,
			'y': - 0.15528125573870175,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.03936643472963819,
			'y': 0.2504418935886944,
			'z': 0.9673309370388119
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
		'letterVtr': {
			'x': 0.4727762027233795,
			'y': 0.6854010885136115,
			'z': 0.553812251582446
		},
		'letterOrthogVtr': {
			'x': 0.5704943857916069,
			'y': 0.24091344563613112,
			'z': - 0.7851731449126262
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
		'letterVtr': {
			'x': 0.6324424869459436,
			'y': 0.5905815449374084,
			'z': 0.5012284304436191
		},
		'letterOrthogVtr': {
			'x': - 0.7742138875199837,
			'y': 0.5025672635389127,
			'z': 0.38473237710154257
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
		'letterVtr': {
			'x': 0.7859662865752849,
			'y': - 0.5960025091913941,
			'z': 0.16443237334728092
		},
		'letterOrthogVtr': {
			'x': 0.1104827449739097,
			'y': - 0.12628372845978544,
			'z': - 0.9858224906083881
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
		'letterVtr': {
			'x': - 0.6149841494826863,
			'y': 0.3512812810777557,
			'z': - 0.7059716406835529
		},
		'letterOrthogVtr': {
			'x': - 0.7788428265386105,
			'y': - 0.130625155549555,
			'z': 0.6134663155275945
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
		'letterVtr': {
			'x': 0.11518881432819698,
			'y': - 0.7294336136799519,
			'z': 0.6742834272673998
		},
		'letterOrthogVtr': {
			'x': - 0.47876551810457224,
			'y': 0.5539883561369473,
			'z': 0.6810877182410083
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
		'letterVtr': {
			'x': - 0.2543295528020003,
			'y': 0.8098781912190742,
			'z': 0.5285960593489658
		},
		'letterOrthogVtr': {
			'x': - 0.8782292808169787,
			'y': 0.03548576910780932,
			'z': - 0.4769214720543832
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
		'letterVtr': {
			'x': 0.8263659047882809,
			'y': - 0.47698328972501114,
			'z': - 0.29934316883228107
		},
		'letterOrthogVtr': {
			'x': 0.016614178858721546,
			'y': - 0.5106849793530923,
			'z': 0.859607364396084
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
		'letterVtr': {
			'x': - 0.4058233781528897,
			'y': - 0.913951522644706,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.4293152871018079,
			'y': - 0.19062956380900187,
			'z': 0.8828073140061097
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
		'letterVtr': {
			'x': 0.5798717192666281,
			'y': 0.1744381122386055,
			'z': 0.7958141329439912
		},
		'letterOrthogVtr': {
			'x': - 0.6143404989039325,
			'y': - 0.5479489035110909,
			'z': 0.5677479639307044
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
		'letterVtr': {
			'x': - 0.8532101839025971,
			'y': - 0.5215672363990058,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.04965168392999577,
			'y': 0.08122312795080712,
			'z': 0.9954584440190372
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
		'letterVtr': {
			'x': - 0.3705148135544365,
			'y': - 0.010258782060221891,
			'z': 0.9287699017126696
		},
		'letterOrthogVtr': {
			'x': 0.8944622437137295,
			'y': - 0.2734171112900876,
			'z': 0.3538083913990517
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
		'letterVtr': {
			'x': 0.7676256964077843,
			'y': 0.6291566927531418,
			'z': - 0.1221173459357548
		},
		'letterOrthogVtr': {
			'x': - 0.637271923197336,
			'y': 0.7695394677160246,
			'z': - 0.041152199597425214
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
		'letterVtr': {
			'x': - 0.7141447063741306,
			'y': 0.009541275841851417,
			'z': 0.6999330699524893
		},
		'letterOrthogVtr': {
			'x': 0.6390537235496015,
			'y': - 0.3991774019848172,
			'z': 0.6574707142999154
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
		'letterVtr': {
			'x': 0.1831626755519639,
			'y': 0.9830826182395078,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.14776543282522034,
			'y': 0.027530862135299688,
			'z': 0.9886391801319946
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
		'letterVtr': {
			'x': 0.6730522902288057,
			'y': 0.5056346416950788,
			'z': 0.539753854766827
		},
		'letterOrthogVtr': {
			'x': 0.6058413359653507,
			'y': - 0.7955197454268375,
			'z': - 0.010227916295075468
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
		'letterVtr': {
			'x': 0.15620869684243763,
			'y': - 0.8473356015377146,
			'z': 0.5075640071926957
		},
		'letterOrthogVtr': {
			'x': - 0.8364881613919747,
			'y': 0.15977762286431565,
			'z': 0.5241742716720296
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
		'letterVtr': {
			'x': - 0.19231254432387207,
			'y': - 0.5488164608335506,
			'z': - 0.8135209755217222
		},
		'letterOrthogVtr': {
			'x': - 0.9441403986102002,
			'y': 0.32954232227798425,
			'z': 0.0008749513161024625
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
		'letterVtr': {
			'x': 0.5497886641806989,
			'y': - 0.711103528504961,
			'z': - 0.4382512937644302
		},
		'letterOrthogVtr': {
			'x': 0.7929493178907092,
			'y': 0.6092562128989575,
			'z': 0.0061843593588292445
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
		'letterVtr': {
			'x': - 0.4738220600129709,
			'y': - 0.3037842007921125,
			'z': - 0.8265638600823061
		},
		'letterOrthogVtr': {
			'x': - 0.8784149563369584,
			'y': 0.09665284444031987,
			'z': 0.4680228542978802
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
		'letterVtr': {
			'x': 0.7996715670699305,
			'y': - 0.5008368122827356,
			'z': 0.33119159452255054
		},
		'letterOrthogVtr': {
			'x': - 0.05485793894214788,
			'y': - 0.6102179952993386,
			'z': - 0.7903319585768224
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
		'letterVtr': {
			'x': - 0.6427354032293833,
			'y': 0.7217917568115345,
			'z': - 0.25672526411415125
		},
		'letterOrthogVtr': {
			'x': - 0.6982231307682477,
			'y': - 0.6898216949319143,
			'z': - 0.1913909320251287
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
		'letterVtr': {
			'x': - 0.9287012931211859,
			'y': - 0.08738463402792515,
			'z': - 0.3603856738146543
		},
		'letterOrthogVtr': {
			'x': 0.26760218829361915,
			'y': 0.5148543329574655,
			'z': - 0.8144409644998152
		},
		'shortNameVtr': {
			'x': - 0.8849571973123159,
			'y': - 0.3965626213405718,
			'z': 0.24410826753845305
		},
		'shortNameOrthogVtr': {
			'x': - 0.3885199891249194,
			'y': 0.3397780831436389,
			'z': - 0.8565063177032654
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
		'letterVtr': {
			'x': - 0.21562487682357162,
			'y': - 0.8288230571383556,
			'z': 0.516292797209732
		},
		'letterOrthogVtr': {
			'x': 0.9327838544163873,
			'y': - 0.33122069565559137,
			'z': - 0.14215179108802561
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
		'letterVtr': {
			'x': - 0.7505901311992695,
			'y': 0.6259917134770204,
			'z': 0.21153919165102075
		},
		'letterOrthogVtr': {
			'x': - 0.33859520914803654,
			'y': - 0.08946436647085242,
			'z': - 0.9366693181021605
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
		'letterVtr': {
			'x': - 0.6676681343828947,
			'y': - 0.7361977178265586,
			'z': 0.1105991979927139
		},
		'letterOrthogVtr': {
			'x': - 0.6943602800242024,
			'y': 0.6694045544675821,
			'z': 0.26412372854927113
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
		'letterVtr': {
			'x': - 0.46268196423512264,
			'y': - 0.45910139594672755,
			'z': 0.7583873075225447
		},
		'letterOrthogVtr': {
			'x': 0.6513688983071694,
			'y': - 0.7563473608271052,
			'z': - 0.06047502036359545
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
		'letterVtr': {
			'x': 0.417351502682528,
			'y': - 0.9067211368907477,
			'z': - 0.06061767996373614
		},
		'letterOrthogVtr': {
			'x': - 0.05890757113129695,
			'y': 0.03957081035318848,
			'z': - 0.9974788464079845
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
		'letterVtr': {
			'x': - 0.7914776802063302,
			'y': 0.6096612575085676,
			'z': 0.04331550332476968
		},
		'letterOrthogVtr': {
			'x': 0.5570166728339098,
			'y': 0.7486731644121468,
			'z': - 0.3594731131449803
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
		'letterVtr': {
			'x': - 0.03699933893347036,
			'y': - 0.6176913525454737,
			'z': - 0.7855497704849956
		},
		'letterOrthogVtr': {
			'x': 0.7294082712700032,
			'y': - 0.5540196782981487,
			'z': 0.40128016380245013
		},
		'shortNameVtr': {
			'x': - 0.18854322553327296,
			'y': - 0.48834105742974565,
			'z': - 0.852041350953055
		},
		'shortNameOrthogVtr': {
			'x': 0.7055897032866323,
			'y': - 0.6708229442851807,
			'z': 0.22834129726451893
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
		'letterVtr': {
			'x': - 0.6539041471058165,
			'y': - 0.29525797634522427,
			'z': - 0.6965860275675487
		},
		'letterOrthogVtr': {
			'x': 0.7474439150431433,
			'y': - 0.3947393802761945,
			'z': - 0.534329875193353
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
		'letterVtr': {
			'x': 0.9843203017377071,
			'y': 0.17292951784908883,
			'z': - 0.034769605167025666
		},
		'letterOrthogVtr': {
			'x': 0.1742146010904005,
			'y': - 0.9839693529555537,
			'z': 0.038125912594217985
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
		'letterVtr': {
			'x': - 0.4826516281796938,
			'y': 0.41982596270750805,
			'z': 0.7686309692252874
		},
		'letterOrthogVtr': {
			'x': 0.7011700239317443,
			'y': - 0.3406497655081891,
			'z': 0.6263532029125204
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
		'letterVtr': {
			'x': - 0.7789073356355964,
			'y': 0.32497640266608974,
			'z': 0.53637086069553
		},
		'letterOrthogVtr': {
			'x': 0.14361792562740622,
			'y': 0.924969002204916,
			'z': - 0.35186110384429126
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
		'letterVtr': {
			'x': 0.11904182630928486,
			'y': - 0.9736336261515652,
			'z': 0.1945934367236068
		},
		'letterOrthogVtr': {
			'x': - 0.02268847397012301,
			'y': 0.19326841237071593,
			'z': 0.9808835577827829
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
		'letterVtr': {
			'x': 0.18248840784817302,
			'y': - 0.706473135168075,
			'z': - 0.6838082262497504
		},
		'letterOrthogVtr': {
			'x': 0.7893069174050507,
			'y': 0.5199602863511142,
			'z': - 0.32655151317089925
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
		'letterVtr': {
			'x': 0.357304695460722,
			'y': - 0.010494393519225112,
			'z': - 0.9339289171593224
		},
		'letterOrthogVtr': {
			'x': - 0.004189148593874454,
			'y': - 0.999944821753427,
			'z': 0.009633508320722677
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
		'letterVtr': {
			'x': 0.7594105069008503,
			'y': 0.19000405590726013,
			'z': 0.6222492593385581
		},
		'letterOrthogVtr': {
			'x': - 0.41894732930086553,
			'y': - 0.5889241638481366,
			'z': 0.691123335235792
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
		'letterVtr': {
			'x': 0.7094476937428433,
			'y': 0.6502020472042918,
			'z': 0.2718846587329063
		},
		'letterOrthogVtr': {
			'x': - 0.5440278736213239,
			'y': 0.7504973576571292,
			'z': - 0.3752164560260227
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
		'letterVtr': {
			'x': 0.05475645133181739,
			'y': - 0.026380551467981114,
			'z': - 0.9981511897211721
		},
		'letterOrthogVtr': {
			'x': 0.11332002128312736,
			'y': 0.9933564707608347,
			'z': - 0.020037334502636988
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
		'letterVtr': {
			'x': - 0.15040337326741107,
			'y': - 0.9460830131067566,
			'z': 0.2868898004820396
		},
		'letterOrthogVtr': {
			'x': - 0.4993523843933233,
			'y': - 0.17775321845389735,
			'z': - 0.8479687432505895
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
		'letterVtr': {
			'x': 0.8772925697905829,
			'y': - 0.24278718042080122,
			'z': 0.4140194826497332
		},
		'letterOrthogVtr': {
			'x': - 0.19967494449591452,
			'y': 0.5997997336308755,
			'z': 0.7748355929336781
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
		'letterVtr': {
			'x': - 0.3634277775889088,
			'y': 0.2201930434467548,
			'z': - 0.9052266423909772
		},
		'letterOrthogVtr': {
			'x': - 0.9228289207357936,
			'y': 0.048100990765072904,
			'z': 0.3821950781224542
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
		'letterVtr': {
			'x': 0.03679147409881819,
			'y': 0.9298751720461292,
			'z': 0.3660308072359722
		},
		'letterOrthogVtr': {
			'x': - 0.19033595886597918,
			'y': - 0.35305319220810255,
			'z': 0.9160380266311201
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
		'letterVtr': {
			'x': - 0.5512460186532981,
			'y': 0.7852231125684193,
			'z': 0.2820505103828944
		},
		'letterOrthogVtr': {
			'x': 0.5321836975576996,
			'y': 0.07055664955213145,
			'z': 0.8436837507370831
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
		'letterVtr': {
			'x': 0.05248532739287969,
			'y': 0.853456386198294,
			'z': 0.5185146933943248
		},
		'letterOrthogVtr': {
			'x': 0.36880827138388966,
			'y': 0.4659564989905522,
			'z': - 0.804279180389058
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
		'letterVtr': {
			'x': - 0.8600577327423425,
			'y': 0.4847472057841694,
			'z': 0.15912524260638689
		},
		'letterOrthogVtr': {
			'x': - 0.15981859975328522,
			'y': - 0.5521663185456198,
			'z': 0.818272797932741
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
		'letterVtr': {
			'x': 0.39263880816212293,
			'y': 0.2288895539703734,
			'z': 0.8907549261206873
		},
		'letterOrthogVtr': {
			'x': 0.7724347902962743,
			'y': - 0.6077607965549902,
			'z': - 0.1843130730870566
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
		'letterVtr': {
			'x': 0.7610207699902365,
			'y': - 0.34566947681529603,
			'z': 0.5489626585130423
		},
		'letterOrthogVtr': {
			'x': 0.48106028031050485,
			'y': - 0.2670292216074228,
			'z': - 0.8350307787832209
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
		'letterVtr': {
			'x': - 0.7641967153390422,
			'y': 0.6046341118987744,
			'z': - 0.2245461444634469
		},
		'letterOrthogVtr': {
			'x': 0.19555087044632416,
			'y': 0.5489562918349498,
			'z': 0.8126541987355423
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
		'letterVtr': {
			'x': - 0.6169968450430743,
			'y': - 0.7051727190647101,
			'z': - 0.34935129811377
		},
		'letterOrthogVtr': {
			'x': 0.7419169578362228,
			'y': - 0.6692613075310307,
			'z': 0.0406020925187337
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
		'letterVtr': {
			'x': 0.30283156071690315,
			'y': - 0.9522182544943012,
			'z': 0.03966663133656423
		},
		'letterOrthogVtr': {
			'x': 0.14708243578917168,
			'y': 0.0055728818764222005,
			'z': - 0.9891085380633997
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
		'letterVtr': {
			'x': 0.1914326343891916,
			'y': - 0.10860705528314056,
			'z': - 0.9754783718942922
		},
		'letterOrthogVtr': {
			'x': - 0.9080955402979296,
			'y': 0.3575352800021468,
			'z': - 0.21801608483045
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
		'letterVtr': {
			'x': 0.3216104080327023,
			'y': - 0.758858904116652,
			'z': - 0.5663037251227581
		},
		'letterOrthogVtr': {
			'x': 0.8731009518651274,
			'y': 0.469111404954878,
			'z': - 0.1327750638993202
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
		'letterVtr': {
			'x': - 0.46622292158866613,
			'y': 0.5753093429429567,
			'z': 0.6720530836979115
		},
		'letterOrthogVtr': {
			'x': 0.8714055104474641,
			'y': 0.16760159747389425,
			'z': 0.4610446191921052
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
		'letterVtr': {
			'x': - 0.1951146087804355,
			'y': - 0.4891061678494325,
			'z': - 0.8501208420054763
		},
		'letterOrthogVtr': {
			'x': - 0.8582195030202804,
			'y': 0.5047123191086132,
			'z': - 0.0934064214903231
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
		'serialNo': 554,
		'main': false,
		'letterVtr': {
			'x': 0.37163824493843906,
			'y': 0.0077668533054536925,
			'z': - 0.9283451356520419
		},
		'letterOrthogVtr': {
			'x': 0.7931423105639753,
			'y': - 0.5223664179387578,
			'z': 0.3131430992422943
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
		'letterVtr': {
			'x': - 0.9424032486367353,
			'y': 0.308947121825421,
			'z': - 0.1281709517586415
		},
		'letterOrthogVtr': {
			'x': 0.012167183295109282,
			'y': 0.4146069095114758,
			'z': 0.9099192657791163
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
		'letterVtr': {
			'x': - 0.1278499258886184,
			'y': 0.9917935251100779,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.5548058792603291,
			'y': 0.0715188078467544,
			'z': 0.8289001727966716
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
		'letterVtr': {
			'x': 0.9700963268636212,
			'y': - 0.24272024350208146,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.16952190289354846,
			'y': - 0.6775395943377609,
			'z': 0.715683185874848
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
		'letterVtr': {
			'x': - 0.916918440489717,
			'y': - 0.2786508088344355,
			'z': 0.2856821664469442
		},
		'letterOrthogVtr': {
			'x': 0.32438628992933277,
			'y': - 0.9373833967729841,
			'z': 0.12683021075526435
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
		'letterVtr': {
			'x': 0.12018316140804534,
			'y': 0.19029935236417253,
			'z': 0.9743419133978298
		},
		'letterOrthogVtr': {
			'x': - 0.43816195083402454,
			'y': 0.8908572850152756,
			'z': - 0.11994749925085457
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
		'letterVtr': {
			'x': - 0.48704601831929795,
			'y': - 0.07246664649618412,
			'z': 0.8703647288263211
		},
		'letterOrthogVtr': {
			'x': 0.7703275218391299,
			'y': - 0.5052474332996217,
			'z': 0.3889994090501032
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
		'letterVtr': {
			'x': 0.42656581820886197,
			'y': 0.903277481690252,
			'z': - 0.046167020773716816
		},
		'letterOrthogVtr': {
			'x': 0.577924791599167,
			'y': - 0.3114738459189667,
			'z': - 0.7543122553448987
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
		'letterVtr': {
			'x': - 0.48471633728283564,
			'y': - 0.358827675847337,
			'z': 0.7976796170249747
		},
		'letterOrthogVtr': {
			'x': - 0.48487242260202684,
			'y': 0.8692570434849491,
			'z': 0.09638945041780461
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
		'letterVtr': {
			'x': 0.2888699699458879,
			'y': - 0.8974782261468507,
			'z': 0.33329712578383325
		},
		'letterOrthogVtr': {
			'x': 0.5756731043403476,
			'y': 0.4410026623015241,
			'z': 0.6885616376056072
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
		'letterVtr': {
			'x': 0.04969349570425069,
			'y': - 0.20681667923210226,
			'z': 0.9771168904875698
		},
		'letterOrthogVtr': {
			'x': 0.9535036817202419,
			'y': 0.30099699015127374,
			'z': 0.015216466929532935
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
		'letterVtr': {
			'x': 0.004418017402090713,
			'y': - 0.6183267872858486,
			'z': 0.7859086876011716
		},
		'letterOrthogVtr': {
			'x': 0.398275696275022,
			'y': - 0.7198048145134318,
			'z': - 0.5685573838760084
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
		'letterVtr': {
			'x': - 0.3206798536621256,
			'y': - 0.9150527266457058,
			'z': 0.24462816459577302
		},
		'letterOrthogVtr': {
			'x': 0.6990160112755976,
			'y': - 0.054347929913408255,
			'z': 0.7130378100034253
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
		'letterVtr': {
			'x': 0.03828584391939886,
			'y': 0.9396823310706367,
			'z': - 0.33989897150334847
		},
		'letterOrthogVtr': {
			'x': 0.8578967458701134,
			'y': 0.14350831919751644,
			'z': 0.4933746403561641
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
		'letterVtr': {
			'x': - 0.8260157367258276,
			'y': - 0.5378725124762727,
			'z': - 0.16849677446096653
		},
		'letterOrthogVtr': {
			'x': 0.5555577143846766,
			'y': - 0.8273956432108519,
			'z': - 0.08229262168247134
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
		'letterVtr': {
			'x': 0.6647085377519651,
			'y': - 0.44216701647256273,
			'z': - 0.6022050227151851
		},
		'letterOrthogVtr': {
			'x': - 0.7421322391416986,
			'y': - 0.4836107161443347,
			'z': - 0.464069407370161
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
		'letterVtr': {
			'x': 0.6885201126245395,
			'y': - 0.7244269567979091,
			'z': - 0.033847286095221245
		},
		'letterOrthogVtr': {
			'x': 0.24708540215150376,
			'y': 0.1904473099438339,
			'z': 0.9500940091268795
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
		'letterVtr': {
			'x': - 0.8202613007023566,
			'y': 0.5336517360337872,
			'z': - 0.20588157566475832
		},
		'letterOrthogVtr': {
			'x': - 0.4756341923925025,
			'y': - 0.43643578213769185,
			'z': 0.7637381246847598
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
		'letterVtr': {
			'x': 0.8402996594228082,
			'y': - 0.5421217051364301,
			'z': 0.0007342982245954754
		},
		'letterOrthogVtr': {
			'x': 0.23299578700866547,
			'y': 0.3623705521354519,
			'z': 0.902441436427462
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
		'letterVtr': {
			'x': - 0.37456434243244585,
			'y': - 0.759049650019808,
			'z': - 0.5324896075821166
		},
		'letterOrthogVtr': {
			'x': - 0.8965008798254983,
			'y': 0.14992477830714374,
			'z': 0.4169037458714676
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
		'letterVtr': {
			'x': - 0.9137675506198834,
			'y': 0.3755954623549409,
			'z': 0.15478020575163057
		},
		'letterOrthogVtr': {
			'x': - 0.30562269517285723,
			'y': - 0.8866026417411313,
			'z': 0.3471750622566748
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
		'letterVtr': {
			'x': 0.7751228455055292,
			'y': - 0.007154776774026206,
			'z': - 0.6317700400816146
		},
		'letterOrthogVtr': {
			'x': - 0.4272476094721509,
			'y': 0.7307100018727346,
			'z': - 0.5324681900015062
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
		'letterVtr': {
			'x': - 0.874200852922127,
			'y': 0.48047885341473096,
			'z': - 0.07009236885347069
		},
		'letterOrthogVtr': {
			'x': - 0.07418605007370864,
			'y': 0.010493376733160642,
			'z': 0.9971892092372425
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
		'letterVtr': {
			'x': 0.7162896563445186,
			'y': 0.12151313310623565,
			'z': 0.6871416787654187
		},
		'letterOrthogVtr': {
			'x': 0.379224163515717,
			'y': 0.7588269688937876,
			'z': - 0.5295003919595067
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
		'letterVtr': {
			'x': - 0.24835474477511701,
			'y': - 0.35578818898609615,
			'z': - 0.9009631986522426
		},
		'letterOrthogVtr': {
			'x': - 0.7704298622142631,
			'y': - 0.491233041039579,
			'z': 0.40635935672692314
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
		'letterVtr': {
			'x': - 0.30420046690213487,
			'y': - 0.5599149224167593,
			'z': 0.7706862887008938
		},
		'letterOrthogVtr': {
			'x': 0.48460121319993366,
			'y': - 0.7874800281590763,
			'z': - 0.38083706413075497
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
		'letterVtr': {
			'x': - 0.7742568117021273,
			'y': 0.18782147560235912,
			'z': - 0.6043587368735635
		},
		'letterOrthogVtr': {
			'x': - 0.6058814569333524,
			'y': 0.055922275258141335,
			'z': 0.7935870206059767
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
		'letterVtr': {
			'x': 0.0631821218647058,
			'y': 0.7828921842905512,
			'z': 0.6189409077233814
		},
		'letterOrthogVtr': {
			'x': 0.9688314623071336,
			'y': 0.10073269747217328,
			'z': - 0.22631509296509844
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
		'letterVtr': {
			'x': - 0.6685078814245152,
			'y': 0.39426060742663505,
			'z': 0.6305995448023154
		},
		'letterOrthogVtr': {
			'x': 0.7065147812076528,
			'y': 0.07189493095253441,
			'z': 0.7040369186615381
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
		'letterVtr': {
			'x': - 0.35151322108137856,
			'y': 0.13046929548215205,
			'z': - 0.927047042140465
		},
		'letterOrthogVtr': {
			'x': - 0.89183640006933,
			'y': - 0.34782964209256595,
			'z': 0.28920991613901414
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
		'letterVtr': {
			'x': 0.14587761145524816,
			'y': 0.8814606549061327,
			'z': 0.4491623718974721
		},
		'letterOrthogVtr': {
			'x': - 0.044250918648751,
			'y': - 0.44775102752454915,
			'z': 0.8930626369686796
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
		'letterVtr': {
			'x': - 0.4796284497674495,
			'y': - 0.6837296965634015,
			'z': - 0.5499729558905526
		},
		'letterOrthogVtr': {
			'x': - 0.5673913905937715,
			'y': - 0.23644685508926747,
			'z': 0.7887711294149025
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
		'letterVtr': {
			'x': - 0.03282704420629936,
			'y': - 0.7073161533803722,
			'z': - 0.7061347210949703
		},
		'letterOrthogVtr': {
			'x': - 0.9313594783411645,
			'y': - 0.23468482343845062,
			'z': 0.2783748475558401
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
		'letterVtr': {
			'x': - 0.9556017864644645,
			'y': 0.1936101868402716,
			'z': - 0.2221268134593375
		},
		'letterOrthogVtr': {
			'x': 0.05077880701042636,
			'y': - 0.6343565023926206,
			'z': - 0.7713710784251631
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
		'letterVtr': {
			'x': - 0.08798536685083219,
			'y': - 0.8549182901922343,
			'z': - 0.5112468017649707
		},
		'letterOrthogVtr': {
			'x': - 0.7867928963677365,
			'y': - 0.25511985440608365,
			'z': 0.5620238412319242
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
		'letterVtr': {
			'x': - 0.3930813035889015,
			'y': 0.9055358368955072,
			'z': 0.15966194558129224
		},
		'letterOrthogVtr': {
			'x': - 0.919391023784216,
			'y': - 0.389781162427206,
			'z': - 0.0528279358096401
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
		'letterVtr': {
			'x': - 0.84675004432784,
			'y': - 0.5288335555368199,
			'z': - 0.057874285905627584
		},
		'letterOrthogVtr': {
			'x': 0.5099306370975379,
			'y': - 0.8378231502763352,
			'z': 0.19499516458193553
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
		'letterVtr': {
			'x': 0.04110037606401677,
			'y': 0.3657153602207989,
			'z': - 0.9298188180425085
		},
		'letterOrthogVtr': {
			'x': 0.12305836282653487,
			'y': - 0.9253728443313738,
			'z': - 0.3585271793218971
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
		'letterVtr': {
			'x': - 0.8586511999381748,
			'y': 0.028890370273041158,
			'z': - 0.5117455064289467
		},
		'letterOrthogVtr': {
			'x': - 0.1240987923832754,
			'y': 0.9569871449322693,
			'z': 0.2622500603687184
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
		'letterVtr': {
			'x': - 0.6844823559430511,
			'y': - 0.7082746080035609,
			'z': - 0.17271648462162714
		},
		'letterOrthogVtr': {
			'x': 0.7186629244207797,
			'y': - 0.6157292568183461,
			'z': - 0.32311156488262716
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
		'letterVtr': {
			'x': - 0.3514651509534704,
			'y': - 0.09543846040923644,
			'z': - 0.9313236536993834
		},
		'letterOrthogVtr': {
			'x': - 0.925062590693428,
			'y': - 0.11759214244920138,
			'z': 0.36115272577369545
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
		'letterVtr': {
			'x': - 0.31487911008149166,
			'y': 0.649974776540956,
			'z': 0.6916530458942707
		},
		'letterOrthogVtr': {
			'x': 0.733090376315257,
			'y': 0.6294055819036486,
			'z': - 0.25773457979573544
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
		'letterVtr': {
			'x': - 0.4909411920086202,
			'y': - 0.14028519118770186,
			'z': 0.859823709328014
		},
		'letterOrthogVtr': {
			'x': - 0.44323451385500506,
			'y': 0.8898896424045221,
			'z': - 0.10788693187253694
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
		'letterVtr': {
			'x': 0.7312193457202657,
			'y': 0.6816199428578879,
			'z': 0.026693106653894568
		},
		'letterOrthogVtr': {
			'x': 0.4537573903463305,
			'y': - 0.5152487098883765,
			'z': 0.7270646447630714
		},
		'shortNameVtr': {
			'x': 0.7312193457202657,
			'y': 0.6816199428578879,
			'z': 0.026693106653894568
		},
		'shortNameOrthogVtr': {
			'x': 0.4537573903463305,
			'y': - 0.5152487098883765,
			'z': 0.7270646447630714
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
		'letterVtr': {
			'x': 0.17152773180469322,
			'y': 0.8904468388629856,
			'z': - 0.4215242156517865
		},
		'letterOrthogVtr': {
			'x': 0.8754443190412154,
			'y': 0.05847736724972488,
			'z': 0.47976832094043464
		},
		'shortNameVtr': {
			'x': 0.8886394802429428,
			'y': 0.30350773611341736,
			'z': 0.343806527385477
		},
		'shortNameOrthogVtr': {
			'x': 0.07838617654377769,
			'y': - 0.839165197944273,
			'z': 0.5381982700511001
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
		'letterVtr': {
			'x': 0.8945891185001442,
			'y': - 0.4246478300666545,
			'z': - 0.13922833576832108
		},
		'letterOrthogVtr': {
			'x': - 0.132063577734887,
			'y': 0.04642617645252634,
			'z': - 0.990153433350539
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
		'letterVtr': {
			'x': 0.703348733659595,
			'y': 0.4838900458047295,
			'z': - 0.5207215978145527
		},
		'letterOrthogVtr': {
			'x': - 0.31960388970442927,
			'y': 0.869589691355376,
			'z': 0.37638693172619697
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
		'letterVtr': {
			'x': - 0.37264101199310135,
			'y': 0.9278854579739675,
			'z': - 0.012932635508585177
		},
		'letterOrthogVtr': {
			'x': - 0.7187780286838298,
			'y': - 0.2974215848831788,
			'z': - 0.6284095371069457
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
		'letterVtr': {
			'x': 0.5313095705678154,
			'y': - 0.7889088469547417,
			'z': 0.30876037864270006
		},
		'letterOrthogVtr': {
			'x': - 0.4607274735485686,
			'y': 0.03677664654552773,
			'z': 0.8867793825898402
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
		'letterVtr': {
			'x': 0.29639894920511345,
			'y': - 0.909878806355177,
			'z': - 0.2902898907226756
		},
		'letterOrthogVtr': {
			'x': 0.8139359420379625,
			'y': 0.08163481580932438,
			'z': 0.5751904372523525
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
		'letterVtr': {
			'x': - 0.339088477755205,
			'y': 0.4150240523362474,
			'z': - 0.8442594626274897
		},
		'letterOrthogVtr': {
			'x': 0.615209130631545,
			'y': - 0.5811094688617027,
			'z': - 0.532756521111519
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
		'letterVtr': {
			'x': - 0.10742704512470196,
			'y': 0.9938795076889477,
			'z': 0.025747896452915784
		},
		'letterOrthogVtr': {
			'x': - 0.9439397806256566,
			'y': - 0.11009172135218552,
			'z': 0.311219381533509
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
		'letterVtr': {
			'x': 0.6119020982011266,
			'y': 0.7315451600756275,
			'z': 0.3006950298674441
		},
		'letterOrthogVtr': {
			'x': - 0.7906604102688718,
			'y': 0.5557713470104613,
			'z': 0.2568546777375028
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
		'letterVtr': {
			'x': 0.9232342011699731,
			'y': - 0.0010604467803012815,
			'z': - 0.38423623624362613
		},
		'letterOrthogVtr': {
			'x': 0.2030137251337076,
			'y': 0.850366870365546,
			'z': 0.4854499080152782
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
		'letterVtr': {
			'x': 0.8174841498582657,
			'y': 0.4714378162861503,
			'z': 0.3308565400681308
		},
		'letterOrthogVtr': {
			'x': 0.5612820336604737,
			'y': - 0.7809225229577267,
			'z': - 0.2740848259705413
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
		'letterVtr': {
			'x': 0.37105005287377807,
			'y': - 0.11744790268177788,
			'z': 0.9211557134480675
		},
		'letterOrthogVtr': {
			'x': - 0.8130848538550842,
			'y': 0.43808373659956257,
			'z': 0.3833740473198745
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
		'letterVtr': {
			'x': - 0.24919978382182567,
			'y': 0.6444820501231554,
			'z': 0.722870911582566
		},
		'letterOrthogVtr': {
			'x': 0.3723688315174058,
			'y': 0.7528022201236877,
			'z': - 0.5427985544299178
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
		'letterVtr': {
			'x': - 0.8817643939083409,
			'y': - 0.4335924459168471,
			'z': - 0.18571253183159794
		},
		'letterOrthogVtr': {
			'x': 0.1858348105801944,
			'y': - 0.6812095502771353,
			'z': 0.7081094348953744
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
		'letterVtr': {
			'x': - 0.3767871085387707,
			'y': 0.8838299033007603,
			'z': - 0.2772655349486504
		},
		'letterOrthogVtr': {
			'x': 0.42950660262048823,
			'y': 0.43190194802442067,
			'z': 0.7930856105100613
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
		'serialNo': 613,
		'main': false,
		'letterVtr': {
			'x': 0.8549299157195329,
			'y': - 0.5146495824221617,
			'z': 0.06504342027051718
		},
		'letterOrthogVtr': {
			'x': - 0.17741647228273463,
			'y': - 0.17226351363450396,
			'z': 0.9689420401825101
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
		'letterVtr': {
			'x': - 0.024666989429445015,
			'y': 0.5181735841926328,
			'z': 0.8549196899577456
		},
		'letterOrthogVtr': {
			'x': 0.5423912117124472,
			'y': 0.7253046904057432,
			'z': - 0.42396329974719776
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
		'letterVtr': {
			'x': 0.713843284803687,
			'y': 0.6736217331355839,
			'z': - 0.19147199635480477
		},
		'letterOrthogVtr': {
			'x': 0.4011512154068475,
			'y': - 0.1692152841783316,
			'z': 0.9002465717668997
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
		'letterVtr': {
			'x': 0.7707808281189588,
			'y': - 0.6130017223728139,
			'z': - 0.17356786388100764
		},
		'letterOrthogVtr': {
			'x': - 0.568582514601587,
			'y': - 0.5389607034841637,
			'z': - 0.6214783054855509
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
		'letterVtr': {
			'x': 0.0035888036070112206,
			'y': 0.9336011230279635,
			'z': - 0.3582960557550074
		},
		'letterOrthogVtr': {
			'x': 0.9821001788437569,
			'y': - 0.07076760464883482,
			'z': - 0.17455997492932543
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
		'letterVtr': {
			'x': 0.6546450853844691,
			'y': - 0.7405223494606485,
			'z': 0.15187646997228466
		},
		'letterOrthogVtr': {
			'x': - 0.19666247580465712,
			'y': - 0.3608316011974335,
			'z': - 0.9116602580938137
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
		'letterVtr': {
			'x': 0.06978368694288055,
			'y': 0.7046043542539804,
			'z': - 0.7061607047995442
		},
		'letterOrthogVtr': {
			'x': 0.3639883748413316,
			'y': - 0.6770663181339678,
			'z': - 0.6396043025409371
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
		'letterVtr': {
			'x': - 0.12255815616858462,
			'y': 0.9181772396821394,
			'z': - 0.37673605466724835
		},
		'letterOrthogVtr': {
			'x': - 0.8834757644813892,
			'y': 0.07200955544951018,
			'z': 0.46290949169139883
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
		'letterVtr': {
			'x': 0.49506334472301927,
			'y': 0.4255319082463923,
			'z': - 0.757518897306094
		},
		'letterOrthogVtr': {
			'x': - 0.30880385560491086,
			'y': - 0.7287579563989072,
			'z': - 0.6111890212927827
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
		'letterVtr': {
			'x': - 0.8076764909615495,
			'y': - 0.5675379877810363,
			'z': - 0.15987281937055559
		},
		'letterOrthogVtr': {
			'x': 0.5767795429722891,
			'y': - 0.8167729821470169,
			'z': - 0.014396334371860053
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
		'letterVtr': {
			'x': - 0.19146226780951037,
			'y': 0.6624592710608627,
			'z': - 0.724216759120327
		},
		'letterOrthogVtr': {
			'x': 0.9440225455767594,
			'y': 0.32624382768851323,
			'z': 0.048850776226412734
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
		'letterVtr': {
			'x': 0.03475690485611772,
			'y': 0.4953376937830901,
			'z': 0.8680049116695552
		},
		'letterOrthogVtr': {
			'x': - 0.6716560662110677,
			'y': - 0.631564191636941,
			'z': 0.3873045320724396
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
		'serialNo': 625,
		'main': false,
		'letterVtr': {
			'x': - 0.9609474106036499,
			'y': 0.2461163481051907,
			'z': 0.12651805108167252
		},
		'letterOrthogVtr': {
			'x': - 0.024260877105577672,
			'y': 0.38050172084634065,
			'z': - 0.9244619247297541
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
		'letterVtr': {
			'x': 0.524734197877098,
			'y': - 0.8382713324711046,
			'z': - 0.14817285424597085
		},
		'letterOrthogVtr': {
			'x': 0.7679464854096575,
			'y': 0.39104434973128466,
			'z': 0.5072893770720927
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
		'letterVtr': {
			'x': - 0.21726644196188424,
			'y': 0.46893340324649013,
			'z': 0.8560938946849741
		},
		'letterOrthogVtr': {
			'x': - 0.9277244460927047,
			'y': 0.17350983240455314,
			'z': - 0.33048704994436273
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
		'letterVtr': {
			'x': 0.9989627081137118,
			'y': 0.0455357859064604,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.005989666582074059,
			'y': - 0.1314011261783888,
			'z': 0.9913111862242284
		},
		'shortNameVtr': {
			'x': - 0.3552047664057743,
			'y': - 0.13897773661263896,
			'z': 0.9243996768977406
		},
		'shortNameOrthogVtr': {
			'x': - 0.9336979930524992,
			'y': 0.004995246249765828,
			'z': - 0.3580266823640935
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
		'letterVtr': {
			'x': 0.7896822205688413,
			'y': 0.11540753369508722,
			'z': - 0.6025637656579439
		},
		'letterOrthogVtr': {
			'x': - 0.5176437565508201,
			'y': - 0.40184793880378045,
			'z': - 0.7553563234547713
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
		'letterVtr': {
			'x': 0.36279565469309966,
			'y': 0.6059065267496787,
			'z': 0.7079947695978737
		},
		'letterOrthogVtr': {
			'x': 0.852440721280842,
			'y': - 0.5227178029055837,
			'z': 0.010531629871841114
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
		'letterVtr': {
			'x': 0.9338015260805672,
			'y': - 0.35311769016431027,
			'z': - 0.05764205741145817
		},
		'letterOrthogVtr': {
			'x': 0.16420062864869547,
			'y': 0.566087623912413,
			'z': - 0.8078260676683883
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
		'letterVtr': {
			'x': - 0.841765711061232,
			'y': - 0.4270335634018094,
			'z': - 0.33026174984386475
		},
		'letterOrthogVtr': {
			'x': 0.19871220340519702,
			'y': - 0.8139202361864917,
			'z': 0.5459370928449331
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
		'letterVtr': {
			'x': 0.024558562438408347,
			'y': 0.6047986365783142,
			'z': - 0.7959996772637355
		},
		'letterOrthogVtr': {
			'x': 0.8090384229579224,
			'y': - 0.47975079323781716,
			'z': - 0.3395526565430514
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
		'letterVtr': {
			'x': 0.934121468800384,
			'y': - 0.06540522805829152,
			'z': - 0.35091200844208237
		},
		'letterOrthogVtr': {
			'x': - 0.340011405984602,
			'y': - 0.46231903993475815,
			'z': - 0.8189342764313738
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
		'letterVtr': {
			'x': 0.7204991242088152,
			'y': - 0.6873167817635829,
			'z': - 0.09206874345010625
		},
		'letterOrthogVtr': {
			'x': - 0.3944586279246559,
			'y': - 0.5154090916373641,
			'z': 0.7607600535736252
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
		'letterVtr': {
			'x': - 0.5295738918579019,
			'y': 0.844282301937707,
			'z': 0.08209072844872195
		},
		'letterOrthogVtr': {
			'x': 0.7631227634861864,
			'y': 0.43192658963228325,
			'z': 0.4807110036371452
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
		'letterVtr': {
			'x': - 0.07226690865395093,
			'y': 0.9924285023102756,
			'z': 0.099313451837024
		},
		'letterOrthogVtr': {
			'x': 0.9755314209792305,
			'y': 0.0910622538099643,
			'z': - 0.20011524832778993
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
		'letterVtr': {
			'x': 0.003965050019422836,
			'y': - 0.31879720992282873,
			'z': 0.9478146534654142
		},
		'letterOrthogVtr': {
			'x': - 0.999583700703053,
			'y': 0.025823558746369383,
			'z': 0.01286736579342539
		},
		'shortNameVtr': {
			'x': 0.09132929772942666,
			'y': - 0.3198342131026874,
			'z': 0.9430615226512185
		},
		'shortNameOrthogVtr': {
			'x': - 0.9954105965425109,
			'y': - 0.0021432148497386935,
			'z': 0.09567210105872348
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
		'letterVtr': {
			'x': 0.0032758311413320744,
			'y': 0.8876953311111254,
			'z': 0.4604196651467474
		},
		'letterOrthogVtr': {
			'x': 0.21914646173639465,
			'y': 0.4485927891629711,
			'z': - 0.8664521555281659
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
		'letterVtr': {
			'x': 0.635250379683904,
			'y': 0.5276110952324599,
			'z': - 0.5639889070709279
		},
		'letterOrthogVtr': {
			'x': 0.7484644678824669,
			'y': - 0.6006320885557314,
			'z': 0.28114415255273467
		},
		'shortNameVtr': {
			'x': 0.9648661095399074,
			'y': 0.03133695401825409,
			'z': - 0.2608666057090886
		},
		'shortNameOrthogVtr': {
			'x': 0.18104003765038318,
			'y': - 0.7988431441328602,
			'z': 0.5736498373044954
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
		'letterVtr': {
			'x': 0.5513622467107246,
			'y': 0.18889315908929277,
			'z': 0.8126001768098314
		},
		'letterOrthogVtr': {
			'x': - 0.6054598864172454,
			'y': 0.7607032560536482,
			'z': 0.23398479046509518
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
		'letterVtr': {
			'x': - 0.7456951983686736,
			'y': - 0.32482301827476584,
			'z': - 0.5817462315552854
		},
		'letterOrthogVtr': {
			'x': - 0.5136086466937874,
			'y': - 0.27595600564298756,
			'z': 0.8124373458864036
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
		'letterVtr': {
			'x': 0.4984230827625654,
			'y': 0.8262488655093336,
			'z': 0.2624637933391953
		},
		'letterOrthogVtr': {
			'x': - 0.7765642447402213,
			'y': 0.2909305650964889,
			'z': 0.5588446833277444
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
		'letterVtr': {
			'x': 0.02961972800687729,
			'y': 0.9995612396010554,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.5091718067678759,
			'y': - 0.015088150508171064,
			'z': 0.8605326367471368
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
		'letterVtr': {
			'x': - 0.6365730044420472,
			'y': 0.7510543576375998,
			'z': - 0.17519178602091437
		},
		'letterOrthogVtr': {
			'x': 0.1865655996802703,
			'y': 0.3703838414735218,
			'z': 0.9099500464263182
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
		'serialNo': 646,
		'main': false,
		'letterVtr': {
			'x': - 0.0999856177612424,
			'y': - 0.2730699837530287,
			'z': 0.9567840196272214
		},
		'letterOrthogVtr': {
			'x': - 0.8978658783375609,
			'y': 0.4391404898950572,
			'z': 0.03150388312334351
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
		'letterVtr': {
			'x': - 0.19046185355701145,
			'y': 0.525414497774914,
			'z': - 0.8292550198024503
		},
		'letterOrthogVtr': {
			'x': 0.8165040616110094,
			'y': - 0.38418746100075224,
			'z': - 0.43095372394553066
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
		'letterVtr': {
			'x': 0.3363932971084835,
			'y': 0.0499656789974612,
			'z': 0.9403951193954625
		},
		'letterOrthogVtr': {
			'x': - 0.42465285626470783,
			'y': - 0.8832524691094582,
			'z': 0.19883417080137644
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
		'letterVtr': {
			'x': - 0.9175656484867205,
			'y': - 0.3959762893312578,
			'z': - 0.03572196809516959
		},
		'letterOrthogVtr': {
			'x': - 0.22324332129697846,
			'y': 0.5874755176584393,
			'z': - 0.777839916466263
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
		'letterVtr': {
			'x': 0.17241952131763222,
			'y': 0.190092102189064,
			'z': 0.966507372632998
		},
		'letterOrthogVtr': {
			'x': 0.9826218673541636,
			'y': - 0.10167035956369005,
			'z': - 0.1552977906591278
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
		'letterVtr': {
			'x': - 0.13913286250481746,
			'y': 0.26576001293527773,
			'z': 0.953946362274031
		},
		'letterOrthogVtr': {
			'x': 0.19828110119427797,
			'y': 0.9512842921717846,
			'z': - 0.23609913251939652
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
		'letterVtr': {
			'x': - 0.23803083339331624,
			'y': 0.05968043004706167,
			'z': 0.9694222860154811
		},
		'letterOrthogVtr': {
			'x': 0.9538358210933195,
			'y': - 0.17383473113512493,
			'z': 0.2449055178031147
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
		'letterVtr': {
			'x': - 0.48489020051296255,
			'y': 0.4793263563678133,
			'z': - 0.7315242562879616
		},
		'letterOrthogVtr': {
			'x': - 0.4811826950236686,
			'y': - 0.844669769606247,
			'z': - 0.23451267412037485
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
		'letterVtr': {
			'x': 0.4131401165999401,
			'y': - 0.042890758478504695,
			'z': - 0.909656873163132
		},
		'letterOrthogVtr': {
			'x': 0.9086496310919743,
			'y': - 0.04704425089342766,
			'z': 0.4149008151043997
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
		'letterVtr': {
			'x': 0.32446677609974656,
			'y': 0.916202784835996,
			'z': 0.2351462699389517
		},
		'letterOrthogVtr': {
			'x': 0.9429353383342873,
			'y': - 0.3329540060822915,
			'z': - 0.0038180563322841032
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
		'letterVtr': {
			'x': - 0.9310802981656917,
			'y': 0.3462285354160015,
			'z': - 0.11495772975914678
		},
		'letterOrthogVtr': {
			'x': 0.1985276672658582,
			'y': 0.7452377739481714,
			'z': 0.6365590511576681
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
		'letterVtr': {
			'x': 0.6722101265399999,
			'y': 0.6667199301456328,
			'z': - 0.32189762429020763
		},
		'letterOrthogVtr': {
			'x': - 0.507644783463526,
			'y': 0.09858621627125014,
			'z': - 0.8559074317842952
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
		'letterVtr': {
			'x': 0.6666945864833023,
			'y': 0.7155065972481319,
			'z': 0.20873101745609848
		},
		'letterOrthogVtr': {
			'x': - 0.05683911289591881,
			'y': - 0.23042807876627244,
			'z': 0.971427926179441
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
		'serialNo': 659,
		'main': false,
		'letterVtr': {
			'x': 0.9054725858332694,
			'y': - 0.42348521456236393,
			'z': 0.02792255990200347
		},
		'letterOrthogVtr': {
			'x': - 0.1370993629779902,
			'y': - 0.2296044909265479,
			'z': 0.9635795464918242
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
		'letterVtr': {
			'x': 0.666472545224215,
			'y': - 0.7404649356089515,
			'z': 0.08675266910008178
		},
		'letterOrthogVtr': {
			'x': - 0.07679115236952966,
			'y': - 0.18392665397256078,
			'z': - 0.9799357656888629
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
		'letterVtr': {
			'x': 0.47858755703435407,
			'y': - 0.38225290305291687,
			'z': - 0.790466108292763
		},
		'letterOrthogVtr': {
			'x': 0.7660815165402078,
			'y': 0.6216812100882809,
			'z': 0.16319185959669122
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
		'letterVtr': {
			'x': 0.9211629253499032,
			'y': - 0.2973622912856976,
			'z': 0.2510667892854979
		},
		'letterOrthogVtr': {
			'x': 0.3250624433105062,
			'y': 0.9426157458995403,
			'z': - 0.0762231167773737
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
		'letterVtr': {
			'x': - 0.12123085858917224,
			'y': 0.6157409941212066,
			'z': 0.7785667004723232
		},
		'letterOrthogVtr': {
			'x': - 0.946354146470479,
			'y': 0.1649848294114143,
			'z': - 0.2778377863470299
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
		'letterVtr': {
			'x': - 0.9492524765513078,
			'y': - 0.1523695642080475,
			'z': - 0.27514223896788126
		},
		'letterOrthogVtr': {
			'x': 0.24380813590499548,
			'y': 0.19615924248422492,
			'z': - 0.9497784712524004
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
		'letterVtr': {
			'x': 0.8757430005169922,
			'y': 0.14231117991545916,
			'z': 0.46132605076731265
		},
		'letterOrthogVtr': {
			'x': - 0.4045996462838789,
			'y': 0.7376718441183753,
			'z': 0.5404991920641102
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
		'letterVtr': {
			'x': 0.4850656261242854,
			'y': - 0.8743230458835123,
			'z': 0.016448397783146048
		},
		'letterOrthogVtr': {
			'x': 0.8012778766672922,
			'y': 0.45191694872022625,
			'z': 0.39207758903430845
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
		'letterVtr': {
			'x': - 0.2552734143963124,
			'y': 0.9529344399120854,
			'z': - 0.16355866571933336
		},
		'letterOrthogVtr': {
			'x': - 0.39457224051359513,
			'y': - 0.2571098280218638,
			'z': - 0.8821605768513174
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
		'letterVtr': {
			'x': - 0.9137020522076978,
			'y': 0.24639866410839326,
			'z': 0.3231659915848828
		},
		'letterOrthogVtr': {
			'x': - 0.39098363226549493,
			'y': - 0.3161509330303679,
			'z': - 0.8643959664670516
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
		'letterVtr': {
			'x': - 0.12969207463026908,
			'y': 0.3706559595713275,
			'z': 0.9196706613850172
		},
		'letterOrthogVtr': {
			'x': - 0.7523445076640422,
			'y': 0.567371714156312,
			'z': - 0.3347642151770076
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
		'letterVtr': {
			'x': 0.7968301903459353,
			'y': 0.5097844595506926,
			'z': - 0.32431690143109837
		},
		'letterOrthogVtr': {
			'x': - 0.5394944052154247,
			'y': 0.3586263995640438,
			'z': - 0.7617958337225178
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
		'letterVtr': {
			'x': - 0.3654826330575968,
			'y': - 0.7282917980296644,
			'z': 0.5796667161878494
		},
		'letterOrthogVtr': {
			'x': 0.8042941459188822,
			'y': 0.0663808802814641,
			'z': 0.5905120706418068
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
		'letterVtr': {
			'x': 0.6953104065464084,
			'y': 0.4518672590120095,
			'z': - 0.5588912405658563
		},
		'letterOrthogVtr': {
			'x': - 0.19935264321607546,
			'y': 0.8683748893339178,
			'z': 0.45407441594640685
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
		'letterVtr': {
			'x': - 0.24683036341586173,
			'y': 0.7855542111938898,
			'z': - 0.5674322452694587
		},
		'letterOrthogVtr': {
			'x': - 0.7969489188219204,
			'y': - 0.49768207340138004,
			'z': - 0.34232290984314107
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
		'serialNo': 674,
		'main': false,
		'letterVtr': {
			'x': - 0.8124460109367397,
			'y': 0.4267062704555634,
			'z': - 0.39730748554096335
		},
		'letterOrthogVtr': {
			'x': 0.4473951504883473,
			'y': 0.019312389652378997,
			'z': - 0.8941278493176601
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
		'letterVtr': {
			'x': - 0.6639221484800228,
			'y': - 0.5500810830802964,
			'z': - 0.5065749527906791
		},
		'letterOrthogVtr': {
			'x': - 0.7439608601201091,
			'y': 0.5544410211417583,
			'z': 0.37298444027148364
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
		'letterVtr': {
			'x': - 0.9057400318700384,
			'y': 0.4019491508160711,
			'z': - 0.1344316734490106
		},
		'letterOrthogVtr': {
			'x': - 0.29699259162029434,
			'y': - 0.8281920377564354,
			'z': - 0.4752823888169058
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
		'letterVtr': {
			'x': - 0.8155969339275113,
			'y': - 0.41850679932387963,
			'z': - 0.39956689088026887
		},
		'letterOrthogVtr': {
			'x': 0.470137721397335,
			'y': - 0.8818591303043168,
			'z': - 0.03598606978034585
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
		'letterVtr': {
			'x': 0.13100656900041535,
			'y': 0.619560122214089,
			'z': 0.7739396189889768
		},
		'letterOrthogVtr': {
			'x': - 0.27623722408842377,
			'y': 0.77256296437422,
			'z': - 0.5716987511839077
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
		'letterVtr': {
			'x': 0.5279301058795336,
			'y': 0.253262431305427,
			'z': 0.8106466210348924
		},
		'letterOrthogVtr': {
			'x': 0.7317019276053743,
			'y': - 0.6202132051774173,
			'z': - 0.28275054246125564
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
		'letterVtr': {
			'x': 0.49908917688714993,
			'y': 0.5565023555901071,
			'z': - 0.664240259045452
		},
		'letterOrthogVtr': {
			'x': 0.5831774807955493,
			'y': - 0.7826737263706175,
			'z': - 0.21754508484929894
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
		'letterVtr': {
			'x': 0.5424694941784606,
			'y': - 0.2378368124593826,
			'z': 0.8057049699020887
		},
		'letterOrthogVtr': {
			'x': 0.5725401260662736,
			'y': - 0.5971759462565949,
			'z': - 0.5617639123836242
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
		'letterVtr': {
			'x': - 0.16521578211769286,
			'y': 0.8545652102240241,
			'z': 0.4923637342595498
		},
		'letterOrthogVtr': {
			'x': 0.0595038598862876,
			'y': 0.5069518865423702,
			'z': - 0.8599180631837925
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
		'letterVtr': {
			'x': - 0.17514840083209798,
			'y': 0.9821672173210926,
			'z': 0.06834175082407652
		},
		'letterOrthogVtr': {
			'x': - 0.6522887957568805,
			'y': - 0.06376709100970883,
			'z': - 0.7552834468159606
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
		'letterVtr': {
			'x': 0.023472512668518703,
			'y': - 0.6803774175873055,
			'z': - 0.7324859116640097
		},
		'letterOrthogVtr': {
			'x': - 0.9664372887099925,
			'y': - 0.2029364417917603,
			'z': 0.15753021165407596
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
		'letterVtr': {
			'x': - 0.5283526094192101,
			'y': - 0.7550538139782117,
			'z': - 0.3882489640898833
		},
		'letterOrthogVtr': {
			'x': 0.7313959874984974,
			'y': - 0.6370018371136175,
			'z': 0.24349244133026826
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
		'letterVtr': {
			'x': 0.4842826443999602,
			'y': - 0.044889548321739865,
			'z': - 0.8737592624885024
		},
		'letterOrthogVtr': {
			'x': 0.4620441427084594,
			'y': - 0.8349393971206139,
			'z': 0.2989839683405623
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
		'letterVtr': {
			'x': - 0.668273602087248,
			'y': - 0.15702757542078927,
			'z': 0.7271538580732437
		},
		'letterOrthogVtr': {
			'x': - 0.6792953546726109,
			'y': 0.5272796855627293,
			'z': - 0.5104252680981628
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
		'letterVtr': {
			'x': 0.5509717498398049,
			'y': 0.6817947699350109,
			'z': 0.48123385434498367
		},
		'letterOrthogVtr': {
			'x': 0.44249198039816545,
			'y': 0.2502424824381844,
			'z': - 0.861150130503668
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
		'letterVtr': {
			'x': - 0.10221669765261046,
			'y': - 0.10056675235620813,
			'z': - 0.9896656380018051
		},
		'letterOrthogVtr': {
			'x': 0.9869470209226956,
			'y': 0.1142098601268795,
			'z': - 0.11354155953489001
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
		'letterVtr': {
			'x': - 0.2720115596192982,
			'y': - 0.8155671182391698,
			'z': - 0.5107445418998942
		},
		'letterOrthogVtr': {
			'x': - 0.9549204449486793,
			'y': 0.2943483209981089,
			'z': 0.038548796928186455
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
		'letterVtr': {
			'x': 0.017476848210031697,
			'y': - 0.5615008478065072,
			'z': 0.8272915796073457
		},
		'letterOrthogVtr': {
			'x': 0.6158659564813173,
			'y': - 0.645775663946103,
			'z': - 0.45131243668031373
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
		'letterVtr': {
			'x': - 0.2024747375548117,
			'y': - 0.9570028337138803,
			'z': - 0.20772471426316472
		},
		'letterOrthogVtr': {
			'x': - 0.6390033150184626,
			'y': - 0.031625343883624285,
			'z': 0.7685535771952781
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
		'letterVtr': {
			'x': - 0.48660739218692317,
			'y': 0.8541618717094407,
			'z': 0.18335959965834103
		},
		'letterOrthogVtr': {
			'x': - 0.7948917254336944,
			'y': - 0.345819100679757,
			'z': - 0.4985542041163512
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
		'letterVtr': {
			'x': 0.6141484206003264,
			'y': - 0.6854098125213686,
			'z': 0.39119701733723267
		},
		'letterOrthogVtr': {
			'x': - 0.3142071557515964,
			'y': 0.24235105357594058,
			'z': 0.9178996841186535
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
		'letterVtr': {
			'x': 0.45061261474179615,
			'y': - 0.08903652195940004,
			'z': - 0.8882684105567048
		},
		'letterOrthogVtr': {
			'x': - 0.25244602291912926,
			'y': - 0.9671102567322848,
			'z': - 0.031124858803347283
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
		'letterVtr': {
			'x': 0.22253839297076586,
			'y': 0.7171493464217846,
			'z': 0.6604343105720631
		},
		'letterOrthogVtr': {
			'x': 0.5784442989139411,
			'y': 0.448174593069889,
			'z': - 0.6815729800840105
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
		'letterVtr': {
			'x': - 0.8087217838058861,
			'y': 0.5602843914895056,
			'z': - 0.17902647025247392
		},
		'letterOrthogVtr': {
			'x': - 0.25587779645932235,
			'y': - 0.06106369963785803,
			'z': 0.9647786159869316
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
		'letterVtr': {
			'x': - 0.08737860940370194,
			'y': 0.08966983792407326,
			'z': 0.9921311903097019
		},
		'letterOrthogVtr': {
			'x': 0.5528606861210587,
			'y': - 0.824119354869005,
			'z': 0.12317609618772521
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
		'letterVtr': {
			'x': 0.5358278848231471,
			'y': 0.7486776484486017,
			'z': 0.3903463289944249
		},
		'letterOrthogVtr': {
			'x': - 0.6121583851166157,
			'y': 0.662886421834587,
			'z': - 0.4310959328023811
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
		'letterVtr': {
			'x': - 0.9710572487545664,
			'y': - 0.20614741951294888,
			'z': - 0.12062777901198388
		},
		'letterOrthogVtr': {
			'x': 0.1702783110166996,
			'y': - 0.9516664850681138,
			'z': 0.2556094638220608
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
		'letterVtr': {
			'x': 0.04544387238671726,
			'y': 0.18221177337854577,
			'z': - 0.9822085950065522
		},
		'letterOrthogVtr': {
			'x': 0.9918355345904734,
			'y': 0.10904420913652624,
			'z': 0.06611832406693123
		},
		'shortNameVtr': {
			'x': 0.024173366039344307,
			'y': 0.1798325384673357,
			'z': - 0.9834001761656961
		},
		'shortNameOrthogVtr': {
			'x': 0.992581745544516,
			'y': 0.11292487773896061,
			'z': 0.0450494217437126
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
		'letterVtr': {
			'x': - 0.1041950811746216,
			'y': 0.9580707690492676,
			'z': 0.2669153171932237
		},
		'letterOrthogVtr': {
			'x': 0.9277562430143901,
			'y': - 0.003066850887723377,
			'z': 0.3731741523383644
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
		'letterVtr': {
			'x': - 0.7216102989649421,
			'y': 0.3552711936530657,
			'z': 0.5941893262151826
		},
		'letterOrthogVtr': {
			'x': 0.4135008917509235,
			'y': 0.9095503998652047,
			'z': - 0.04165432301979302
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
		'letterVtr': {
			'x': - 0.09145817571013798,
			'y': 0.6922903307579978,
			'z': 0.7157999022315913
		},
		'letterOrthogVtr': {
			'x': - 0.995801866665079,
			'y': - 0.06628679132848139,
			'z': - 0.06312450904140852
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
		'letterVtr': {
			'x': - 0.7527774755852813,
			'y': 0.5471732772936715,
			'z': 0.36596103189705087
		},
		'letterOrthogVtr': {
			'x': 0.48011119080589004,
			'y': 0.07602914191369675,
			'z': 0.8739066392028485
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
		'letterVtr': {
			'x': 0.03404569254121301,
			'y': - 0.9816421222034893,
			'z': - 0.18766894984311866
		},
		'letterOrthogVtr': {
			'x': 0.09171972477335481,
			'y': 0.1900542724125748,
			'z': - 0.9774798543321633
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
		'letterVtr': {
			'x': 0.0682488915416631,
			'y': 0.612090627202185,
			'z': 0.7878370090917096
		},
		'letterOrthogVtr': {
			'x': - 0.4806925593205738,
			'y': - 0.6717986281104273,
			'z': 0.563578979986643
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
		'letterVtr': {
			'x': - 0.872896305999549,
			'y': 0.43335885848545874,
			'z': - 0.22416988813068045
		},
		'letterOrthogVtr': {
			'x': - 0.3092495802595566,
			'y': - 0.8467882159417413,
			'z': - 0.43279835310626025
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
		'letterVtr': {
			'x': 0.27803407132531177,
			'y': 0.7811839075706485,
			'z': 0.558971160020733
		},
		'letterOrthogVtr': {
			'x': - 0.5508352006886593,
			'y': 0.6063928710869044,
			'z': - 0.5734703720134678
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
		'letterVtr': {
			'x': 0.8447982289595949,
			'y': - 0.4067412659146537,
			'z': - 0.3476744093960283
		},
		'letterOrthogVtr': {
			'x': - 0.30480078111806574,
			'y': 0.16823621190897417,
			'z': - 0.9374396305001919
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
		'letterVtr': {
			'x': - 0.020848673462714337,
			'y': 0.4963441621171475,
			'z': 0.8678754550896528
		},
		'letterOrthogVtr': {
			'x': 0.3117888228650606,
			'y': - 0.8215452335360015,
			'z': 0.47733757362132795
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
		'letterVtr': {
			'x': 0.5322078118459019,
			'y': 0.8178174746186583,
			'z': 0.21892789502152854
		},
		'letterOrthogVtr': {
			'x': - 0.07597768223088916,
			'y': 0.3036863742448226,
			'z': - 0.9497378469350664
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
		'letterVtr': {
			'x': - 0.7179299305624899,
			'y': - 0.3576339699636113,
			'z': 0.597222369248344
		},
		'letterOrthogVtr': {
			'x': 0.23457148344077197,
			'y': - 0.93204844704755,
			'z': - 0.27615559294109226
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
		'letterVtr': {
			'x': 0.2477124241740862,
			'y': 0.771892792489521,
			'z': 0.5855083874826447
		},
		'letterOrthogVtr': {
			'x': - 0.8290462729787342,
			'y': 0.4815978867641594,
			'z': - 0.28415797142499055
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
		'letterVtr': {
			'x': 0.476202427826507,
			'y': 0.7939055192259388,
			'z': - 0.37808104194039227
		},
		'letterOrthogVtr': {
			'x': 0.60287227873849,
			'y': - 0.6077685826811886,
			'z': - 0.516877514924338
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
		'letterVtr': {
			'x': 0.6014958667329604,
			'y': - 0.7984239695809212,
			'z': - 0.026867956785156417
		},
		'letterOrthogVtr': {
			'x': - 0.6687729032575652,
			'y': - 0.48485652421751885,
			'z': - 0.5636106411275021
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
		'letterVtr': {
			'x': 0.12294069184161473,
			'y': 0.055391015742575135,
			'z': 0.9908670050337284
		},
		'letterOrthogVtr': {
			'x': 0.9886414101693041,
			'y': - 0.09381165679824309,
			'z': - 0.11742033532237246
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
		'letterVtr': {
			'x': - 0.450135030309838,
			'y': - 0.7918428405583989,
			'z': 0.4127509786110347
		},
		'letterOrthogVtr': {
			'x': - 0.7416110923039929,
			'y': 0.0740439609976864,
			'z': - 0.666731189919484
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
		'letterVtr': {
			'x': 0.9320077368859293,
			'y': - 0.36153067599665706,
			'z': 0.025634911705889885
		},
		'letterOrthogVtr': {
			'x': 0.16085910575458556,
			'y': 0.349230863351605,
			'z': - 0.9231262926482637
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
		'letterVtr': {
			'x': - 0.7200316788538372,
			'y': 0.6117019927714187,
			'z': 0.3276813291696673
		},
		'letterOrthogVtr': {
			'x': - 0.5758101906511534,
			'y': - 0.263113471929395,
			'z': - 0.7740890938590609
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
		'letterVtr': {
			'x': - 0.9263083890205968,
			'y': 0.2951757158586246,
			'z': 0.23414539328676776
		},
		'letterOrthogVtr': {
			'x': - 0.371531318417495,
			'y': - 0.8188650208958479,
			'z': - 0.4375209217719769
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
		'letterVtr': {
			'x': - 0.9891610299763763,
			'y': 0.12751593232242264,
			'z': - 0.07280208637132463
		},
		'letterOrthogVtr': {
			'x': - 0.09680062522484088,
			'y': - 0.9391182476112119,
			'z': - 0.3296764413174323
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
		'letterVtr': {
			'x': 0.6181320949613804,
			'y': 0.7365798491032574,
			'z': 0.27452292995973504
		},
		'letterOrthogVtr': {
			'x': 0.7692655542863217,
			'y': - 0.6386608416923418,
			'z': - 0.01851583855480711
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
		'letterVtr': {
			'x': - 0.5244343986265145,
			'y': - 0.5520466837660513,
			'z': 0.6482383978754663
		},
		'letterOrthogVtr': {
			'x': 0.5525377307266904,
			'y': - 0.7999080446906054,
			'z': - 0.23419900973883645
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
		'letterVtr': {
			'x': - 0.8675543709500021,
			'y': 0.4362288324693787,
			'z': 0.2388594129774854
		},
		'letterOrthogVtr': {
			'x': 0.21694154735115675,
			'y': - 0.10024464922930505,
			'z': 0.971023879898831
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
		'letterVtr': {
			'x': - 0.8921673862528051,
			'y': - 0.4227283663978667,
			'z': - 0.15917940554427518
		},
		'letterOrthogVtr': {
			'x': 0.3213413931346146,
			'y': - 0.8416315302350837,
			'z': 0.43404616848033173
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
		'letterVtr': {
			'x': 0.031175397266586507,
			'y': - 0.7970269869392551,
			'z': - 0.603138521979655
		},
		'letterOrthogVtr': {
			'x': 0.6746537365468527,
			'y': 0.46201259375028936,
			'z': - 0.575661965896219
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
		'letterVtr': {
			'x': - 0.3619655090877194,
			'y': - 0.3448664749939106,
			'z': - 0.8660531650286503
		},
		'letterOrthogVtr': {
			'x': - 0.7685764666855485,
			'y': 0.6361434214686201,
			'z': 0.06790995640813913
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
		'letterVtr': {
			'x': - 0.7276176497426364,
			'y': - 0.5209975056214738,
			'z': 0.4462445012761553
		},
		'letterOrthogVtr': {
			'x': - 0.6821819381928262,
			'y': 0.6179420089915989,
			'z': - 0.39086503646003656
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
		'letterVtr': {
			'x': 0.6233221404599499,
			'y': - 0.3354644256969082,
			'z': - 0.7063519861260884
		},
		'letterOrthogVtr': {
			'x': - 0.781712858334009,
			'y': - 0.29026452769519134,
			'z': - 0.5519705708433746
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
		'letterVtr': {
			'x': - 0.28187374805925697,
			'y': 0.9203723723994959,
			'z': 0.2710385328302053
		},
		'letterOrthogVtr': {
			'x': - 0.8833188311046161,
			'y': - 0.35921948554182215,
			'z': 0.30117968693629277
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
		'letterVtr': {
			'x': 0.7011453689916888,
			'y': - 0.6795975443038876,
			'z': - 0.21573675931012376
		},
		'letterOrthogVtr': {
			'x': - 0.43950279088388433,
			'y': - 0.17367393542417814,
			'z': - 0.8812914733273862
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
		'letterVtr': {
			'x': - 0.39588044349021395,
			'y': 0.4916397935085738,
			'z': 0.7756087853427387
		},
		'letterOrthogVtr': {
			'x': 0.6610932571966628,
			'y': - 0.4336372835127709,
			'z': 0.6123025491019711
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
		'letterVtr': {
			'x': - 0.1892840238837457,
			'y': - 0.917962587635414,
			'z': 0.3485918042697969
		},
		'letterOrthogVtr': {
			'x': - 0.9620238536508126,
			'y': 0.24447611204634728,
			'z': 0.1214147258183372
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
		'letterVtr': {
			'x': 0.5726571556953136,
			'y': - 0.7870761210032583,
			'z': 0.2292923064069481
		},
		'letterOrthogVtr': {
			'x': - 0.020183176550611595,
			'y': 0.26607391756496834,
			'z': 0.9637413085345867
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
		'letterVtr': {
			'x': 0.28470496243014365,
			'y': - 0.5178253358990221,
			'z': 0.8067217648413332
		},
		'letterOrthogVtr': {
			'x': - 0.7303430552097262,
			'y': 0.42792352924727634,
			'z': 0.5324288448454668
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
		'letterVtr': {
			'x': 0.5422914820046529,
			'y': - 0.7421571564767409,
			'z': - 0.3938561966448612
		},
		'letterOrthogVtr': {
			'x': - 0.274531210270636,
			'y': - 0.599558167566469,
			'z': 0.7517729832147986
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
		'letterVtr': {
			'x': - 0.6510079861900391,
			'y': 0.2776723726888206,
			'z': - 0.7064606537961974
		},
		'letterOrthogVtr': {
			'x': 0.5313722120390688,
			'y': - 0.4979126217699167,
			'z': - 0.6853660287429739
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
		'letterVtr': {
			'x': - 0.985484467428006,
			'y': - 0.1047837969112691,
			'z': - 0.1335691594755217
		},
		'letterOrthogVtr': {
			'x': - 0.09384434030853375,
			'y': 0.9918883860464598,
			'z': - 0.08573604503477814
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
		'letterVtr': {
			'x': - 0.37033105050887455,
			'y': - 0.6927206927790625,
			'z': 0.6188642458768232
		},
		'letterOrthogVtr': {
			'x': - 0.915742760145936,
			'y': 0.38399619914478655,
			'z': - 0.11816139929207063
		},
		'shortNameVtr': {
			'x': - 0.3219068423759011,
			'y': - 0.7118645855131185,
			'z': 0.6241993245140633
		},
		'shortNameOrthogVtr': {
			'x': - 0.933866090273269,
			'y': 0.347223056628132,
			'z': - 0.08561702157594829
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
		'letterVtr': {
			'x': 0.7942025807334081,
			'y': - 0.48254803766844,
			'z': 0.36930969672990177
		},
		'letterOrthogVtr': {
			'x': 0.09212328300222558,
			'y': - 0.5051231577087398,
			'z': - 0.8581164817641269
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
		'letterVtr': {
			'x': 0.5331503433015744,
			'y': - 0.21563662182931778,
			'z': 0.8180779661887083
		},
		'letterOrthogVtr': {
			'x': 0.8369107152974253,
			'y': - 0.007092930866961264,
			'z': - 0.5472934724186546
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
		'letterVtr': {
			'x': 0.8797076532600617,
			'y': - 0.15024315957716394,
			'z': 0.45115566913865335
		},
		'letterOrthogVtr': {
			'x': 0.21516388407363524,
			'y': - 0.7203194330307018,
			'z': - 0.6594273404922455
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
		'letterVtr': {
			'x': 0.860272382459706,
			'y': - 0.5007009746401636,
			'z': 0.09607269108072078
		},
		'letterOrthogVtr': {
			'x': 0.49297828741474353,
			'y': 0.7688728426703353,
			'z': - 0.40719400774282577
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
		'letterVtr': {
			'x': - 0.8401968868241037,
			'y': 0.5318988059127978,
			'z': 0.10560706245144827
		},
		'letterOrthogVtr': {
			'x': - 0.12131537031428828,
			'y': - 0.3741741381807985,
			'z': 0.9193890880591111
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
		'letterVtr': {
			'x': 0.506428934929967,
			'y': - 0.8574212018156292,
			'z': 0.09142546987979724
		},
		'letterOrthogVtr': {
			'x': 0.08316325599705843,
			'y': 0.15410062198229402,
			'z': 0.9845490699587494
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
		'letterVtr': {
			'x': - 0.9543126586462976,
			'y': 0.09843007107104312,
			'z': - 0.28213271816006175
		},
		'letterOrthogVtr': {
			'x': - 0.29756659384325634,
			'y': - 0.39909135867450485,
			'z': 0.8672832349699032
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
		'letterVtr': {
			'x': - 0.33691444259692865,
			'y': 0.49403957488533584,
			'z': - 0.8015070535040333
		},
		'letterOrthogVtr': {
			'x': - 0.8498416171059543,
			'y': 0.20686713865562883,
			'z': 0.48474241900123544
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
		'letterVtr': {
			'x': 0.9792663673955249,
			'y': - 0.1626109585245901,
			'z': - 0.12081000726631384
		},
		'letterOrthogVtr': {
			'x': - 0.062367410400880736,
			'y': 0.32539233676058443,
			'z': - 0.9435200757256702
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
		'letterVtr': {
			'x': 0.7462024365126982,
			'y': - 0.6160416817653839,
			'z': 0.2523382057283245
		},
		'letterOrthogVtr': {
			'x': - 0.6132133805602781,
			'y': - 0.4885112278277845,
			'z': 0.6207464298632948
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
		'letterVtr': {
			'x': 0.483550317828379,
			'y': 0.8623950528495201,
			'z': 0.14984613091016782
		},
		'letterOrthogVtr': {
			'x': 0.021274327355995784,
			'y': - 0.18271928015809236,
			'z': 0.9829349254421975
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
		'letterVtr': {
			'x': - 0.6136419799410661,
			'y': - 0.7895843972964562,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.36575716953507414,
			'y': 0.284255811613858,
			'z': 0.8862394295546987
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
		'letterVtr': {
			'x': - 0.30306459199104485,
			'y': 0.950883358762415,
			'z': 0.06302928771618663
		},
		'letterOrthogVtr': {
			'x': - 0.9075765133282533,
			'y': - 0.26782673297322823,
			'z': - 0.3233785916844496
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
		'letterVtr': {
			'x': - 0.716920746826818,
			'y': - 0.4357637075168054,
			'z': - 0.5441825373718691
		},
		'letterOrthogVtr': {
			'x': 0.6843613138195592,
			'y': - 0.291042678262164,
			'z': - 0.66853851914243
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
		'letterVtr': {
			'x': - 0.06027470906458635,
			'y': 0.8174595672339158,
			'z': 0.5728235464651558
		},
		'letterOrthogVtr': {
			'x': 0.8272113720139396,
			'y': - 0.2802668447434146,
			'z': 0.48700291759740627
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
		'letterVtr': {
			'x': 0.23190757702893955,
			'y': - 0.5982086889649436,
			'z': 0.767049698626764
		},
		'letterOrthogVtr': {
			'x': 0.9683289615600736,
			'y': 0.06697869201542983,
			'z': - 0.24052625016802445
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
		'letterVtr': {
			'x': - 0.38695427355124773,
			'y': - 0.8928275465344157,
			'z': 0.23048939743459354
		},
		'letterOrthogVtr': {
			'x': 0.6334202932407927,
			'y': - 0.4390260265830568,
			'z': - 0.637208662914623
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
		'letterVtr': {
			'x': - 0.6099816427963076,
			'y': - 0.05213238419388543,
			'z': 0.7906988111599632
		},
		'letterOrthogVtr': {
			'x': - 0.7923681704065331,
			'y': 0.029216884050232653,
			'z': - 0.6093431350339469
		},
		'shortNameVtr': {
			'x': - 0.24626648572320237,
			'y': - 0.05944093165649987,
			'z': 0.9673776892472511
		},
		'shortNameOrthogVtr': {
			'x': - 0.9691634227680193,
			'y': 0.006179598623772034,
			'z': - 0.24634137396999853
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
		'letterVtr': {
			'x': 0.6175191773004786,
			'y': - 0.7648560321953619,
			'z': 0.18348110442361018
		},
		'letterOrthogVtr': {
			'x': 0.47402531160395,
			'y': 0.5480370103038631,
			'z': 0.6891701091138396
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
		'letterVtr': {
			'x': 0.10343775283128653,
			'y': 0.477393056859612,
			'z': 0.8725803691073099
		},
		'letterOrthogVtr': {
			'x': 0.9932947011225721,
			'y': - 0.004036049173610723,
			'z': - 0.11553937436600639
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
		'letterVtr': {
			'x': 0.5267391461074121,
			'y': 0.14485516824649253,
			'z': 0.8375934886269798
		},
		'letterOrthogVtr': {
			'x': - 0.2089353841666364,
			'y': 0.9772060995602276,
			'z': - 0.03760643861662742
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
		'letterVtr': {
			'x': - 0.2431418989856864,
			'y': - 0.9696995261187097,
			'z': 0.023766489071473697
		},
		'letterOrthogVtr': {
			'x': 0.9275560693952396,
			'y': - 0.2252674398720878,
			'z': 0.2981515028664609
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
		'letterVtr': {
			'x': - 0.7606238021826476,
			'y': 0.638264609028339,
			'z': - 0.11861585229266028
		},
		'letterOrthogVtr': {
			'x': - 0.47459291967778916,
			'y': - 0.671363286415425,
			'z': - 0.5692388762595116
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
		'letterVtr': {
			'x': 0.7665212363524926,
			'y': 0.42377159929829616,
			'z': - 0.4825586242611466
		},
		'letterOrthogVtr': {
			'x': - 0.456618128783798,
			'y': - 0.1687535373193526,
			'z': - 0.873511378350728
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
		'letterVtr': {
			'x': 0.5369831858209307,
			'y': 0.8132473371506038,
			'z': - 0.2242271766826134
		},
		'letterOrthogVtr': {
			'x': 0.7355182212525176,
			'y': - 0.5815113186345124,
			'z': - 0.3476456996792612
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
		'letterVtr': {
			'x': 0.8205759742143727,
			'y': - 0.5516039458152586,
			'z': - 0.14962672723537923
		},
		'letterOrthogVtr': {
			'x': 0.4055741431840659,
			'y': 0.3775297889694382,
			'z': 0.8324547271901351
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
		'letterVtr': {
			'x': 0.18665557421468565,
			'y': 0.3663435244146542,
			'z': 0.9115657511853084
		},
		'letterOrthogVtr': {
			'x': 0.7462218006821038,
			'y': - 0.6563797722126435,
			'z': 0.11098927343142988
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
		'letterVtr': {
			'x': - 0.937896218246585,
			'y': 0.27959200928922917,
			'z': - 0.20537524714620708
		},
		'letterOrthogVtr': {
			'x': - 0.34685393817777194,
			'y': - 0.7669429614550548,
			'z': 0.5398989159510512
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
		'letterVtr': {
			'x': 0.36515327149131727,
			'y': - 0.8872267498688203,
			'z': 0.2819428712281943
		},
		'letterOrthogVtr': {
			'x': 0.9104767235597947,
			'y': 0.4035137749993812,
			'z': 0.09060225847941292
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
		'letterVtr': {
			'x': - 0.24656545477257158,
			'y': - 0.26906416388432364,
			'z': 0.9310262897609417
		},
		'letterOrthogVtr': {
			'x': 0.8118272891675115,
			'y': 0.4673306036668949,
			'z': 0.35005508057913626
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
		'letterVtr': {
			'x': - 0.8018740088714967,
			'y': 0.34689161585384515,
			'z': 0.4864815317631937
		},
		'letterOrthogVtr': {
			'x': - 0.26681747539708506,
			'y': - 0.936408774226043,
			'z': 0.22791893816707237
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
		'letterVtr': {
			'x': - 0.07977501696321514,
			'y': - 0.9442232389721352,
			'z': 0.3194971387250418
		},
		'letterOrthogVtr': {
			'x': 0.9687236183643644,
			'y': - 0.1489896650371858,
			'z': - 0.19843545785761235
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
		'letterVtr': {
			'x': - 0.28783316163631406,
			'y': 0.03793774169216668,
			'z': 0.9569288368618337
		},
		'letterOrthogVtr': {
			'x': 0.6371257211027223,
			'y': - 0.7384222073395234,
			'z': 0.22091504977516152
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
		'letterVtr': {
			'x': 0.5441814632907538,
			'y': 0.7765236372372516,
			'z': 0.3176123042682123
		},
		'letterOrthogVtr': {
			'x': 0.7313312997796775,
			'y': - 0.25354406591630296,
			'z': - 0.6331429037754408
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
		'letterVtr': {
			'x': - 0.6783951066161822,
			'y': 0.7257095787011725,
			'z': - 0.11456738934175618
		},
		'letterOrthogVtr': {
			'x': - 0.6670632190598401,
			'y': - 0.5430563682619107,
			'z': 0.510016120007699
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
		'letterVtr': {
			'x': 0.4942330494637076,
			'y': - 0.7272181225874063,
			'z': 0.4763270882474067
		},
		'letterOrthogVtr': {
			'x': 0.8671711981502445,
			'y': 0.3738275998099174,
			'z': - 0.3290395701416868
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
		'letterVtr': {
			'x': - 0.9927516633008084,
			'y': 0.12009943606788831,
			'z': - 0.004501163144490505
		},
		'letterOrthogVtr': {
			'x': 0.11376156050407006,
			'y': 0.9269642134511235,
			'z': - 0.3574851805776275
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
		'letterVtr': {
			'x': - 0.03975360921008967,
			'y': - 0.48844420084411927,
			'z': 0.8716891150040369
		},
		'letterOrthogVtr': {
			'x': 0.09591873819592919,
			'y': 0.8664845033348009,
			'z': 0.48990223631204644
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
		'letterVtr': {
			'x': - 0.05602756977275111,
			'y': - 0.21517653439317885,
			'z': - 0.9749666509537137
		},
		'letterOrthogVtr': {
			'x': - 0.6158440954722872,
			'y': - 0.7611651929226968,
			'z': 0.20338042962604408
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
		'serialNo': 780,
		'main': false,
		'letterVtr': {
			'x': - 0.6986981691028112,
			'y': 0.20634712427891327,
			'z': - 0.685012213609511
		},
		'letterOrthogVtr': {
			'x': 0.7065115473070552,
			'y': 0.048412546366252335,
			'z': - 0.7060436664089033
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
		'letterVtr': {
			'x': - 0.0864555997460007,
			'y': - 0.5473345576305507,
			'z': - 0.8324363707190652
		},
		'letterOrthogVtr': {
			'x': - 0.36577292268852524,
			'y': - 0.7597725843077783,
			'z': 0.5375460809662502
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
		'letterVtr': {
			'x': - 0.1029720953880683,
			'y': 0.9946842451609408,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.30119709604895306,
			'y': 0.0311806447682739,
			'z': 0.9530519800742834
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
		'letterVtr': {
			'x': - 0.7929757356198593,
			'y': - 0.5276730069549548,
			'z': - 0.3045499637978297
		},
		'letterOrthogVtr': {
			'x': - 0.045178686702502274,
			'y': - 0.447569223795871,
			'z': 0.893107315040359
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
		'letterVtr': {
			'x': - 0.6287305672448653,
			'y': 0.40680208041303045,
			'z': 0.6627291612593941
		},
		'letterOrthogVtr': {
			'x': - 0.745733191715535,
			'y': - 0.07386210754483072,
			'z': - 0.6621377468796027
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
		'letterVtr': {
			'x': 0.8407731786998565,
			'y': - 0.5413841077347141,
			'z': - 0.0019261026002591608
		},
		'letterOrthogVtr': {
			'x': 0.5312987511722876,
			'y': 0.8244164819385561,
			'z': 0.1950874196631392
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
		'letterVtr': {
			'x': 0.8003248799900661,
			'y': - 0.5844713458929398,
			'z': - 0.13369118257754184
		},
		'letterOrthogVtr': {
			'x': 0.5899052691837954,
			'y': 0.8074714355346682,
			'z': 0.001286151148204906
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
		'letterVtr': {
			'x': - 0.4237378161904195,
			'y': - 0.7358203117651761,
			'z': 0.5282184509499581
		},
		'letterOrthogVtr': {
			'x': 0.24704955437911025,
			'y': - 0.6549374992910043,
			'z': - 0.7141592187345402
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
		'letterVtr': {
			'x': - 0.7318517612060842,
			'y': 0.5987445957339057,
			'z': - 0.3254195886835859
		},
		'letterOrthogVtr': {
			'x': 0.6230114282332091,
			'y': 0.7813599307176297,
			'z': 0.036516009636291036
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
		'letterVtr': {
			'x': 0.8158121691006088,
			'y': 0.5369705423458505,
			'z': 0.21473970615645996
		},
		'letterOrthogVtr': {
			'x': - 0.5780131127814101,
			'y': 0.7691232537598103,
			'z': 0.272672444479942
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
		'letterVtr': {
			'x': - 0.7380350146063925,
			'y': 0.49116655940994425,
			'z': 0.462665892553514
		},
		'letterOrthogVtr': {
			'x': - 0.4400330693656639,
			'y': - 0.8701525105102415,
			'z': 0.22182314197882333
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
		'letterVtr': {
			'x': 0.33001539929145035,
			'y': - 0.9289720337330748,
			'z': 0.1676329226981967
		},
		'letterOrthogVtr': {
			'x': - 0.8503235826239822,
			'y': - 0.21543378872887126,
			'z': 0.48014381960766694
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
		'letterVtr': {
			'x': 0.3835320430360621,
			'y': - 0.8266811260229765,
			'z': 0.41170558393343193
		},
		'letterOrthogVtr': {
			'x': - 0.6082971828158134,
			'y': - 0.5615615955047377,
			'z': - 0.5609127488589635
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
		'letterVtr': {
			'x': - 0.45611654266295654,
			'y': 0.8518323792763385,
			'z': 0.25756416118242026
		},
		'letterOrthogVtr': {
			'x': 0.8765426306230315,
			'y': 0.38003778796355286,
			'z': 0.2953714549854568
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
		'letterVtr': {
			'x': - 0.6024666884749802,
			'y': 0.7981347735543473,
			'z': - 0.0038435037845455378
		},
		'letterOrthogVtr': {
			'x': 0.6876933648302235,
			'y': 0.51664450519711,
			'z': - 0.5100551844831289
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
		'letterVtr': {
			'x': - 0.8681314219951662,
			'y': - 0.49633439750298414,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.18923570430986025,
			'y': 0.33098947383308863,
			'z': 0.9244651515476644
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
		'letterVtr': {
			'x': 0.4456520099223061,
			'y': - 0.8615849580440064,
			'z': 0.2430342488714639
		},
		'letterOrthogVtr': {
			'x': 0.7953090181472044,
			'y': 0.2564257787809616,
			'z': - 0.5492989947472204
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
		'letterVtr': {
			'x': 0.4548371684963187,
			'y': 0.5294072083568511,
			'z': 0.7161362704779428
		},
		'letterOrthogVtr': {
			'x': 0.7391796748188598,
			'y': 0.22409294542935634,
			'z': - 0.6351344425737598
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
		'letterVtr': {
			'x': 0.46769905551288055,
			'y': 0.37511633764664365,
			'z': 0.8003407566174103
		},
		'letterOrthogVtr': {
			'x': 0.8784149472726472,
			'y': - 0.09665285025177252,
			'z': - 0.4680228701102126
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
		'letterVtr': {
			'x': - 0.09224017894811815,
			'y': - 0.3356153785266624,
			'z': - 0.9374721686983696
		},
		'letterOrthogVtr': {
			'x': 0.45123469485925644,
			'y': - 0.8533537074022502,
			'z': 0.26110285371498454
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
		'letterVtr': {
			'x': - 0.7202836254162814,
			'y': - 0.34563159362025475,
			'z': 0.6014401885879437
		},
		'letterOrthogVtr': {
			'x': 0.4740288287366823,
			'y': - 0.8782535410690646,
			'z': 0.06298719811341494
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
		'letterVtr': {
			'x': 0.4975082885788638,
			'y': 0.5981524878489021,
			'z': - 0.6282508289493131
		},
		'letterOrthogVtr': {
			'x': - 0.24879735219712804,
			'y': - 0.5954228870773159,
			'z': - 0.763918492435032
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
		'letterVtr': {
			'x': 0.7605394800254099,
			'y': - 0.6289097152016148,
			'z': 0.16140715426431118
		},
		'letterOrthogVtr': {
			'x': - 0.18221180523332534,
			'y': - 0.4453317609347546,
			'z': - 0.8766290439726279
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
		'letterVtr': {
			'x': 0.2297490826143905,
			'y': 0.8094893951156601,
			'z': - 0.5403168313435449
		},
		'letterOrthogVtr': {
			'x': 0.057550770202809715,
			'y': - 0.5654958683721409,
			'z': - 0.8227407439182175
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
		'serialNo': 804,
		'main': false,
		'letterVtr': {
			'x': 0.6306899474952203,
			'y': - 0.1148844887524961,
			'z': - 0.767484035255818
		},
		'letterOrthogVtr': {
			'x': 0.7365558985486733,
			'y': - 0.2228053230141313,
			'z': 0.6386260222929573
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
		'letterVtr': {
			'x': - 0.4983928206920975,
			'y': - 0.45183449174109674,
			'z': 0.7398987689918396
		},
		'letterOrthogVtr': {
			'x': 0.8573150784932768,
			'y': - 0.3837567595791158,
			'z': 0.3431349671272277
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
		'letterVtr': {
			'x': - 0.7564909082590867,
			'y': 0.5438567098213624,
			'z': - 0.36323736716315996
		},
		'letterOrthogVtr': {
			'x': 0.6444129508966369,
			'y': 0.7146275670211878,
			'z': - 0.272101799277525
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
		'letterVtr': {
			'x': 0.08471733670835181,
			'y': 0.8613963101120763,
			'z': - 0.5008186995174437
		},
		'letterOrthogVtr': {
			'x': 0.9964001466319203,
			'y': - 0.0716653950834301,
			'z': 0.04528596846070188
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
		'letterVtr': {
			'x': 0.28253175123156216,
			'y': - 0.7990602510834496,
			'z': 0.5307339490596784
		},
		'letterOrthogVtr': {
			'x': - 0.7280562558145881,
			'y': 0.18162185618320328,
			'z': 0.6610201129510442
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
		'letterVtr': {
			'x': 0.9569694954552058,
			'y': 0.04038043844791361,
			'z': - 0.2873652814084589
		},
		'letterOrthogVtr': {
			'x': 0.11144072627783855,
			'y': 0.8631991000915088,
			'z': 0.4924106803552059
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
		'letterVtr': {
			'x': - 0.6517256770758149,
			'y': 0.6235660621196605,
			'z': - 0.431762675566856
		},
		'letterOrthogVtr': {
			'x': - 0.7240395390178317,
			'y': - 0.34197107565811213,
			'z': 0.5990179708089562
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
		'letterVtr': {
			'x': 0.8756940014856301,
			'y': 0.47397444894969415,
			'z': 0.09224010789737361
		},
		'letterOrthogVtr': {
			'x': - 0.48151079948589653,
			'y': 0.8428505762463853,
			'z': 0.2403128296608179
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
		'letterVtr': {
			'x': - 0.332056407097363,
			'y': - 0.5399837434984247,
			'z': 0.7734055205796101
		},
		'letterOrthogVtr': {
			'x': 0.8435151860976677,
			'y': - 0.5369542477619134,
			'z': - 0.012738392090633432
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
		'letterVtr': {
			'x': 0.2579676937207767,
			'y': - 0.2742833180573647,
			'z': - 0.9264023588224644
		},
		'letterOrthogVtr': {
			'x': 0.33250815521290583,
			'y': - 0.8750775679886709,
			'z': 0.35167822895360373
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
		'letterVtr': {
			'x': - 0.05709936086532781,
			'y': 0.8922140843132794,
			'z': - 0.44798849398370405
		},
		'letterOrthogVtr': {
			'x': - 0.955976416061565,
			'y': 0.08050698838681568,
			'z': 0.2821838350348415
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
		'letterVtr': {
			'x': - 0.20598208654414735,
			'y': - 0.9782446150178695,
			'z': 0.024674951093360754
		},
		'letterOrthogVtr': {
			'x': - 0.9784879130385558,
			'y': 0.20619924656438843,
			'z': 0.006578354941042896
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
		'letterVtr': {
			'x': 0.5316034848946803,
			'y': - 0.8425734065768445,
			'z': - 0.08641637216015706
		},
		'letterOrthogVtr': {
			'x': - 0.5462164698333043,
			'y': - 0.26305910390178106,
			'z': - 0.7952656637484324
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
		'letterVtr': {
			'x': - 0.8249103185023945,
			'y': 0.4993443193926088,
			'z': 0.2649117157065922
		},
		'letterOrthogVtr': {
			'x': - 0.08580552349713536,
			'y': 0.3526041916951743,
			'z': - 0.9318302936352603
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
		'letterVtr': {
			'x': - 0.06061496892851856,
			'y': - 0.6615885041537477,
			'z': - 0.7474131900852443
		},
		'letterOrthogVtr': {
			'x': 0.40893879970362074,
			'y': 0.6666043345428933,
			'z': - 0.6232236510800827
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
		'letterVtr': {
			'x': - 0.02813591261428164,
			'y': 0.9493876266300594,
			'z': - 0.31284421813916347
		},
		'letterOrthogVtr': {
			'x': - 0.9868067524095138,
			'y': 0.023538741429835683,
			'z': 0.16018227445909186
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
		'letterVtr': {
			'x': 0.4629179520408731,
			'y': 0.8700423188646943,
			'z': 0.16950909433664385
		},
		'letterOrthogVtr': {
			'x': 0.700776916827293,
			'y': - 0.4763240647091277,
			'z': 0.5310622357323178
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
		'letterVtr': {
			'x': - 0.17451629531051183,
			'y': - 0.5453641467939029,
			'z': - 0.8198304764174438
		},
		'letterOrthogVtr': {
			'x': 0.9721879979326931,
			'y': - 0.22750411213473987,
			'z': - 0.05560913267985977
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
		'letterVtr': {
			'x': - 0.6485431986941583,
			'y': - 0.7325104967793221,
			'z': - 0.2069301610100857
		},
		'letterOrthogVtr': {
			'x': 0.6251974463147439,
			'y': - 0.6676933292599814,
			'z': 0.4041209858238557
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
		'letterVtr': {
			'x': 0.5730558878077192,
			'y': 0.6927630676856789,
			'z': - 0.437819919030227
		},
		'letterOrthogVtr': {
			'x': 0.47368606211590997,
			'y': - 0.7159578224223874,
			'z': - 0.5128605181424241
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
		'letterVtr': {
			'x': - 0.713943772411564,
			'y': - 0.7002030347226044,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.5319736769067931,
			'y': 0.542413092889478,
			'z': 0.650224610223527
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
		'letterVtr': {
			'x': 0.034890506545507405,
			'y': - 0.962626828243556,
			'z': 0.2685744628566706
		},
		'letterOrthogVtr': {
			'x': 0.8432910173286554,
			'y': 0.1725761105268741,
			'z': 0.5089968036915534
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
		'letterVtr': {
			'x': - 0.5340441642161746,
			'y': 0.7215030181830254,
			'z': - 0.4407155833635022
		},
		'letterOrthogVtr': {
			'x': 0.8085387049433365,
			'y': 0.283489857410985,
			'z': - 0.5156536273058216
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
		'letterVtr': {
			'x': - 0.8548377347085284,
			'y': 0.4329126580090981,
			'z': 0.28607530102035933
		},
		'letterOrthogVtr': {
			'x': 0.1430404200251639,
			'y': 0.7265545821426239,
			'z': - 0.6720549660605016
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
		'letterVtr': {
			'x': 0.5543472011571082,
			'y': - 0.8097176959638072,
			'z': - 0.19250047639511017
		},
		'letterOrthogVtr': {
			'x': - 0.5390042927480165,
			'y': - 0.5255071123603972,
			'z': 0.6582679144982287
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
		'letterVtr': {
			'x': - 0.017411482693656083,
			'y': 0.9150658931548349,
			'z': - 0.40292834531111404
		},
		'letterOrthogVtr': {
			'x': - 0.9281496974184632,
			'y': 0.1350616749125948,
			'z': 0.34683783408362373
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
		'letterVtr': {
			'x': - 0.19874776702788396,
			'y': - 0.40407071140489126,
			'z': - 0.8928752350055268
		},
		'letterOrthogVtr': {
			'x': - 0.26238387050092515,
			'y': - 0.8558544376862589,
			'z': 0.4457217584925499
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
		'letterVtr': {
			'x': 0.22556626269403846,
			'y': - 0.08910895992126684,
			'z': 0.9701440379634325
		},
		'letterOrthogVtr': {
			'x': - 0.11069023611178043,
			'y': 0.9870156404389736,
			'z': 0.11639500486859798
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
		'letterVtr': {
			'x': 0.3068816375810423,
			'y': 0.5010781823630622,
			'z': 0.8091627250901438
		},
		'letterOrthogVtr': {
			'x': - 0.9505618123452764,
			'y': 0.11893842442245503,
			'z': 0.286855176189602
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
		'letterVtr': {
			'x': - 0.41799174262322525,
			'y': - 0.7330810911502235,
			'z': 0.5365398558325345
		},
		'letterOrthogVtr': {
			'x': - 0.8401487487860531,
			'y': 0.5366198065601518,
			'z': 0.0786718699445661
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
		'letterVtr': {
			'x': - 0.7223787845398721,
			'y': 0.3530351801497072,
			'z': - 0.5945881374727896
		},
		'letterOrthogVtr': {
			'x': - 0.6441797234124143,
			'y': - 0.6561714620153933,
			'z': 0.39302862030758917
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
		'letterVtr': {
			'x': - 0.4009564791399377,
			'y': 0.7681196783273223,
			'z': - 0.49922546169244564
		},
		'letterOrthogVtr': {
			'x': - 0.8145728566233355,
			'y': - 0.049584532278995036,
			'z': 0.5779380896005837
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
		'letterVtr': {
			'x': - 0.8539777638542585,
			'y': 0.5016921383441257,
			'z': 0.13793830927693385
		},
		'letterOrthogVtr': {
			'x': - 0.24776913915910284,
			'y': - 0.6252297294145724,
			'z': 0.74006637481819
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
		'letterVtr': {
			'x': - 0.05521458819467557,
			'y': - 0.4266096317200818,
			'z': - 0.902748897187999
		},
		'letterOrthogVtr': {
			'x': - 0.8655444160389286,
			'y': 0.471194167643712,
			'z': - 0.16973190696619006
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
		'letterVtr': {
			'x': 0.16815320200351422,
			'y': 0.49875940582663447,
			'z': - 0.8502726361323337
		},
		'letterOrthogVtr': {
			'x': - 0.9603253887023151,
			'y': - 0.11179350336984284,
			'z': - 0.25549434517821396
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
		'letterVtr': {
			'x': 0.6898396561318576,
			'y': - 0.7232512641631582,
			'z': - 0.032075811981521825
		},
		'letterOrthogVtr': {
			'x': - 0.6369582147130778,
			'y': - 0.5852817274709946,
			'z': - 0.5017265512189854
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
		'letterVtr': {
			'x': - 0.6211373462411532,
			'y': 0.7299109173114066,
			'z': - 0.28533918394450936
		},
		'letterOrthogVtr': {
			'x': - 0.5747594339862087,
			'y': - 0.17675749247236236,
			'z': 0.7990046194476823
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
		'letterVtr': {
			'x': 0.4369905169612797,
			'y': - 0.3220504700636764,
			'z': 0.839834973561877
		},
		'letterOrthogVtr': {
			'x': 0.05682877104763161,
			'y': 0.9417238242812125,
			'z': 0.3315520012944939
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
		'letterVtr': {
			'x': - 0.46300629478919403,
			'y': 0.07402730104824418,
			'z': 0.8832582463159314
		},
		'letterOrthogVtr': {
			'x': 0.7320076951602931,
			'y': - 0.5299650392586991,
			'z': 0.42813758464965557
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
		'letterVtr': {
			'x': 0.3983430588108465,
			'y': 0.9103215353114645,
			'z': - 0.11241667956934412
		},
		'letterOrthogVtr': {
			'x': - 0.8954288609630034,
			'y': 0.3593743122810731,
			'z': - 0.26278747806355635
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
		'letterVtr': {
			'x': - 0.6488296585504747,
			'y': - 0.6597598824501331,
			'z': 0.3791265905929849
		},
		'letterOrthogVtr': {
			'x': - 0.6478406964928424,
			'y': 0.7403051542653556,
			'z': 0.17958482824508537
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
		'letterVtr': {
			'x': 0.7129623053243002,
			'y': - 0.32592300061031,
			'z': - 0.6208534036790258
		},
		'letterOrthogVtr': {
			'x': 0.2850726078210366,
			'y': 0.9436645564849708,
			'z': - 0.16802027587210083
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
		'letterVtr': {
			'x': 0.9155304789721594,
			'y': - 0.16249096415809866,
			'z': 0.36796824406459283
		},
		'letterOrthogVtr': {
			'x': 0.3714611915710108,
			'y': - 0.009463705282597969,
			'z': - 0.9284002485129832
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
		'letterVtr': {
			'x': - 0.060225226865574875,
			'y': 0.9976262091229159,
			'z': - 0.03338965288873158
		},
		'letterOrthogVtr': {
			'x': - 0.18551098385138384,
			'y': 0.021681119664413953,
			'z': 0.9824029743036148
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
		'letterVtr': {
			'x': 0.6723332967218719,
			'y': 0.14061493106775627,
			'z': - 0.7267705134909573
		},
		'letterOrthogVtr': {
			'x': 0.7344916634923062,
			'y': - 0.24892726652272734,
			'z': 0.6313138777516523
		},
		'shortNameVtr': {
			'x': 0.31909244508504475,
			'y': 0.2290496242994846,
			'z': - 0.9196283385683113
		},
		'shortNameOrthogVtr': {
			'x': 0.9432338401002389,
			'y': - 0.17109533151413475,
			'z': 0.28466877318003286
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
		'letterVtr': {
			'x': - 0.6511372340338837,
			'y': - 0.7589600137390001,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.43288184885533,
			'y': - 0.371383847139099,
			'z': 0.8213935372376346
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
		'letterVtr': {
			'x': - 0.9969758504972311,
			'y': - 0.0670193639864402,
			'z': 0.039339018495328594
		},
		'letterOrthogVtr': {
			'x': 0.0552148315399979,
			'y': - 0.9671116882822258,
			'z': - 0.2482867390053541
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
		'letterVtr': {
			'x': 0.8851448725995367,
			'y': 0.44400469986762037,
			'z': - 0.13920625347380983
		},
		'letterOrthogVtr': {
			'x': - 0.07751900027452147,
			'y': 0.4356913532530417,
			'z': 0.8967518326142258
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
		'letterVtr': {
			'x': - 0.4459600178783215,
			'y': - 0.28681546103804406,
			'z': 0.8478540875430756
		},
		'letterOrthogVtr': {
			'x': 0.3900711603345581,
			'y': 0.7902984461879343,
			'z': 0.4725175719782154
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
		'letterVtr': {
			'x': - 0.4253375250782417,
			'y': 0.8784681501720807,
			'z': 0.2176733766301213
		},
		'letterOrthogVtr': {
			'x': - 0.0816423000055728,
			'y': - 0.27677618719090785,
			'z': 0.95745990884938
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
		'letterVtr': {
			'x': - 0.6462430808353549,
			'y': 0.5092071166659637,
			'z': - 0.5683995010634373
		},
		'letterOrthogVtr': {
			'x': - 0.4275721127806586,
			'y': 0.37533568249450944,
			'z': 0.8223777804748038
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
		'letterVtr': {
			'x': 0.9470492084529195,
			'y': - 0.2651070911657941,
			'z': 0.18115194446185168
		},
		'letterOrthogVtr': {
			'x': - 0.10533949392370329,
			'y': 0.27642675809154005,
			'z': 0.9552443867570746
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
		'letterVtr': {
			'x': - 0.19469457864398013,
			'y': 0.9808030152323705,
			'z': 0.010930066684788908
		},
		'letterOrthogVtr': {
			'x': - 0.9606235238300548,
			'y': - 0.188413093731027,
			'z': - 0.20421300540130163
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
		'letterVtr': {
			'x': 0.469577469670472,
			'y': 0.46485287091086713,
			'z': 0.7506056277325677
		},
		'letterOrthogVtr': {
			'x': 0.8430515838835765,
			'y': - 0.48858594354789076,
			'z': - 0.2248283849490774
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
		'letterVtr': {
			'x': - 0.49732819496640457,
			'y': 0.5163763831675637,
			'z': - 0.6971514164069689
		},
		'letterOrthogVtr': {
			'x': - 0.5079281414990326,
			'y': 0.4781511977687966,
			'z': 0.7165057118722807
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
		'letterVtr': {
			'x': 0.6064119981470469,
			'y': 0.31477678102618534,
			'z': 0.7301918012619004
		},
		'letterOrthogVtr': {
			'x': - 0.5669903567657427,
			'y': 0.8150047617003244,
			'z': 0.11953733199487518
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
		'letterVtr': {
			'x': - 0.9160890084837201,
			'y': 0.3797000825880563,
			'z': - 0.1288750395458247
		},
		'letterOrthogVtr': {
			'x': - 0.3868007740151266,
			'y': - 0.7521180160490207,
			'z': 0.5335762842891204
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
		'letterVtr': {
			'x': 0.5179143308457504,
			'y': 0.615241989809702,
			'z': 0.5943416861365162
		},
		'letterOrthogVtr': {
			'x': 0.47590878509089873,
			'y': - 0.784567969843937,
			'z': 0.3974467624327418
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
		'letterVtr': {
			'x': 0.5886671889587419,
			'y': 0.8010704775884402,
			'z': - 0.10842984173944423
		},
		'letterOrthogVtr': {
			'x': - 0.40090050870671856,
			'y': 0.40577744225078993,
			'z': 0.8213546429400037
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
		'letterVtr': {
			'x': - 0.42104100541571365,
			'y': - 0.7465810697600618,
			'z': - 0.5151127818589311
		},
		'letterOrthogVtr': {
			'x': - 0.5998344663728575,
			'y': - 0.1968119971843135,
			'z': 0.7755408762376814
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
		'letterVtr': {
			'x': 0.7346242438953193,
			'y': - 0.01949164376471747,
			'z': - 0.6781941433723676
		},
		'letterOrthogVtr': {
			'x': - 0.6434073073352375,
			'y': 0.29718531763837086,
			'z': - 0.7054841768939966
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
		'letterVtr': {
			'x': - 0.5814164472814359,
			'y': - 0.8133815457424431,
			'z': - 0.019114807774797384
		},
		'letterOrthogVtr': {
			'x': 0.8004059581847118,
			'y': - 0.5676106417076007,
			'z': - 0.19279123818965338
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
		'letterVtr': {
			'x': - 0.0780047350821924,
			'y': - 0.5753206546218422,
			'z': 0.8141998560981524
		},
		'letterOrthogVtr': {
			'x': 0.9431811187733115,
			'y': - 0.3071779866695938,
			'z': - 0.12669278470039058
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
		'letterVtr': {
			'x': 0.6677289011895025,
			'y': - 0.09259270431925677,
			'z': - 0.7386235208975586
		},
		'letterOrthogVtr': {
			'x': 0.06924925813935028,
			'y': - 0.9802050161891556,
			'z': 0.18547955813179706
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
		'letterVtr': {
			'x': - 0.7134474936619406,
			'y': - 0.6672382490688115,
			'z': - 0.21397614999593256
		},
		'letterOrthogVtr': {
			'x': 0.6502906898210311,
			'y': - 0.7442253939665012,
			'z': 0.15248141430185438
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
		'letterVtr': {
			'x': 0.11072856240480672,
			'y': 0.4720600555924121,
			'z': 0.8745847525436591
		},
		'letterOrthogVtr': {
			'x': - 0.8598424627431482,
			'y': - 0.39580818623409414,
			'z': 0.32250088212883127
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
		'letterVtr': {
			'x': 0.6686455428792959,
			'y': 0.5826562917802811,
			'z': 0.4619792026017008
		},
		'letterOrthogVtr': {
			'x': - 0.21940407397394696,
			'y': 0.7482233313311308,
			'z': - 0.6261179591541671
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
		'letterVtr': {
			'x': 0.17747557509497758,
			'y': - 0.6089060487620318,
			'z': 0.7731337814542302
		},
		'letterOrthogVtr': {
			'x': - 0.71465548995545,
			'y': - 0.619845824286281,
			'z': - 0.32412757487044663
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
		'letterVtr': {
			'x': - 0.20439847000533917,
			'y': - 0.3226742563070499,
			'z': 0.9241767091720982
		},
		'letterOrthogVtr': {
			'x': - 0.1399228355885868,
			'y': 0.9440450027765954,
			'z': 0.29866474986745134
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
		'letterVtr': {
			'x': 0.947580568344252,
			'y': - 0.2831186892538678,
			'z': 0.14810426830971554
		},
		'letterOrthogVtr': {
			'x': 0.01508564467159329,
			'y': - 0.4233661750853257,
			'z': - 0.9058330448368859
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
		'letterVtr': {
			'x': - 0.17702238960151034,
			'y': - 0.884817900339005,
			'z': - 0.4309992538502195
		},
		'letterOrthogVtr': {
			'x': - 0.9088132488911128,
			'y': 0.315047461550104,
			'z': - 0.27350242340940295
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
		'letterVtr': {
			'x': 0.593023013072903,
			'y': - 0.8051429288045544,
			'z': 0.00828071023279614
		},
		'letterOrthogVtr': {
			'x': 0.7105354950184927,
			'y': 0.5281229202574995,
			'z': 0.46500052840563133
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
		'letterVtr': {
			'x': - 0.4412441034244167,
			'y': - 0.8721917762378686,
			'z': 0.21115195158040714
		},
		'letterOrthogVtr': {
			'x': - 0.09632295574998057,
			'y': 0.2799691369101862,
			'z': 0.9551644730481514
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
		'letterVtr': {
			'x': - 0.009031350782291683,
			'y': 0.9999592165198774,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.4662240814126916,
			'y': - 0.004210804953669862,
			'z': 0.8846566424509196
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
		'letterVtr': {
			'x': 0.04440803899954236,
			'y': 0.13555194515743071,
			'z': 0.9897745178757897
		},
		'letterOrthogVtr': {
			'x': - 0.7577561507199444,
			'y': 0.6502116003227555,
			'z': - 0.055049894203478354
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
		'letterVtr': {
			'x': - 0.9593537971079025,
			'y': 0.1826708736711967,
			'z': 0.2151084468049801
		},
		'letterOrthogVtr': {
			'x': - 0.18737092069589473,
			'y': - 0.9822881099280194,
			'z': - 0.0014856552802885517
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
		'letterVtr': {
			'x': 0.6626248311536935,
			'y': 0.7345838464761099,
			'z': - 0.1459962521262175
		},
		'letterOrthogVtr': {
			'x': - 0.19682128379367958,
			'y': 0.3588769961667339,
			'z': 0.9123972182488008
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
		'letterVtr': {
			'x': 0.41067693833191343,
			'y': - 0.6713204884481306,
			'z': 0.6169872398292275
		},
		'letterOrthogVtr': {
			'x': 0.8861693488343358,
			'y': 0.13461890097637363,
			'z': - 0.4433752774867386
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
		'letterVtr': {
			'x': - 0.7676880561522952,
			'y': 0.6214968279818529,
			'z': - 0.15619456216400546
		},
		'letterOrthogVtr': {
			'x': - 0.5238520354611598,
			'y': - 0.4682440061347126,
			'z': 0.7115662974467768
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
		'letterVtr': {
			'x': - 0.6335730753537707,
			'y': - 0.3184142146058677,
			'z': 0.7051223625185159
		},
		'letterOrthogVtr': {
			'x': - 0.7278489777311259,
			'y': 0.5543328309779585,
			'z': - 0.40367186936386446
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
		'letterVtr': {
			'x': 0.2729965659513373,
			'y': 0.90558247969979,
			'z': 0.3246432618114171
		},
		'letterOrthogVtr': {
			'x': 0.6965141368881858,
			'y': 0.046716155013664606,
			'z': - 0.7160207105773162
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
		'letterVtr': {
			'x': 0.24107939999876954,
			'y': 0.96411019583463,
			'z': 0.11123063060122049
		},
		'letterOrthogVtr': {
			'x': 0.09438856482876126,
			'y': 0.09077551384160674,
			'z': - 0.9913882210901841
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
		'letterVtr': {
			'x': 0.7032114130973826,
			'y': 0.7103395536784203,
			'z': 0.030189848782743996
		},
		'letterOrthogVtr': {
			'x': - 0.6851717103415359,
			'y': 0.6657361310403196,
			'z': 0.29552517858064287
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
		'letterVtr': {
			'x': 0.07774704569868168,
			'y': - 0.119790596155464,
			'z': - 0.9897502765636619
		},
		'letterOrthogVtr': {
			'x': 0.023503702794696463,
			'y': - 0.9922590834500211,
			'z': 0.1219405070756319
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
		'letterVtr': {
			'x': 0.5820247480235258,
			'y': 0.7748237891996979,
			'z': - 0.24676970717325494
		},
		'letterOrthogVtr': {
			'x': - 0.7486006699978611,
			'y': 0.392031568874435,
			'z': - 0.5347039235732267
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
		'letterVtr': {
			'x': - 0.28900774591627193,
			'y': - 0.13336575420872077,
			'z': 0.9479916130455662
		},
		'letterOrthogVtr': {
			'x': 0.8626928897699271,
			'y': 0.3930028569085044,
			'z': 0.3182918981095276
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
		'letterVtr': {
			'x': - 0.3978345053480127,
			'y': 0.6167754539719893,
			'z': - 0.6792022863125157
		},
		'letterOrthogVtr': {
			'x': 0.6234169280972542,
			'y': - 0.3614092640628064,
			'z': - 0.6933503281973433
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
		'letterVtr': {
			'x': - 0.24900791817080142,
			'y': - 0.45680543516578903,
			'z': 0.8540045966452625
		},
		'letterOrthogVtr': {
			'x': 0.9403223775418853,
			'y': 0.0971268146367023,
			'z': 0.3261291280651024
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
		'letterVtr': {
			'x': - 0.511888589990465,
			'y': - 0.08788796750577285,
			'z': 0.854544192306798
		},
		'letterOrthogVtr': {
			'x': 0.42995402437327546,
			'y': 0.8349834863996434,
			'z': 0.34342701461172426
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
		'letterVtr': {
			'x': 0.7969751088057498,
			'y': - 0.05395897614720391,
			'z': - 0.6015971283485393
		},
		'letterOrthogVtr': {
			'x': - 0.48158585930000314,
			'y': 0.5443883983851359,
			'z': - 0.6868160829697748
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
		'letterVtr': {
			'x': - 0.7249528311452923,
			'y': 0.6209389076123125,
			'z': 0.29812458071694337
		},
		'letterOrthogVtr': {
			'x': 0.02083617905879423,
			'y': 0.4523895417166077,
			'z': - 0.8915770051922982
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
		'letterVtr': {
			'x': 0.7169523711725669,
			'y': - 0.3735565100326632,
			'z': 0.5885871484175056
		},
		'letterOrthogVtr': {
			'x': 0.6967112159737407,
			'y': 0.41294205154650987,
			'z': - 0.5865768011104353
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
		'letterVtr': {
			'x': 0.6127862479520647,
			'y': 0.7198578144753608,
			'z': - 0.3260333437849384
		},
		'letterOrthogVtr': {
			'x': 0.28702446685971994,
			'y': - 0.5871389146667586,
			'z': - 0.756891571037645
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
		'letterVtr': {
			'x': - 0.25794824678518813,
			'y': 0.4818038719139683,
			'z': - 0.8374531216666138
		},
		'letterOrthogVtr': {
			'x': 0.4589439676819055,
			'y': 0.8238540347520237,
			'z': 0.3326183457826727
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
		'letterVtr': {
			'x': 0.34501710677318603,
			'y': 0.9103674255209924,
			'z': - 0.22846082067641318
		},
		'letterOrthogVtr': {
			'x': 0.03715986373913058,
			'y': 0.22996732991361415,
			'z': 0.9724886486223333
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
		'letterVtr': {
			'x': - 0.5623464726244607,
			'y': 0.3862233563450766,
			'z': 0.731162063936834
		},
		'letterOrthogVtr': {
			'x': 0.39847416883004383,
			'y': 0.9013526654811839,
			'z': - 0.16965172915467502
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
		'letterVtr': {
			'x': - 0.559639615500324,
			'y': 0.8015748285446335,
			'z': - 0.21043121205346738
		},
		'letterOrthogVtr': {
			'x': - 0.11013575831129857,
			'y': - 0.323602329269426,
			'z': - 0.9397614842249058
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
		'letterVtr': {
			'x': - 0.42932805646399974,
			'y': 0.8072746394342335,
			'z': - 0.4049507086784428
		},
		'letterOrthogVtr': {
			'x': - 0.6356963099297934,
			'y': 0.04838552438298893,
			'z': 0.7704213409374296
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
		'letterVtr': {
			'x': 0.5617773005874844,
			'y': - 0.6960836171440967,
			'z': 0.44707254723168804
		},
		'letterOrthogVtr': {
			'x': - 0.22161758050036962,
			'y': 0.3940318321343326,
			'z': 0.8919778939402162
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
		'letterVtr': {
			'x': - 0.3296021721754827,
			'y': - 0.6005385399342194,
			'z': - 0.7285024846566273
		},
		'letterOrthogVtr': {
			'x': - 0.8514742706087028,
			'y': - 0.14426339627889143,
			'z': 0.5041623141265689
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
		'letterVtr': {
			'x': 0.5480667234632066,
			'y': - 0.3576948203519701,
			'z': 0.7560934347854615
		},
		'letterOrthogVtr': {
			'x': - 0.6423257288517024,
			'y': 0.3990205657054714,
			'z': 0.654370114078581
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
		'letterVtr': {
			'x': - 0.9179687451384969,
			'y': - 0.3966527233599352,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.06542366477183978,
			'y': 0.151409219995371,
			'z': 0.9863037018019426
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
		'letterVtr': {
			'x': - 0.3162831916570834,
			'y': - 0.06861602137234908,
			'z': 0.946180101400488
		},
		'letterOrthogVtr': {
			'x': - 0.66675423038676,
			'y': 0.7255687478834588,
			'z': - 0.17026094195730637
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
		'letterVtr': {
			'x': 0.4255039576037942,
			'y': - 0.8714085675601319,
			'z': 0.24411777986518624
		},
		'letterOrthogVtr': {
			'x': - 0.42950660268076984,
			'y': - 0.4319019479009673,
			'z': - 0.7930856105446458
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
		'letterVtr': {
			'x': - 0.6647465942086727,
			'y': 0.6117422887122054,
			'z': 0.4288162050215951
		},
		'letterOrthogVtr': {
			'x': 0.1670434699383977,
			'y': 0.6811771568169669,
			'z': - 0.712807239147929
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
		'letterVtr': {
			'x': 0.8761997963021712,
			'y': - 0.4497308605389794,
			'z': 0.17325146475254635
		},
		'letterOrthogVtr': {
			'x': - 0.3267671227272201,
			'y': - 0.29012549967114865,
			'z': 0.8994723130509021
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
		'letterVtr': {
			'x': 0.3582949743624413,
			'y': 0.8901005897276509,
			'z': - 0.2816836017824
		},
		'letterOrthogVtr': {
			'x': 0.7013329025759796,
			'y': - 0.057458454640804374,
			'z': 0.7105143811033261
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
		'letterVtr': {
			'x': 0.009306336556290505,
			'y': 0.9574598703029581,
			'z': 0.2884163463802693
		},
		'letterOrthogVtr': {
			'x': 0.9405113433110038,
			'y': 0.08958361663356254,
			'z': - 0.3277395135380868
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
		'letterVtr': {
			'x': - 0.865666434502942,
			'y': 0.32338683763186193,
			'z': 0.382155174531796
		},
		'letterOrthogVtr': {
			'x': 0.49917775580928736,
			'y': 0.6155104020226486,
			'z': 0.6098922143355503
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
		'letterVtr': {
			'x': - 0.8909923154679187,
			'y': 0.4525572551813802,
			'z': - 0.03639539201343367
		},
		'letterOrthogVtr': {
			'x': 0.04637642793669087,
			'y': 0.1704624397500368,
			'z': 0.9842722100955089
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
		'letterVtr': {
			'x': - 0.5802649497019554,
			'y': 0.7352442842698491,
			'z': 0.35029763144489623
		},
		'letterOrthogVtr': {
			'x': - 0.35225123802456704,
			'y': 0.16123191870842557,
			'z': - 0.9219128666526786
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
		'letterVtr': {
			'x': - 0.5449316137974893,
			'y': 0.7521081305268823,
			'z': 0.3706519880958715
		},
		'letterOrthogVtr': {
			'x': 0.8373396848791405,
			'y': 0.46508129065761067,
			'z': 0.28733542281931257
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
		'letterVtr': {
			'x': 0.8880448243960027,
			'y': 0.06535151024202812,
			'z': - 0.4550885298187144
		},
		'letterOrthogVtr': {
			'x': - 0.3097901357568204,
			'y': 0.8164545397868853,
			'z': - 0.4872700034366533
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
		'letterVtr': {
			'x': - 0.6176868329942985,
			'y': 0.760042132046836,
			'z': - 0.20198745965820047
		},
		'letterOrthogVtr': {
			'x': 0.5738494091179065,
			'y': 0.25998007091682257,
			'z': - 0.7765997800547675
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
		'letterVtr': {
			'x': 0.983453320343476,
			'y': - 0.12755904727596362,
			'z': 0.1286400255108822
		},
		'letterOrthogVtr': {
			'x': - 0.1143459967612854,
			'y': - 0.9878380017195776,
			'z': - 0.10536164094839984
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
		'letterVtr': {
			'x': - 0.8965069385775014,
			'y': 0.4404306980524576,
			'z': - 0.04791773466495634
		},
		'letterOrthogVtr': {
			'x': - 0.4192526419119777,
			'y': - 0.8084580897168724,
			'z': 0.4130650547083021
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
		'letterVtr': {
			'x': 0.3560623373075845,
			'y': 0.298269809636974,
			'z': 0.8855815787436996
		},
		'letterOrthogVtr': {
			'x': - 0.8915312287625823,
			'y': - 0.17551908756337387,
			'z': 0.4175704946976029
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
		'letterVtr': {
			'x': 0.6817831261207067,
			'y': - 0.7175687370850201,
			'z': - 0.1423617803179145
		},
		'letterOrthogVtr': {
			'x': - 0.5317891324419434,
			'y': - 0.3524988239396142,
			'z': - 0.7700291538233046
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
		'letterVtr': {
			'x': - 0.18416707823747192,
			'y': 0.9480767124391558,
			'z': - 0.2592933370220591
		},
		'letterOrthogVtr': {
			'x': 0.17817810092735062,
			'y': - 0.22723199658525411,
			'z': - 0.9574017882152728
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
		'letterVtr': {
			'x': - 0.5145006158326378,
			'y': 0.11715621489468818,
			'z': 0.849448961162109
		},
		'letterOrthogVtr': {
			'x': - 0.5588319156435764,
			'y': - 0.7971701182308503,
			'z': - 0.2285316010050759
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
		'letterVtr': {
			'x': - 0.2761008072001049,
			'y': 0.508494211512165,
			'z': 0.8155991546845006
		},
		'letterOrthogVtr': {
			'x': - 0.021613355982944435,
			'y': 0.8450853469760786,
			'z': - 0.5341943645991365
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
		'letterVtr': {
			'x': - 0.4771515752558045,
			'y': 0.8788210137627026,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.6172003428617973,
			'y': 0.33510591034234066,
			'z': 0.7118762291472521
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
		'letterVtr': {
			'x': 0.4533492550857298,
			'y': - 0.5143746038001578,
			'z': - 0.7279376483454091
		},
		'letterOrthogVtr': {
			'x': 0.8350431179097483,
			'y': - 0.04052658703187567,
			'z': 0.5486898823334672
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
		'letterVtr': {
			'x': 0.20968681192378416,
			'y': 0.9684256568383218,
			'z': 0.1348450521246672
		},
		'letterOrthogVtr': {
			'x': - 0.9019989741296187,
			'y': 0.13835857020182787,
			'z': 0.4089679164932392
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
		'letterVtr': {
			'x': 0.2527785444330769,
			'y': 0.7769029892855828,
			'z': 0.576649592658679
		},
		'letterOrthogVtr': {
			'x': 0.15588584757960133,
			'y': 0.555515430566226,
			'z': - 0.8167632514549179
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
		'serialNo': 929,
		'main': false,
		'letterVtr': {
			'x': - 0.3406313141006097,
			'y': 0.2663310843619431,
			'z': - 0.9016862322097877
		},
		'letterOrthogVtr': {
			'x': 0.9026331297150235,
			'y': - 0.17574095193156064,
			'z': - 0.3928976341937559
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
		'letterVtr': {
			'x': - 0.25605484728754657,
			'y': - 0.22576745344318572,
			'z': - 0.9399281739294394
		},
		'letterOrthogVtr': {
			'x': 0.9647421003548711,
			'y': 0.001572429219006112,
			'z': - 0.2631923389257817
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
		'letterVtr': {
			'x': - 0.5641927395027424,
			'y': 0.7033754091411641,
			'z': 0.43237667202092495
		},
		'letterOrthogVtr': {
			'x': 0.603818442743239,
			'y': - 0.00565593746497331,
			'z': 0.7971018119252533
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
		'letterVtr': {
			'x': 0.7366423796370931,
			'y': 0.4436179637320331,
			'z': - 0.5104518652888296
		},
		'letterOrthogVtr': {
			'x': - 0.6316997922849678,
			'y': 0.18184230305678223,
			'z': - 0.7535839364305306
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
		'letterVtr': {
			'x': 0.9466186830222656,
			'y': - 0.29449936227296675,
			'z': - 0.13108468474237356
		},
		'letterOrthogVtr': {
			'x': 0.3216350734961048,
			'y': 0.8357127954477086,
			'z': 0.44512358174121913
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
		'letterVtr': {
			'x': 0.5614096037573099,
			'y': - 0.17920719714983607,
			'z': - 0.8079010071158221
		},
		'letterOrthogVtr': {
			'x': 0.5975871813586826,
			'y': 0.7631390133366049,
			'z': 0.24598456658786028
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
		'letterVtr': {
			'x': - 0.8936320523304389,
			'y': 0.11618311533331893,
			'z': - 0.43350114043579235
		},
		'letterOrthogVtr': {
			'x': 0.44812814112836946,
			'y': 0.28383872645639197,
			'z': - 0.8477126556165395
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
		'letterVtr': {
			'x': - 0.8943030463194097,
			'y': - 0.2776196024144446,
			'z': - 0.3509265132461061
		},
		'letterOrthogVtr': {
			'x': - 0.054156456524436375,
			'y': - 0.7113408311644341,
			'z': 0.7007576614886267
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
		'letterVtr': {
			'x': 0.5308633702344693,
			'y': 0.8474574220238448,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.7544247980317382,
			'y': - 0.472585973599885,
			'z': 0.45552795926421474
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
		'letterVtr': {
			'x': - 0.27593157561321313,
			'y': 0.2663103101094778,
			'z': 0.9235478245922099
		},
		'letterOrthogVtr': {
			'x': - 0.33250815124873334,
			'y': 0.8750775641627211,
			'z': - 0.35167824222176175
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
		'letterVtr': {
			'x': - 0.27463965405881857,
			'y': 0.09781517779367312,
			'z': - 0.9565590684383505
		},
		'letterOrthogVtr': {
			'x': 0.8840211564895412,
			'y': 0.4170304108846702,
			'z': - 0.2111687270318636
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
		'letterVtr': {
			'x': - 0.9855176079367961,
			'y': 0.15811126141569062,
			'z': - 0.06128518140688347
		},
		'letterOrthogVtr': {
			'x': 0.015247560772026658,
			'y': - 0.27731920483129074,
			'z': - 0.960656843270397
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
		'letterVtr': {
			'x': 0.4256698536936716,
			'y': 0.8288859015448834,
			'z': 0.36297842618609466
		},
		'letterOrthogVtr': {
			'x': 0.20303423188998174,
			'y': 0.30341738626684245,
			'z': - 0.9309752898932617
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
		'letterVtr': {
			'x': - 0.06741367114379532,
			'y': - 0.8817007164665589,
			'z': 0.4669681397325437
		},
		'letterOrthogVtr': {
			'x': - 0.8737006468029838,
			'y': - 0.17382973093240908,
			'z': - 0.45434612843075245
		},
		'shortNameVtr': {
			'x': 0.24847384252967364,
			'y': - 0.7618077242937231,
			'z': 0.5982555814908521
		},
		'shortNameOrthogVtr': {
			'x': - 0.8403321800690339,
			'y': - 0.47671995970390857,
			'z': - 0.258030825988541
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
		'letterVtr': {
			'x': - 0.5279916825293298,
			'y': - 0.8295407597229344,
			'z': - 0.18189807898420549
		},
		'letterOrthogVtr': {
			'x': - 0.7617307264196201,
			'y': 0.3678886416295395,
			'z': 0.5333143986319986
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
		'letterVtr': {
			'x': 0.017572169202252422,
			'y': 0.19010411246181264,
			'z': - 0.9816066652659982
		},
		'letterOrthogVtr': {
			'x': - 0.7301341164388611,
			'y': - 0.6682811096176862,
			'z': - 0.142493966679987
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
		'letterVtr': {
			'x': 0.795563040929192,
			'y': - 0.0994274106064503,
			'z': 0.5976567894097692
		},
		'letterOrthogVtr': {
			'x': - 0.4655063512250486,
			'y': - 0.731691561798145,
			'z': 0.49792699802534657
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
		'letterVtr': {
			'x': - 0.63886964337453,
			'y': 0.7517246513630867,
			'z': 0.16357147461445276
		},
		'letterOrthogVtr': {
			'x': - 0.06214354710091946,
			'y': - 0.2623513041901595,
			'z': 0.9629693519232262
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
		'letterVtr': {
			'x': 0.5166863608812632,
			'y': - 0.42384878086495703,
			'z': - 0.7439001380820993
		},
		'letterOrthogVtr': {
			'x': 0.027738671281162253,
			'y': 0.8766957432034272,
			'z': - 0.48024487500081225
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
		'letterVtr': {
			'x': 0.4812298342595661,
			'y': - 0.06763115190879906,
			'z': 0.8739816210367353
		},
		'letterOrthogVtr': {
			'x': - 0.017565757335025252,
			'y': 0.9960751422867765,
			'z': 0.08675111000802928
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
		'letterVtr': {
			'x': - 0.0013990090755484188,
			'y': 0.25351440046357526,
			'z': - 0.967330600948404
		},
		'letterOrthogVtr': {
			'x': - 0.10141767642593436,
			'y': - 0.9623798831924258,
			'z': - 0.2520702587273969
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
		'letterVtr': {
			'x': 0.599698628815551,
			'y': 0.5670335550612832,
			'z': 0.5646543208293995
		},
		'letterOrthogVtr': {
			'x': 0.5496067609773744,
			'y': - 0.8047227365614888,
			'z': 0.2243963581454641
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
		'letterVtr': {
			'x': 0.7025202816140591,
			'y': 0.423738569834278,
			'z': - 0.5717612074596388
		},
		'letterOrthogVtr': {
			'x': - 0.52847023452518,
			'y': 0.8487080879301521,
			'z': - 0.020341895261915016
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
		'letterVtr': {
			'x': - 0.47258899131863763,
			'y': 0.6112618154249666,
			'z': 0.6348374896678728
		},
		'letterOrthogVtr': {
			'x': 0.8741720896854352,
			'y': 0.4164696098138219,
			'z': 0.2497523207430153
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
		'letterVtr': {
			'x': - 0.755694228569265,
			'y': 0.6503124602815942,
			'z': 0.07758825239431186
		},
		'letterOrthogVtr': {
			'x': - 0.6153001256381554,
			'y': - 0.6643909665682345,
			'z': - 0.42425275359412484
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
		'letterVtr': {
			'x': 0.6953486214535873,
			'y': - 0.7080896795887729,
			'z': - 0.12287921021256798
		},
		'letterOrthogVtr': {
			'x': - 0.6753085363261909,
			'y': - 0.7022640738612562,
			'z': 0.22535206084873052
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
		'letterVtr': {
			'x': 0.136249777919225,
			'y': 0.990265816490441,
			'z': - 0.028453658947171494
		},
		'letterOrthogVtr': {
			'x': - 0.22608317274820497,
			'y': 0.05904450546422696,
			'z': 0.9723168955513373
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
		'letterVtr': {
			'x': 0.3650336642502474,
			'y': - 0.7806902529472652,
			'z': 0.5072210099327241
		},
		'letterOrthogVtr': {
			'x': - 0.22042279716958224,
			'y': 0.45685357890614525,
			'z': 0.8617996274822723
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
		'letterVtr': {
			'x': 0.9914489096625513,
			'y': - 0.13049543872847813,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.0647410716495916,
			'y': - 0.49187516071674786,
			'z': 0.8682553886452624
		},
		'shortNameVtr': {
			'x': 0.9914489096625513,
			'y': - 0.13049543872847813,
			'z': 0
		},
		'shortNameOrthogVtr': {
			'x': - 0.0647410716495916,
			'y': - 0.49187516071674786,
			'z': 0.8682553886452624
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
		'letterVtr': {
			'x': - 0.9532693071016908,
			'y': - 0.3019845804396129,
			'z': - 0.009107212228405617
		},
		'letterOrthogVtr': {
			'x': - 0.07819110871280449,
			'y': 0.27571731828885554,
			'z': - 0.9580532923140884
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
		'letterVtr': {
			'x': - 0.6840020828496993,
			'y': - 0.6895328578202229,
			'z': - 0.23808735506857487
		},
		'letterOrthogVtr': {
			'x': 0.7291970553720857,
			'y': - 0.6372041088562315,
			'z': - 0.249484624963976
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
		'letterVtr': {
			'x': 0.9506262612880223,
			'y': 0.05057659971835601,
			'z': 0.3061890248041001
		},
		'letterOrthogVtr': {
			'x': 0.10487118888765583,
			'y': - 0.9809433693821227,
			'z': - 0.1635608137866102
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
		'letterVtr': {
			'x': - 0.11374703603525188,
			'y': - 0.9917942879355132,
			'z': - 0.05835839452626704
		},
		'letterOrthogVtr': {
			'x': - 0.0009869184590976972,
			'y': 0.05885239806766837,
			'z': - 0.9982662075987747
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
		'letterVtr': {
			'x': - 0.5762862734223764,
			'y': - 0.6987625073887868,
			'z': - 0.42382200194502156
		},
		'letterOrthogVtr': {
			'x': 0.7380810160739616,
			'y': - 0.6676728658870716,
			'z': 0.09720780765644921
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
		'letterVtr': {
			'x': - 0.8761498168577142,
			'y': 0.47585254401646493,
			'z': - 0.0769795737403895
		},
		'letterOrthogVtr': {
			'x': - 0.4253546485331379,
			'y': - 0.8383336548579988,
			'z': - 0.3409840261708463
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
		'letterVtr': {
			'x': 0.5649090598257048,
			'y': 0.19354781158860668,
			'z': 0.8021327812501489
		},
		'letterOrthogVtr': {
			'x': - 0.4864786047737205,
			'y': 0.8633091564849293,
			'z': 0.13429768213448018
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
		'letterVtr': {
			'x': 0.33621668359817863,
			'y': 0.7024087757264827,
			'z': - 0.6273597480335074
		},
		'letterOrthogVtr': {
			'x': 0.8282130966802774,
			'y': - 0.5376480349966781,
			'z': - 0.15810647346480303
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
		'letterVtr': {
			'x': - 0.21955511994023386,
			'y': 0.8458549015259222,
			'z': 0.4861327338007613
		},
		'letterOrthogVtr': {
			'x': 0.9753220506081026,
			'y': 0.20219789649828432,
			'z': 0.0886730412767864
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
		'letterVtr': {
			'x': 0.26678043447399136,
			'y': - 0.6015483417142804,
			'z': 0.7529726371938543
		},
		'letterOrthogVtr': {
			'x': 0.4125590234953499,
			'y': 0.7773660570735776,
			'z': 0.47486531294930645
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
		'letterVtr': {
			'x': 0.45860425725559395,
			'y': - 0.7662090255991936,
			'z': 0.4501176116498653
		},
		'letterOrthogVtr': {
			'x': 0.059797051201404744,
			'y': 0.531983753426851,
			'z': 0.8446405145134205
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
		'letterVtr': {
			'x': - 0.21431278941176615,
			'y': 0.3824704188047978,
			'z': - 0.898769384788907
		},
		'letterOrthogVtr': {
			'x': - 0.06050745928889248,
			'y': 0.9131833216143822,
			'z': 0.4030323417490549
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
		'letterVtr': {
			'x': - 0.5737878655789812,
			'y': - 0.8180897822455006,
			'z': - 0.038685830737194685
		},
		'letterOrthogVtr': {
			'x': 0.7991392798695415,
			'y': - 0.5489056871908359,
			'z': - 0.24511009350727925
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
		'letterVtr': {
			'x': - 0.3243114612101962,
			'y': 0.6935485008647694,
			'z': 0.643282638562505
		},
		'letterOrthogVtr': {
			'x': - 0.7215421737236053,
			'y': - 0.6211301799096215,
			'z': 0.3058989884645839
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
		'letterVtr': {
			'x': - 0.4441715647861665,
			'y': - 0.8574738735513916,
			'z': 0.25971171943557064
		},
		'letterOrthogVtr': {
			'x': - 0.8959349311914857,
			'y': 0.42622853427790963,
			'z': - 0.12501934105654514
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
		'letterVtr': {
			'x': - 0.7726529828344487,
			'y': - 0.2113713775325054,
			'z': 0.5986063054103592
		},
		'letterOrthogVtr': {
			'x': 0.19369910616356573,
			'y': 0.8194807074938085,
			'z': 0.5393811512436109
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
		'letterVtr': {
			'x': - 0.892266355879528,
			'y': - 0.4515094131526691,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.4332348744190034,
			'y': 0.8561524773948865,
			'z': 0.2816211622690111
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
		'letterVtr': {
			'x': - 0.5433162663694061,
			'y': - 0.1988690187322781,
			'z': 0.815633832112713
		},
		'letterOrthogVtr': {
			'x': - 0.8284280231294678,
			'y': 0.2844636981308285,
			'z': - 0.4824804814078333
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
		'letterVtr': {
			'x': 0.8198896367929528,
			'y': 0.18889127040993658,
			'z': 0.5404637559008375
		},
		'letterOrthogVtr': {
			'x': 0.4647623196254561,
			'y': 0.3316722292745715,
			'z': - 0.8209686465294526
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
		'letterVtr': {
			'x': 0.505868104050653,
			'y': 0.3222965875097481,
			'z': - 0.8001389697944783
		},
		'letterOrthogVtr': {
			'x': 0.32870897001850635,
			'y': 0.7855679833062501,
			'z': 0.5242455117914926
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
		'letterVtr': {
			'x': - 0.08793315087202432,
			'y': - 0.996036305879632,
			'z': - 0.013395459953801425
		},
		'letterOrthogVtr': {
			'x': 0.5727996120870416,
			'y': - 0.03955746441258685,
			'z': - 0.8187403809524614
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
		'letterVtr': {
			'x': 0.23298236828463778,
			'y': - 0.8202741279869932,
			'z': - 0.5223691903468841
		},
		'letterOrthogVtr': {
			'x': - 0.5406543714132916,
			'y': - 0.5557416606426999,
			'z': 0.6315410179060363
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
		'letterVtr': {
			'x': - 0.9659400953700815,
			'y': 0.032377784589413816,
			'z': - 0.2567321780017442
		},
		'letterOrthogVtr': {
			'x': - 0.24602092073445772,
			'y': 0.1926210651110064,
			'z': 0.9499320143233784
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
		'letterVtr': {
			'x': 0.6663588987809245,
			'y': 0.5451306245987136,
			'z': 0.5087223409091544
		},
		'letterOrthogVtr': {
			'x': 0.0009709961994903427,
			'y': 0.6816357684886072,
			'z': - 0.7316910114818458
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
		'letterVtr': {
			'x': 0.10484709745268492,
			'y': - 0.8938945552835346,
			'z': - 0.4358435616023243
		},
		'letterOrthogVtr': {
			'x': 0.49918763918436243,
			'y': 0.4263527464512824,
			'z': - 0.7543441101241469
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
		'letterVtr': {
			'x': - 0.9530299771662504,
			'y': 0.29135707148126394,
			'z': 0.08273402879322314
		},
		'letterOrthogVtr': {
			'x': - 0.2728062848841736,
			'y': - 0.7071039796074042,
			'z': - 0.6523654596551435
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
		'letterVtr': {
			'x': 0.6452646029927721,
			'y': 0.7267292964071029,
			'z': 0.23558039364135824
		},
		'letterOrthogVtr': {
			'x': 0.21517369928438207,
			'y': 0.12299781604158014,
			'z': - 0.9687991620481904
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
		'letterVtr': {
			'x': - 0.49048514324572906,
			'y': - 0.5065973721035087,
			'z': - 0.7090722296304064
		},
		'letterOrthogVtr': {
			'x': - 0.7268023089076895,
			'y': - 0.21113042435620868,
			'z': 0.6535918815879055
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
		'letterVtr': {
			'x': - 0.6826089374831229,
			'y': 0.11750651962680773,
			'z': 0.7212747439868923
		},
		'letterOrthogVtr': {
			'x': - 0.05007464548642343,
			'y': 0.9771470263672708,
			'z': - 0.2065822323942926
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
		'letterVtr': {
			'x': - 0.1889030831734685,
			'y': - 0.9744289989001615,
			'z': - 0.12167066725380783
		},
		'letterOrthogVtr': {
			'x': - 0.9643754565635659,
			'y': 0.16071798017805786,
			'z': 0.2101183229166348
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
		'letterVtr': {
			'x': 0.5153990477690329,
			'y': - 0.6754388795935399,
			'z': - 0.5273956214192508
		},
		'letterOrthogVtr': {
			'x': - 0.2556104146809477,
			'y': 0.46624730433013084,
			'z': - 0.846921936846319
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
		'letterVtr': {
			'x': - 0.004843747081429313,
			'y': - 0.4673439173746737,
			'z': 0.8840623286890498
		},
		'letterOrthogVtr': {
			'x': 0.19696582128483925,
			'y': - 0.8671995006423342,
			'z': - 0.45735051255166964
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
		'letterVtr': {
			'x': 0.9809820104284671,
			'y': - 0.09623778842299043,
			'z': 0.1685603253887898
		},
		'letterOrthogVtr': {
			'x': - 0.17040739861296303,
			'y': - 0.01124821999307447,
			'z': 0.9853094925174275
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
		'letterVtr': {
			'x': - 0.6751542171007379,
			'y': - 0.1882779395725995,
			'z': - 0.7132448391691217
		},
		'letterOrthogVtr': {
			'x': 0.2431598353887143,
			'y': - 0.9696434147384835,
			'z': 0.02578648304881527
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
		'letterVtr': {
			'x': 0.9115881816513569,
			'y': 0.12589199355456132,
			'z': 0.3913543062653469
		},
		'letterOrthogVtr': {
			'x': 0.3028276561666119,
			'y': 0.43818569165934196,
			'z': - 0.8463384135708721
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
		'letterVtr': {
			'x': 0.6898142801479678,
			'y': 0.6217007427482024,
			'z': 0.37100464332710803
		},
		'letterOrthogVtr': {
			'x': - 0.6688308160778406,
			'y': 0.7434114393610346,
			'z': - 0.002184328685173681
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
		'letterVtr': {
			'x': - 0.21964850068740152,
			'y': 0.8351442549618548,
			'z': 0.5042703734604926
		},
		'letterOrthogVtr': {
			'x': - 0.9708173776697757,
			'y': - 0.13610466506787872,
			'z': - 0.1974566771753758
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
		'letterVtr': {
			'x': 0.25568694702426936,
			'y': - 0.6269534457836926,
			'z': - 0.7359032286526286
		},
		'letterOrthogVtr': {
			'x': - 0.19566283063061143,
			'y': 0.711893307721213,
			'z': - 0.6744805224254941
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
		'letterVtr': {
			'x': 0.4511017432295323,
			'y': - 0.3123259645637698,
			'z': - 0.8360381026691236
		},
		'letterOrthogVtr': {
			'x': - 0.6152066843234971,
			'y': - 0.7874606214844329,
			'z': - 0.03776910344500872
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
		'letterVtr': {
			'x': 0.6088250609642253,
			'y': - 0.7809249970797791,
			'z': - 0.13960012205529865
		},
		'letterOrthogVtr': {
			'x': 0.3843835050836385,
			'y': 0.4443296099413155,
			'z': - 0.809209811327702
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
		'letterVtr': {
			'x': - 0.4001313032485797,
			'y': 0.4392956216649086,
			'z': - 0.8043098264640526
		},
		'letterOrthogVtr': {
			'x': - 0.9077506121676779,
			'y': - 0.3106680585637751,
			'z': 0.28191165903066234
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
		'letterVtr': {
			'x': 0.922419676122193,
			'y': - 0.38349512439238254,
			'z': 0.045534939001817404
		},
		'letterOrthogVtr': {
			'x': - 0.043212026482945434,
			'y': - 0.21966076543929816,
			'z': - 0.9746188326180951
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
		'letterVtr': {
			'x': 0.8186386793512815,
			'y': 0.5591783330821719,
			'z': 0.1309591710474422
		},
		'letterOrthogVtr': {
			'x': - 0.5509229917846188,
			'y': 0.8290227380942268,
			'z': - 0.09594350861749698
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
		'letterVtr': {
			'x': 0.7473255760774735,
			'y': - 0.36010053546579945,
			'z': - 0.5584192759009283
		},
		'letterOrthogVtr': {
			'x': 0.5681735217264862,
			'y': - 0.08941117097884822,
			'z': 0.8180369745391183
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
		'letterVtr': {
			'x': - 0.07854062521414201,
			'y': - 0.5700592865113165,
			'z': 0.8178409258854561
		},
		'letterOrthogVtr': {
			'x': 0.9965549853203342,
			'y': - 0.06681558453308001,
			'z': 0.049130834479898175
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
		'letterVtr': {
			'x': 0.6928138512645848,
			'y': 0.7046872471327487,
			'z': 0.15305179262067628
		},
		'letterOrthogVtr': {
			'x': 0.08027702622001286,
			'y': - 0.2862926852787776,
			'z': 0.9547733225311328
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
		'letterVtr': {
			'x': 0.28510779146741644,
			'y': - 0.7033384396598524,
			'z': - 0.6511747741900141
		},
		'letterOrthogVtr': {
			'x': - 0.8993752544129763,
			'y': 0.03859917960449655,
			'z': - 0.435470154067364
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
		'letterVtr': {
			'x': 0.9239910611178511,
			'y': 0.16642031339775304,
			'z': 0.34430335209361684
		},
		'letterOrthogVtr': {
			'x': - 0.08590765837775129,
			'y': - 0.786998186581501,
			'z': 0.6109449472329571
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
		'letterVtr': {
			'x': 0.7228198012798314,
			'y': 0.31353581244766415,
			'z': - 0.615813956638341
		},
		'letterOrthogVtr': {
			'x': 0.12960739716036213,
			'y': - 0.9368409614037381,
			'z': - 0.32485525336284227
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
		'letterVtr': {
			'x': - 0.6311310440953779,
			'y': - 0.6573501679747838,
			'z': - 0.41178193481817754
		},
		'letterOrthogVtr': {
			'x': - 0.3358417348912312,
			'y': - 0.24695592563329713,
			'z': 0.9089681512021472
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
		'letterVtr': {
			'x': 0.5244702048853698,
			'y': 0.7930855947780655,
			'z': 0.30975190643968714
		},
		'letterOrthogVtr': {
			'x': - 0.6028105777514076,
			'y': 0.6028019654326264,
			'z': - 0.5227324342544445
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
		'letterVtr': {
			'x': - 0.5281076895358597,
			'y': - 0.5567483841291654,
			'z': 0.6411969315449498
		},
		'letterOrthogVtr': {
			'x': - 0.7851651671899125,
			'y': 0.607749980612682,
			'z': - 0.11897739826085152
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
		'letterVtr': {
			'x': - 0.450166883345551,
			'y': 0.6652665593799781,
			'z': - 0.5956258742782075
		},
		'letterOrthogVtr': {
			'x': 0.026051549002834296,
			'y': 0.6765366614719138,
			'z': 0.7359480025647125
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
		'letterVtr': {
			'x': - 0.13266262043191746,
			'y': - 0.309447560425272,
			'z': - 0.9416171390151014
		},
		'letterOrthogVtr': {
			'x': 0.9523341736114966,
			'y': 0.22350063358737887,
			'z': - 0.20762246640898002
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
		'letterVtr': {
			'x': 0.20840111908774864,
			'y': - 0.7706674424931246,
			'z': 0.6021965348987661
		},
		'letterOrthogVtr': {
			'x': 0.6178536500398857,
			'y': 0.5810361824108458,
			'z': 0.5297677055670923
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
		'letterVtr': {
			'x': - 0.1377167145138266,
			'y': 0.5981114951210376,
			'z': - 0.7894914476722303
		},
		'letterOrthogVtr': {
			'x': 0.8676223066644763,
			'y': - 0.3116410863152261,
			'z': - 0.38744208121792767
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
		'letterVtr': {
			'x': 0.11353541057784614,
			'y': - 0.6845601907961113,
			'z': - 0.7200604528246997
		},
		'letterOrthogVtr': {
			'x': 0.5399063064582119,
			'y': - 0.5658860459515561,
			'z': 0.6231164925148144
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
		'letterVtr': {
			'x': - 0.7992593194927512,
			'y': - 0.10786553580185898,
			'z': - 0.5912271698680317
		},
		'letterOrthogVtr': {
			'x': - 0.2835480183018018,
			'y': 0.9350668176511865,
			'z': 0.21272180857825668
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
		'letterVtr': {
			'x': - 0.7482592544835946,
			'y': - 0.21303940558429105,
			'z': - 0.6282692891968754
		},
		'letterOrthogVtr': {
			'x': 0.4153466055615232,
			'y': 0.588017837360035,
			'z': - 0.69406211551629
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
		'letterVtr': {
			'x': 0.7991647208435486,
			'y': 0.2353479359632988,
			'z': 0.5531248484717243
		},
		'letterOrthogVtr': {
			'x': - 0.6002609704801477,
			'y': 0.26349725227542165,
			'z': 0.7551529417022316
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
		'letterVtr': {
			'x': - 0.13159175367492892,
			'y': - 0.9180476538790628,
			'z': 0.373994806878258
		},
		'letterOrthogVtr': {
			'x': 0.717945899687473,
			'y': 0.17188644846020318,
			'z': 0.6745433521706986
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
		'serialNo': 1019,
		'main': false,
		'letterVtr': {
			'x': - 0.9244852754593015,
			'y': 0.37053633477472264,
			'z': 0.08960915171261405
		},
		'letterOrthogVtr': {
			'x': 0.02100314525683318,
			'y': 0.28421051330502545,
			'z': - 0.9585318210764912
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
		'letterVtr': {
			'x': - 0.7622432571857988,
			'y': - 0.24599553889249157,
			'z': 0.5987248213660236
		},
		'letterOrthogVtr': {
			'x': 0.4873501917353344,
			'y': - 0.826851013038097,
			'z': 0.28072618839966745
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
		'letterVtr': {
			'x': - 0.7159376162414124,
			'y': - 0.6530232375309257,
			'z': 0.2469695950824557
		},
		'letterOrthogVtr': {
			'x': 0.2460087642991989,
			'y': 0.09509290674069497,
			'z': 0.9645916374174031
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
		'letterVtr': {
			'x': 0.24253854380272938,
			'y': 0.4899021326351596,
			'z': 0.8373595137153302
		},
		'letterOrthogVtr': {
			'x': - 0.5833816169023137,
			'y': - 0.6159882567218149,
			'z': 0.5293622168621991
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
		'letterVtr': {
			'x': 0.28244728465519825,
			'y': - 0.37160618946898427,
			'z': 0.8843824802308369
		},
		'letterOrthogVtr': {
			'x': 0.06050745928889893,
			'y': - 0.9131833216143761,
			'z': - 0.40303234174906766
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
		'letterVtr': {
			'x': 0.6841320143722147,
			'y': 0.2863574364857971,
			'z': - 0.6707926695189048
		},
		'letterOrthogVtr': {
			'x': 0.7284420296517127,
			'y': - 0.22218016458564602,
			'z': 0.6480803838271831
		},
		'shortNameVtr': {
			'x': - 0.1792130501420034,
			'y': 0.3488743626694767,
			'z': - 0.9198746445743387
		},
		'shortNameOrthogVtr': {
			'x': 0.9831312660631284,
			'y': 0.09824095906488539,
			'z': - 0.15427776136281346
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
		'letterVtr': {
			'x': 0.8935561294349603,
			'y': - 0.27424437619534897,
			'z': - 0.35545388684671364
		},
		'letterOrthogVtr': {
			'x': 0.041614264585222493,
			'y': - 0.7377392444432171,
			'z': 0.673801944336303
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
		'letterVtr': {
			'x': - 0.27266718879177254,
			'y': 0.3973837194416472,
			'z': - 0.8762070438424437
		},
		'letterOrthogVtr': {
			'x': 0.2149840873841852,
			'y': 0.9128534539327083,
			'z': 0.3471028864972371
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
		'letterVtr': {
			'x': - 0.018833580882044763,
			'y': - 0.9998226323859445,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.2329547944035178,
			'y': - 0.0043881512781810865,
			'z': 0.9724776644698708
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
		'letterVtr': {
			'x': 0.16200332874114018,
			'y': - 0.824725127634363,
			'z': 0.5418333556779924
		},
		'letterOrthogVtr': {
			'x': 0.6582893167289547,
			'y': - 0.3187279141626494,
			'z': - 0.6819587173825501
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
		'letterVtr': {
			'x': 0.13473352670239358,
			'y': 0.028708143354645596,
			'z': 0.9904659102096671
		},
		'letterOrthogVtr': {
			'x': 0.9648904839826797,
			'y': 0.22364030505392032,
			'z': - 0.1377365887302993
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
		'letterVtr': {
			'x': - 0.07420678541832483,
			'y': 0.5344095063427966,
			'z': 0.841961894938439
		},
		'letterOrthogVtr': {
			'x': - 0.9395500852593739,
			'y': - 0.3204700997849197,
			'z': 0.12060079781223218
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
		'letterVtr': {
			'x': - 0.3827132745681335,
			'y': - 0.650899398019114,
			'z': - 0.6556374936866343
		},
		'letterOrthogVtr': {
			'x': 0.22511737107134583,
			'y': 0.6225742320556789,
			'z': - 0.749482151103152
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
		'letterVtr': {
			'x': 0.34769944254833673,
			'y': - 0.9376060460830956,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.05947098312800645,
			'y': 0.02205406819611825,
			'z': 0.9979863827937683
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
		'letterVtr': {
			'x': - 0.898165549288499,
			'y': - 0.20421177159307044,
			'z': - 0.38935356478926514
		},
		'letterOrthogVtr': {
			'x': 0.08590765837582587,
			'y': 0.7869981865810649,
			'z': - 0.6109449472337896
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
		'letterVtr': {
			'x': 0.029438592271279915,
			'y': 0.1201254472526855,
			'z': 0.9923221484011268
		},
		'letterOrthogVtr': {
			'x': 0.9347222792235754,
			'y': - 0.3550516441951382,
			'z': 0.015250923821646355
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
		'serialNo': 1035,
		'main': false,
		'letterVtr': {
			'x': 0.9632853507362623,
			'y': - 0.262346651186519,
			'z': - 0.057057582038981564
		},
		'letterOrthogVtr': {
			'x': 0.017864832790775657,
			'y': - 0.14941655222533076,
			'z': 0.9886129382475493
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
		'letterVtr': {
			'x': 0.340798772130422,
			'y': - 0.8192288364318261,
			'z': 0.4612161212197088
		},
		'letterOrthogVtr': {
			'x': 0.682865800234866,
			'y': 0.5528954898614251,
			'z': 0.47749437290976615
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
		'letterVtr': {
			'x': - 0.6862858856465819,
			'y': - 0.24565011163583175,
			'z': - 0.684593095068589
		},
		'letterOrthogVtr': {
			'x': 0.2829553498229834,
			'y': 0.776919520849028,
			'z': - 0.5624342878330497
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
		'letterVtr': {
			'x': 0.20048084721380402,
			'y': 0.11325154396246837,
			'z': 0.9731297537792954
		},
		'letterOrthogVtr': {
			'x': - 0.35668080320724177,
			'y': - 0.9166893111718339,
			'z': 0.180165233623874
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
		'letterVtr': {
			'x': - 0.2113684836469472,
			'y': 0.8774105684090897,
			'z': 0.43066699265770086
		},
		'letterOrthogVtr': {
			'x': 0.33813219293654634,
			'y': 0.47905696074649246,
			'z': - 0.8100438558869856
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
		'letterVtr': {
			'x': 0.2870443939055025,
			'y': - 0.3896920292420601,
			'z': - 0.8750689334404622
		},
		'letterOrthogVtr': {
			'x': - 0.7589807288342096,
			'y': - 0.6498563922266054,
			'z': 0.04043417787605083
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
		'letterVtr': {
			'x': - 0.6282680641883382,
			'y': - 0.7649448247706623,
			'z': - 0.14191072749309325
		},
		'letterOrthogVtr': {
			'x': - 0.3865143135609195,
			'y': 0.46519394213519566,
			'z': - 0.7963675543448814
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
		'letterVtr': {
			'x': 0.45842797133528856,
			'y': 0.18912891069490972,
			'z': - 0.8683743721671943
		},
		'letterOrthogVtr': {
			'x': 0.869550041279978,
			'y': 0.10645566354069513,
			'z': 0.4822342972146412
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
		'letterVtr': {
			'x': 0.7165549925624113,
			'y': - 0.21346445595854946,
			'z': 0.6640646569997557
		},
		'letterOrthogVtr': {
			'x': 0.6931798110040821,
			'y': 0.32408490761584385,
			'z': - 0.6437940060857781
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
		'letterVtr': {
			'x': - 0.722679852080134,
			'y': 0.6305037073077862,
			'z': 0.2831941144666911
		},
		'letterOrthogVtr': {
			'x': 0.348554869152744,
			'y': 0.6862554091407786,
			'z': - 0.6384066232542829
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
		'letterVtr': {
			'x': - 0.5964372105303849,
			'y': 0.6837897019247781,
			'z': - 0.4203502080841125
		},
		'letterOrthogVtr': {
			'x': 0.6530049881009835,
			'y': 0.10884587928419051,
			'z': - 0.7494912008009741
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
		'letterVtr': {
			'x': 0.9881381149058968,
			'y': 0.1165365647412963,
			'z': 0.10001147408432076
		},
		'letterOrthogVtr': {
			'x': - 0.03681930556644118,
			'y': 0.8120431499023946,
			'z': - 0.5824347701109561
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
		'letterVtr': {
			'x': - 0.4253908992784579,
			'y': - 0.6742274165593843,
			'z': - 0.6037052041938379
		},
		'letterOrthogVtr': {
			'x': - 0.43230734189794195,
			'y': 0.7374273145939185,
			'z': - 0.5189521344323946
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
		'letterVtr': {
			'x': - 0.4549163639457102,
			'y': - 0.47690661279510366,
			'z': - 0.7520712629044637
		},
		'letterOrthogVtr': {
			'x': 0.723160058642361,
			'y': 0.29501478862589636,
			'z': - 0.6245044468027386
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
		'letterVtr': {
			'x': - 0.961531940924714,
			'y': 0.13671306286704502,
			'z': - 0.23825588140288093
		},
		'letterOrthogVtr': {
			'x': 0.11434599675982395,
			'y': 0.9878380017197854,
			'z': 0.10536164094803771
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
		'letterVtr': {
			'x': - 0.8391062165137569,
			'y': - 0.3981678390511538,
			'z': - 0.3706253220616512
		},
		'letterOrthogVtr': {
			'x': - 0.3565534412169054,
			'y': 0.9171501231696567,
			'z': - 0.178059807722761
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
		'letterVtr': {
			'x': 0.2274666366151604,
			'y': - 0.7780051118349095,
			'z': - 0.5856338234645745
		},
		'letterOrthogVtr': {
			'x': 0.9615449829727023,
			'y': 0.08439290139200172,
			'z': 0.2613600656463523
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
		'letterVtr': {
			'x': - 0.510472279327775,
			'y': 0.13081486012242483,
			'z': 0.8498855948944285
		},
		'letterOrthogVtr': {
			'x': 0.5257336331537884,
			'y': - 0.7346369085418971,
			'z': 0.4288505095938706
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
		'letterVtr': {
			'x': - 0.4495100576453057,
			'y': 0.2554852953513947,
			'z': 0.8559602630583528
		},
		'letterOrthogVtr': {
			'x': - 0.07911465992266131,
			'y': 0.9430746036957662,
			'z': - 0.32303430537544314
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
		'letterVtr': {
			'x': 0.48526335730730846,
			'y': 0.874368042677018,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.42923212165421,
			'y': - 0.23821847351642206,
			'z': 0.8712128009939543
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
		'letterVtr': {
			'x': 0.1787505219024919,
			'y': - 0.6320821291603094,
			'z': - 0.7540029395935779
		},
		'letterOrthogVtr': {
			'x': - 0.3723688316930993,
			'y': - 0.7528022191875808,
			'z': 0.5427985556076673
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
		'letterVtr': {
			'x': 0.48922579283894607,
			'y': - 0.3070487155361974,
			'z': 0.816320531353142
		},
		'letterOrthogVtr': {
			'x': - 0.8689255861851177,
			'y': - 0.09109839042006956,
			'z': 0.48648680242707737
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
		'letterVtr': {
			'x': - 0.8467182932434871,
			'y': 0.5237567123255122,
			'z': - 0.09352560173987948
		},
		'letterOrthogVtr': {
			'x': 0.500264796373413,
			'y': 0.7239090243485071,
			'z': - 0.4750693191274934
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
		'letterVtr': {
			'x': - 0.21171701672260765,
			'y': 0.8308704524050607,
			'z': - 0.5146165525420733
		},
		'letterOrthogVtr': {
			'x': - 0.8475689045729269,
			'y': 0.10608452732363319,
			'z': 0.5199740619142166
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
		'letterVtr': {
			'x': - 0.2535710499134326,
			'y': - 0.1250835880511756,
			'z': - 0.9591954017018863
		},
		'letterOrthogVtr': {
			'x': 0.7172011609408679,
			'y': - 0.6897034935609455,
			'z': - 0.09965734150025035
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
		'letterVtr': {
			'x': - 0.5250499251669651,
			'y': 0.7615829946273708,
			'z': - 0.3798867178206815
		},
		'letterOrthogVtr': {
			'x': - 0.5602090989425339,
			'y': - 0.6452944100516426,
			'z': - 0.5193851074280977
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
		'letterVtr': {
			'x': 0.015006728245455729,
			'y': - 0.9567181333425359,
			'z': - 0.2906289927741905
		},
		'letterOrthogVtr': {
			'x': 0.2591151119711885,
			'y': 0.28445332490881037,
			'z': - 0.923009027418736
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
		'letterVtr': {
			'x': 0.2325360210612591,
			'y': - 0.47779374825826426,
			'z': 0.8471364311811385
		},
		'letterOrthogVtr': {
			'x': - 0.9567495868199629,
			'y': - 0.2689252975862241,
			'z': 0.1109477914966801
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
		'letterVtr': {
			'x': 0.9255705609245514,
			'y': 0.3623605950244664,
			'z': - 0.10960810154056169
		},
		'letterOrthogVtr': {
			'x': 0.3665758670389903,
			'y': - 0.9301643000469341,
			'z': 0.020408542887962462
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
		'letterVtr': {
			'x': 0.9313887172626343,
			'y': 0.3150194462208693,
			'z': 0.1824220542000379
		},
		'letterOrthogVtr': {
			'x': 0.32904248389065754,
			'y': - 0.5141880908454518,
			'z': - 0.7920490205964374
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
		'letterVtr': {
			'x': 0.7104336279306644,
			'y': - 0.3592499764217233,
			'z': 0.6051640395349557
		},
		'letterOrthogVtr': {
			'x': - 0.7004614253653856,
			'y': - 0.44416288505653223,
			'z': 0.5586350536023943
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
		'letterVtr': {
			'x': 0.9453937310055475,
			'y': 0.2756034860765848,
			'z': 0.17399256259347554
		},
		'letterOrthogVtr': {
			'x': 0.3198082494744546,
			'y': - 0.8873818914787182,
			'z': - 0.3320783977372478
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
		'letterVtr': {
			'x': 0.9558277892996547,
			'y': 0.29383754635794396,
			'z': - 0.007261787168320807
		},
		'letterOrthogVtr': {
			'x': 0.18677845628869785,
			'y': - 0.5881266646094844,
			'z': 0.7869058613593712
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
		'letterVtr': {
			'x': - 0.6524305789405842,
			'y': - 0.22243192524921637,
			'z': - 0.7244711024555647
		},
		'letterOrthogVtr': {
			'x': 0.7214539013378735,
			'y': 0.11039163991211785,
			'z': - 0.6836065784366586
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
		'letterVtr': {
			'x': 0.21634666751613482,
			'y': - 0.8631635125147845,
			'z': - 0.4562267748804342
		},
		'letterOrthogVtr': {
			'x': - 0.8789075343023677,
			'y': - 0.37565744817154395,
			'z': 0.2939439194468495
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
		'letterVtr': {
			'x': 0.22413726278642215,
			'y': 0.7746414497818007,
			'z': 0.5913485534864866
		},
		'letterOrthogVtr': {
			'x': - 0.7581807788185315,
			'y': 0.5198446561952497,
			'z': - 0.3936031504642304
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
		'letterVtr': {
			'x': 0.3602148544818785,
			'y': - 0.004595059818090358,
			'z': 0.9328580513860977
		},
		'letterOrthogVtr': {
			'x': - 0.6655857841779326,
			'y': 0.6993988052386275,
			'z': 0.26045513074429394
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
		'letterVtr': {
			'x': 0.17163695206789817,
			'y': - 0.9835687195279884,
			'z': 0.05597616145213223
		},
		'letterOrthogVtr': {
			'x': 0.6130581684171441,
			'y': 0.1511131974840395,
			'z': 0.7754511484827177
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
		'letterVtr': {
			'x': - 0.4458771182809835,
			'y': - 0.8804668627308876,
			'z': - 0.1611573734778345
		},
		'letterOrthogVtr': {
			'x': - 0.8365779590458741,
			'y': 0.3458881242377225,
			'z': 0.4248514139672239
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
		'letterVtr': {
			'x': 0.23834548432427624,
			'y': - 0.5619745437386537,
			'z': - 0.79207073061183
		},
		'letterOrthogVtr': {
			'x': - 0.9319612034231332,
			'y': - 0.3617787384035597,
			'z': - 0.023758361754006085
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
		'letterVtr': {
			'x': 0.5301360167631377,
			'y': 0.8476482480803674,
			'z': 0.021171945040502484
		},
		'letterOrthogVtr': {
			'x': 0.8261579684732485,
			'y': - 0.5107536150569137,
			'z': - 0.23789442161271596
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
		'letterVtr': {
			'x': 0.09964960393572096,
			'y': 0.9258103412792174,
			'z': - 0.3646164675599729
		},
		'letterOrthogVtr': {
			'x': 0.23327898279446918,
			'y': 0.33449000452894,
			'z': 0.9130702892201712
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
		'letterVtr': {
			'x': 0.5047030903200449,
			'y': 0.7649883756380618,
			'z': 0.400084460783016
		},
		'letterOrthogVtr': {
			'x': - 0.3621908512868485,
			'y': 0.6083144347171394,
			'z': - 0.7062374499832729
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
		'letterVtr': {
			'x': 0.0587454246672452,
			'y': 0.9638195303423269,
			'z': - 0.26000170770854825
		},
		'letterOrthogVtr': {
			'x': - 0.013874463726658216,
			'y': - 0.2596380594730259,
			'z': - 0.9656063262683083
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
		'letterVtr': {
			'x': 0.840887715502193,
			'y': - 0.5182716761950478,
			'z': - 0.155892012532646
		},
		'letterOrthogVtr': {
			'x': 0.4875734922834117,
			'y': 0.6004239692280903,
			'z': 0.6338478893227802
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
		'letterVtr': {
			'x': - 0.8173436382253589,
			'y': 0.4866366853320606,
			'z': - 0.3084381843117976
		},
		'letterOrthogVtr': {
			'x': 0.5295767306032341,
			'y': 0.8454094412585987,
			'z': - 0.0695080069805877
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
		'letterVtr': {
			'x': - 0.4776843989295286,
			'y': 0.7707857787513155,
			'z': - 0.4215529602482508
		},
		'letterOrthogVtr': {
			'x': 0.805329321130805,
			'y': 0.19242135766033727,
			'z': - 0.5607305107118299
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
		'letterVtr': {
			'x': - 0.6547762107048654,
			'y': 0.7558226149509468,
			'z': 0.0005372370896412071
		},
		'letterOrthogVtr': {
			'x': 0.2000351637856734,
			'y': 0.17397770058209705,
			'z': - 0.9642186956025096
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
		'letterVtr': {
			'x': - 0.6883807190358413,
			'y': 0.3725864458803659,
			'z': - 0.6223434148490171
		},
		'letterOrthogVtr': {
			'x': 0.7221258792694453,
			'y': 0.4328264251321665,
			'z': - 0.5396253331679678
		},
		'shortNameVtr': {
			'x': - 0.6139745845788209,
			'y': 0.41337249123113884,
			'z': - 0.6724272399186593
		},
		'shortNameOrthogVtr': {
			'x': 0.7863644252776412,
			'y': 0.3940590786161584,
			'z': - 0.4757608992108844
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
		'letterVtr': {
			'x': 0.5953853972064638,
			'y': 0.8034402459382411,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.6803096258791197,
			'y': 0.5041400637758885,
			'z': 0.5319977528451183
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
		'letterVtr': {
			'x': - 0.6373017868312773,
			'y': - 0.16386790853271996,
			'z': - 0.752989867830088
		},
		'letterOrthogVtr': {
			'x': - 0.7596359210312945,
			'y': 0.29793740401506896,
			'z': 0.5780887222284296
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
		'letterVtr': {
			'x': - 0.49073774109673163,
			'y': 0.8666049705946208,
			'z': 0.09040074338175338
		},
		'letterOrthogVtr': {
			'x': 0.7478208791585446,
			'y': 0.3656694994331873,
			'z': 0.5541206997386253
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
		'letterVtr': {
			'x': - 0.35730302893631993,
			'y': 0.2144676269636735,
			'z': - 0.9090314529748141
		},
		'letterOrthogVtr': {
			'x': - 0.46988520827719976,
			'y': 0.7998609752912851,
			'z': 0.3734036840315942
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
		'letterVtr': {
			'x': 0.9402815505226592,
			'y': 0.026728800254785894,
			'z': 0.3393466914287564
		},
		'letterOrthogVtr': {
			'x': 0.1276087439524856,
			'y': - 0.9518889718548437,
			'z': - 0.27860975167426877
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
		'letterVtr': {
			'x': 0.7534752002862709,
			'y': - 0.35478519107866363,
			'z': - 0.5535364403043762
		},
		'letterOrthogVtr': {
			'x': 0.6113537314801776,
			'y': 0.6878389853689175,
			'z': 0.3913108038527955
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
		'letterVtr': {
			'x': - 0.19755592949440587,
			'y': - 0.9703393355518956,
			'z': 0.139331362594023
		},
		'letterOrthogVtr': {
			'x': 0.9318260959531087,
			'y': - 0.23002022313167247,
			'z': - 0.2806970321382885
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
		'letterVtr': {
			'x': - 0.19069783050304667,
			'y': 0.981438259095061,
			'z': 0.020329314447050884
		},
		'letterOrthogVtr': {
			'x': 0.6949318428380448,
			'y': 0.12034364405495472,
			'z': 0.7089338058981907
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
		'letterVtr': {
			'x': 0.006353247366107744,
			'y': - 0.4662216986068863,
			'z': 0.8846451062409234
		},
		'letterOrthogVtr': {
			'x': - 0.6841738105789779,
			'y': - 0.647216661349582,
			'z': - 0.3361796992522622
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
		'letterVtr': {
			'x': - 0.033091774391531194,
			'y': - 0.7602086908922694,
			'z': - 0.6488356346251972
		},
		'letterOrthogVtr': {
			'x': - 0.8280147954227317,
			'y': 0.38442310175158695,
			'z': - 0.40817934465225153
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
		'letterVtr': {
			'x': - 0.6016445255707574,
			'y': - 0.6783640144484699,
			'z': 0.42171806785113486
		},
		'letterOrthogVtr': {
			'x': - 0.5157173966144578,
			'y': 0.7330694433237233,
			'z': 0.443446454596553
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
		'letterVtr': {
			'x': 0.3492657450527093,
			'y': 0.6268101695992394,
			'z': 0.6965073227323234
		},
		'letterOrthogVtr': {
			'x': 0.20863917762024398,
			'y': - 0.7766803183022508,
			'z': 0.5943377631649054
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
		'letterVtr': {
			'x': - 0.8039275281145928,
			'y': - 0.5644502756170999,
			'z': 0.18734037444005663
		},
		'letterOrthogVtr': {
			'x': 0.5942377678452183,
			'y': - 0.7751502229664833,
			'z': 0.2145311331749866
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
		'letterVtr': {
			'x': 0.9971593821885335,
			'y': 0.06366806692640244,
			'z': - 0.04024355559884827
		},
		'letterOrthogVtr': {
			'x': - 0.010765748000278328,
			'y': 0.6492893042992409,
			'z': 0.7604653167584979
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
		'letterVtr': {
			'x': 0.4976352110966319,
			'y': - 0.8436690473035046,
			'z': - 0.20144908860257407
		},
		'letterOrthogVtr': {
			'x': 0.08164229713435862,
			'y': 0.27677619347290805,
			'z': - 0.9574599072782486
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
		'letterVtr': {
			'x': 0.48569580038977633,
			'y': 0.6025451691921051,
			'z': 0.6332763287594063
		},
		'letterOrthogVtr': {
			'x': 0.8127474224311233,
			'y': - 0.04460018428470475,
			'z': - 0.5809065767344481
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
		'letterVtr': {
			'x': 0.949328517225467,
			'y': - 0.3132856498601783,
			'z': 0.025049310852443732
		},
		'letterOrthogVtr': {
			'x': 0.1937975197872141,
			'y': 0.5207751031606963,
			'z': - 0.8314059256778791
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
		'letterVtr': {
			'x': 0.8060934934692626,
			'y': - 0.397628274779467,
			'z': - 0.43829788373025996
		},
		'letterOrthogVtr': {
			'x': 0.3145974591426965,
			'y': 0.9152395331768941,
			'z': - 0.25172412600126404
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
		'letterVtr': {
			'x': - 0.6225599656815528,
			'y': - 0.761437120987381,
			'z': 0.18064495540432884
		},
		'letterOrthogVtr': {
			'x': - 0.6659874170556763,
			'y': 0.6367222924487724,
			'z': 0.38864570320831854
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
		'letterVtr': {
			'x': - 0.4939279097909654,
			'y': - 0.5685927190700251,
			'z': - 0.6578278952355877
		},
		'letterOrthogVtr': {
			'x': 0.7990839876966296,
			'y': - 0.5950911077696173,
			'z': - 0.08562332661361827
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
		'letterVtr': {
			'x': - 0.23819746213391121,
			'y': 0.4617037414834538,
			'z': - 0.8544539918176659
		},
		'letterOrthogVtr': {
			'x': - 0.9032546764281628,
			'y': 0.21800525927319991,
			'z': 0.36960072570258784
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
		'letterVtr': {
			'x': - 0.06583868582580221,
			'y': - 0.7240993021486103,
			'z': 0.6865460422117566
		},
		'letterOrthogVtr': {
			'x': - 0.9004531147471271,
			'y': 0.3395743829423732,
			'z': 0.27179666405514213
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
		'letterVtr': {
			'x': - 0.9122129831308063,
			'y': - 0.020819602620984735,
			'z': 0.4091870202661606
		},
		'letterOrthogVtr': {
			'x': - 0.3397921630020249,
			'y': - 0.5195867560087307,
			'z': - 0.7839457181098248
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
		'letterVtr': {
			'x': - 0.4647799663960139,
			'y': - 0.8848951616020522,
			'z': 0.030661634173639374
		},
		'letterOrthogVtr': {
			'x': - 0.19262152243463854,
			'y': 0.06725082512671793,
			'z': - 0.9789659215798767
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
		'letterVtr': {
			'x': - 0.0007235134810511801,
			'y': - 0.8457580729100476,
			'z': 0.5335660771036008
		},
		'letterOrthogVtr': {
			'x': - 0.7854771472963065,
			'y': - 0.32973836234096954,
			'z': - 0.5237349171823015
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
		'letterVtr': {
			'x': 0.6315728039658752,
			'y': 0.27854344706701156,
			'z': 0.7235532747398145
		},
		'letterOrthogVtr': {
			'x': - 0.5607809317359178,
			'y': - 0.48032185492787693,
			'z': 0.6744002241103126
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
		'letterVtr': {
			'x': - 0.3186796974830755,
			'y': 0.27636970629225294,
			'z': - 0.9066769192253816
		},
		'letterOrthogVtr': {
			'x': 0.9371951720227595,
			'y': 0.23497607217333244,
			'z': - 0.25778179734656015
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
		'letterVtr': {
			'x': 0.21454607680965718,
			'y': - 0.7897823209004525,
			'z': - 0.5746423814153279
		},
		'letterOrthogVtr': {
			'x': 0.78802148409585,
			'y': - 0.20763129404927233,
			'z': 0.5795786282591846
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
		'letterVtr': {
			'x': - 0.050483718119126476,
			'y': - 0.7887203885870392,
			'z': 0.6126757240432972
		},
		'letterOrthogVtr': {
			'x': 0.5851255985018924,
			'y': - 0.5205060365343139,
			'z': - 0.621853278442063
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
		'letterVtr': {
			'x': 0.44038546685140595,
			'y': - 0.8978087995704147,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.7200257519362945,
			'y': - 0.3531808521627555,
			'z': 0.5973493133955736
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
		'letterVtr': {
			'x': - 0.640151774483888,
			'y': 0.41862663741923023,
			'z': 0.644171905680617
		},
		'letterOrthogVtr': {
			'x': - 0.6169633356708496,
			'y': - 0.7797709605676298,
			'z': - 0.10636489784385927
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
		'letterVtr': {
			'x': - 0.6924295929910387,
			'y': - 0.3993412624925116,
			'z': - 0.6008891868066454
		},
		'letterOrthogVtr': {
			'x': 0.6131942485459464,
			'y': 0.11312461237269264,
			'z': - 0.7817900201625116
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
		'letterVtr': {
			'x': - 0.03135348212061696,
			'y': - 0.9918445181468922,
			'z': - 0.123537083423849
		},
		'letterOrthogVtr': {
			'x': 0.1402436127406384,
			'y': 0.11800957071041293,
			'z': - 0.9830592404866544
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
		'letterVtr': {
			'x': 0.03293146152747099,
			'y': - 0.9973507204804541,
			'z': - 0.06486184701951983
		},
		'letterOrthogVtr': {
			'x': - 0.13796811134741097,
			'y': - 0.06881211173752876,
			'z': 0.988043366219039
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
		'letterVtr': {
			'x': 0.46461907623682075,
			'y': - 0.4341107374589448,
			'z': - 0.7718011282835072
		},
		'letterOrthogVtr': {
			'x': 0.7359059302948426,
			'y': - 0.29548027469276983,
			'z': 0.6092075746610248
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
		'letterVtr': {
			'x': - 0.06283386693120456,
			'y': 0.9664464543990694,
			'z': 0.24906456180263606
		},
		'letterOrthogVtr': {
			'x': 0.8708727735278632,
			'y': - 0.06880029758710564,
			'z': 0.4866694272088732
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
		'letterVtr': {
			'x': 0.7293722259653241,
			'y': - 0.07527443436959812,
			'z': 0.679963172179733
		},
		'letterOrthogVtr': {
			'x': - 0.675667658520235,
			'y': - 0.2349928677947682,
			'z': 0.6987500034457057
		},
		'shortNameVtr': {
			'x': 0.24841010990329535,
			'y': - 0.19035259415877187,
			'z': 0.9497675016523036
		},
		'shortNameOrthogVtr': {
			'x': - 0.9627061057652337,
			'y': - 0.15701521671831117,
			'z': 0.2203251588930331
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
		'letterVtr': {
			'x': 0.5942469765652065,
			'y': - 0.5558666414477981,
			'z': - 0.5812768770290587
		},
		'letterOrthogVtr': {
			'x': - 0.7624375122451108,
			'y': - 0.15925335137157512,
			'z': - 0.627158201730957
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
		'letterVtr': {
			'x': - 0.35637300368104907,
			'y': - 0.5766109229957196,
			'z': 0.7351993782161212
		},
		'letterOrthogVtr': {
			'x': - 0.8872717252735818,
			'y': - 0.03775657549318631,
			'z': - 0.4596991696066776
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
		'letterVtr': {
			'x': 0.493421791837756,
			'y': - 0.18889699386425526,
			'z': - 0.8490305418821313
		},
		'letterOrthogVtr': {
			'x': 0.7391839234819245,
			'y': - 0.4233908307628416,
			'z': 0.5237817596020495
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
		'letterVtr': {
			'x': 0.48996255569155134,
			'y': 0.4874215862380024,
			'z': 0.7227426175959414
		},
		'letterOrthogVtr': {
			'x': - 0.8716964147331853,
			'y': 0.28255507345226977,
			'z': 0.4003848036672887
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
		'letterVtr': {
			'x': - 0.3485020903337932,
			'y': 0.9373080032907949,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.41394012063292307,
			'y': 0.15390778357500123,
			'z': 0.8971989582503047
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
		'letterVtr': {
			'x': 0.05836561688499917,
			'y': 0.9980497831624067,
			'z': 0.022137865640269254
		},
		'letterOrthogVtr': {
			'x': 0.09096961777952246,
			'y': - 0.027400663104061394,
			'z': 0.9954766357391344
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
		'letterVtr': {
			'x': - 0.1945455178015857,
			'y': 0.23576322898241367,
			'z': - 0.9521385095473763
		},
		'letterOrthogVtr': {
			'x': 0.7001206231577601,
			'y': - 0.646484889696076,
			'z': - 0.30313099548519046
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
		'letterVtr': {
			'x': - 0.6694358508652918,
			'y': - 0.7405147405100542,
			'z': - 0.05910635045060718
		},
		'letterOrthogVtr': {
			'x': 0.6070831548528902,
			'y': - 0.49948146132968735,
			'z': - 0.6180358508062633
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
		'letterVtr': {
			'x': - 0.43452079152150963,
			'y': - 0.36975716732053737,
			'z': - 0.8212620281923504
		},
		'letterOrthogVtr': {
			'x': 0.05786020182850063,
			'y': 0.8984993390033251,
			'z': - 0.4351449584390851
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
		'letterVtr': {
			'x': - 0.28388070772570834,
			'y': - 0.48528498345425847,
			'z': - 0.8269886508380577
		},
		'letterOrthogVtr': {
			'x': - 0.6638816210507668,
			'y': 0.7217879540529339,
			'z': - 0.19566129564910406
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
		'letterVtr': {
			'x': 0.5454371433783607,
			'y': 0.559481874631488,
			'z': - 0.6240820095004255
		},
		'letterOrthogVtr': {
			'x': - 0.5525377634161577,
			'y': 0.7999080102799815,
			'z': 0.2341990501453646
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
		'letterVtr': {
			'x': 0.1825685873376496,
			'y': 0.9538375806590764,
			'z': 0.23845876087905635
		},
		'letterOrthogVtr': {
			'x': - 0.4008736565686993,
			'y': 0.29367523171208415,
			'z': - 0.8677875141692776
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
		'letterVtr': {
			'x': - 0.18306376432303603,
			'y': 0.4338101978446401,
			'z': 0.8822110690973415
		},
		'letterOrthogVtr': {
			'x': - 0.8478890725605883,
			'y': 0.38450884617383696,
			'z': - 0.3650165309221079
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
		'letterVtr': {
			'x': 0.9095066818318799,
			'y': - 0.11967557787460512,
			'z': 0.39808962780200985
		},
		'letterOrthogVtr': {
			'x': 0.18789640545704478,
			'y': - 0.735889032800203,
			'z': - 0.6505092406881732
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
		'letterVtr': {
			'x': 0.29276712411901834,
			'y': - 0.019566984204846725,
			'z': - 0.9559835480614749
		},
		'letterOrthogVtr': {
			'x': 0.7270541199822906,
			'y': - 0.6447979013663495,
			'z': 0.23585583098649038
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
		'letterVtr': {
			'x': - 0.5520534063486977,
			'y': 0.8296226200755815,
			'z': 0.08344665839760593
		},
		'letterOrthogVtr': {
			'x': - 0.6424920212597026,
			'y': - 0.48703770423550524,
			'z': 0.5916065223361133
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
		'letterVtr': {
			'x': 0.685316838113637,
			'y': - 0.33036251925875276,
			'z': 0.649000336877368
		},
		'letterOrthogVtr': {
			'x': - 0.7277673777656202,
			'y': - 0.2784122164395745,
			'z': 0.6267705174921332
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
		'letterVtr': {
			'x': 0.6180453032741937,
			'y': 0.20398835647226649,
			'z': - 0.7592158807114441
		},
		'letterOrthogVtr': {
			'x': 0.027946603602342315,
			'y': 0.9594370132212287,
			'z': 0.2805344987844134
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
		'letterVtr': {
			'x': 0.5466404266791715,
			'y': 0.8043029990241385,
			'z': - 0.23298268107477374
		},
		'letterOrthogVtr': {
			'x': - 0.6874900217501849,
			'y': 0.27223257825498176,
			'z': - 0.6732361348966462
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
		'letterVtr': {
			'x': - 0.02202092163700594,
			'y': - 0.779725931890077,
			'z': - 0.6257336095723225
		},
		'letterOrthogVtr': {
			'x': - 0.23740218314795652,
			'y': - 0.6039051751668967,
			'z': 0.760880242116474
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
		'letterVtr': {
			'x': 0.9830789778849356,
			'y': 0.11452247389682797,
			'z': - 0.14296966885763013
		},
		'letterOrthogVtr': {
			'x': 0.18141954564897128,
			'y': - 0.7167025809088405,
			'z': 0.6733679224429447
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
		'letterVtr': {
			'x': 0.8587751789663705,
			'y': - 0.12701712799116005,
			'z': 0.4963585812576994
		},
		'letterOrthogVtr': {
			'x': - 0.2525958600891976,
			'y': - 0.9478248149150525,
			'z': 0.19448252285757123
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
		'letterVtr': {
			'x': - 0.22800859107441818,
			'y': 0.08368073248387306,
			'z': 0.970056502172539
		},
		'letterOrthogVtr': {
			'x': 0.8585005927486152,
			'y': - 0.45273785614635004,
			'z': 0.24084261637484988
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
		'letterVtr': {
			'x': 0.7767155680984661,
			'y': - 0.3167102509646011,
			'z': - 0.5444332311747846
		},
		'letterOrthogVtr': {
			'x': - 0.4100570035020939,
			'y': - 0.9103745568914668,
			'z': - 0.055420393751300895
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
		'letterVtr': {
			'x': 0.9315049470727377,
			'y': 0.3160974444142381,
			'z': - 0.17994704558231522
		},
		'letterOrthogVtr': {
			'x': 0.13120934247298371,
			'y': 0.16939586692381112,
			'z': 0.9767748710511228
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
		'letterVtr': {
			'x': 0.4269615412954313,
			'y': 0.8778731431226343,
			'z': - 0.2168930308668687
		},
		'letterOrthogVtr': {
			'x': 0.889881496184998,
			'y': - 0.3652856976749921,
			'z': 0.2732714434800008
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
		'letterVtr': {
			'x': - 0.5517925075704758,
			'y': - 0.5944571404881502,
			'z': - 0.5849322496766085
		},
		'letterOrthogVtr': {
			'x': 0.3137125194410605,
			'y': 0.5019098143887437,
			'z': - 0.806021707751224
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
		'letterVtr': {
			'x': - 0.12029525117015426,
			'y': 0.06874854625391193,
			'z': - 0.9903548303178429
		},
		'letterOrthogVtr': {
			'x': 0.7120997104677352,
			'y': - 0.6891071394135961,
			'z': - 0.13433299207930363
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
		'letterVtr': {
			'x': - 0.3340220741381236,
			'y': 0.5502800949146118,
			'z': - 0.7652588262341256
		},
		'letterOrthogVtr': {
			'x': - 0.6983031091698876,
			'y': 0.40084796617165885,
			'z': 0.5930376680614079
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
		'letterVtr': {
			'x': - 0.26118528238231553,
			'y': 0.21471728195658407,
			'z': - 0.9411050616674246
		},
		'letterOrthogVtr': {
			'x': 0.9652242839743784,
			'y': 0.06935565767074947,
			'z': - 0.25205530023232314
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
		'letterVtr': {
			'x': 0.46318002980790296,
			'y': 0.3120862965908575,
			'z': - 0.8294976814116802
		},
		'letterOrthogVtr': {
			'x': - 0.472949003641711,
			'y': 0.8785793793487419,
			'z': 0.0664643824728127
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
		'letterVtr': {
			'x': 0.4935120911010311,
			'y': 0.7363388137067174,
			'z': - 0.46287251740200763
		},
		'letterOrthogVtr': {
			'x': - 0.7533604222876599,
			'y': 0.627855329217876,
			'z': 0.19556523132518094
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
		'letterVtr': {
			'x': - 0.3073509131510604,
			'y': - 0.9494165532115582,
			'z': 0.06437099248181624
		},
		'letterOrthogVtr': {
			'x': - 0.16124312167191712,
			'y': - 0.014707353035779976,
			'z': - 0.9868051223418819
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
		'letterVtr': {
			'x': - 0.8080516736745347,
			'y': - 0.4976414478362271,
			'z': 0.3152863493195466
		},
		'letterOrthogVtr': {
			'x': - 0.44277701719997736,
			'y': 0.8660538259897188,
			'z': 0.23216219228819507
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
		'letterVtr': {
			'x': 0.5672150533863922,
			'y': - 0.8210874420840413,
			'z': 0.0638944102700577
		},
		'letterOrthogVtr': {
			'x': - 0.5525377525236422,
			'y': - 0.32187036048957257,
			'z': 0.7688312578677032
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
		'letterVtr': {
			'x': 0.06110345628801317,
			'y': - 0.22474040922246252,
			'z': - 0.972500959429953
		},
		'letterOrthogVtr': {
			'x': 0.6734939398468355,
			'y': 0.7283735896160568,
			'z': - 0.1260072495509966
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
		'letterVtr': {
			'x': 0.25387834633363343,
			'y': 0.6129656693943787,
			'z': 0.7482104472718893
		},
		'letterOrthogVtr': {
			'x': 0.37640753529409277,
			'y': - 0.7751882180161812,
			'z': 0.5073466211799619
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
		'letterVtr': {
			'x': - 0.9622855613042197,
			'y': - 0.05221478737407988,
			'z': - 0.26698335994009587
		},
		'letterOrthogVtr': {
			'x': 0.06583900212796268,
			'y': 0.907531316147758,
			'z': - 0.4147916778455334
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
		'letterVtr': {
			'x': - 0.6896473190649525,
			'y': - 0.716678351908239,
			'z': - 0.10372422673904962
		},
		'letterOrthogVtr': {
			'x': 0.7203307288569711,
			'y': - 0.6642575614582148,
			'z': - 0.19971362775226564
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
		'letterVtr': {
			'x': 0.7837466144910861,
			'y': - 0.46882958339745084,
			'z': - 0.4073574180067594
		},
		'letterOrthogVtr': {
			'x': 0.05703624963575202,
			'y': - 0.5987825577100865,
			'z': 0.7988781601781683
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
		'letterVtr': {
			'x': 0.03274170547240026,
			'y': - 0.9571931661173443,
			'z': - 0.28759211300210014
		},
		'letterOrthogVtr': {
			'x': - 0.3525079145725085,
			'y': - 0.280314611737218,
			'z': 0.8928392288706596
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
		'letterVtr': {
			'x': - 0.5661756788020278,
			'y': 0.31012003007785993,
			'z': - 0.7637215904225638
		},
		'letterOrthogVtr': {
			'x': 0.686058067568962,
			'y': 0.6908784924544551,
			'z': - 0.22805972153670895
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
		'letterVtr': {
			'x': - 0.7643166418314268,
			'y': 0.34503657132095833,
			'z': - 0.5447658538038225
		},
		'letterOrthogVtr': {
			'x': - 0.5883348466039393,
			'y': - 0.7189598592114765,
			'z': 0.3700794902640961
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
		'letterVtr': {
			'x': - 0.7638055309022448,
			'y': - 0.27368907047610985,
			'z': - 0.5845471783056208
		},
		'letterOrthogVtr': {
			'x': - 0.42120230574976625,
			'y': 0.8975851656258325,
			'z': 0.13011336626007164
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
		'serialNo': 1165,
		'main': false,
		'letterVtr': {
			'x': - 0.7222926570588912,
			'y': 0.5053126509749655,
			'z': - 0.4721784009497466
		},
		'letterOrthogVtr': {
			'x': 0.5231700554177787,
			'y': - 0.04730067356623707,
			'z': - 0.8509146487129826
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
		'letterVtr': {
			'x': 0.9802584178877272,
			'y': 0.19771926001478973,
			'z': - 0.000726897141540183
		},
		'letterOrthogVtr': {
			'x': - 0.1251980015736954,
			'y': 0.6178565211065196,
			'z': - 0.7762594796381569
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
		'serialNo': 1167,
		'main': false,
		'letterVtr': {
			'x': - 0.5230243612114499,
			'y': - 0.05256586786904515,
			'z': - 0.8506952139953116
		},
		'letterOrthogVtr': {
			'x': 0.851981089032102,
			'y': - 0.004194523153884886,
			'z': - 0.5235557562544656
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
		'letterVtr': {
			'x': 0.5253420346239913,
			'y': - 0.19654398683607116,
			'z': - 0.8278805517076167
		},
		'letterOrthogVtr': {
			'x': 0.7634538011413977,
			'y': - 0.32072490069827886,
			'z': 0.5606013125161505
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
		'letterVtr': {
			'x': - 0.07619504144685582,
			'y': - 0.3654441154891252,
			'z': - 0.9277094987728017
		},
		'letterOrthogVtr': {
			'x': 0.9647210595988893,
			'y': - 0.2621741938883987,
			'z': 0.02404099052379144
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
		'letterVtr': {
			'x': 0.4462972046649403,
			'y': - 0.32837458834561245,
			'z': 0.8324595694909815
		},
		'letterOrthogVtr': {
			'x': 0.8947817957800579,
			'y': 0.1496344738593551,
			'z': - 0.4206840407876784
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
		'letterVtr': {
			'x': - 0.9457194259274335,
			'y': 0.1349251920151918,
			'z': 0.29565175457478476
		},
		'letterOrthogVtr': {
			'x': - 0.12575063439302003,
			'y': 0.6869468276542354,
			'z': - 0.7157449503318446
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
		'letterVtr': {
			'x': - 0.9310426331892009,
			'y': - 0.17771261953627218,
			'z': 0.3187127861283185
		},
		'letterOrthogVtr': {
			'x': 0.25961072791906536,
			'y': 0.29120153419875994,
			'z': 0.9207626927876811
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
		'letterVtr': {
			'x': - 0.9163052182057236,
			'y': 0.39181349864086656,
			'z': 0.08286693774820439
		},
		'letterOrthogVtr': {
			'x': - 0.38047337067947173,
			'y': - 0.9162724444787221,
			'z': 0.12523905817590864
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
		'letterVtr': {
			'x': 0.8764194045699952,
			'y': 0.37177952445402934,
			'z': - 0.3060539372233442
		},
		'letterOrthogVtr': {
			'x': 0.23662634891041257,
			'y': - 0.8860287748030913,
			'z': - 0.39869911113803685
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
		'letterVtr': {
			'x': 0.3292775478204943,
			'y': - 0.9442331790936612,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.02575094223235592,
			'y': - 0.008979992760343667,
			'z': 0.9996280551806107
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
		'letterVtr': {
			'x': 0.850754475729987,
			'y': - 0.3492311645399679,
			'z': - 0.3927523593047571
		},
		'letterOrthogVtr': {
			'x': 0.4270745955789836,
			'y': 0.8949165504204706,
			'z': 0.1293509087504729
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
		'letterVtr': {
			'x': - 0.6130750054400227,
			'y': 0.7814496739177411,
			'z': 0.11608378370199743
		},
		'letterOrthogVtr': {
			'x': 0.30264470280347167,
			'y': 0.36803685981630596,
			'z': - 0.8791786244453121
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
		'letterVtr': {
			'x': - 0.6470656352134003,
			'y': - 0.3094558541930797,
			'z': 0.696809255127621
		},
		'letterOrthogVtr': {
			'x': - 0.76107092287338,
			'y': 0.2075295250006965,
			'z': - 0.6145750943616629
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
		'serialNo': 1179,
		'main': false,
		'letterVtr': {
			'x': 0.8339396181978084,
			'y': - 0.45983691420646117,
			'z': 0.30511428274201324
		},
		'letterOrthogVtr': {
			'x': - 0.37233584028129424,
			'y': - 0.06075416389780816,
			'z': 0.9261074201252796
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
		'letterVtr': {
			'x': - 0.3048816515761812,
			'y': - 0.7075087514633903,
			'z': 0.637556699545142
		},
		'letterOrthogVtr': {
			'x': 0.9141777699318054,
			'y': - 0.02968092785827678,
			'z': 0.4042252435016678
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
		'letterVtr': {
			'x': 0.2994067290935152,
			'y': - 0.9541255737970356,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.19706178043502257,
			'y': 0.06183842539152564,
			'z': 0.9784388912123617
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
		'letterVtr': {
			'x': 0.4625079011809378,
			'y': 0.3374510996295902,
			'z': - 0.8198860876389991
		},
		'letterOrthogVtr': {
			'x': - 0.39019337770793106,
			'y': 0.9078408182756952,
			'z': 0.15353884415805802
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
		'letterVtr': {
			'x': 0.7158619834737744,
			'y': 0.30710281919397564,
			'z': 0.6270801217229787
		},
		'letterOrthogVtr': {
			'x': - 0.21728203093849535,
			'y': 0.9514713841983947,
			'z': - 0.21792366572456837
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
		'letterVtr': {
			'x': 0.6502033266946753,
			'y': - 0.6498274195879741,
			'z': - 0.3936495379227724
		},
		'letterOrthogVtr': {
			'x': - 0.42067994029902395,
			'y': - 0.7393750872668643,
			'z': 0.5256927507195874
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
		'letterVtr': {
			'x': 0.10319504633209428,
			'y': 0.9571204534527217,
			'z': 0.2706865715084017
		},
		'letterOrthogVtr': {
			'x': 0.5485263933938124,
			'y': 0.1722560481402511,
			'z': - 0.8181971948310993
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
		'letterVtr': {
			'x': 0.1555211676776902,
			'y': 0.5532224982614757,
			'z': 0.818387459472284
		},
		'letterOrthogVtr': {
			'x': - 0.7952131956327844,
			'y': - 0.421385742348411,
			'z': 0.4359702164563237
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
		'letterVtr': {
			'x': 0.8238955265224613,
			'y': - 0.12717718532178784,
			'z': - 0.5522880814483542
		},
		'letterOrthogVtr': {
			'x': 0.5660495603687536,
			'y': 0.13650989052214121,
			'z': 0.8129901260138243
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
		'letterVtr': {
			'x': - 0.7797720955496312,
			'y': 0.6259212675860497,
			'z': - 0.013343379842067422
		},
		'letterOrthogVtr': {
			'x': - 0.5623929879118551,
			'y': - 0.709674980300927,
			'z': - 0.42435309529029613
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
		'letterVtr': {
			'x': 0.3688980595155353,
			'y': 0.1177395977145346,
			'z': - 0.9219824341144967
		},
		'letterOrthogVtr': {
			'x': 0.32657782279488573,
			'y': 0.9122798149778585,
			'z': 0.2471688994240912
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
		'serialNo': 1190,
		'main': false,
		'letterVtr': {
			'x': 0.8249752293863063,
			'y': - 0.16851431003604203,
			'z': - 0.5394615817758371
		},
		'letterOrthogVtr': {
			'x': 0.5009918065476299,
			'y': - 0.22373141983184838,
			'z': 0.8360331701267405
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
		'letterVtr': {
			'x': - 0.8151730237270439,
			'y': 0.16089097485833223,
			'z': - 0.5564234319264814
		},
		'letterOrthogVtr': {
			'x': - 0.5791103046618559,
			'y': - 0.2079079453837459,
			'z': 0.788292801743592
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
		'letterVtr': {
			'x': - 0.5140830096739616,
			'y': 0.7643122769533562,
			'z': 0.3892883281873958
		},
		'letterOrthogVtr': {
			'x': - 0.09650130224537967,
			'y': - 0.502509538586903,
			'z': 0.8591691697763159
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
		'letterVtr': {
			'x': 0.4130035911905426,
			'y': 0.22463459904300853,
			'z': - 0.8825912590641842
		},
		'letterOrthogVtr': {
			'x': 0.49260455200772707,
			'y': - 0.8702064302640125,
			'z': 0.009029067971333682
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
		'letterVtr': {
			'x': 0.32035037163299174,
			'y': 0.1159001276272512,
			'z': 0.940182322643109
		},
		'letterOrthogVtr': {
			'x': 0.9349463913429786,
			'y': 0.12107300807361346,
			'z': - 0.33349148719382465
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
		'letterVtr': {
			'x': 0.09569285692736368,
			'y': 0.9947521167572391,
			'z': - 0.036209160996517956
		},
		'letterOrthogVtr': {
			'x': - 0.9840413704471629,
			'y': 0.10001948293111604,
			'z': 0.14716889713068537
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
		'letterVtr': {
			'x': 0.661425204805071,
			'y': 0.21670874727071135,
			'z': - 0.7180209031114124
		},
		'letterOrthogVtr': {
			'x': - 0.705075085367625,
			'y': - 0.14673260196321508,
			'z': - 0.6937857504409705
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
		'letterVtr': {
			'x': 0.7186814937838019,
			'y': - 0.2283851548561312,
			'z': - 0.656762614293798
		},
		'letterOrthogVtr': {
			'x': 0.3561372387639207,
			'y': - 0.6903292496252686,
			'z': 0.6297712237609971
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
		'letterVtr': {
			'x': 0.5501168686754524,
			'y': - 0.21112202642749456,
			'z': - 0.8079597271868588
		},
		'letterOrthogVtr': {
			'x': 0.6485871939944492,
			'y': - 0.5014284039927108,
			'z': 0.5726292059052955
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
		'letterVtr': {
			'x': - 0.458853566652818,
			'y': 0.847615365612526,
			'z': 0.26646124736541293
		},
		'letterOrthogVtr': {
			'x': 0.3802012539209373,
			'y': - 0.083743215902613,
			'z': 0.9211048150494251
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
		'letterVtr': {
			'x': - 0.09372353864590224,
			'y': 0.2705245780048641,
			'z': - 0.9581400476960455
		},
		'letterOrthogVtr': {
			'x': - 0.44361728529021727,
			'y': 0.8502129810871322,
			'z': 0.2834459225014009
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
		'letterVtr': {
			'x': - 0.1960939628259363,
			'y': - 0.975316688116496,
			'z': - 0.10151116009922162
		},
		'letterOrthogVtr': {
			'x': - 0.5638766446397344,
			'y': 0.19684931168487035,
			'z': - 0.8020557824235339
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
		'letterVtr': {
			'x': - 0.9947380956056888,
			'y': - 0.06163599534781022,
			'z': 0.08183596537129575
		},
		'letterOrthogVtr': {
			'x': - 0.054758038206148635,
			'y': - 0.3552549113866889,
			'z': - 0.9331642434145502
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
		'letterVtr': {
			'x': 0.5545727249812581,
			'y': - 0.3076069942909203,
			'z': - 0.773192750722721
		},
		'letterOrthogVtr': {
			'x': 0.4427772709322568,
			'y': - 0.6776282164130363,
			'z': 0.5871697273077612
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
		'letterVtr': {
			'x': 0.5121002299174111,
			'y': 0.6429638238682073,
			'z': 0.5695181083295838
		},
		'letterOrthogVtr': {
			'x': - 0.02083915597726871,
			'y': 0.6721640526703313,
			'z': - 0.7401089216297496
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
		'letterVtr': {
			'x': 0.19529821597839642,
			'y': - 0.3404191712198463,
			'z': - 0.9197681200724717
		},
		'letterOrthogVtr': {
			'x': 0.7328021651321223,
			'y': 0.6739405032588189,
			'z': - 0.09383594644337431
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
		'letterVtr': {
			'x': 0.7669089250227848,
			'y': 0.6301665249510021,
			'z': 0.12141190860691663
		},
		'letterOrthogVtr': {
			'x': 0.41931180891463127,
			'y': - 0.3488155114377698,
			'z': - 0.8381559197936543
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
		'letterVtr': {
			'x': 0.10528159841069944,
			'y': - 0.34913405381044704,
			'z': 0.9311397303874279
		},
		'letterOrthogVtr': {
			'x': 0.9305358032044218,
			'y': 0.36483641595316907,
			'z': 0.031583358737600556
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
		'letterVtr': {
			'x': 0.5770504711173287,
			'y': - 0.5214892553347537,
			'z': - 0.6285393467028719
		},
		'letterOrthogVtr': {
			'x': - 0.8157784553562193,
			'y': - 0.331324471145227,
			'z': - 0.4740565436706432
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
		'letterVtr': {
			'x': 0.75679286424016,
			'y': - 0.4991970896940496,
			'z': - 0.42197965149538424
		},
		'letterOrthogVtr': {
			'x': 0.4526183565398979,
			'y': 0.8659677777786267,
			'z': - 0.21268857790739304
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
		'letterVtr': {
			'x': 0.4127137042527155,
			'y': 0.2785499909767682,
			'z': - 0.8672239046802416
		},
		'letterOrthogVtr': {
			'x': - 0.43814115055893876,
			'y': - 0.7739991987848613,
			'z': - 0.4571187728230841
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
		'letterVtr': {
			'x': 0.3042557533494386,
			'y': 0.6559310189791099,
			'z': - 0.6907842896988843
		},
		'letterOrthogVtr': {
			'x': - 0.6990071392831979,
			'y': - 0.33892182132108983,
			'z': - 0.6296991490096799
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
		'letterVtr': {
			'x': - 0.48806314102741805,
			'y': - 0.25420439494773706,
			'z': 0.8349697575120345
		},
		'letterOrthogVtr': {
			'x': 0.20859795773917844,
			'y': 0.8949513522835681,
			'z': 0.39439696889410414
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
		'letterVtr': {
			'x': - 0.79492384447527,
			'y': - 0.606709223174213,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.00027304078731533917,
			'y': 0.0003577440791417477,
			'z': 0.9999998987339462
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
		'letterVtr': {
			'x': 0.5709026388243251,
			'y': 0.13248841354113944,
			'z': 0.8102573648297029
		},
		'letterOrthogVtr': {
			'x': - 0.7766497285877383,
			'y': 0.4071825810126583,
			'z': 0.48064284536905655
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
		'letterVtr': {
			'x': - 0.8497028022359415,
			'y': - 0.15446348623339484,
			'z': 0.5041291295819103
		},
		'letterOrthogVtr': {
			'x': - 0.11793175430767948,
			'y': - 0.8762270379747796,
			'z': - 0.4672454165081316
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
		'letterVtr': {
			'x': - 0.786957327052501,
			'y': - 0.5826718660316317,
			'z': - 0.202957290910179
		},
		'letterOrthogVtr': {
			'x': - 0.0835372387834317,
			'y': 0.42652712605938237,
			'z': - 0.9006087610455294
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
		'letterVtr': {
			'x': - 0.48881099597487804,
			'y': 0.055935499698725244,
			'z': 0.8705946416602284
		},
		'letterOrthogVtr': {
			'x': 0.8567869859888065,
			'y': 0.21867566599212618,
			'z': 0.4670085799459326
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
		'letterVtr': {
			'x': - 0.023824630919025497,
			'y': - 0.9672491738743697,
			'z': - 0.25270817675912544
		},
		'letterOrthogVtr': {
			'x': 0.34132465894217884,
			'y': - 0.2454605229742678,
			'z': 0.9073293827818012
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
		'letterVtr': {
			'x': 0.689328223089898,
			'y': 0.6259978343504218,
			'z': - 0.3646276350474627
		},
		'letterOrthogVtr': {
			'x': - 0.594366084846013,
			'y': 0.776457858558008,
			'z': 0.2093851739458513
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
		'letterVtr': {
			'x': - 0.8813429899648567,
			'y': 0.02649166281751572,
			'z': 0.47173374464942597
		},
		'letterOrthogVtr': {
			'x': - 0.2791684031043814,
			'y': - 0.8347023577039077,
			'z': - 0.47469672081412984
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
		'letterVtr': {
			'x': - 0.4486352978239734,
			'y': - 0.4158764677701197,
			'z': 0.7910582362262865
		},
		'letterOrthogVtr': {
			'x': 0.8806123434813162,
			'y': - 0.356714867071971,
			'z': 0.311891654454188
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
		'letterVtr': {
			'x': - 0.8947903945963456,
			'y': - 0.20272962523275523,
			'z': 0.3978075524560879
		},
		'letterOrthogVtr': {
			'x': - 0.3908905593629328,
			'y': - 0.0748701014807407,
			'z': - 0.917387071254657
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
		'letterVtr': {
			'x': - 0.4042941705567341,
			'y': 0.5816658018816706,
			'z': 0.7058407175667859
		},
		'letterOrthogVtr': {
			'x': - 0.8409115773355407,
			'y': - 0.5399252187662802,
			'z': - 0.03672161820014311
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
		'letterVtr': {
			'x': - 0.7069169605490332,
			'y': 0.1919162031430758,
			'z': 0.6807617658617898
		},
		'letterOrthogVtr': {
			'x': 0.3504489648131049,
			'y': 0.9310731946399253,
			'z': 0.10143090892044238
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
		'letterVtr': {
			'x': - 0.6327854132215479,
			'y': 0.662894810094633,
			'z': - 0.40019131870098734
		},
		'letterOrthogVtr': {
			'x': 0.3229611925591594,
			'y': 0.6956695706004059,
			'z': 0.6416696320081015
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
		'letterVtr': {
			'x': - 0.5145786746538017,
			'y': 0.8038195385846889,
			'z': 0.29846764813130877
		},
		'letterOrthogVtr': {
			'x': - 0.5782225220094964,
			'y': - 0.06827605109717044,
			'z': - 0.8130172789600194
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
		'letterVtr': {
			'x': 0.2513700147862657,
			'y': - 0.4572606150999316,
			'z': - 0.8530684881911798
		},
		'letterOrthogVtr': {
			'x': 0.03798138893872535,
			'y': - 0.8760293201846199,
			'z': 0.48075986133532217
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
		'letterVtr': {
			'x': 0.9325531658333279,
			'y': 0.15507451081500012,
			'z': 0.3260314233164132
		},
		'letterOrthogVtr': {
			'x': - 0.2557303762388894,
			'y': - 0.3537189427008402,
			'z': 0.8997137790671633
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
		'letterVtr': {
			'x': - 0.6328937441693018,
			'y': 0.697097696085164,
			'z': 0.3368980716835861
		},
		'letterOrthogVtr': {
			'x': 0.23798975449072757,
			'y': - 0.23890841837025972,
			'z': 0.9414263881946716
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
		'letterVtr': {
			'x': 0.47954653817825055,
			'y': 0.8775164486898555,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.5488278272671246,
			'y': 0.2999242749406973,
			'z': 0.7802778000933669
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
		'letterVtr': {
			'x': 0.5815762906196227,
			'y': 0.5015081721446073,
			'z': 0.6405143023081494
		},
		'letterOrthogVtr': {
			'x': - 0.634729617363734,
			'y': - 0.212719723063306,
			'z': 0.7428786120633428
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
		'letterVtr': {
			'x': - 0.4765272556754999,
			'y': - 0.5484883469414821,
			'z': 0.6870824607481821
		},
		'letterOrthogVtr': {
			'x': 0.8788494300035116,
			'y': - 0.2764287296269498,
			'z': 0.38885837630085074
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
		'letterVtr': {
			'x': 0.04729006068019931,
			'y': 0.062175195235912584,
			'z': 0.9969442789134402
		},
		'letterOrthogVtr': {
			'x': - 0.6193768627222856,
			'y': 0.7848499284072948,
			'z': - 0.01956762130058923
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
		'letterVtr': {
			'x': - 0.6122826934843822,
			'y': 0.45758064314811847,
			'z': - 0.6447711673730955
		},
		'letterOrthogVtr': {
			'x': 0.5168927447608179,
			'y': 0.8487579596969208,
			'z': 0.11149805498190574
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
		'letterVtr': {
			'x': - 0.02647881332881774,
			'y': 0.5465344049146786,
			'z': 0.8370179309245745
		},
		'letterOrthogVtr': {
			'x': - 0.9112655748536137,
			'y': 0.3310314386986831,
			'z': - 0.2449759961298114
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
		'letterVtr': {
			'x': 0.6993582604137635,
			'y': 0.12903223602276523,
			'z': 0.7030282395878562
		},
		'letterOrthogVtr': {
			'x': - 0.04538988883616753,
			'y': 0.9896029023266706,
			'z': - 0.13647656831145247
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
		'letterVtr': {
			'x': - 0.6100894679293977,
			'y': - 0.012536662838434205,
			'z': - 0.7922333451745766
		},
		'letterOrthogVtr': {
			'x': 0.7595511341828188,
			'y': - 0.2938842587061088,
			'z': - 0.5802707273733135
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
		'letterVtr': {
			'x': 0.8653429523107914,
			'y': 0.2927644778185744,
			'z': - 0.4067806969531135
		},
		'letterOrthogVtr': {
			'x': 0.35100350187879015,
			'y': - 0.9333712531740135,
			'z': 0.07493093765059718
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
		'letterVtr': {
			'x': - 0.32959122992049167,
			'y': - 0.49512568246955546,
			'z': - 0.803878211993928
		},
		'letterOrthogVtr': {
			'x': - 0.2613682977884565,
			'y': - 0.7703263759520689,
			'z': 0.581621773512406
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
		'letterVtr': {
			'x': 0.20303114083055793,
			'y': - 0.09199876671042534,
			'z': 0.9748407986829455
		},
		'letterOrthogVtr': {
			'x': 0.19845359735278909,
			'y': 0.9787804907132138,
			'z': 0.05103842373092717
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
		'letterVtr': {
			'x': - 0.20955005096015972,
			'y': 0.6428765409001156,
			'z': 0.7367486201567645
		},
		'letterOrthogVtr': {
			'x': 0.2101784869102388,
			'y': - 0.706250184328133,
			'z': 0.6760441411450887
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
		'letterVtr': {
			'x': 0.5916634363820855,
			'y': 0.7792841057877491,
			'z': 0.2065203634393717
		},
		'letterOrthogVtr': {
			'x': - 0.6978350345959218,
			'y': 0.6233282563513709,
			'z': - 0.352828781882188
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
		'letterVtr': {
			'x': 0.6790564686136407,
			'y': - 0.31522272401175194,
			'z': 0.6629607429558575
		},
		'letterOrthogVtr': {
			'x': - 0.4891550516272731,
			'y': 0.479096494093021,
			'z': 0.7288304911399465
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
		'letterVtr': {
			'x': 0.7263019596402803,
			'y': 0.6835816113739188,
			'z': 0.07212242379541449
		},
		'letterOrthogVtr': {
			'x': - 0.2051493038162696,
			'y': 0.11542811820851068,
			'z': 0.9719002586019525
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
		'letterVtr': {
			'x': 0.9072867091838845,
			'y': - 0.22413881040169045,
			'z': 0.35579856802689946
		},
		'letterOrthogVtr': {
			'x': - 0.3894843101919899,
			'y': - 0.12893058314007688,
			'z': 0.9119642958172373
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
		'letterVtr': {
			'x': - 0.23925509342167312,
			'y': - 0.23468396919143808,
			'z': 0.9421679440929513
		},
		'letterOrthogVtr': {
			'x': 0.9705047378992531,
			'y': - 0.028196924537397087,
			'z': 0.23942741522585623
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
		'letterVtr': {
			'x': 0.41415566001984766,
			'y': 0.45938134415681364,
			'z': - 0.7857759667451045
		},
		'letterOrthogVtr': {
			'x': 0.8743698441414898,
			'y': 0.03905963627805542,
			'z': 0.48368555950101827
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
		'letterVtr': {
			'x': - 0.47679977899939796,
			'y': - 0.8790119286711217,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.4710934612290291,
			'y': - 0.25553379979909474,
			'z': 0.8442591000086935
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
		'letterVtr': {
			'x': 0.9311417228578155,
			'y': - 0.08952001229270468,
			'z': - 0.3534985987984867
		},
		'letterOrthogVtr': {
			'x': - 0.2700569705491283,
			'y': 0.48212244938479115,
			'z': - 0.8334429653293841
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
		'letterVtr': {
			'x': - 0.05337857486816102,
			'y': 0.9985743476301823,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.38019740385898926,
			'y': - 0.02032336964666696,
			'z': 0.9246820506233965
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
		'serialNo': 1251,
		'main': false,
		'letterVtr': {
			'x': 0.7961221288306356,
			'y': - 0.2779560696235281,
			'z': - 0.5375220733566366
		},
		'letterOrthogVtr': {
			'x': 0.439257351316025,
			'y': - 0.3455252320595884,
			'z': 0.8292558672237407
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
		'letterVtr': {
			'x': - 0.8105030940591871,
			'y': 0.5371056042829112,
			'z': 0.23367135975205283
		},
		'letterOrthogVtr': {
			'x': 0.13921495919102997,
			'y': 0.5641496757374056,
			'z': - 0.8138515457396513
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
		'letterVtr': {
			'x': - 0.8340425399868406,
			'y': 0.499996574463821,
			'z': - 0.23318762192008302
		},
		'letterOrthogVtr': {
			'x': - 0.5119880266856235,
			'y': - 0.5440104257743933,
			'z': 0.6647713269834403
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
		'letterVtr': {
			'x': - 0.42735743685746114,
			'y': - 0.7629551678835812,
			'z': 0.48504126933938085
		},
		'letterOrthogVtr': {
			'x': - 0.46048099354904626,
			'y': - 0.27800569280542736,
			'z': - 0.8430125084171989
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
		'letterVtr': {
			'x': - 0.6172742146163473,
			'y': 0.5884095064766443,
			'z': - 0.5222516602727878
		},
		'letterOrthogVtr': {
			'x': 0.04433530696140617,
			'y': 0.6887714250823829,
			'z': 0.7236216584283677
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
		'letterVtr': {
			'x': 0.9297289514034878,
			'y': 0.3547917542901479,
			'z': - 0.0986249867421547
		},
		'letterOrthogVtr': {
			'x': - 0.2708946348673168,
			'y': 0.8403754574830614,
			'z': 0.4694520074088917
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
		'letterVtr': {
			'x': - 0.4173613928177984,
			'y': - 0.5583370478173666,
			'z': 0.7169861984862576
		},
		'letterOrthogVtr': {
			'x': 0.7933700541921804,
			'y': 0.16086987075481768,
			'z': 0.587098664446126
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
		'letterVtr': {
			'x': 0.8783163556623382,
			'y': - 0.47807547097046443,
			'z': 0.0020550991210999472
		},
		'letterOrthogVtr': {
			'x': 0.4660400507946395,
			'y': 0.8552305181996692,
			'z': - 0.2266879612931731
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
		'letterVtr': {
			'x': 0.5534347715289996,
			'y': 0.3466267758459849,
			'z': 0.757337330341811
		},
		'letterOrthogVtr': {
			'x': 0.42410393146663816,
			'y': 0.6652986634541305,
			'z': - 0.614421307996955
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
		'letterVtr': {
			'x': - 0.18574911410593334,
			'y': - 0.87955258528257,
			'z': - 0.4380462490783461
		},
		'letterOrthogVtr': {
			'x': - 0.4504452841305374,
			'y': - 0.3199797765244863,
			'z': 0.8334938443803286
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
		'letterVtr': {
			'x': - 0.34320758581987937,
			'y': 0.29878038343440005,
			'z': - 0.8904711312055449
		},
		'letterOrthogVtr': {
			'x': 0.02405950200264098,
			'y': - 0.9449488379215394,
			'z': - 0.3263323981374162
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
		'letterVtr': {
			'x': - 0.8341372462485502,
			'y': 0.5515399257055075,
			'z': 0.004331832596983171
		},
		'letterOrthogVtr': {
			'x': - 0.5515556473830173,
			'y': - 0.8340925884862227,
			'z': - 0.008713304324604754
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
		'letterVtr': {
			'x': 0.9498606064428469,
			'y': - 0.254585257133725,
			'z': - 0.18152458560256324
		},
		'letterOrthogVtr': {
			'x': 0.023681433272817104,
			'y': 0.6374643304535715,
			'z': - 0.7701158465565585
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
		'letterVtr': {
			'x': - 0.8885520143077991,
			'y': 0.19174979562545283,
			'z': 0.4167821178351464
		},
		'letterOrthogVtr': {
			'x': - 0.4369499043147506,
			'y': - 0.6305848672749138,
			'z': - 0.6414339453780175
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
		'letterVtr': {
			'x': - 0.8295780632160408,
			'y': 0.5396073394900709,
			'z': 0.143611128395992
		},
		'letterOrthogVtr': {
			'x': 0.12112664192266914,
			'y': 0.4249631681676501,
			'z': - 0.8970700320027702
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
		'letterVtr': {
			'x': 0.6707588284334781,
			'y': - 0.6041911427875644,
			'z': - 0.4301577118402094
		},
		'letterOrthogVtr': {
			'x': - 0.5877297294255412,
			'y': - 0.07923958454302085,
			'z': - 0.8051675933560847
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
		'letterVtr': {
			'x': - 0.12982019840501166,
			'y': - 0.9912615382396891,
			'z': 0.02339399266411976
		},
		'letterOrthogVtr': {
			'x': - 0.20109206985250158,
			'y': 0.003217947712645393,
			'z': - 0.979567059600799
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
		'letterVtr': {
			'x': 0.08262592403340048,
			'y': 0.4978677928093128,
			'z': - 0.863307950595157
		},
		'letterOrthogVtr': {
			'x': - 0.7091663416615843,
			'y': 0.6380019328535127,
			'z': 0.3000610496707412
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
		'letterVtr': {
			'x': - 0.24985932360652574,
			'y': - 0.0034256972433765734,
			'z': - 0.9682760882131122
		},
		'letterOrthogVtr': {
			'x': 0.8796496809072013,
			'y': 0.41715696321478407,
			'z': - 0.22846554865291782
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
		'letterVtr': {
			'x': - 0.5494015323808511,
			'y': 0.8355434553436747,
			'z': 0.005009036826090604
		},
		'letterOrthogVtr': {
			'x': 0.5059015655452216,
			'y': 0.3278664028570667,
			'z': 0.797851632734095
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
		'letterVtr': {
			'x': - 0.535891538897127,
			'y': 0.506179705886952,
			'z': 0.6757235854154181
		},
		'letterOrthogVtr': {
			'x': - 0.7978596204710098,
			'y': - 0.5653651459274476,
			'z': - 0.20924215108885824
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
		'letterVtr': {
			'x': - 0.6637424672182869,
			'y': - 0.46054992766070446,
			'z': 0.5893553268977054
		},
		'letterOrthogVtr': {
			'x': 0.199352644150592,
			'y': - 0.8683748887129147,
			'z': - 0.4540744167237354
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
		'letterVtr': {
			'x': 0.718784334474583,
			'y': 0.03131412348696033,
			'z': - 0.6945275417031164
		},
		'letterOrthogVtr': {
			'x': 0.3529732284333317,
			'y': 0.8442198312971797,
			'z': 0.4033643222372458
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
		'letterVtr': {
			'x': - 0.5893937716339375,
			'y': - 0.7151616867220238,
			'z': - 0.37571098440693973
		},
		'letterOrthogVtr': {
			'x': 0.5879424226695711,
			'y': - 0.6986910908980513,
			'z': 0.40762049399548855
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
		'letterVtr': {
			'x': - 0.08376837428920157,
			'y': 0.9078162367318682,
			'z': - 0.4109167066388673
		},
		'letterOrthogVtr': {
			'x': - 0.8261519787767384,
			'y': - 0.2938446044643487,
			'z': - 0.48075800189957335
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
		'letterVtr': {
			'x': - 0.1124448849221942,
			'y': - 0.7243150005647923,
			'z': - 0.6802381405152607
		},
		'letterOrthogVtr': {
			'x': 0.9821694595875299,
			'y': 0.022781375827688133,
			'z': - 0.18661232962732457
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
		'letterVtr': {
			'x': - 0.24311670587249917,
			'y': - 0.8360320270405748,
			'z': - 0.4918787625910805
		},
		'letterOrthogVtr': {
			'x': - 0.20504629994382637,
			'y': - 0.45133941424390805,
			'z': 0.8684749553264692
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
		'letterVtr': {
			'x': 0.2904191097367086,
			'y': - 0.04791253400442094,
			'z': - 0.955699288366907
		},
		'letterOrthogVtr': {
			'x': - 0.3332224510429547,
			'y': - 0.9412965942030389,
			'z': - 0.054069583526090946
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
		'letterVtr': {
			'x': - 0.5746645035512515,
			'y': - 0.8183890934990482,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.036880281459301376,
			'y': - 0.025896958798687243,
			'z': 0.9989840801356457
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
		'letterVtr': {
			'x': - 0.7713126557328809,
			'y': - 0.39015048940319813,
			'z': 0.5028512530806052
		},
		'letterOrthogVtr': {
			'x': 0.6087045504173605,
			'y': - 0.2214409790354498,
			'z': 0.7618678777222597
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
		'letterVtr': {
			'x': - 0.5188870534513476,
			'y': - 0.5800335682404018,
			'z': 0.6279468810933657
		},
		'letterOrthogVtr': {
			'x': - 0.7563309223095499,
			'y': - 0.03084129798425464,
			'z': - 0.653461820075995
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
		'letterVtr': {
			'x': - 0.8802660372645617,
			'y': 0.09477587925019182,
			'z': 0.4649185265730957
		},
		'letterOrthogVtr': {
			'x': - 0.16962695774091283,
			'y': - 0.9779517378721615,
			'z': - 0.12180760895929962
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
		'letterVtr': {
			'x': - 0.2788379287727083,
			'y': 0.9183943983210838,
			'z': 0.28071540501048464
		},
		'letterOrthogVtr': {
			'x': - 0.34975856771894964,
			'y': - 0.36935124645180756,
			'z': 0.860957955449443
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
		'letterVtr': {
			'x': 0.06736188688969519,
			'y': 0.05703607205550164,
			'z': 0.9960970146924142
		},
		'letterOrthogVtr': {
			'x': - 0.9902713054056246,
			'y': - 0.11801404340968268,
			'z': 0.07372535010658285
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
		'letterVtr': {
			'x': 0.5903649834888633,
			'y': - 0.31236990271765397,
			'z': 0.7442407071279813
		},
		'letterOrthogVtr': {
			'x': - 0.6755725328100055,
			'y': - 0.6957987172890923,
			'z': 0.2438563059088856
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
		'letterVtr': {
			'x': 0.6326623065239185,
			'y': - 0.6965583729254718,
			'z': 0.33844473553484994
		},
		'letterOrthogVtr': {
			'x': - 0.7376239719497295,
			'y': - 0.4088803901486039,
			'z': 0.5373338836859538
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
		'letterVtr': {
			'x': - 0.573533173060661,
			'y': - 0.8191823358684989,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.30083486548375543,
			'y': - 0.21062316338309395,
			'z': 0.9301270164638102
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
		'letterVtr': {
			'x': - 0.45733145707895556,
			'y': - 0.26945440398160264,
			'z': - 0.8474917477715985
		},
		'letterOrthogVtr': {
			'x': 0.8722049143739067,
			'y': - 0.3218470178750512,
			'z': - 0.3683382744529039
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
		'letterVtr': {
			'x': 0.734063265364649,
			'y': - 0.6437445331439134,
			'z': - 0.21620383551064382
		},
		'letterOrthogVtr': {
			'x': - 0.1162224354902812,
			'y': 0.19458452164776618,
			'z': - 0.973975979900848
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
		'letterVtr': {
			'x': 0.0628782626233666,
			'y': 0.7738095886559145,
			'z': - 0.6302896513458167
		},
		'letterOrthogVtr': {
			'x': - 0.9844872177991864,
			'y': 0.15174395011721406,
			'z': 0.0880834354055411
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
		'letterVtr': {
			'x': - 0.9884904711990526,
			'y': - 0.15128313967086732,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.017654929991370055,
			'y': - 0.11535806372160032,
			'z': 0.9931670657957822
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
		'letterVtr': {
			'x': - 0.44253505148756633,
			'y': - 0.8820684642560528,
			'z': 0.1616104964718113
		},
		'letterOrthogVtr': {
			'x': 0.8923497017829654,
			'y': - 0.4509865783279611,
			'z': - 0.017975424776350106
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
		'letterVtr': {
			'x': - 0.6019402168232579,
			'y': 0.011409214106233835,
			'z': 0.7984596453198166
		},
		'letterOrthogVtr': {
			'x': - 0.7963542883421312,
			'y': 0.06537284454206176,
			'z': - 0.6012871515636912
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
		'letterVtr': {
			'x': 0.33190243918156953,
			'y': 0.8160320405480714,
			'z': - 0.47321504589803054
		},
		'letterOrthogVtr': {
			'x': 0.9201434361487725,
			'y': - 0.1695639471256171,
			'z': 0.3529647641727296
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
		'serialNo': 1295,
		'main': false,
		'letterVtr': {
			'x': - 0.7288483907628149,
			'y': 0.4536518902837372,
			'z': - 0.5128157424694046
		},
		'letterOrthogVtr': {
			'x': 0.555467063633675,
			'y': - 0.046111625713956744,
			'z': - 0.8302590313824949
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
		'letterVtr': {
			'x': - 0.7985856465975689,
			'y': 0.14455864427990567,
			'z': - 0.5842634366553311
		},
		'letterOrthogVtr': {
			'x': 0.10728900598757883,
			'y': - 0.9209917694408407,
			'z': - 0.37451732912700636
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
		'letterVtr': {
			'x': 0.2840601658190669,
			'y': - 0.9502568601109607,
			'z': 0.12775649496954147
		},
		'letterOrthogVtr': {
			'x': - 0.317502991228251,
			'y': - 0.21895371911995434,
			'z': - 0.9226327110202918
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
		'letterVtr': {
			'x': - 0.6959276007278498,
			'y': - 0.5249754639752001,
			'z': - 0.4899852413789645
		},
		'letterOrthogVtr': {
			'x': - 0.0009709961966511138,
			'y': - 0.6816357684864703,
			'z': 0.7316910114838402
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
		'letterVtr': {
			'x': - 0.777124590013178,
			'y': 0.43895883967466465,
			'z': - 0.45099058600853525
		},
		'letterOrthogVtr': {
			'x': - 0.39413626498991017,
			'y': - 0.8981249251704932,
			'z': - 0.19500826497176826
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
		'letterVtr': {
			'x': 0.3810704675463947,
			'y': 0.39686111882664427,
			'z': - 0.835036856149258
		},
		'letterOrthogVtr': {
			'x': 0.6526323415313984,
			'y': 0.5242751413318606,
			'z': 0.5469978089249556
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
		'letterVtr': {
			'x': - 0.8163695393608944,
			'y': - 0.4299426036183274,
			'z': 0.3856035954157779
		},
		'letterOrthogVtr': {
			'x': - 0.4742922568676009,
			'y': 0.8800703997754245,
			'z': - 0.022868023844710428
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
		'letterVtr': {
			'x': 0.13392501594455428,
			'y': 0.08962114977998333,
			'z': 0.9869306660634093
		},
		'letterOrthogVtr': {
			'x': - 0.9554376926769307,
			'y': 0.2760451492223031,
			'z': 0.1045843726520345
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
		'letterVtr': {
			'x': - 0.5853830643389054,
			'y': - 0.6083139573550179,
			'z': - 0.5359858181633822
		},
		'letterOrthogVtr': {
			'x': 0.020839155976099727,
			'y': - 0.672164052671799,
			'z': 0.7401089216284495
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
		'letterVtr': {
			'x': 0.6399764019235611,
			'y': - 0.08053854787184014,
			'z': 0.764162121076194
		},
		'letterOrthogVtr': {
			'x': - 0.33677784501463465,
			'y': 0.8644841523253644,
			'z': 0.3731592602168612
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
		'letterVtr': {
			'x': - 0.25486864994519215,
			'y': 0.03620677077704896,
			'z': 0.9662975944423193
		},
		'letterOrthogVtr': {
			'x': 0.9669043785814062,
			'y': 0.02167777511543948,
			'z': 0.2542164368134937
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
		'letterVtr': {
			'x': 0.7735741643673522,
			'y': 0.21788463895618904,
			'z': 0.5950708330361048
		},
		'letterOrthogVtr': {
			'x': - 0.6115984085973889,
			'y': 0.5025629118387462,
			'z': 0.6110465663476898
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
		'letterVtr': {
			'x': - 0.8874859975529739,
			'y': - 0.33846932368607285,
			'z': 0.3127413005519023
		},
		'letterOrthogVtr': {
			'x': - 0.20593424540590635,
			'y': 0.898396351586833,
			'z': 0.38791117800930625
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
		'letterVtr': {
			'x': 0.2555503381502401,
			'y': - 0.908068588387445,
			'z': 0.3318214330861269
		},
		'letterOrthogVtr': {
			'x': - 0.8194959671821311,
			'y': - 0.02135596891604516,
			'z': 0.5726868973216346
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
		'letterVtr': {
			'x': 0.7589916345084119,
			'y': - 0.3205889196893864,
			'z': - 0.5667048996776376
		},
		'letterOrthogVtr': {
			'x': 0.005446931567634705,
			'y': - 0.8672234022615137,
			'z': 0.49788944707280325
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
		'letterVtr': {
			'x': - 0.7375137100456441,
			'y': 0.07994645481077656,
			'z': 0.6705833966464559
		},
		'letterOrthogVtr': {
			'x': - 0.01773335433251535,
			'y': - 0.9949184436118483,
			'z': 0.09911013421994279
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
		'letterVtr': {
			'x': - 0.0634075344413007,
			'y': - 0.9848859365519518,
			'z': 0.1611805712803497
		},
		'letterOrthogVtr': {
			'x': - 0.8083085342042051,
			'y': 0.14540741847144173,
			'z': 0.5705208113523291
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
		'letterVtr': {
			'x': - 0.18321332075527058,
			'y': 0.9652672549035909,
			'z': - 0.18625790106385495
		},
		'letterOrthogVtr': {
			'x': 0.062493142589301075,
			'y': - 0.17764596795933546,
			'z': - 0.9821082003512163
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
		'letterVtr': {
			'x': - 0.5386409300034226,
			'y': 0.15126649798164207,
			'z': 0.8288452178262344
		},
		'letterOrthogVtr': {
			'x': - 0.6395898572676817,
			'y': - 0.7137796303736823,
			'z': - 0.2853829948401202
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
		'letterVtr': {
			'x': - 0.4224119684747475,
			'y': - 0.7415656976751676,
			'z': - 0.5211990453951645
		},
		'letterOrthogVtr': {
			'x': - 0.32659679262555363,
			'y': - 0.4118691545173084,
			'z': 0.8507046106633598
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
		'letterVtr': {
			'x': - 0.783638819759229,
			'y': 0.2766457305464827,
			'z': - 0.5562169899749245
		},
		'letterOrthogVtr': {
			'x': 0.33687238657833446,
			'y': - 0.5630437492084708,
			'z': - 0.7546513974268423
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
		'letterVtr': {
			'x': 0.8286788205436866,
			'y': - 0.5346003440675935,
			'z': 0.16581279958174172
		},
		'letterOrthogVtr': {
			'x': 0.0856867676167453,
			'y': 0.41391417996491653,
			'z': 0.9062741469772624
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
		'letterVtr': {
			'x': - 0.15642185569441017,
			'y': - 0.11644887796180742,
			'z': 0.9808016424754565
		},
		'letterOrthogVtr': {
			'x': - 0.5423364358519047,
			'y': - 0.8198039774608235,
			'z': - 0.18382771523050226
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
		'letterVtr': {
			'x': - 0.8617544325917774,
			'y': - 0.35993810130863957,
			'z': 0.3575246301092491
		},
		'letterOrthogVtr': {
			'x': - 0.317935757158856,
			'y': - 0.16601230660938565,
			'z': - 0.9334649261616937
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
		'letterVtr': {
			'x': 0.591308692973956,
			'y': 0.6776672273947298,
			'z': 0.43717405976175155
		},
		'letterOrthogVtr': {
			'x': 0.4725534216157817,
			'y': - 0.730441193657265,
			'z': 0.4931013347454733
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
		'letterVtr': {
			'x': - 0.15272038019672615,
			'y': 0.5478096065441186,
			'z': 0.8225455126924863
		},
		'letterOrthogVtr': {
			'x': - 0.31082626966570925,
			'y': - 0.8166964152095849,
			'z': 0.48620365637201135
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
		'letterVtr': {
			'x': 0.09255952062021786,
			'y': 0.7473851542528009,
			'z': 0.6579119746174805
		},
		'letterOrthogVtr': {
			'x': 0.9269548168999782,
			'y': 0.17658936695878447,
			'z': - 0.33101504936033294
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
		'letterVtr': {
			'x': - 0.327657329738035,
			'y': 0.43486608221566464,
			'z': 0.8387682426077775
		},
		'letterOrthogVtr': {
			'x': 0.7589807288471894,
			'y': 0.6498563922093828,
			'z': - 0.04043417790921561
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
		'letterVtr': {
			'x': - 0.8215452486964518,
			'y': 0.07499328399944641,
			'z': 0.5651897130161374
		},
		'letterOrthogVtr': {
			'x': 0.17575943199068092,
			'y': - 0.9097206390064649,
			'z': 0.37618742806210637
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
		'letterVtr': {
			'x': - 0.03159339910502035,
			'y': 0.7353713074559087,
			'z': 0.6769275421369545
		},
		'letterOrthogVtr': {
			'x': 0.8032517889234794,
			'y': - 0.3843590812373445,
			'z': 0.45503259252674955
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
		'letterVtr': {
			'x': 0.7649407409041249,
			'y': - 0.07027506132955348,
			'z': - 0.6402554792113662
		},
		'letterOrthogVtr': {
			'x': 0.2745768398644074,
			'y': 0.9347623267191514,
			'z': 0.22544833456176705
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
		'letterVtr': {
			'x': - 0.868825844043907,
			'y': - 0.4206622746556335,
			'z': - 0.26112239161538975
		},
		'letterOrthogVtr': {
			'x': - 0.42448004997109956,
			'y': 0.3613741459745784,
			'z': 0.8301960092638827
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
		'letterVtr': {
			'x': 0.19473991023653275,
			'y': - 0.26804382810537764,
			'z': - 0.9435194081605753
		},
		'letterOrthogVtr': {
			'x': 0.9594677483355545,
			'y': 0.25183863241569093,
			'z': 0.12648692867998593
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
		'letterVtr': {
			'x': - 0.6911982420599299,
			'y': 0.4961938069727772,
			'z': - 0.5253919452134043
		},
		'letterOrthogVtr': {
			'x': 0.6805767299783949,
			'y': 0.6914354475276014,
			'z': - 0.2423475531426309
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
		'letterVtr': {
			'x': - 0.24899889904357117,
			'y': 0.8976217165091603,
			'z': 0.3636960301216363
		},
		'letterOrthogVtr': {
			'x': 0.6368624717813205,
			'y': - 0.13116407662815316,
			'z': 0.7597382292861605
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
		'letterVtr': {
			'x': - 0.6609603324225132,
			'y': 0.749303712059749,
			'z': 0.04093148002945439
		},
		'letterOrthogVtr': {
			'x': - 0.21397719928347403,
			'y': - 0.2404678781206817,
			'z': 0.9467781988295556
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
		'letterVtr': {
			'x': 0.700295538322664,
			'y': 0.48581058864224097,
			'z': 0.5230432400561633
		},
		'letterOrthogVtr': {
			'x': - 0.45913191679089305,
			'y': 0.8675728766586706,
			'z': - 0.19108947294427098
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
		'letterVtr': {
			'x': 0.8484985222828534,
			'y': 0.16517918265480697,
			'z': - 0.5027584860559831
		},
		'letterOrthogVtr': {
			'x': 0.27271854078373203,
			'y': 0.6776829557651247,
			'z': 0.6829131782139191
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
		'letterVtr': {
			'x': 0.6005511305932413,
			'y': - 0.7379290294029344,
			'z': - 0.3078946038949416
		},
		'letterOrthogVtr': {
			'x': - 0.7358818095637687,
			'y': - 0.6607022623770477,
			'z': 0.1481569534075407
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
		'letterVtr': {
			'x': - 0.871013910145022,
			'y': 0.37338190841628177,
			'z': - 0.31925024479441655
		},
		'letterOrthogVtr': {
			'x': 0.2515376917935731,
			'y': - 0.219241399177232,
			'z': - 0.9426887071000538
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
		'letterVtr': {
			'x': 0.009972504661998676,
			'y': 0.16062817699025897,
			'z': - 0.9869646082345367
		},
		'letterOrthogVtr': {
			'x': - 0.8911322585882769,
			'y': - 0.4463376624494154,
			'z': - 0.08164550681175317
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
		'letterVtr': {
			'x': - 0.5731905125479532,
			'y': - 0.670627412559538,
			'z': 0.4708625169290015
		},
		'letterOrthogVtr': {
			'x': - 0.0584281863954611,
			'y': - 0.5397155620254411,
			'z': - 0.839817396308328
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
		'letterVtr': {
			'x': - 0.5890222940039621,
			'y': - 0.47261372461683493,
			'z': - 0.6555066776701152
		},
		'letterOrthogVtr': {
			'x': - 0.8068455248669104,
			'y': 0.29845732979444073,
			'z': 0.5098269523026535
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
		'letterVtr': {
			'x': 0.19732944418872597,
			'y': 0.9705327516706309,
			'z': 0.13830136800047177
		},
		'letterOrthogVtr': {
			'x': - 0.5577182112732089,
			'y': - 0.00488198244046642,
			'z': 0.8300160016901261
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
		'letterVtr': {
			'x': - 0.07122151996830826,
			'y': - 0.41127974824337116,
			'z': - 0.9087224349482481
		},
		'letterOrthogVtr': {
			'x': 0.9971162950589334,
			'y': - 0.00542389669316741,
			'z': - 0.07569461983924583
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
		'letterVtr': {
			'x': - 0.23663901305778,
			'y': 0.21236288517306254,
			'z': - 0.9481054701350543
		},
		'letterOrthogVtr': {
			'x': - 0.8854991127425661,
			'y': - 0.44874376668872273,
			'z': 0.12050042817411634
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
		'letterVtr': {
			'x': 0.5251027248122725,
			'y': - 0.556341327634309,
			'z': 0.6440119995472299
		},
		'letterOrthogVtr': {
			'x': 0.5609711655819963,
			'y': - 0.3427972569088889,
			'z': - 0.7535259730369734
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
		'letterVtr': {
			'x': - 0.24593619065103645,
			'y': - 0.7900425138909959,
			'z': - 0.5615587381323993
		},
		'letterOrthogVtr': {
			'x': 0.6266922898223282,
			'y': 0.3123662501320955,
			'z': - 0.7139216341137592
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
		'letterVtr': {
			'x': - 0.019296795885219098,
			'y': 0.24735531399771707,
			'z': - 0.9687326681317477
		},
		'letterOrthogVtr': {
			'x': 0.9985700494014119,
			'y': - 0.043545742138214986,
			'z': - 0.031010075460951084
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
		'letterVtr': {
			'x': - 0.38344641641487964,
			'y': - 0.6941571735680835,
			'z': - 0.6091918122583038
		},
		'letterOrthogVtr': {
			'x': 0.250626645523785,
			'y': - 0.7130676639844861,
			'z': 0.65476773831123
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
		'letterVtr': {
			'x': - 0.8849698437874678,
			'y': - 0.014243410237122993,
			'z': 0.4654304468463596
		},
		'letterOrthogVtr': {
			'x': - 0.4436975317761362,
			'y': - 0.2774756327320803,
			'z': - 0.852138353517606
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
		'letterVtr': {
			'x': 0.8336179580818917,
			'y': 0.4887687618911666,
			'z': 0.25726678247055873
		},
		'letterOrthogVtr': {
			'x': - 0.18454261079578205,
			'y': - 0.19254568809177194,
			'z': 0.963779115149287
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
		'letterVtr': {
			'x': 0.8286045206710323,
			'y': 0.5522100592841817,
			'z': - 0.09207930684409796
		},
		'letterOrthogVtr': {
			'x': 0.5438032035086388,
			'y': - 0.8329939933028299,
			'z': - 0.101975894088492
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
		'letterVtr': {
			'x': - 0.12511108531259724,
			'y': 0.23531342129614474,
			'z': - 0.9638333933257381
		},
		'letterOrthogVtr': {
			'x': 0.11711006958595198,
			'y': - 0.9611724849969382,
			'z': - 0.2498653351035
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
		'letterVtr': {
			'x': 0.42226058638900776,
			'y': - 0.8882223776552248,
			'z': - 0.18098896379312898
		},
		'letterOrthogVtr': {
			'x': - 0.8821324750293906,
			'y': - 0.4486070379797618,
			'z': 0.14350617399103865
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
		'letterVtr': {
			'x': 0.6923901520331476,
			'y': 0.6871879058441716,
			'z': - 0.2199287598951459
		},
		'letterOrthogVtr': {
			'x': 0.5556226698539981,
			'y': - 0.7022730139475474,
			'z': - 0.44507983848444865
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
		'letterVtr': {
			'x': 0.40615540721963944,
			'y': 0.8889696883000819,
			'z': - 0.21159082794370843
		},
		'letterOrthogVtr': {
			'x': 0.899692740766402,
			'y': - 0.4295510324052537,
			'z': - 0.07771024882099173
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
		'letterVtr': {
			'x': 0.8912796811884579,
			'y': - 0.2964869581974435,
			'z': 0.34309767343925257
		},
		'letterOrthogVtr': {
			'x': - 0.4307223574073769,
			'y': - 0.7900991441187081,
			'z': 0.43614400522340835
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
		'letterVtr': {
			'x': 0.7975452629428894,
			'y': - 0.33243770875983714,
			'z': 0.5033951959960157
		},
		'letterOrthogVtr': {
			'x': 0.4599411060472508,
			'y': 0.8750459402944979,
			'z': - 0.15082699142444506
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
		'letterVtr': {
			'x': 0.47193434591651684,
			'y': - 0.1936703555980289,
			'z': 0.8600986957941993
		},
		'letterOrthogVtr': {
			'x': - 0.6898362922608098,
			'y': - 0.6886175476852516,
			'z': 0.2234541628607726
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
		'letterVtr': {
			'x': 0.9891284755145983,
			'y': - 0.09565512452249601,
			'z': - 0.11169134289976344
		},
		'letterOrthogVtr': {
			'x': - 0.13714700473985034,
			'y': - 0.3259972728593032,
			'z': - 0.9353697008024071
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
		'letterVtr': {
			'x': - 0.5812825497412994,
			'y': 0.7994808635674318,
			'z': 0.15146268898883175
		},
		'letterOrthogVtr': {
			'x': - 0.7048599947937279,
			'y': - 0.40172801856514695,
			'z': - 0.5846255099113513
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
		'letterVtr': {
			'x': 0.7183933136756093,
			'y': 0.2425509624052936,
			'z': 0.651981654268311
		},
		'letterOrthogVtr': {
			'x': - 0.5176447718225505,
			'y': - 0.4397172562266556,
			'z': 0.7339568276004259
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
		'letterVtr': {
			'x': 0.6030297721047253,
			'y': 0.013760757936604275,
			'z': 0.7975999846391256
		},
		'letterOrthogVtr': {
			'x': - 0.25384189366185783,
			'y': - 0.9445691322537342,
			'z': 0.2082149068044597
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
		'letterVtr': {
			'x': 0.8913004595689082,
			'y': - 0.4527868198505215,
			'z': - 0.0238240748383736
		},
		'letterOrthogVtr': {
			'x': 0.43389546989807526,
			'y': 0.8365048533680223,
			'z': 0.33465557143677177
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
		'letterVtr': {
			'x': 0.7495922153976355,
			'y': - 0.2763731836867595,
			'z': - 0.6014394183574181
		},
		'letterOrthogVtr': {
			'x': - 0.639696891843723,
			'y': - 0.06911612715252814,
			'z': - 0.7655134535283594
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
		'letterVtr': {
			'x': 0.4227359883913855,
			'y': - 0.4144361021148917,
			'z': - 0.805938584125722
		},
		'letterOrthogVtr': {
			'x': - 0.6158194421865062,
			'y': - 0.7838108130491617,
			'z': 0.08004388778858984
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
		'letterVtr': {
			'x': - 0.004707695934306318,
			'y': 0.9262032515249427,
			'z': - 0.3769951915656403
		},
		'letterOrthogVtr': {
			'x': 0.6024911716901692,
			'y': 0.3035180179227007,
			'z': 0.7381606876769325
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
		'letterVtr': {
			'x': - 0.36711426853244433,
			'y': - 0.6270373266458609,
			'z': - 0.6870598990136889
		},
		'letterOrthogVtr': {
			'x': - 0.28923323499140036,
			'y': - 0.6250681133594599,
			'z': 0.7250061995856689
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
		'letterVtr': {
			'x': 0.989145440626808,
			'y': - 0.10878150922164813,
			'z': 0.09878198488924324
		},
		'letterOrthogVtr': {
			'x': 0.12795218328149727,
			'y': 0.3071195862322539,
			'z': - 0.943030115397185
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
		'letterVtr': {
			'x': 0.6502919892063377,
			'y': 0.5208172336184927,
			'z': 0.5530549140366126
		},
		'letterOrthogVtr': {
			'x': - 0.3205140922773372,
			'y': - 0.4719459890457435,
			'z': 0.8213024412938692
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
		'letterVtr': {
			'x': 0.13269881597896685,
			'y': 0.408280304691804,
			'z': - 0.9031601281270933
		},
		'letterOrthogVtr': {
			'x': 0.5451669239149067,
			'y': 0.7309331870612319,
			'z': 0.410523691303764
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
		'letterVtr': {
			'x': - 0.3836654824913739,
			'y': - 0.6778866078940088,
			'z': - 0.6271128641501589
		},
		'letterOrthogVtr': {
			'x': - 0.5490267001667597,
			'y': - 0.3785956024008322,
			'z': 0.7451409613937151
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
		'letterVtr': {
			'x': 0.8410420919612588,
			'y': - 0.4001700583681787,
			'z': 0.36402214758862944
		},
		'letterOrthogVtr': {
			'x': - 0.06572945415235815,
			'y': 0.59232910232977,
			'z': 0.8030105064007831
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
		'letterVtr': {
			'x': - 0.9986844787755841,
			'y': 0.051276815938005364,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.002771184274305427,
			'y': - 0.05397251510159712,
			'z': 0.9985385761958954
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
		'letterVtr': {
			'x': 0.426761485592877,
			'y': 0.6408168838535356,
			'z': - 0.6381444630981331
		},
		'letterOrthogVtr': {
			'x': - 0.07514701046340666,
			'y': 0.7283146783490412,
			'z': 0.6811098708136192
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
		'letterVtr': {
			'x': - 0.8467663018401126,
			'y': - 0.19641948961902606,
			'z': - 0.49437456868837915
		},
		'letterOrthogVtr': {
			'x': 0.5290605654367545,
			'y': - 0.40792907848741194,
			'z': - 0.7441026710233962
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
		'letterVtr': {
			'x': 0.9271725707749982,
			'y': - 0.21563938641659566,
			'z': 0.3063505818965509
		},
		'letterOrthogVtr': {
			'x': 0.1350618573557662,
			'y': - 0.5703414439673504,
			'z': - 0.8102277037850831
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
		'letterVtr': {
			'x': - 0.9426225836488487,
			'y': - 0.2240146588361648,
			'z': - 0.24754817192151937
		},
		'letterOrthogVtr': {
			'x': 0.257892221505988,
			'y': - 0.9594518236897486,
			'z': - 0.11377082273202657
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
		'letterVtr': {
			'x': 0.047197158543206885,
			'y': 0.17908712253866346,
			'z': 0.9827004786639055
		},
		'letterOrthogVtr': {
			'x': - 0.9981371181441262,
			'y': - 0.02962212991189786,
			'z': 0.05333688032141728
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
		'letterVtr': {
			'x': 0.18198742419264452,
			'y': - 0.18642514173779753,
			'z': - 0.9654668528560516
		},
		'letterOrthogVtr': {
			'x': 0.9741254096486808,
			'y': - 0.09963871059357673,
			'z': 0.20285909796713472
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
		'letterVtr': {
			'x': 0.7848554586936859,
			'y': - 0.5986843040508382,
			'z': - 0.1599344023088449
		},
		'letterOrthogVtr': {
			'x': - 0.45927472279666237,
			'y': - 0.3887198432436464,
			'z': - 0.7987262437585758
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
		'letterVtr': {
			'x': - 0.5618395147370878,
			'y': - 0.5675565412144474,
			'z': 0.6018437772418082
		},
		'letterOrthogVtr': {
			'x': 0.8197932953577589,
			'y': - 0.2845551987893618,
			'z': 0.49695803819680123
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
		'letterVtr': {
			'x': 0.5223875524985644,
			'y': - 0.8390694930017513,
			'z': 0.15190006882270812
		},
		'letterOrthogVtr': {
			'x': 0.11218454802767502,
			'y': 0.2442174304235845,
			'z': 0.9632094652053247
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
		'letterVtr': {
			'x': 0.04918773761278755,
			'y': - 0.07196544897311152,
			'z': 0.996193525687973
		},
		'letterOrthogVtr': {
			'x': 0.9387759443837606,
			'y': 0.3438559914768545,
			'z': - 0.021512400420409337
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
		'letterVtr': {
			'x': - 0.5828560513244738,
			'y': 0.7164938168414852,
			'z': - 0.3832954915758374
		},
		'letterOrthogVtr': {
			'x': 0.1255329113721287,
			'y': - 0.3866445780711378,
			'z': - 0.9136451490653412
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
		'letterVtr': {
			'x': - 0.6757163810141151,
			'y': - 0.01929402583034199,
			'z': - 0.7369091619707583
		},
		'letterOrthogVtr': {
			'x': - 0.737006760361714,
			'y': - 0.002812725618545361,
			'z': 0.6758795186686204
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
		'letterVtr': {
			'x': 0.12419497585955536,
			'y': - 0.03049734051004344,
			'z': - 0.9917890502486195
		},
		'letterOrthogVtr': {
			'x': - 0.9889623490868279,
			'y': 0.07759022801239047,
			'z': - 0.1262268933533911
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
		'letterVtr': {
			'x': - 0.5565206145936551,
			'y': 0.5859804165027958,
			'z': - 0.5889921536043671
		},
		'letterOrthogVtr': {
			'x': - 0.31379662560367494,
			'y': 0.508162843771733,
			'z': 0.8020612208363973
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
		'serialNo': 1384,
		'main': false,
		'letterVtr': {
			'x': - 0.6990803884559449,
			'y': 0.07323228561767342,
			'z': 0.7112830961153912
		},
		'letterOrthogVtr': {
			'x': - 0.6926233648892582,
			'y': 0.1777874391793417,
			'z': - 0.6990454211848708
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
		'letterVtr': {
			'x': - 0.5046181172516206,
			'y': - 0.8633426641498899,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': - 0.33725042413133516,
			'y': 0.1971206580356354,
			'z': 0.9205463582019281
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
		'letterVtr': {
			'x': 0.46692294720576766,
			'y': - 0.8842980048449051,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.5263800347990494,
			'y': 0.2779367541847539,
			'z': 0.8035391836358667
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
		'letterVtr': {
			'x': - 0.29841222180869953,
			'y': - 0.10109344957105458,
			'z': 0.9490681009964566
		},
		'letterOrthogVtr': {
			'x': 0.9260176956976186,
			'y': - 0.2715136891011761,
			'z': 0.26224329140235964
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
		'letterVtr': {
			'x': - 0.009491003536590284,
			'y': - 0.32349859885385523,
			'z': - 0.9461810489496505
		},
		'letterOrthogVtr': {
			'x': - 0.5057516709296286,
			'y': 0.8178277167786295,
			'z': - 0.2745415688389333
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
		'letterVtr': {
			'x': 0.4982074958623452,
			'y': 0.5449929145293021,
			'z': 0.6743678626531874
		},
		'letterOrthogVtr': {
			'x': - 0.8663166802796574,
			'y': 0.34503430798197315,
			'z': 0.36117410730094557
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
		'letterVtr': {
			'x': - 0.31505849379391737,
			'y': 0.9403770293486047,
			'z': - 0.12817639471369802
		},
		'letterOrthogVtr': {
			'x': 0.5558334274609888,
			'y': 0.0733572714096179,
			'z': - 0.8280506697348331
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
		'letterVtr': {
			'x': 0.10343434105470653,
			'y': - 0.1584279558955007,
			'z': 0.9819378391127169
		},
		'letterOrthogVtr': {
			'x': 0.987026522557631,
			'y': - 0.10553734199746079,
			'z': - 0.12099798846221116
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
		'letterVtr': {
			'x': 0.9406810027840942,
			'y': - 0.11336077167453838,
			'z': - 0.31979460040229596
		},
		'letterOrthogVtr': {
			'x': - 0.3008356540127792,
			'y': - 0.7145227418981422,
			'z': - 0.6316289738327905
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
		'letterVtr': {
			'x': 0.025794724095301313,
			'y': 0.6795771179806149,
			'z': - 0.7331504435830402
		},
		'letterOrthogVtr': {
			'x': - 0.9958723235543451,
			'y': - 0.04637442668486853,
			'z': - 0.07802389203391122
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
		'letterVtr': {
			'x': 0.795737868744793,
			'y': 0.20755086795157657,
			'z': - 0.568967381717126
		},
		'letterOrthogVtr': {
			'x': - 0.6012032184871221,
			'y': 0.15717754593187722,
			'z': - 0.7834857427774665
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
		'letterVtr': {
			'x': 0.5096018693112194,
			'y': 0.7658477539717995,
			'z': 0.3921519508186344
		},
		'letterOrthogVtr': {
			'x': 0.47542577164415545,
			'y': 0.12923873157137553,
			'z': - 0.8702112880894965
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
		'letterVtr': {
			'x': 0.7930211191172267,
			'y': 0.27206377647684254,
			'z': 0.5450677078705175
		},
		'letterOrthogVtr': {
			'x': 0.38212613458042655,
			'y': - 0.9189777009322566,
			'z': - 0.09726048766012618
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
		'letterVtr': {
			'x': 0.1003657304930267,
			'y': - 0.5944886723594415,
			'z': - 0.7978157297138918
		},
		'letterOrthogVtr': {
			'x': 0.9395500852593404,
			'y': 0.3204700997851618,
			'z': - 0.12060079781185087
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
		'letterVtr': {
			'x': 0.5989333919452176,
			'y': - 0.7153963911073484,
			'z': 0.3598427373222619
		},
		'letterOrthogVtr': {
			'x': - 0.8006548962601908,
			'y': - 0.5434828025299877,
			'z': 0.2521471404730451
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
		'letterVtr': {
			'x': - 0.10057738529397994,
			'y': - 0.9460551154184331,
			'z': - 0.30799985090587584
		},
		'letterOrthogVtr': {
			'x': 0.9937732685014954,
			'y': - 0.11044405484394658,
			'z': 0.0147241828799549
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
		'letterVtr': {
			'x': - 0.5353339657990396,
			'y': - 0.48974102432833977,
			'z': - 0.6881651503467037
		},
		'letterOrthogVtr': {
			'x': - 0.4729350751220402,
			'y': 0.8488499377717968,
			'z': - 0.23619101986343022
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
		'letterVtr': {
			'x': - 0.7860765272816752,
			'y': 0.04675983275840763,
			'z': - 0.6163580220108985
		},
		'letterOrthogVtr': {
			'x': 0.6077713195139435,
			'y': 0.24024450959002303,
			'z': - 0.7568993320040183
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
		'letterVtr': {
			'x': 0.5627987025259217,
			'y': 0.6931698016255649,
			'z': - 0.4503035049269707
		},
		'letterOrthogVtr': {
			'x': 0.3229670031859967,
			'y': - 0.685868157500946,
			'z': - 0.6521327973498298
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
		'letterVtr': {
			'x': - 0.688696042250349,
			'y': - 0.005781514720929859,
			'z': - 0.7250271274071319
		},
		'letterOrthogVtr': {
			'x': 0.6209038351010977,
			'y': 0.5116603534731874,
			'z': - 0.5938704490378703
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
		'letterVtr': {
			'x': 0.06416855472900378,
			'y': - 0.9232660532611725,
			'z': 0.3787640313962358
		},
		'letterOrthogVtr': {
			'x': 0.9971724005162582,
			'y': 0.044446641124148104,
			'z': - 0.06059455207710027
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
		'letterVtr': {
			'x': - 0.028613738116382778,
			'y': 0.36080148686898084,
			'z': 0.9322035942132704
		},
		'letterOrthogVtr': {
			'x': 0.060871004828398925,
			'y': 0.9314836210074734,
			'z': - 0.3586544082623086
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
		'letterVtr': {
			'x': - 0.2954996118760244,
			'y': 0.1653185750254871,
			'z': 0.9409302567845618
		},
		'letterOrthogVtr': {
			'x': - 0.9472434939503187,
			'y': 0.07727677678643033,
			'z': - 0.31105958101028297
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
		'letterVtr': {
			'x': - 0.5662598284483612,
			'y': - 0.7971335335943626,
			'z': - 0.209589924149511
		},
		'letterOrthogVtr': {
			'x': 0.07597768223047371,
			'y': - 0.30368637424545225,
			'z': 0.9497378469348984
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
		'letterVtr': {
			'x': - 0.847657230450535,
			'y': - 0.3228585643258096,
			'z': 0.4209982982226955
		},
		'letterOrthogVtr': {
			'x': - 0.44151463834353966,
			'y': - 0.010724105312958046,
			'z': - 0.8971899563044663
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
		'letterVtr': {
			'x': 0.937391238747991,
			'y': 0.040388035704357284,
			'z': - 0.34592842047228545
		},
		'letterOrthogVtr': {
			'x': - 0.34532895265129404,
			'y': - 0.021201870509740508,
			'z': - 0.9382421836325888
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
		'letterVtr': {
			'x': - 0.09258740755407172,
			'y': - 0.8005740261905804,
			'z': - 0.5920378370944043
		},
		'letterOrthogVtr': {
			'x': 0.4270199390894961,
			'y': 0.5052107305249527,
			'z': - 0.7499440575019225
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
		'letterVtr': {
			'x': - 0.48315162226304575,
			'y': 0.58228168136559,
			'z': - 0.6538444413242712
		},
		'letterOrthogVtr': {
			'x': 0.011397563420772167,
			'y': - 0.7425465276001879,
			'z': - 0.6696975062645616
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
		'letterVtr': {
			'x': 0.8441964210827855,
			'y': - 0.5189654541243665,
			'z': - 0.13419113255541948
		},
		'letterOrthogVtr': {
			'x': - 0.3610631244031221,
			'y': - 0.7355591992141973,
			'z': 0.5732242882568952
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
		'letterVtr': {
			'x': - 0.07361376609207892,
			'y': - 0.9934087974497502,
			'z': 0.08786338595331958
		},
		'letterOrthogVtr': {
			'x': 0.5684321866736383,
			'y': 0.030595077883492507,
			'z': 0.822161048920909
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
		'letterVtr': {
			'x': - 0.4448990229338049,
			'y': 0.1062099981171274,
			'z': - 0.889260533079314
		},
		'letterOrthogVtr': {
			'x': - 0.8685869678121354,
			'y': - 0.2931193543306876,
			'z': 0.39954689770248664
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
		'letterVtr': {
			'x': 0.8998948860431999,
			'y': - 0.11954878499621921,
			'z': 0.4194010992823268
		},
		'letterOrthogVtr': {
			'x': - 0.04115642636519547,
			'y': 0.934121045700198,
			'z': 0.3545758318735429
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
		'letterVtr': {
			'x': 0.060631576976697285,
			'y': 0.5438255046431641,
			'z': - 0.8370051567182407
		},
		'letterOrthogVtr': {
			'x': - 0.6096773319127483,
			'y': 0.684125955165794,
			'z': 0.40033139824430797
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
		'letterVtr': {
			'x': 0.6977256138977477,
			'y': 0.08037023140954952,
			'z': - 0.7118423938022984
		},
		'letterOrthogVtr': {
			'x': - 0.6521092309004974,
			'y': - 0.3400717725310523,
			'z': - 0.6775726828185668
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
		'letterVtr': {
			'x': 0.347830679189568,
			'y': - 0.9375573681724889,
			'z': 0
		},
		'letterOrthogVtr': {
			'x': 0.6185120025676595,
			'y': 0.2294659049604189,
			'z': 0.7515239857386055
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
		'letterVtr': {
			'x': - 0.631328031067085,
			'y': - 0.4798445359465654,
			'z': - 0.6092406244754061
		},
		'letterOrthogVtr': {
			'x': - 0.6867775780056506,
			'y': 0.710837094274919,
			'z': 0.15181298940302201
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
		'letterVtr': {
			'x': 0.10543118305316956,
			'y': 0.42709013531401385,
			'z': 0.8980413587120954
		},
		'letterOrthogVtr': {
			'x': - 0.24688658315489093,
			'y': - 0.863558085472893,
			'z': 0.43967538943235696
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
		'letterVtr': {
			'x': - 0.8264212497749625,
			'y': 0.22689742091632784,
			'z': 0.5153110500483259
		},
		'letterOrthogVtr': {
			'x': - 0.13003361256203994,
			'y': 0.8135579088873527,
			'z': - 0.5667581393247949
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
		'letterVtr': {
			'x': 0.20207122231731062,
			'y': - 0.9639750731918328,
			'z': - 0.17297190342939528
		},
		'letterOrthogVtr': {
			'x': 0.8911245445895334,
			'y': 0.10770634277969014,
			'z': 0.44079064163741044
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
		'letterVtr': {
			'x': - 0.829721654916572,
			'y': 0.11499658279574071,
			'z': - 0.5462030403685127
		},
		'letterOrthogVtr': {
			'x': - 0.5328728038123196,
			'y': - 0.4544850499668701,
			'z': 0.7137856220979857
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
		'letterVtr': {
			'x': 0.6607893739198132,
			'y': 0.28111002987002986,
			'z': - 0.6959414877855266
		},
		'letterOrthogVtr': {
			'x': 0.678427161001872,
			'y': - 0.6203443197307488,
			'z': 0.393585457293247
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
		'letterVtr': {
			'x': 0.540358047944869,
			'y': - 0.7692286819373323,
			'z': - 0.3410284664161708
		},
		'letterOrthogVtr': {
			'x': - 0.6929294396277278,
			'y': - 0.6367280591670978,
			'z': 0.3382693754487748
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
		'letterVtr': {
			'x': 0.8965227529062779,
			'y': - 0.3390746042576914,
			'z': 0.2850883481814696
		},
		'letterOrthogVtr': {
			'x': 0.21427765642343954,
			'y': 0.8951692507882238,
			'z': 0.39084152594232874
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
		'letterVtr': {
			'x': - 0.9731123879101714,
			'y': 0.1743455540025811,
			'z': - 0.15051879714938307
		},
		'letterOrthogVtr': {
			'x': - 0.12575119680079505,
			'y': 0.14535703248903484,
			'z': 0.9813551699609828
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
		'letterVtr': {
			'x': 0.04192142250572954,
			'y': 0.44670640941355605,
			'z': - 0.8936979233073916
		},
		'letterOrthogVtr': {
			'x': - 0.9319470943680744,
			'y': - 0.30496047165889334,
			'z': - 0.19614719988949308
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
		'letterVtr': {
			'x': - 0.18598813779820575,
			'y': - 0.8997830290100931,
			'z': 0.39471371055966303
		},
		'letterOrthogVtr': {
			'x': - 0.9805137612771346,
			'y': 0.14410523887236643,
			'z': - 0.1335157072246719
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
		'letterVtr': {
			'x': - 0.6490800913741932,
			'y': 0.23276108115394298,
			'z': - 0.7242356757863537
		},
		'letterOrthogVtr': {
			'x': - 0.49128273447873844,
			'y': 0.5986185454294853,
			'z': 0.6326903759904845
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
		'serialNo': 1431,
		'main': false,
		'letterVtr': {
			'x': 0.3826708141056473,
			'y': - 0.48277792427362454,
			'z': 0.7877109392827879
		},
		'letterOrthogVtr': {
			'x': - 0.7953853162725967,
			'y': 0.26161139548896417,
			'z': 0.5467373010946469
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
		'letterVtr': {
			'x': - 0.3892520532439461,
			'y': 0.8679024419410691,
			'z': - 0.30859065170238237
		},
		'letterOrthogVtr': {
			'x': - 0.5077507435866021,
			'y': - 0.4816865725551275,
			'z': - 0.7142599164221287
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
		'letterVtr': {
			'x': - 0.5274429896260706,
			'y': 0.6874557410054283,
			'z': 0.4992078693820744
		},
		'letterOrthogVtr': {
			'x': - 0.7993704711480745,
			'y': - 0.6005828432762691,
			'z': - 0.01752421806237775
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
		'letterVtr': {
			'x': 0.13529330342059998,
			'y': - 0.009873045899611077,
			'z': - 0.9907564004406963
		},
		'letterOrthogVtr': {
			'x': 0.9405336325162831,
			'y': - 0.3131923916282458,
			'z': 0.1315561170447982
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
		'letterVtr': {
			'x': 0.7122263271656855,
			'y': - 0.18478909657111092,
			'z': - 0.677190260326085
		},
		'letterOrthogVtr': {
			'x': 0.31319308742794794,
			'y': - 0.7797227544845009,
			'z': 0.5421646577622455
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
		'letterVtr': {
			'x': 0.06858513006324796,
			'y': - 0.6119598420567416,
			'z': 0.7879094057339938
		},
		'letterOrthogVtr': {
			'x': - 0.8668023272260378,
			'y': 0.35444492275336803,
			'z': 0.3507456660457603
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
		'letterVtr': {
			'x': 0.18550253345716633,
			'y': - 0.12357252062594182,
			'z': 0.9748428807900912
		},
		'letterOrthogVtr': {
			'x': 0.9554434289829139,
			'y': 0.2544837281445497,
			'z': - 0.14955228558274317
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
		'letterVtr': {
			'x': 0.06276210862565551,
			'y': 0.580162894328922,
			'z': - 0.8120787731277981
		},
		'letterOrthogVtr': {
			'x': 0.9596339974230258,
			'y': - 0.25860030246492,
			'z': - 0.11058243330184234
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
		'letterVtr': {
			'x': 0.8739816660862575,
			'y': 0.06566177561545852,
			'z': 0.4815024180293538
		},
		'letterOrthogVtr': {
			'x': - 0.18234753355300534,
			'y': 0.9627417867499591,
			'z': 0.19969383829410417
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
		'letterVtr': {
			'x': 0.6161130777832403,
			'y': - 0.7838844628920666,
			'z': 0.07700535189764118
		},
		'letterOrthogVtr': {
			'x': - 0.2583163113646093,
			'y': - 0.108731495926255,
			'z': 0.9599219473877142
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
		'letterVtr': {
			'x': 0.1932335747879526,
			'y': - 0.7308483277176794,
			'z': 0.6546155417089795
		},
		'letterOrthogVtr': {
			'x': - 0.7992661220745872,
			'y': 0.2697134754864895,
			'z': 0.5370552180594191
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
		'letterVtr': {
			'x': 0.8570129520855124,
			'y': - 0.50960307164743,
			'z': - 0.07637741371099027
		},
		'letterOrthogVtr': {
			'x': 0.3195854624645708,
			'y': 0.4093767795287778,
			'z': 0.8545617500005211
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
		'letterVtr': {
			'x': 0.18918708272258217,
			'y': - 0.8999531889221405,
			'z': - 0.39280084709657737
		},
		'letterOrthogVtr': {
			'x': 0.11381139233233167,
			'y': 0.4174256202628958,
			'z': - 0.9015557767124075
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
		'letterVtr': {
			'x': - 0.608226460710489,
			'y': - 0.6685594810991408,
			'z': 0.42788876209131654
		},
		'letterOrthogVtr': {
			'x': 0.10602915963299592,
			'y': 0.4658020602633406,
			'z': 0.8785136640724193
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
		'letterVtr': {
			'x': - 0.49392696854134777,
			'y': - 0.6004171403923341,
			'z': - 0.6289160574119941
		},
		'letterOrthogVtr': {
			'x': - 0.19864908226169373,
			'y': 0.7820973601929078,
			'z': - 0.5906456308954396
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
		'letterVtr': {
			'x': 0.8142566309292943,
			'y': - 0.531379742089827,
			'z': - 0.2337128765905376
		},
		'letterOrthogVtr': {
			'x': - 0.3681815630059203,
			'y': - 0.78399894544578,
			'z': 0.4997879452351994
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
		'letterVtr': {
			'x': 0.4785309106381688,
			'y': 0.8778791391016129,
			'z': - 0.01834079316757376
		},
		'letterOrthogVtr': {
			'x': - 0.871986566167165,
			'y': 0.47265687441332827,
			'z': - 0.12741627640854716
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
		'letterVtr': {
			'x': 0.9532289662194134,
			'y': - 0.13976315520073576,
			'z': - 0.2679940268151586
		},
		'letterOrthogVtr': {
			'x': 0.12687996549796016,
			'y': - 0.6197239715087293,
			'z': 0.7744957543412906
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
		'letterVtr': {
			'x': 0.1399002772811056,
			'y': 0.7828049476811852,
			'z': - 0.6063368092921018
		},
		'letterOrthogVtr': {
			'x': 0.05347987601369543,
			'y': - 0.6174389040709389,
			'z': - 0.7847987656726008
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
		'letterVtr': {
			'x': - 0.5636189212140276,
			'y': - 0.8077253360590669,
			'z': 0.17295517667246219
		},
		'letterOrthogVtr': {
			'x': - 0.4825232169269359,
			'y': 0.4918801166650396,
			'z': 0.72472428961369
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
		'letterVtr': {
			'x': - 0.16976994295961662,
			'y': - 0.4146966607973199,
			'z': - 0.8939825758878308
		},
		'letterOrthogVtr': {
			'x': 0.9584235179430302,
			'y': - 0.2806003918208292,
			'z': - 0.051843807380470855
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
		'letterVtr': {
			'x': - 0.9891113613832424,
			'y': 0.061204243513718413,
			'z': 0.13383854212633356
		},
		'letterOrthogVtr': {
			'x': - 0.03344767609232266,
			'y': - 0.9791108818717972,
			'z': 0.2005570591234696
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
		'letterVtr': {
			'x': 0.9063753135626043,
			'y': - 0.07151367857056591,
			'z': 0.41637673415021254
		},
		'letterOrthogVtr': {
			'x': - 0.04881685850424077,
			'y': 0.9612390321816511,
			'z': 0.2713603459171214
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
		'letterVtr': {
			'x': - 0.47402749439141445,
			'y': 0.88029487537995,
			'z': - 0.019464504637826098
		},
		'letterOrthogVtr': {
			'x': - 0.8523695655708069,
			'y': - 0.45322175925121483,
			'z': 0.2608757570757927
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
		'letterVtr': {
			'x': 0.8074320872842207,
			'y': 0.31833823902776714,
			'z': - 0.49670332191011846
		},
		'letterOrthogVtr': {
			'x': - 0.5632392813629336,
			'y': 0.6664645584138068,
			'z': - 0.4884531751437957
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
		'letterVtr': {
			'x': - 0.6857471920782526,
			'y': 0.14761439498677587,
			'z': - 0.7127136724867007
		},
		'letterOrthogVtr': {
			'x': - 0.6023254365941203,
			'y': 0.43462795094989404,
			'z': 0.6695540401526967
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
		'letterVtr': {
			'x': - 0.8873020986043537,
			'y': 0.3467682030299484,
			'z': - 0.304050652325711
		},
		'letterOrthogVtr': {
			'x': 0.15941988474344876,
			'y': - 0.3880158372581788,
			'z': - 0.9077604366710527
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
		'letterVtr': {
			'x': - 0.056207684299490315,
			'y': 0.984373633065624,
			'z': - 0.16688093585210093
		},
		'letterOrthogVtr': {
			'x': - 0.573144529634863,
			'y': - 0.16867384001216545,
			'z': - 0.801906780021956
		},
		'shortNameVtr': {
			'x': - 0.3784078538878267,
			'y': - 0.7980830688495916,
			'z': - 0.4689039468074747
		},
		'shortNameOrthogVtr': {
			'x': 0.43412147118138344,
			'y': - 0.6004212929226305,
			'z': 0.6715897700713045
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
		'letterVtr': {
			'x': 0.5239869629249622,
			'y': 0.4625858664168809,
			'z': - 0.7151587088723856
		},
		'letterOrthogVtr': {
			'x': - 0.8429846871069129,
			'y': 0.4016548377135767,
			'z': - 0.35784103823421376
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
		'letterVtr': {
			'x': 0.8822291356303871,
			'y': - 0.4532118919042127,
			'z': 0.12755678453717867
		},
		'letterOrthogVtr': {
			'x': 0.45936937141295453,
			'y': 0.8879679393685076,
			'z': - 0.022197280493640052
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
		'letterVtr': {
			'x': 0.9106946345749305,
			'y': - 0.3732162382540848,
			'z': - 0.17704497185716492
		},
		'letterOrthogVtr': {
			'x': 0.19381968820297188,
			'y': 0.7645559708417605,
			'z': - 0.6147260332173319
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
		'letterVtr': {
			'x': - 0.4194691141212547,
			'y': 0.25163087581442306,
			'z': - 0.8721969758232347
		},
		'letterOrthogVtr': {
			'x': - 0.7783600697611652,
			'y': - 0.5941148799324123,
			'z': 0.20293622457385396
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
		'letterVtr': {
			'x': 0.92583337731794,
			'y': - 0.37788227543600084,
			'z': - 0.0061272632852886755
		},
		'letterOrthogVtr': {
			'x': 0.09785183419859161,
			'y': 0.2553393900302989,
			'z': - 0.9618871110701745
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
		'letterVtr': {
			'x': 0.0301877993857191,
			'y': - 0.8136678639204724,
			'z': 0.5805456950071572
		},
		'letterOrthogVtr': {
			'x': - 0.919704158167066,
			'y': 0.20485063822277425,
			'z': 0.334933541870519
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
		'letterVtr': {
			'x': 0.3930386502768797,
			'y': - 0.6871935005338198,
			'z': 0.6109711222411449
		},
		'letterOrthogVtr': {
			'x': - 0.8023964125647856,
			'y': - 0.5808283397275298,
			'z': - 0.13710739175013176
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
		'letterVtr': {
			'x': - 0.49658183191440086,
			'y': 0.20390043889392737,
			'z': 0.8437008327786583
		},
		'letterOrthogVtr': {
			'x': - 0.2745144105439934,
			'y': - 0.9590173269036383,
			'z': 0.07019690236957753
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
		'letterVtr': {
			'x': - 0.5637590284629418,
			'y': 0.6271929174755015,
			'z': - 0.5374056215700472
		},
		'letterOrthogVtr': {
			'x': 0.28258926872109824,
			'y': - 0.46491945489194425,
			'z': - 0.8390430296871862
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
	262,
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
	597,
	598,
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
