<template>
	<div class="overview">
		<h3 class="title">项目概况</h3>
		<p class="indented">
			项目设计并建设存储框架，采用数据仓库技术（ETL），融合关系数据库、非关系数据库、时序数据库，形成新的面向遥感、地面数据与社会数据的数据仓库。
		</p>
		<p><b>遥感数据：</b> 高分卫星影像、多光谱卫星影像、SAR卫星影像、无人机航拍影像</p>
		<p><b>地面数据：</b>水质自动监测站网数据、浮标水质监测数据、物化水质检测数据</p>
		<p><b>社会数据：</b>经济数据、人口数据、舆情数据</p>
		<n-data-table
			:columns="columns"
			:data="data"
			:pagination="false"
			:style="{ maxHeight: `40%` }"
			striped
			:min-row-height="48"
		/>
	</div>
</template>

<script setup>
import { ref } from 'vue'
import { NDataTable } from 'naive-ui'
function createColumns() {
	return [
		{
			title: '水域',
			key: 'water',
			align: 'center',
		},
		{
			title: '高分卫星影像',
			key: 'img',
			align: 'center',
		},
		{
			title: '多光谱卫星影像',
			key: 'dimg',
			align: 'center',
		},
		{
			title: '无人机航拍影像',
			key: 'wrj',
			align: 'center',
		},
		{
			title: '浮标监测数据',
			key: 'fb',
			align: 'center',
		},
		{
			title: '物化检测数据',
			key: 'wh',
			align: 'center',
		},
	]
}
const columns = createColumns()
const data = ref([
	{
		key: '1',
		water: '里水河流域',
		img: '8期',
		dimg: '74期',
		wrj: '/',
		fb: '29天',
		wh: '30期',
	},
	{
		key: '2',
		water: '罗村四友塘',
		img: '7期',
		dimg: '/',
		wrj: '/',
		fb: '/',
		wh: '2期',
	},
	{
		key: '3',
		water: '环职院月牙湖	',
		img: '8期',
		dimg: '/',
		wrj: '/',
		fb: '/',
		wh: '2期',
	},
])
</script>

<style lang="scss" scoped>
.overview {
	flex: 1;
	height: 100%;
	margin-left: 1vw;
	padding: 16px 24px;
	.title {
		margin-top: 3%;
		margin-bottom: 2%;
		font-weight: 600;
		font-size: 24px;
	}
	p {
		margin: 12px 0;
		font-size: 20px;
		line-height: 38px;
	}
	.indented {
		text-indent: 2em; /* 设置首行缩进为 2 个字符宽度 */
	}
	.n-data-table {
		margin-top: 3%;
	}
	:deep(.n-data-table-th) {
		color: #fff !important;
		background-color: #4874cb !important;
	}
	:deep(.n-data-table-tr) {
		height: 56px;
	}
	:deep(.n-data-table-th__title),
	:deep(.n-data-table-td) {
		font-size: 16px;
	}
}
</style>
