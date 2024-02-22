let util = require('../../../util/util.js');
let wechat = require("../../../util/wechat");
let amap = require("../../../util/amap");
Page({
  data: {
    distance1:'',
    taxi_cost:'',
    cindex: "0",
    types: ["getDrivingRoute", "getWalkingRoute", "getTransitRoute", "getRidingRoute"],
    markers: [],
    polyline: [],
    distance: '',
    cost: '',
    transits: [],
    city: "",
    name: "",
    desc: ""
  },
  onShow() {
    this.setData({
      user: wx.getStorageSync('user') || ''
    })
  },
  onLoad(e) {
    let { latitude, longitude, latitude2, longitude2, city, name, desc } = e;
    let markers = [
      {
        iconPath: "../images/Bluemaker.png",
        id: 0,
        latitude,
        longitude,
        width: 23,
        height: 33
      }, {
        iconPath: "../images/Redmaker.png",
        id: 1,
        latitude: latitude2,
        longitude: longitude2,
        width: 24,
        height: 34
      }
    ];

    this.setData({
      latitude, longitude, latitude2, longitude2, markers, city, name, desc
    });
    this.getRoute();
  },
  changeType(e) {
    let { id } = e.target.dataset;
    let { cindex } = this.data;
    if (id == cindex) return;
    this.setData({ cindex: id });
    this.getRoute();
  },
  getRoute() {
    let { latitude, longitude, latitude2, longitude2, types, cindex, city } = this.data;
    let type = types[cindex];
    let origin = `${longitude},${latitude}`;
    let destination = `${longitude2},${latitude2}`;
    amap.getRoute(origin, destination, type, city)
      .then(d => {
        // console.log(d);
        this.setRouteData(d, type);
      })
      .catch(e => {
        console.log(e);
      })
  },
  setRouteData(d, type) {
    if (type != "getTransitRoute") {
      let points = [];
      if (d.paths && d.paths[0] && d.paths[0].steps) {
        let steps = d.paths[0].steps;
        wx.setStorageSync("steps", steps);
        steps.forEach(item1 => {
          let poLen = item1.polyline.split(';');
          poLen.forEach(item2 => {
            let obj = {
              longitude: parseFloat(item2.split(',')[0]),
              latitude: parseFloat(item2.split(',')[1])
            }
            points.push(obj);
          })
        })
      }
      this.setData({
        polyline: [{
          points: points,
          color: "#0091ff",
          width: 6
        }]
      });
    }
    else {
      if (d && d.transits) {
        let transits = d.transits;
        transits.forEach(item1 => {
          let { segments } = item1;
          item1.transport = [];
          segments.forEach((item2, j) => {
            if (item2.bus && item2.bus.buslines && item2.bus.buslines[0] && item2.bus.buslines[0].name) {
              let name = item2.bus.buslines[0].name;
              if (j !== 0) {
                name = '--' + name;
              }
              item1.transport.push(name);
            }
          })
        })
        this.setData({ transits });
      }
    }
    if (type == "getDrivingRoute") {
      if (d.paths[0] && d.paths[0].distance) {
        this.setData({
          distance: d.paths[0].distance + '米'
        });
      }
      if (d.taxi_cost) {
        this.setData({
          taxi_cost:parseInt(d.taxi_cost),
          cost: '打车约' + parseInt(d.taxi_cost) + '元'
        });
      }
    }
    else if (type == "getWalkingRoute" || type == "getRidingRoute") {
      if (d.paths[0] && d.paths[0].distance) {
        this.setData({
          distance: d.paths[0].distance + '米'
        });
      }
      if (d.paths[0] && d.paths[0].duration) {
        this.setData({
          cost: parseInt(d.paths[0].duration / 60) + '分钟'
        });
      }
    }
    else if (type == "getRidingRoute") {

    }
  },
  goDetail() {
    let url = `/pages/map/info/info`;
    wx.navigateTo({ url });
  },
  nav() {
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
    
  
    // 获取订单信息
    // 获取订单信息
const { latitude2, longitude2, name, desc, taxi_cost ,distance} = this.data;

  
    // 构建订单信息对象
    const orderInfo = {
       user,
      name,
      desc,
      latitude2,
      longitude2,
      taxi_cost,
      distance,
      timestamp: new Date() // 添加时间戳
    };
  
    // 向云开发数据库存储订单信息
    wx.cloud.database().collection('zyzl_carorder').add({
      data: orderInfo,
      success: res => {
        console.log('订单信息存储成功', res);
        // 调用地图导航方法
        wx.openLocation({
          latitude: +latitude2,
          longitude: +longitude2,
          name,
          address: desc
        });
      },
      fail: err => {
        console.error('订单信息存储失败', err);
        wx.showToast({
          title: '订单信息存储失败',
          icon: 'none'
        });
      }
    });
  }
  
});
