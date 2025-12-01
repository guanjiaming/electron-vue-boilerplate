
const writePackageJson = require('./writePackageJson');

exports.default = async function () {
  console.log('\n▪  writing package.json');
  writePackageJson();
  console.log('▪  write package.json successful!');
};
