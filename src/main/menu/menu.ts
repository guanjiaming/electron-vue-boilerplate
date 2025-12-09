import {app, shell, Menu, MenuItem, MenuItemConstructorOptions, BrowserWindow} from "electron";
import path from "path";

export default function createMenu() {
    const template: (MenuItemConstructorOptions | MenuItem)[] = [
        {
            id: '1',
            label: 'Genius',
            submenu: [
                {
                    label: '关于',
                    role: 'about'
                },
                {
                    label: '设置',
                    accelerator: 'Cmd+,',
                },
                {type: 'separator'},
                {label: '服务', role: 'services'},
                {type: 'separator'},
                {
                    label: '退出',
                    role: 'quit'
                }
            ]
        },
        {
            id: '2',
            label: '编辑',
            submenu: [
                {label: '撤消', role: 'undo'},
                {label: '重做', role: 'redo'},
                {type: 'separator'},
                {label: '剪切', role: 'cut'},
                {label: '复制', role: 'copy'},
                {label: '粘贴', role: 'paste'},
                {label: '删除', role: 'delete'},
                {type: 'separator'},
                {label: '全选', role: 'selectAll'},
            ]
        },
        {
            label: '窗口',
            role: 'window',
            submenu: [
                {label: '最小化', role: 'minimize'},
                {label: '关闭', role: 'close'},
                {label: '缩放', role: 'zoom'},
                {label: '关闭', role: 'close'}
            ],
        },
        {
            label: '帮助',
            role: 'help',
            submenu: [
                {
                    label: '帮助中心',
                    click: async () => {
                        await shell.openExternal('https://gitee.com/uncleming0221/electron-vue3-boilerplate');
                    },
                },
                {
                    label: '打开控制台',
                    accelerator: 'Alt+Command+I',
                    click: (_menuItem, browserWindow) => {
                        if (browserWindow && browserWindow.webContents.toggleDevTools) {
                            browserWindow.webContents.toggleDevTools();
                        }
                    }
                },
                {
                    label: '打开appData文件夹',
                    click: openAppDataDir,
                },
            ],
        },
    ]

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
}


function openAppDataDir() {
    const appDataPath = app.getPath('appData');
    shell.openPath(path.resolve(appDataPath));
}