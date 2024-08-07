import { defineStore } from 'pinia'
import { UserInfo } from '@/api/user/modal/index'
import { getUserInfo } from '@/api/user/index'
import { removeToken } from '@/utils/auth/index'
import router from '@/router/index'

interface User {
	userInfo: UserInfo
}

export const userStore = defineStore('User', {
	state: (): User => {
		return {
			userInfo: {
				createTime: '',
				id: '',
				loginTime: '',
				nickname: '',
				password: '',
				status: -1,
				username: '',
				role: '',
			},
		}
	},
	actions: {
		async getUserInfo() {
			const userInfo = await getUserInfo()
			// this.userInfo = userInfo.data.info
		},
		logOut() {
			this.userInfo = {
				createTime: '',
				id: '',
				loginTime: '',
				nickname: '',
				password: '',
				status: -1,
				username: '',
				role: '',
			}
			removeToken()
			router.push('/login')
		},
	},
})
