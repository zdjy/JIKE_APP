<template>
	<view class="content">
		<!-- 顶部导航栏 -->
		<view class="top-bar">
			<view class="top-bar-right">
				<view class="cancel" @tap="toSignUp">
					<text>注册</text>
				</view>
			</view>
		</view>
		<!-- logo -->
		<view class="logo">
			<image src="@/static/images/sign/logo1.png"></image>
		</view>
		<view class="main">
			<view class="login-text">
				<text>登录</text>
			</view>
			<view class="login-explain">
				<text>您好，欢迎来到 jike！</text>
			</view>
			<view class="login-form">
				<uni-forms ref="form" :modelValue="loginForm" :rules="rules">
					<uni-forms-item class="login-form-account" name="account">
						<uni-easyinput type="text" v-model="loginForm.account" placeholder="用户名/邮箱" />
					</uni-forms-item>
					<uni-forms-item class="login-form-password" name="password">
						<uni-easyinput type="password" v-model="loginForm.password" placeholder="密码" />
					</uni-forms-item>
					<uni-forms-item class="login-form-submit">
						<button class="submint-button" type="default" @tap="submit('form')"><text>登录</text></button>
					</uni-forms-item>
				</uni-forms>
			</view>
		</view>
		<!-- <button type="default" @tap="testFun">test</button> -->
	</view>
</template>

<script>
	export default {
		data() {
			return {
				loginForm: {
					account: '',
					password: '',
					token: ''
				},
				rules: {
					account: {
						rules: [{
							required: true,
							errorMessage: '请填写用户名',
						}]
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
			signIn() {
				uni.request({
					url: this.$serverUrl + '/signin/match',
					data: {
						data: this.loginForm.account,
						pwd: this.loginForm.password,
						// token:this.loginForm.token
					},
					sslVerify:false,
					method: 'POST',
					success: (res) => {
						console.log('in',res);
					
						// 访问后端成功
						if(res.data[0].status == 200){
							let data = res.data[0].data
							try{
								uni.setStorageSync('userInfo',{'id':data.id,'name':data.name,'imgurl':data.imgurl,'token':data.token})
							}catch(e){
								console.log(e);
							}
							// 登录成功
							uni.showToast({
								title: '登录中，请稍等',
								icon: 'loading',
								duration: 2500,
							});
							setTimeout(()=>{
								this.toIndex(data.id)
							},1000)
						}else if(res.data.status == 500){
							uni.showToast({
								title: '服务器出错了！',
								icon:"error",
								duration: 2500,
							});
						}else if(res.data.status == 400){
							uni.showToast({
								title: '用户名或密码错误！',
								icon:"error",
								duration: 2500,
							});
						}	
					},
					fail: (err) => {
						console.log(err)
						uni.showToast({
							title: '登录失败！' + err,
							icon: 'error',
							duration: 2000
						});
					}
				})
			},
			//跳转至注册页
			toSignUp() {
				uni.navigateTo({
					url: '/pages/signup/signup'
				})
			},
			// 输入账户信息后跳转至首页
			toIndex(id) {
				uni.showToast({
					title: '登录成功！',
					icon: 'success',
					duration: 2000,
					success: (res) => {
						uni.reLaunch({
							url: '/pages/index/index?id=' + id
						})
					},
					fail: (err) => {
						uni.showToast({
							title:'未知错误！' + err,
							icon:'error',
							duration:2500
						})
					}
				})
				
			},
			submit(ref) {
				this.$refs[ref].validate().then(res => {
					console.log('success', res);
					this.signIn()
				}).catch(err => {
					console.log('err', err);
					uni.showToast({
						title: '未知错误！' + err,
						duration: 2000,
						icon: 'error'
					})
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
		justify-content: flex-end;
		align-items: center;
		padding-top: var(--status-bar-height);
		width: 100%;
		height: 88rpx;
		background: $uni-bg-color;

		.top-bar-right {
			display: flex;
			padding-right: 32rpx;

			text {
				font-family: PingFangSC-Medium;
				font-size: 36rpx;
				color: $uni-text-color;
				font-weight: 500;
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

		.login-text {
			font-family: PingFangSC-Medium;
			font-size: 56rpx;
			color: $uni-text-color;
			font-weight: 500;
			margin-top: 54rpx;
		}

		.login-explain {
			font-family: PingFangSC-Regular;
			font-size: 40rpx;
			color: $uni-text-color-disable;
			font-weight: 400;
			margin-top: 14rpx;
		}

		.login-form {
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