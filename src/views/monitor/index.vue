<template>
	<CommonHeader />

	<div class="home-body">
		<div class="home-body-left">
			<div class="title">区域</div>
			<div
				class="item"
				:class="{ '--active-region': currentRegion === item.name }"
				v-for="item in regions"
				:key="item.name"
				@click="changeRegion(item)"
			>
				{{ item.name }}
			</div>
		</div>
		<div class="home-body-right">
			<div class="buttons">
				<n-button
					:class="{ '--active': currentBtn === item.name }"
					v-for="(item, index) in btns"
					:key="item.name"
					@click="changeBtn(item.name)"
					>{{ item.name }}</n-button
				>
			</div>
			<div class="date-time">
				<span>年份：</span>
				<n-select v-model:value="year" :options="yearOptions" @update:value="changeTime" />
				<span>月份：</span>
				<n-select
					v-model:value="month"
					@update:value="changeTime"
					:options="monthOptions"
					clearable
				/>
			</div>
			<div class="table-container">
				<n-data-table
					:loading="loading"
					v-if="currentBtn === '浮标监测数据'"
					flex-height
					align="center"
					:columns="fubiaoColumns"
					:data="asyncTableData"
					:style="{ height: `${height - 32}px` }"
					striped
				/>
				<n-pagination
					v-if="currentBtn === '浮标监测数据'"
					v-model:page="page"
					v-model:page-size="pageSize"
					:page-count="pageCount"
					show-size-picker
					:page-sizes="pageSizes"
					@update:page="getData"
					@update:page-size="updatePageSize"
				/>
				<n-data-table
					v-else
					flex-height
					align="center"
					:columns="columns"
					:data="tableData"
					:style="{ height: `${height}px` }"
					striped
				/>
			</div>
		</div>
	</div>
</template>

<script setup>
import { ref, onMounted, onBeforeMount, computed, watchEffect, watch } from 'vue'
import { NButton, NSelect, NDataTable, NPagination } from 'naive-ui'
import CommonHeader from '@/components/CommonHeader.vue'
import { monitorDataList } from '@/api/waterEnv/index'
import * as XLSX from 'xlsx'
import { lishuiFubiaoColumns } from './hooks/index'

const currentBtn = ref('高分卫星影像')
const btns = ref([
	{
		name: '高分卫星影像',
	},
	{
		name: '多光谱卫星影像',
	},
	{
		name: '无人机航拍影像',
	},
	{
		name: '浮标监测数据',
	},
	{
		name: '物化检测数据',
	},
])
const changeBtn = (name) => {
	currentBtn.value = name
}

const currentRegion = ref('里水河流域')
const regions = ref([
	{
		name: '里水河流域',
	},
	{
		name: '罗村四友塘',
	},
	{
		name: '环职院月牙湖',
	},
])

const changeRegion = (item) => {
	currentRegion.value = item.name
}

const year = ref('2024')
onBeforeMount(() => {
	year.value = '2024'
})
const yearOptions = ref([
	{
		label: '2023',
		value: '2023',
	},
	{
		label: '2024',
		value: '2024',
	},
])

const month = ref('')
const monthOptions = ref(
	Array.from({ length: 12 }, (_, i) => ({
		label: `${i + 1}月`,
		value: `${i + 1}`,
	}))
)

const columns = ref([])
const tableData = computed(() => {
	if (currentBtn.value === '高分卫星影像') {
		columns.value = highImageColumns.value
		return filterData(highImageList.value)
	} else if (currentBtn.value === '物化检测数据') {
		columns.value = physicalChemicalColumns.value
		return filterData(physicalChemicalList.value)
	} else if (currentBtn.value === '多光谱卫星影像') {
		columns.value = multispectralColumns.value
		return filterData(multispectralList.value)
	} else if (currentBtn.value === '无人机航拍影像') {
		columns.value = uavColumns.value
		return filterData(uavList.value)
	}

	function filterData(data) {
		let no = 0
		return data.filter((item) => {
			const yearMatch = item.year == year.value
			const monthMatch = !month.value || item.month == month.value
			if (yearMatch && monthMatch && item['区域'] == currentRegion.value) {
				no++
				item.no = no
				return true
			}
		})
	}
})

/**
 * 里水河浮标
 */
const asyncTableData = ref([])
const fubiaoColumns = lishuiFubiaoColumns()
onMounted(() => {
	getData()
})
const loading = ref(false)
const getData = async () => {
	loading.value = true
	try {
		let startTime = `${year.value}-01-01 00:00:00`
		let endTime = `${year.value}-12-31 23:59:59`
		if (month.value) {
			const monthStr = month.value.padStart(2, '0')
			startTime = `${year.value}-${monthStr}-01 00:00:00`
			endTime = `${year.value}-${monthStr}-31 23:59:59`
		}
		const query = {
			current: page.value,
			size: pageSize.value,
			startTime,
			endTime,
		}
		const res = await monitorDataList(query)
		if (res.data.success) {
			pageCount.value = res.data.info.pages
			res.data.info.records.forEach((e, index) => {
				e.no = index + 1
			})
			asyncTableData.value = res.data.info.records
		}
	} finally {
		loading.value = false
	}
}

