<template>
	<view class="content" @touchmove.stop.prevent="() => {}">
		<!-- 顶部导航栏 -->
		<view class="top-bar">
			<view class="top-bar-left">
				<view class="back" @tap="backOne">
					<image src="@/static/images/common/back.png"></image>
				</view>
			</view>
			<view class="top-bar-right">
				<view class="more" @tap="moreDetail">
					<!-- <image src="@/static/images/group/more.png"></image> -->
				</view>
			</view>
		</view>
		<!-- 模糊层 -->
		<view class="page-bg">
			<view class="bg">
			</view>
			<image :src="userInfo.avatar" mode="aspectFill"></image>
		</view>
		<!-- 头像框 -->
		<view class="avater-box" v-show="isShow">
			<image class="avater-img" :src="userInfo.avatar"></image>

		</view>
		<view class="userInfo-box" v-show="isShow">
			<view class="remark">
				<text>{{userInfo.name}}</text>
			</view>
			<!-- 			<view class="name">
				<text>备注：很好搭档</text>
			</view> -->
			<view class="explain">
				<text>{{userInfo.explain}}</text>
			</view>
		</view>
		<view class="add-friends" v-show="isShow">
			<button type="default" class="add-button" @tap="openAddBox" v-if="this.state != 0 && this.state != 5">
				<text>加为好友</text>
			</button>
			<view class="" v-else-if="this.state == 5">
				
			</view>
			<button type="default" class="add-button" @tap="toChat" v-else>
				<text>发消息</text>
			</button>
			
		</view>
		<!-- 加好友弹出层 -->
		<uni-popup class="add-popup" ref="popup" type="bottom" background-color="#fff"
			mask-background-color="rgba(255,228,49,0.7);" @maskClick="closePopup">
			<view class="popup-content">
				<view class="popup-avater-box">
					<image :src="userInfo.avatar"></image>
				</view>
				<view class="popup-remark">
					<text>{{userInfo.name}}</text>
				</view>
				<view class="popup-textbox">
					<textarea class="text-box" v-model="addText" placeholder="请输入内容" />
				</view>
				<view class="popup-button">
					<button class="popup-button-cancel" type="default" @tap="closePopup">取消</button>
					<button class="popup-button-send" type="default" @tap="addFriend">添加</button>
				</view>
			</view>

		</uni-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				isShow: true,
				addText:'申请添加为好友',
				userInfo: {
					avatar: '',
					name: '',
					sex: '',
					id: '',
					explain: '',
					imgurl:''
				},
				fid:'',
				uid: '',
				token: '',
				uname:'',
				state:''
			};
		},
		onLoad(option) {
			this.getUsers()
			this.getUserInfo(option.id,option.state)
		},
		methods: {
			moreDetail(){
				uni.navigateTo({
					url:'/pages/userDetails/userDetails?id=' + this.userInfo.id
				})
			},
			getUsers(){
				let info = this.$myfun.getUser()
				// console.log('info',info);
				this.uid = info.id
				this.token = info.token
				this.uname = info.name
				this.addText = this.uname + ' '+ this.addText
			},
			addFriend() {
				uni.request({
					url: this.$serverUrl + '/friend/applyFriend',
					method: 'POST',
					data: {
						uid: this.uid,
						fid: this.userInfo.id,
						token: this.token,
						msg: this.addText
					},
					success: (res) => {
						console.log('getUserInfo', res);
						let data = res.data.result
						if (res.data.status == 200) {
							uni.showToast({
								title: '好友请求发送成功',
								icon: 'success',
								duration: 2500,
								success: (res) => {
									this.closePopup()
								}
							})
						} else if(res.data.status == 500){
							uni.showToast({
								title: '服务器出错了！',
								icon:"error",
								duration: 2500,
							});
						} else if (res.data.status == 300) {
							uni.showToast({
								title: 'token过期，正在退出',
								icon: 'error',
								duration: 2500,
								success: () => {
									this.$myfun.removeUserInfo()
									this.toLogin()
								}
							})
						}
					}
				})
			},
			getUserInfo(id,st) {
				this.state = st
				uni.request({
					url: this.$serverUrl + '/user/detail',
					method: 'POST',
					data: {
						id: id
					},
					success: (res) => {
						console.log('getUserInfo', res);
						let data = res.data.result
						if (res.data.status == 200) {
							this.userInfo.avatar = this.$serverUrl + data.imgurl
							this.userInfo.imgurl = data.imgurl
							this.userInfo.name = data.name
							this.userInfo.id = data._id
							this.userInfo.explain = data.explain
						} else if (res.data.status == 500) {
							uni.showToast({
								title: '查询出错！',
								icon: 'error',
								duration: 2500
							})
						} else if (data.status == 300) {
							uni.showToast({
								title: 'token过期，正在退出',
								icon: 'error',
								duration: 2500,
								success: () => {
									this.$myfun.removeUserInfo()
									this.toLogin()
								}
							})
						}
					}
				})
			},
			// 回到上一页
			backOne() {
				uni.navigateBack({
					delta: 1
				})
			},
			openAddBox() {
				this.isShow = false
				this.$refs.popup.open()
			},
			closePopup() {
				this.$refs.popup.close()
				this.isShow = true
			},
			toLogin() {
				uni.navigateTo({
					url: '/pages/signin/signin'
				})
			},
			toChat() {
				uni.navigateTo({
					url: '/pages/chatPage/chatPage?id=' + this.userInfo.id + '&name=' + this.userInfo.name + '&imgurl=' + this.userInfo.imgurl
				})
			},
			removeUserInfo() {
				try {
					uni.removeStorageSync('userInfo');
				} catch (e) {
					// error
					console.log(e);
				}
			},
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

	.page-bg {
		width: 100%;
		min-height: 100vh;
		filter: blur(16rpx);
		position: absolute;
		// background-color:$uni-bg-color;
		top: -10rpx;
		opacity: 0.3;

		image {
			width: 110%;
			min-height: 110vh;
		}
	}

	.top-bar {
		position: fixed;
		opacity: 3;

		top: 0;
		z-index: 11;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-top: var(--status-bar-height);
		width: 100%;
		height: 88rpx;
		// background: $uni-bg-color;
		// box-shadow: 0px 0.5px 0px 0px rgba(0, 0, 0, 0.1);

		.top-bar-left {
			margin-left: $uni-spacing-col-base;

			image {
				width: 48rpx;
				height: 48rpx;
			}
		}

		.top-bar-right {
			display: flex;
			margin-right: $uni-spacing-col-base;

			.more {
				image {
					width: 52rpx;
					height: 12rpx;
				}
			}
		}
	}

	.avater-box {
		margin: 0 auto;
		width: 400rpx;
		height: 400rpx;
		border: 6rpx solid $uni-bg-color;
		border-radius: 48rpx;
		z-index: 12;
		margin-top: 148rpx;
		display: flex;
		position: relative;

		.avater-img {
			position: absolute;
			width: 100%;
			height: 100%;
			border-radius: 48rpx;
		}

		.sex {
			position: absolute;
			bottom: 0;
			right: 0;
			margin-bottom: 10rpx;
			margin-right: 10rpx;
			width: 64rpx;
			height: 64rpx;
			background: $uni-color-error;
			border-radius: 56rpx;
			display: flex;
			justify-content: center;
			align-items: center;

			.sex-img {
				width: 32rpx;
				height: 32rpx;
			}
		}

	}

	.userInfo-box {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 550rpx;
		margin-top: $uni-spacing-col-lg;

		.remark {
			font-family: PingFangSC-Regular;
			font-size: 52rpx;
			color: #272832;
			font-weight: 600;
		}

		.name {
			font-family: PingFangSC-Regular;
			font-size: 30rpx;
			color: #272832;
			font-weight: 600;
		}

		.explain {
			font-family: PingFangSC-Light;
			font-size: 28rpx;
			color: #272832;
			font-weight: 400;
			margin-top: $uni-spacing-row-sm;
		}
	}

	.add-friends {
		position: fixed;
		bottom: 76rpx;

		.add-button {
			width: 684rpx;
			height: 80rpx;
			background: $uni-color-primary;
			border-radius: $uni-border-radius-sm;
			display: flex;
			justify-content: center;
			align-items: center;

			text {
				font-family: PingFangSC-Regular;
				font-size: 32rpx;
				color: #272832;
				font-weight: 400;
			}
		}
	}

	.popup-content {
		width: 100%;
		height: calc(100vh - 380rpx);
		position: relative;

		.popup-avater-box {
			margin-top: -20rpx;
			// margin: 0 auto;
			width: 300rpx;
			height: 300rpx;
			border: 7rpx solid $uni-bg-color;
			border-radius: 48rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			position: absolute;
			top: -130rpx;
			left: 60rpx;

			// margin: 0 auto;
			image {
				width: 100%;
				height: 100%;
				border-radius: 48rpx;
			}
		}

		.popup-remark {
			padding-top: 180rpx;
			padding-left: 60rpx;
			font-family: PingFangSC-Regular;
			font-size: 52rpx;
			color: #272832;
			font-weight: 600;
		}

		.popup-textbox {
			.text-box {
				width: 638rpx;
				height: 438rpx;
				background: #F3F4F6;
				border-radius: 20rpx;
				margin: 0 auto;
				margin-top: 40rpx;
				font-family: PingFangSC-Regular;
				font-size: 32rpx;
				color: #272832;
				font-weight: 400;
			}
		}
	}

	.popup-button {
		// margin: 0 auto;
		display: flex;
		width: 684rpx;
		justify-content: space-between;
		align-items: center;
		// margin-bottom: 76rpx;
		position: absolute;
		bottom: 76rpx;
		left: 34rpx;

		.popup-button-cancel {
			width: 172rpx;
			height: 80rpx;
			background: rgba(39, 40, 50, 0.10);
			border-radius: 10rpx;
			font-family: PingFangSC-Regular;
			font-size: 32rpx;
			color: #272832;
			font-weight: 400;
		}

		.popup-button-send {
			width: 480rpx;
			height: 80rpx;
			background: #FFE431;
			border-radius: 10rpx;
			font-family: PingFangSC-Regular;
			font-size: 32rpx;
			color: #272832;
			font-weight: 400;
		}
	}

	::v-deep .uni-popup__wrapper {
		border-radius: 40rpx 40rpx 0 0 !important;
		// background-color: #fff;
	}
</style>