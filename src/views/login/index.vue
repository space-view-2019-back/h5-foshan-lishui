<template>
	<div class="login-container">
		<div class="login-container__header">空天地信息网数据管理系统</div>
		<div class="login-container__panel">
			<div class="login-header">用户登录</div>
			<div class="form-container">
				<n-form size="small" ref="formRef" :label-width="80" :model="loginForm" :rules="rules">
					<n-form-item path="mobile" label="用户名">
						<n-input v-model:value="loginForm.mobile" placeholder="" />
					</n-form-item>
					<n-form-item path="smsCode" label="密码">
						<n-input
							v-model:value="loginForm.smsCode"
							placeholder=""
							clearable
							type="password"
							show-password-on="mousedown"
							@keydown.enter="submit"
						></n-input>
					</n-form-item>
					<div class="bottom-btn">
						<n-button type="info" round size="small" @click="submit"> 登 录 </n-button>
					</div>
				</n-form>
			</div>
		</div>
		<div class="login-container__footer">
			CopyRight@2024 佛山中国空间技术研究院创新中心 版权所有
		</div>
	</div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { FormInst, NForm, NFormItem, NInput, NButton } from 'naive-ui'
import { userStore } from '@/store/modules/user'
import router from '@/router'

const formRef = ref<FormInst | null>(null)
const rules = reactive({
	mobile: {
		required: true,
		trigger: ['blur'],
		validator: (rule: any, value: any) => {
			value = value.trim()
			if (!value) {
				return new Error('用户名不能为空')
			}
			//  else if (!/^1[3456789]\d{9}$/.test(value)) {
			// 	return new Error('手机号码有误，请重填')
			// }
			else {
				return true
			}
		},
	},
	smsCode: {
		required: true,
		trigger: ['blur'],
		validator: (rule: any, value: any) => {
			if (!value) {
				return new Error('密码不能为空')
			} else {
				return true
			}
		},
	},
})
const loginForm = reactive({
	mobile: '',
	smsCode: '',
})
const isCodeSent = ref(false)
const count = ref(60)

let timer: TimeoutHandle | null

const getVerificationCode = () => {
	window.$message.success('验证码发送成功')
	count.value = 60
	isCodeSent.value = true
	if (!timer) {
		timer = setInterval(() => {
			if (count.value > 0 && count.value <= 60) {
				count.value--
			} else {
				isCodeSent.value = false
				clearInterval(timer as TimeoutHandle)
				timer = null
			}
		}, 1000)
	}
}

const submit = () => {
	formRef.value?.validate((errors) => {
		if (!errors) {
			if (loginForm.mobile === 'admin' && loginForm.smsCode === 'Guanli2024') {
				window.$message.success('登录成功')
				const user = userStore()
				user.setUser('K5eJEK4kaMXQl41qRJ0nCSABCkOpsHKKnKWxMyvdE2SWakDNdlFoR4XhWPIe9d8iTzfwhW')
				router.push('/home')
			} else {
				window.$message.error('用户名或密码错误')
			}
		}
	})
}

onMounted(() => {})
</script>

<style scoped lang="scss">
.login-container {
	width: 100vw;
	height: 100vh;
	background: url(@/assets/background/login_background.png) no-repeat;
	background-size: cover;
	.login-container__header,
	.login-container__footer {
		display: inline-block;
		padding: 4px 12px;
		letter-spacing: 2px;
		color: #fff;
		font-size: 36px;
		position: absolute;
		left: 50%;
		transform: translateX(-50%);
		margin-top: 5vh;
		// background: rgba(0, 0, 0, 0.1); /* 半透明背景 */
		border-radius: 15px;
		text-shadow: 0px 0px 10px #000; /* 阴影 */
		// backdrop-filter: blur(1px); /* 模糊效果 */
		// -webkit-backdrop-filter: blur(1px); /* 兼容 Safari */
	}
	.login-container__footer {
		font-family: '宋体';
		letter-spacing: 0px;
		font-size: 14px;
		margin-top: 0;
		bottom: 3vh;
	}
	.login-container__panel {
		width: fit-content;
		padding: 32px;
		background: rgba(0, 0, 0, 0.3); /* 半透明背景 */
		border-radius: 15px;
		box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1); /* 阴影 */
		backdrop-filter: blur(3px); /* 模糊效果 */
		-webkit-backdrop-filter: blur(3px); /* 兼容 Safari */
		position: absolute;
		left: 12%;
		top: 50%;
		transform: translate(0%, -50%);
		display: flex;
		justify-content: center;
		// align-items: center;
		flex-direction: column;
		.login-header {
			font-size: 22px;
			margin-bottom: 32px;
			color: #fff;
			font-family: '黑体';
			font-weight: 600;
			letter-spacing: 2px;
			text-shadow: 0 2px 4px #000;
		}
		.form-container {
			width: 360px;
			// height: 230px;
			.n-form-item {
				line-height: 16px !important;
			}
			:deep(.n-form-item-label) {
				padding: 0;
				color: #fff;
				line-height: 16px;
				height: 16px;
				min-height: 16px;
			}
			.n-input {
				height: 24px;
				border-radius: 0;
				background-color: transparent !important;
				border: rgba(0, 0, 0, 0.6) !important;
				border-bottom: 1px solid #ccc !important;
				.n-input-wrapper {
					border: none !important;
					box-shadow: none !important;
				}
			}
			:deep(.n-input__input-el) {
				color: #fff !important;
				background-color: transparent !important;
			}
			.n-input--focus {
				background-color: transparent !important;
				:deep(.n-input__state-border) {
					display: none;
				}
			}
			.n-input--error-status {
				:deep(.n-input__state-border) {
					display: none;
				}
			}
			:deep(.n-form-item-feedback__line) {
				font-size: 12px;
			}

			.sms-button {
				margin-left: 6px;
			}

			.bottom-btn {
				margin-top: 16px;
				width: 100%;
				text-align: center;
				:deep(.n-button) {
					width: 180px;
					border-radius: 8px;
					border: none !important;
					border-color: transparent !important;
					background-color: #fff;
					color: #6089d5;
					&:hover {
						background-color: #f2f2f2;
						color: #397eff;
					}
				}
			}
		}
	}
}
</style>
