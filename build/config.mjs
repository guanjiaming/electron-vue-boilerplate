import fs from 'fs';
import inquirer from 'inquirer'

const envConfig = JSON.parse(
    fs.readFileSync(new URL('./env.config.json', import.meta.url).pathname, 'utf-8')
)

const packagePath = new URL('../package.json', import.meta.url).pathname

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
