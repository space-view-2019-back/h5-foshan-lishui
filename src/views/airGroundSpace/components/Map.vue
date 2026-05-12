<template>
	<div class="map-box">
		<div id="map" class="box"></div>
		<!-- 图例 -->
		<img class="img" :src="legendUrl" alt="" />
	</div>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted, computed, ref } from 'vue'
import 'ol/ol.css'
import MapUtility from '@/utils/MapUtility'
import Bus from '@/utils/eventbus'
import { regionLabels, pointLabels } from '../hooks/const'
import threadUtil from '@/utils/threadUtil'
import { MapLayersStore } from '@/store/modules/MapLayers'
import relativeUrl from '@/assets/imagesWater/relative.png'
import absoluteUrl from '@/assets/imagesWater/absolute.png'
import VectorSource from 'ol/source/Vector'
import VectorLayer from 'ol/layer/Vector'
import { Fill, Icon, Style, Text } from 'ol/style'
import buoyIcon from '@/assets/imagesWater/buoy.png'
import { Feature, Overlay } from 'ol'
import { Point } from 'ol/geom'

const store = MapLayersStore()

const legendUrl = computed(() => {
	const relativeNodeActive = store.legendOptions.find((e) => e.label === '相对值')?.active
	if (relativeNodeActive) {
		return relativeUrl
	} else {
		return absoluteUrl
	}
})

const buoyMaps = {
	'01': {
		id: '1001',
		name: '浮标01',
		code: 'fubiao01',
		altitude: 0,
		type: 4,
		level: 1,
		detail: 'fubiao01',
		position: [113.12669799520714, 23.211969103959945],
	},
	'02': {
		id: '1002',
		name: '浮标02',
		code: 'fubiao02',
		altitude: 0,
		type: 4,
		level: 1,
		detail: 'fubiao02',
		position: [113.12594697668297, 23.21261283412352],
	},
	'03': {
		id: '1003',
		name: '浮标03',
		code: 'fubiao03',
		altitude: 0,
		type: 4,
		level: 1,
		detail: 'fubiao03',
		position: [113.12424671281128, 23.21202218557472],
	},
}

/**
 * 顺序（从底往上）：底图-各日期影像图-river-水质参数-湖泊矢量-markers-shade
 */
async function initMap() {
	await MapUtility.instance().InitMap('map') // bing底图
	await store.initShadeReverse()
	Bus.$emit('loadTimeListImages') // 影像底图
	await threadUtil.sleep(500)
	// 隔0.5秒之后加载水质参数图层
	store.initLayer()
	// 河流
	await MapUtility.instance().addLishuizhenRevier()

	// 浮标01和浮标02，由浮标监测站决定是否显示
	const fubiaoLayer = await MapUtility.instance().addFubiao(buoyMaps)
	store.setPointLayer('fubiao', fubiaoLayer)
	// await MapUtility.instance().addScene('fuxi')
	// await MapUtility.instance().addScene('jianxing')
	await MapUtility.instance().addScene('siyouLake')
	await MapUtility.instance().addScene('yueyalake')
	// 点-浮标
	// initBuoy()
	// 平洲，由国控地面站决定是否显示
	const pingzhouLayer = await MapUtility.instance().addRiverSection()
	store.setPointLayer('pingzhou', pingzhouLayer)
	// 最后加遮罩 2025-07-19临时修改，不加遮罩
	// await store.initShade()

	// await MapUtility.instance().addShadePolyline('nanhai')
	// 加载时间序列影像，并打开默认数据

	// console.log(MapUtility.instance().MapControl.getLayers())
	// await MapUtility.instance().addQiandenghu()
	// await MapUtility.instance().addHuangdongjing()

	// MapUtility.instance().addLabels(pointLabels)
	// MapUtility.instance().addRegionLabels(regionLabels)
	MapUtility.instance().MapControl?.on('pointermove', (e) => {
		const hit = MapUtility.instance().MapControl?.hasFeatureAtPixel(e.pixel, {
			layerFilter: (layer) => {
				return layer.get('name') == 'section' || layer.get('name') == 'fubiao'
			},
		})
		MapUtility.instance().MapControl!.getTargetElement().style.cursor = hit ? 'pointer' : ''
	})
	MapUtility.instance().MapControl?.on('singleclick', (e) => {
		var features = MapUtility.instance().MapControl?.getFeaturesAtPixel(e.pixel, {
			hitTolerance: 1,
			layerFilter: (layer) => {
				return layer.get('name') == 'section' || layer.get('name') == 'fubiao'
			},
		})
		console.log(features)
		const target = features![0]
		if (!target || !target.get('type')) return
		if (target.get('code') == 'fubiao01') {
			store.buoyId = '01'
			Bus.$emit('showWaterBuoyModal', 'fubiao01')
		} else if (target.get('code') == 'fubiao02') {
			store.buoyId = '02'
			Bus.$emit('showWaterBuoyModal', 'fubiao02')
		} else if (target.get('code') == 'fubiao03') {
			store.buoyId = '03'
			Bus.$emit('showWaterBuoyModal', 'fubiao03')
		} else if (target.get('code') == 'pz') {
			Bus.$emit('showWaterMonitoringModal', features![0].get('id'))
		}
	})

	// console.log(MapUtility.instance().MapControl?.getLayers())
}

