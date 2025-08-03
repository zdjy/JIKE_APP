export default{
	//首页时间格式处理
	formatDateTime(isoDateString) {
	   // 创建一个Date对象，表示ISO 8601日期字符串
	   const date = new Date(isoDateString);
	
	   // 获取当前日期和时间
	   const now = new Date();
	
	   // 计算两个日期的时间差（以毫秒为单位）
	   const diff = now.getTime() - date.getTime();
	
	   // 将时间差转换为天数
	   const diffDays = Math.floor(diff / (1000 * 3600 * 24));
	
	   // 如果是今天的时间，返回小时和分钟
	   if (diffDays === 0) {
	      const hours = date.getHours();
	      const minutes = date.getMinutes();
	      return `${hours}:${minutes < 10 ? '0' : ''}${minutes}`;
	   }
	   // 如果是昨天的时间，返回“昨天”加上小时和分钟
	   else if (diffDays === 1) {
	      const hours = date.getHours();
	      const minutes = date.getMinutes();
	      return `昨天 ${hours}:${minutes < 10 ? '0' : ''}${minutes}`;
	   }
	   // 如果是昨天之前的时间，返回格式化的日期和时间
	   else {
	      const options = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' };
	      const formattedDate = new Intl.DateTimeFormat('en-US', options).format(date);
	      return formattedDate;
	   }
	},
	dateTime(date) {
		let old = new Date(date)
		let now = new Date()
		// 获取old具体时间
		let d = old.getTime()
		let h = old.getHours()
		let m = old.getMinutes()
		let Y = old.getFullYear()
		let M = old.getMonth() + 1
		let D = old.getDate() - 4
		// 获取now具体时间
		let nd = now.getTime()
		let nh = now.getHours()
		let nm = now.getMinutes()
		let nY = now.getFullYear()
		let nM = now.getMonth() + 1
		let nD = now.getDate()
		//当天时间
		if (D === nD && Y === nY && M === nM) {
			if (h < 10) {
				h = '0' + h
			}
			if (m < 10) {
				m = '0' + m
			}
			return h + ':' + m
		}
	
		//昨天时间
		if (D + 1 === nD && Y === nY && M === nM) {
			if (h < 10) {
				h = '0' + h
			}
			if (m < 10) {
				m = '0' + m
			}
			return '昨天' + h + ':' + m
		} else {
			//大于两天
			return Y + '/' + M + '/' + D
		}
	},
	spaceTime(old, now) {
		old = new Date(old)
		now = new Date(now)
	
		let told = old.getTime()
		let tnow = now.getTime()
		if (told > (tnow + 1000 * 60 * 5)) {
			return now
		} else {
			return ''
		}
	},
	
	debounce(fn, delay) {
		let timer = null;
		return function() {
			let context = this;
			let args = arguments;
			if (timer) {
				clearTimeout(timer);
				timer = null;
			}
			timer = setTimeout(() => {
				fn.apply(context, args);
			}, delay);
		}
	},
	
	// 获取用户详情信息
	getUser() {
		try {
			const info = uni.getStorageSync('userInfo')
			const userData = {
				id: info.id,
				token: info.token,
				name: info.name,
				imgurl: info.imgurl
			}
			return userData
		} catch (e) {
			//TODO handle the exception
			console.log(e);
		}
	},
	//移除用户信息缓存
	removeUserInfo() {
		try {
			uni.removeStorageSync('userInfo');
		} catch (e) {
			// error
			console.log(e);
		}
	},
	
	toLogin() {
		uni.navigateTo({
			url: '/pages/signin/signin'
		})
	},
	//文件夹使用时间
	fileName(e){
		let old = new Date(e)
		
		let Y = old.getFullYear()
		let M = old.getMonth()+1
		let D = old.getDate()
		
		if(M<10){
			M = '0' + M
		}
		if(D<10){
			D = '0' + D
		}
		return Y+M+D
		
	}
}
	