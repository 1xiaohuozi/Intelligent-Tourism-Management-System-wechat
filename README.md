# Intelligent Tourism Management System

English | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

![Map home page](assets/cover.png)

A WeChat Mini Program for tourism discovery and trip planning. It combines location services, nearby attractions, route display, user accounts, recommendation history, shopping-related pages, and AI-assisted itinerary recommendations.

## Screenshots

| Map and navigation | Cloud database |
| --- | --- |
| ![Map and navigation](assets/screenshot-01.png) | ![Cloud database](assets/screenshot-02.png) |

## Features

- Map-based home page with location permission
- Place search, POI lookup, weather data, and route planning through AMap
- Nearby-attraction lists and detail pages
- AI-assisted travel recommendations based on submitted preferences
- Recommendation history and re-generation from user feedback
- User login, registration, profile, and feedback pages
- Orders, shopping list, and attraction-related shopping pages
- Administrator pages for managing users and nearby-attraction data
- WeChat CloudBase database, storage, and cloud functions

## Tech Stack

- WeChat Mini Program
- JavaScript, WXML, and WXSS
- WeChat CloudBase
- Node.js cloud functions with `wx-server-sdk`
- AMap WeChat Mini Program SDK
- Baidu Wenxin API integration in the recommendation flow
- ThorUI and ColorUI components
- Lodash

## Project Structure

```text
.
├── assets/                 # README images
├── cloudfunctions/         # adminpass, nearbylist, nearbysearch
├── miniprogram/
│   ├── components/         # UI components
│   ├── pages/              # Mini Program pages
│   ├── util/               # AMap wrappers
│   └── app.js
├── package.json
└── project.config.json
```

## Requirements

- WeChat Developer Tools
- A WeChat Mini Program AppID
- A WeChat CloudBase environment
- An AMap developer key configured for a WeChat Mini Program
- Credentials and an access-token endpoint for the configured Baidu Wenxin API flow
- Node.js for dependency installation

## Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/1xiaohuozi/Intelligent-Tourism-Management-System-wechat.git
   cd Intelligent-Tourism-Management-System-wechat
   ```

2. Import the repository root into WeChat Developer Tools.
3. Create or select a CloudBase environment and update the environment ID in `miniprogram/app.js`.
4. Replace the AMap key in `miniprogram/util/amap.js` with your own authorized key.
5. Install the root dependency if required:

   ```bash
   npm install
   ```

6. Install dependencies and deploy these cloud functions:

   - `adminpass`
   - `nearbylist`
   - `nearbysearch`

7. Create the CloudBase collections referenced by the source code and configure their data and permissions.
8. Configure the recommendation endpoint and prompt data expected by the `zyzl_recommend` collection.
9. Add the required request domains to the Mini Program platform configuration.
10. Compile and preview the application.

> Do not commit private API credentials to a public repository. Use deployment-specific configuration and rotate any credentials that have already been exposed.

## Usage

The bottom navigation provides four main areas:

- **Home** — map, location search, and routes
- **AI Recommendation** — preference form and generated itinerary
- **Nearby** — nearby attractions and related content
- **Profile** — account, records, orders, shopping list, feedback, and administration

Location-related pages require the user to grant location access.

## Data and Deployment Notes

- The project expects specific CloudBase collections and records that are not generated automatically.
- AI recommendations depend on an externally configured token endpoint and model service.
- Map and route features depend on AMap service availability and an authorized key.
- No standalone license file was found in the repository.
