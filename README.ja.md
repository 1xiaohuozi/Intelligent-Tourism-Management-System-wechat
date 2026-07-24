# インテリジェント観光管理システム

[English](README.md) | 日本語 | [简体中文](README.zh-CN.md)

![地図ホーム画面](assets/cover.png)

観光スポットの検索と旅行計画を支援するWeChatミニプログラムです。位置情報、周辺スポット、ルート表示、ユーザー管理、推薦履歴、ショッピング関連画面、AIによる旅程推薦を組み合わせています。

## スクリーンショット

| 地図・ナビゲーション | クラウドデータベース |
| --- | --- |
| ![地図・ナビゲーション](assets/screenshot-01.png) | ![クラウドデータベース](assets/screenshot-02.png) |

## 主な機能

- 位置情報を利用する地図ホーム画面
- AMapによる場所検索、POI検索、天気情報、経路検索
- 周辺観光スポットの一覧・詳細
- 入力した希望条件に基づくAI旅行推薦
- 推薦履歴とフィードバックを使った再推薦
- ログイン、登録、プロフィール、フィードバック
- 注文、買い物リスト、観光関連ショップ画面
- ユーザーと周辺スポットを管理する管理者画面
- WeChat CloudBaseのデータベース、ストレージ、クラウド関数

## 技術スタック

- WeChatミニプログラム
- JavaScript、WXML、WXSS
- WeChat CloudBase
- Node.jsクラウド関数と`wx-server-sdk`
- AMap WeChatミニプログラムSDK
- 推薦処理で使用するBaidu Wenxin API
- ThorUI、ColorUI
- Lodash

## 必要環境

- WeChat Developer Tools
- WeChatミニプログラムのAppID
- WeChat CloudBase環境
- WeChatミニプログラム向けに設定したAMap開発者キー
- 現在の推薦処理に対応するBaidu Wenxin API認証情報とトークン取得エンドポイント
- Node.js

## セットアップ

1. リポジトリをクローンします。

   ```bash
   git clone https://github.com/1xiaohuozi/Intelligent-Tourism-Management-System-wechat.git
   cd Intelligent-Tourism-Management-System-wechat
   ```

2. WeChat Developer Toolsでリポジトリのルートをインポートします。
3. CloudBase環境を作成または選択し、`miniprogram/app.js`の環境IDを変更します。
4. `miniprogram/util/amap.js`のAMapキーを自分のキーに変更します。
5. 必要に応じてルート依存関係をインストールします。

   ```bash
   npm install
   ```

6. `adminpass`、`nearbylist`、`nearbysearch`の依存関係をインストールし、クラウド関数をデプロイします。
7. ソースコードで参照されるCloudBaseコレクション、データ、権限を設定します。
8. `zyzl_recommend`コレクションが期待する推薦エンドポイントとプロンプト情報を設定します。
9. ミニプログラム管理画面で必要なリクエストドメインを登録します。
10. WeChat Developer Toolsでコンパイルしてプレビューします。

> 秘密のAPI認証情報を公開リポジトリへコミットしないでください。すでに公開された認証情報は更新してください。

## 使い方

- **ホーム**：地図、場所検索、ルート
- **AI推薦**：希望条件の入力と旅程生成
- **周辺**：周辺観光スポットと関連コンテンツ
- **マイページ**：アカウント、履歴、注文、買い物リスト、フィードバック、管理機能

位置情報を使用する画面では、ユーザーによる位置情報権限の許可が必要です。

## 注意事項

- 必要なCloudBaseコレクションと初期データは自動作成されません。
- AI推薦は外部のトークン取得先とモデルサービスの設定に依存します。
- 地図機能はAMapサービスと有効なキーに依存します。
- リポジトリ内に独立したライセンスファイルはありません。
