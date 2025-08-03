<template>
	<view class="content">
		<!-- 顶部导航栏 -->
		<view class="top-bar">
			<view class="top-bar-left" @tap="backOne">
				<image src="../../static/images/common/back.png"></image>
			</view>
			<view class="top-bar-center" v-if="!!friInfo.name">
				<text>{{friInfo.name}}</text>
			</view>
			<view class="top-bar-right">
				<!-- <text>AAA</text> -->
			</view>
		</view>
		<!-- //聊天界面 -->
		<scroll-view class="chat-box" scroll-y="true" scroll-with-animation="true" :scroll-into-view="scrollToView"
			@scrolltoupper="nextPage">
			<view class="chat-main" :style="{paddingBottom:inputh+'px'}">
				<view class="loading" v-show="isLoading">
					<image src="../../static/images/common/loading.png" class="loading-img" :animation="animationData">
					</image>
				</view>
				<view class="chat-ls" v-for="(item,index) in msgs" :key="index" :id="'msg' + item.id">
					<view class="chat-time">
						<uni-dateformat :date="item.time" format='yyyy年M月d日 hh:mm:ss' :threshold="[60000,3600000]" />
						<!-- {{item.time}} -->
					</view>
					<!-- 他人 -->
					<view class="msg-m msg-left" v-if="item.fromId == friInfo.fid">
						<view class="user-avater" v-if="friInfo.imgurl" @tap="toAddPage(item.fromId,0)">
							<image :src="this.friInfo.imgurl" class="user-img"></image>
						</view>
						<!-- 文字 -->
						<view class="message" v-if="item.types == 0">
							<uni-card class="msg-text" :is-shadow="true">
								<text class="uni-body">{{item.message}}</text>
							</uni-card>
						</view>
						<!-- 图片 -->
						<view class="message" v-if="item.types == 1">
							<uni-card class="msg-image" :is-shadow="true">
								<image class="msg-image" mode="widthFix" :src="item.message"
									@tap="previewImg(item.message)">
								</image>
							</uni-card>
						</view>
						<!-- 音频 -->
						<view class="message" v-if="item.types == 2">
							<uni-card class="msg-voice" :is-shadow="true" @click="playVoice(item.message.voice)">
								<!-- <text class="uni-body">{{item.message}}</text> -->
								<image src="../../static/images/chatroom/yy.png"></image>
								<text>{{item.message.time + " ''"}}</text>
							</uni-card>
						</view>
						<!-- 位置 -->
						<view class="message" v-if="item.types == 3">
							<uni-card class="msg-location" :is-shadow="true" @click="openMap(item.message)">
								<view class="location-top">
									<view class="location-name">
										{{item.message.name}}
									</view>
									<view class="location-address">
										{{item.message.address}}
									</view>
								</view>
								<view class="location-bottom">
									<!-- 									<map class="location-map" :longitude="item.message.longitude"
										:latitude="item.message.latitude" :markers="covers(item.message)"></map> -->
									<image class="map-img" src="../../static/images/chatroom/map.png" mode="aspectFill">
									</image>
								</view>
							</uni-card>
						</view>
					</view>
					<!-- {{item}} -->
					<!-- 本人 -->
					<view class="msg-m msg-right" v-else>

						<view class="user-avater" @tap="toAddPage(this.userInfo.uid,5)">
							<image :src="this.userInfo.imgurl" class="user-img"></image>
						</view>
						<view class="message" v-if="item.types == 0">
							<uni-card class="msg-text" :is-shadow="true">
								<text class="uni-body">{{item.message}}</text>
							</uni-card>
						</view>
						<view class="message" v-if="item.types == 1">
							<uni-card class="msg-image" :is-shadow="true">
								<image class="msg-image" mode="widthFix" :src="item.message"
									@tap="previewImg(item.message)">
								</image>
							</uni-card>
						</view>
						<!-- 音频 -->
						<view class="message" v-if="item.types == 2">
							<uni-card class="msg-voice" :is-shadow="true" @click="playVoice(item.message.voice)">
								<!-- <text class="uni-body">{{item.message}}</text> -->
								<image src="../../static/images/chatroom/yy.png"></image>
								<text>{{item.message.time + " ''"}}</text>
							</uni-card>
						</view>
						<!-- 位置 -->
						<view class="message location" v-if="item.types == 3">
							<uni-card class="msg-location" :is-shadow="true" @click="openMap(item.message)">
								<view class="location-top">
									<view class="location-name">
										{{item.message.name}}
									</view>
									<view class="location-address">
										{{item.message.address}}
									</view>
								</view>
								<view class="location-bottom">
									<!-- 									<map class="location-map" :longitude="item.message.longitude"
										:latitude="item.message.latitude" :markers="covers(item.message)"></map> -->
									<image class="map-img" src="../../static/images/chatroom/map.png" mode="aspectFill">
									</image>
								</view>
							</uni-card>
						</view>
					</view>
				</view>
			</view>
			<!-- 			<view class="bt">
			</view> -->
		</scroll-view>
		<send @inputSend="inputs" @heights="heights"></send>
	</view>
