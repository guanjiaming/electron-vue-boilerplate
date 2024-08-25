const path = require('path');
// eslint-disable-next-line import/no-extraneous-dependencies
const chalk = require('chalk');
const { notarize } = require('build/electron-notarize');
const buildConfig = require('./app.config.json');

exports.default = async function notarizing(context) {
  const { electronPlatformName, appOutDir } = context;
  if (electronPlatformName !== 'darwin') {
    return;
  }

  const appPath = path.join(appOutDir, `${buildConfig.productName}.app`);
  console.log(`${chalk.blue('  •')} notarize ${chalk.blue('path')}=${appPath}`);
  const options = {
    appPath,
    appBundleId: buildConfig.appId,
    appleId: '973992194@qq.com',
    appleIdPassword: 'aaa-bbb-ccc-ddd',
    ascProvider: 'RDLSOAAAABBBB',
  };

  await notarize(options);
};
