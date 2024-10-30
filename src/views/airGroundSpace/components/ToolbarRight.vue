<template>
	<div class="tool-bar">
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
		<div class="legend tool-bar-item">
			<FunctionBox align="center">
				<Button
					v-for="node in store.legendOptions"
					:active="node.active"
					:key="node.label"
					@click="changeLegend(node)"
					>{{ node.label }}</Button
				>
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
		<!-- 水质浮标数据弹窗 -->
		<NModal
			v-model:show="isWaterBuoyModal"
			class="parameter-index water-monitor"
			preset="card"
			size="huge"
			:bordered="false"
			style="width: 74.625rem"
		>
			<template #header>
				<div class="title">
					<div class="mack">
						<img src="@/assets/images/mack.png" alt="" />
					</div>
					<div class="content">
						<div class="title">浮标监测站{{ store.buoyId }}</div>
						<div class="select date btn">
							<SelectDate
								type="datetimerange"
								format="yyyy-MM-DD HH:mm:ss"
								:show-close="false"
								:value="fubiaoTime"
								text-align="left"
								@change="change1"
							/>
						</div>
						<div class="btn" :class="{ prohibit: exportLoading }">
							<div @click="BuoyExcel">
								{{ exportLoading ? '正在导出...' : '导出' }}
							</div>
						</div>
					</div>
				</div>
			</template>

			<NCard>
				<BuoyDataTable
					:loading="tableLoading"
					:data="BuoyData"
					:current="BuoyListCurrent"
					:total="BuoyListTotal"
				/>
			</NCard>
		</NModal>

		<!-- 水质监测站数据弹窗 -->
		<NModal
			v-model:show="showWaterMonitoringModal"
			class="parameter-index water-monitor"
			preset="card"
			size="huge"
			:bordered="false"
			style="width: 74.625rem"
		>
			<template #header>
				<div class="title">
					<div class="mack">
						<img src="@/assets/images/mack.png" alt="" />
					</div>
					<div class="content">
						<div class="title">水质监测点</div>
						<div class="btn type">
							<Select :options="systemSelectOptions" @change="setParameterIndexDataType" :value="1">
								<span class="text">{{ systemSelectOptions[0].label }}</span>
							</Select>
						</div>
						<div class="select date btn">
							<SelectDate
								type="datetimerange"
								format="yyyy-MM-DD HH:mm:ss"
								@change="change2"
								:show-close="false"
								:value="dateTime"
								text-align="left"
							/>
						</div>
						<div class="btn" :class="{ prohibit: exportLoading2 }">
							<div @click="excel">
								{{ exportLoading2 ? '正在导出...' : '导出' }}
							</div>
						</div>
					</div>
				</div>
			</template>

			<NCard>
				<WaterMonitoringStation :dateTime="dateTime" :stationId="stationId" />
			</NCard>
		</NModal>
	</div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount, toRaw, watch, onUnmounted } from 'vue'
import Button from '@/components/Button.vue'
import FunctionBox from '@/components/FunctionBox.vue'
import { MapLayersStore } from '@/store/modules/MapLayers'
import Select from '@/components/Select.vue'
import SystemCheckBox from '@/components/SystemCheckBox.vue'
import { buoyDataList, monitorDataList, monitorDataListExcel } from '@/api/waterEnv/index'
import MapUtility from '@/utils/MapUtility'
import markerIconUrl2 from '@/assets/imagesWater/marker.png'
import threadUtil from '@/utils/threadUtil'
import Bus from '@/utils/eventbus'
import { appendPoints } from '../hooks/const'
import { NModal, NCard } from 'naive-ui'
import { plusDay, format } from '@/utils/Date'
import BuoyDataTable from './BuoyData.vue'
import WaterMonitoringStation from './WaterMonitoringStation.vue'
import SelectDate from '@/components/selectDate.vue'
import { exportExcelFront } from '@/utils/index'
import moment from 'moment'

const store = MapLayersStore()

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

const waterLayers = computed(() => {
	return store.waterLayersMap[store.defaultWaterTime]
})

const switchLayer = (node: LayerNode) => {
	store.switchLayer(node)
}

// 控制checkbox的显示

