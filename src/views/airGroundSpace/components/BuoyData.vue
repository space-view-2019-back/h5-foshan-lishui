<template>
	<div class="box">
		<div class="table">
			<vxe-table
				border
				stripe
				:height="400"
				align="center"
				:loading="loading"
				:columnConfig="{ resizable: true }"
				:rowConfig="{ isHover: true }"
				:data="tableData"
				show-header-overflow
				show-overflow
				class="BuoyIndexTable"
			>
				<vxe-column :width="50" title="序号" type="seq"></vxe-column>
				<vxe-column :width="160" title="监测时间" field="locationTimestamp"></vxe-column>
				<vxe-column :width="100" title="经度" field="longitude"></vxe-column>
				<vxe-column :width="100" title="纬度" field="latitude"></vxe-column>

				<vxe-column :minWidth="80" field="internalHumidity">
					<template #header>
						<div style="line-height: 20px">
							<div>COD</div>
							<div>mg/L</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" field="surfaceWaterTemperature">
					<template #header>
						<div style="line-height: 20px">
							<div>水温</div>
							<div>°C</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" field="atmosphericTemperature">
					<template #header>
						<div style="line-height: 20px">
							<div>大气温度</div>
							<div>°C</div>
						</div>
					</template>
				</vxe-column>

				<vxe-column :minWidth="80" field="atmosphericHumidity">
					<template #header>
						<div style="line-height: 20px">
							<div>大气湿度</div>
							<div>%</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" field="atmosphericPressure">
					<template #header>
						<div style="line-height: 20px">
							<div>大气压力</div>
							<div>MPa</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" field="windSpeed">
					<template #header>
						<div style="line-height: 20px">
							<div>风速</div>
							<div>m/s</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" field="windDirection">
					<template #header>
						<div style="line-height: 20px">
							<div>风向</div>
							<div>°</div>
						</div>
					</template>
				</vxe-column>
			</vxe-table>
		</div>

		<div class="pagination">
			<NPagination
				v-model:page="page"
				:page-count="Math.ceil(PageTotal / 10)"
				size="medium"
				show-quick-jumper
			>
				<template #prev> 上一页 </template>
				<template #next> 下一页 </template>
				<template #goto> 跳转到 </template>
				<template #suffix> 共 {{ Math.ceil(PageTotal / 10) }} 页 </template>
			</NPagination>
		</div>
	</div>
</template>

<script setup lang="ts">
import { onMounted, ref, defineProps, watch, onUnmounted } from 'vue'
import { NPagination } from 'naive-ui'
import { waterStore } from '@/store/modules/water'
import Bus from '@/utils/eventbus'
import { exportExcel, exportExcelFront } from '@/utils/index'

type PropsType = {
	data: {
		atmHeat: number
		atmHum: number
		pressure: number
		waterHeat: number
		windDirection: number
		windSpeed: number
	}
	current: number
	total: number
	loading: boolean
}

const props = defineProps<PropsType>()
const water = waterStore()

const tableData = ref<any[]>([props.data])
// const loading = ref<boolean>(false)

watch([() => props.data], async () => {
	tableData.value = props.data
	PageTotal.value = props.total
})
onMounted(async () => {
	Bus.$on('WaterBuoyExportExcel', excel)
})

const page = ref(props.current)
const PageTotal = ref(props.total)
watch([() => page.value], async () => {
	Bus.$emit('WaterBuoyPageChange', page.value)
})

/**
 * 导出excel
 */
let exportTimer: any = ''
const excel = async () => {
	clearTimeout(exportTimer)
	exportTimer = setTimeout(async () => {
		water.setExportLoading(true)
		exportExcelFront('BuoyIndexTable', '浮标数据', () => {
			setTimeout(() => {
				water.setExportLoading(false)
			}, 1000)
		})
	})
}

onUnmounted(() => {
	Bus.$off('WaterBuoyExportExcel')
})
</script>

<style lang="scss" scoped>
.box {
	background-color: #0b1d3a;
	::v-deep(.pagination) {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		padding-right: 20px;
		height: 50px;
		.n-pagination-item,
		.n-pagination-suffix,
		.n-pagination-quick-jumper {
			color: #fff;
		}
		.n-base-selection-input__content {
			color: #fff;
		}
		.n-input__border {
			border: 1px solid #fff !important;
		}
		.n-pagination-item--disabled {
			background-color: transparent !important;
		}
		.n-pagination-item--active {
			border: 1px solid #5b8fad;
		}
	}
}
</style>
