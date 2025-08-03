<template>
	<view class="content">
		<!-- 顶部导航栏 -->
		<view class="top-bar">
			<view class="top-bar-left">
				<uni-search-bar v-model="this.search" radius="5" placeholder="搜索用户" clearButton="always"
					cancelButton="always" @input="searchi" @cancel="backOne" />
			</view>
		</view>
		<!-- 搜索内容 -->
		<view class="search-main">
			<view class="search-user searchs">
				<view class="user searchs-text" v-if="infoArr.length > 0">
					用户
				</view>
				<empty v-else></empty>
				<uni-list class="searchs-list search-user-list" :border="false">
					<uni-list-item class="searchs-list-item user-list-item" v-for="(item,index) in infoArr"
						:key="item.id">
						<template v-slot:header>
							<view class="slot-header" @tap="toSearchDetail(item._id,item.state)">
								<image class="slot-avaterImg" :src="item.imgurl">
								</image>
							</view>
						</template>
						<template v-slot:body>
							<view class="slot-body">
								<view class="name" v-html="item.name">
								</view>
								<view class="email" v-html="item.email">
								</view>
							</view>
						</template>
						<template v-slot:footer>
							<view class="slot-footer">
								<button @tap="toChat(item._id)" class="send-button" v-if="item.state === 0"
									type="default"><text>发消息</text></button>
								<button @tap="toAddPage(item._id,item.state)" class="add-button" v-else-if="item.state === 1"
									type="default"><text>加好友</text></button>
								<view class="" v-else>

								</view>
							</view>

						</template>
					</uni-list-item>
				</uni-list>
			</view>
		</view>
	</view>
</template>

<script>
	import empty from '../../components/empty.vue';
	import datas from '../../common/js/datas';
	export default {
		components: {
			empty
		},
		data() {
			return {
				friendStatus: 1,
				search: '',
				infoArr: [],
				token: '',
				uid: ''
			};
		},
		onLoad() {
			this.getUserInfo()
		},
		methods: {
			// 获取用户详情信息
			getUserInfo() {
				uni.getStorage({
					key: 'userInfo',
					success: (res) => {
						// console.log('获取用户详情信息',res);
						this.token = res.data.token
						this.uid = res.data.id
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
			// 获取关键词
			searchi(e) {
				this.infoArr = []
				if (e.length > 0) {
					this.searchInfo(e)
				}
				console.log(e);
			},
			//查找关键词匹配用户
			searchInfo(e) {
				uni.request({
					url: this.$serverUrl + '/search/user',
					method: 'POST',
					data: {
						data: e,
						token: this.token
					},
					success: (res) => {
						console.log('search', res);
						let data = res.data
						if (data.status == 200) {
							let arr = data.result
							let exp = eval("/" + e + "/g")
							let filteredFriends = arr.filter(friend => friend.name.includes(e) || friend.email
								.includes(e));
							filteredFriends.forEach(item => {
								this.isFriend(item)
								item.imgurl = this.$serverUrl + item.imgurl
								item.name = item.name.replace(exp, "<span style='color:#4AAAFF'>" + e +
									"</span>")
								item.email = item.email.replace(exp, "<span style='color:#4AAAFF'>" +
									e + "</span>")
							})
							
							uni.showToast({
								title:'正在搜索中',
								icon:'loading',
								duration:2000,
							})
							setTimeout(() => {
								this.infoArr = filteredFriends
							}, 2000)
							
							console.log('this.infoArr', this.infoArr);
						} else if (data.status == 500) {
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
									this.removeUserInfo()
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
			toAddPage(id,state) {
				uni.navigateTo({
					url: '/pages/addUserHome/addUserHome?id=' + id + '&state=' + state
				})
			},
			toChat(id) {
				uni.navigateTo({
					url: '/pages/chatPage/chatPage?id=' + id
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

			// 判断是否为好友
			isFriend(e) {
				// let tip = 0
				// let arr = datas.friends()
				uni.request({
					url: this.$serverUrl + '/search/isFriend',
					method: 'POST',
					data: {
						uid: this.uid,
						fid: e._id,
						token: this.token
					},
					success: (res) => {
						let data = res.data
						if (e._id === this.uid) {
							e.state = 5
						} else {
							if (data.status === 200) {

								//是好友
								e.state = 0
								console.log('isFriend', e);
							} else if (data.status === 500) {
								uni.showToast({
									title: '查询出错！',
									icon: 'error',
									duration: 2500
								})
							} else if (data.status === 400) {

								//不是好友
								e.state = 1
								console.log('isFriend', e);
							}
						}

					}
				})
			},
			toSearchDetail(id,state) {
				uni.navigateTo({
					url: '/pages/addUserHome/addUserHome?id=' + id + '&state=' + state
				})
			},
			toLogin() {
				uni.navigateTo({
					url: '/pages/signin/signin'
				})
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
			margin-right: $uni-spacing-col-base;
			width: 100%;
		}
	}

	.search-main {
		width: 100%;
		padding-top: 170rpx;

		.searchs {
			.searchs-text {
				padding-left: $uni-spacing-col-base;
				font-family: PingFangSC-Semibold;
				font-size: 44rpx;
				color: $uni-text-color;
				font-weight: 600;
			}

			.searchs-list {
				.searchs-list-item {
					display: flex;
					align-items: center;

					.slot-header {
						image {
							width: 90rpx;
							height: 90rpx;
							border-radius: 20rpx;
						}
					}

					.slot-body {
						margin-left: 32rpx;
						display: flex;
						flex-direction: column;
						justify-content: space-between;

						.name {
							font-family: PingFangSC-Regular;
							font-size: 36rpx;
							color: $uni-text-color;
							font-weight: 400;
						}

						.email {
							font-family: PingFangSC-Regular;
							font-size: 28rpx;
							color: $uni-text-color-grey;
							font-weight: 400;
						}
					}

					.slot-footer {
						// flex: 1;
						// text-align: right;
						margin-left: auto;
					}
				}
			}

		}

		.search-group {
			margin-top: 60rpx;
		}

		.send-button {
			display: flex;
			justify-content: center;
			align-items: center;
			width: 130rpx;
			height: 60rpx;
			background: $uni-color-primary;
			border-radius: 24rpx;

			text {
				display: flex;
				font-family: PingFangSC-Regular;
				font-size: $uni-font-size-sm;
				color: $uni-text-color;
				font-weight: 400;
			}
		}

		.add-button {
			display: flex;
			justify-content: center;
			align-items: center;
			width: 130rpx;
			height: 60rpx;
			background: rgba(74, 170, 255, 0.10);
			border-radius: 24rpx;

			text {
				display: flex;
				font-family: PingFangSC-Regular;
				font-size: $uni-font-size-sm;
				color: $uni-color-success;
				font-weight: 400;
			}
		}
	}

	::v-deep .uni-list-item__container {
		align-items: center;
	}
</style>