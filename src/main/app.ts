import {protocol} from 'electron';
import os from 'os';
import { app } from 'electron';

import { createProtocol } from 'vue-cli-plugin-electron-builder/lib';
import {mainLogger} from "@/main/logger";
import createHomeWindow from "@/main/windows/home";
import createMenu from "@/main/menu/menu";

protocol.registerSchemesAsPrivileged([
    { scheme: 'app', privileges: { secure: true, standard: true } },
]);


// 25以上版本需要用下面的写法代替 ‘createProtocol('app');’
// export function createProtocolHandler() {
//     protocol.handle('app', () => {
//         return net.fetch('file:///path/to/my/file');
//     });
// }

export function setSingleInstanceLock() {
    const gotTheLock = app.requestSingleInstanceLock();
    mainLogger.info('gotTheLock, %j', gotTheLock);
    if (!gotTheLock) {
        app.quit();
    }
}

function setDefaultProtocolClient() {
    const isSetProtocol = app.isDefaultProtocolClient('genius');
    mainLogger.info('已经设置过浏览器协议：%o', isSetProtocol);
    if (!isSetProtocol) {
        const asDefaultProtocolClient = app.setAsDefaultProtocolClient('genius');
        mainLogger.info('设置应用协议是否成功：%o', asDefaultProtocolClient);
    }
}

export function getSystemInfo() {
    const systemInfo = {
        systemId: os.cpus()[0]?.model,
        systemName: os.type(),
    }
    mainLogger.info("系统信息：%o", systemInfo);
}

export function initWindow() {
    createHomeWindow()
}

export function beforeAppReadyRun() {
    // todo
}

/**
 * 优先运行的 Priority
 */
export function firstPriorityRun() {
    createProtocol('app');
    setDefaultProtocolClient();
    createMenu();
    initWindow();
}

export function secondPriorityRun() {
    //如： 检测程序更新
    // 初始化应用菜单栏
    // 初始化托盘

}

export function latestPriorityRun() {
    getSystemInfo()
}