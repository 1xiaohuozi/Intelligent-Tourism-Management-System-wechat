Page({
  data: {
    lastRecommendTime: 0, // 上次推荐时间戳
    careerShow: false,
    careerList: [
      { text: '学生', value: '学生' },
      { text: '教师', value: '教师' },
      { text: '医生', value: '医生' },
      { text: '工程师', value: '工程师' },
      { text: '设计师', value: '设计师' },
      { text: '律师', value: '律师' },
      { text: '销售员', value: '销售员' },
      { text: '自由职业', value: '自由职业' },
      { text: '其他', value: '其他' }
    ],
    sexShow: false,
    sexList: [
      { text: '男', value: '男' },
      { text: '女', value: '女' }
    ],
    ageShow: false,
    ageList: [
      { text: '18岁以下', value: '18岁以下' },
      { text: '18-30岁', value: '18-30岁' },
      { text: '31-45岁', value: '31-45岁' },
      { text: '46岁以上', value: '46岁以上' }
    ],
    budgetShow: false,
    budgetList: [
      { text: '500元以下', value: '500元以下' },
      { text: '500-1000元', value: '500-1000元' },
      { text: '1000-2000元', value: '1000-2000元' },
      { text: '2000元以上', value: '2000元以上' }
    ],
    bodyStateShow: false,
    bodyStateList: [
      { text: '健康', value: '健康' },
      { text: '一般', value: '一般' },
      { text: '较差', value: '较差' }
    ],
    latitude: 0,
    longitude: 0,
    user: '',
    result: '',
    url_token: '',
    text: '',
    loadingModalVisible: '0',
    info: {
      user: '',
      age: '',
      sex: '',
      career: '',
      budget: '',
      bodyState: '',
      toPlace: '',
      likes: '',
      dislike: '',
      his_go: '',
      aitext: ''
    },
    timestamp: '',
    timer:''
  },

  onLoad() {
    this.getUserLocation();
    this.getRecommendUrl();
  },

  onShow() {
    this.setData({ user: wx.getStorageSync('user') || '' });
  },

  getRecommendUrl() {
    const db = wx.cloud.database();
    const recommendCollection = db.collection('zyzl_recommend');
    recommendCollection.get().then(res => {
      if (res.data.length > 0) {
        const recommendInfo = res.data[0];
        const url_token = recommendInfo.url_token;
        const text = recommendInfo.text;
        this.setData({ url_token });
        this.setData({ text });
      } else {
        console.error('未找到数据');
      }
    }).catch(err => {
      console.error('获取数据失败', err);
    });
  },

  formSubmit(e) {
    var now = Date.now();
    var lastRecommendTime = this.data.lastRecommendTime;
  
    // 如果距离上次推荐时间不足 30 秒，则不执行后续操作
    if (now - lastRecommendTime < 10 * 1000) {
      wx.showToast({
        title: '请勿频繁操作（冷却10s）',
        icon: 'none'
      });
      return;
    }
  
    // 更新上次推荐时间为当前时间
    this.setData({ lastRecommendTime: now });
  
    // 检查用户是否已登录
    const user = wx.getStorageSync('user');
    if (!user) {
      wx.showModal({
        title: '提示',
        content: '请先登录',
        showCancel: false,
        success(res) {
          if (res.confirm) {
            wx.navigateTo({
              url: '/pages/my/login/login'
            });
          }
        }
      });
      return;
    }
  
    // 检查表单是否完整
    var info = e.detail.value;
    if (info.age != '' && info.sex != '' && info.career != '' && info.budget != '' && info.bodyState != '') {
      info.user = user;
      this.getToken(info);
    } else {
      wx.showToast({
        title: '必填项不能为空',
        icon: 'none'
      });
    }
  },  

  getToken: function(userinfo) {
    // 弹窗确认执行操作
    wx.showModal({
      title: '确认执行',
      content: '是否确认信息正确？',
      success: (modalRes) => {
        if (modalRes.confirm) {
          // 清除之前的定时器
          if (this.data.timer) {
            clearTimeout(this.data.timer);
          }
  
          // 设置定时器，延迟执行函数
          this.setData({
            timer: setTimeout(() => {
              const user = wx.getStorageSync('user');
              if (!user) {
                wx.showModal({
                  title: '提示',
                  content: '请先登录',
                  showCancel: false,
                  success(res) {
                    if (res.confirm) {
                      wx.navigateTo({
                        url: '/pages/my/login/login'
                      });
                    }
                  }
                });
                return;
              }
              wx.showToast({
                title: '已提交，请稍等',
                icon: 'loading',
                duration: 6000
              });
              wx.request({
                url: this.data.url_token,
                method: "POST",
                header: {
                  'Content-Type': 'application/json',
                  'Accept': 'application/json'
                },
                success: res => {
                  const access_token = res.data.access_token;
                  const url_chat = "https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop/chat/eb-instant?access_token=" + access_token;
                  const payload = {
                    messages: [{
                      role: "user",
                      content: "现在你是一个来成都旅游的游客，你的个人信息是：[性别: " + userinfo.sex + "，年龄：" + userinfo.age + "岁，职业：" + userinfo.career + "，预算：" + userinfo.budget + "，健康状况：[" + userinfo.bodyState + "]。你的爱好排序是：[" + userinfo.likes + "]，你不喜欢的事务是：[" + userinfo.dislike + "]，曾去景点：[" + userinfo.his_go + "]。" + this.data.text + ""
                    }]
                  };
                  wx.request({
                    url: url_chat,
                    method: "POST",
                    data: payload,
                    header: { 'Content-Type': 'application/json' },
                    success: res => {
                      console.log(res.data);
                      this.setData({
                        result: res.data.result
                      });
                      this.setData({
                        timestamp: new Date() // 设置时间戳
                      });
                      this.saveRecommendOrder(userinfo, res.data); // 存储推荐订单到云数据库
                      wx.showToast({
                        title: '成功',
                        icon: 'success'
                      });
                      setTimeout(() => {
                        wx.hideToast();
                        wx.navigateTo({
                          url: '/pages/tuijian/tuijian?result=' + encodeURIComponent(res.data.result)
                        });
                      }, 2000);
                    }
                  });
                },
              });
            }, 300) // 设置延迟时间为1秒
          });
        }
      }
    });
  },
  

  saveRecommendOrder(userinfo, result) {
    const db = wx.cloud.database();
    const orderCollection = db.collection('zyzl_recommandorder');
    const orderData = {
      user: this.data.user,
      result: result,
      info: userinfo,
      timestamp: this.data.timestamp
    };
    orderCollection.add({
      data: orderData,
      success: res => {
        console.log('存储成功', res);
      },
      fail: err => {
        console.error('存储失败', err);
      }
    });
  },

  getUserLocation(callback) {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        const { latitude, longitude } = res;
        console.log('用户位置信息：', latitude, longitude);
        this.setData({ latitude, longitude });
        if (typeof callback === 'function') {
          callback();
        }
      },
      fail: (error) => {
        console.error('获取用户位置失败：', error);
      }
    });
  },

  sexChange(e) {
    this.setData({ sexShow: false, 'info.sex': e.detail.value });
  },

  sexHide() {
    this.setData({ sexShow: false });
  },

  openSexFn() {
    this.setData({ sexShow: true });
  },

  careerChange(e) {
    this.setData({ careerShow: false, 'info.career': e.detail.value });
  },

  careerHide() {
    this.setData({ careerShow: false });
  },

  openCareerPicker() {
    this.setData({ careerShow: true });
  },

  budgetChange(e) {
    this.setData({ budgetShow: false, 'info.budget': e.detail.value });
  },

  budgetHide() {
    this.setData({ budgetShow: false });
  },

  openBudgetPicker() {
    this.setData({ budgetShow: true });
  },

  ageChange(e) {
    this.setData({ ageShow: false, 'info.age': e.detail.value });
  },

  ageHide() {
    this.setData({ ageShow: false });
  },

  openAgePicker() {
    this.setData({ ageShow: true });
  },

  bodyStateChange(e) {
    this.setData({ bodyStateShow: false, 'info.bodyState': e.detail.value });
  },

  bodyStateHide() {
    this.setData({ bodyStateShow: false });
  },

  openBodyStatePicker() {
    this.setData({ bodyStateShow: true });
  },

  onPullDownRefresh() { },

  onReachBottom() { },

  onShareAppMessage() { }
});
