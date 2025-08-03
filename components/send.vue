<template>
	<view>
		<view class="send">
			<!-- <button @click="requestAndroidPermission('android.permission.ACCESS_FINE_LOCATION')">preTest</button> -->
			<view class="send-chat">
				<view class="chat-yy bt-img" @tap="record">
					<image src="../static/images/submit/yy.png" v-if="this.isRecords== false"></image>
					<image src="../static/images/submit/jp.png" v-else></image>
				</view>
				<view class="chat-input">
					<uni-easyinput v-if="this.isRecords == false" @input="inputs" @focus="focus" v-model="sendMsg"
						:auto-blur="true" :cursor-spacing="Number(10)" class="input" type="textarea" autoHeight></uni-easyinput>
					<view class="record" v-else @touchstart="startVoice" @touchend="endVoice" @touchmove="delVoice">
						<text>按住说话</text>
					</view>
				</view>

				<view class="chat-emoji bt-img" @tap="openEmoji">
					<image src="../static/images/submit/bq.png"></image>
				</view>
				<view class="send-button" v-show="sendBtn" @tap="sendMsgs(this.sendMsg,this.type)">
					<button type="default" class="send-btn"><text>发送</text></button>
				</view>
				<view class="chat-more bt-img" v-show="!sendBtn" @tap="openMore">
					<image src="../static/images/submit/tj.png"></image>
				</view>
			</view>
			<view class="emoji-chat" v-show="isEmoji">
				<!-- <emoKeyboard :show="isEmoji" :data="emojiData" @change="change" @delMsg="delMsg"></emoKeyboard> -->
				<emojis @emoji="emoji" :height="200"></emojis>
			</view>
			<view class="more-chat" v-show="isMore">
				<!-- <emoKeyboard :show="isEmoji" :data="emojiData" @change="change" @delMsg="delMsg"></emoKeyboard> -->
				<!-- <emojis @emoji="emoji" :height="200"></emojis> -->
				<view class="more-list">
					<view class="more-list-item" @tap="chooseImg(0)">
						<image src="../static/images/submit/tp.png"></image>
						<text>图片</text>
					</view>
					<view class="more-list-item" @tap="chooseImg(1)">
						<image src="../static/images/submit/pz.png"></image>
						<text>拍摄</text>
					</view>
					<view class="more-list-item">
						<image src="../static/images/submit/sp.png"></image>
						<text>视频</text>
					</view>
					<view class="more-list-item" @tap="chooseLocation">
						<image src="../static/images/submit/dw.png"></image>
						<text>位置</text>
					</view>
					<view class="more-list-item">
						<image src="../static/images/submit/wj.png"></image>
						<text>文件</text>
					</view>
				</view>
			</view>
		</view>
		<!-- 录音遮罩层 -->
		<view class="voice-bg" v-show="isVoice">
			<view class="voice-bg-len">
				<view class="voice-bg-time" :style="{width:voiceLength/0.6+'%'}">{{voiceLength}}"</view>
			</view>
			<view class="voice-del">上滑取消录音</view>
		</view>
	</view>
</template>

