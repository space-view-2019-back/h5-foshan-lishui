import { userToken } from '@/utils/const'

export function getToken() {
	return getAuthCache(userToken)
}

export function removeToken() {
	return window.localStorage.removeItem(userToken)
}

export function getAuthCache<T>(key: string) {
	return window.localStorage.getItem(key)
}
