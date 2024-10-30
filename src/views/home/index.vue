<template>
	<div class="home-container">
		<CommonHeader @goHomeEvent="goHomeEvent" />

		<div class="home-body">
			<div class="home-body-left">
				<img :src="nanhaiUrl" alt="" />
			</div>
			<div class="home-body-right" v-if="currentIndex === -1">
				<div class="item-list">
					<div
						v-for="(item, index) in items"
						class="item"
						:class="'item' + index"
						@click="handleClick(index, item)"
					>
						<div v-html="item.svg"></div>
						<div class="desc">{{ item.name }}</div>
					</div>
				</div>
				<div class="region-list">
					<div class="item" v-for="item in regions">
						<img @click="goRegion(item.key)" :src="item.url" alt="" />
						<div class="desc">{{ item.name }}</div>
					</div>
					<!-- <div class="filter"></div> -->
				</div>
			</div>
			<!-- 概况 -->
			<n-button
				v-if="currentIndex === 0"
				class="back-button"
				color="#4874cb"
				quaternary
				type="primary"
				@click="currentIndex = -1"
			>
				<template #icon>
					<n-icon size="48px"><ArrowBack /></n-icon>
				</template>
			</n-button>
			<Overview v-if="currentIndex === 0" />
		</div>
	</div>
</template>

<script setup>
import { ref } from 'vue'
import { NButton, NIcon } from 'naive-ui'
import nanhaiUrl from '@/assets/background/nanhai.png'
import lishui from '@/assets/nanhai/lishui.png'
import siyou from '@/assets/nanhai/siyou.png'
import yueyaUrl from '@/assets/nanhai/yueya.png'
import router from '@/router'
import Overview from './components/overview.vue'
import CommonHeader from '@/components/CommonHeader.vue'
import { ArrowBack } from '@vicons/ionicons5'
import { MapLayersStore } from '@/store/modules/MapLayers'

const store = MapLayersStore()
const currentIndex = ref(-1)

const goHomeEvent = () => {
	currentIndex.value = -1
}

const handleClick = (index, item) => {
	if (index === 0) {
		currentIndex.value = index
	} else {
		router.push(item.path)
	}
}

