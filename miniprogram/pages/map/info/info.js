let util = require('../../../util/util.js');
let wechat = require("../../../util/wechat");
let amap = require("../../../util/amap");
Page({
  data: {
    steps: [],
  },
  onLoad() {
    let steps = wx.getStorageSync("steps");
    this.setData({ steps })
  },
});
