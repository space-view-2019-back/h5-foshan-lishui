<template>
	<CommonHeader />
	<div class="home-body">
		<div class="home-body-left">
			<n-button>遥感影像</n-button>
		</div>
		<div class="home-body-right">
			<n-button>遥感影像</n-button>
		</div>
	</div>
</template>

<script setup>
import { NButton } from 'naive-ui'
import CommonHeader from '@/components/CommonHeader.vue'
</script>

<style scoped lang="scss">
.home-body {
	height: calc(100vh - 78px);
	display: flex;
	.n-button {
		color: #4874cb !important;
		background-color: transparent !important;
		border-radius: 8px;
		margin: 16px;
		padding: 6px 56px;
	}
	.home-body-left {
		height: 100%;
		flex: 1;
	}
	.home-body-right {
		flex: 1;
		height: 100%;
	}
}
</style>

<style lang="scss"></style>