</template>

<script>
	import datas from '@/common/js/datas';
	import myfun from '@/common/js/myfun';
	import send from '@/components/send.vue';
	export default {
		components: {
			send
		},
		data() {
			return {
				isLoad: false,
				msgs: [],
				imgMsg: [],
				friInfo: {
					fid: '',
					name: '',
					imgurl: ''
				},
				userInfo: {

				},
				fimg: '',
				oldTime: new Date(),
				scrollToView: '',
				inputh: '60',
				animationData: {},
				nowPage: 0, //页码
				pageSize: 10,
				loading: '',
				isLoading: false,
				beginLoading: true,
				scrollHeight: 0, // scroll-view的高度
				scrollWidth: 0, // scroll-view的宽度
				screenWidth: 0, // 屏幕宽度
				screenHeight: 0, // 屏幕高度
				current: 1
			};
		},
		onLoad(op) {
			this.getUserInfo(op)
			this.getMsg(op.id)
			this.receiveSocketMsg()
			this.readMsg()
			// console.log(op.id);
		},

		methods: {
			getUserInfo(op) {
				let info = this.$myfun.getUser()
				this.friInfo.fid = op.id
				this.friInfo.name = op.name
				this.friInfo.imgurl = op.imgurl

				console.log(this.friInfo, 'frii');
				this.userInfo = {
					uid: info.id,
					name: info.name,
					token: info.token,
					imgurl: this.$serverUrl + info.imgurl
				}
				// this.isLoad = true
				// log
			},
			getMsg(fid) {
				uni.request({
					url: this.$serverUrl + '/chat/getMsg',
					method: 'POST',
					data: {
						uid: this.$myfun.getUser().id,
						fid: fid,
						nowPage: this.nowPage,
						pageSize: this.pageSize,
						token: this.$myfun.getUser().token
					},
					success: (res) => {
						let msg = res.data.result
						console.log('getMsg', res);
						if (res.data.status == 200) {
							msg.forEach((item, index) => {
								item.imgurl = this.$serverUrl + item.imgurl
								//图片消息补充图片地址
								if (item.types == 1) {
									item.message = this.$serverUrl + item.message
									this.imgMsg.unshift(item.message)
								}
								if (item.types == 3) {
									item.message = JSON.parse(item.message)
								}
								this.msgs.unshift(item)
							})
							// let msg = datas.message()
							// let maxPages = msg.length

							if (msg.length == 10) {

								// maxPages = page
								// this.current = 1

								this.nowPage++

								console.log('this.nowPage--------', this.nowPage);
								console.log('this.now--------', msg);
							} else {
								// this.nowPage = -1
								this.nowPage = -1
								console.log('this.nowPage--------', this.nowPage);
							}

							// clearInterval(this.loading)
							this.isLoading = false
							this.beginLoading = true;
							// console.log(this.msgs);

							this.$nextTick(() => {
								// let ind = this.msgs.length - 1;
								let ind = msg.length - 1;
								setTimeout(() => {
									this.scrollToView = `msg${this.msgs[ind].id}`;
								}, 0)

							});
							this.isLoading = false;
							this.beginLoading = true;
							clearInterval(this.loading);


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
					},
					fail: (err) => {
						console.log(err);
					}
				})
				// 	
			},
			
			//下拉加载动画，加载下一页
			nextPage() {
				// this.nowPage++
				// this.current++
				if ((this.nowPage > 0) && (this.beginLoading)) {
					this.isLoading = true
					this.beginLoading = false;
					var animation = uni.createAnimation({
						duration: 1000,
						timingFunction: 'step-start'
					})

					this.animation = animation

					animation.scale(2, 2).rotate(45).step()

					this.animationData = animation.export()

					let i = 1
					this.loading = setInterval(function() {
						animation.rotate(i * 30).step()
						this.animationData = animation.export()
						i++
						//获取聊天数据
						this.getMsg(this.friInfo.fid)
					}.bind(this), 500)
				}

			},
			backOne() {
				// this.readMsg()
				this.$socket.emit('leaveChat',this.userInfo.uid,this.friInfo.fid)
				
					uni.navigateBack({
						delta: 1
					})
				
				
			},
			readMsg(){
				uni.request({
					url: this.$serverUrl + '/index/updateMsg',
					method: 'POST',
					data: {
						uid:this.userInfo.uid,
						fid:this.friInfo.fid,
						state:1
					},
					success: (res) => {
						console.log('test', res);
						let data = res.data.result
						if (res.data.status == 200) {
							console.log();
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
			// // 获取聊天数据
			changeTime(date) {
				return myfun.dateTime(date)
			},
			previewImg(e) {
				let index = 0
				// 寻找当前点击图片所在的索引
				this.imgMsg.forEach((item, ind) => {
					if (this.imgMsg[ind] == e) {
						index = ind
					}
				})
				console.log('previewImg', this.imgMsg);
				console.log("previewImgind", index);
				uni.previewImage({
					current: index,
					urls: this.imgMsg,
					longPressActions: {
						itemList: ['发送给朋友', '保存图片', '收藏'],
						success: data => {
							console.log('选中了第' + (data.tapIndex + 1) + '个按钮,第' + (data.index + 1) + '张图片');
							index = 0
						},
						fail: function(err) {
							console.log(err.errMsg);
						}
					}
				});
			},
			clearMsgs() {
				this.msgs = []
			},
			// 接收输入内容
			inputs(e) {
				this.receiveMsg(e, this.userInfo.uid, this.userInfo.imgurl, 0)
			},
			receiveMsg(e, id, imgurl, tip) {
				// Socket提交
				// 文字
				if (e.types == 0 || e.types == 3) {
					// 发送后端
					this.sendSocket(e)
				}
				// 图片
				if (e.types == 1) {
					this.imgMsg.push(e.message)
					let url = this.$myfun.fileName(new Date())

					uni.uploadFile({
						url: this.$serverUrl + '/files/upload',
						filePath: e.message,
						name: 'file',
						formData: {
							url: url,
							name: new Date().getTime() + this.userInfo.uid + Math.floor(Math.random() * 101)
						},
						success: (uploadFileRes) => {
							console.log('uploadFileRes----------->', uploadFileRes);
							let data = {
								message: uploadFileRes.data,
								types: 1
							}
							this.sendSocket(data)
						},
						fail: (err) => {
							console.log('imgerr', err);
						}
					})
				}
				if (e.types == 2) {
					this.imgMsg.push(e.message)
					let url = this.$myfun.fileName(new Date())
					console.log(e.message, 'e');
					uni.uploadFile({
						url: this.$serverUrl + '/files/upload',
						filePath: e.message.voice,
						name: 'file',
						formData: {
							url: url,
							name: new Date().getTime() + this.userInfo.uid + Math.floor(Math.random() * 101)
						},
						success: (uploadFileRes) => {
							console.log('uploadFileRes----------->', uploadFileRes);
							let data = {
								message: uploadFileRes,
								types: 2
							}
							this.sendSocket(data)
						},
						fail: (err) => {
							console.log('imgerr', err);
						}
					})

				}
				// tip=0表示自己发,tip=1
				console.log('ips-e', e);
				let len = this.msgs.length
				if (e.types == 3) {
					e.message = JSON.parse(e.message)
				}
				let data = {
					fromId: id, //	发送方id
					imgurl: imgurl,
					message: e.message,
					types: e.types, //内容类型 (0文字，1图片链接，2音频链接...)
					time: new Date(), //发送时间
					id: len
				}
				this.msgs.push(data)


				console.log('this.imgMsg', this.imgMsg);
				this.goBottom()
			},
			// 发送后端
			sendSocket(e) {
				this.$socket.emit('msg', e, this.userInfo.uid, this.friInfo.fid)
			},
			// 接受后端发来的
			receiveSocketMsg() {

				this.$socket.on('reMsg', (msg, fromId) => {
					if (fromId == this.friInfo.fid) {
						if (msg.types == 1 || msg.types == 2) {
							msg.message = this.$serverUrl + msg.message
						}
						if (msg.types == 3) {
							msg.message = JSON.parse(msg.message)
						}
						let len = this.msgs.length
						let data = {
							fromId: fromId, //	发送方id
							imgurl: this.friInfo.imgurl,
							message: msg.message,
							types: msg.types, //内容类型 (0文字，1图片链接，2音频链接...)
							time: new Date(), //发送时间
							id: len
						}
						this.msgs.push(data)
						console.log(this.msgs, '--------<this.msg');
						if (msg.types == 1) {
							this.imgMsg.push(msg.message)
						}
					}
					console.log(msg + 'from' + fromId);


				})
			},
			// 播放音频
			playVoice(e) {
				console.log('点击了播放');
				// 确保 e 是一个有效的音频文件路径
				if (typeof e === 'string' && e.trim() !== '') {
					const innerAudioContext = uni.createInnerAudioContext();
					// 设置音频文件地址
					innerAudioContext.src = e;
					// 绑定播放事件
					innerAudioContext.onPlay(() => {
						console.log('开始播放');
					});
					// 绑定播放完成事件
					innerAudioContext.onEnded(() => {
						console.log('播放完成');
					});
					// 绑定错误事件
					innerAudioContext.onError((error) => {
						console.error('播放错误', error.errMsg);
					});
					// 开始播放
					innerAudioContext.play();
					// 如果需要，可以在这里设置其他与播放相关的属性或方法
					// 例如：
					// innerAudioContext.onTimeUpdate(() => {
					//     console.log('当前播放时间', innerAudioContext.currentTime );
					// });
				} else {
					console.log('无效的音频文件路径');
				}
			},
			//地图定位
			// covers(e) {
			// 	let map = [{
			// 		latitude: e.latitude,
			// 		longitude: e.longitude,
			// 		iconPath: '../../static/images/chatroom/dw.png'
			// 	}]
			// 	return (map);
			// },
			openMap(e) {
				console.log('map', e);
				console.log(this.msgs);
				uni.openLocation({
					latitude: Number(e.latitude),
					longitude: Number(e.longitude),
					name: '' + e.name,
					address: '' + e.address,
					success: () => {
						console.log('success');
					},
					fail: (err) => {
						console.log(err);
					}
				});
			},
			toAddPage(id,state) {
				uni.navigateTo({
					url: '/pages/addUserHome/addUserHome?id=' + id + '&state=' + state
				})
			},
			getScreenHeight(e) {
				let topBarHeight = 0
				let chatMainHeight = e
				let windowHeight = 0
				let query = uni.createSelectorQuery().in(this)
				query.select('.tob-bar').boundingClientRect(data => {
					topBarHeight = data.height
				}).exec()
				let systemInfo = uni.getSystemInfoSync();
				// 获取窗口高度
				windowHeight = systemInfo.windowHeight;
				this.inputh = windowHeight - topBarHeight
				console.log('windowHeight:', this.windowHeight);
			},
			heights(e) {
				this.inputh = e
				// this.getScreenHeight(e)
				this.goBottom()
				console.log('height' + e);
			},
			goBottom(mp, p) {
				this.scrollToView = ''
				this.$nextTick(() => {
					let ind = this.msgs.length - 1;
					setTimeout(() => {
						this.scrollToView = `msg${this.msgs[ind].id}`;
					}, 0)

				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	page {
		display: flex;
		width: 100%;
		height: 100vh;
	}

	.content {
		// height:100vh;
		// position: relative;
		width: 100%;
		max-height: 100vh;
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
				width: 48rpx;
				height: 48rpx;
			}
		}

		.top-bar-center {
			// margin-left: 250rpx;

			text {
				font-family: PingFangSC-Regular;
				font-size: 40rpx;
				color: #272832;
				font-weight: 600;
			}
		}

		.top-bar-right {
			margin-right: $uni-spacing-col-base;
			width: 48rpx;
			height: 48rpx;
		}
	}

	.chat-box {

		width: 100%;
		// padding-top: 150rpx;
		height: 100vh;

		.bt {
			height: env(safe-area-inset-bottom);
			width: 100%;
		}

		.loading {
			text-align: center;

			.loading-img {
				width: 50rpx;
				height: 50rpx;
			}
		}



		.chat-main {
			padding-left: $uni-spacing-col-base;
			padding-right: $uni-spacing-col-base;
			padding-top: 140rpx;
			// padding-bottom: 120rpx;
			display: flex;
			flex-direction: column;

			.chat-ls {
				.chat-time {
					font-size: $uni-font-size-sm;
					color: rgba(39, 40, 50, 0.3);
					line-height: 34rpx;
					padding: 20rpx 0;
					text-align: center;
				}

				.msg-m {
					display: flex;
					padding: 20rpx 0;

					.user-avater {
						width: 80rpx;
						height: 80rpx;
						border-radius: 20rpx;

						.user-img {
							width: 100%;
							height: 100%;
						}
					}

					.message {
						max-width: 550rpx;
						// height: 200rpx;
						background: #FFFFFF;

						::v-deep .uni-card .uni-card__content {
							display: flex;
							padding: 0;
							max-width: 500rpx;
						}

						// border-radius: NaNpx 20px 20px;
						.msg-image {
							max-width: 400rpx;
							padding: 2rpx 2rpx !important;
						}

						.msg-voice {
							max-width: 500rpx;
							display: flex;
							justify-content: space-around;
							align-items: center;

							image {
								width: 30rpx;
								height: 35rpx;
								transform: rotateY(180deg);
								margin-right: 25rpx;
							}

							text {
								font-size: 30rpx
							}
						}

						.msg-location {
							display: flex;
							flex-direction: column;
							padding: 0 !important;

							::v-deep .uni-card__content {
								flex-direction: column;
							}

							::v-deep .uni-card {
								background-color: #fff;
							}

							.location-name {
								width: 450rpx;
								font-size: 32rpx;
								color: $uni-text-color;
								overflow: hidden;

								text-overflow: ellipsis;

								white-space: nowrap;
							}

							.location-address {
								width: 450rpx;
								font-size: 26rpx;
								color: $uni-text-color-grey;
								overflow: hidden;

								text-overflow: ellipsis;

								white-space: nowrap;
							}

							.map-img {
								width: 450rpx;
								height: 210rpx;

							}

							.location-bottom {
								margin-top: 20rpx;
								width: 450rpx;
							}
						}
					}
				}

				.msg-right {
					flex-direction: row-reverse;

					::v-deep .uni-card {
						background-color: #fff260;
					}

					::v-deep .uni-card .uni-card__content {
						flex-direction: row-reverse;
						align-items: center;
						justify-content: space-between;
					}


					.message {
						.msg-voice {
							max-width: 500rpx;
							display: flex;
							flex-direction: row;
							justify-content: space-between;
							align-items: center;

							image {
								width: 30rpx;
								height: 35rpx;
								// transform: rotateY(90deg);
								transform: scale(1);
								margin-left: 25rpx;
							}

							text {
								font-size: 30rpx
							}
						}

					}

					.location {
						::v-deep .uni-card {
							background-color: #fff;
						}
					}

				}


			}
		}
	}
</style>