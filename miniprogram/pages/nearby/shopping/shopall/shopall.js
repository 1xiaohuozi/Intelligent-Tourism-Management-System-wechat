// pages/nearby/shopping/shopping.js
const db = wx.cloud.database();

Page({
  data: {
    nearbyList: [], // 存储从数据库获取到的商品列表数据
    keyword: "", // 搜索关键词
    name: "" // 保存景点名称
  },

  onLoad: function () {
    // 在页面加载时获取商品列表数据
    this.getShoppingList();
  },

  getShoppingList: function () {
    // 使用云开发数据库进行查询
    db.collection('zyzl_shopping').get().then(res => {
      console.log('获取商品列表数据成功：', res.data);
      this.setData({
        nearbyList: res.data
      });
    }).catch(err => {
      console.error('获取商品列表数据失败：', err);
    });
  },
  nearby(){
wx.switchTab({
  url:  '/pages/nearby/nearby',
})
  },
  navigateToDetail: function (e) {
    // 获取点击商品的id
    const id = e.currentTarget.dataset.id;
    // 跳转到商品详情页
    wx.navigateTo({
      url: '/pages/nearby/shopping/shopdetail/shopdetail?id=' + id
    });
  }
});
