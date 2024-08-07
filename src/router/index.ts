import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'
import { getToken } from '@/utils/auth/index'

const routes: Array<RouteRecordRaw> = [
	{
		path: '/',
		name: 'app',
		component: () => import('@/views/airGroundSpace/index.vue'),
	},
	{
		path: '/airGroundSpace',
		name: 'airGroundSpace',
		component: () => import('@/views/airGroundSpace/index.vue'),
	},
]

const router = createRouter({
	history: createWebHashHistory(),
	routes,
})

router.beforeEach((to, from, next) => {
	next()
})

export default router
