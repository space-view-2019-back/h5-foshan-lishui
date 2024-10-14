<template>
	<CommonHeader />
	<div class="home-body">
		<div class="home-body-header">
			<span class="title">用户列表</span>
			<n-input v-model:value="keyWords" round placeholder="输入昵称、手机号、职位搜索" clearable>
				<template #suffix>
					<n-icon :component="Search" />
				</template>
			</n-input>
		</div>
		<div class="table-container">
			<n-data-table
				flex-height
				align="center"
				:columns="columns"
				:data="tableData"
				:pagination="pagination"
				:style="{ height: `${height}px` }"
				striped
			/>
		</div>
	</div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { NDataTable, NInput, NIcon } from 'naive-ui'
import CommonHeader from '@/components/CommonHeader.vue'
import { Search } from '@vicons/ionicons5'

const pagination = ref({
	pageSize: 12,
})
const columns = [
	{
		title: '序号',
		key: 'no',
		align: 'center',
	},
	{
		title: '昵称',
		key: 'nickname',
		align: 'center',
	},
	{
		title: '手机号',
		key: 'phone',
		align: 'center',
	},
	{
		title: '职位',
		key: 'position',
		align: 'center',
	},
	{
		title: '创建时间',
		key: 'createTime',
		align: 'center',
	},
]

const userList = ref([
	{
		no: 1,
		nickname: '刘少杰',
		phone: '18200250913',
		position: '遥感工程师',
		createTime: '2024-08-12 22:01:53',
	},
	{
		no: 2,
		nickname: '赖嘉诚',
		phone: '19879999088',
		position: '软件工程师',
		createTime: '2024-08-15 14:21:42',
	},
	{
		no: 3,
		nickname: '王欢',
		phone: '13632608221',
		position: '后端开发工程师',
		createTime: '2024-08-15 14:28:33',
	},
	{
		no: 2,
		nickname: '王森',
		phone: '18649808621',
		position: 'GIS工程师',
		createTime: '2024-09-03 10:52:05',
	},
])

const keyWords = ref('')

const tableData = computed(() => {
	return userList.value
		.filter((item) => {
			return (
				item.nickname.includes(keyWords.value) ||
				item.phone.includes(keyWords.value) ||
				item.position.includes(keyWords.value)
			)
		})
		.map((item, index) => {
			return {
				...item,
				no: index + 1,
			}
		})
})
console.log(tableData.value)

const height = ref(200)

onMounted(() => {
	const container = document.querySelector('.table-container')
	height.value = container.clientHeight - 120
})
</script>

<style scoped lang="scss">
.home-body {
	height: calc(100vh - 78px);
	.home-body-header {
		display: flex;
		// justify-content: space-between;
		align-items: center;
		padding: 0 2%;
		.title {
			font-size: 18px;
			font-weight: bold;
			color: #333;
		}
	}
	:deep(.n-input) {
		width: 360px;
		margin: 24px;
		background-color: #eee !important;
		.n-input__input-el {
			color: #333 !important;
		}
		.n-input__placeholder {
			color: #999 !important;
		}
	}
	.n-button {
		color: #4874cb !important;
		background-color: transparent !important;
		border-radius: 8px;
		margin: 16px;
		padding: 6px 56px;
	}
	.table-container {
		height: calc(100% - 80px);
		:deep(.n-data-table-th) {
			color: #fff !important;
			background-color: #4874cb !important;
		}
	}
}
</style>

<style lang="scss"></style>
