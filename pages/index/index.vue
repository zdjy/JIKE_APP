<template>
	<view class="content">
		<!-- 顶部导航栏 -->
		<z-paging ref="paz" refresher-only @onRefresh="refresh">
			<view class="top-bar" slot="top">
				<view class="top-bar-left" @click="openUserBox">
					<image :src="userInfo.avatar"></image>
				</view>
				<view class="top-bar-center">
					<image src="@/static/images/index/logo.png"></image>
				</view>
				<view class="top-bar-right">
					<view class="search" @tap="toSearch">
						<image src="../../static/images/index/search.png"></image>
					</view>
					<view class="add" @tap="toSearch">
						<image src="../../static/images/index/add.png"></image>
					</view>
				</view>
			</view>
			<!-- 消息列表 -->
			<view class="center-msgList">
				<uni-list class="msg-List" :border="false">
					<uni-list-chat class="apply-item" :clickable="true" title="好友请求"
						avatar="../../static/images/index/apply.png" note="您收到一条新的好友请求" :time="fRequestTime"
						:badge-text="fRequestNum" @click="toFriendRequest" :show-badge="true"
						:custom-style="{'display': fRequestNum > 0?'block':'none'}">
					</uni-list-chat>
					<uni-list-chat :clickable="true" v-for="(item,index) in friendList" :key="index" class="msg-item"
						:title="item.name" :note="item.msg" :avatar="item.imgurl" :time="item.lastTime"
						:badge-text="item.unRdNum" @click="toChatPage(item)" :show-badge="true"
						:custom-style="{'display': item.unRdNum > 0?'block':'none'}">
					</uni-list-chat>
					<view class="noInfomation-box" v-show="noInfomation">
						<uni-load-more :status="status" iconType="auto" color="rgba(134, 111, 70, 1.0)"
							:content-text="contentText" />
						<button type="default" class="noInfomation-box-refresh" @tap="refresh">点击刷新</button>
					</view>
				</uni-list>
			
			</view>
		</z-paging>
		
		<uni-popup class="userPopup" ref="userPopup" type="bottom" background-color="rgba(255,228,49,1);"
			mask-background-color="rgba(0, 0, 0, 0.1);">
			<view class="popup-content">
				<view class="popup-avater-box">
					<image :src="userInfo.avatar"></image>
				</view>
				<view class="popup-name-box">
					<text>{{userInfo.name}}</text>
				</view>
				<view class="popup-explain-box">
					<text>{{userInfo.explain}}</text>
					<!-- <text>这个人11这个人11这个人11这个人11这个人11这个人11这个人11这个人11这个人11这个人11这个人11</text> -->
				</view>
				<view class="userPopup-bottom">
					<button type="default" class="userCenter" @tap="toUserDetail">个人详情</button>
					<button type="default" class="logOut" @tap="loOut">退出登录</button>
				</view>

			</view>
		</uni-popup>

	<!-- <button @tap="test">ces</button> -->
	</view>
</template>