const items = [
	{
		name: '项目概况',
		svg: `<svg t="1728447354769" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1523" width="48" height="48"><path d="M896 480c-1.344 0-2.464 0.608-3.744 0.768-1.28-0.16-2.432-0.768-3.744-0.768H544V132c0-0.704-0.352-1.312-0.416-2.016 0.064-0.672 0.416-1.28 0.416-1.984a32 32 0 0 0-32-32C282.624 96 96 282.624 96 512s186.624 416 416 416 416-186.624 416-416a32 32 0 0 0-32-32zM512 864C317.92 864 160 706.08 160 512 160 328.704 300.864 177.856 480 161.632V512a32 32 0 0 0 32 32h350.368C846.144 723.136 695.296 864 512 864zM625.664 178.72a355.36 355.36 0 0 1 216.832 211.84 32 32 0 1 0 60.064-22.048 414.24 414.24 0 0 0-256.224-250.336 31.968 31.968 0 1 0-20.672 60.544z" p-id="1524" data-spm-anchor-id="a313x.search_index.0.i0.5cad3a81neHIIZ" class="selected" fill="#ffffff"></path></svg>`,
	},
	{
		name: '监测数据',
		path: '/monitor',
		svg: `<svg t="1728452985753" class="icon" viewBox="0 0 1033 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1501" width="48" height="48"><path d="M608 291.2h233.6c12.8 0 25.6-12.8 25.6-25.6 0-16-12.8-25.6-25.6-25.6H608c-12.8 0-25.6 12.8-25.6 25.6-3.2 12.8 9.6 25.6 25.6 25.6z m310.4 73.6H704c-12.8 0-25.6 12.8-25.6 25.6 0 16 12.8 25.6 25.6 25.6h214.4c12.8 0 25.6-12.8 25.6-25.6s-12.8-25.6-25.6-25.6z m-291.2 0H608c-12.8 0-25.6 12.8-25.6 25.6 0 16 12.8 25.6 25.6 25.6h19.2c12.8 0 25.6-12.8 25.6-25.6s-12.8-25.6-25.6-25.6z m291.2 89.6H704c-12.8 0-25.6 12.8-25.6 25.6 0 16 12.8 25.6 25.6 25.6h214.4c12.8 0 25.6-12.8 25.6-25.6s-12.8-25.6-25.6-25.6z m-291.2 0H608c-12.8 0-25.6 12.8-25.6 25.6 0 16 12.8 25.6 25.6 25.6h19.2c12.8 0 25.6-12.8 25.6-25.6s-12.8-25.6-25.6-25.6z m291.2 89.6H704c-12.8 0-25.6 12.8-25.6 25.6 0 16 12.8 25.6 25.6 25.6h214.4c12.8 0 25.6-12.8 25.6-25.6s-12.8-25.6-25.6-25.6z m-291.2 0H608c-12.8 0-25.6 12.8-25.6 25.6 0 16 12.8 25.6 25.6 25.6h19.2c12.8 0 25.6-12.8 25.6-25.6s-12.8-25.6-25.6-25.6z m-236.8-124.8H320v-96c0-12.8-9.6-22.4-22.4-22.4-12.8 0-22.4 9.6-22.4 22.4V448l3.2 3.2v3.2c3.2 6.4 9.6 9.6 19.2 9.6h92.8c12.8 0 22.4-9.6 22.4-22.4 0-12.8-9.6-22.4-22.4-22.4zM297.6 224C246.4 224 198.4 246.4 160 281.6c-38.4 38.4-57.6 86.4-57.6 137.6 0 51.2 19.2 102.4 57.6 137.6 38.4 38.4 86.4 57.6 137.6 57.6 51.2 0 102.4-19.2 137.6-57.6 38.4-38.4 57.6-86.4 57.6-137.6s-19.2-102.4-57.6-137.6C400 246.4 348.8 224 297.6 224z m0 345.6c-41.6 0-76.8-16-105.6-44.8-28.8-28.8-44.8-67.2-44.8-105.6 0-41.6 16-76.8 44.8-105.6 28.8-28.8 67.2-44.8 105.6-44.8 41.6 0 76.8 16 105.6 44.8 28.8 28.8 44.8 67.2 44.8 105.6 0 41.6-16 76.8-44.8 105.6-25.6 28.8-64 44.8-105.6 44.8zM1027.2 124.8c0-32-12.8-60.8-54.4-64-19.2-3.2-38.4-3.2-57.6-3.2H163.2c-38.4 0-76.8 0-115.2 3.2C22.4 64 6.4 86.4 3.2 112c0 19.2-3.2 35.2-3.2 54.4v604.8c0 28.8 19.2 44.8 44.8 51.2 19.2 3.2 35.2 3.2 54.4 3.2h323.2v54.4c0 16 0 22.4-12.8 25.6H272c-6.4 0-9.6 9.6-9.6 19.2v22.4c0 9.6 3.2 19.2 9.6 19.2h483.2c6.4 0 9.6-9.6 9.6-19.2v-22.4c0-9.6-3.2-19.2-9.6-19.2h-137.6c-16 0-12.8-3.2-12.8-28.8v-16-35.2h364.8c9.6 0 22.4-3.2 32-9.6 25.6-12.8 32-35.2 32-60.8v-281.6c-6.4-112-6.4-230.4-6.4-348.8zM486.4 752c0-16 12.8-25.6 25.6-25.6s25.6 12.8 25.6 25.6c0 16-12.8 25.6-25.6 25.6-12.8 3.2-25.6-9.6-25.6-25.6z m480-396.8v320c0 16-9.6 22.4-25.6 25.6H96c-28.8 0-38.4-6.4-38.4-35.2v-131.2-172.8-185.6c0-25.6 6.4-32 32-32h844.8c19.2 0 25.6 6.4 25.6 25.6v92.8c6.4 28.8 6.4 60.8 6.4 92.8z" fill="#ffffff" p-id="1502" data-spm-anchor-id="a313x.search_index.0.i0.5f763a81rMEXGV" class="selected"></path></svg>`,
	},
	{
		name: '数据查询',
		path: '/dataQuery',
		svg: `<svg t="1728453147444" class="icon" viewBox="0 0 1147 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="10404" width="48" height="48"><path d="M30.826 991.649h126.39v-127.98H30.826v127.98z m158 0h126.39v-255.96h-126.39v255.96z m927.297-110.064L919.558 687.158c-22.786-22.537-56.926-24.997-83.531-9.701L730.87 573.447c55.423-60.882 89.43-141.194 89.43-229.584 0-189.82-155.602-343.7-347.532-343.7-191.93 0-347.532 153.88-347.532 343.7 0 157.508 107.095 290.236 253.174 330.898V991.65H504.8V686.114c65.09-5.956 124.86-29.84 174.597-66.35L786.873 726.07c-15.463 26.32-12.987 60.072 9.799 82.609l196.59 194.427c27.16 26.861 71.15 26.861 98.309 0l24.55-24.293c27.161-26.834 27.161-70.394 0.002-97.228zM504.8 598.232v-54.51H378.41v39.372c-97.688-37.215-167.008-130.925-167.008-240.636 0-40.183 10.088-77.717 26.659-111.603 19.256 17.89 48.68 45.506 48.68 46.966 0-30.05 92.46-121.507 120.7-121.507-1.45 0-28.819-27.549-46.943-45.979 33.928-15.983 71.467-25.671 111.56-25.671 143.933 0 260.628 115.413 260.628 257.795 0 131.385-99.406 239.84-227.886 255.773z" p-id="10405" data-spm-anchor-id="a313x.search_index.0.i3.5f763a81rMEXGV" class="selected" fill="#ffffff"></path></svg>`,
	},
	{
		name: '系统管理',
		path: '/system',
		svg: `<svg t="1728453259079" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="15092" width="48" height="48"><path d="M594.466 454.588c0-37.137 23.484-68.813 56.252-81.374-7.646-30.584-19.66-59.529-35.499-86.29-32.222 14.2-70.997 8.193-97.212-18.022-26.214-26.214-32.221-64.99-18.022-97.211a363.318 363.318 0 0 0-86.289-35.499c-12.561 32.768-44.237 56.252-81.374 56.252-37.137 0-68.813-23.484-81.374-56.252-30.583 7.646-59.528 19.66-86.289 35.499 14.2 32.222 8.192 70.997-18.022 97.211s-64.99 32.222-97.212 18.023c-15.838 26.76-27.853 55.705-35.499 86.289 32.768 12.56 56.252 44.237 56.252 81.374 0 37.137-23.484 68.813-56.252 81.374 7.646 30.583 19.661 59.528 35.5 86.289 32.22-14.2 70.996-8.192 97.21 18.022 26.215 26.214 32.223 64.99 18.023 97.212 26.76 15.838 55.706 27.853 86.29 35.498 12.56-32.768 44.236-56.251 81.373-56.251 37.137 0 68.813 23.483 81.374 56.251 30.583-7.645 59.529-19.66 86.29-35.498-14.2-32.222-8.193-70.998 18.021-97.212 26.215-26.214 64.99-32.222 97.212-18.022 15.838-26.76 27.853-55.706 35.499-86.29-32.768-12.56-56.252-43.69-56.252-81.373z m-262.144 87.381c-48.06 0-87.381-39.322-87.381-87.381s39.321-87.382 87.381-87.382 87.381 39.322 87.381 87.382-39.321 87.381-87.38 87.381z m359.356-369.732h318.396v80.281H691.678z m0 323.31h318.396v80.282H691.678zM175.582 818.86h834.492v80.281H175.582z" p-id="15093" data-spm-anchor-id="a313x.search_index.0.i6.5f763a81rMEXGV" class="selected" fill="#ffffff"></path></svg>`,
	},
]