<script>
	const recorderManager = uni.getRecorderManager();
	const innerAudioContext = uni.createInnerAudioContext();
	import * as permission from "../js_sdk/wa-permission/permission.js";
	// import emoKeyboard from '@/components/emoKeyboard';
	import emojis from './emojis.vue';
	export default {
		name: "send",
		components: {
			emojis
		},
		data() {
			return {
				isRecords: false,
				isEmoji: false,
				isMore: false,
				isVoice: false,
				sendBtn: false,
				sendMsg: '',
				type: 0,
				voiceTimer: '', //音频时长计时器
				voiceLength: 0, //音频时长
				pageY: 0 //触摸时的坐标
			};
		},
		// onLoad() {
		// 	this.requestAndroidPermission('android.permission.ACCESS_FINE_LOCATION')
		// },
		// onShow() {
		// 	this.requestPermissions()
		// },
		methods: {
			async requestAndroidPermission(permisionID,e) {
			    var result = await permission.requestAndroidPermission(permisionID)
			    var strStatus
			    if (result == 1) {
					// strStatus = "已获得授权"
			        this.voiceStart(e)
			    } else if (result == 0) {
			        strStatus = "未获得授权"
			    } else {
			        strStatus = "被永久拒绝权限"
			    }
			    // uni.showModal({
			    //     content: permisionID + strStatus,
			    //     showCancel: false
			    // });
			},
			startVoice(e) {
				this.requestAndroidPermission('android.permission.RECORD_AUDIO',e)
			},
			// 获取模块高度
			getEleHight() {
				const query = uni.createSelectorQuery().in(this)
				query.select('.send').boundingClientRect(data => {
					this.$emit('heights', data.height)
				}).exec()
			},
			//键盘语音互转
			record() {
				this.isRecords = !this.isRecords
				this.isEmoji = false
				this.isMore = false
				this.noSendBtns()
				setTimeout(() => {
					this.getEleHight()
				}, 10)
			},
			//打开表情
			openEmoji() {

				this.isEmoji = !this.isEmoji
				this.isMore = false
				if (this.isRecords === true) {
					this.isRecords = false
				}
				setTimeout(() => {
					this.getEleHight()
				}, 10)
			},
			//打开更多
			openMore() {
				this.isMore = !this.isMore
				this.isEmoji = false
				this.isRecords = false
				this.noSendBtns()
				setTimeout(() => {
					this.getEleHight()
				}, 10)
			},
			sendBtns() {
				if (this.sendMsg.length >= 0) {
					this.sendBtn = true
				}
			},
			noSendBtns() {
				this.sendBtn = false
			},
			// 文字发送
			inputs(e) {
				this.sendBtns()
				var chatm = e
				this.type = 0
				var pos = chatm.indexOf('\n')
				if (pos != -1 && chatm.length >= 1) {
					this.sendMsgs(this.sendMsg, this.type)
				}
				console.log('chatm', e);
				if (chatm.length < 1) {
					this.noSendBtns()
				}
			},
			focus() {
				this.isMore = false
			},
			emoji(e) {
				console.log(e);
				this.sendBtns()
				this.sendMsg += e
				console.log('this.sendMsg' + this.sendMsg);
			},
			sendMsgs(msg, type) {
				let data = {
					message: msg,
					types: type
				}
				this.$emit('inputSend', data)
				setTimeout(() => {
					this.sendMsg = ''
					this.noSendBtns()
				}, 10)
			},
			//音频录制
			
			//开始
			voiceStart(e) {
				console.log('开始录制…………');
				this.isVoice = true
				this.pageY = e.changedTouches[0].pageY
				let i = 1
				this.voiceTimer = setInterval(() => {
					this.voiceLength = i
					i++
					if (i > 60) {
						clearInterval(this.voiceTimer)
						this.endVoice()
					}
					// console.log('voice-time', i);
				}, 1000)
				recorderManager.start();
			},
			//结束
			endVoice() {
				console.log('结束录制…………');
				clearInterval(this.voiceTimer)
				recorderManager.stop();
				recorderManager.onStop((res) => {
					let data = {
						voice: res.tempFilePath,
						time:  this.voiceLength
					}

					// console.log('recorder stop' + JSON.stringify(res));
					// // self.voicePath = res.tempFilePath;
					// console.log();
					if (this.isVoice == true) {
						this.sendMsgs(data, 2)
					}
					// 录制时长归0
					this.voiceLength = 0
					this.isVoice = false
				});

			},
			//终止录音
			delVoice(e) {
				if (this.pageY - e.changedTouches[0].pageY > 100) {
					this.isVoice = false
				}
			},
			//定位功能
			chooseLocation(){
				uni.chooseLocation({
					success: (res)=> {
						let data = {
							name:res.name,
							address:res.address,
							latitude:res.latitude,
							longitude:res.longitude
						}
						let strData = JSON.stringify(data)
						console.log('map',strData);
						this.sendMsgs(strData, 3)
						console.log('位置名称：' + res.name);
						console.log('详细地址：' + res.address);
						console.log('纬度：' + res.latitude);
						console.log('经度：' + res.longitude);
					}
				});
			},
			// 图片/拍照功能
			chooseImg(e) {
				let count
				let sourceType
				if (e == 0) {
					count = 9
					sourceType = ['album','camera']
				} else {
					count = 1
					sourceType = ['camera']
				}
				uni.chooseImage({
					count: count, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					sourceType: sourceType, //从相册选择
					success: res => {
						const filePaths = res.tempFilePaths
						filePaths.forEach(item => {
							this.sendMsgs(item, 1)
						})
					}
				});
			},
			// 视频/录制功能
			chooseVideo() {
				uni.chooseImage({
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					sourceType: ['album'], //从相册选择
					maxDuration:60,
					success: (res) => {
						// const filePaths = res.tempFilePaths
						// filePaths.forEach(item => {
						// 	this.sendMsgs(item, 1)
						// })
						console.log('video',res);
					}
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	.send {
		background: rgba(244, 244, 244, 0.97);
		border-top: 1px solid $uni-border-color;
		width: 100%;
		// height: 100rpx;
		position: fixed;
		bottom: 0;
		left: 0;
		z-index: 1002;
		padding-bottom: env(safe-area-inset-bottom);
	}

	.send-chat {
		display: flex;
		align-items: center;
		justify-content: space-evenly;
		width: 100%;
		z-index: 1003;

		.send-button {

			display: flex;
			align-items: center;
			justify-content: center;

			.send-btn {
				width: 120rpx;
				height: 85rpx;
				font-size: 30rpx;
				background-color: $uni-color-primary;
				display: flex;
				align-items: center;
				justify-content: center;
			}

		}

		// min-height: 100rpx;
		.bt-img {
			width: 56rpx;
			height: 56rpx;

			image {
				width: 100%;
				height: 100%;
			}
		}

		.chat-input {
			width: 454rpx;
			min-height: 60rpx;
			max-height: 160rpx;
			background: #FFFFFF;
			border-radius: 10rpx;

			.record {
				height: 87rpx;
				display: flex;
				align-items: center;
				justify-content: center;
			}

			.input {
				min-height: 60rpx;
				max-height: 160rpx;
			}
		}
	}

	.emoji-chat {
		width: 100%;
		height: 450rpx;
		background-color: rgba(236, 237, 238, 1);
		box-shadow: 0 -1rpx 0 0 rgba(0, 0, 0, 0.1);
	}

	.more-chat {
		width: 100%;
		height: 450rpx;
		background-color: rgba(236, 237, 238, 1);
		box-shadow: 0 -1rpx 0 0 rgba(0, 0, 0, 0.1);
		display: flex;
		align-items: center;
		justify-content: center;

		.more-list {
			display: flex;
			flex-wrap: wrap;
			justify-content: space-between;
			align-items: center;
			margin-left: 20rpx;
			margin-right: 20rpx;
			width: 85%;

			.more-list-item {
				background-color: #FFFFFF;
				border-radius: 40rpx;
				margin-bottom: 30rpx;
				display: flex;
				flex-direction: column;
				flex-wrap: wrap;
				align-items: center;
				padding-left: 20rpx;
				padding-right: 20rpx;

				image {
					width: 100rpx;
					height: 100rpx;
				}

				text {
					font-size: 30rpx
				}
			}
		}
	}

	.voice-bg {
		height: 100%;
		width: 100%;
		background-color: rgba(0, 0, 0, 0.3);
		position: fixed;
		top: 0;
		left: 0;
		bottom: 0;
		z-index: 1001;

		.voice-bg-len {
			height: 84rpx;
			width: 600rpx;
			position: absolute;
			left: 0;
			right: 0;
			top: 0;
			bottom: 0;
			margin: auto;
			background-color: rgba(255, 255, 255, 0.2);
			border-radius: 42rpx;
			text-align: center;
		}

		.voice-bg-time {
			display: inline-block;
			min-width: 120rpx;
			// width: 120rpx;
			line-height: 84rpx;
			background-color: $uni-color-primary;
			border-radius: 42rpx;
		}

		.voice-del {
			position: absolute;
			bottom: 148rpx;
			margin-bottom: env(safe-area-inset-bottom);
			width: 100%;
			text-align: center;
			color: #fff;
			font-size: $uni-font-size-base;
		}
	}

	::v-deep .uni-easyinput__content {
		min-height: 60rpx;
		max-height: 160rpx;
	}

	::v-deep .uni-easyinput__content-textarea {
		min-height: 60rpx;
		line-height: 60rpx;
		max-height: 160rpx;
	}
</style>