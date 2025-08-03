"use strict";
const common_vendor = require("../vendor.js");
const myfun = {
  //首页时间格式处理
  formatDateTime(isoDateString) {
    const date = new Date(isoDateString);
    const now = /* @__PURE__ */ new Date();
    const diff = now.getTime() - date.getTime();
    const diffDays = Math.floor(diff / (1e3 * 3600 * 24));
    if (diffDays === 0) {
      const hours = date.getHours();
      const minutes = date.getMinutes();
      return `${hours}:${minutes < 10 ? "0" : ""}${minutes}`;
    } else if (diffDays === 1) {
      const hours = date.getHours();
      const minutes = date.getMinutes();
      return `昨天 ${hours}:${minutes < 10 ? "0" : ""}${minutes}`;
    } else {
      const options = { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" };
      const formattedDate = new Intl.DateTimeFormat("en-US", options).format(date);
      return formattedDate;
    }
  },
  dateTime(date) {
    let old = new Date(date);
    let now = /* @__PURE__ */ new Date();
    old.getTime();
    let h = old.getHours();
    let m = old.getMinutes();
    let Y = old.getFullYear();
    let M = old.getMonth() + 1;
    let D = old.getDate() - 4;
    now.getTime();
    now.getHours();
    now.getMinutes();
    let nY = now.getFullYear();
    let nM = now.getMonth() + 1;
    let nD = now.getDate();
    if (D === nD && Y === nY && M === nM) {
      if (h < 10) {
        h = "0" + h;
      }
      if (m < 10) {
        m = "0" + m;
      }
      return h + ":" + m;
    }
    if (D + 1 === nD && Y === nY && M === nM) {
      if (h < 10) {
        h = "0" + h;
      }
      if (m < 10) {
        m = "0" + m;
      }
      return "昨天" + h + ":" + m;
    } else {
      return Y + "/" + M + "/" + D;
    }
  },
  spaceTime(old, now) {
    old = new Date(old);
    now = new Date(now);
    let told = old.getTime();
    let tnow = now.getTime();
    if (told > tnow + 1e3 * 60 * 5) {
      return now;
    } else {
      return "";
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
    };
  },
  // 获取用户详情信息
  getUser() {
    try {
      const info = common_vendor.index.getStorageSync("userInfo");
      const userData = {
        id: info.id,
        token: info.token,
        name: info.name,
        imgurl: info.imgurl
      };
      return userData;
    } catch (e) {
      console.log(e);
    }
  },
  //移除用户信息缓存
  removeUserInfo() {
    try {
      common_vendor.index.removeStorageSync("userInfo");
    } catch (e) {
      console.log(e);
    }
  },
  toLogin() {
    common_vendor.index.navigateTo({
      url: "/pages/signin/signin"
    });
  },
  //文件夹使用时间
  fileName(e) {
    let old = new Date(e);
    let Y = old.getFullYear();
    let M = old.getMonth() + 1;
    let D = old.getDate();
    if (M < 10) {
      M = "0" + M;
    }
    if (D < 10) {
      D = "0" + D;
    }
    return Y + M + D;
  }
};
exports.myfun = myfun;
