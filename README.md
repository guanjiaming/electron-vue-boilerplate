# electron-vue3-boilerplate

#### 介绍
Electron+vue3+webpack4客户端模板，内置了应用更新升级逻辑、截图、日志、窗口管理等常见功能

#### 软件架构
- Election v22.3.27(最后支持Windows7的一个版本)
- Vue3
- TS
- webpack4
- sqlite3
- electron-updater
- electron-builder
- electron-store

#### 安装教程
1.  推荐node版本18或20, 推荐yarn作为包管理工具
2.  将代码pull到本地
3.  修改自己的打包配置等文件


#### 安装依赖与启动
```bash
yarn 
yarn start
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
#### 参与贡献

1.  Fork 本仓库
2.  新建 Feat_xxx 分支
3.  提交代码
4.  新建 Pull Request


#### 特技

1.  使用 Readme\_XXX.md 来支持不同的语言，例如 Readme\_en.md, Readme\_zh.md
2.  Gitee 官方博客 [blog.gitee.com](https://blog.gitee.com)
3.  你可以 [https://gitee.com/explore](https://gitee.com/explore) 这个地址来了解 Gitee 上的优秀开源项目
4.  [GVP](https://gitee.com/gvp) 全称是 Gitee 最有价值开源项目，是综合评定出的优秀开源项目
5.  Gitee 官方提供的使用手册 [https://gitee.com/help](https://gitee.com/help)
6.  Gitee 封面人物是一档用来展示 Gitee 会员风采的栏目 [https://gitee.com/gitee-stars/](https://gitee.com/gitee-stars/)
