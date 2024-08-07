<template>
	<div class="map-box">
		<div id="map" class="box"></div>
		<!-- 图例 -->
		<img class="img" :src="legendUrl" alt="" />
	</div>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted, computed } from 'vue'
import 'ol/ol.css'
import MapUtility from '@/utils/MapUtility'
import Bus from '@/utils/eventbus'
import { timeList, pointLabels } from '../hooks/const'
import threadUtil from '@/utils/threadUtil'
import { MapLayersStore } from '@/store/modules/MapLayers'
import relativeUrl from '@/assets/imagesWater/relative.png'
import absoluteUrl from '@/assets/imagesWater/absolute.png'

const store = MapLayersStore()

const legendUrl = computed(() => {
	const relativeNodeActive = store.legendOptions.find((e) => e.label === '相对值')?.active
	if (relativeNodeActive) {
		return relativeUrl
	} else {
		return absoluteUrl
	}
})

/**
 * 顺序（从底往上）：底图-各日期影像图-river-水质参数-湖泊矢量-markers-shade
 */
async function initMap() {
	await MapUtility.instance().InitMap('map')
	// MapUtility.instance()
	// 	.MapControl?.getView()
	// 	.on('change:resolution', () => {
	// 		const zoom = MapUtility.instance().MapControl?.getView().getZoom()
	// 		console.log('当前缩放级别:', zoom)
	// 	})
	// 里边全黑
	await store.initShadeReverse()
	// 外层半透明黑
	await store.initShade()
	// 加载时间序列影像，并打开默认数据
	Bus.$emit('loadTimeListImages')
	await threadUtil.sleep(500)
	await MapUtility.instance().addLishuizhenRevier()
	// 隔0.5秒之后加载水质参数图层
	store.initLayer()
	await threadUtil.sleep(1000)
	await MapUtility.instance().addQiandenghu()
	await MapUtility.instance().addHuangdongjing()
	MapUtility.instance().addLabels(pointLabels)
	// console.log(MapUtility.instance().MapControl?.getLayers())
}

onMounted(initMap)
onUnmounted(() => {})
</script>

<style lang="scss" scoped>
#map {
	height: 100vh;
	width: 100vw;
	background-color: rgb(0, 25, 46);
}

.img {
	position: absolute;
	right: 2%;
	bottom: 60px;
	width: 300px;
}

.layer-tip {
	max-width: 300px;
	height: 50%;
	background-color: rgb(42, 42, 42);
	color: white;
	padding: 15px;
	border-radius: 10px;
	font-size: 16px;
	z-index: 9999;

	div {
		display: flex;
		flex-direction: row-reverse;
	}
}
#layer-tip-div {
	display: flex;
}
.loading {
	margin: auto;
}
.pop {
	color: rgba(255, 255, 255, 0.626);
	// width: 258px;
	// height: 180px;
	background-image: url('@/assets/images/pop.png');
	background-size: 100% 100%;
	position: relative;
	display: flex;
	.content {
		display: flex;
		flex-direction: column;
		margin: 22.5px;
		margin-top: 16px;
		span {
			margin-top: 9px;
		}
		.span-from-to {
			margin: 0 5px;
			color: rgb(255, 255, 255);
			font-style: italic;
		}
	}
	.close {
		position: absolute;
		right: 0;
		top: 0;
		width: 25px;
		text-align: center;
		:hover {
			color: yellow;
			cursor: 'hand';
		}
	}
	.close:hover {
		color: yellow;
		cursor: pointer;
	}
}
</style>
