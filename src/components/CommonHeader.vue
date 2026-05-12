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
		<div class="item" @click="showLogOut">
			<n-icon size="18px"><LogOutOutline /></n-icon>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { NIcon } from 'naive-ui'
import { PersonOutline, Home, LogOutOutline } from '@vicons/ionicons5'
import router from '@/router'
import { userStore } from '@/store/modules/user'

const user = userStore()
const emit = defineEmits(['goHomeEvent'])

const goHome = () => {
	router.push('/home')
	emit('goHomeEvent')
}

const showLogOut = () => {
	window.$dialog.warning({
		title: '是否确定退出登录？',
		positiveText: '确定',
		negativeText: '取消',
		onPositiveClick: () => {
			user.logOut()
		},
	})
}
</script>

<style lang="scss" scoped>
.home-header {
	height: 78px;
	padding: 12px 24px;
	display: flex;
	align-items: center;
	color: #fff;
	background-color: #4874cb;
	.home-header-title {
		font-size: 22px;
		margin-right: auto;
		letter-spacing: 2px;
	}
	.item {
		display: flex;
		align-items: center;
		gap: 4px;
		margin: 0 16px;
		cursor: pointer;
	}
}
</style>
