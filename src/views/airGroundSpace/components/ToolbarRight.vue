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
						<div class="btn" :class="{ prohibit: exportLoading }">
							<div @click="updatePosition">实时定位</div>
						</div>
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
					:data="filterBuoyData"
					:current="BuoyListCurrent"
					:total="filterBuoyListTotal"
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
import exportUtil from '@/utils/exportUtil'
import * as XLSX from 'xlsx'

const store = MapLayersStore()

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

const updatePosition = async () => {
	if (filterBuoyData.value.length === 0) {
		return
	}
	const target = filterBuoyData.value[0]
	if (!target.longitude || !target.latitude) {
		return
	}
	const newPosition = [target.longitude, target.latitude]
	const buoyId = store.buoyId
	const _buoyMaps = JSON.parse(JSON.stringify(buoyMaps))
	_buoyMaps[buoyId].position = newPosition
	MapUtility.instance().removeLayersByName('fubiao')
	const fubiaoLayer = await MapUtility.instance().addFubiao(_buoyMaps)
	fubiaoLayer.setVisible(true)
	store.setPointLayer('fubiao', fubiaoLayer)
	window.$message.success('定位成功')
	// 地图跳转到newPosition
	// 地图跳转到newPosition
	MapUtility.instance().MapControl?.getView().animate({
		center: newPosition, // newPosition 如 [经度, 纬度]
		duration: 1000, // 可选：动画持续时间（毫秒）
	})
}

const isWaterBuoyModal = ref<boolean>(false)

watch(
	() => isWaterBuoyModal.value,
	async (val) => {
		if (!val) {
			// MapUtility.instance().removeLayersByName('fubiao')
			// const fubiaoLayer = await MapUtility.instance().addFubiao(buoyMaps)
			// fubiaoLayer.setVisible(true)
			// store.setPointLayer('fubiao', fubiaoLayer)
		}
	}
)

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
		// await changeDeformationLayer(node)
	} else if (node.key === 'pingzhou') {
		if (!node.layer) return
		node.active = !node.active
		node.layer.setVisible(node.active)
		if (node.active) {
			MapUtility.instance().zoomToPoints([[113.198202, 23.01581]])
		}
	} else if (node.key === 'fubiao') {
		if (!node.layer) return
		node.active = !node.active
		node.layer.setVisible(node.active)
		if (node.active) {
			MapUtility.instance().zoomToPoints([
				[113.12434838011009, 23.212055663484477],
				[113.1266014356826, 23.21197373954191],
			])
		}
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
const tableLoading = ref(false)
// 修改时间
const waterModalDefaultTime = ref<any>([
	new Date(plusDay(format(Date.now(), 'YYYY-MM-DD HH:mm:ss'), -10)),
	new Date(format(Date.now(), 'YYYY-MM-DD HH:mm:ss')),
])

const BuoyData = ref<any>([])
const BuoyListCurrent = ref(1)
const BuoyListTotal = ref(0)
const Buoy3ListTotal = ref(0)
onMounted(async () => {
	Bus.$on('showWaterBuoyModal', async (type: 'fubiao01' | 'fubiao02' | 'fubiao03') => {
		isWaterBuoyModal.value = true
		if (type == 'fubiao01' || type == 'fubiao02') {
			BuoyListCurrent.value = 1
			await getData()
		} else {
			// 读取本地excel数据
			await getExcelData()
		}
	})
})

const filterBuoyListTotal = computed(() => {
	if (store.buoyId == '01' || store.buoyId == '02') {
		return BuoyListTotal.value
	}
	return Buoy3ListTotal.value
})

const fubiaoTime = ref<any>([
	moment(Date.now()).subtract(10, 'days').format('YYYY-MM-DD HH:mm:ss'),
	moment(Date.now()).format('YYYY-MM-DD HH:mm:ss'),
])

const change1 = (time: string[]) => {
	fubiaoTime.value = time
	BuoyListCurrent.value = 1
	if (store.buoyId == '01' || store.buoyId == '02') {
		getData()
	}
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
			BuoyListTotal.value = res.data.info.total
		}
		tableLoading.value = false
	} catch (error) {
		tableLoading.value = false
	}
}

