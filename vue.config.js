const { join } = require('path');
const isDev = process.env.NODE_ENV !== 'production';
const resolve = (dir) => join(__dirname, dir);

const startProcessBuild = require('./build/processBuild');

module.exports = {
    lintOnSave: isDev,
    pages: {
        about: 'src/renderer/pages/about/index.ts',
        update: 'src/renderer/pages/update/index.ts',
        settings: 'src/renderer/pages/settings/index.ts',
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
            externals: ['clipboard', 'bytenode', '@ibsaas/node-watch-file', 'check-disk-space', 'better-sqlite3', 'typeorm', 'simple-plist'],
            asar: true,
        }
    }
}