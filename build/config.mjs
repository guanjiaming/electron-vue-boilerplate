import fs from 'fs';
import inquirer from 'inquirer'
import {platform} from "process";

let envConfigPath = new URL('./env.config.json', import.meta.url).pathname;


if(platform == "win32") {
	envConfigPath = envConfigPath.substring(1)
}

console.log(envConfigPath);

const envConfig = JSON.parse(
    fs.readFileSync(envConfigPath, 'utf-8')
)

let packagePath = new URL('../package.json', import.meta.url).pathname;

if(platform == "win32") {
	packagePath = packagePath.substring(1)
}

const packageData = JSON.parse(fs.readFileSync(packagePath, 'utf-8'))

inquirer.prompt([
    {
        type: 'rawlist',
        name: 'env',
        message: '请选择环境',
        choices: Object.keys(envConfig)
    }
]).then(answers => {
    const env = answers.env
    const envData = envConfig[env]
    packageData.version = envData.version
    packageData.migrations = envData.migrations
    fs.writeFileSync(packagePath, JSON.stringify(packageData, null, 2))
})
