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
				@click="currentRegion = item.name"
			>
				{{ item.name }}
			</div>
		</div>
		<div class="home-body-right">
			<div class="buttons">
				<n-button
					:class="{ '--active': currentIndex === index }"
					v-for="(item, index) in btns"
					:key="item.name"
					@click="currentIndex = index"
					>{{ item.name }}</n-button
				>
			</div>
			<div class="date-time">
				<span>年份：</span>
				<n-select v-model:value="year" :options="yearOptions" />
				<span>月份：</span>
				<n-select v-model:value="month" :options="monthOptions" clearable />
			</div>
			<div class="table-container">
				<n-data-table
					flex-height
					align="center"
					:columns="columns"
					:data="tableData"
					:pagination="pagination"
					:style="{ height: `${height}px` }"
					striped
				/>
			</div>
		</div>
	</div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { NButton, NSelect, NDataTable } from 'naive-ui'
import CommonHeader from '@/components/CommonHeader.vue'

const currentIndex = ref(0)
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

function createColumns() {
	return [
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
			width: '180px',
			align: 'center',
		},
		{
			title: '中心经度',
			key: 'longitude',
			align: 'center',
		},
		{
			title: '中心纬度',
			key: 'latitude',
			align: 'center',
		},
		{
			title: '产品级别',
			key: 'level',
			align: 'center',
		},
		{
			title: '云量',
			key: 'cloud',
			align: 'center',
		},
		{
			title: '名称',
			key: 'name',
			width: '420px',
			align: 'center',
		},
	]
}
const columns = createColumns()

const tableData = computed(() => {
	if (currentIndex.value !== 0 || currentRegion.value !== '里水河流域') {
		return []
	}
	let no = 0
	return data.filter((item) => {
		const [yearValue, monthValue] = item.time.split('-').slice(0, 2)
		const yearMatch = yearValue === year.value
		const monthMatch = !month.value || monthValue === month.value
		if (yearMatch && monthMatch) {
			no++
			item.no = no
			return true
		}
	})
})
const data = [
	{
		no: 1,
		satellite: '高分六号',
		time: '2024-10-10 11:07:47',
		longitude: 112.617497,
		latitude: 23.177147,
		level: 'L1A',
		cloud: '10%',
		name: 'GF6_PMS_E112.6_N23.2_20241010_L1A1420501495',
	},
	{
		no: 2,
		satellite: '高分六号',
		time: '2024-09-15 10:59:58',
		longitude: 112.692758,
		latitude: 23.069888,
		level: 'L1A',
		cloud: '20%',
		name: 'GF6_PMS_E112.7_N23.1_20240915_L1A1420492802',
	},
	{
		no: 3,
		satellite: '高分一号',
		time: '2024-09-01 11:05:22',
		longitude: 113.132068,
		latitude: 23.201506,
		level: 'L1A',
		cloud: '80%',
		name: 'GF1_PMS2_E113.1_N23.2_20240901_L1A13546819001',
	},
	{
		no: 4,
		satellite: '高分二号',
		time: '2024-09-01 09:38:55',
		longitude: 113.133555,
		latitude: 23.155083,
		level: 'L1A',
		cloud: '30%',
		name: 'GF2_PMS1_E113.1_N23.2_20240901_L1A14074806001',
	},
	{
		no: 5,
		satellite: '高分二号',
		time: '2024-09-01 09:38:52',
		longitude: 113.174919,
		latitude: 23.333917,
		level: 'L1A',
		cloud: '45%',
		name: 'GF2_PMS1_E113.2_N23.3_20240901_L1A14074805001',
	},
	{
		no: 6,
		satellite: '高分六号',
		time: '2024-08-05 11:01:17',
		longitude: 112.870716,
		latitude: 23.070571,
		level: 'L1A',
		cloud: '5%',
		name: 'GF6_PMS_E112.9_N23.0_20240805_L1A1420477130',
	},
	{
		no: 7,
		satellite: '高分二号',
		time: '2024-02-12 09:49:59',
		longitude: 113.178436,
		latitude: 23.154322,
		level: 'L1A',
		cloud: '1%',
		name: 'GF2_PMS1_E113.2_N23.2_20240212_L1A13669312001',
	},
	{
		no: 8,
		satellite: '高分二号',
		time: '2024-02-12 09:49:57',
		longitude: 113.218856,
		latitude: 23.33312,
		level: 'L1A',
		cloud: '1%',
		name: 'GF2_PMS1_E113.2_N23.3_20240212_L1A13669311001',
	},
	{
		no: 9,
		satellite: '高分六号',
		time: '2024-02-11 11:16:15',
		longitude: 113.325491,
		latitude: 23.179218,
		level: 'L1A',
		cloud: '1%',
		name: 'GF6_PMS_E113.3_N23.2_20240211_L1A1420416047',
	},
	{
		no: 10,
		satellite: '高分六号',
		time: '2024-01-01 11:18:01',
		longitude: 113.287604,
		latitude: 23.178508,
		level: 'L1A',
		cloud: '20%',
		name: 'GF6_PMS_E113.3_N23.2_20240101_L1A1420401731',
	},
	{
		no: 11,
		satellite: '高分六号',
		time: '2023-12-28 11:20:41',
		longitude: 112.649343,
		latitude: 22.652986,
		level: 'L1A',
		cloud: '5%',
		name: 'GF6_PMS_E112.6_N22.7_20231228_L1A1420400186',
	},
	{
		no: 12,
		satellite: '高分六号',
		time: '2023-12-28 11:20:30',
		longitude: 112.810508,
		latitude: 23.802812,
		level: 'L1A',
		cloud: '5%',
		name: 'GF6_PMS_E112.8_N23.8_20231228_L1A1420400170',
	},
	{
		no: 13,
		satellite: '高分二号',
		time: '2023-12-15 09:57:54',
		longitude: 113.032367,
		latitude: 23.113294,
		level: 'L1A',
		cloud: '60%',
		name: 'GF2_PMS2_E113.0_N23.1_20231215_L1A13536443001',
	},
	{
		no: 14,
		satellite: '高分二号',
		time: '2023-12-15 09:57:51',
		longitude: 113.073078,
		latitude: 23.292094,
		level: 'L1A',
		cloud: '40%',
		name: 'GF2_PMS2_E113.1_N23.3_20231215_L1A13536442001',
	},
]

const pagination = ref({
	pageSize: 12,
})

const height = ref(200)

onMounted(() => {
	const container = document.querySelector('.table-container')
	height.value = container.clientHeight - 12
})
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
			}
		}
		.table-container {
			height: calc(100% - 140px);
			:deep(.n-data-table-th) {
				color: #fff !important;
				background-color: #4874cb !important;
			}
		}
	}
}
</style>

<style lang="scss"></style>
