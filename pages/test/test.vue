<template>
	<view>
		<view class="upload" @tap="upload">
			上传图片
		</view>
		<image v-for="(item,index) in img" :key="index" :src="item"></image>
		<view class="friend" @tap="friend" style="margin-top: 30px;">
			friend
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				id: 'h48u2309y23823gnroi',
				img: []
			};
		},
		methods: {
			friend(){
				uni.request({
					url: 'http://192.168.0.104:3000/index/unreadMsg',
					data: {
						uid:'6613b59bde6f9e76a0f592c8',
						fid:'661531bafcb044fd61a08788',
						// state:1
						// msg:'nick请求添加为好友'
					},
					method: 'POST',
					success: (data) => {
						//this.user=data.data;
						console.log(data);
						// let token = data.data[0].data.token
						// console.log(token);
					},
					fail: (err)=>{
						console.log(err)
					}
				})
			},
			upload() {
				uni.chooseImage({
					count: 9, //默认9
					sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
					sourceType: ['album', 'camera'], //从相册选择
					success: (chooseImageRes) => {
						let url = this.$myfun.fileName(new Date())
						const tempFilePaths = chooseImageRes.tempFilePaths;
						tempFilePaths.forEach((item, index) => {
							console.log('item',index);
							const uploadTask = uni.uploadFile({
								url: this.$serverUrl + '/files/upload', //仅为示例，非真实的接口地址
								filePath: tempFilePaths[index],
								// headers: {'Content-Type': 'multipart/form-data'},
								name: 'file',
								formData: {
									url: url,
									name: new Date().getTime() + this.id + index
								},
								success: (uploadFileRes) => {
									console.log('uploadFileRes',uploadFileRes);
									let path = this.$serverUrl + uploadFileRes.data
									this.img.push(path)
									// console.log(uploadFileRes.data);
								}
							});

							uploadTask.onProgressUpdate((res) => {
								console.log('上传进度' + res.progress);
								console.log('已经上传的数据长度' + res.totalBytesSent);
								console.log('预期需要上传的数据总长度' + res.totalBytesExpectedToSend);

								// 测试条件，取消上传任务。
								// if (res.progress > 50) {
								// 	uploadTask.abort();
								// }
							});
						})

					}
				});
			}
		},
	}
</script>

<style lang="scss">

</style>