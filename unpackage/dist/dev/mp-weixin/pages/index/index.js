"use strict";
const common_vendor = require("../../common/vendor.js");
const common_js_myfun = require("../../common/js/myfun.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      // noInfomation:false,
      status: "more",
      contentText: {
        contentdown: "您还没有好友",
        contentrefresh: "加载中",
        contentnomore: "您还没有好友"
      },
      isShow: false,
      friends: "",
      userInfo: {
        avatar: "",
        name: "",
        uid: "",
        explain: ""
      },
      fRequestNum: 0,
      fRequestTime: "",
      friendList: []
    };
  },
  onShow() {
    this.getFriendList();
    this.getUserInfo();
    this.getUserInfos(this.userInfo.uid);
    this.getFriendRequest();
  },
  onLoad(option) {
    this.getFriendList();
    this.getUserInfo();
    this.getUserInfos(option.id);
    this.getFriendRequest();
  },
  computed: {
    noInfomation() {
      if (this.friendList.length == 0 && this.fRequestNum == 0) {
        return true;
      } else {
        return false;
      }
    }
  },
  methods: {
    refresh() {
      this.status = "loading";
      setTimeout(() => {
        this.getUserInfo();
        this.getUserInfos(this.userInfo.uid);
        this.getFriendRequest();
        this.getFriendList();
      }, 1500);
      setTimeout(() => {
        this.status = "more";
      }, 1600);
    },
    loOut() {
      common_vendor.index.showToast({
        title: "退出账号中",
        icon: "loading",
        duration: 2500,
        success: (res) => {
          this.toLogin();
          this.$myfun.removeUserInfo();
        }
      });
    },
    openUserBox() {
      this.isShow = false;
      this.$refs.userPopup.open();
    },
    closeUserBox() {
      this.$refs.userPopup.close();
      this.isShow = true;
    },
    getUserInfos(id) {
      this.userInfo.uid = id;
      common_vendor.index.request({
        url: this.$serverUrl + "/user/detail",
        method: "POST",
        data: {
          id
        },
        success: (res) => {
          console.log("getUserInfo", res);
          let data = res.data.result;
          if (res.data.status == 200) {
            this.userInfo.explain = data.explain;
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
                this.toLogin();
              }
            });
          }
        }
      });
    },
    // 获取用户详情信息
    getUserInfo() {
      common_vendor.index.getStorage({
        key: "userInfo",
        success: (res) => {
          this.userInfo.avatar = this.$serverUrl + res.data.imgurl;
          this.userInfo.name = res.data.name;
          this.userInfo.uid = res.data.id;
        },
        fail: (err) => {
          common_vendor.index.showToast({
            title: "加载用户信息错误！",
            icon: "error",
            duration: 2500,
            success: () => {
              this.removeUserInfo();
              this.toLogin();
            }
          });
        }
      });
    },
    getFriendList() {
      common_vendor.index.request({
        url: this.$serverUrl + "/index/getFriend",
        method: "POST",
        data: {
          uid: this.$myfun.getUser().id,
          state: 0,
          token: this.$myfun.getUser().token
        },
        success: (res) => {
          let data = res.data.result;
          console.log(data, "this.fRequestList");
          if (res.data.status == 200) {
            let uniqueArr = Array.from(new Set(data.map((item) => JSON.stringify(item))));
            uniqueArr = uniqueArr.map((item) => JSON.parse(item));
            console.log(uniqueArr, "uni");
            for (let i = 0; i < uniqueArr.length; i++) {
              uniqueArr[i].imgurl = this.$serverUrl + uniqueArr[i].imgurl;
              uniqueArr[i].lastTime = this.$myfun.formatDateTime(uniqueArr[i].lastTime);
            }
            common_vendor.index.showToast({
              title: "数据加载中",
              icon: "loading",
              duration: 2e3
            });
            setTimeout(() => {
              this.friendList = uniqueArr;
              this.friendList.forEach((item, index) => {
                this.getLastMsg(this.friendList, index);
                this.getUnreadMsgNum(this.friendList, index);
              });
            }, 800);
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
    getFriendRequest() {
      common_vendor.index.request({
        url: this.$serverUrl + "/index/getFriend",
        method: "POST",
        data: {
          uid: this.$myfun.getUser().id,
          state: 1,
          token: this.$myfun.getUser().token
        },
        success: (res) => {
          let data = res.data.result;
          console.log("indexreq", res);
          this.fRequestNum = data.length;
          if (res.data.status == 200) {
            if (data.length > 0) {
              this.fRequestTime = data[0].lastTime;
              for (let i = 0; i < data[i].length; i++) {
                if (this.fRequestTime < data.lastTime) {
                  this.fRequestTime = data[i].lastTime;
                }
              }
              this.fRequestTime = this.$myfun.formatDateTime(this.fRequestTime);
            }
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
    getLastMsg(arr, i) {
      common_vendor.index.request({
        url: this.$serverUrl + "/index/getLastMsg",
        method: "POST",
        data: {
          uid: this.$myfun.getUser().id,
          fid: arr[i].id,
          token: this.$myfun.getUser().token
        },
        success: (res) => {
          console.log("getLastMsg", res);
          let data = res.data.result;
          if (res.data.status == 200) {
            if (data.types == 0)
              ;
            else if (data.types == 1) {
              data.message = "[图片]";
            } else if (data.types == 2) {
              data.message = "[语音]";
            } else if (data.types == 3) {
              data.message = "[位置]";
            }
            arr[i].msg = data.message;
            arr.splice(i, 1, arr[i]);
            console.log("------->", this.friendList);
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
    getUnreadMsgNum(arr, i) {
      common_vendor.index.request({
        url: this.$serverUrl + "/index/unreadMsg",
        method: "POST",
        data: {
          uid: this.$myfun.getUser().id,
          fid: arr[i].id,
          token: this.$myfun.getUser().token
        },
        success: (res) => {
          console.log("getUnreadMsgNum", res);
          let data = res.data.result;
          if (res.data.status == 200) {
            arr[i].unRdNum = data;
            arr.splice(i, 1, arr[i]);
            console.log("-------getUnreadMsgNum>", this.friendList);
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
    removeUserInfo() {
      try {
        common_vendor.index.removeStorageSync("userInfo");
      } catch (e) {
        console.log(e);
      }
    },
    toUserDetail() {
      common_vendor.index.navigateTo({
        url: "/pages/userDetails/userDetails?id=" + this.userInfo.uid
      });
      this.closeUserBox();
    },
    toFriendRequest() {
      common_vendor.index.navigateTo({
        url: "/pages/requestHome/requestHome?id=" + this.userInfo.uid
      });
    },
    // getFriends() {
    // 	this.friends = datas.friends()
    // 	console.log(this.friends);
    // },
    changeTime(date) {
      return common_js_myfun.myfun.dateTime(date);
    },
    toLogin() {
      common_vendor.index.navigateTo({
        url: "/pages/signin/signin"
      });
    },
    toSearch() {
      common_vendor.index.navigateTo({
        url: "/pages/search/search?id=" + this.userInfo.uid
      });
    },
    toChatPage(data) {
      common_vendor.index.navigateTo({
        url: "/pages/chatPage/chatPage?id=" + data.id + "&name=" + data.name + "&imgurl=" + data.imgurl
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_list_chat2 = common_vendor.resolveComponent("uni-list-chat");
  const _easycom_uni_load_more2 = common_vendor.resolveComponent("uni-load-more");
  const _easycom_uni_list2 = common_vendor.resolveComponent("uni-list");
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  (_easycom_uni_list_chat2 + _easycom_uni_load_more2 + _easycom_uni_list2 + _easycom_uni_popup2)();
}
const _easycom_uni_list_chat = () => "../../uni_modules/uni-list/components/uni-list-chat/uni-list-chat.js";
const _easycom_uni_load_more = () => "../../uni_modules/uni-load-more/components/uni-load-more/uni-load-more.js";
const _easycom_uni_list = () => "../../uni_modules/uni-list/components/uni-list/uni-list.js";
const _easycom_uni_popup = () => "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
if (!Math) {
  (_easycom_uni_list_chat + _easycom_uni_load_more + _easycom_uni_list + _easycom_uni_popup)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.userInfo.avatar,
    b: common_vendor.o((...args) => $options.openUserBox && $options.openUserBox(...args)),
    c: common_assets._imports_0$1,
    d: common_vendor.o((...args) => $options.toSearch && $options.toSearch(...args)),
    e: common_vendor.o((...args) => $options.toSearch && $options.toSearch(...args)),
    f: common_vendor.o($options.toFriendRequest),
    g: common_vendor.p({
      clickable: true,
      title: "好友请求",
      avatar: "../../static/images/index/apply.png",
      note: "您收到一条新的好友请求",
      time: $data.fRequestTime,
      ["badge-text"]: $data.fRequestNum,
      ["show-badge"]: true,
      ["custom-style"]: {
        "display": $data.fRequestNum > 0 ? "block" : "none"
      }
    }),
    h: common_vendor.f($data.friendList, (item, index, i0) => {
      return {
        a: index,
        b: common_vendor.o(($event) => $options.toChatPage(item), index),
        c: "1cf27b2a-2-" + i0 + ",1cf27b2a-0",
        d: common_vendor.p({
          clickable: true,
          title: item.name,
          note: item.msg,
          avatar: item.imgurl,
          time: item.lastTime,
          ["badge-text"]: item.unRdNum,
          ["show-badge"]: true,
          ["custom-style"]: {
            "display": item.unRdNum > 0 ? "block" : "none"
          }
        })
      };
    }),
    i: common_vendor.p({
      status: $data.status,
      iconType: "auto",
      color: "rgba(134, 111, 70, 1.0)",
      ["content-text"]: $data.contentText
    }),
    j: common_vendor.o((...args) => $options.refresh && $options.refresh(...args)),
    k: $options.noInfomation,
    l: common_vendor.p({
      border: false
    }),
    m: $data.userInfo.avatar,
    n: common_vendor.t($data.userInfo.name),
    o: common_vendor.t($data.userInfo.explain),
    p: common_vendor.o((...args) => $options.toUserDetail && $options.toUserDetail(...args)),
    q: common_vendor.o((...args) => $options.loOut && $options.loOut(...args)),
    r: common_vendor.sr("userPopup", "1cf27b2a-4"),
    s: common_vendor.p({
      type: "bottom",
      ["background-color"]: "rgba(255,228,49,1);",
      ["mask-background-color"]: "rgba(0, 0, 0, 0.1);"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1cf27b2a"], ["__file", "F:/jike/jikeApp/pages/index/index.vue"]]);
wx.createPage(MiniProgramPage);
