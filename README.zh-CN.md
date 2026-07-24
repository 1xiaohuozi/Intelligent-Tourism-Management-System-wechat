# 智能旅游管理系统

[English](README.md) | [日本語](README.ja.md) | 简体中文

![首页地图](assets/cover.png)

这是一个用于景点发现和旅行规划的微信小程序，结合了位置服务、附近景点、路线展示、用户账户、推荐历史、购物相关页面和AI辅助行程推荐。

## 项目截图

| 地图与导航 | 云数据库 |
| --- | --- |
| ![地图与导航](assets/screenshot-01.png) | ![云数据库](assets/screenshot-02.png) |

## 主要功能

- 基于位置权限的地图首页
- 通过高德地图实现地点搜索、POI、天气和路线规划
- 附近景点列表及详情
- 根据用户填写的信息生成AI旅游推荐
- 推荐历史、用户反馈和二次推荐
- 登录、注册、个人资料和意见反馈
- 订单、购物清单和景点相关商品页面
- 用户与附近景点管理后台
- 微信云开发数据库、云存储和云函数

## 技术栈

- 微信小程序
- JavaScript、WXML、WXSS
- 微信云开发（CloudBase）
- Node.js云函数和`wx-server-sdk`
- 高德地图微信小程序SDK
- 推荐流程中使用的百度文心API
- ThorUI、ColorUI
- Lodash

## 运行要求

- 微信开发者工具
- 微信小程序AppID
- 微信云开发环境
- 已授权微信小程序使用的高德地图Key
- 与当前推荐流程对应的百度文心API凭据及Token接口
- Node.js

## 安装与配置

1. 克隆仓库：

   ```bash
   git clone https://github.com/1xiaohuozi/Intelligent-Tourism-Management-System-wechat.git
   cd Intelligent-Tourism-Management-System-wechat
   ```

2. 使用微信开发者工具导入仓库根目录。
3. 创建或选择云开发环境，并修改`miniprogram/app.js`中的环境ID。
4. 将`miniprogram/util/amap.js`中的高德地图Key替换成自己的Key。
5. 根据需要运行`npm install`。
6. 安装并部署`adminpass`、`nearbylist`和`nearbysearch`云函数。
7. 按照源码引用创建云数据库集合、导入数据并配置权限。
8. 配置`zyzl_recommend`集合中推荐流程需要的Token接口和提示信息。
9. 在微信小程序管理平台配置必要的请求域名。
10. 在微信开发者工具中编译和预览。

> 不要把私密API凭据提交到公开仓库。已经公开的凭据应及时更换。

## 使用方法

- **首页**：地图、地点搜索和路线
- **AI推荐**：填写偏好并生成旅行方案
- **附近**：浏览附近景点和相关内容
- **我的**：账户、记录、订单、购物清单、反馈和后台管理

使用地图和路线功能前，用户需要授权位置权限。

## 部署说明

- 项目需要的云数据库集合和初始记录不会自动生成。
- AI推荐依赖外部Token接口和模型服务配置。
- 地图与路线功能依赖高德地图服务和有效Key。
- 仓库目前没有独立的许可证文件。
