<template>
	<div class="tool-bar">
		<div class="date-select tool-bar-item">
			<FunctionBox align="center" title="监测时间" type="atmosphere">
				<Select :options="waterLayerOptions" :value="currentTime" @change="changeDate">
					<span class="text">{{ getFormatDate }}</span>
				</Select>
			</FunctionBox>
		</div>
		<div class="waterParams tool-bar-item">
			<FunctionBox align="center" title="水质参数" type="atmosphere">
				<Button
					v-for="node in waterLayers"
					:active="node.active"
					:key="node.id"
					:disabled="node.disabled"
					@click="switchLayer(node)"
					>{{ node.name }}</Button
				>
				<Button :active="false" :disabled="true" key="ph">pH值</Button>
			</FunctionBox>
		</div>
		<div class="region tool-bar-item">
			<FunctionBox>
				<div class="switch">
					<SystemCheckBox
						v-for="item in store.pointLayers"
						:key="item.name"
						:active="item.active"
						@click="showCheckBox(item)"
						>{{ item.name }}</SystemCheckBox
					>
				</div>
			</FunctionBox>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount, toRaw } from 'vue'
import Button from '@/components/Button.vue'
import FunctionBox from '@/components/FunctionBox.vue'
import { MapLayersStore } from '@/store/modules/MapLayers'
import Select from '@/components/Select.vue'
import SystemCheckBox from '@/components/SystemCheckBox.vue'
import { buoyDataList } from '@/api/waterEnv/index'
import MapUtility from '@/utils/MapUtility'
import markerIconUrl from '@/assets/imagesWater/buoy0.png'
import markerIconUrl2 from '@/assets/imagesWater/marker.png'
import threadUtil from '@/utils/threadUtil'
import eventbus from '@/utils/eventbus'
import { appendPoints } from '../hooks/const'
const store = MapLayersStore()

// 水质可选列表
const waterLayerOptions = computed(() => {
	const options = Object.keys(store.waterLayersMap).map((item) => {
		return { label: formatDate(item), value: item }
	})
	// 排序
	options.sort((a, b) => a.value.localeCompare(b.value))
	return options
})

// 时间格式化
const formatDate = (date: string) => {
	const year = date.slice(0, 4)
	const month = date.slice(4, 6)
	const day = date.slice(6, 8)
	const append = date.slice(8)
	if (append) {
		return `${year}年${month}月${day}日(${append})`
	} else {
		return `${year}年${month}月${day}日`
	}
}

// 监测时间
const getFormatDate = computed(() => {
	const label = formatDate(currentTime.value)
	if (label.length <= 11) {
		return label
	} else {
		return label.slice(0, 10) + '...'
	}
})

const currentTime = computed(() => store.defaultWaterTime)
const changeDate = (value: string) => {
	store.changeWaterTime(value)
}

const waterLayers = computed(() => {
	return store.waterLayersMap[store.defaultWaterTime]
})

const switchLayer = (node: LayerNode) => {
	store.switchLayer(node)
}

// 控制checkbox的显示

const showCheckBox = async (node: LayerNode) => {
	if (node.key === 'buoyData') {
		await changebuoyLayer(node)
	} else if (node.key === 'monitor') {
		await changeMonitorLayer(node)
	} else if (node.key === 'ps_hb1') {
		await changeDeformationLayer(node)
	}
}

// 浮标数据显隐
const isBuoyOpen = ref(false)
const changebuoyLayer = async (node: LayerNode) => {
	if (node.active) {
		MapUtility.instance().clearBuoLabels()
		node.active = false
		isBuoyOpen.value = false
	} else {
		const points = await getBuoyData()
		if (points) {
			MapUtility.instance().addBuoLabels(points, {
				layerName: '浮标',
				markerIcon: markerIconUrl,
			})
			node.active = true
			isBuoyOpen.value = true
			// 缩放至浮标
			MapUtility.instance().zoomToPoints(points.map((e) => [e.x, e.y]))
		}
		// 开启自动监测
		updateBuoyData()
	}
	// setTimeout(() => {
	// 	console.log(MapUtility.instance().MapControl?.getLayers())
	// }, 2000)
}

// 河涌监测站显隐
const changeMonitorLayer = async (node: LayerNode) => {
	if (node.active) {
		MapUtility.instance().clearHeyongLabels()
		node.active = false
	} else {
		const points = [
			{ name: '里水河断面1', x: 113.161881, y: 23.197493 },
			{ name: '里水河断面2', x: 113.137995, y: 23.198948 },
			{ name: '南围公涌断面', x: 113.136207, y: 23.241635 },
			{ name: '泥蒲涌断面', x: 113.149617, y: 23.194743 },
			{ name: '高顶尾涌断面', x: 113.113067, y: 23.228929 },
			{ name: '里水河断面3', x: 113.168777, y: 23.172469 },
			{ name: '山脚闸站外断面', x: 113.11676, y: 23.250747 },
		]
		MapUtility.instance().addHeyongLabels(points, {
			layerName: '河涌监测站',
			markerIcon: markerIconUrl2,
		})
		node.active = true
		// 缩放
		MapUtility.instance().zoomToPoints(points.map((e) => [e.x, e.y]))
	}
}

