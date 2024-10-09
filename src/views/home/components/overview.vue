<template>
	<div class="overview">
		<h3 class="title">项目概况</h3>
		<p>
			空天地信息网包含遥感数据、地面数据、社会数据三个部分。遥感数据主要包括：高分卫星数据、多光谱卫星遥感数据、无人机遥感数据等。地面数据则包含：水质自动监测站网、浮标数据、水体光谱数据、物化监测数据。社会数据主要为舆情数据、经济数据、人口数据。由于ETL技术能将多源异构空间数据进行集成和整合，且有着用户友好和自动化程度高的特点，本项目利用ETL技术搭建数据仓库，形成新的面向遥感数据、地面数据、社会数据的数据仓库。
		</p>
		<n-descriptions bordered :columns="5">
			<n-descriptions-item label="水域"> 里水河流域 </n-descriptions-item>
			<n-descriptions-item label="卫星遥感影像"> / </n-descriptions-item>
			<n-descriptions-item label="无人机遥感影像"> / </n-descriptions-item>
			<n-descriptions-item label="浮标监测数据"> / </n-descriptions-item>
			<n-descriptions-item label="物化监测数据"> / </n-descriptions-item>
			<n-descriptions-item label="罗村四游塘"> 环职院月牙湖 </n-descriptions-item>
			<n-descriptions-item label="/"> / </n-descriptions-item>
			<n-descriptions-item label="/"> / </n-descriptions-item>
			<n-descriptions-item label="/"> / </n-descriptions-item>
			<n-descriptions-item label="/"> / </n-descriptions-item>
		</n-descriptions>
	</div>
</template>

<script setup lang="ts">
import { NDescriptions, NDescriptionsItem } from 'naive-ui'
</script>

<style lang="scss" scoped>
.overview {
	flex: 1;
	height: 100%;
	margin-left: 1vw;
	padding: 16px 24px;
	.title {
		font-weight: 600;
		font-size: 24px;
	}
	p {
		margin: 24px 0 48px;
		font-size: 16px;
		line-height: 38px;
	}
}
</style>
