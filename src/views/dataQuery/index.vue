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
				<n-select v-model:value="month" :options="monthOptions" />
			</div>
		</div>
		<div class="home-body-right">
			<n-button>遥感影像</n-button>

			<n-data-table
				:columns="columns1"
				:data="data1"
				:pagination="false"
				:style="{ maxHeight: `40%` }"
				striped
			/>
			<n-button>监测数据</n-button>
			<n-data-table
				:columns="columns2"
				:data="data2"
				:pagination="false"
				:style="{ maxHeight: `40%` }"
				striped
			/>
		</div>
	</div>
</template>

<script setup>
import { ref } from 'vue'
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

const month = ref('1月')
const monthOptions = ref(
	Array.from({ length: 12 }, (_, i) => ({
		label: `${i + 1}月`,
		value: `${i + 1}月`,
	}))
)

const columns1 = ref([
	{
		title: '序号',
		key: 'no',
	},
	{
		title: '卫星',
		key: 'satellite',
	},
	{
		title: '成像时间',
		key: 'time',
	},
	{
		title: '中心经度',
		key: 'longitude',
	},
	{
		title: '中心纬度',
		key: 'latitude',
	},
	{
		title: '云量',
		key: 'cloud',
	},
	{
		title: '名称',
		key: 'name',
	},
])
const data1 = ref(
	Array.from({ length: 3 }, (_, i) => ({
		no: i + 1,
		satellite: '高分一号',
		time: '2022-01-01 12:00:00',
		longitude: '113.123456',
		latitude: '23.123456',
		cloud: '0.5',
		name: '里水河流域',
	}))
)
const columns2 = ref([
	{
		title: '序号',
		key: 'no',
	},
	{
		title: '监测时间',
		key: 'time',
	},
	{
		title: '位置信息',
		key: 'location',
	},
	{
		title: '水质类型',
		key: 'type',
	},
	{
		title: '水温',
		key: 'temperature',
	},
	{
		title: 'PH',
		key: 'ph',
	},
	{
		title: '浊度',
		key: 'turbidity',
	},
	{
		title: 'COD',
		key: 'cod',
	},
	{
		title: '氨氮',
		key: 'ammonia',
	},
	{
		title: '总磷',
		key: 'totalPhosphorus',
	},
	{
		title: '总氮',
		key: 'totalNitrogen',
	},
	{
		title: '叶绿素a',
		key: 'chlorophyll',
	},
])
const data2 = ref(
	Array.from({ length: 3 }, (_, i) => ({
		no: i + 1,
		time: '2022-01-01 12:00:00',
		location: '113.123456, 23.123456',
		type: 'IV类',
		temperature: '25℃',
		ph: '7.5',
		turbidity: '1NTU',
		cod: '50mg/L',
		ammonia: '0.5mg/L',
		totalPhosphorus: '0.1mg/L',
		totalNitrogen: '1.5mg/L',
		chlorophyll: '0.5mg/L',
	}))
)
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
