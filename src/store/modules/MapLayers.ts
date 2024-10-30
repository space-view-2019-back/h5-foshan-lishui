import { defineStore } from 'pinia'
import MapUtility from '@/utils/MapUtility'
import { timeStore } from './time'
import CommonUtil from '@/utils/common'
import { waterLayersMap } from '@/views/airGroundSpace/hooks/const'
import { Layer } from 'ol/layer'

interface Layers {
	pointLayers: LayerNode[]
	waterLayersMap: Record<string, LayerNode[]>
	defaultWaterTime: string
	defaultWaterIndex: string
	regionLayers: LayerNode[]
	legendOptions: ActiveNode[]
}

const clockStore = timeStore()

const PointLayers: LayerNode[] = [
	// {
	// 	id: 0,
	// 	key: 'buoyData',
	// 	name: '浮标数据',
	// 	active: false,
	// 	disabled: false,
	// },
	{
		id: 1,
		key: 'monitor',
		name: '河涌监测站',
		active: false,
		disabled: false,
	},
	{
		id: 2,
		key: 'pingzhou',
		name: '国控断面站',
		active: false,
		disabled: false,
		layer: null,
	},
	// {
	// 	id: 3,
	// 	key: 'ps_hb1',
	// 	name: '沉降监测',
	// 	active: false,
	// 	disabled: false,
	// 	layer: null,
	// 	url: 'http://116.205.233.38:8080/geoserver/foshan/wms',
	// 	layerName: 'foshan:ps_hb1',
	// },
]

const RegionLayers: LayerNode[] = [
	{
		id: 2,
		key: 'lishuizhen',
		name: '里水河流域',
		layer: null,
		active: true,
	},
	{
		id: 2,
		key: 'siyou',
		name: '罗村四友塘',
		layer: null,
		active: false,
	},
	{
		id: 3,
		key: 'yueyahu',
		name: '环职院月牙湖',
		layer: null,
		active: false,
	},
]

const LegendOptions: ActiveNode[] = [
	{
		label: '相对值',
		active: true,
	},
	{
		label: '绝对值',
		active: false,
	},
]

export const layersFromLocal = ['2022-04-08', '2022-04-09']
export const MapLayersStore = defineStore('mapLayer', {
	state: (): Layers => {
		return {
			pointLayers: PointLayers, // 浮标数据
			waterLayersMap: waterLayersMap,
			defaultWaterTime: '20230715_sy',
			defaultWaterIndex: 'NH3',
			regionLayers: RegionLayers, // 蒙版
			legendOptions: LegendOptions,
		}
	},
	getters: {},
	actions: {
		initLayer() {
			Object.keys(this.waterLayersMap).forEach((time) => {
				this.waterLayersMap[time].forEach((e) => {
					e.layer = MapUtility.instance().addWmsLayer({
						host: e.url as string,
						layerName: e.layerName!,
						index: 0,
					})
					e.layer.set('name', 'waterLayers')
					if (e.key === this.defaultWaterIndex && time === this.defaultWaterTime) {
						e.layer.setVisible(true)
						e.active = true
					} else {
						e.layer.setVisible(false)
					}
				})
			})
			// setTimeout(() => {
			// 	console.log(MapUtility.instance().MapControl?.getLayers())
			// }, 2000)
		},
		async initShade() {
			const activeRegion = this.regionLayers.find((e) => e.active)
			await MapUtility.instance().addShadeByName(activeRegion!.key)
		},
		async initShadeReverse() {
			// const activeRegion = this.regionLayers.find((e) => e.active)
			// await MapUtility.instance().addShadeReverseByName(activeRegion!.key)
			await MapUtility.instance().addShadeReverseByName('lishuizhen')
			await MapUtility.instance().addShadeReverseByName('siyou')
		},
		// 切换蒙版
		async swithShadeLayer(node: LayerNode, isZoomTo = true) {
			if (node.active) {
				// 删除蒙版
				MapUtility.instance().removeLayersByName('shade')
				node.active = false
				return
			}
			node.active = !node.active
			this.regionLayers.forEach((e) => {
				if (e.key !== node.key) {
					e.active = false
				}
			})
			await MapUtility.instance().addShadeByName(node.key, isZoomTo)
		},
		// 切换水质参数图层
		switchLayer(node: LayerNode) {
			if (!node.layer) return
			if (node.active) {
				node.layer.setVisible(false)
				node.active = false
				this.defaultWaterIndex = ''
			} else {
				node.layer.setVisible(true)
				node.active = true
				this.defaultWaterIndex = node.key
			}
			const waterLayers = this.waterLayersMap[this.defaultWaterTime]
			waterLayers.forEach((item) => {
				if (item.disabled || (item.active && item.layer && item.key !== node.key)) {
					item.active = false
					item.layer.setVisible(false)
				}
			})
		},
		// 切换水质参数日期
		changeWaterTime(value: string) {
			// 隐藏之前已打开
			this.waterLayersMap[this.defaultWaterTime].forEach((item) => {
				if (item.active && item.layer) {
					item.active = false
					item.layer.setVisible(false)
				}
			})
			this.defaultWaterTime = value
			// 开启上一次水质参数
			this.waterLayersMap[this.defaultWaterTime].forEach((item) => {
				if (!item.disabled && item.layer && item.key === this.defaultWaterIndex) {
					item.active = true
					item.layer.setVisible(true)
				}
			})
		},
		getCurrentTime_UTC() {
			const year = clockStore.currentDateTime.getUTCFullYear().toString()
			const month = CommonUtil.ZeroDecimal(clockStore.currentDateTime.getUTCMonth() + 1)
			const date = CommonUtil.ZeroDecimal(clockStore.currentDateTime.getUTCDate())
			const hour = CommonUtil.ZeroDecimal(clockStore.currentDateTime.getUTCHours())
			return year + month + date + 'T' + hour
		},
		setPingzhouLayer(layer: Layer) {
			this.pointLayers.find((e) => {
				if (e.key === 'pingzhou') {
					e.layer = layer
				}
			})
		},
	},
})