/**
 * 浮标图层
 */

let socket: WebSocket
const buoyUrl = 'ws://183.238.194.83:9092/socket/message' + '/10'
let buoySource: VectorSource
interface BuoyParam {
	atmHeat: number
	atmHum: number
	pressure: number
	windSpeed: number
	windDirection: number
	waterHeat: number
}
interface Buoy {
	no: string
	lat: number
	lng: number
	param?: BuoyParam
}
const currentBuoy = ref<Buoy>()

const initBuoy = () => {
	socket = new WebSocket(buoyUrl)
	socket.onopen = () => {
		console.log('连接成功')
	}
	socket.onmessage = (msg) => {
		console.log(msg.data)
		const data = JSON.parse(msg.data)
		if (data.content.no) {
			console.log(data.content)
			updateBuoyLocation([data.content])
		}
	}

	buoySource = new VectorSource()
	const buoyLayer = new VectorLayer({
		source: buoySource,
		style: (f) => {
			return new Style({
				image: new Icon({
					src: buoyIcon,
					scale: 0.06,
				}),
				text: new Text({
					text: f.get('no'),
					fill: new Fill({
						color: 'white',
					}),
					font: '12px 微软雅黑',
					offsetY: 30,
					backgroundFill: new Fill({
						color: 'rgba(59, 56, 79,0.8)',
					}),
					textAlign: 'center',
					textBaseline: 'middle',
				}),
			})
		},
	})
	buoyLayer.set('name', 'buoy')
	// MapUtility.instance()
	// 	.MapControl?.getLayers()
	// 	.insertAt(MapUtility.instance().MapControl!.getLayers().getLength() - 2, buoyLayer)
	MapUtility.instance().MapControl?.addLayer(buoyLayer)
	MapUtility.instance().MapControl?.on('singleclick', (e) => {
		var features = MapUtility.instance().MapControl?.getFeaturesAtPixel(e.pixel, {
			hitTolerance: 1,
			layerFilter: (layer) => {
				return layer.get('name') == 'buoy'
			},
		})
		if (features!.length > 0) {
			currentBuoy.value = {
				no: features![0].get('no'),
				lat: features![0].get('lat'),
				lng: features![0].get('lng'),
			}
			Bus.$emit('showWaterBuoyModal')
		}
	})
}

const updateBuoyLocation = (buoyList: Buoy[]) => {
	buoySource.clear()
	const features: Feature[] = []
	buoyList.forEach((buoy) => {
		const g = new Point([buoy.lat, buoy.lng])
		const f = new Feature(g)
		features.push(f)
		f.set('no', buoy.no)
		f.set('lat', buoy.lat)
		f.set('lng', buoy.lng)
	})
	buoySource.addFeatures(features)
}

onMounted(initMap)
setTimeout(() => {
	// 获取openlayers地图当前的中心点和缩放级别
	const center = MapUtility.instance().MapControl?.getView().getCenter()
	const zoom = MapUtility.instance().MapControl?.getView().getZoom()
	console.log('地图中心点：', center)
	console.log('地图缩放级别：', zoom)
}, 3000)
onUnmounted(() => {
	store.pointLayers.forEach((e) => {
		e.active = false
	})
})
</script>

<style lang="scss" scoped>
#map {
	height: 100vh;
	width: 100vw;
	background-color: rgb(0, 25, 46);
}

.img {
	position: absolute;
	right: 2%;
	bottom: 60px;
	width: 300px;
}

.layer-tip {
	max-width: 300px;
	height: 50%;
	background-color: rgb(42, 42, 42);
	color: white;
	padding: 15px;
	border-radius: 10px;
	font-size: 16px;
	z-index: 9999;

	div {
		display: flex;
		flex-direction: row-reverse;
	}
}
#layer-tip-div {
	display: flex;
}
.loading {
	margin: auto;
}
.pop {
	color: rgba(255, 255, 255, 0.626);
	// width: 258px;
	// height: 180px;
	background-image: url('@/assets/images/pop.png');
	background-size: 100% 100%;
	position: relative;
	display: flex;
	.content {
		display: flex;
		flex-direction: column;
		margin: 22.5px;
		margin-top: 16px;
		span {
			margin-top: 9px;
		}
		.span-from-to {
			margin: 0 5px;
			color: rgb(255, 255, 255);
			font-style: italic;
		}
	}
	.close {
		position: absolute;
		right: 0;
		top: 0;
		width: 25px;
		text-align: center;
		:hover {
			color: yellow;
			cursor: 'hand';
		}
	}
	.close:hover {
		color: yellow;
		cursor: pointer;
	}
}
</style>
