<template>
	<div class="map-box">
		<div id="map" class="box"></div>
	</div>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted } from 'vue'
import 'ol/ol.css'
import MapUtility from '@/utils/MapUtility'
import Bus from '@/utils/eventbus'
import { timeList, pointLabels } from '../hooks/const'
import threadUtil from '@/utils/threadUtil'
import { MapLayersStore } from '@/store/modules/MapLayers'

const store = MapLayersStore()

/**
 * 顺序（从底往上）：底图-各日期影像图-river-水质参数-湖泊矢量-markers-shade
 */
async function initMap() {
	await MapUtility.instance().InitMap('map')
	await store.initShade()
	Bus.$emit('loadSelect')
	// 从序列中选中一个默认时间
	setDefaultActiveTimeNode('2023年7月(里水)')
	await MapUtility.instance().addLishuizhenRevier()
	await threadUtil.sleep(1000)
	await MapUtility.instance().addQiandenghu()
	await MapUtility.instance().addHuangdongjing()
	MapUtility.instance().addLabels(pointLabels)
	// setTimeout(() => {
	// 	MapUtility.instance().addWmsLayer({
	// 		host: 'http://116.205.233.38:8080/geoserver/foshan/wms',
	// 		layerName: 'foshan:lishui_sentinel2_20230119_COD_color',
	// 		index: 1,
	// 	})
	// }, 2000)
	// console.log(MapUtility.instance().MapControl?.getLayers())
}

/**
 * 设置timeList的默认选中
 */
function setDefaultActiveTimeNode(label?: string) {
	const node = timeList.find((item) => item.label === label)
	const defaultNode = node || timeList[timeList.length - 1]
	Bus.$emit('setIndex', defaultNode?.label)
	Bus.$emit('selectHistory', defaultNode?.label)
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

.layer-tip {
	max-width: 300px;
	height: 50%;
	background-color: rgb(42, 42, 42);
	color: white;
	padding: 15px;
	border-radius: 10px;
	font-size: 16px;

	div {
		display: flex;
		flex-direction: row-reverse;
	}

	z-index: 9999;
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
		:hover {
			color: yellow;
			cursor: 'hand';
		}
		width: 25px;
		text-align: center;
	}
	.close:hover {
		color: yellow;
		cursor: pointer;
	}
}
</style>
