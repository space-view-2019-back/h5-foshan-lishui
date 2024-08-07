import { defineStore } from 'pinia'
import { removeToken, setToken, getToken } from '@/utils/auth/index'
import router from '@/router/index'

interface User {
	token: string | null
}

export const userStore = defineStore('User', {
	state: (): User => {
		return {
			token: getToken(),
		}
	},
	actions: {
		setUser(token: string) {
			this.token = token
			setToken(token)
		},

		logOut() {
			this.token = ''
			removeToken()
			router.push('/login')
		},
	},
})
