import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
	{
		path: '/',
		name: '主页',
		component: () => import('@/views/airGroundSpace/index.vue'),
	},
	{
		path: '/login',
		name: '登录',
		component: () => import('@/views/login/index.vue'),
	},
	{
		path: '/home',
		name: '首页',
		component: () => import('@/views/home/index.vue'),
	},
	{
		path: '/monitor',
		name: '监测',
		component: () => import('@/views/monitor/index.vue'),
	},
	{
		path: '/:W+',
		component: () => import('@/views/error-page/404.vue'),
	},
]

const router = createRouter({
	history: createWebHashHistory(),
	routes,
})

export default router
