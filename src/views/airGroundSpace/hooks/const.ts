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

export const timeList = [
	{
		label: '2016年', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2016/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2017年', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2017/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2018年', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2018/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2019年', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2019/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2020年11月', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2020/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2021年11月', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2021/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2022年9月', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2022/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2023年7月', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2023/tiles/{z}/{x}/{y}.png',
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
	'20230119': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20230119_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20230129': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20230129_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20230218': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20230218_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20230228': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20230228_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20230305': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20230305_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20230603': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20230603_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20230725': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_GF2_20230725_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20231006': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20231006_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20231016': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20231016_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20231120': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20231120_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20231225': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20231225_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20240413': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20240413_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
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
