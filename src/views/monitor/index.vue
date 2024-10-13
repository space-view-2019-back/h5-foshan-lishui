<template>
	<CommonHeader />

	<div class="home-body">
		<div class="home-body-left">
			<div class="title">区域</div>
			<div class="item">里水河流域</div>
			<div class="item">罗村四友塘</div>
			<div class="item">环职院月牙湖</div>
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
				<n-select v-model:value="month" :options="monthOptions" />
			</div>
			<div class="table-container">
				<n-data-table
					flex-height
					align="center"
					:columns="columns"
					:data="data"
					:pagination="pagination"
					:style="{ height: `${height}px` }"
					striped
				/>
			</div>
		</div>
	</div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { NButton, NSelect, NDataTable } from 'naive-ui'
import CommonHeader from '@/components/CommonHeader.vue'

const currentIndex = ref(0)
const btns = ref([
	{
		name: '卫星遥感影像',
	},
	{
		name: '无人机遥感影像',
	},
	{
		name: '浮标监测数据',
	},
	{
		name: '物化监测数据',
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

const month = ref('1月')
const monthOptions = ref(
	Array.from({ length: 12 }, (_, i) => ({
		label: `${i + 1}月`,
		value: `${i + 1}月`,
	}))
)

function createColumns() {
	return [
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
	]
}
const columns = createColumns()
const data = ref(
	Array.from({ length: 35 }, (_, i) => ({
		no: i + 1,
		satellite: '高分一号',
		time: '2022-01-01 12:00:00',
		longitude: '113.123456',
		latitude: '23.123456',
		cloud: '0.5',
		name: '里水河流域',
	}))
)

const pagination = ref({
	pageSize: 20,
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
			font-size: 14px;
			padding: 4px 0;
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
