"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      isShow: true,
      addText: "申请添加为好友",
      userInfo: {
        avatar: "",
        name: "",
        sex: "",
        id: "",
        explain: ""
      },
      uid: "",
      token: "",
      uname: ""
    };
  },
  onLoad(option) {
    this.getUsers();
    this.getUserInfo(option.id);
  },
  methods: {
    moreDetail() {
      common_vendor.index.navigateTo({
        url: "/pages/userDetails/userDetails?id=" + this.userInfo.id
      });
    },
    getUsers() {
      let info = this.$myfun.getUser();
      this.uid = info.id;
      this.token = info.token;
      this.uname = info.name;
      this.addText = this.uname + " " + this.addText;
    },
    addFriend() {
      common_vendor.index.request({
        url: this.$serverUrl + "/friend/applyFriend",
        method: "POST",
        data: {
          uid: this.uid,
          fid: this.userInfo.id,
          token: this.token,
          msg: this.addText
        },
        success: (res) => {
          console.log("getUserInfo", res);
          res.data.result;
          if (res.data.status == 200) {
            common_vendor.index.showToast({
              title: "好友请求发送成功",
              icon: "success",
              duration: 2500,
              success: (res2) => {
                this.closePopup();
              }
            });
          } else if (res.data.status == 500) {
            common_vendor.index.showToast({
              title: "服务器出错了！",
              icon: "error",
              duration: 2500
            });
          } else if (res.data.status == 300) {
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
    getUserInfo(id) {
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
            this.userInfo.avatar = this.$serverUrl + data.imgurl;
            this.userInfo.name = data.name;
            this.userInfo.id = data._id;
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
    // 回到上一页
    backOne() {
      common_vendor.index.navigateBack({
        delta: 1
      });
    },
    openAddBox() {
      this.isShow = false;
      this.$refs.popup.open();
    },
    closePopup() {
      this.$refs.popup.close();
      this.isShow = true;
    },
    toLogin() {
      common_vendor.index.navigateTo({
        url: "/pages/signin/signin"
      });
    },
    removeUserInfo() {
      try {
        common_vendor.index.removeStorageSync("userInfo");
      } catch (e) {
        console.log(e);
      }
    }
  }
};
if (!Array) {
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  _easycom_uni_popup2();
}
const _easycom_uni_popup = () => "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
if (!Math) {
  _easycom_uni_popup();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0,
    b: common_vendor.o((...args) => $options.backOne && $options.backOne(...args)),
    c: common_assets._imports_1$1,
    d: common_vendor.o((...args) => $options.moreDetail && $options.moreDetail(...args)),
    e: $data.userInfo.avatar,
    f: $data.userInfo.avatar,
    g: $data.isShow,
    h: common_vendor.t($data.userInfo.name),
    i: common_vendor.t($data.userInfo.explain),
    j: $data.isShow,
    k: common_vendor.o((...args) => $options.openAddBox && $options.openAddBox(...args)),
    l: $data.isShow,
    m: $data.userInfo.avatar,
    n: common_vendor.t($data.userInfo.name),
    o: $data.addText,
    p: common_vendor.o(($event) => $data.addText = $event.detail.value),
    q: common_vendor.o((...args) => $options.closePopup && $options.closePopup(...args)),
    r: common_vendor.o((...args) => $options.addFriend && $options.addFriend(...args)),
    s: common_vendor.sr("popup", "047df9b9-0"),
    t: common_vendor.o($options.closePopup),
    v: common_vendor.p({
      type: "bottom",
      ["background-color"]: "#fff",
      ["mask-background-color"]: "rgba(255,228,49,0.7);"
    }),
    w: common_vendor.o(() => {
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-047df9b9"], ["__file", "F:/jike/jikeApp/pages/addUserHome/addUserHome.vue"]]);
wx.createPage(MiniProgramPage);
