<template>
	<div class="tool-bar">
		<div class="shadeLayers tool-bar-item">
			<FunctionBox align="center" title="区域" type="atmosphere">
				<Button
					v-for="node in regionLayers"
					:active="node.active"
					:key="node.id"
					@click="swithShadeLayer(node)"
					>{{ node.name }}</Button
				>
			</FunctionBox>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Button from '@/components/Button.vue'
import FunctionBox from '@/components/FunctionBox.vue'
import { MapLayersStore } from '@/store/modules/MapLayers'
import eventbus from '@/utils/eventbus'

const store = MapLayersStore()
const regionLayers = computed(() => store.regionLayers)

const swithShadeLayer = (node: LayerNode) => {
	// 如果点击的是里水镇，跳转到2023年12月25日
	if (!node.active && node.name === '里水镇') {
		eventbus.$emit('changeTime', 'lishui')
	} else if (!node.active) {
		eventbus.$emit('changeTime', 'no_lishui')
	}
	// 切换蒙版
	store.swithShadeLayer(node)
}
</script>

<style lang="scss" scoped>
.tool-bar {
	position: absolute;
	top: 110px;
	left: 25px;
	width: 105px;
	height: calc(100% - 160px);
	overflow-y: auto;
	overflow-x: hidden;
	z-index: 1;
	user-select: none;
	&::-webkit-scrollbar {
		width: 0;
		height: 10px;
	}

	&::-webkit-scrollbar-thumb {
		border-radius: 10px;
	}
	:deep(.NSelect) {
		color: #00e6ff;
		transform: scale(0.9);
	}
}
.tool-bar-item {
	margin-bottom: 13px;
	width: 100%;
	.function-box {
		background-image: url(@/assets/images/atmosphereParams.png);
		:deep(.content) {
			padding-top: 0px;
			button {
				margin-bottom: 10px;
				font-size: 12px;
			}
		}
	}
}

.shadeLayers {
	height: 176px;
	.function-box {
		background-image: url(@/assets/images/atmosphere-small.png);
	}
}
</style>
