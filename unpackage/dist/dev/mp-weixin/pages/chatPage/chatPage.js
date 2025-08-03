"use strict";
const common_vendor = require("../../common/vendor.js");
const common_js_myfun = require("../../common/js/myfun.js");
const send = () => "../../components/send.js";
const _sfc_main = {
  components: {
    send
  },
  data() {
    return {
      msgs: [],
      imgMsg: [],
      oldTime: /* @__PURE__ */ new Date(),
      scrollToView: "",
      inputh: "60",
      animationData: {},
      nowPage: 0,
      //页码
      pageSize: 10,
      loading: "",
      isLoading: false,
      beginLoading: true,
      scrollHeight: 0,
      // scroll-view的高度
      scrollWidth: 0,
      // scroll-view的宽度
      screenWidth: 0,
      // 屏幕宽度
      screenHeight: 0,
      // 屏幕高度
      friendInfo: {
        fid: "",
        name: "",
        imgurl: ""
      },
      userInfo: {
        uid: "",
        name: "",
        token: "",
        imgurl: ""
      }
    };
  },
  onLoad(op) {
    this.getUserInfo(op);
    this.getMsg();
  },
  // onUnload() {
  // 	this.clearMsgs()
  // 	console.log(this.msgs);
  // },
  methods: {
    getUserInfo(op) {
      let info = this.$myfun.getUser();
      this.friendInfo = {
        fid: op.id,
        name: op.name,
        imgurl: op.imgurl
      };
      this.userInfo = {
        uid: info.id,
        name: info.name,
        token: info.token,
        imgurl: this.$serverUrl + info.imgurl
      };
    },
    //下拉加载动画，加载下一页
    nextPage() {
      if (this.nowPage > 0 && this.beginLoading) {
        this.isLoading = true;
        this.beginLoading = false;
        var animation = common_vendor.index.createAnimation({
          duration: 1e3,
          timingFunction: "step-start"
        });
        this.animation = animation;
        animation.scale(2, 2).rotate(45).step();
        this.animationData = animation.export();
        let i = 1;
        this.loading = setInterval(function() {
          animation.rotate(i * 30).step();
          this.animationData = animation.export();
          i++;
          this.getMsg(this.nowPage);
        }.bind(this), 100);
      }
    },
    backOne() {
      common_vendor.index.navigateBack({
        delta: 1
      });
    },
    // // 获取聊天数据
    getMsg(page) {
      common_vendor.index.request({
        url: this.$serverUrl + "/chat/getMsg",
        method: "POST",
        data: {
          uid: this.$myfun.getUser().id,
          fid: this.friendInfo.fid,
          nowPage: this.nowPage,
          pageSize: this.pageSize,
          token: this.$myfun.getUser().token
        },
        success: (res) => {
          let msg = res.data.result;
          console.log("getMsg", res);
          if (res.data.status == 200) {
            msg.forEach((item, index) => {
              item.imgurl = this.$serverUrl + item.imgurl;
              if (item.types == 1) {
                item.message = this.$serverUrl + item.message;
                this.imgMsg.unshift(item.message);
              }
              this.msgs.unshift(item);
            });
            if (msg.length == 10) {
              this.nowPage++;
            } else {
              this.nowPage = -1;
            }
            clearInterval(this.loading);
            this.isLoading = false;
            this.beginLoading = true;
            this.$nextTick(() => {
              let ind = msg.length - 1;
              setTimeout(() => {
                this.scrollToView = `msg${this.msgs[ind].id}`;
              }, 0);
            });
            clearInterval(this.loading);
            this.isLoading = false;
            this.beginLoading = true;
          } else if (res.data.status == 500) {
            common_vendor.index.showToast({
              title: "查询出错！",
              icon: "error",
              duration: 2500
            });
          } else if (data.status == 300) {
            common_vendor.index.showToast({
              title: "token过期，正在退出",
              icon: "error",
              duration: 2500,
              success: () => {
                this.$myfun.removeUserInfo();
                this.$myfun.toLogin();
              }
            });
          }
        }
      });
    },
    scrollToBottom() {
      this.$nextTick(() => {
        const query = common_vendor.index.createSelectorQuery();
        query.select(".chat-box").boundingClientRect();
        query.select(".chat-main").boundingClientRect();
        query.exec((res) => {
          const scrollViewHeight = res[0].height;
          const scrollContentHeight = res[1].height;
          if (scrollContentHeight > scrollViewHeight) {
            const scrollTop = scrollContentHeight - scrollViewHeight;
            this.scrollToView = scrollTop;
          }
        });
      });
      console.log(this.scrollToView);
    },
    changeTime(date) {
      return common_js_myfun.myfun.dateTime(date);
    },
    previewImg(e) {
      let index = 0;
      this.imgMsg.forEach((item, ind) => {
        if (this.imgMsg[ind] == e) {
          index = ind;
        }
      });
      console.log("previewImg", this.imgMsg);
      console.log("previewImgind", index);
      common_vendor.index.previewImage({
        current: index,
        urls: this.imgMsg,
        longPressActions: {
          itemList: ["发送给朋友", "保存图片", "收藏"],
          success: (data2) => {
            console.log("选中了第" + (data2.tapIndex + 1) + "个按钮,第" + (data2.index + 1) + "张图片");
            index = 0;
          },
          fail: function(err) {
            console.log(err.errMsg);
          }
        }
      });
    },
    clearMsgs() {
      this.msgs = [];
    },
    // 接收输入内容
    inputs(e) {
      this.receiveMsg(e, this.userInfo.uid, this.userInfo.imgurl, 0);
    },
    receiveMsg(e, id, imgurl, tip) {
      console.log("ips-e", e);
      let len = this.msgs.length;
      let data2 = {
        fromId: id,
        //	发送方id
        imgurl,
        message: e.message,
        types: e.types,
        //内容类型 (0文字，1图片链接，2音频链接...)
        time: /* @__PURE__ */ new Date(),
        //发送时间
        id: len
      };
      this.msgs.push(data2);
      if (e.types == 1) {
        this.imgMsg.push(e.message);
      }
      console.log("this.imgMsg", this.imgMsg);
      this.goBottom();
    },
    // 播放音频
    playVoice(e) {
      console.log("点击了播放");
      if (typeof e === "string" && e.trim() !== "") {
        const innerAudioContext = common_vendor.index.createInnerAudioContext();
        innerAudioContext.src = e;
        innerAudioContext.onPlay(() => {
          console.log("开始播放");
        });
        innerAudioContext.onEnded(() => {
          console.log("播放完成");
        });
        innerAudioContext.onError((error) => {
          console.error("播放错误", error.errMsg);
        });
        innerAudioContext.play();
      } else {
        console.log("无效的音频文件路径");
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
      console.log("map", e);
      console.log(this.msgs);
      common_vendor.index.openLocation({
        latitude: Number(e.latitude),
        longitude: Number(e.longitude),
        name: "" + e.name,
        address: "" + e.address,
        success: () => {
          console.log("success");
        },
        fail: (err) => {
          console.log(err);
        }
      });
    },
    getScreenHeight(e) {
      let topBarHeight = 0;
      let windowHeight = 0;
      let query = common_vendor.index.createSelectorQuery().in(this);
      query.select(".tob-bar").boundingClientRect((data2) => {
        topBarHeight = data2.height;
      }).exec();
      let systemInfo = common_vendor.index.getSystemInfoSync();
      windowHeight = systemInfo.windowHeight;
      this.inputh = windowHeight - topBarHeight;
      console.log("windowHeight:", this.windowHeight);
    },
    heights(e) {
      this.inputh = e;
      this.goBottom();
      console.log("height" + e);
    },
    goBottom(mp, p) {
      this.scrollToView = "";
      this.$nextTick(() => {
        let ind = this.msgs.length - 1;
        setTimeout(() => {
          this.scrollToView = `msg${this.msgs[ind].tip}`;
        }, 0);
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_dateformat2 = common_vendor.resolveComponent("uni-dateformat");
  const _easycom_uni_card2 = common_vendor.resolveComponent("uni-card");
  const _component_send = common_vendor.resolveComponent("send");
  (_easycom_uni_dateformat2 + _easycom_uni_card2 + _component_send)();
}
const _easycom_uni_dateformat = () => "../../uni_modules/uni-dateformat/components/uni-dateformat/uni-dateformat.js";
const _easycom_uni_card = () => "../../uni_modules/uni-card/components/uni-card/uni-card.js";
if (!Math) {
  (_easycom_uni_dateformat + _easycom_uni_card)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o((...args) => $options.backOne && $options.backOne(...args)),
    b: common_vendor.t($data.friendInfo.name),
    c: $data.animationData,
    d: $data.isLoading,
    e: common_vendor.f($data.msgs, (item, index, i0) => {
      return common_vendor.e({
        a: "3e81d262-0-" + i0,
        b: common_vendor.p({
          date: item.time,
          format: "yyyy年M月d日 hh:mm:ss",
          threshold: [6e4, 36e5]
        }),
        c: item.fromId == this.friendInfo.fid
      }, item.fromId == this.friendInfo.fid ? common_vendor.e({
        d: $data.friendInfo.imgurl,
        e: item.types == 0
      }, item.types == 0 ? {
        f: common_vendor.t(item.message),
        g: "3e81d262-1-" + i0,
        h: common_vendor.p({
          ["is-shadow"]: true
        })
      } : {}, {
        i: item.types == 1
      }, item.types == 1 ? {
        j: item.message,
        k: common_vendor.o(($event) => $options.previewImg(item.message), index),
        l: "3e81d262-2-" + i0,
        m: common_vendor.p({
          ["is-shadow"]: true
        })
      } : {}, {
        n: item.types == 2
      }, item.types == 2 ? {
        o: common_vendor.t(item.message.time + " ''"),
        p: common_vendor.o(($event) => $options.playVoice(item.message.voice), index),
        q: "3e81d262-3-" + i0,
        r: common_vendor.p({
          ["is-shadow"]: true
        })
      } : {}, {
        s: item.types == 3
      }, item.types == 3 ? {
        t: common_vendor.t(item.message.name),
        v: common_vendor.t(item.message.address),
        w: common_vendor.o(($event) => $options.openMap(item.message), index),
        x: "3e81d262-4-" + i0,
        y: common_vendor.p({
          ["is-shadow"]: true
        })
      } : {}) : common_vendor.e({
        z: this.userInfo.imgurl,
        A: item.types == 0
      }, item.types == 0 ? {
        B: common_vendor.t(item.message),
        C: "3e81d262-5-" + i0,
        D: common_vendor.p({
          ["is-shadow"]: true
        })
      } : {}, {
        E: item.types == 1
      }, item.types == 1 ? {
        F: item.message,
        G: common_vendor.o(($event) => $options.previewImg(item.message), index),
        H: "3e81d262-6-" + i0,
        I: common_vendor.p({
          ["is-shadow"]: true
        })
      } : {}, {
        J: item.types == 2
      }, item.types == 2 ? {
        K: common_vendor.t(item.message.time + " ''"),
        L: common_vendor.o(($event) => $options.playVoice(item.message.voice), index),
        M: "3e81d262-7-" + i0,
        N: common_vendor.p({
          ["is-shadow"]: true
        })
      } : {}, {
        O: item.types == 3
      }, item.types == 3 ? {
        P: common_vendor.t(item.message.name),
        Q: common_vendor.t(item.message.address),
        R: common_vendor.o(($event) => $options.openMap(item.message), index),
        S: "3e81d262-8-" + i0,
        T: common_vendor.p({
          ["is-shadow"]: true
        })
      } : {}), {
        U: index,
        V: "msg" + item.id
      });
    }),
    f: $data.inputh + "px",
    g: $data.scrollToView,
    h: common_vendor.o((...args) => $options.nextPage && $options.nextPage(...args)),
    i: common_vendor.o($options.inputs),
    j: common_vendor.o($options.heights)
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-3e81d262"], ["__file", "F:/jike/jikeApp/pages/chatPage/chatPage.vue"]]);
wx.createPage(MiniProgramPage);