const getExcelData = async () => {
	const excel = await readExcel('buoy03_water_quality.xlsx')
	if (excel.length > 0) {
		BuoyData.value = excel.map((e: any) => {
			return {
				buoyId: e.浮标编号_buoyId,
				monitorTime: e.监测时间_monitorTime,
				longitude: e.经度_longitude,
				latitude: e.纬度_latitude,
				temperature: e.温度_temperature,
				dissolvedOxygen: e.溶解氧_dissolvedOxygen,
				ph: e.酸碱度_ph,
				turbidity: e.浊度_turbidity,
				ammoniaNitrogen: e.氨氮_ammoniaNitrogen,
				cod: e.COD_cod,
				chlorophyll: e.叶绿素a_chlorophyll,
				turbidityCod: e.cod内置浊度_turbidityCod,
			}
		})
	}
}

/**
 * 根据时间过滤数据
 */
const filterBuoyData = computed(() => {
	if (store.buoyId == '01' || store.buoyId == '02') {
		return BuoyData.value
	}
	const data = BuoyData.value.filter((e) => {
		return moment(e.monitorTime).isBetween(fubiaoTime.value[0], fubiaoTime.value[1])
	})
	Buoy3ListTotal.value = data.length
	// 分页
	const start = (BuoyListCurrent.value - 1) * 10
	const end = start + 10
	return data.slice(start, end)
})

Bus.$on('WaterBuoyPageChange', (page: number) => {
	BuoyListCurrent.value = page
	if (store.buoyId == '01' || store.buoyId == '02') {
		getData()
	}
})

/**
 * 读取excel文件数据
 */
const readExcel = async (fileName) => {
	// 读取 Excel 文件
	const response = await fetch(`${fileName}?t=${Date.now()}`) // 访问 public 文件夹中的文件
	const data = await response.arrayBuffer() // 以 ArrayBuffer 读取文件
	const workbook = XLSX.read(data) // 解析文件

	// 假设我们只处理第一个工作表
	const firstSheetName = workbook.SheetNames[0]
	const worksheet = workbook.Sheets[firstSheetName]

	// 转换工作表为 JSON
	return XLSX.utils.sheet_to_json(worksheet) || []
}

// 导出excel
let exportTimer: any = ''
const exportLoading = ref(false)
const BuoyExcel = async () => {
	if (store.buoyId == '01' || store.buoyId == '02') {
		const query = ref({
			buoyId: store.buoyId,
			startTime: fubiaoTime.value[0],
			endTime: fubiaoTime.value[1],
		})
		const promise = await monitorDataListExcel(query.value)
		exportUtil.exportExcel(promise.data, promise)
	} else {
		BuoyExcel2()
	}

	// clearTimeout(exportTimer)
	// exportTimer = setTimeout(async () => {
	// 	exportLoading.value = true
	// 	exportExcelFront('BuoyIndexTable', '浮标数据', () => {
	// 		setTimeout(() => {
	// 			exportLoading.value = false
	// 		}, 1000)
	// 	})
	// })
}

/**
 * 导出BuoyData.value到txt
 */
const BuoyExcel2 = () => {
	if (!BuoyData.value || BuoyData.value.length === 0) {
		return
	}

	// 构建文件内容
	let fileContent =
		'浮标编号 监测时间 经度 纬度 温度 溶解氧 酸碱度 浊度 氨氮 COD 叶绿素a cod内置浊度\n'

	BuoyData.value.forEach((item) => {
		fileContent += `${item.buoyId} ${item.monitorTime} ${item.longitude} ${item.latitude} ${item.temperature} ${item.dissolvedOxygen} ${item.ph} ${item.turbidity} ${item.ammoniaNitrogen} ${item.cod} ${item.chlorophyll} ${item.turbidityCod}\n`
	})

	// 创建 Blob 对象
	const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' })

	// 创建下载链接
	const url = URL.createObjectURL(blob)
	const link = document.createElement('a')
	link.href = url

	// 设置文件名，使用会议记录的文件名或默认名称
	const fileName = '浮标监测站03.txt'
	link.download = fileName

	// 触发下载
	document.body.appendChild(link)
	link.click()

	// 清理
	document.body.removeChild(link)
	URL.revokeObjectURL(url)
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
	height: 96px;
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
