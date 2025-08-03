<template>
	<view class="content">
		<!-- 顶部导航栏 -->
		<view class="top-bar">
			<view class="top-bar-left" @tap="backOne">
				<image src="../../static/images/common/back.png"></image>
			</view>
			<view class="top-bar-center">
				<text>详细</text>
			</view>
		</view>
		<view class="details-list-box">
			<uni-list class="details-list" :border="false">
				<!-- 头像 -->
				<uni-list-item class="details-list-item avater" @click="chooseImg" link v-show="isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>头像</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="avater-container slot-body">
							<image class="avater-img" :src="userInfo.avatar"></image>
						</view>
					</template>
				</uni-list-item>
				<uni-list-item class="details-list-item avater" v-show="!isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>头像</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="avater-container slot-body">
							<image class="avater-img" :src="userInfo.avatar"></image>
						</view>
					</template>
				</uni-list-item>
				<!-- 昵称 -->
				<uni-list-item class="details-list-item name" link @click="openPop(2)" v-show="isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>昵称</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="name-container slot-body">
							<text>{{userInfo.name}}</text>
						</view>
					</template>
				</uni-list-item>
				<uni-list-item class="details-list-item name" v-show="!isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>昵称</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="name-container slot-body">
							<text>{{userInfo.name}}</text>
						</view>
					</template>
				</uni-list-item>
				<!-- 签名 -->
				<uni-list-item class="details-list-item explain" link @click="openPop(1)" v-show="isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>签名</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="explain-container slot-body">
							<text>{{userInfo.explain}}</text>
						</view>
					</template>
				</uni-list-item>
				<uni-list-item class="details-list-item explain" v-show="!isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>签名</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="explain-container slot-body">
							<text>{{userInfo.explain}}</text>
						</view>
					</template>
				</uni-list-item>
				<!-- 注册时间 -->
				<uni-list-item class="details-list-item signTime">
					<template v-slot:header>
						<view class="slot-header">
							<text>注册</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="signTime-container slot-body">
							<uni-dateformat :date="userInfo.time" format='yyyy年M月d日 hh:mm:ss' />
						</view>
					</template>
				</uni-list-item>
				<!-- 性别 -->
				<uni-list-item class="details-list-item sex" link @click="openPop(3)" v-show="isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>性别</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="sex-container slot-body">
							<text>{{userInfo.sex}}</text>
						</view>
					</template>
				</uni-list-item>
				<uni-list-item class="details-list-item sex" v-show="!isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>性别</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="sex-container slot-body">
							<text>{{userInfo.sex}}</text>
						</view>
					</template>
				</uni-list-item>
				<!-- 生日 -->
				<uni-list-item class="details-list-item birthday" link v-show="isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>生日</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="birthday-container slot-body">
							<uni-datetime-picker type="date" :clear-icon="false" v-model="userInfo.birth"
								:border="false" @change="dateChange" />
						</view>
					</template>
				</uni-list-item>
				<uni-list-item class="details-list-item birthday" v-show="!isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>生日</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="birthday-container slot-body">
							<!-- <uni-datetime-picker type="date" :clear-icon="false" v-model="userInfo.birth" :border="false"/> -->
							<uni-dateformat :date="userInfo.birth" format='yyyy年M月d日 hh:mm:ss' />
						</view>
					</template>
				</uni-list-item>
				<!-- 电话 -->
				<uni-list-item class="details-list-item phone" link @click="openPop(4)" v-show="isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>电话</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="phone-container slot-body">
							<text>{{userInfo.phone}}</text>
						</view>
					</template>
				</uni-list-item>
				<uni-list-item class="details-list-item phone" v-show="!isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>电话</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="phone-container slot-body">
							<text>{{userInfo.phone}}</text>
						</view>
					</template>
				</uni-list-item>
				<!-- 邮箱 -->
				<uni-list-item class="details-list-item email" link @click="openPop(5)" v-show="isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>邮箱</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="email-container slot-body">
							<text>{{userInfo.email}}</text>
						</view>
					</template>
				</uni-list-item>
				<uni-list-item class="details-list-item email" v-show="!isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>邮箱</text>
						</view>
					</template>
					<template v-slot:body>
						<view class="email-container slot-body">
							<text>{{userInfo.email}}</text>
						</view>
					</template>
				</uni-list-item>
				<!-- 密码 -->
				<uni-list-item class="details-list-item password" link @click="openPop(6)" v-show="isUser">
					<template v-slot:header>
						<view class="slot-header">
							<text>密码</text>
						</view>
					</template>
				</uni-list-item>
			</uni-list>
		</view>
		<!-- 弹窗 -->
		<uni-popup ref="popup" type="bottom" class="popup-box" :mask-click="false">

			<view class="explain-popup-box box-item" v-if="this.popType == 1">
				<!-- explain-popup-box -->
				<view class="explain-input-box input-box">
					<textarea class="explain-input input" :value="inputContent" @input="changeGet" />
				</view>
				<view class="popup-button">
					<button type="default" class="no" @tap="closePop">取消</button>
					<button type="default" class="yes" @tap="okInput">确定</button>
				</view>
			</view>
			<view class="name-popup-box box-item" v-else-if="this.popType == 2">
				<view class="name-input-box input-box">
					<textarea class="name-input input" :value="inputContent" @input="changeGet" />
				</view>
				<view class="popup-button">
					<button type="default" class="no" @tap="closePop">取消</button>
					<button type="default" class="yes" @tap="okInput">确定</button>
				</view>
			</view>
			<view class="sex-popup-box box-item" v-else-if="this.popType == 3">
				<view class="sex-input-box input-box">
					<!-- <textarea class="name-input input" :value="inputContent" @input="changeGet" /> -->
					<uni-data-checkbox class="sex-input input" :value="inputContent" :localdata="sexs"
						@change="changeGet"></uni-data-checkbox>
				</view>
				<view class="popup-button">
					<button type="default" class="no" @tap="closePop">取消</button>
					<button type="default" class="yes" @tap="okInput">确定</button>
				</view>
			</view>
			<view class="phone-popup-box box-item" v-else-if="this.popType == 4">
				<!-- phone-popup-box -->
				<view class="phone-input-box input-box">
					<!-- <input class="phone-input input" :value="inputContent" @input="changeGet" /> -->
					<uni-easyinput class="uni-mt-5" type="number" v-model="inputContent"
						placeholder="请输入手机号"></uni-easyinput>
				</view>
				<view class="popup-button">
					<button type="default" class="no" @tap="closePop">取消</button>
					<button type="default" class="yes" @tap="okInput">确定</button>
				</view>
			</view>
			<view class="email-popup-box box-item" v-else-if="this.popType == 5">
				<!-- email-popup-box -->
				<view class="email-input-box input-box">
					<!-- <input class="phone-input input" :value="inputContent" @input="changeGet" /> -->
					<uni-easyinput class="uni-mt-5" v-model="inputContent" placeholder="请输入邮箱"
						@input="changeGet"></uni-easyinput>
				</view>
				<view class="popup-button">
					<button type="default" class="no" @tap="closePop">取消</button>
					<button type="default" class="yes" @tap="okInput">确定</button>
				</view>
			</view>
			<view class="password-popup-box box-item" v-else-if="this.popType == 6">
				<!-- password-popup-box -->
				<view class="password-input-box input-box">
					<!-- <input class="phone-input input" :value="inputContent" @input="changeGet" /> -->
					<uni-easyinput class="uni-mt-5" type="password" v-model="beforePassword"
						placeholder="请输入修改前的密码"></uni-easyinput>
					<uni-easyinput class="uni-mt-5" type="password" v-model="afterPassword"
						placeholder="请输入要修改的密码"></uni-easyinput>
				</view>
				<view class="popup-button">
					<button type="default" class="no" @tap="closePop">取消</button>
					<button type="default" class="yes" @tap="okInput">确定</button>
				</view>
			</view>
		</uni-popup>

		<view class="logOut" v-show="isUser">
			<button class="logOut-button" type="default" @tab="logOut" v-if="this.isUser == true">
				<text>退出登录</text>
			</button>
			<button class="logOut-button" type="default" @tab="logOut" v-else>
				<text>删除好友</text>
			</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				isUser: false,
				userInfo: {
					id: '',
					avatar: '',
					name: '',
					explain: '',
					birth: '',
					time: '',
					sex: '',
					phone: '',
					email: '',
					token: ''
				},
				imgsrc: '',
				beforePassword: '',
				afterPassword: '',
				inputContent: '', //接收弹出层的值
				sexs: [{
					text: '男',
					value: 1
				}, {
					text: '女',
					value: 0
				}],
			};
		},

		onLoad(object) {
			this.userInfo.id = object.id
			this.getUserInfo()
			this.userInfo.token = this.$myfun.getUser().token
			console.log('地址栏', this.userInfo.id);
		},
		//  onPullDownRefresh() {
		//       this.getUserInfo()
		// },
		methods: {
			dateChange(e) {
				// console.log(this.userInfo.birth);
				this.submitEdit(e, 'birth', undefined)
			},
			logOut() {
				this.$myfun.removeUserInfo()
				this.toLogin()
			},
			getUserInfo() {
				const uid = this.$myfun.getUser().id
				if (uid == this.userInfo.id) {
					this.isUser = true
				} else {
					this.isUser = false
				}
				uni.request({
					url: this.$serverUrl + '/user/detail',
					method: 'POST',
					data: {
						id: this.userInfo.id
					},
					success: (res) => {
						console.log('getUserInfo', res);
						let data = res.data.result
						if (res.data.status == 200) {
							this.userInfo.avatar = this.$serverUrl + data.imgurl
							this.userInfo.name = data.name
							this.userInfo.explain = data.explain
							this.userInfo.time = data.time
							this.userInfo.email = data.email
							this.userInfo.phone = data.phone
							if (data.sex == '1') {
								this.userInfo.sex = '男'
							}
							if (data.sex == '0') {
								this.userInfo.sex = '女'
							}
							this.userInfo.birth = data.birth
							this.imgsrc = data.imgurl
							// this.userInfo.password = data.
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


			/**
			 * @param {Object} data 要修改的内容
			 * @param {Object} type	要修改的类型
			 * @param {Object} pwd	用户密码
			 */
			submitEdit(data, type, pwd) {
				uni.request({
					url: this.$serverUrl + '/user/update',
					method: 'POST',
					data: {
						id: this.userInfo.id,
						data: data,
						type: type,
						pwd: pwd,
						token: this.$myfun.getUser().token
					},
					success: (res) => {
						if (res.data.status == 200) {
							console.log('修改成功！', res);
							uni.showToast({
								title: '修改成功！',
								icon: 'success',
								duration: 2500
							})
						} else if (res.data.status == 500) {
							uni.showToast({
								title: '修改出错！',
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
			chooseImg() {
				uni.chooseImage({
					count: 1, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					sourceType: ['album', 'camera'], //从相册选择
					success: (chooseImageRes) => {
						const tempFilePaths = chooseImageRes.tempFilePaths;
						tempFilePaths.forEach((item, index) => {
							console.log('item', index);
							const uploadTask = uni.uploadFile({
								url: this.$serverUrl + '/files/upload', //仅为示例，非真实的接口地址
								filePath: tempFilePaths[index],
								name: 'file',
								fileType: 'image',
								formData: {
									url: 'user',
									name: this.userInfo.id + new Date().getDate() + new Date()
										.getHours() + new Date().getMinutes() + new Date()
										.getFullYear(),
									token: this.$myfun.getUser().token
								},
								success: (uploadFileRes) => {
									let backImgPath = this.$serverUrl + uploadFileRes.data
									this.imgsrc = backImgPath
									console.log('uploadFileRes', uploadFileRes.data);
									try {
										uni.setStorageSync('userInfo', {
											'id': this.userInfo.id,
											'name': this.userInfo.name,
											'imgurl': uploadFileRes.data,
											'token': this.userInfo.token
										})
									} catch (e) {
										//TODO handle the exception
										console.log(e);
									}
									this.submitEdit(uploadFileRes.data, 'imgurl',
										undefined)
									this.getUserInfo()
								}
							});
							// uploadTask.onProgressUpdate((res) => {
							// 	console.log('上传进度' + res.progress);
							// 	console.log('已经上传的数据长度' + res.totalBytesSent);
							// 	console.log('预期需要上传的数据总长度' + res.totalBytesExpectedToSend);
							// });
						})

					}
				});
			},
			toLogin() {
				uni.navigateTo({
					url: '/pages/signin/signin'
				})
			},
			backOne() {
				uni.navigateBack({
					delta: 1
				})
			},
			crop() {
				// 通过组件定义的ref调用cropper方法，返回一个promise对象
				this.$refs.cropper.crop().then((res) => {
					console.log(res)
				})
			},
			//选择图片

			// 打开对话框
			openPop(type) {
				this.popType = type
				this.$refs.popup.open()
				if (type == 1) {
					this.inputContent = this.userInfo.explain
				} else if (type == 2) {
					this.inputContent = this.userInfo.name
				} else if (type == 3) {
					this.inputContent = this.userInfo.sex
				} else if (type == 4) {
					this.inputContent = this.userInfo.phone
				} else if (type == 5) {
					this.inputContent = this.userInfo.email
				} else if (type == 6) {
					this.inputContent = this.userInfo.password
				}
			},
			// 关闭对话框
			closePop() {
				this.$refs.popup.close()
				this.inputContent = ''
				// this.getUserInfo()
			},
			// 获取改变的值
			changeGet(e) {
				console.log('changeExplain', e);
				this.inputContent = e.detail.value
			},
			//确认
			okInput(e) {
				if (this.popType == 1) {
					this.submitEdit(this.inputContent, 'explain', undefined)
					this.userInfo.explain = this.inputContent
					this.closePop()
				} else if (this.popType == 2) {
					this.submitEdit(this.inputContent, 'name', undefined)
					try {
						uni.setStorageSync('userInfo', {
							'id': this.userInfo.id,
							'name': this.inputContent,
							'imgurl': this.imgsrc,
							'token': this.userInfo.token
						})
						this.userInfo.name = this.inputContent
						this.closePop()
					} catch (e) {
						//TODO handle the exception
						console.log(e);
					}
				} else if (this.popType == 3) {
					this.submitEdit('' + this.inputContent, 'sex', undefined)
					if (Number(this.inputContent) == Number('0')) {
						this.userInfo.sex = '女'
					}
					if (Number(this.inputContent) == Number('1')) {
						this.userInfo.sex = '男'
					}
					this.closePop()
				} else if (this.popType == 4) {
					// 中国大陆手机号正则表达式
					const mobileRegex = /^1[3456789]\d{9}$/;
					const mobileNumber = this.inputContent;
					if (mobileRegex.test(mobileNumber)) {
						this.submitEdit(this.inputContent, 'phone', undefined)
						this.userInfo.phone = Number(this.inputContent)
						this.closePop()
					} else {
						// console.log('无效的手机号码');
						uni.showToast({
							title: '请输入正确的手机号码！',
							duration: 2000,
							icon: 'none',
							success: (res) => {
								this.inputContent = this.userInfo.phone
							}
						})
					}
					// 
				} else if (this.popType == 5) {
					const mobileRegex = /\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*/;
					const mobileNumber = this.inputContent;
					if (mobileRegex.test(mobileNumber)) {
						this.submitEdit(this.inputContent, 'email', undefined)
						this.userInfo.email = this.inputContent
						this.closePop()
					} else {
						// console.log('无效的手机号码');
						uni.showToast({
							title: '请输入正确的邮箱！',
							duration: 2000,
							icon: 'none',
							success: (res) => {
								this.inputContent = this.userInfo.email
							}
						})
					}


				} else if (this.popType == 6) {
					if ((this.beforePassword == '') && (this.afterPassword != '')) {
						uni.showToast({
							title: '请输入修改前的密码！',
							icon: 'none',
							duration: 2500,
						})
						this.afterPassword = ''
						this.beforePassword = ''
					} else if ((this.afterPassword == '') && (this.beforePassword != '')) {
						uni.showToast({
							title: '请输入输入要修改的密码！',
							icon: 'none',
							duration: 2500,
						})
						this.afterPassword = ''
						this.beforePassword = ''
					} else if ((this.afterPassword == '') && (this.beforePassword == '')) {
						uni.showToast({
							title: '请输入密码！',
							icon: 'none',
							duration: 2500,
						})
						this.afterPassword = ''
						this.beforePassword = ''
					} else if ((this.afterPassword != '') && (this.beforePassword != '')) {
						this.submitEdit(this.afterPassword, 'pwd', this.beforePassword)
						this.afterPassword = ''
						this.beforePassword = ''
						this.closePop()
					}
					// this.userInfo.password = this.inputContent
				}
				// this.explain = this.inputContent
			},

		}
	}
</script>

<style lang="scss" scoped>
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
			margin-left: 263rpx;

			text {
				font-family: PingFangSC-Regular;
				font-size: 40rpx;
				color: #272832;
				font-weight: 600;
			}
		}
	}

	.details-list-box {
		width: 100%;
		padding-top: 170rpx;

		.details-list {
			.details-list-item {
				display: flex;
				align-items: center;

				.slot-header {
					font-family: PingFangSC-Regular;
					font-size: 32rpx;
					color: #272832;
					font-weight: 400;
					display: flex;
					align-items: center;
				}

				.slot-body {
					margin-left: 32rpx;
					font-family: PingFangSC-Regular;
					font-size: 32rpx;
					color: rgba(39, 40, 50, 0.60);
					font-weight: 500;
					display: flex;
					align-items: center;
				}

				.avater-container {
					width: 108rpx;
					height: 108rpx;
					border-radius: 20rpx;

					.avater-img {
						width: 100%;
						height: 100%;
						border-radius: 20rpx;
					}
				}
			}
		}
	}

	.popup-box {
		.popup-button {
			position: fixed;
			bottom: 30rpx;
			left: 55rpx;
			display: flex;
			padding-top: 36rpx;

			.no {
				width: 320rpx;
			}

			.yes {
				background-color: $uni-color-primary;
				width: 320rpx;
			}
		}

		.box-item {
			width: 100%;
			height: 500rpx;
			background-color: #fff;

			.input-box {
				padding-top: 30rpx;

				.input {
					background-color: $uni-bg-color-grey;
					border-radius: 30rpx;
					margin: 0 auto;

				}
			}

			.sex-input-box {
				padding-top: 100rpx;
				display: flex;
				align-items: center;

				.sex-input {
					background-color: #fff;
				}
			}
		}

	}

	.logOut {
		margin-top: 350rpx;

		.logOut-button {
			color: $uni-color-error;
		}
	}

	::v-deep .uni-data-checklist .checklist-group {
		justify-content: space-evenly;
		align-items: center;
	}

	::v-deep .uni-data-checklist .checklist-group .checklist-box .radio__inner {
		width: 55rpx;
		height: 55rpx;
	}

	::v-deep .uni-data-checklist .checklist-group .checklist-box .checklist-content .checklist-text {
		font-size: 45rpx
	}

	::v-deep .uni-list-item__content-title {
		font-family: PingFangSC-Regular;
		font-size: 32rpx;
		color: #272832;
		font-weight: 400;
	}
</style>