const goRegion = (key) => {
	store.regionLayers.forEach((e) => {
		if (e.key === key) {
			e.active = true
		} else {
			e.active = false
		}
	})
	router.push('/water')
}

const regions = [
	{
		name: '里水河流域',
		key: 'lishuizhen',
		url: lishui,
	},
	{
		name: '罗村四友塘',
		key: 'siyou',
		url: siyou,
	},
	{
		name: '环职院月牙湖',
		key: 'yueyahu',
		url: yueyaUrl,
	},
]
</script>

<style scoped lang="scss">
.home-container {
	background-color: #dae3f5;
}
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
	position: relative;
	height: calc(100vh - 78px);
	display: flex;

	.back-button {
		position: absolute;
		bottom: 120px;
		right: 48px;
	}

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
			width: 100%;
			display: flex;
			justify-content: space-around;
			align-items: center;
			.item {
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: space-around;
				width: 19%;
				aspect-ratio: 1/1;
				padding: 32px 16px 16px;
				border-radius: 24px;
				background: radial-gradient(circle, #11a7a4, #5be1d8);
				transition: all 0.3s;
				cursor: pointer;
				&:hover {
					transform: scale(1.15);
				}
				.desc {
					font-size: 24px;
					color: #fff;
				}
				:deep(.icon) {
					width: 64px !important;
					height: 64px !important;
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
			width: 100%;
			position: relative;
			margin-top: 2%;
			display: flex;
			justify-content: space-around;
			.item {
				position: relative;
				z-index: 2;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				width: 28%;

				img {
					width: 100%;
					border-radius: 16px;
					transition: all 0.3s;
					cursor: pointer;
					&:hover {
						transform: scale(1.1);
					}
				}
				.desc {
					position: absolute;
					bottom: -56px;
					margin-top: 12px;
					font-size: 18px;
				}
			}
		}
	}
}
</style>