/**
 * 变形监测
 */
const changeDeformationLayer = async (node: LayerNode) => {
	console.log(node)

	if (node.active) {
		MapUtility.instance().MapControl?.removeLayer(toRaw(node.layer))
		node.layer = null
		node.active = false
	} else {
		node.layer = MapUtility.instance().addWmsLayer({
			host: node.url as string,
			layerName: node.layerName!,
			index: 1,
		})
		// 打开佛山的蒙版
		const foshanNode = store.regionLayers.find((e) => e.name === '佛山市')
		store.swithShadeLayer(foshanNode!, false)
		// 定位到坐标
		MapUtility.instance().zoomToPoints([
			[113.112376, 23.071275],
			[113.163611, 22.982303],
			[113.032187, 22.918655],
			[112.968578, 22.979402],
		])
		node.layer.setOpacity(0.85)
		node.active = true
	}
}

const getBuoyData = async () => {
	const res = await buoyDataList({
		current: 1,
		pages: 10,
	})
	if (res.data?.success) {
		const points = (res.data.info.records || []).map((e) => {
			return {
				x: e.longitude,
				y: e.latitude,
				name: '',
				scale: 0.75,
			}
		})
		return points.concat(appendPoints())
	}
}

const updateBuoyData = async () => {
	while (true) {
		if (!isBuoyOpen.value) {
			break
		}
		await threadUtil.sleep(1000 * 60)
		const points = await getBuoyData()
		if (points && isBuoyOpen.value) {
			MapUtility.instance().addBuoLabels(points, {
				layerName: '浮标',
				markerIcon: markerIconUrl,
			})
		}
	}
}

onMounted(() => {
	eventbus.$on('changeTime', (value: string) => {
		if (
			value === 'lishui' &&
			!currentTime.value.includes('里水') &&
			store.waterLayersMap['20230725里水']
		) {
			changeDate('20230725里水')
		} else if (
			value === 'no_lishui' &&
			!['20210119', '20220404', '20231016'].includes(currentTime.value) &&
			store.waterLayersMap['20210119']
		) {
			changeDate('20210119')
		}
	})
})
onBeforeUnmount(() => {
	eventbus.$off('changeTime')
})
</script>

<style lang="scss" scoped>
.tool-bar {
	position: absolute;
	top: 110px;
	right: 25px;
	width: 110px;
	height: calc(100% - 160px);
	overflow-y: auto;
	overflow-x: hidden;
	z-index: 1;
	user-select: none;
	&::-webkit-scrollbar {
		width: 0;
		height: 10px;
	}

	&::-webkit-scrollbar-thumb {
		border-radius: 10px;
	}
	:deep(.NSelect) {
		color: #00e6ff;
		.text {
			font-size: 12px !important ;
			margin-left: 4px;
		}
		.icon {
			transform: scale(0.85);
			margin-left: 0 !important;
			right: 1px;
		}
	}
}
.region {
	width: 100%;
	height: 76px;
	padding-top: 5px;
	font-size: 12px;
	.switch {
		padding: 0 5px;
		.check-box {
			margin-top: 5px;
			.check {
				margin-right: 5px;
			}
			::v-deep(.text) {
				text-align: center;
			}
		}

		::v-deep(.n-checkbox-box-wrapper) {
			width: 16px;
			height: 14px;
			.n-checkbox-box {
				width: 14px;
				height: 14px;
				border-radius: 3px;
			}
		}
		::v-deep(.n-checkbox__label) {
			flex: 1;
			display: inline-block;
			text-align: center;
			padding: 0 !important;
			height: 14px;
			line-height: 14px;
		}
	}
	span {
		margin-left: 5px;
	}
}
.tool-bar-item {
	margin-bottom: 13px;
	width: 100%;
	.function-box {
		background-image: url(@/assets/images/atmosphereParams.png);
		:deep(.content) {
			padding-top: 0px;
			button {
				margin-bottom: 10px;
				font-size: 12px;
			}
		}
	}
}

.waterParams {
	height: 381px;
	margin-top: 2px;
}
.date-select {
	height: 70px;
	.function-box {
		background-image: url(@/assets/images/atmosphere-small.png);
	}
	.function-box {
		padding-left: 0px;
		padding-right: 0px;
	}
}
</style>