<script>
	import datas from "../../common/js/datas.js"
	import myfun from "../../common/js/myfun.js"
	export default {
		data() {
			return {
				// noInfomation:false,
				status: 'more',
				contentText: {
					contentdown: '您还没有好友',
					contentrefresh: '加载中',
					contentnomore: '您还没有好友'
				},
				isShow: false,
				friends: '',
				userInfo: {
					avatar: '',
					name: '',
					uid: '',
					explain: ''
				},
				fRequestNum: 0,
				fRequestTime: '',
				friendList: []
			}
		},

		onShow() {
			this.getFriendList()
			this.getUserInfo()
			this.getUserInfos(this.userInfo.uid)
			this.getFriendRequest()
			this.receiveSocketMsg()
			this.leavaChat()
		},
		onLoad(option) {
			// this.$socket.on('connect', () => {
			// 	console.log('已连接到服务器');
			// });
			// console.log('indexop', option);
			// this.getFriends(),
			this.getFriendList()
			this.getUserInfo()
			this.getUserInfos(option.id)
			this.join(option.id)
			this.soTest()
			this.getFriendRequest()
			this.receiveSocketMsg()
			// this.leavaChat()
			// console.log(this.$serverUrl);
		},
		// onPullDownRefresh() {
		// 	this.getFriendList()
		// 	this.getUserInfo()
		// 	this.getUserInfos(this.userInfo.uid)
		// 	this.getFriendRequest()
		// 	this.getUnreadMsgNum()
		// 	this.receiveSocketMsg()
		// 	uni.stopPullDownRefresh()
		// },
		computed: {
			noInfomation() {
				if (this.friendList.length == 0 && this.fRequestNum == 0) {
					return true
				} else {
					return false
				}
			}
		},
		methods: {
			// socket
			// 注册socket
			join(uid){
				this.$socket.emit('login',uid)
			},
			soTest(){
				this.$socket.on('reLogin',(id)=>{
					console.log(id);
				})
			},
			refresh() {
				this.status = 'loading'
				setTimeout(() => {
					this.getUserInfo()
					this.getUserInfos(this.userInfo.uid)
					this.getFriendRequest()
					this.getFriendList()
					this.receiveSocketMsg()
					this.$refs.paz.complete();
				}, 1500)
				setTimeout(() => {
					this.status = 'more'
				}, 1600)
			},
			loOut() {
				uni.showToast({
					title: '退出账号中',
					icon: "loading",
					duration: 2500,
					success: (res) => {
						this.toLogin()
						this.$myfun.removeUserInfo()
					}
				})

			},
			openUserBox() {
				this.isShow = false
				this.$refs.userPopup.open()
			},
			closeUserBox() {
				this.$refs.userPopup.close()
				this.isShow = true
			},
			getUserInfos(id) {
				this.userInfo.uid = id
				uni.request({
					url: this.$serverUrl + '/user/detail',
					method: 'POST',
					data: {
						id: id
					},
					success: (res) => {
						// console.log('getUserInfo', res);
						let data = res.data.result
						if (res.data.status == 200) {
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
			// 获取用户详情信息
			getUserInfo() {
				uni.getStorage({
					key: 'userInfo',
					success: (res) => {
						// console.log('获取用户详情信息',res);
						this.userInfo.avatar = this.$serverUrl + res.data.imgurl
						// console.log(this.userInfo.avatar );
						this.userInfo.name = res.data.name
						this.userInfo.uid = res.data.id
					},
					fail: (err) => {
						uni.showToast({
							title: '加载用户信息错误！',
							icon: "error",
							duration: 2500,
							success: () => {
								this.removeUserInfo()
								this.toLogin()
							}
						})
					}
				});
			},
			getFriendList() {
				uni.request({
					url: this.$serverUrl + '/index/getFriend',
					method: 'POST',
					data: {
						uid: this.$myfun.getUser().id,
						state: 0,
						token: this.$myfun.getUser().token
					},
					success: (res) => {
						let data = res.data.result
						// this.fRequestNum = data.length
						console.log(data, 'this.fRequestList');
						if (res.data.status == 200) {
							// let uniqueArr = Array.from(new Set(data.map(item => JSON.stringify(item))));
							// uniqueArr = uniqueArr.map(item => JSON.parse(item));
							// console.log(uniqueArr, 'uni');
							for (let i = 0; i <data.length; i++) {
								data[i].imgurl = this.$serverUrl + data[i].imgurl
								data[i].lastTime = this.$myfun.formatDateTime(data[i].lastTime)
							}
							uni.showToast({
								title: '数据加载中',
								icon: "loading",
								duration: 2000
							})
							setTimeout(() => {
								this.friendList = data
								this.friendList.forEach((item, index) => {
									this.getLastMsg(this.friendList, index)
									this.getUnreadMsgNum(this.friendList, index)
								})
							}, 800)
							console.log(this.friendList,'frilist');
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
			leavaChat() {
				this.$socket.on('leaveChat',(uid,fid)=>{
					console.log('this.friendList------->',this.friendList);
					this.friendList.forEach((item,index)=>{
						item.unRdNum = 0
						this.friendList.splice(index,1,item)
					})
				})
			},
			
			// 接受后端发来的
			receiveSocketMsg(){
				
				this.$socket.on('reMsg',(msg,fromId)=>{
					
					console.log(msg,'sock');
					let nmsg = ''
					if (msg.types == 0) {
						// 文字
						nmsg = msg.message
					} else if (msg.types == 1) {
						// 图片
						nmsg = '[图片]'
					} else if (msg.types == 2) {
						// 语音
						nmsg = '[语音]'
					} else if (msg.types == 3) {
						// 位置
						nmsg = '[位置]'
					}
					this.friendList.forEach((item,index)=>{
						if(item.id == fromId){
							item.msg = nmsg
							item.unRdNum++
							item.lastTime = this.$myfun.formatDateTime(new Date())
							this.friendList.splice(index,1)
							this.friendList.unshift(item)
						}
						console.log(this.friendList,'=========');
					})
				})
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
						// console.log('indexreq', res);
						this.fRequestNum = data.length

						if (res.data.status == 200) {
							// this.userInfo.explain = data.explain
							if (data.length > 0) {
								this.fRequestTime = data[0].lastTime
								for (let i = 0; i < data[i].length; i++) {
									if (this.fRequestTime < data.lastTime) {
										this.fRequestTime = data[i].lastTime
									}
								}
								this.fRequestTime = this.$myfun.formatDateTime(this.fRequestTime)
							}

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
			getLastMsg(arr, i) {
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
						// console.log('getLastMsg', res);
						let data = res.data.result
						// this.fRequestNum = data.length
						// let msg = ''
						if (res.data.status == 200) {
							if (data.types == 0) {
								// 文字
							} else if (data.types == 1) {
								// 图片
								data.message = '[图片]'
							} else if (data.types == 2) {
								// 图片
								data.message = '[语音]'
							} else if (data.types == 3) {
								// 图片
								data.message = '[位置]'
							}
							arr[i].msg = data.message
							arr.splice(i, 1, arr[i])
							// console.log('------->', this.friendList);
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
			getUnreadMsgNum(arr, i) {
				// console.log('fid',fid);
				uni.request({
					url: this.$serverUrl + '/index/unreadMsg',
					method: 'POST',
					data: {
						uid: this.$myfun.getUser().id,
						fid: arr[i].id,
						token: this.$myfun.getUser().token
					},
					success: (res) => {
						// console.log('getUnreadMsgNum', res);
						let data = res.data.result

						if (res.data.status == 200) {

							arr[i].unRdNum = data
							arr.splice(i, 1, arr[i])
							// console.log('-------getUnreadMsgNum>', this.friendList);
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
			removeUserInfo() {
				try {
					uni.removeStorageSync('userInfo');
				} catch (e) {
					// error
					console.log(e);
				}
			},
			toUserDetail() {
				uni.navigateTo({
					url: '/pages/userDetails/userDetails?id=' + this.userInfo.uid
				});
				this.closeUserBox()
			},
			toFriendRequest() {
				uni.navigateTo({
					url: '/pages/requestHome/requestHome?id=' + this.userInfo.uid
				})
			},
			// getFriends() {
			// 	this.friends = datas.friends()
			// 	console.log(this.friends);
			// },
			changeTime(date) {
				return myfun.dateTime(date)
			},
			toLogin() {
				uni.navigateTo({
					url: '/pages/signin/signin'
				})
			},
			toSearch() {
				uni.navigateTo({
					url: '/pages/search/search?id=' + this.userInfo.uid
				})
			},
			toChatPage(data) {
				
					uni.navigateTo({
						url: '/pages/chatPage/chatPage?id=' + data.id + '&name=' + data.name + '&imgurl=' + data.imgurl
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
		justify-content: space-between;
		align-items: center;
		padding-top: var(--status-bar-height);
		width: 100%;
		height: 88rpx;
		background: $uni-bg-color;
		box-shadow: 0px 0.5px 0px 0px rgba(0, 0, 0, 0.1);

		.top-bar-left {
			margin-left: $uni-spacing-col-base;

			image {

				width: 68rpx;
				height: 68rpx;
				border-radius: 16rpx;
			}
		}

		.top-bar-center {
			margin-left: $uni-spacing-col-base*2;

			image {
				width: 80rpx;
				height: 42rpx;
			}
		}

		.top-bar-right {
			display: flex;

			.search {
				padding-right: 20rpx;
			}

			.add {
				padding-right: $uni-spacing-col-base;
			}

			image {
				width: 52rpx;
				height: 52rpx;
			}
		}
	}

	::v-deep .uni-list-chat__header {
		width: 96rpx;
		height: 96rpx;
		border-radius: 24rpx;
	}

	::v-deep .uni-badge--dot {
		width: $uni-font-size-lg;
		height: $uni-font-size-lg;
		background-color: $uni-color-error;
	}

	::v-deep .apply-item .uni-list-chat__header {
		background-color: $uni-color-primary;

	}

	::v-deep .uni-list-chat__content {
		margin-left: 24rpx;
	}

	::v-deep .uni-list-chat__content-title span {
		font-family: PingFangSC-Regular;
		font-size: $uni-font-size-lg;
		color: $uni-text-color;
		font-weight: 400;
	}

	::v-deep .uni-list-chat__content-note {
		font-family: PingFangSC-Regular;
		font-size: $uni-font-size-base;
		color: $uni-text-color-grey;
		font-weight: 400;
	}

	::v-deep .uni-list-chat__content-extra-text {
		font-size: $uni-font-size-sm;
		color: $uni-text-color-disable;
	}

	::v-deep .uni-list-chat__container {
		padding: 15px 15px;
	}

	.center-msgList {
		width: 100%;
		padding-top: 120rpx;

		.msg-List {
			.noInfomation-box {
				padding-top: 300rpx;
				width: 300rpx;
				margin: auto;

				.noInfomation-box-refresh {
					background: $uni-color-primary;
					border-radius: 30rpx;
					font-weight: 500;
				}
			}

			.chat-custom-right {
				flex: 1;
				/* #ifndef APP-NVUE */
				display: flex;
				/* #endif */
				flex-direction: column;
				justify-content: space-between;
				align-items: flex-end;
			}

			.chat-custom-text {
				font-size: $uni-font-size-sm;
				color: $uni-text-color-grey;
			}

		}
	}

	.userPopup {

		// width: 75%;
		::v-deep .uni-popup__wrapper {
			width: 90%;
			// height:620rpx;
			margin: auto;
		}

		.popup-content {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;

			// margin: 0 auto;
			.popup-avater-box {
				padding-top: 30rpx;
				border-radius: 36rpx;
				width: 200rpx;
				height: 200rpx;

				image {
					width: 100%;
					height: 100%;
					border-radius: 36rpx;
				}
			}

			.popup-explain-box {
				padding-top: 30rpx;
				font-size: 32rpx;
				font-weight: 600;
				color: $uni-text-color-grey;
				text-align: left;
				text-wrap: wrap;
			}

			.popup-name-box {
				padding-top: 30rpx;
				font-size: 66rpx;
				font-weight: 600;

			}

			.userPopup-bottom {
				width: 100vw;
				padding-top: 30rpx;

				.userCenter {
					// padding-top: 30rpx;
					// font-size: 36rpx;
					// font-weight: 500;
					background-color: rgba(255, 255, 255, 0.5)
				}

				.logOut {
					background-color: rgba(255, 255, 255, 0.5)
				}
			}

		}
	}
</style>