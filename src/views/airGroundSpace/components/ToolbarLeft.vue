<template>
	<div class="tool-bar">
		<!-- <div class="shadeLayers tool-bar-item">
			<FunctionBox align="center" title="区域" type="atmosphere">
				<Button
					v-for="node in regionLayers"
					:active="node.active"
					:key="node.id"
					@click="swithShadeLayer(node)"
					>{{ node.name }}</Button
				>
			</FunctionBox>
		</div> -->
		<div class="monitor-time tool-bar-item">
			<FunctionBox align="center" title="监测时间" type="atmosphere">
				<Button
					v-for="node in waterLayerOptions"
					:active="currentMonitorTime === node.value"
					:key="node.value"
					@click="changeMonitorDate(node.value)"
					>{{ node.label.slice(2, -3) }}</Button
				>
			</FunctionBox>
		</div>
		<div class="image-time tool-bar-item">
			<FunctionBox align="center" title="影像时间" type="atmosphere">
				<Button
					v-for="node in options"
					:active="currentTime === node.value"
					:key="node.value"
					@click="changeDate(node.value)"
					>{{ node.label }}</Button
				>
			</FunctionBox>
		</div>
		<div class="swipe-wrapper tool-bar-item">
			<FunctionBox>
				<div class="swipe">
					<SystemCheckBox
						v-for="item in checkBoxList"
						:key="item.label"
						:active="item.value"
						@click="changeCheckBox(item)"
						>{{ item.label }}</SystemCheckBox
					>
				</div>
			</FunctionBox>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount, watch } from 'vue'
import Button from '@/components/Button.vue'
import FunctionBox from '@/components/FunctionBox.vue'
import { MapLayersStore } from '@/store/modules/MapLayers'
import eventbus from '@/utils/eventbus'
import { timeList } from '../hooks/const'
import MapUtility from '@/utils/MapUtility'
import SystemCheckBox from '@/components/SystemCheckBox.vue'
import { swipeStroe } from '@/store/modules/swipeOption'
import Layer from 'ol/layer/Layer'

const store = MapLayersStore()
const swipe = swipeStroe()
const regionLayers = computed(() => store.regionLayers)

const currentRegion = computed(() => store.regionLayers.find((e) => e.active)?.key)

// 水质可选列表
const waterLayerOptions = computed(() => {
	const options = Object.keys(store.waterLayersMap).map((item) => {
		return { label: formatDate(item), value: item }
	})
	const tempOptions = options.filter((e) => {
		if (currentRegion.value === 'lishuizhen') {
			return e.label.includes('ls')
		} else if (currentRegion.value === 'siyou') {
			return e.label.includes('sy')
		} else if (currentRegion.value === 'yueyahu') {
			return e.label.includes('yy')
		}
	})
	// 排序
	tempOptions.sort((a, b) => b.value.localeCompare(a.value))
	return tempOptions
})
// 监测时间
const currentMonitorTime = computed(() => store.defaultWaterTime)
const changeMonitorDate = (value: string) => {
	store.changeWaterTime(value)
}

// 时间格式化
function formatDate(date: string) {
	const year = date.slice(0, 4)
	const month = date.slice(4, 6)
	const day = date.slice(6, 8)
	const append = date.slice(8)
	if (append) {
		if (day) {
			return `${year}年${month}月${day}日${append}`
		} else {
			return `${year}年${month}月${append}`
		}
	} else {
		if (day) {
			return `${year}年${month}月${day}日`
		} else {
			return `${year}年${month}月`
		}
	}
}

const swithShadeLayer = (node: LayerNode) => {
	if (swipe.show) {
		window.$message.warning('请先关闭拉帘对比')
		return
	}
	if (!node.active) {
		store.swithShadeLayer(node)
	} else {
		MapUtility.instance().zoomToJsonLayersByName(node.key)
	}

	// 切换监测图层
	if (waterLayerOptions.value.length) {
		store.changeWaterTime(waterLayerOptions.value[0].value)
	}
	if (options.value.length) {
		// 切换影像图层
		changeDate(options.value[0].value)
	}
}

onMounted(() => {
	const findRegion = regionLayers.value.find((e) => e.active)
	if (findRegion) {
		setTimeout(() => {
			swithShadeLayer(findRegion)
		}, 1000)
	}
})

const options = computed(() => {
	const tempOptions = timeList.map((e) => ({
		label: e.label,
		value: e.label,
		isRegion: currentRegion.value === e.region,
	}))
	const filterOptions = tempOptions.filter((e) => e.isRegion)
	filterOptions.sort((a, b) => b.value.localeCompare(a.value))
	return filterOptions
})
const currentTime = ref('')
const changeDate = (value: string) => {
	if (swipe.show) {
		window.$message.warning('请先关闭拉帘对比')
		return
	}
	currentTime.value = value
	loadImages()
}

