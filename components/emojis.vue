<template>
	<view class="emoji" :style="{height:height+'px'}">
		<view class="emoji-line" v-for="(line,i) in emojiData" :key="i">
			<view class="emoji-line-item" v-for="(item,index) in line" :key="index" @tap="clickEmoji(item)">
				{{item}}
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: "emojis",
		props:{
			height:{
				type:Number,
				default:260
			}
		},
		data() {
			return {
				emojiData: [

					["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣"],
					["😊", "😇", "🙂", "🙃", "😉", "😌", "😍", "🥰"],
					["😘", "😗", "😙", "😚", "😋", "😛", "😝", "😜"],
					["🤪", "🤨", "🧐", "🤓", "😎", "🤩", "🥳", "😏"],
					["😒", "😞", "😔", "😟", "😕", "🙁", "😣", "😖"],
					["😫", "😩", "🥺", "😢", "😭", "😤", "😠", "😡"],
					["🤬", "🤯", "😳", "🥵", "🥶", "😱", "😨", "😰"],
					["😥", "😓", "🤗", "🤔", "🤭", "🤫", "🤥", "😶"],
					["😐", "😑", "😬", "🙄", "😯", "😦", "😧", "😮"],
					["😲", "😴", "🤤", "😪", "😵", "🤐", "🥴", "🤢"],
					["🤮", "🤧", "😷", "🤒", "🤕", "🤑", "🤠", "😈"],
					["👿", "👹", "👺", "🤡", "💩", "👻", "💀", "☠"],
					["👽", "👾", "🤖", "🎃", "😺", "😸", "😹", "😻"],
					["😼", "😽", "🙀", "😿", "😾"]

				]
			};
		},
		methods: {
			clickEmoji(emoji) {
				this.$emit('emoji', emoji)
			}
		}
	}
</script>

<style lang="scss">

.emoji{
	width: 100%;
	// height: 460rpx;
	padding: 16rpx 12rpx;
	box-sizing: border-box;
	overflow: hidden;
	overflow-y: auto;
	.emoji-line{
		display: flex;
		.emoji-line-item{
			flex: 1;
			text-align: center;
			font-size: 40rpx;
			line-height: 68rpx;
		}
	}
}
</style>