const showCheckBox = async (node: LayerNode) => {
	if (node.key === 'buoyData') {
		// await changebuoyLayer(node)
	} else if (node.key === 'monitor') {
		// 河涌监测站
		await changeMonitorLayer(node)
	} else if (node.key === 'ps_hb1') {
		await changeDeformationLayer(node)
	} else if (node.key === 'pingzhou') {
		if (!node.layer) return
		node.active = !node.active
		node.layer.setVisible(node.active)
	} else if (node.key === 'fubiao') {
		if (!node.layer) return
		node.active = !node.active
		node.layer.setVisible(node.active)
	}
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

/**
 * 切换图例
 */
const changeLegend = (node: ActiveNode) => {
	store.legendOptions.forEach((e) => {
		if (e.label === node.label) {
			e.active = true
		} else {
			e.active = false
		}
	})
}

/**
 * 浮标
 */
const isWaterBuoyModal = ref<boolean>(false)
const tableLoading = ref(false)
// 修改时间
const waterModalDefaultTime = ref<any>([
	new Date(plusDay(format(Date.now(), 'YYYY-MM-DD HH:mm:ss'), -10)),
	new Date(format(Date.now(), 'YYYY-MM-DD HH:mm:ss')),
])

const BuoyData = ref<any>([])
const BuoyListCurrent = ref(1)
const BuoyListTotal = ref(0)
onMounted(async () => {
	Bus.$on('showWaterBuoyModal', () => {
		isWaterBuoyModal.value = true
		BuoyListCurrent.value = 1
		getData()
	})
})

const fubiaoTime = ref<any>([
	moment(Date.now()).subtract(10, 'days').format('YYYY-MM-DD HH:mm:ss'),
	moment(Date.now()).format('YYYY-MM-DD HH:mm:ss'),
])

const change1 = (time: string[]) => {
	fubiaoTime.value = time
	BuoyListCurrent.value = 1
	getData()
}

const getData = async () => {
	try {
		tableLoading.value = true
		const query = ref({
			buoyId: store.buoyId,
			current: BuoyListCurrent.value,
			pages: 10,
			startTime: fubiaoTime.value[0],
			endTime: fubiaoTime.value[1],
		})
		const res = await monitorDataList(query.value)
		if (res.data.success) {
			BuoyData.value = res.data.info.records
			BuoyListTotal.value = info.total
		}
		tableLoading.value = false
	} catch (error) {
		tableLoading.value = false
	}
}

Bus.$on('WaterBuoyPageChange', (page: number) => {
	BuoyListCurrent.value = page
	getData()
})

// 导出excel
let exportTimer: any = ''
const exportLoading = ref(false)
const BuoyExcel = async () => {
	// const query = ref({
	// 	buoyId: store.buoyId,
	// 	current: BuoyListCurrent.value,
	// 	pages: 10,
	// 	startTime: fubiaoTime.value[0],
	// 	endTime: fubiaoTime.value[1],
	// })
	// await monitorDataListExcel(query.value)

	clearTimeout(exportTimer)
	exportTimer = setTimeout(async () => {
		exportLoading.value = true
		exportExcelFront('BuoyIndexTable', '浮标数据', () => {
			setTimeout(() => {
				exportLoading.value = false
			}, 1000)
		})
	})
}

/**
 * 平洲
 */
const stationId = ref<string>('')
const showWaterMonitoringModal = ref<boolean>(false)
const systemSelectOptions = ref<OptionType[]>([{ label: '微站', value: '1', id: '1' }])
const ParameterIndexDataType = ref<string>(systemSelectOptions.value[0].value)
const exportLoading2 = ref(false)
// const waterModalDefaultTime2 = ref<any>([
// 	new Date(plusDay(format(Date.now(), 'YYYY-MM-DD HH:mm:ss'), -10)),
// 	new Date(format(Date.now(), 'YYYY-MM-DD HH:mm:ss')),
// ])
// moment 获取10天前时间

const dateTime = ref<any>([
	moment(Date.now()).subtract(10, 'days').format('YYYY-MM-DD HH:mm:ss'),
	moment(Date.now()).format('YYYY-MM-DD HH:mm:ss'),
])

const change2 = (time: string[]) => {
	dateTime.value = time
}

const setParameterIndexDataType = (dataType: string) => {
	ParameterIndexDataType.value = systemSelectOptions.value.find(
		(item) => item.value === dataType
	)!.value
}

const excel = () => {
	Bus.$emit('WaterExportExcel')
}
onMounted(async () => {
	Bus.$on('showWaterMonitoringModal', (id: string) => {
		stationId.value = id
		showWaterMonitoringModal.value = true
	})
})

onUnmounted(() => {
	Bus.$off('showWaterBuoyModal')
	Bus.$off('WaterBuoyPageChange')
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
	height: 106px;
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

.legend {
	height: 96px;
}
.waterParams {
	height: 381px;
	margin-top: 2px;
}
</style>
