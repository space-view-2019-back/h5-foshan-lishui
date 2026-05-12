import { defineStore } from 'pinia'

export const commonStore = defineStore('common', {
	state: () => {
		return {
			/* 佛山 */
			// center: [112.807, 23.107],
			// zoom: 10,
			/* 南海 */
			// center: [112.997, 23.047],
			/* 南海 */
			center: [113.13490681643503, 23.233213119633486], // 里水
			zoom: 11.8,
			isShp: true,
		}
	},
})
