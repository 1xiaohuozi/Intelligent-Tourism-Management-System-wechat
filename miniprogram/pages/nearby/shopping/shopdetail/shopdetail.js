// nearbydetail.js

const db = wx.cloud.database();

Page({
  data: {
    user:'',
    nearbyDetail: {}, // 存储景点详情数据
    swiperImages: [] // 存储轮播图图片地址
  },
  onLoad: function(options) {
    // 获取传递过来的景点 id
    const nearbyId = options.id;
    // 获取景点详情数据
    this.getNearbyDetail(nearbyId);
    // 获取用户当前位置
  },
  getNearbyDetail: function(nearbyId) {
    // 使用云开发获取景点详情数据
    db.collection('zyzl_shopping').doc(nearbyId).get().then(res => {
      
      // 更新页面数据
      this.setData({
        nearbyDetail: res.data,
        swiperImages: [res.data.img1, res.data.img2, res.data.img3]

      });
    }).catch(err => {
      console.error('获取景点详情数据失败：', err);
    });
  },
  onShow() {
    this.setData({
      user: wx.getStorageSync('user') || ''
    })
  },
  shop() {
    // 检查用户登录状态
    const user = wx.getStorageSync('user');
    if (!user) {
      // 用户未登录，弹窗提示登录
      wx.showModal({
        title: '提示',
        content: '请先登录',
        showCancel: false, // 隐藏取消按钮
        success(res) {
          if (res.confirm) {
            // 用户点击确认按钮，跳转到登录页面
            wx.navigateTo({
              url: '/pages/my/login/login'
            });
          }
        }
      });
      return;
    }
  
    // 获取当前商品信息
    const { nearbyDetail } = this.data;
    const {  price, shopname, name } = nearbyDetail;
    const timestamp = new Date(); // 获取当前时间戳
  
    // 构建订单信息对象
    const orderInfo = {
      user: user, // 用户名
      name: name, // 景点名
      shopname: shopname, // 商品名
      price: price, // 价格
      timestamp: timestamp, // 添加时间戳
    };

    // 弹窗提示用户确认购买
    wx.showModal({
      title: '确认购买',
      content: '是否确认购买该商品？',
      success(res) {
        if (res.confirm) {
          // 用户点击确定按钮，将订单信息存入数据库
          wx.cloud.database().collection('zyzl_shopcart').add({
            data: orderInfo,
            success: res => {
              console.log('商品成功加入购物车：', res);
              // 提示用户商品成功加入购物车
              wx.showToast({
                title: '成功加入购物车',
                icon: 'success',
                duration: 2000
              });
            },
            fail: err => {
              console.error('商品加入购物车失败：', err);
              // 提示用户商品加入购物车失败
              wx.showToast({
                title: '加入购物车失败',
                icon: 'none',
                duration: 2000
              });
            }
          });
        }
      }
    });
  }

  
  
});
