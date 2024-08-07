import { Layer } from 'ol/layer'
import { defineStore } from 'pinia'

interface swipeOption {
	show: boolean
	options: swipeOptionNode[]
	leftValue: string
	rightVaue: string
}

export const swipeStroe = defineStore('swipeConfig', {
	state: (): swipeOption => {
		return {
			show: false,
			options: [],
			leftValue: '',
			rightVaue: '',
		}
	},
	actions: {
		setShow(val: boolean) {
			this.show = val
		},
		setOptions(val: swipeOptionNode[]) {
			this.options = val
		},
		setLeftValue(val: string) {
			this.leftValue = val
		},
		setRightValue(val: string) {
			this.rightVaue = val
		},
	},
})
