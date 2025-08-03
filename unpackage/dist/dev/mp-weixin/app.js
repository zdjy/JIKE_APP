"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const common_js_myfun = require("./common/js/myfun.js");
if (!Math) {
  "./pages/signin/signin.js";
  "./pages/signup/signup.js";
  "./pages/index/index.js";
  "./pages/search/search.js";
  "./pages/addUserHome/addUserHome.js";
  "./pages/userDetails/userDetails.js";
  "./pages/requestHome/requestHome.js";
  "./pages/chatPage/chatPage.js";
  "./pages/test/test.js";
}
const _sfc_main = {
  onLaunch: function() {
    console.warn("当前组件仅支持 uni_modules 目录结构 ，请升级 HBuilderX 到 3.1.0 版本以上！");
    console.log("App Launch");
  },
  onShow: function() {
    console.log("App Show");
  },
  onHide: function() {
    console.log("App Hide");
  }
};
const App = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__file", "F:/jike/jikeApp/App.vue"]]);
function createApp() {
  const app = common_vendor.createSSRApp(App);
  app.config.globalProperties.$serverUrl = "http://192.168.0.105:3000";
  app.config.globalProperties.$myfun = common_js_myfun.myfun;
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
