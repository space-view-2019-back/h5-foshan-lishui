export const pointLabels = [
	{
		x: 113.14206855773032,
		y: 23.0529126220878,
		name: '千灯湖',
	},
	{
		x: 113.02453345315254,
		y: 23.140466476104663,
		name: '黄洞径水库',
	},
]
export const regionLabels = [
	{
		x: 112.90522185454547,
		y: 23.05034714683477,
		name: '环职院月牙湖',
	},
	{
		x: 113.03013400573161,
		y: 23.046889398714313,
		name: '罗村四友塘',
	},
	{
		x: 113.15667439617069,
		y: 23.19576735950114,
		name: '里水河流域',
	},
]

export const timeList = [
	// 里水
	{
		label: '2024年02月',
		url: 'http://183.238.194.83:7080/services/lishui_202402/tiles/{z}/{x}/{y}.png',
		region: 'lishuizhen',
	},
	{
		label: '2023年07月',
		url: 'http://183.238.194.83:7080/services/lishui_202307/tiles/{z}/{x}/{y}.png',
		region: 'lishuizhen',
	},
	{
		label: '2022年09月',
		url: 'http://183.238.194.83:7080/services/lishui_202209/tiles/{z}/{x}/{y}.png',
		region: 'lishuizhen',
	},
	{
		label: '2021年11月',
		url: 'http://183.238.194.83:7080/services/lishui_202111/tiles/{z}/{x}/{y}.png',
		region: 'lishuizhen',
	},
	{
		label: '2020年11月',
		url: 'http://183.238.194.83:7080/services/lishui_202011/tiles/{z}/{x}/{y}.png',
		region: 'lishuizhen',
	},
	// 四友
	{
		label: '2023年07月',
		url: 'http://183.238.194.83:7080/services/siyou_202307/tiles/{z}/{x}/{y}.png',
		region: 'siyou',
	},
	{
		label: '2022年09月',
		url: 'http://183.238.194.83:7080/services/siyou_202209/tiles/{z}/{x}/{y}.png',
		region: 'siyou',
	},
	// 月牙湖
	{
		label: '2023年07月',
		url: 'http://183.238.194.83:7080/services/yueya_202307/tiles/{z}/{x}/{y}.png',
		region: 'yueyahu',
	},
	{
		label: '2022年09月',
		url: 'http://183.238.194.83:7080/services/yueya_202209/tiles/{z}/{x}/{y}.png',
		region: 'yueyahu',
	},
]

const names = [
	{
		key: 'COD',
		label: 'COD',
	},
	{
		key: 'DO',
		label: '溶解氧',
	},
	{
		key: 'NH3',
		label: '氨氮',
	},
	{
		key: 'TP',
		label: '总磷',
	},
	{
		key: 'TN',
		label: '总氮',
	},
	{
		key: 'Turbidity',
		label: '浑浊度',
	},
	{
		key: 'Chlorophyll_a',
		label: '叶绿素a',
	},
]
export const waterLayersMap: Record<string, LayerNode[]> = {
	'20230715_sy': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:siyou_GF2_20230715_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:8091/geoserver/foshan/wms',
		region: 'siyou',
	})),
	'20230725_ls': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_GF2_20230725_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:8091/geoserver/foshan/wms',
		region: 'lishuizhen',
	})),
	'20240212_ls': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:liushui_GF2_20240212_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:8091/geoserver/foshan/wms',
		region: 'lishuizhen',
	})),
	'20240805_ls': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_GF6_20240805_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:8091/geoserver/foshan/wms',
		region: 'lishuizhen',
	})),
	// '20230725_ls': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:lishui_GF2_20230725_${item.key}`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: 'lishuizhen',
	// })),
	// '20230715_sy': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:siyou_GF2_20230715_${item.key}`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: 'siyou',
	// })),
	// '20240212_fx': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:fuxi_GF2_20240212_${item.key}`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: 'fuxi',
	// })),
	// '20240212_jx': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:jianxing_GF2_20240212_${item.key}`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: 'jianxing',
	// })),
	// '20240805_fx': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:fuxi_GF6_20240805_${item.key}`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: 'fuxi',
	// })),
	// '20240805_jx': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:jianxing_GF6_20240805_${item.key}`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: 'jianxing',
	// })),
	// '20240805_sy': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:siyou_GF6_20240805_${item.key}`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: 'siyou',
	// })),
}

export const appendPoints = () => {
	return [
		[23.2419338031, 113.108973613],
		[23.2419338031, 113.108973613],
		[23.2440274909, 113.114907274],
		[23.2492540563, 113.114638744],
		[23.2423825298, 113.120571068],
		[23.249312829, 113.134091522],
		[23.2387687234, 113.152662026],
		[23.2393941251, 113.155632386],
		[23.2180705853, 113.116241599],
		[23.2214666313, 113.122555856],
		[23.2222388259, 113.161743437],
		[23.2138826348, 113.167568],
		[23.2047326554, 113.166818024],
		[23.1805742258, 113.136490901],
		[23.1855270738, 113.14435502],
		[23.1847056839, 113.153416007],
		[23.1784155787, 113.147420955],
		[23.1890196467, 113.154517698],
	].map((e) => ({
		x: e[1],
		y: e[0],
		name: '',
		scale: 0.4,
	}))
}
