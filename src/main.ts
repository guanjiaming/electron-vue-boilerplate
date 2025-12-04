import {app, BrowserWindow, dialog} from "electron";

import './main/ipc';
import './database/index';
import {mainLogger} from "@/main/logger";
import {
    beforeAppReadyRun,
    firstPriorityRun,
    latestPriorityRun,
    secondPriorityRun,
    setSingleInstanceLock
} from "@/main/app";
import openUrlHandler from "@/main/wakeup";

setSingleInstanceLock();

app.commandLine.appendSwitch('disable-site-isolation-trials');
app.commandLine.appendSwitch('wm-window-animations-disabled');
app.commandLine.appendSwitch('ignore-certificate-errors');

beforeAppReadyRun();

app.whenReady().then(() => {
    if (BrowserWindow.getAllWindows().length) {
        return;
    }
    firstPriorityRun();
    secondPriorityRun();
    latestPriorityRun();
})

app.on('open-url', async (event, url) => {
    mainLogger.info('app.on open-url: %s', url);
    if (app.isReady()) {
        openUrlHandler(url);
    } else {
        // todo 做其它处理，如存储到数据库等
        mainLogger.warn('暂不处理 open-url: %s', url);
    }
});

/**
 * Mac平台，当所有窗口都关闭时，不退出应用程序
 */
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

/**
 * 退出前的处理
 */
app.on('before-quit', async (event) => {
    try {
        mainLogger.info('before-quit');
        // 退出确认框
        const { response} = await dialog.showMessageBox({
            type: 'warning',
            buttons: ['确定', '取消'],
            title: '提示',
            message: "确定要退出程序吗？",
            cancelId: 1,
            defaultId: 0,
        });
        if (response === 0) {
            mainLogger.info('确认退出');
            app.exit();
            return;
        }
        if (response === 1) {
            mainLogger.info('取消退出');
            event.preventDefault();
        }
    } catch (e) {
        mainLogger.error('before-quit事件异常：', e);
    }
});

process.on('exit', (code) => {
    mainLogger.error('main exit code: %s', code);
});