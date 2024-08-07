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
		label: '2016年(里水)', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2016/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2016年11月-12月',
		url: 'https://tiles.qxsjcloud.com/services/nanhai20161112/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2017年(里水)', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2017/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2018年(里水)', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2018/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2019年(里水)', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2019/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2019年12月',
		url: 'https://tiles.qxsjcloud.com/services/nanhai201912/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2020年(里水)', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2020/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2021年(里水)', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2021/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2021年1月4日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20210104Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2021年1月19日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20210119Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2021年1月29日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20210129Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2021年2月18日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20210218Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2021年5月',
		url: 'https://tiles.qxsjcloud.com/services/nanhai202105/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2021年10月26日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20211026Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2021年11月',
		url: 'https://tiles.qxsjcloud.com/services/foshanshi21_22/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2021年12月5日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20211205Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2021年12月10日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20211210Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2022年(里水)', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen2022/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2022年5月',
		url: 'https://tiles.qxsjcloud.com/services/nanhai_202205/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2022年10月11日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20221011Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2022年10月21日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20221021Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2022年11月25日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20221125Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2022年11月30日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20221130Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2023年1月19日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20230119Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2023年1月29日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20230129Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2023年2月28日',
		url: 'https://tiles.qxsjcloud.com/services/nanhaiqu20230228Sentinel2/tiles/{z}/{x}/{y}.png',
	},
	{
		label: '2023年7月(里水)', //里水镇
		url: 'https://tiles.qxsjcloud.com/services/lishuizhen22_23/tiles/{z}/{x}/{y}.png',
	},
].filter((item) => !item.label.includes('日'))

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
	// '20210119': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:nanhai_sentinel2_20210119_L2A_extend_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms', // 跨域转发到：http://183.238.194.83:9002/geoserver/foshan/wms
	// 	region: '南海区',
	// })),
	// '20220404': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:nanhai_sentinel2_20220404_L2A_MSS_extend_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '南海区',
	// })),
	// '20230119里水': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:lishui_sentinel2_20230119_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '里水镇',
	// })),
	// '20230129里水': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:lishui_sentinel2_20230129_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '里水镇',
	// })),
	// '20230218里水': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:lishui_sentinel2_20230218_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '里水镇',
	// })),
	// '20230228里水': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:lishui_sentinel2_20230228_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '里水镇',
	// })),
	// '20230305里水': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:lishui_sentinel2_20230305_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '里水镇',
	// })),
	// '20230603里水': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:lishui_sentinel2_20230603_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '里水镇',
	// })),
	// '20230725里水': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:lishui_20230725_PMS2_Ref_mosaic_Geo_ROI_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '里水镇',
	// })),
	// '20231006里水': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:lishui_sentinel2_20231006_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '里水镇',
	// })),
	// '20231016里水': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:lishui_sentinel2_20231016_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '里水镇',
	// })),
	// '20231016': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:nanhai_sentinel2_20231016_L2A_MSS_extend_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '南海区',
	// })),
	// '20231120里水': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:lishui_sentinel2_20231120_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '里水镇',
	// })),
	// '20231125里水': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:lishui_sentinel2_20231125_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '里水镇',
	// })),
	// '20231225里水': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:nanhai_sentinel2_20231225_L2A_extend_ROI_${item.key}_color`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '里水镇',
	// })),
	// '20240413里水': names.map((item, index) => ({
	// 	id: index,
	// 	key: item.key,
	// 	name: item.label,
	// 	layerName: `foshan:lishui_sentinel2_20240413_Rectangle_ROI_${item.key}`,
	// 	active: false,
	// 	url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
	// 	region: '里水镇',
	// })),
	'20230119里水': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20230119_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20230129里水': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20230129_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20230218里水': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20230218_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20230228里水': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20230228_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20230305里水': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20230305_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20230603里水': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20230603_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20230725里水': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_GF2_20230725_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20231006里水': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20231006_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20231016里水': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20231016_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20231120里水': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20231120_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20231225里水': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20231225_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20240413里水': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:lishui_sentinel2_20240413_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '里水镇',
	})),
	'20210119南海': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:nanhai_sentinel2_20210119_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '南海区',
	})),
	'20220404南海': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:nanhai_sentinel2_20220404_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '南海区',
	})),
	'20231016南海': names.map((item, index) => ({
		id: index,
		key: item.key,
		name: item.label,
		layerName: `foshan:nanhai_sentinel2_20231016_${item.key}`,
		active: false,
		url: 'http://183.238.194.83:9002/geoserver/foshan/wms',
		region: '南海区',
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