const updatePageSize = async () => {
	page.value = 1
	await getData()
}

/**
 * 修改时间
 */
const changeTime = async () => {
	page.value = 1
	await getData()
}

/**
 * 页码
 */
const page = ref(1)
const pageSize = ref(10)
const pageSizes = ref([10, 20, 30])
const pageCount = ref(0)

const height = ref(200)
onMounted(() => {
	const container = document.querySelector('.table-container')
	height.value = container.clientHeight - 12
})

/**
 * 生成列
 */
const createColumns = (item) => {
	const column = [
		{
			title: '序号',
			key: 'no',
			align: 'center',
			width: 80,
		},
	]
	Object.keys(item || {}).map((key, index) => {
		if (key !== 'year' && key !== 'month') {
			column.push({
				title: key,
				key: key,
				align: 'center',
				ellipsis: {
					tooltip: true,
				},
			})
		}
	})
	return column
}

/**
 * 1.高分影像数据
 */
const highImageList = ref([])
const highImageColumns = ref([])
onMounted(async () => {
	const data = await readExcel('高分卫星影像.xlsx')
	highImageColumns.value = createColumns(data[0])
	console.log(highImageColumns.value)
	console.log(data)
	highImageList.value = data
})

/**
 * 2.多光谱卫星影像
 */
const multispectralList = ref([])
const multispectralColumns = ref([])
onMounted(async () => {
	const data = await readExcel('多光谱卫星影像.xlsx')
	multispectralColumns.value = createColumns(data[0])
	multispectralList.value = data
})
/**
 * 3.无人机航拍影像
 */
const uavList = ref([])
const uavColumns = ref([])
onMounted(async () => {
	const data = await readExcel('无人机航拍影像.xlsx')
	uavColumns.value = createColumns(data[0])
	uavList.value = data
})

/**
 * 5.物化检测数据
 */
const physicalChemicalList = ref([])
const physicalChemicalColumns = ref([])
onMounted(async () => {
	const data = await readExcel('物化检测数据.xlsx')
	physicalChemicalColumns.value = createColumns(data[0])
	physicalChemicalList.value = data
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
</script>

<style scoped lang="scss">
.home-header {
	height: 78px;
	padding: 12px 24px;
	display: flex;
	align-items: center;
	color: #fff;
	background-color: #4874cb;
	.home-header-title {
		font-size: 18px;
		margin-right: auto;
		letter-spacing: 2px;
	}
	.item {
		display: flex;
		align-items: center;
		margin: 0 16px;
		cursor: pointer;
	}
}
.home-body {
	height: calc(100vh - 78px);
	display: flex;

	.home-body-left {
		height: 100%;
		width: 220px;
		.title {
			padding: 6px 0;
			text-align: center;
			color: #fff;
			font-size: 18px;
			background-color: #4874cb;
			margin-top: 16px;
			margin-bottom: 12px;
		}
		.item {
			text-align: center;
			font-size: 16px;
			font-weight: 600;
			padding: 4px 0;
			cursor: pointer;
			&:hover {
				color: #4874cb;
			}
		}
		.--active-region {
			color: #4874cb !important;
		}
	}
	.home-body-right {
		flex: 1;
		height: 100%;
		margin: 0 32px;

		.buttons {
			height: 48px;
			display: flex;
			align-items: center;
			margin-top: 12px;
			gap: 32px;
			.n-button {
				color: #4874cb;
				background-color: transparent;
				border-radius: 8px;
				&:hover {
					color: #fff !important;
					background-color: #4874cb !important;
				}
			}
			.--active.n-button {
				color: #fff !important;
				background-color: #4874cb !important;
			}
		}
		.date-time {
			display: flex;
			align-items: center;
			height: 64px;
			.n-select {
				width: 100px;
				margin: 0 14px;
				background: none !important;
				border: 1px solid #adbee0 !important;
				:deep(.n-base-selection-input__content) {
					color: #333639 !important;
				}
			}
		}
		.table-container {
			height: calc(100% - 140px);
			:deep(.n-data-table-th) {
				color: #fff !important;
				background-color: #4874cb !important;
			}
		}
		.n-pagination {
			margin-top: 10px;
			justify-content: flex-end;
		}
	}
}
</style>

<style lang="scss">
.n-base-select-menu {
	background-color: #fff !important;
}

.n-base-select-option {
	&:hover {
		&::before {
			background-color: #f3f3f5 !important;
		}
	}
}

.n-base-select-option--pending {
	&::before {
		background-color: #f3f3f5 !important;
	}
}
</style>
