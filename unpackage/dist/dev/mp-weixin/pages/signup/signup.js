"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      signupForm: {
        name: "",
        email: "",
        password: ""
      },
      rules: {
        name: {
          rules: [{
            required: true,
            errorMessage: "请填写用户名"
          }]
        },
        email: {
          rules: [
            {
              required: true,
              errorMessage: "邮箱不能为空"
            },
            {
              pattern: /\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*/,
              errorMessage: "请输入正确的邮箱"
            }
          ]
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
    signUp() {
      common_vendor.index.request({
        url: this.$serverUrl + "/signup/add",
        data: {
          mail: this.signupForm.email,
          name: this.signupForm.name,
          pwd: this.signupForm.password
        },
        sslVerify: false,
        method: "POST",
        success: (res) => {
          let status = res.data.status;
          if (status == 200) {
            common_vendor.index.showToast({
              title: "正在为您注册中",
              icon: "loading",
              duration: 2500
            });
            setTimeout(() => {
              this.toSignIn();
            }, 1e3);
          } else if (status == 500) {
            common_vendor.index.showToast({
              title: "服务器出错了！",
              icon: "error",
              duration: 2500
            });
          }
          console.log(res);
        },
        fail: (err) => {
          common_vendor.index.showToast({
            title: "注册失败！" + err,
            icon: "error",
            duration: 2e3
          });
        }
      });
    },
    //返回至登录页
    backOne() {
      common_vendor.index.navigateBack({
        delta: 1
      });
    },
    // 注册成功跳转至登录页
    submit(ref) {
      this.$refs[ref].validate().then((res) => {
        console.log("success", res);
        this.signUp();
      }).catch((err) => {
        console.log("err", err);
        common_vendor.index.showToast({
          title: "未知错误！" + err,
          duration: 2e3,
          icon: "error"
        });
      });
    },
    toSignIn() {
      common_vendor.index.showToast({
        title: "注册成功！",
        icon: "success",
        duration: 2e3,
        success: (res) => {
          common_vendor.index.navigateTo({
            url: "/pages/signin/signin"
          });
        }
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
    a: common_assets._imports_0,
    b: common_vendor.o((...args) => $options.backOne && $options.backOne(...args)),
    c: common_assets._imports_1,
    d: common_vendor.o(($event) => $data.signupForm.name = $event),
    e: common_vendor.p({
      type: "text",
      placeholder: "请取个名字",
      modelValue: $data.signupForm.name
    }),
    f: common_vendor.p({
      name: "name"
    }),
    g: common_vendor.o(($event) => $data.signupForm.email = $event),
    h: common_vendor.p({
      type: "text",
      placeholder: "请输入邮箱",
      modelValue: $data.signupForm.email
    }),
    i: common_vendor.p({
      name: "email"
    }),
    j: common_vendor.o(($event) => $data.signupForm.password = $event),
    k: common_vendor.p({
      type: "password",
      placeholder: "请输入密码",
      modelValue: $data.signupForm.password
    }),
    l: common_vendor.p({
      name: "password"
    }),
    m: common_vendor.o(($event) => $options.submit("form")),
    n: common_vendor.sr("form", "69533909-0"),
    o: common_vendor.p({
      modelValue: $data.signupForm,
      rules: $data.rules
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-69533909"], ["__file", "F:/jike/jikeApp/pages/signup/signup.vue"]]);
wx.createPage(MiniProgramPage);
