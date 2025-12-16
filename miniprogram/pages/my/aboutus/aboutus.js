// pages/about/about.js
const db = wx.cloud.database();

Page({
  data: {
    developer: {
      items: [] // 初始化 items 数组
    },
  },
  onLoad: function () {
    this.getDeveloperInfo();
  },
  getDeveloperInfo: function () {
    db.collection('zyzl_aboutus').get().then(res => {
      const developerData = res.data[0]; // 只有一条数据
      const items = [
        { title: '开发者', text: developerData.name },
        { title: '所属单位', text: developerData.college },
        { title: '开发者邮箱', text: developerData.email },
        // 添加其他信息
      ];
      this.setData({
        'developer.img': developerData.wximg,
        'developer.version': developerData.version,
        'developer.items': items, // 设置 items 数组
      });
    }).catch(err => {
      console.error('获取开发者信息失败：', err);
    });
  },
  previewQrCode: function () {
    // 用户长按二维码时触发的事件处理函数
    wx.previewImage({
      urls: [this.data.developer.img],
    });
  },
});
