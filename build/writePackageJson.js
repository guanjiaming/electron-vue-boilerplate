module.exports = function () {
  const path = require('path');
  const fs = require('fs');

  const packagePath = path.join(__dirname, '../dist_electron/bundled/package.json');
  const configPath = path.join(__dirname, './app.config.json');

  const packageData = JSON.parse(fs.readFileSync(packagePath, 'utf-8'));

  const configData = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

  packageData.productName = configData.productName;
  packageData.version = configData.version;

  fs.writeFileSync(
    packagePath,
    JSON.stringify(packageData, null, '\t'),
  );
};
