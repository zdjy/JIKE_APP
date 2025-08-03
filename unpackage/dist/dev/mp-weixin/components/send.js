"use strict";
const common_vendor = require("../common/vendor.js");
const js_sdk_waPermission_permission = require("../js_sdk/wa-permission/permission.js");
const recorderManager = common_vendor.index.getRecorderManager();
common_vendor.index.createInnerAudioContext();
const emojis = () => "./emojis.js";
const _sfc_main = {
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
      sendMsg: "",
      type: 0,
      voiceTimer: "",
      //音频时长计时器
      voiceLength: 0,
      //音频时长
      pageY: 0
      //触摸时的坐标
    };
  },
  // onLoad() {
  // 	this.requestAndroidPermission('android.permission.ACCESS_FINE_LOCATION')
  // },
  // onShow() {
  // 	this.requestPermissions()
  // },
  methods: {
    async requestAndroidPermission(permisionID, e) {
      var result = await js_sdk_waPermission_permission.requestAndroidPermission(permisionID);
      if (result == 1) {
        this.voiceStart(e);
      }
    },
    startVoice(e) {
      this.requestAndroidPermission("android.permission.RECORD_AUDIO", e);
    },
    // 获取模块高度
    getEleHight() {
      const query = common_vendor.index.createSelectorQuery().in(this);
      query.select(".send").boundingClientRect((data) => {
        this.$emit("heights", data.height);
      }).exec();
    },
    //键盘语音互转
    record() {
      this.isRecords = !this.isRecords;
      this.isEmoji = false;
      this.isMore = false;
      this.noSendBtns();
      setTimeout(() => {
        this.getEleHight();
      }, 10);
    },
    //打开表情
    openEmoji() {
      this.isEmoji = !this.isEmoji;
      this.isMore = false;
      if (this.isRecords === true) {
        this.isRecords = false;
      }
      setTimeout(() => {
        this.getEleHight();
      }, 10);
    },
    //打开更多
    openMore() {
      this.isMore = !this.isMore;
      this.isEmoji = false;
      this.isRecords = false;
      this.noSendBtns();
      setTimeout(() => {
        this.getEleHight();
      }, 10);
    },
    sendBtns() {
      if (this.sendMsg.length >= 0) {
        this.sendBtn = true;
      }
    },
    noSendBtns() {
      this.sendBtn = false;
    },
    // 文字发送
    inputs(e) {
      this.sendBtns();
      var chatm = e;
      this.type = 0;
      var pos = chatm.indexOf("\n");
      if (pos != -1 && chatm.length >= 1) {
        this.sendMsgs(this.sendMsg, this.type);
      }
      console.log("chatm", e);
      if (chatm.length < 1) {
        this.noSendBtns();
      }
    },
    focus() {
      this.isMore = false;
    },
    emoji(e) {
      console.log(e);
      this.sendBtns();
      this.sendMsg += e;
      console.log("this.sendMsg" + this.sendMsg);
    },
    sendMsgs(msg, type) {
      let data = {
        message: msg,
        types: type
      };
      this.$emit("inputSend", data);
      setTimeout(() => {
        this.sendMsg = "";
        this.noSendBtns();
      }, 10);
    },
    //音频录制
    //开始
    voiceStart(e) {
      console.log("开始录制…………");
      this.isVoice = true;
      this.pageY = e.changedTouches[0].pageY;
      let i = 1;
      this.voiceTimer = setInterval(() => {
        this.voiceLength = i;
        i++;
        if (i > 60) {
          clearInterval(this.voiceTimer);
          this.endVoice();
        }
      }, 1e3);
      recorderManager.start();
    },
    //结束
    endVoice() {
      console.log("结束录制…………");
      clearInterval(this.voiceTimer);
      recorderManager.stop();
      recorderManager.onStop((res) => {
        let data = {
          voice: res.tempFilePath,
          time: this.voiceLength
        };
        if (this.isVoice == true) {
          this.sendMsgs(data, 2);
        }
        this.voiceLength = 0;
        this.isVoice = false;
      });
    },
    //终止录音
    delVoice(e) {
      if (this.pageY - e.changedTouches[0].pageY > 100) {
        this.isVoice = false;
      }
    },
    //定位功能
    chooseLocation() {
      common_vendor.index.chooseLocation({
        success: (res) => {
          let data = {
            name: res.name,
            address: res.address,
            latitude: res.latitude,
            longitude: res.longitude
          };
          this.sendMsgs(data, 3);
          console.log("位置名称：" + res.name);
          console.log("详细地址：" + res.address);
          console.log("纬度：" + res.latitude);
          console.log("经度：" + res.longitude);
        }
      });
    },
    // 图片/拍照功能
    chooseImg(e) {
      let count;
      let sourceType;
      if (e == 0) {
        count = 9;
        sourceType = "album";
      } else {
        count = 1;
        sourceType = "camera";
      }
      common_vendor.index.chooseImage({
        count,
        //默认9
        sizeType: ["original", "compressed"],
        //可以指定是原图还是压缩图，默认二者都有
        sourceType: [sourceType],
        //从相册选择
        success: (res) => {
          const filePaths = res.tempFilePaths;
          filePaths.forEach((item) => {
            this.sendMsgs(item, 1);
          });
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _component_emojis = common_vendor.resolveComponent("emojis");
  (_easycom_uni_easyinput2 + _component_emojis)();
}
const _easycom_uni_easyinput = () => "../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
if (!Math) {
  _easycom_uni_easyinput();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: this.isRecords == false
  }, this.isRecords == false ? {} : {}, {
    b: common_vendor.o((...args) => $options.record && $options.record(...args)),
    c: this.isRecords == false
  }, this.isRecords == false ? {
    d: common_vendor.o($options.inputs),
    e: common_vendor.o($options.focus),
    f: common_vendor.o(($event) => $data.sendMsg = $event),
    g: common_vendor.p({
      ["auto-blur"]: true,
      ["cursor-spacing"]: "10",
      type: "textarea",
      autoHeight: true,
      modelValue: $data.sendMsg
    })
  } : {
    h: common_vendor.o((...args) => $options.startVoice && $options.startVoice(...args)),
    i: common_vendor.o((...args) => $options.endVoice && $options.endVoice(...args)),
    j: common_vendor.o((...args) => $options.delVoice && $options.delVoice(...args))
  }, {
    k: common_vendor.o((...args) => $options.openEmoji && $options.openEmoji(...args)),
    l: $data.sendBtn,
    m: common_vendor.o(($event) => $options.sendMsgs(this.sendMsg, this.type)),
    n: !$data.sendBtn,
    o: common_vendor.o((...args) => $options.openMore && $options.openMore(...args)),
    p: common_vendor.o($options.emoji),
    q: common_vendor.p({
      height: 200
    }),
    r: $data.isEmoji,
    s: common_vendor.o(($event) => $options.chooseImg(0)),
    t: common_vendor.o(($event) => $options.chooseImg(1)),
    v: common_vendor.o((...args) => $options.chooseLocation && $options.chooseLocation(...args)),
    w: $data.isMore,
    x: common_vendor.t($data.voiceLength),
    y: $data.voiceLength / 0.6 + "%",
    z: $data.isVoice
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-289d9a21"], ["__file", "F:/jike/jikeApp/components/send.vue"]]);
wx.createComponent(Component);