type LabelLayerMaps = {
	[key: string]: Layer
}
const labelLayerMaps: LabelLayerMaps = {}
const loadImages = () => {
	const findActiveRegionKey = regionLayers.value.find((e) => e.active).key
	swipe.options = []
	// 时间从旧到新排序，为了适应202410里水的影像盖住202402影像
	timeList.sort((a, b) => a.label.localeCompare(b.label))
	for (let i = 0; i < timeList.length; i++) {
		if (!labelLayerMaps[timeList[i].url]) {
			labelLayerMaps[timeList[i].url] = MapUtility.instance().addXyzLayer(timeList[i].url!, 0)
			labelLayerMaps[timeList[i].url].set('name', timeList[i].label)
		}

		if (currentTime.value === timeList[i].label && timeList[i].region === findActiveRegionKey) {
			labelLayerMaps[timeList[i].url].setVisible(true)
		} else {
			labelLayerMaps[timeList[i].url].setVisible(false)
		}

		if (timeList[i].region === findActiveRegionKey) {
			// 把数据存到拉帘对比的数组里, 并设置左右数据项
			swipe.options.push({
				label: timeList[i].label,
				value: timeList[i].label,
				layer: labelLayerMaps[timeList[i].url],
			})
		}
	}

	// ！！！！！！！！！！！！！！！！！！
	// 临时代码，等202410月数据完整之后删除
	if (currentTime.value === '2024年10月' && findActiveRegionKey === 'lishuizhen') {
		const find202402lishui = timeList.find(
			(e) => e.label === '2024年02月' && e.region === 'lishuizhen'
		)
		labelLayerMaps[find202402lishui.url].setVisible(true)
	}

	if (swipe.options.length > 1) {
		swipe.setLeftValue(swipe.options[swipe.options.length - 2].label)
		swipe.setRightValue(swipe.options[swipe.options.length - 1].label)
	}
}

/**
 * 拉帘对比
 */
const checkBoxList = ref([
	{
		label: '拉帘对比',
		value: false,
	},
])
const changeCheckBox = (item) => {
	if (options.value.length <= 1) {
		window.$message.warning('拉帘对比要求至少两期影像数据')
		return
	}
	item.value = !item.value
	swipe.setShow(item.value)
	loadImages()

	if (item.value) {
		eventbus.$emit('swipe')
	} else {
		eventbus.$emit('removeSwipe')
	}
}

onMounted(() => {
	eventbus.$on('loadTimeListImages', () => {
		loadImages()
		if (options.value.length > 0) {
			changeDate(options.value[0].value)
		}
	})
})

onBeforeUnmount(() => {
	eventbus.$off('loadTimeListImages')
})

const scenes = [
	// { name: '场景1(福西村水域)', key: 'fuxi' },
	// { name: '场景2(建星村水域)', key: 'jianxing' },
	// { name: '罗村四友塘', key: 'siyou' },
	// { name: '环职院月牙湖', key: 'siyou' },
]
const goScene = (key: string) => {
	console.log(key)
	MapUtility.instance().zoomToJsonLayersByName(key)
}
</script>

<style lang="scss" scoped>
.tool-bar {
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 140px;

	position: absolute;
	top: 110px;
	left: 15px;
	// width: 105px;
	height: calc(100% - 160px);
	overflow-y: auto;
	// overflow-x: visible;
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
		transform: scale(0.9);
	}
}
.tool-bar-item {
	margin-bottom: 13px;
	width: 105px;
	.function-box {
		background-image: url(@/assets/images/atmosphereParams.png);
		:deep(.content) {
			padding-top: 0px;
			button {
				background: none;
				margin-bottom: 10px;
				font-size: 12px;
				// 文字阴影
				text-shadow: 0px 0px 2px #000;
			}
		}
	}
}
.button {
	height: 28px !important;
	padding: 0 !important;
	width: 100px !important;
	margin-bottom: 0 !important;
}
.shadeLayers {
	height: 128px;
	width: 112px;
	border-radius: 12px !important;
	overflow: hidden;
	.function-box {
		.button {
			width: auto !important;
		}
		.active {
			color: #00e6ff;
		}
	}
}

.monitor-time,
.image-time {
	.function-box {
		padding-left: 0px;
		padding-right: 0px;
	}
	.text {
		// 文字超出不换行，用省略号
		text-align: center;
		white-space: nowrap;
		overflow: hidden;
		// text-overflow: ellipsis;
	}
	.button {
		padding: 0 !important;
		width: 100px !important;
		margin-bottom: 0 !important;
	}
	.active {
		color: #00e6ff;
	}
}

.monitor-time {
	width: 112px;
	:deep(.content) {
		min-height: 66px !important;
		max-height: 138px !important;
		overflow-y: auto;
		/* 隐藏滚动条 */
		scrollbar-width: none;
		.button {
			width: auto !important;
		}
		&::-webkit-scrollbar {
			display: none;
		}
	}
}

.image-time {
	:deep(.content) {
		min-height: 98px !important;
		max-height: min(calc(100vh - 560px), 200px) !important;
		overflow-y: auto;
		/* 隐藏滚动条 */
		scrollbar-width: none;
		&::-webkit-scrollbar {
			display: none;
		}
	}
}

.swipe-wrapper {
	height: 48px;
	padding-top: 5px;
	font-size: 12px;
	.swipe {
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
}
</style>
