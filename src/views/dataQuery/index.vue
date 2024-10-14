<template>
	<CommonHeader />

	<div class="home-body">
		<div class="home-body-left">
			<div class="title">查询条件</div>
			<div class="date-time">
				<span>时间：</span>
				<n-select v-model:value="year" :options="yearOptions" />
			</div>
			<div class="date-time">
				<span>月份：</span>
				<n-select v-model:value="month" :options="monthOptions" clearable />
			</div>
		</div>
		<div class="home-body-right">
			<n-button>遥感影像</n-button>

			<n-data-table
				:columns="columns1"
				:data="tableData1"
				:pagination="false"
				:style="{ maxHeight: `40%` }"
				striped
			/>
			<n-button>监测数据</n-button>
			<n-data-table
				:columns="columns2"
				:data="tableData2"
				:pagination="false"
				:style="{ maxHeight: `40%` }"
				striped
			/>
		</div>
	</div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { NButton, NSelect, NDataTable } from 'naive-ui'
import CommonHeader from '@/components/CommonHeader.vue'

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

const columns1 = ref([
	{
		title: '序号',
		key: 'no',
		align: 'center',
	},
	{
		title: '卫星',
		key: 'satellite',
		align: 'center',
	},
	{
		title: '成像时间',
		key: 'time',
		align: 'center',
		width: '180px',
	},
	{
		title: '产品级别',
		key: 'level',
		align: 'center',
	},
	{
		title: '云量',
		key: 'level',
		align: 'center',
	},
	{
		title: '名称',
		key: 'name',
		align: 'center',
		width: '420px',
	},
	{
		title: '区域',
		key: 'region',
		align: 'center',
	},
])
const data1 = ref([
	{
		no: 1,
		satellite: '高分六号',
		time: '2024-09-15 10:59:58',
		level: 'L1A',
		cloud: '20%',
		name: 'GF6_PMS_E112.7_N23.1_20240915_L1A1420492802',
		region: '里水河流域',
	},
	{
		no: 2,
		satellite: '高分一号',
		time: '2024-09-01 11:05:22',
		level: 'L1A',
		cloud: '80%',
		name: 'GF1_PMS2_E113.1_N23.2_20240901_L1A13546819001',
		region: '里水河流域',
	},
	{
		no: 3,
		satellite: '高分二号',
		time: '2024-09-01 09:38:55',
		level: 'L1A',
		cloud: '30%',
		name: 'GF2_PMS1_E113.1_N23.2_20240901_L1A14074806001',
		region: '里水河流域',
	},
	{
		no: 4,
		satellite: '高分二号',
		time: '2024-09-01 09:38:52',
		level: 'L1A',
		cloud: '45%',
		name: 'GF2_PMS1_E113.2_N23.3_20240901_L1A14074805001',
		region: '里水河流域',
	},
])

const tableData1 = computed(() => {
	return data1.value.filter((item) => {
		const [yearValue, monthValue] = item.time.split('-').slice(0, 2)
		const yearMatch = yearValue === year.value
		const monthMatch = !month.value || monthValue === month.value
		if (yearMatch && monthMatch) {
			return true
		}
	})
})

const tableData2 = computed(() => {
	return data2.value.filter((item) => {
		const [yearValue, monthValue] = item.time.split('-').slice(0, 2)
		const yearMatch = yearValue === year.value
		const monthMatch = !month.value || monthValue === month.value
		if (yearMatch && monthMatch) {
			return true
		}
	})
})

const columns2 = ref([
	{
		title: '序号',
		key: 'no',
		align: 'center',
	},
	{
		title: '监测时间',
		key: 'time',
		align: 'center',
		width: '180px',
	},
	{
		title: '位置信息',
		key: 'location',
		align: 'center',
		width: '220px',
	},
	{
		title: '水质类型',
		key: 'type',
		align: 'center',
	},
	{
		title: '水温',
		key: 'temperature',
		align: 'center',
	},
	{
		title: 'PH',
		key: 'ph',
		align: 'center',
	},
	{
		title: '浊度',
		key: 'turbidity',
		align: 'center',
	},
	{
		title: 'COD',
		key: 'cod',
		align: 'center',
	},
	{
		title: '氨氮',
		key: 'ammonia',
		align: 'center',
	},
	{
		title: '总磷',
		key: 'totalPhosphorus',
		align: 'center',
	},
	{
		title: '总氮',
		key: 'totalNitrogen',
		align: 'center',
	},
	{
		title: '叶绿素a',
		key: 'chlorophyll',
		align: 'center',
	},
])
const data2 = ref([
	{
		no: 1,
		time: '2024-09-01 09:00:00',
		location: '113.026885E, 23.156866N',
		type: 'Ⅳ',
		temperature: 27.4,
		ph: 7.5,
		turbidity: 24.4,
		cod: 20.1,
		ammonia: 0.08,
		totalPhosphorus: 0.063,
		totalNitrogen: 1.81,
		chlorophyll: '-',
	},
	{
		no: 2,
		time: '2024-09-01 09:30:00',
		location: '113.026885E, 23.156866N',
		type: 'Ⅳ',
		temperature: 27.4,
		ph: 7.5,
		turbidity: 20.5,
		cod: 15.6,
		ammonia: 0.1,
		totalPhosphorus: 0.071,
		totalNitrogen: 2.38,
		chlorophyll: '-',
	},
	{
		no: 3,
		time: '2024-09-01 10:00:00',
		location: '113.026885E, 23.156866N',
		type: 'Ⅲ',
		temperature: 27.4,
		ph: 7.5,
		turbidity: 18.3,
		cod: 23.6,
		ammonia: 0.04,
		totalPhosphorus: 0.05,
		totalNitrogen: 1.83,
		chlorophyll: '-',
	},
])
</script>

<style scoped lang="scss">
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
		.date-time {
			display: flex;
			align-items: center;
			justify-content: center;
			height: 64px;
			.n-select {
				width: 100px;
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
	}
}
</style>

<style lang="scss"></style>
