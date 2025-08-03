// #ifndef VUE3
import Vue from 'vue'
import App from './App'

Vue.config.productionTip = false
App.mpType = 'app'


const app = new Vue({
	...App
})
app.$mount()
// #endif

// #ifdef VUE3
import {
	createSSRApp
} from 'vue'
import App from './App.vue'
import myfun from './common/js/myfun.js'
import SocketPlugin from '@/components/socket/socket.js';
// import * as io from './components/socket/socket.js'
export function createApp() {
	const app = createSSRApp(App)
	app.config.globalProperties.$serverUrl = 'http://192.168.0.105:3000';
	app.config.globalProperties.$myfun = myfun;
	app.use(SocketPlugin);
	// app.config.globalProperties.$socket = new SocketPlugin();
	return {
		app
	}
}

// #endif