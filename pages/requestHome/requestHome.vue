<template>
	<view class="content">
		<!-- 顶部导航栏 -->
		<view class="top-bar">
			<view class="top-bar-left" @tap="backOne">
				<image src="../../static/images/common/back.png"></image>
			</view>
			<view class="top-bar-center">
				<text>好友请求</text>
			</view>
		</view>
		<view class="request-main">
			<uni-card v-for="(item,index) in fRequestList" :key="index" :title="item.name" :extra="item.lastTime"
				:thumbnail="item.imgurl">
				<view class="request-info">
					<text>留言：{{item.msg}}</text>
				</view>
				<view class="request-button">
					<button type="default" class="request-button-agree" @tap="agreeFriReq(item.id)"><text>同意</text></button>
					<button type="default" class="request-button-reject" @tap="rejectFriReq(item.id)"><text>拒绝</text></button>
					<!-- <button type="default" class="request-button-reject" @tap="test"><text>ces</text></button> -->
				</view>
			</uni-card>
		</view>
	</view>
</template>

<script>
import { nextTick } from 'vue';
	export default {
		data() {
			return {
				fRequestList: [],
				fRequestNum: '',

			};
		},
		onLoad() {
			this.getFriendRequest()
		},
		methods: {
			backOne() {
				uni.navigateBack({
					delta: 1
				})
			},
test(){
	console.log(this.fRequestList,'frl');
},
			getFriendRequest() {
				uni.request({
					url: this.$serverUrl + '/index/getFriend',
					method: 'POST',
					data: {
						uid: this.$myfun.getUser().id,
						state: 1,
						token: this.$myfun.getUser().token
					},
					success: (res) => {
						let data = res.data.result
						// this.fRequestNum = data.length

						if (res.data.status == 200) {
							
							for(let i=0; i<data.length;i++){
								data[i].imgurl = this.$serverUrl + data[i].imgurl
								data[i].lastTime = this.$myfun.formatDateTime(data[i].lastTime)
								this.getLev(data,i)
							}
							setTimeout(()=>{
								this.fRequestList = data
								console.log(this.fRequestList,'this.fRequestList');
							},100)
								
							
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
									this.$myfun.toLogin()
								}
							})
						}
					}
				})
			},
			getLev(arr,i) {
				// console.log('fid',fid);
				uni.request({
					url: this.$serverUrl + '/index/getLastMsg',
					method: 'POST',
					data: {
						uid: this.$myfun.getUser().id,
						fid: arr[i].id,
						token: this.$myfun.getUser().token
					},
					success: (res) => {
						// console.log('getLev', res);
						let data = res.data.result
						// this.fRequestNum = data.length
						// let msg = ''
						if (res.data.status == 200) {
							// msg = data.message
							// return msg
							// item[i].msg = data.message
							arr[i].msg= data.message
							// this.$set(arr[i])
							arr.splice(i,1,arr[i])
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
									this.$myfun.toLogin()
								}
							})
						}
					}
				})
			},
			rejectFriReq(fid){
				uni.request({
					url: this.$serverUrl + '/friend/delFriend',
					method: 'POST',
					data: {
						uid: this.$myfun.getUser().id,
						fid: fid,
						token: this.$myfun.getUser().token
					},
					success: (res) => {
						let data = res.data.result

						if (res.data.status == 200) {
							this.fRequestList.forEach((item,index)=>{
								if(item.id == fid){
									this.fRequestList.splice(index,1)
								}
							})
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
									this.$myfun.toLogin()
								}
							})
						}
					}
				})
			},
			agreeFriReq(fid){
				uni.request({
					url: this.$serverUrl + '/friend/upFriendState',
					method: 'POST',
					data: {
						uid: this.$myfun.getUser().id,
						fid: fid,
						token: this.$myfun.getUser().token
					},
					success: (res) => {
						let data = res.data.result
				
						if (res.data.status == 200) {
							this.fRequestList.forEach((item,index)=>{
								if(item.id == fid){
									this.fRequestList.splice(index,1)
								}
							})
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
									this.$myfun.toLogin()
								}
							})
						}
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
		box-shadow: 0px 0.5px 0px 0px rgba(0, 0, 0, 0.1);

		.top-bar-left {
			margin-left: $uni-spacing-col-base;

			image {
				width: 48rpx;
				height: 48rpx;
			}
		}

		.top-bar-center {
			margin-left: 220rpx;

			text {
				font-family: PingFangSC-Regular;
				font-size: 40rpx;
				color: #272832;
				font-weight: 600;
			}
		}
	}

	.request-main {
		width: 100%;
		padding-top: 130rpx;

		.request-info {
			overflow: hidden;
		}

		.request-button {
			display: flex;
			margin-top: 30rpx;

			button {
				display: flex;
				justify-content: center;
				align-items: center;
				width: 200rpx;
				height: 60rpx;
				font-size: 32rpx;
				border: none;
			}

			.request-button-agree {
				background: $uni-color-primary;
				border-radius: 30rpx;
				font-weight: 600;
			}

			.request-button-reject {
				background: #FEECEB;
				border-radius: 30rpx;
				font-weight: 600;
				color: $uni-color-error;
			}
		}
	}
</style>