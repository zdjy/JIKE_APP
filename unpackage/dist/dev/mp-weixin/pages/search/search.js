"use strict";
const common_vendor = require("../../common/vendor.js");
const empty = () => "../../components/empty.js";
const _sfc_main = {
  components: {
    empty
  },
  data() {
    return {
      friendStatus: 1,
      search: "",
      infoArr: [],
      token: "",
      uid: ""
    };
  },
  onLoad() {
    this.getUserInfo();
  },
  methods: {
    // 获取用户详情信息
    getUserInfo() {
      common_vendor.index.getStorage({
        key: "userInfo",
        success: (res2) => {
          this.token = res2.data.token;
          this.uid = res2.data.id;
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
    // 获取关键词
    searchi(e2) {
      this.infoArr = [];
      if (e2.length > 0) {
        this.searchInfo(e2);
      }
      console.log(e2);
    },
    //查找关键词匹配用户
    searchInfo(e) {
      common_vendor.index.request({
        url: this.$serverUrl + "/search/user",
        method: "POST",
        data: {
          data: e,
          token: this.token
        },
        success: (res) => {
          console.log("search", res);
          let data = res.data;
          if (data.status == 200) {
            let arr = data.result;
            let exp = eval("/" + e + "/g");
            let filteredFriends = arr.filter((friend) => friend.name.includes(e) || friend.email.includes(e));
            filteredFriends.forEach((item) => {
              this.isFriend(item);
              item.imgurl = this.$serverUrl + item.imgurl;
              item.name = item.name.replace(exp, "<span style='color:#4AAAFF'>" + e + "</span>");
              item.email = item.email.replace(exp, "<span style='color:#4AAAFF'>" + e + "</span>");
            });
            common_vendor.index.showToast({
              title: "正在搜索中",
              icon: "loading",
              duration: 2e3
            });
            setTimeout(() => {
              this.infoArr = filteredFriends;
            }, 2e3);
            console.log("this.infoArr", this.infoArr);
          } else if (data.status == 500) {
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
                this.removeUserInfo();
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
    toAddPage(id) {
      common_vendor.index.navigateTo({
        url: "/pages/addUserHome/addUserHome?id=" + id
      });
    },
    toChat(id) {
      common_vendor.index.navigateTo({
        url: "/pages/chatPage/chatPage?id=" + id
      });
    },
    removeUserInfo() {
      try {
        common_vendor.index.removeStorageSync("userInfo");
      } catch (e2) {
        console.log(e2);
      }
    },
    // 判断是否为好友
    isFriend(e2) {
      common_vendor.index.request({
        url: this.$serverUrl + "/search/isFriend",
        method: "POST",
        data: {
          uid: this.uid,
          fid: e2._id,
          token: this.token
        },
        success: (res2) => {
          let data2 = res2.data;
          if (e2._id === this.uid) {
            e2.state = 5;
          } else {
            if (data2.status === 200) {
              e2.state = 0;
              console.log("isFriend", e2);
            } else if (data2.status === 500) {
              common_vendor.index.showToast({
                title: "查询出错！",
                icon: "error",
                duration: 2500
              });
            } else if (data2.status === 400) {
              e2.state = 1;
              console.log("isFriend", e2);
            }
          }
        }
      });
    },
    toSearchDetail(id) {
      common_vendor.index.navigateTo({
        url: "/pages/addUserHome/addUserHome?id=" + id
      });
    },
    toLogin() {
      common_vendor.index.navigateTo({
        url: "/pages/signin/signin"
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _component_empty = common_vendor.resolveComponent("empty");
  const _easycom_uni_list_item2 = common_vendor.resolveComponent("uni-list-item");
  const _easycom_uni_list2 = common_vendor.resolveComponent("uni-list");
  (_easycom_uni_search_bar2 + _component_empty + _easycom_uni_list_item2 + _easycom_uni_list2)();
}
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_uni_list_item = () => "../../uni_modules/uni-list/components/uni-list-item/uni-list-item.js";
const _easycom_uni_list = () => "../../uni_modules/uni-list/components/uni-list/uni-list.js";
if (!Math) {
  (_easycom_uni_search_bar + _easycom_uni_list_item + _easycom_uni_list)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o($options.searchi),
    b: common_vendor.o($options.backOne),
    c: common_vendor.o(($event) => this.search = $event),
    d: common_vendor.p({
      radius: "5",
      placeholder: "搜索用户",
      clearButton: "always",
      cancelButton: "always",
      modelValue: this.search
    }),
    e: $data.infoArr.length > 0
  }, $data.infoArr.length > 0 ? {} : {}, {
    f: common_vendor.f($data.infoArr, (item, index, i0) => {
      return common_vendor.e({
        a: item.imgurl,
        b: common_vendor.o(($event) => $options.toSearchDetail(item._id), item.id),
        c: item.name,
        d: item.email,
        e: item.state === 0
      }, item.state === 0 ? {
        f: common_vendor.o(($event) => $options.toChat(item._id), item.id)
      } : item.state === 1 ? {
        h: common_vendor.o(($event) => $options.toAddPage(item._id), item.id)
      } : {}, {
        g: item.state === 1,
        i: item.id,
        j: "c10c040c-3-" + i0 + ",c10c040c-2"
      });
    }),
    g: common_vendor.p({
      border: false
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-c10c040c"], ["__file", "F:/jike/jikeApp/pages/search/search.vue"]]);
wx.createPage(MiniProgramPage);
