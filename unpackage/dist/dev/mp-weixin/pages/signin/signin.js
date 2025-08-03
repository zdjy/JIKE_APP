"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      loginForm: {
        account: "",
        password: "",
        token: ""
      },
      rules: {
        account: {
          rules: [{
            required: true,
            errorMessage: "请填写用户名"
          }]
        },
        password: {
          rules: [
            {
              required: true,
              errorMessage: "请填写密码"
            },
            {
              minLength: 5,
              maxLength: 10,
              errorMessage: "密码长度在 {minLength} 到 {maxLength} 个字符"
            },
            {
              pattern: /^[a-zA-Z0-9_]+$/,
              errorMessage: "密码只能包含字母、数字和下划线"
            }
          ]
        }
      }
    };
  },
  methods: {
    signIn() {
      common_vendor.index.request({
        url: this.$serverUrl + "/signin/match",
        data: {
          data: this.loginForm.account,
          pwd: this.loginForm.password
          // token:this.loginForm.token
        },
        sslVerify: false,
        method: "POST",
        success: (res) => {
          console.log("in", res);
          if (res.data[0].status == 200) {
            let data = res.data[0].data;
            try {
              common_vendor.index.setStorageSync("userInfo", { "id": data.id, "name": data.name, "imgurl": data.imgurl, "token": data.token });
            } catch (e) {
              console.log(e);
            }
            common_vendor.index.showToast({
              title: "登录中，请稍等",
              icon: "loading",
              duration: 2500
            });
            setTimeout(() => {
              this.toIndex(data.id);
            }, 1e3);
          } else if (res.data.status == 500) {
            common_vendor.index.showToast({
              title: "服务器出错了！",
              icon: "error",
              duration: 2500
            });
          } else if (res.data.status == 400) {
            common_vendor.index.showToast({
              title: "用户名或密码错误！",
              icon: "error",
              duration: 2500
            });
          }
        },
        fail: (err) => {
          console.log(err);
          common_vendor.index.showToast({
            title: "登录失败！" + err,
            icon: "error",
            duration: 2e3
          });
        }
      });
    },
    //跳转至注册页
    toSignUp() {
      common_vendor.index.navigateTo({
        url: "/pages/signup/signup"
      });
    },
    // 输入账户信息后跳转至首页
    toIndex(id) {
      common_vendor.index.showToast({
        title: "登录成功！",
        icon: "success",
        duration: 2e3,
        success: (res) => {
          common_vendor.index.reLaunch({
            url: "/pages/index/index?id=" + id
          });
        },
        fail: (err) => {
          common_vendor.index.showToast({
            title: "未知错误！" + err,
            icon: "error",
            duration: 2500
          });
        }
      });
    },
    submit(ref) {
      this.$refs[ref].validate().then((res) => {
        console.log("success", res);
        this.signIn();
      }).catch((err) => {
        console.log("err", err);
        common_vendor.index.showToast({
          title: "未知错误！" + err,
          duration: 2e3,
          icon: "error"
        });
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_forms_item2 = common_vendor.resolveComponent("uni-forms-item");
  const _easycom_uni_forms2 = common_vendor.resolveComponent("uni-forms");
  (_easycom_uni_easyinput2 + _easycom_uni_forms_item2 + _easycom_uni_forms2)();
}
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_forms_item = () => "../../uni_modules/uni-forms/components/uni-forms-item/uni-forms-item.js";
const _easycom_uni_forms = () => "../../uni_modules/uni-forms/components/uni-forms/uni-forms.js";
if (!Math) {
  (_easycom_uni_easyinput + _easycom_uni_forms_item + _easycom_uni_forms)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o((...args) => $options.toSignUp && $options.toSignUp(...args)),
    b: common_assets._imports_1,
    c: common_vendor.o(($event) => $data.loginForm.account = $event),
    d: common_vendor.p({
      type: "text",
      placeholder: "用户名/邮箱",
      modelValue: $data.loginForm.account
    }),
    e: common_vendor.p({
      name: "account"
    }),
    f: common_vendor.o(($event) => $data.loginForm.password = $event),
    g: common_vendor.p({
      type: "password",
      placeholder: "密码",
      modelValue: $data.loginForm.password
    }),
    h: common_vendor.p({
      name: "password"
    }),
    i: common_vendor.o(($event) => $options.submit("form")),
    j: common_vendor.sr("form", "bfeccbf4-0"),
    k: common_vendor.p({
      modelValue: $data.loginForm,
      rules: $data.rules
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-bfeccbf4"], ["__file", "F:/jike/jikeApp/pages/signin/signin.vue"]]);
wx.createPage(MiniProgramPage);
