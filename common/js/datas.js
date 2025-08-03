export default {
	friends() {
		let friendArr = [{
				id: 1,
				imgurl: 'four.png',
				tip: 2,
				state: 0,
				email: '136489@weq.com',
				name: '加号',
				time: new Date(),
				news: 'sdad56ger4w65g1dsg156we156gwesdsada'
			},
			{
				id: 2,
				imgurl: 'four.png',
				email: '14889@weq.com',
				tip: 3,
				state: 0,
				name: 'User2',
				time: new Date(),
				news: 'sdad56ger4w65g1dsg156we156gwe'
			},
			{
				id: 3,
				imgurl: 'four.png',
				tip: 6,
				state: 0,
				email: '2222222@163.com',
				name: 'User3',
				time: new Date(),
				news: 'sdad56ger4w65g1dsg156we156gwesdsa54508'
			},
			{
				id: 4,
				imgurl: 'four.png',
				email: '2222222@163.com',
				tip: 5,
				state: 0,
				name: 'User4',
				time: new Date(),
				news: 'sdad56ger4w65g1dsg15we'
			}, {
				id: 5,
				imgurl: 'four.png',
				email: '2222222@163.com',
				tip: 5,
				state: 1,
				name: 'User4',
				time: new Date(),
				news: 'sdad56ger4w65g1dsg15we'
			}, {
				id: 6,
				imgurl: 'four.png',
				email: '2222222@163.com',
				tip: 5,
				state: 1,
				name: 'User4',
				time: new Date(),
				news: 'sdad56ger4w65g1dsg15we'
			}, {
				id: 7,
				imgurl: 'four.png',
				email: '223333@163.com',
				tip: 5,
				state: 1,
				name: 'User4',
				time: new Date(),
				news: 'sdad56ger4w65g1dsg15we'
			}, {
				id: 8,
				imgurl: 'four.png',
				email: '223333@163.com',
				tip: 5,
				state: 1,
				name: 'User4',
				time: new Date(),
				news: 'sdad56ger4w65g1dsg15we'
			}, {
				id: 9,
				imgurl: 'four.png',
				email: '22454@163.com',
				tip: 5,
				state: 1,
				name: 'User4',
				time: new Date(),
				news: 'sdad56ger4w65g1dsg15we'
			}, {
				id: 10,
				imgurl: 'four.png',
				email: '22454@163.com',
				tip: 5,
				state: 0,
				name: 'User4',
				time: new Date(),
				news: 'sdad56ger4w65g1dsg15we'
			}, {
				id: 11,
				imgurl: 'four.png',
				email: '22454@163.com',
				tip: 5,
				state: 0,
				name: 'User4',
				time: new Date(),
				news: 'sdad56ger4w65g1dsg15we+652'
			}, {
				id: 12,
				imgurl: 'four.png',
				email: '22454@qq.com',
				tip: 5,
				state: 0,
				name: 'User4',
				time: new Date(),
				news: 'sdad56ger4w65g1dsg15wess'
			}, {
				id: 13,
				imgurl: 'four.png',
				email: '22454@163.com',
				tip: 5,
				state: 1,
				name: 'User4',
				time: new Date(),
				news: 'sdad56ger4w65g1dsg15we'
			}
		]
		return friendArr
	},

	isFriend() {
		let isFriendArr = [{
				userid: 1,
				friend: 1
			},
			{
				userid: 1,
				friend: 2
			},
			{
				userid: 1,
				friend: 5
			},
			{
				userid: 1,
				friend: 8
			}
		]
	},

	message() {
		let messageArr = [
			{
				id: "a", //	用户id
				imgurl: 'one.png',
				message: 'three.png',
				types: 1, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date(), //发送时间
				tip: 0,
			},

			{
				id: "a", //	用户id
				imgurl: 'one.png',
				message: '只到文章标题列表布局排版时候,有的标题比较长显示不完,这个时候即又不想换行以,z这个时候AAA',
				types: 0, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date() - 1000 * 15, //发送时间
				tip: 1,
			},
			{
				id: "b", //	用户id
				imgurl: 'two.png',
				message: '只哈哈哈哈哈哈好好啊哈哦哈哈好好啊哈哦排版时候,有的标题比较长显示不完,这个',
				types: 0, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date() - 1000 * 60, //发送时间
				tip: 2,
			},
			{
				id: "b", //	用户id
				imgurl: 'two.png',
				message: '只哈哈哈哈哈哈好好啊哈哦哈哈好好啊哈哦排版时候,有的标题比较长显示不完,这个哦排版时候,有的标题比较长',
				types: 0, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date() - 1000 * 60 * 60, //发送时间
				tip: 3,
			},
			{
				id: "a", //	用户id
				imgurl: 'one.png',
				message: 'si.jpg',
				types: 1, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date() - 1000 * 60 * 58 * 24, //发送时间
				tip: 4,
			},
			{
				id: "a", //	用户id
				imgurl: 'one.png',
				message: '只哈哈哈哈哈哈好好啊哈哦哈哈好好啊哈哦排秦始皇说AA司机掉色三大个哦排版时候,有的标题比较长',
				types: 0, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date() - 1000 * 60 * 58 * 24, //发送时间
				tip: 5,
			},
			{
				id: "a", //	用户id
				imgurl: 'one.png',
				message: '只哈哈哈哈哈哈好好啊哈哦哈哈好好啊哈哦排秦始皇说AA司机掉色三大个哦排版时候,有的标题比较长',
				types: 0, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date() - 1000 * 60 * 58 * 24, //发送时间
				tip: 6,
			},
			{
				id: "b", //	用户id
				imgurl: 'two.png',
				message: '只哈过热我i猴儿以客观绕口令分ihowIE哦哈哈好三大sss手搜搜否哄我衣服诶我额我够个哦排版时候,有的标题比较长',
				types: 0, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date() - 1000 * 60 * 60 * 24, //发送时间
				tip: 7,
			},
			{
				id: "b", //	用户id
				imgurl: 'two.png',
				message: 'two.png',
				types: 1, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date() - 1000 * 60 * 60 * 24, //发送时间
				tip: 8,
			},
			{
				id: "b", //	用户id
				imgurl: 'two.png',
				message: '只哈哈哈哈哈哈好好啊哈哦哈哈好好啊哈哦排秦始皇说AA司机掉色三大个哦排版时候,有的标题比较长',
				types: 0, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date() - 1000 * 60 * 58 * 24, //发送时间
				tip: 9,
			},
			{
				id: "a", //	用户id
				imgurl: 'one.png',
				message: '只哈哈哈哈哈哈好好啊哈哦哈哈好好啊哈哦排秦始皇说AA司机掉色三大个哦排版时候,有的标题比较长',
				types: 0, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date() - 1000 * 60 * 60 * 60, //发送时间
				tip: 10,
			},
			{
				id: "a", //	用户id
				imgurl: 'one.png',
				message: '只哈哈哈哈哈哈好好啊哈哦哈哈好好啊哈哦排秦始皇说AA司机掉色三大个哦排版时候,有的标题比较长',
				types: 0, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date() - 1000 * 60 * 60 * 60, //发送时间
				tip: 11,
			},
			{
				id: "a", //	用户id
				imgurl: 'one.png',
				message: '只哈哈哈哈哈哈好好啊哈哦哈哈好好啊哈哦排秦始皇说AA司机掉色三大个哦排版时候,有的标题比较长',
				types: 0, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date() - 1000 * 60 * 60 * 60, //发送时间
				tip: 12,
			},
			{
				id: "a", //	用户id
				imgurl: 'one.png',
				message: {
					voice: 'a',
					time: 60
				},
				types: 2, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date(), //发送时间
				tip: 13,
			},
			{
				id: "b", //	用户id
				imgurl: 'two.png',
				message: {
					voice: 'b',
					time: 20
				},
				types: 2, //内容类型 (0文字，1图片链接，2音频链接...)
				time: new Date(), //发送时间
				tip: 14,
			},
			{
					id: "b", //	用户id
					imgurl: 'two.png',
					message: {
						name: '天安门城楼售票处',
						address: '东长安街天安门城楼内',
						latitude: 39.909473,
						longitude: 116.39730899999999
					},
					types: 3, //内容类型 (0文字，1图片链接，2音频链接...)
					time: new Date(), //发送时间
					tip: 15,
				},
				{
					id: "a", //	用户id
					imgurl: 'one.png',
					message: {
						name: '天安门城楼售票处天安门城楼售票处天安门城楼售票处',
						address: '东长安街天安门城楼内天安门城楼内天安门城楼内',
						latitude: 39.909473,
						longitude: 116.39730899999999
					},
					types: 3, //内容类型 (0文字，1图片链接，2音频链接...)
					time: new Date(), //发送时间
					tip: 16,
				},
		]
		return messageArr
	}

}