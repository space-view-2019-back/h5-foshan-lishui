<template>
	<CommonHeader />

	<div class="home-body">
		<div class="home-body-left">
			<div class="title">查询条件</div>
			<div class="date-time">
				<span>区域：</span>
				<n-select v-model:value="currentRegion" :options="regionOptions" />
			</div>
			<div class="date-time">
				<span>年份：</span>
				<n-select v-model:value="year" :options="yearOptions" @update:value="changeTime" />
			</div>
			<div class="date-time">
				<span>月份：</span>
				<n-select
					v-model:value="month"
					:options="monthOptions"
					@update:value="changeTime"
					clearable
				/>
			</div>
		</div>
		<div class="home-body-right">
			<n-button>遥感影像</n-button>

			<n-data-table
				:columns="columns1"
				:data="tableData1"
				:pagination="false"
				:style="{ height: tableHeight + 'px' }"
				flex-height
				striped
			/>
			<n-button>监测数据</n-button>
			<n-data-table
				:loading="loading"
				:columns="columns2"
				:data="data2"
				:style="{ height: tableHeight + 'px' }"
				flex-height
				striped
			/>
			<n-pagination
				v-model:page="page"
				v-model:page-size="pageSize"
				:page-count="pageCount"
				show-size-picker
				:page-sizes="pageSizes"
				@update:page="getData"
				@update:page-size="updatePageSize"
			/>
		</div>
	</div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { NButton, NSelect, NDataTable, NPagination } from 'naive-ui'
import CommonHeader from '@/components/CommonHeader.vue'
import * as XLSX from 'xlsx'
import { monitorDataList } from '@/api/waterEnv/index'

const tableHeight = ref(0)
onMounted(() => {
	tableHeight.value = (document.body.clientHeight - 78 - 65 - 65 - 50) / 2
	console.log(tableHeight.value)
})

const currentRegion = ref('里水河流域')
const regionOptions = ref([
	{
		label: '里水河流域',
		value: '里水河流域',
	},
	{
		label: '罗村四友塘',
		value: '罗村四友塘',
	},
	{
		label: '环职院月牙湖',
		value: '环职院月牙湖',
	},
])

const year = ref('2024')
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

const columns1 = ref()
const data1 = ref([])

const tableData1 = computed(() => {
	let no = 0
	return data1.value.filter((item) => {
		const yearMatch = item.year == year.value
		const monthMatch = !month.value || item.month == month.value
		if (yearMatch && monthMatch && item['区域'] == currentRegion.value) {
			no++
			item.no = no
			return true
		}
	})
})
onMounted(async () => {
	const excel1 = await readExcel('高分卫星影像.xlsx')
	const excel2 = await readExcel('多光谱卫星影像.xlsx')
	columns1.value = createColumns(excel1[0])
	data1.value = excel1.concat(excel2)
})

/**
 * 页码
 */
const page = ref(1)
const pageSize = ref(10)
const pageSizes = ref([10, 20, 30])
const pageCount = ref(0)

const columns2 = ref([
	{
		title: '序号',
		key: 'no',
		align: 'center',
	},
	{
		title: '浮标编号',
		key: 'buoyId',
		align: 'center',
	},
	{
		title: '监测时间',
		key: 'monitorTime',
		width: '180px',
		align: 'center',
	},
	{
		title: '经度',
		key: 'longitude',
		align: 'center',
	},
	{
		title: '纬度',
		key: 'latitude',
		align: 'center',
	},
	{
		title: '温度',
		key: 'temperature',
		align: 'center',
	},
	{
		title: '溶解氧',
		key: 'dissolvedOxygen',
		align: 'center',
	},
	{
		title: '酸碱度',
		key: 'ph',
		align: 'center',
	},
	{
		title: '浊度',
		key: 'turbidity',
		align: 'center',
	},
	{
		title: '氨氮',
		key: 'ammoniaNitrogen',
		align: 'center',
	},
	{
		title: 'COD',
		key: 'cod',
		align: 'center',
	},
	{
		title: '叶绿素a',
		key: 'chlorophyll',
		align: 'center',
	},
	{
		title: 'cod内置浊度',
		key: 'turbidityCod',
		align: 'center',
	},
])
const data2 = ref([])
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
			data2.value = res.data.info.records
		}
	} finally {
		loading.value = false
	}
}
onMounted(() => {
	getData()
})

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
.home-body {
	height: calc(100vh - 78px);
	display: flex;

	.home-body-left {
		height: 100%;
		width: 230px;
		.title {
			padding: 6px 0;
			text-align: center;
			color: #fff;
			font-size: 18px;
			background-color: #4874cb;
			margin-top: 16px;
			margin-bottom: 12px;
		}
		.date-time {
			display: flex;
			align-items: center;
			justify-content: center;
			height: 64px;
			.n-select {
				width: 140px;
				margin: 0 14px;
				background: none !important;
				border: 1px solid #adbee0 !important;
			}
		}
	}
	.home-body-right {
		flex: 1;
		height: 100%;
		margin: 0 32px;

		.n-button {
			color: #4874cb !important;
			background-color: transparent !important;
			border-radius: 8px;
			margin: 16px 0;
			padding: 6px 56px;
		}
		:deep(.n-data-table-th) {
			color: #fff !important;
			background-color: #4874cb !important;
		}
		.n-pagination {
			margin-top: 12px;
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
