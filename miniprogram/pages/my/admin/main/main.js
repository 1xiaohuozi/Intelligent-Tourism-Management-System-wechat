
Page({
  navigateToAdmin() {
    wx.navigateTo({
      url: '/pages/my/admin/admin'
    });
  },
  navigateToChangePass() {
    wx.navigateTo({
      url: '/pages/my/admin/changepass/changepass'
    });
  },
  navigateToChangeUserPass() {
    wx.navigateTo({
      url: '/pages/my/admin/changepass/changeuserpass'
    });
  }
});
