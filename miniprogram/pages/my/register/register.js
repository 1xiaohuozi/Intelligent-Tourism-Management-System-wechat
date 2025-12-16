import { register } from '../../../util/util'; // 导入注册方法，路径根据实际情况修改

Page({
  data: {
    sexShow: false,
    sexList: [{
        text: '男',
        value: '男'
      },
      {
        text: '女',
        value: '女'
      }
    ],
    info: {
      user: '',
      pass: '',
      confirmPass: '', // 新增确认密码字段
      avatar: '' // 新增的头像路径属性
    }
  },

  formSubmit(e) {
    var info = e.detail.value;
    var confirmPassword = e.detail.value.confirmPass; // 获取确认密码
  
    // 定义特殊字符的正则表达式
    var specialChars = /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~\u4e00-\u9fa5]/;
  
    if (info.user !== '' && info.pass !== '' && info.age !== '' && info.sex !== '' && info.career !== '' && info.budget !== '' && info.bodyState !== '' && info.toPlace !== '' ) {
      if (info.user.length >= 6 && info.pass.length >= 6) { // 简单校验，账号密码长度必须大于等于6
        if (!specialChars.test(info.user)) { // 验证用户账号是否包含特殊字符
          if (info.pass === confirmPassword) { // 验证两次密码是否一致
            if (info.avatar !== '' && info.avatar !== null) { // 验证头像是否已经上传且不为空
              wx.showModal({
                title: '确认注册',
                content: '您确定要提交注册信息吗？',
                success: (res) => {
                  if (res.confirm) {
                    // 用户点击了确定按钮
                    // 调用注册方法提交用户信息
                    this.registerUser(info);
                  }
                }
              });
            } else {
              wx.showToast({
                title: '头像不能为空',
                icon: 'none'
              });
            }
          } else {
            wx.showToast({
              title: '两次密码不一致',
              icon: 'none'
            });
          }
        } else {
          wx.showToast({
            title: '账号不能包含特殊字符',
            icon: 'none'
          });
        }
      } else {
        wx.showToast({
          title: '账号密码长度必须大于等于6位',
          icon: 'none'
        });
      }
    } else {
      wx.showToast({
        title: '必填项不能为空',
        icon: 'none'
      });
    }
  },
    async registerUser(userInfo) {
    try {
      if (this.data.info.avatar !== '') {
        userInfo.avatar = this.data.info.avatar;
      }
      
      // 调用注册方法
      const result = await register(userInfo);
      console.log(userInfo.avatar)
      if (result === 1) {
        wx.showToast({
          title: '注册成功',
          icon: 'success'
        });
          // 在注册成功后延迟 1 秒跳转到登录页面
setTimeout(() => {
  wx.navigateTo({
    url: `/pages/my/login/login?user=${userInfo.user}&pass=${userInfo.pass}`
  });
}, 1000);

      } else {
        wx.showToast({
          title: '账户已被注册',
          icon: 'none'
        });
      }
    } catch (error) {
      console.error('注册失败', error);
      wx.showToast({
        title: '注册失败，请稍后重试',
        icon: 'none'
      });
    }
  },  

 // 点击上传头像事件
uploadAvatar() {
  wx.chooseImage({
    count: 1, // 选择一张图片
    success: async (res) => {
      const tempFilePath = res.tempFilePaths[0]; // 获取临时文件路径
      console.log('选择图片成功', res);
      try {
        // 调用云存储上传文件的方法
        const uploadResult = await wx.cloud.uploadFile({
          cloudPath: 'avatar/' + new Date().getTime() + '.png', // 上传至云端的路径
          filePath: tempFilePath // 小程序临时文件路径
        });
        
        // 上传成功，获取文件 ID 并更新到数据中
        const fileID = uploadResult.fileID;
        this.setData({
          'info.avatar': fileID
        });
        
        wx.showToast({
          title: '上传成功',
          icon: 'success'
        });
      } catch (error) {
        console.error('上传失败', error);
        wx.showToast({
          title: '上传失败，请稍后重试',
          icon: 'none'
        });
      }
    },
    fail: (err) => {
      console.error('选择图片失败', err);
    }
  });
},
// 点击授权登录注册按钮
async authAndRegister() {
  try {
    // 执行微信自带的授权登录操作
    const authResult = await wx.getUserProfile({
      desc: '用于完善会员资料',
    });

    if (authResult.errMsg === 'getUserProfile:ok') {
      // 用户同意授权
      // 执行注册逻辑
      console.log(authResult)
      this.registerUserWithAuth(authResult.userInfo);
    } else {
      // 用户拒绝授权
      wx.showToast({
        title: '您拒绝了授权',
        icon: 'none'
      });
    }
  } catch (error) {
    // 授权登录失败
    console.error('授权登录失败', error);
    wx.showToast({
      title: '授权登录失败，请稍后重试',
      icon: 'none'
    });
  }
},

// 使用授权登录信息注册用户
async registerUserWithAuth(userInfo) {
  try {
    // 构造注册所需的用户信息
    const registerInfo = {
      user: userInfo.nickName, // 使用openid作为账号
      pass: '888888', // 默认密码
      avatar: userInfo.avatarUrl, // 头像
      city: userInfo.city // 城市信息
      // 其他用户信息字段
    };

    // 调用注册方法提交用户信息
    this.registerUser(registerInfo);
  } catch (error) {
    // 注册失败
    console.error('注册失败', error);
    wx.showToast({
      title: '注册失败，请稍后重试',
      icon: 'none'
    });
  }
},

});
