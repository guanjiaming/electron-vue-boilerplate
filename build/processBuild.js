const webpack = require('webpack');
const Config = require('webpack-chain');
const TerserPlugin = require('terser-webpack-plugin');
const webpackMerge = require('webpack-merge');
const path = require('path');

const resolve = (dir) => path.join(__dirname, dir);

const commonConfig = new Config();

commonConfig.externals({
  'check-disk-space': 'require("check-disk-space")',
  bytenode: 'require("bytenode")',
  electron: 'require("electron")',
  'electron-store': 'require("electron-store")',
  'fix-path': 'require("fix-path")',
  typeorm: 'require("typeorm")',
});

commonConfig.optimization.minimize(false);

function processBundle(options) {
  const {
    baseOutput = '',
    entry = {},
  } = options;

  const config = new Config();
  const { NODE_ENV } = process.env;

  const isBuild = NODE_ENV === 'production';

  config.mode(NODE_ENV);

  config.watch(true);

  config.target('node');

  Object.keys(entry).forEach((filename) => {
    config
      .entry(filename)
      .add(entry[filename]);
  });

  config.output
    .path(path.resolve(resolve('../dist_electron') + (isBuild ? `/bundled${baseOutput}` : baseOutput)))
    .filename('[name].js');

  if (isBuild) {
    // Minify for better performance
    config.plugin('uglify').use(TerserPlugin, [
      {
        parallel: true,
      },
    ]);
  }

  config.resolve.alias.set('@', path.resolve(__dirname, '../src'));

  config.resolve.extensions.merge(['.js', '.ts']);
  config.module
    .rule('ts')
    .test(/\.ts$/)
    .use('ts-loader')
    .loader('ts-loader')
    .options({ transpileOnly: true });

  const processConfig = webpackMerge(commonConfig.toConfig(), config.toConfig());

  return webpack(processConfig);
}

function startProcessBuild(options) {
  const webpackInstance = processBundle(options);

  if (process.env.NODE_ENV === 'development') {
    webpackInstance.watch({
      aggregateTimeout: 300,
      ignored: /node_modules/,
      stdin: true,
    }, () => {
      console.log('start process watch success~');
    });
    process.on('close', () => {
      webpackInstance.close();
    });
  } else {
    webpackInstance.run(() => {
      console.log('process file build success~');
    });
  }
}

module.exports = startProcessBuild;
