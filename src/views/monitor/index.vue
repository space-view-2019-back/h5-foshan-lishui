<template>
	<div class="home-header">
		<span class="home-header-title">空天地信息网数据管理系统</span>
		<div class="item">
			<n-icon size="18px"><PersonOutline /></n-icon>
			<span>admin</span>
		</div>
		<div class="item" @click="goHome">
			<n-icon size="18px"><Home /></n-icon>
		</div>
		<div class="item">
			<n-icon size="18px"><LogOutOutline /></n-icon>
		</div>
	</div>
	<div class="home-body">
		<div class="home-body-left">
			<img :src="nanhaiUrl" alt="" />
		</div>
		<div class="home-body-right"></div>
	</div>
</template>

<script setup>
import { ref } from 'vue'
import { NIcon } from 'naive-ui'
import { PersonOutline, Home, LogOutOutline } from '@vicons/ionicons5'

import router from '@/router'

const goHome = () => {
	router.push('/home')
	currentIndex.value = -1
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
		img {
			height: 90%;
			margin: 5% 16px;
		}
	}
	.home-body-right {
		flex: 1;
		height: 100%;
		margin-left: 1vw;
		.item-list {
			height: 50%;
			display: flex;
			justify-content: space-around;
			align-items: center;
			.item {
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: space-between;
				width: 160px;
				height: 160px;
				padding: 32px 16px 16px;
				border-radius: 24px;
				background: radial-gradient(circle, #11a7a4, #5be1d8);
				transition: all 0.3s;
				cursor: pointer;
				&:hover {
					transform: scale(1.2);
				}
				.desc {
					font-size: 24px;
					color: #fff;
				}
			}
			.item1 {
				background: radial-gradient(circle, #a623f0, #cf7bfe);
			}
			.item2 {
				background: radial-gradient(circle, #f3850b, #fdc061);
			}
			.item3 {
				background: radial-gradient(circle, #1292fe, #6dc5fe);
			}
		}

		.region-list {
			position: relative;
			padding: 24px;
			background: url('@/assets/nanhai/region.png');

			display: inline-flex;
			justify-content: center;
			gap: 24px;
			margin-left: 50%;
			transform: translateX(-50%);

			.filter {
				position: absolute;
				z-index: 1;
				left: 0;
				top: 0;
				width: 100%;
				height: 100%;
				backdrop-filter: blur(2px); /* 模糊效果 */
				-webkit-backdrop-filter: blur(2px); /* 兼容 Safari */
				background-color: rgba(#61b6fa, 0.5);
			}
			.item {
				position: relative;
				z-index: 2;
				display: flex;
				flex-direction: column;
				align-items: center;
				img {
					height: 180px;
					border-radius: 16px;
				}
				.desc {
					position: absolute;
					bottom: -72px;
					margin-top: 12px;
					font-size: 18px;
				}
			}
		}
	}
}
</style>
