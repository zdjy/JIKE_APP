"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      isUser: false,
      userInfo: {
        id: "",
        avatar: "",
        name: "",
        explain: "",
        birth: "",
        time: "",
        sex: "",
        phone: "",
        email: "",
        token: ""
      },
      imgsrc: "",
      beforePassword: "",
      afterPassword: "",
      inputContent: "",
      //接收弹出层的值
      sexs: [{
        text: "男",
        value: 1
      }, {
        text: "女",
        value: 0
      }]
    };
  },
  onLoad(object) {
    this.userInfo.id = object.id;
    this.getUserInfo();
    this.userInfo.token = this.$myfun.getUser().token;
    console.log("地址栏", this.userInfo.id);
  },
  //  onPullDownRefresh() {
  //       this.getUserInfo()
  // },
  methods: {
    dateChange(e) {
      this.submitEdit(e, "birth", void 0);
    },
    logOut() {
      this.$myfun.removeUserInfo();
      this.toLogin();
    },
    getUserInfo() {
      const uid = this.$myfun.getUser().id;
      if (uid == this.userInfo.id) {
        this.isUser = true;
      } else {
        this.isUser = false;
      }
      common_vendor.index.request({
        url: this.$serverUrl + "/user/detail",
        method: "POST",
        data: {
          id: this.userInfo.id
        },
        success: (res) => {
          console.log("getUserInfo", res);
          let data = res.data.result;
          if (res.data.status == 200) {
            this.userInfo.avatar = this.$serverUrl + data.imgurl;
            this.userInfo.name = data.name;
            this.userInfo.explain = data.explain;
            this.userInfo.time = data.time;
            this.userInfo.email = data.email;
            this.userInfo.phone = data.phone;
            if (data.sex == "1") {
              this.userInfo.sex = "男";
            }
            if (data.sex == "0") {
              this.userInfo.sex = "女";
            }
            this.userInfo.birth = data.birth;
            this.imgsrc = data.imgurl;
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
    /**
     * @param {Object} data 要修改的内容
     * @param {Object} type	要修改的类型
     * @param {Object} pwd	用户密码
     */
    submitEdit(data, type, pwd) {
      common_vendor.index.request({
        url: this.$serverUrl + "/user/update",
        method: "POST",
        data: {
          id: this.userInfo.id,
          data,
          type,
          pwd,
          token: this.$myfun.getUser().token
        },
        success: (res) => {
          if (res.data.status == 200) {
            console.log("修改成功！", res);
            common_vendor.index.showToast({
              title: "修改成功！",
              icon: "success",
              duration: 2500
            });
          } else if (res.data.status == 500) {
            common_vendor.index.showToast({
              title: "修改出错！",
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
    chooseImg() {
      common_vendor.index.chooseImage({
        count: 1,
        //默认9
        sizeType: ["original", "compressed"],
        //可以指定是原图还是压缩图，默认二者都有
        sourceType: ["album", "camera"],
        //从相册选择
        success: (chooseImageRes) => {
          const tempFilePaths = chooseImageRes.tempFilePaths;
          tempFilePaths.forEach((item, index) => {
            console.log("item", index);
            common_vendor.index.uploadFile({
              url: this.$serverUrl + "/files/upload",
              //仅为示例，非真实的接口地址
              filePath: tempFilePaths[index],
              name: "file",
              fileType: "image",
              formData: {
                url: "user",
                name: this.userInfo.id + (/* @__PURE__ */ new Date()).getDate() + (/* @__PURE__ */ new Date()).getHours() + (/* @__PURE__ */ new Date()).getMinutes() + (/* @__PURE__ */ new Date()).getFullYear(),
                token: this.$myfun.getUser().token
              },
              success: (uploadFileRes) => {
                let backImgPath = this.$serverUrl + uploadFileRes.data;
                this.imgsrc = backImgPath;
                console.log("uploadFileRes", uploadFileRes.data);
                try {
                  common_vendor.index.setStorageSync("userInfo", {
                    "id": this.userInfo.id,
                    "name": this.userInfo.name,
                    "imgurl": uploadFileRes.data,
                    "token": this.userInfo.token
                  });
                } catch (e) {
                  console.log(e);
                }
                this.submitEdit(
                  uploadFileRes.data,
                  "imgurl",
                  void 0
                );
                this.getUserInfo();
              }
            });
          });
        }
      });
    },
    toLogin() {
      common_vendor.index.navigateTo({
        url: "/pages/signin/signin"
      });
    },
    backOne() {
      common_vendor.index.navigateBack({
        delta: 1
      });
    },
    crop() {
      this.$refs.cropper.crop().then((res) => {
        console.log(res);
      });
    },
    //选择图片
    // 打开对话框
    openPop(type) {
      this.popType = type;
      this.$refs.popup.open();
      if (type == 1) {
        this.inputContent = this.userInfo.explain;
      } else if (type == 2) {
        this.inputContent = this.userInfo.name;
      } else if (type == 3) {
        this.inputContent = this.userInfo.sex;
      } else if (type == 4) {
        this.inputContent = this.userInfo.phone;
      } else if (type == 5) {
        this.inputContent = this.userInfo.email;
      } else if (type == 6) {
        this.inputContent = this.userInfo.password;
      }
    },
    // 关闭对话框
    closePop() {
      this.$refs.popup.close();
      this.inputContent = "";
    },
    // 获取改变的值
    changeGet(e) {
      console.log("changeExplain", e);
      this.inputContent = e.detail.value;
    },
    //确认
    okInput(e) {
      if (this.popType == 1) {
        this.submitEdit(this.inputContent, "explain", void 0);
        this.userInfo.explain = this.inputContent;
        this.closePop();
      } else if (this.popType == 2) {
        this.submitEdit(this.inputContent, "name", void 0);
        try {
          common_vendor.index.setStorageSync("userInfo", {
            "id": this.userInfo.id,
            "name": this.inputContent,
            "imgurl": this.imgsrc,
            "token": this.userInfo.token
          });
          this.userInfo.name = this.inputContent;
          this.closePop();
        } catch (e2) {
          console.log(e2);
        }
      } else if (this.popType == 3) {
        this.submitEdit("" + this.inputContent, "sex", void 0);
        if (Number(this.inputContent) == Number("0")) {
          this.userInfo.sex = "女";
        }
        if (Number(this.inputContent) == Number("1")) {
          this.userInfo.sex = "男";
        }
        this.closePop();
      } else if (this.popType == 4) {
        const mobileRegex = /^1[3456789]\d{9}$/;
        const mobileNumber = this.inputContent;
        if (mobileRegex.test(mobileNumber)) {
          this.submitEdit(this.inputContent, "phone", void 0);
          this.userInfo.phone = Number(this.inputContent);
          this.closePop();
        } else {
          common_vendor.index.showToast({
            title: "请输入正确的手机号码！",
            duration: 2e3,
            icon: "none",
            success: (res) => {
              this.inputContent = this.userInfo.phone;
            }
          });
        }
      } else if (this.popType == 5) {
        const mobileRegex = /\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*/;
        const mobileNumber = this.inputContent;
        if (mobileRegex.test(mobileNumber)) {
          this.submitEdit(this.inputContent, "email", void 0);
          this.userInfo.email = this.inputContent;
          this.closePop();
        } else {
          common_vendor.index.showToast({
            title: "请输入正确的邮箱！",
            duration: 2e3,
            icon: "none",
            success: (res) => {
              this.inputContent = this.userInfo.email;
            }
          });
        }
      } else if (this.popType == 6) {
        if (this.beforePassword == "" && this.afterPassword != "") {
          common_vendor.index.showToast({
            title: "请输入修改前的密码！",
            icon: "none",
            duration: 2500
          });
          this.afterPassword = "";
          this.beforePassword = "";
        } else if (this.afterPassword == "" && this.beforePassword != "") {
          common_vendor.index.showToast({
            title: "请输入输入要修改的密码！",
            icon: "none",
            duration: 2500
          });
          this.afterPassword = "";
          this.beforePassword = "";
        } else if (this.afterPassword == "" && this.beforePassword == "") {
          common_vendor.index.showToast({
            title: "请输入密码！",
            icon: "none",
            duration: 2500
          });
          this.afterPassword = "";
          this.beforePassword = "";
        } else if (this.afterPassword != "" && this.beforePassword != "") {
          this.submitEdit(this.afterPassword, "pwd", this.beforePassword);
          this.afterPassword = "";
          this.beforePassword = "";
          this.closePop();
        }
      }
    }
  }
};
if (!Array) {
  const _easycom_uni_list_item2 = common_vendor.resolveComponent("uni-list-item");
  const _easycom_uni_dateformat2 = common_vendor.resolveComponent("uni-dateformat");
  const _easycom_uni_datetime_picker2 = common_vendor.resolveComponent("uni-datetime-picker");
  const _easycom_uni_list2 = common_vendor.resolveComponent("uni-list");
  const _easycom_uni_data_checkbox2 = common_vendor.resolveComponent("uni-data-checkbox");
  const _easycom_uni_easyinput2 = common_vendor.resolveComponent("uni-easyinput");
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  (_easycom_uni_list_item2 + _easycom_uni_dateformat2 + _easycom_uni_datetime_picker2 + _easycom_uni_list2 + _easycom_uni_data_checkbox2 + _easycom_uni_easyinput2 + _easycom_uni_popup2)();
}
const _easycom_uni_list_item = () => "../../uni_modules/uni-list/components/uni-list-item/uni-list-item.js";
const _easycom_uni_dateformat = () => "../../uni_modules/uni-dateformat/components/uni-dateformat/uni-dateformat.js";
const _easycom_uni_datetime_picker = () => "../../uni_modules/uni-datetime-picker/components/uni-datetime-picker/uni-datetime-picker.js";
const _easycom_uni_list = () => "../../uni_modules/uni-list/components/uni-list/uni-list.js";
const _easycom_uni_data_checkbox = () => "../../uni_modules/uni-data-checkbox/components/uni-data-checkbox/uni-data-checkbox.js";
const _easycom_uni_easyinput = () => "../../uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.js";
const _easycom_uni_popup = () => "../../uni_modules/uni-popup/components/uni-popup/uni-popup.js";
if (!Math) {
  (_easycom_uni_list_item + _easycom_uni_dateformat + _easycom_uni_datetime_picker + _easycom_uni_list + _easycom_uni_data_checkbox + _easycom_uni_easyinput + _easycom_uni_popup)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o((...args) => $options.backOne && $options.backOne(...args)),
    b: $data.userInfo.avatar,
    c: common_vendor.o($options.chooseImg),
    d: $data.isUser,
    e: common_vendor.p({
      link: true
    }),
    f: $data.userInfo.avatar,
    g: !$data.isUser,
    h: common_vendor.t($data.userInfo.name),
    i: common_vendor.o(($event) => $options.openPop(2)),
    j: $data.isUser,
    k: common_vendor.p({
      link: true
    }),
    l: common_vendor.t($data.userInfo.name),
    m: !$data.isUser,
    n: common_vendor.t($data.userInfo.explain),
    o: common_vendor.o(($event) => $options.openPop(1)),
    p: $data.isUser,
    q: common_vendor.p({
      link: true
    }),
    r: common_vendor.t($data.userInfo.explain),
    s: !$data.isUser,
    t: common_vendor.p({
      date: $data.userInfo.time,
      format: "yyyy年M月d日 hh:mm:ss"
    }),
    v: common_vendor.t($data.userInfo.sex),
    w: common_vendor.o(($event) => $options.openPop(3)),
    x: $data.isUser,
    y: common_vendor.p({
      link: true
    }),
    z: common_vendor.t($data.userInfo.sex),
    A: !$data.isUser,
    B: common_vendor.o($options.dateChange),
    C: common_vendor.o(($event) => $data.userInfo.birth = $event),
    D: common_vendor.p({
      type: "date",
      ["clear-icon"]: false,
      border: false,
      modelValue: $data.userInfo.birth
    }),
    E: $data.isUser,
    F: common_vendor.p({
      link: true
    }),
    G: common_vendor.p({
      date: $data.userInfo.birth,
      format: "yyyy年M月d日 hh:mm:ss"
    }),
    H: !$data.isUser,
    I: common_vendor.t($data.userInfo.phone),
    J: common_vendor.o(($event) => $options.openPop(4)),
    K: $data.isUser,
    L: common_vendor.p({
      link: true
    }),
    M: common_vendor.t($data.userInfo.phone),
    N: !$data.isUser,
    O: common_vendor.t($data.userInfo.email),
    P: common_vendor.o(($event) => $options.openPop(5)),
    Q: $data.isUser,
    R: common_vendor.p({
      link: true
    }),
    S: common_vendor.t($data.userInfo.email),
    T: !$data.isUser,
    U: common_vendor.o(($event) => $options.openPop(6)),
    V: $data.isUser,
    W: common_vendor.p({
      link: true
    }),
    X: common_vendor.p({
      border: false
    }),
    Y: this.popType == 1
  }, this.popType == 1 ? {
    Z: $data.inputContent,
    aa: common_vendor.o((...args) => $options.changeGet && $options.changeGet(...args)),
    ab: common_vendor.o((...args) => $options.closePop && $options.closePop(...args)),
    ac: common_vendor.o((...args) => $options.okInput && $options.okInput(...args))
  } : this.popType == 2 ? {
    ae: $data.inputContent,
    af: common_vendor.o((...args) => $options.changeGet && $options.changeGet(...args)),
    ag: common_vendor.o((...args) => $options.closePop && $options.closePop(...args)),
    ah: common_vendor.o((...args) => $options.okInput && $options.okInput(...args))
  } : this.popType == 3 ? {
    aj: common_vendor.o($options.changeGet),
    ak: common_vendor.p({
      value: $data.inputContent,
      localdata: $data.sexs
    }),
    al: common_vendor.o((...args) => $options.closePop && $options.closePop(...args)),
    am: common_vendor.o((...args) => $options.okInput && $options.okInput(...args))
  } : this.popType == 4 ? {
    ao: common_vendor.o(($event) => $data.inputContent = $event),
    ap: common_vendor.p({
      type: "number",
      placeholder: "请输入手机号",
      modelValue: $data.inputContent
    }),
    aq: common_vendor.o((...args) => $options.closePop && $options.closePop(...args)),
    ar: common_vendor.o((...args) => $options.okInput && $options.okInput(...args))
  } : this.popType == 5 ? {
    at: common_vendor.o($options.changeGet),
    av: common_vendor.o(($event) => $data.inputContent = $event),
    aw: common_vendor.p({
      placeholder: "请输入邮箱",
      modelValue: $data.inputContent
    }),
    ax: common_vendor.o((...args) => $options.closePop && $options.closePop(...args)),
    ay: common_vendor.o((...args) => $options.okInput && $options.okInput(...args))
  } : this.popType == 6 ? {
    aA: common_vendor.o(($event) => $data.beforePassword = $event),
    aB: common_vendor.p({
      type: "password",
      placeholder: "请输入修改前的密码",
      modelValue: $data.beforePassword
    }),
    aC: common_vendor.o(($event) => $data.afterPassword = $event),
    aD: common_vendor.p({
      type: "password",
      placeholder: "请输入要修改的密码",
      modelValue: $data.afterPassword
    }),
    aE: common_vendor.o((...args) => $options.closePop && $options.closePop(...args)),
    aF: common_vendor.o((...args) => $options.okInput && $options.okInput(...args))
  } : {}, {
    ad: this.popType == 2,
    ai: this.popType == 3,
    an: this.popType == 4,
    as: this.popType == 5,
    az: this.popType == 6,
    aG: common_vendor.sr("popup", "07dfaff6-20"),
    aH: common_vendor.p({
      type: "bottom",
      ["mask-click"]: false
    }),
    aI: this.isUser == true
  }, this.isUser == true ? {
    aJ: common_vendor.o((...args) => $options.logOut && $options.logOut(...args))
  } : {
    aK: common_vendor.o((...args) => $options.logOut && $options.logOut(...args))
  }, {
    aL: $data.isUser
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-07dfaff6"], ["__file", "F:/jike/jikeApp/pages/userDetails/userDetails.vue"]]);
wx.createPage(MiniProgramPage);
