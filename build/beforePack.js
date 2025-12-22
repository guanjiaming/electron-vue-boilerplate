const writePackageJson = require('./writePackageJson');
const fs = require('fs');
const path = require('path');
const bytenode = require('bytenode');
const v8 = require('v8');

v8.setFlagsFromString('--no-lazy');
const loadContent = '\'use strict\';require(\'bytenode\');require(\'v8\').setFlagsFromString(\'--no-lazy\');';

async function compileByteNode(fileName) {
    try {
        const pathName = path.join(__dirname, `../dist_electron/bundled/${fileName}.js`);
        console.log(`▪  bytenode compiling ${fileName}.js`);
        await bytenode.compileFile({
            filename: pathName,
            electron: true,
            compileAsModule: true,
        }, `${pathName}c`);
        const backgroundContent = `${loadContent}require('./${fileName}.jsc')`;
        fs.writeFileSync(pathName, backgroundContent, 'utf8');
        console.log(`▪  bytenode compile ${fileName}.js complete!`);
    } catch (e) {
        console.error(`run_bytenode_err: ${e}`);
    }
}


exports.default = async function () {
    console.log('\n▪  writing package.json');
    writePackageJson();
    console.log('▪  write package.json successful!');

    console.log('▪  prepare to bytenode compiling');
    await compileByteNode('background');
    await compileByteNode('preload');

    console.log('▪  bytenode compile all complete!\n');
};
