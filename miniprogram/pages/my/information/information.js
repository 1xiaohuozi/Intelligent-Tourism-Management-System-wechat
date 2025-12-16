Page({
  data: {
    user: '',
    loading: true,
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
      city: '',
      avatar: 'https://7465-test1-2gmtjo9ua58fe54a-1317526129.tcb.qcloud.la/%E9%99%84%E8%BF%91%E6%99%AF%E7%82%B9%E5%9B%BE%E7%89%87/logo.JPG?sign=a184309a0528611d29b735f99fbd786d&t=1710392441',
    }
  },
  onChooseAvatar(event) {
    const { detail } = event;
    this.setData({
      'info.avatar': detail.avatarUrl
    });
  },
  
  onLoad: async function(options) {
    try {
      const user = wx.getStorageSync('user') || ''; // 获取本地缓存的用户名
      this.setData({ user });
      console.log(this.data.user)
      const db = wx.cloud.database();
      const userInfo = await db.collection('zyzl_userList').where({
        user: this.data.user
      }).get();
      if (userInfo.data.length > 0) {
        // 找到了匹配的用户数据
        const userData = userInfo.data[0];
        this.setData({
          'info.user': userData.user,
          'info.pass': userData.pass,
          'info.avatar': userData.avatar,
          loading: false
        });
      } else {
        // 没有找到匹配的用户数据
        wx.showToast({
          title: '用户数据不存在',
          icon: 'none'
        });
      }
    } catch (error) {
      console.error('获取用户数据失败', error);
      wx.showToast({
        title: '获取用户数据失败，请稍后重试',
        icon: 'none'
      });
    }
  },

  formSubmit(e) {
    var info = e.detail.value;
    if (info.user !== '' && info.pass !== '' && info.phone !== '' && info.city !== '') {
      if (info.avatar !== '') {
        wx.showModal({
          title: '确认修改',
          content: '您确定要修改用户信息吗？',
          success: (res) => {
            if (res.confirm) {
              // 用户点击了确定按钮
              // 将头像信息添加到用户信息中
              info.avatar = this.data.info.avatar;
              this.updateUserInfo(info);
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
        title: '必填项不能为空',
        icon: 'none'
      });
    }
  },

  async updateUserInfo(userInfo) {
    try {
      const db = wx.cloud.database();
      await db.collection('zyzl_userList').where({
        user: this.data.user
      }).update({
        data: userInfo,
      });
      console.log('Updating user info with:', userInfo);
  
      wx.showToast({
        title: '更新成功',
        icon: 'success',
        success: () => {
          // 返回上一个页面
          wx.navigateBack({
            delta: 1
          });
        }
      });
    } catch (error) {
      console.error('更新用户信息失败', error);
      wx.showToast({
        title: '更新用户信息失败，请稍后重试',
        icon: 'none'
      });
    }
  },
  
  uploadAvatar() {
    // 调用微信开放能力中的选择头像功能
    wx.chooseAvatar({
      count: 1,
      success: async (res) => {
        const tempFilePath = res.tempFilePaths[0];
        try {
          // 上传选择的头像到云存储
          const uploadResult = await wx.cloud.uploadFile({
            cloudPath: 'avatar/' + new Date().getTime() + '.png',
            filePath: tempFilePath
          });
          
          const fileID = uploadResult.fileID;
          // 更新页面中头像链接的数据
          this.setData({
            avatarUrl: tempFilePath
          });
          
          // 提示上传成功
          wx.showToast({
            title: '上传成功',
            icon: 'success'
          });
        } catch (error) {
          // 提示上传失败
          console.error('上传失败', error);
          wx.showToast({
            title: '上传失败，请稍后重试',
            icon: 'none'
          });
        }
      },
      fail: (err) => {
        console.error('选择头像失败', err);
      }
    });
  }
  
});
