"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      id: "h48u2309y23823gnroi",
      img: []
    };
  },
  methods: {
    friend() {
      common_vendor.index.request({
        url: "http://192.168.0.104:3000/index/unreadMsg",
        data: {
          uid: "6613b59bde6f9e76a0f592c8",
          fid: "661531bafcb044fd61a08788"
          // state:1
          // msg:'nick请求添加为好友'
        },
        method: "POST",
        success: (data) => {
          console.log(data);
        },
        fail: (err) => {
          console.log(err);
        }
      });
    },
    upload() {
      common_vendor.index.chooseImage({
        count: 9,
        //默认9
        sizeType: ["original", "compressed"],
        //可以指定是原图还是压缩图，默认二者都有
        sourceType: ["album", "camera"],
        //从相册选择
        success: (chooseImageRes) => {
          let url = this.$myfun.fileName(/* @__PURE__ */ new Date());
          const tempFilePaths = chooseImageRes.tempFilePaths;
          tempFilePaths.forEach((item, index) => {
            console.log("item", index);
            const uploadTask = common_vendor.index.uploadFile({
              url: this.$serverUrl + "/files/upload",
              //仅为示例，非真实的接口地址
              filePath: tempFilePaths[index],
              // headers: {'Content-Type': 'multipart/form-data'},
              name: "file",
              formData: {
                url,
                name: (/* @__PURE__ */ new Date()).getTime() + this.id + index
              },
              success: (uploadFileRes) => {
                console.log("uploadFileRes", uploadFileRes);
                let path = this.$serverUrl + uploadFileRes.data;
                this.img.push(path);
              }
            });
            uploadTask.onProgressUpdate((res) => {
              console.log("上传进度" + res.progress);
              console.log("已经上传的数据长度" + res.totalBytesSent);
              console.log("预期需要上传的数据总长度" + res.totalBytesExpectedToSend);
            });
          });
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o((...args) => $options.upload && $options.upload(...args)),
    b: common_vendor.f($data.img, (item, index, i0) => {
      return {
        a: index,
        b: item
      };
    }),
    c: common_vendor.o((...args) => $options.friend && $options.friend(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__file", "F:/jike/jikeApp/pages/test/test.vue"]]);
wx.createPage(MiniProgramPage);
