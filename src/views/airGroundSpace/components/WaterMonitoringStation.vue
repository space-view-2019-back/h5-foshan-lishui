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
				class="parameterIndexTable"
			>
				<vxe-column :width="50" title="序号" type="seq"></vxe-column>
				<vxe-column :minWidth="80" title="断面名称" field="stationName"></vxe-column>
				<vxe-column :minWidth="120" title="监测时间" field="waterTime"></vxe-column>
				<vxe-column :minWidth="60" title="水质类别" field="level"></vxe-column>
				<vxe-column :minWidth="80" title="水温" field="sw">
					<template #header>
						<div style="line-height: 20px">
							<div>水温</div>
							<div>(°C)</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" title="pH" field="ph">
					<template #header>
						<div style="line-height: 20px">
							<div>pH</div>
							<div>(无量纲)</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" title="溶解氧 " field="dom">
					<template #header>
						<div style="line-height: 20px">
							<div>溶解氧</div>
							<div>(mg/L)</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" title="电导率" field="ddl">
					<template #header>
						<div style="line-height: 20px">
							<div>电导率</div>
							<div>(uS/cm)</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" title="浊度" field="turb">
					<template #header>
						<div style="line-height: 20px">
							<div>浊度</div>
							<div>(NTU)</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" title="高猛酸盐指数" field="codmn">
					<template #header>
						<div style="line-height: 20px">
							<div>高猛酸盐指数</div>
							<div>(mg/L)</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" title="氨氮" field="nh3n">
					<template #header>
						<div style="line-height: 20px">
							<div>氨氮</div>
							<div>(mg/L)</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" title="总磷" field="tp">
					<template #header>
						<div style="line-height: 20px">
							<div>总磷</div>
							<div>(mg/L)</div>
						</div>
					</template></vxe-column
				>
				<vxe-column :minWidth="80" title="总氮" field="tn">
					<template #header>
						<div style="line-height: 20px">
							<div>总氮</div>
							<div>(mg/L)</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" title="叶绿素" field="chla">
					<template #header>
						<div style="line-height: 20px">
							<div>叶绿素 α</div>
							<div>(mg/L)</div>
						</div>
					</template>
				</vxe-column>
				<vxe-column :minWidth="80" title="藻密度" field="zmd">
					<template #header>
						<div style="line-height: 20px">
							<div>藻密度</div>
							<div>(cells/L)</div>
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
import { reactive, onMounted, ref, Ref, defineProps, watch, onUnmounted } from 'vue'
import { NModal, NCard, NPagination } from 'naive-ui'
import { geWaterDataList, getListExcellistExcel } from '@/api/waterEnv/index'
import { waterStore } from '@/store/modules/water'
import Bus from '@/utils/eventbus'
import { exportExcel } from '@/utils/index'

type PropsType = {
	dateTime: string[]
	// defaultsTime: Date[]
	stationId: string
}

const props = defineProps<PropsType>()
const water = waterStore()

const tableData = ref<any[]>()
const loading = ref<boolean>(false)
onMounted(async () => {
	getDataList()
	Bus.$on('WaterExportExcel', excel)
})

const page = ref(1)
const PageTotal = ref(10)
watch([() => page.value], () => {
	getDataList()
})
watch([() => props.dateTime], () => {
	page.value = 1
	getDataList()
})

let exportTimer: any = ''
const excel = async () => {
	clearTimeout(exportTimer)
	timer = setTimeout(async () => {
		water.setExportLoading(true)
		const [startTime, endTime] = props.dateTime
		const query = {
			endTime,
			startTime,
			stationId: props.stationId,
			current: page.value,
			size: 10,
		}

		const res = await getListExcellistExcel(query)
		exportExcel(res.data, res, () => {
			setTimeout(() => {
				water.setExportLoading(false)
			}, 1000)
		})
	})
}

let timer: any = ''
const getDataList = () => {
	clearTimeout(timer)
	timer = setTimeout(async () => {
		loading.value = true
		const [startTime, endTime] = props.dateTime
		const query = {
			endTime,
			startTime,
			stationId: props.stationId,
			current: page.value,
			size: 10,
		}

		const res = await geWaterDataList(query)
		const { success, info } = res.data
		if (success) {
			tableData.value = info.records
			PageTotal.value = info.total
		}
		loading.value = false
	}, 100)
}

onUnmounted(() => {
	Bus.$off('WaterExportExcel')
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
