import {app, BrowserWindow, dialog} from "electron";
import './main/store';
import './main/ipc';
import {
    beforeAppReadyRun,
    firstPriorityRun,
    latestPriorityRun,
    secondPriorityRun,
    setSingleInstanceLock
} from "@/main/app";
import {mainLogger} from "@/main/logger";

setSingleInstanceLock();

app.commandLine.appendSwitch('disable-site-isolation-trials');
app.commandLine.appendSwitch('wm-window-animations-disabled');
app.commandLine.appendSwitch('ignore-certificate-errors');
/**
 * windows端 唤起主窗口时 会偶现出现渲染进程假死 不渲染页面
 * 只有等待数秒后或者切换一下别的应用或者拖动窗口才会恢复正常
 * issues:
 * https://github.com/electron/electron/issues/28603
 * https://github.com/electron/electron/issues/29280
 * 因为发现会引起windows端窗口动画出现黑帧 修复方案修改为禁用渲染进程的后台性能限制
 */
// app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');

beforeAppReadyRun();

app.whenReady().then(() => {
    if (BrowserWindow.getAllWindows().length) {
        return;
    }
    firstPriorityRun();
    secondPriorityRun();
    latestPriorityRun();
})

/**
 * 退出前的处理
 */
app.on('before-quit', async (event) => {
    try {
        mainLogger.info('before-quit');
        // 退出确认框
        // const {
        //     response,
        // } = await dialog.showMessageBox({
        //     type: 'warning',
        //     buttons: ['确定', '取消'],
        //     title: '提示',
        //     message: "确定要退出程序吗？",
        //     cancelId: 1,
        //     defaultId: 0,
        // });
        // if (response === 0) {
        //     mainLogger.info('确认退出');
        //     app.exit();
        // } else {
        //     event.preventDefault();
        // }
    } catch (e) {
        mainLogger.error('before-quit异常：', e);
    }
});

process.on('exit', (code) => {
    mainLogger.error('main exit code: %s', code);
});