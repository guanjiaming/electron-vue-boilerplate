const {join} = require('path');
const isDev = process.env.NODE_ENV !== 'production';
const resolve = (dir) => join(__dirname, dir);
const appConfig = require('./build/app.config.json');
// const startProcessBuild = require('./build/processBuild');

module.exports = {
    lintOnSave: isDev,
    pages: {
        home: 'src/renderer/pages/home/index.ts',
        update: 'src/renderer/pages/update/index.ts',
        loading: 'src/renderer/pages/loading/index.ts',
        screenshot: 'src/renderer/pages/screenshot/index.ts',
    },
    configureWebpack: (config) => {
        const plugins = [];
        return {
            plugins,
            devtool: isDev ? 'eval-source-map' : 'source-map',
            externals: {
                'better-sqlite3': 'commonjs better-sqlite3',
            },
        };
    },
    chainWebpack: (config) => {
        config.resolve.alias
            .set('@', resolve('./src'))
            .set('@static', resolve('./public'));

        config.module
            .rule('worker')
            .test(/\.worker\.js$/)
            .use('worker-loader')
            .loader('worker-loader')
            .options({
                inline: 'fallback',
                filename: 'workerName.[hash].worker.js',
            })
            .end()

        config.module.rule('js').exclude.add(/\.worker\.js$/);

        config.merge({
            plugin: {
                define: {
                    args: [
                        {
                            BASE_URL: JSON.stringify(`./`),
                        },
                    ],
                },
            }
        })

    },
    pluginOptions: {
        electronBuilder: {
            nodeIntegration: false,
            mainProcessFile: 'src/main.ts',
            mainProcessWatch: ['src/main', 'src/database'],
            preload: 'src/preload/preload.ts',
            externals: ["electron-screenshots", 'clipboard', 'better-sqlite3', 'bytenode', 'typeorm'],
            asar: true,
            builderOptions: {
                productName: appConfig.productName,
                appId: appConfig.appId,
                beforePack: './build/beforePack.js',
                // afterPack: './build/afterPackHook.js',
                icon: './public/logo/logo512x512@2x.png',
                dmg: {
                    sign: false,
                    contents: [
                        {
                            x: 410,
                            y: 192,
                            type: 'link',
                            path: '/Applications',
                        },
                        {
                            x: 130,
                            y: 192,
                            type: 'file',
                        },
                    ],
                    // background: './public/dmgbg@2x.png',
                    window: {
                        width: 538,
                        height: 380,
                    },
                },
                win: {
                    icon: './public/logo/logo512x512@2x.png',
                    target: 'nsis',
                    extraResources: [
                        {
                            // from:
	                        // './src/static/screenshot',
                            // to: 'screenshot',
                        },
                    ],
                    asarUnpack: [
                        '*.worker.*',
                        'node_modules/fswin', // 示例
                    ],
                },
                nsis: {
	                  // identity: null,
                    artifactName: 'Genius_Setup.exe',
                    oneClick: false,
                    perMachine: true,
                    allowElevation: true,
                    allowToChangeInstallationDirectory: true,
                    createDesktopShortcut: true,
                    createStartMenuShortcut: true,
	                  installerIcon: "./public/logo/logo512x512@2x.png"
                },
                // afterSign: './build/electron-notarize.js',
                mac: {
                    // CSC_LINK 配置
                    // 指定文件列别， 不发布app store 应该用不到
                    identity: null,
                    category: 'public.app-category.businesss',
                    hardenedRuntime: true,
                    gatekeeperAssess: false,
                    asarUnpack: [
                        '*.worker.*',
                        'plugin.*'
                        // 'node_modules/bytenode'
                    ],
                    extendInfo: {
                        CFBundleURLSchemes: [
                            'genius',
                        ],
                    },
                    // entitlements: './public/assets_entitlements.mac.plist',
                    // entitlementsInherit: './public/assets_entitlements.mac.plist',
                },
                copyright: 'genius Co., Ltd',
                asar: true,
                publish: [
                    {
                        provider: 'generic',
                        url: '',
                    },
                ],
            },
        }
    }
}
