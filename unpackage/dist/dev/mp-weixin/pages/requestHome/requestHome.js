"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      fRequestList: [],
      fRequestNum: ""
    };
  },
  onLoad() {
    this.getFriendRequest();
  },
  methods: {
    backOne() {
      common_vendor.index.navigateBack({
        delta: 1
      });
    },
    test() {
      console.log(this.fRequestList, "frl");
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
          if (res.data.status == 200) {
            for (let i = 0; i < data.length; i++) {
              data[i].imgurl = this.$serverUrl + data[i].imgurl;
              data[i].lastTime = this.$myfun.formatDateTime(data[i].lastTime);
              this.getLev(data, i);
            }
            setTimeout(() => {
              this.fRequestList = data;
              console.log(this.fRequestList, "this.fRequestList");
            }, 100);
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
    getLev(arr, i) {
      common_vendor.index.request({
        url: this.$serverUrl + "/index/getLastMsg",
        method: "POST",
        data: {
          uid: this.$myfun.getUser().id,
          fid: arr[i].id,
          token: this.$myfun.getUser().token
        },
        success: (res) => {
          let data = res.data.result;
          if (res.data.status == 200) {
            arr[i].msg = data.message;
            arr.splice(i, 1, arr[i]);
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
    rejectFriReq(fid) {
      common_vendor.index.request({
        url: this.$serverUrl + "/friend/delFriend",
        method: "POST",
        data: {
          uid: this.$myfun.getUser().id,
          fid,
          token: this.$myfun.getUser().token
        },
        success: (res) => {
          let data = res.data.result;
          if (res.data.status == 200) {
            this.fRequestList.forEach((item, index) => {
              if (item.id == fid) {
                this.fRequestList.splice(index, 1);
              }
            });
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
    agreeFriReq(fid) {
      common_vendor.index.request({
        url: this.$serverUrl + "/friend/upFriendState",
        method: "POST",
        data: {
          uid: this.$myfun.getUser().id,
          fid,
          token: this.$myfun.getUser().token
        },
        success: (res) => {
          let data = res.data.result;
          if (res.data.status == 200) {
            this.fRequestList.forEach((item, index) => {
              if (item.id == fid) {
                this.fRequestList.splice(index, 1);
              }
            });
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
    }
  }
};
if (!Array) {
  const _easycom_uni_card2 = common_vendor.resolveComponent("uni-card");
  _easycom_uni_card2();
}
const _easycom_uni_card = () => "../../uni_modules/uni-card/components/uni-card/uni-card.js";
if (!Math) {
  _easycom_uni_card();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o((...args) => $options.backOne && $options.backOne(...args)),
    b: common_vendor.f($data.fRequestList, (item, index, i0) => {
      return {
        a: common_vendor.t(item.msg),
        b: common_vendor.o(($event) => $options.agreeFriReq(item.id), index),
        c: common_vendor.o(($event) => $options.rejectFriReq(item.id), index),
        d: index,
        e: "7c4de349-0-" + i0,
        f: common_vendor.p({
          title: item.name,
          extra: item.lastTime,
          thumbnail: item.imgurl
        })
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-7c4de349"], ["__file", "F:/jike/jikeApp/pages/requestHome/requestHome.vue"]]);
wx.createPage(MiniProgramPage);
