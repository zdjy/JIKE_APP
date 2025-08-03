<template>
	<view class="content">
		<!-- 顶部导航栏 -->
		<view class="top-bar">
			<view class="top-bar-left">
				<view class="back" @tap="backOne">
					<image src="@/static/images/common/back.png"></image>
				</view>
			</view>
		</view>
		<!-- logo -->
		<view class="logo">
			<image src="@/static/images/sign/logo1.png"></image>
		</view>
		<view class="main">
			<view class="siginup-text">
				<text>注册</text>
			</view>
			<view class="siginup-form">
				<uni-forms ref="form" :modelValue="signupForm" :rules="rules">
					<uni-forms-item class="siginup-form-name" name="name">
						<uni-easyinput type="text" v-model="signupForm.name" placeholder="请取个名字" />
					</uni-forms-item>
					<uni-forms-item class="siginup-form-email" name="email">
						<uni-easyinput type="text" v-model="signupForm.email" placeholder="请输入邮箱" />
					</uni-forms-item>
					<uni-forms-item class="siginup-form-password" name="password">
						<uni-easyinput type="password" v-model="signupForm.password" placeholder="请输入密码" />
					</uni-forms-item>
					<uni-forms-item class="siginup-form-submit">
						<button class="submint-button" type="default" @tap="submit('form')"><text>注册</text></button>
					</uni-forms-item>
				</uni-forms>
			</view>
		</view>
		<!-- <button type="default" @tap="test">test</button> -->
	</view>
</template>

<script>
	export default {
		data() {
			return {
				signupForm: {
					name: '',
					email: '',
					password: ''
				},
				rules: {
					name: {
						rules: [{
							required: true,
							errorMessage: '请填写用户名',
						}]
					},
					email: {
						rules: [{
								required: true,
								errorMessage: '邮箱不能为空'
							},
							{
								pattern: /\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*/,
								errorMessage: '请输入正确的邮箱'
							}
						]
					},
					password: {
						rules: [{
								required: true,
								errorMessage: '请填写密码',
							},
							{
								minLength: 5,
								maxLength: 10,
								errorMessage: '密码长度在 {minLength} 到 {maxLength} 个字符',
							},
							 {
								pattern: /^[a-zA-Z0-9_]+$/,
								errorMessage: '密码只能包含字母、数字和下划线'
							}
						]
					}
				}
			};
		},
		methods: {
			signUp() {
				uni.request({
					url: this.$serverUrl + '/signup/add',
					data: {
						mail: this.signupForm.email,
						name: this.signupForm.name,
						pwd: this.signupForm.password
					},
					sslVerify:false,
					method: 'POST',
					success: (res) => {
						let status = res.data.status
						if (status == 200) {
							uni.showToast({
								title: '正在为您注册中',
								icon: 'loading',
								duration: 2500,
							});
							setTimeout(()=>{
								this.toSignIn()
							},1000)
						}else if(status == 500){
							uni.showToast({
								title: '服务器出错了！',
								icon:"error",
								duration: 2500,
							});
						}
						console.log(res);
					},
					fail: (err) => {
						// uni.hideLoading()
						uni.showToast({
							title: '注册失败！' + err,
							icon: 'error',
							duration: 2000
						});
					}
				})
			},
			//返回至登录页
			backOne() {
				uni.navigateBack({
					delta: 1
				})
			},
			// 注册成功跳转至登录页
			submit(ref) {
				this.$refs[ref].validate().then(res => {
					console.log('success', res);
					this.signUp()
				}).catch(err => {
					console.log('err', err);
					uni.showToast({
						title: '未知错误！' + err,
						duration: 2000,
						icon: 'error'
					})
				})
			},
			toSignIn() {
				uni.showToast({
					title: '注册成功！',
					icon: 'success',
					duration: 2000,
					success: (res) => {
						uni.navigateTo({
							url: '/pages/signin/signin'
						})
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content {
		// height:100vh;
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding-bottom: 20rpx;
	}

	.top-bar {
		position: fixed;
		top: 0;
		z-index: 11;
		display: flex;
		justify-content: flex-start;
		align-items: center;
		padding-top: var(--status-bar-height);
		width: 100%;
		height: 88rpx;
		background: $uni-bg-color;

		.top-bar-left {
			display: flex;
			padding-left: 32rpx;

			image {
				width: 48rpx;
				height: 48rpx;
			}
		}
	}

	.logo {
		display: flex;
		margin-top: 180rpx;

		image {
			display: flex;
			width: 192rpx;
			height: 92rpx;
		}
	}

	.main {
		width: calc(100% - 106rpx);

		.siginup-text {
			font-family: PingFangSC-Medium;
			font-size: 56rpx;
			color: $uni-text-color;
			font-weight: 500;
			margin-top: 54rpx;
		}

		.siginup-form {
			margin-top: 50rpx;
		}
	}

	::v-deep .is-input-border {
		border: none;
		border-bottom: 2px solid $uni-text-color-disable;
	}

	::v-deep .uni-easyinput__content-input {
		font-family: AvenirNext-Medium;
		font-size: 36rpx;
		color: $uni-text-color;
		font-weight: 500;
		height: 100rpx;
	}

	::v-deep .uni-easyinput__placeholder-class {
		color: $uni-text-color-disable;
		font-size: $uni-font-size-base;
	}

	.submint-button {
		margin-top: 110rpx;
		width: 520rpx;
		height: 96rpx;
		background-color: $uni-color-primary;
		box-shadow: 0px 50px 32px -36px rgba(255, 228, 49, 0.4);
		border-radius: 48px;

		text {
			font-family: PingFangSC-Medium;
			font-size: $uni-font-size-lg;
			color: $uni-text-color;
			font-weight: 500;
		}
	}
</style>