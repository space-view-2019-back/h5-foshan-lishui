import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
	{
		path: '/',
		name: '主页',
		component: () => import('@/views/home/index.vue'),
	},
	{
		path: '/home',
		name: '首页',
		component: () => import('@/views/home/index.vue'),
	},
	{
		path: '/water',
		name: '水环境',
		component: () => import('@/views/airGroundSpace/index.vue'),
	},
	{
		path: '/login',
		name: '登录',
		component: () => import('@/views/login/index.vue'),
	},

	{
		path: '/monitor',
		name: '监测',
		component: () => import('@/views/monitor/index.vue'),
	},
	{
		path: '/dataQuery',
		name: '数据查询',
		component: () => import('@/views/dataQuery/index.vue'),
	},
	{
		path: '/system',
		name: '系统管理',
		component: () => import('@/views/system/index.vue'),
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
