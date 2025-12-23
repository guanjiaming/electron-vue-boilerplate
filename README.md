# electron-vue-boilerplate

#### 介绍
Electron+vue3+webpack4客户端模板，内置了应用更新升级逻辑、截图、日志、窗口管理等常见功能

#### 软件架构
- Election v22.3.27(最后支持Windows7的一个版本)
- Vue3
- webpack4/5
- better-sqlite3
- electron-updater
- electron-builder
- electron-store

#### 安装教程
1.  推荐node版本20.19.0, 推荐yarn作为包管理工具
2.  将代码pull到本地
3.  修改自己功能


#### 安装依赖与启动、打包
```bash
yarn 
yarn start
yarn package
```


#### 使用说明
1. IPC通信命名规范：
   - window:do-some-fn
   - 窗口的名称：事件名称
2. loading组件在加载外部资源时使用，如果是本地的页面文件，可以不使用
3. 软件的更新使用的是electron-updater，将资源放到自己的服务器下面，然后再将地址配置即可实现更新与发版。
    - 简单发版可使用json文件配置更新内容与版本号, version.json
4. logger下面是日志的分类。
5. screenshots 截图的主进程功能存放在这里。
6. store 本地数据仓库，可以存放一些设置相关的数据，如果要存大量数据，可使用数据库存储。
7. vue.config.js 中配置了一些页面，如home、update、loading、screenshot等。
