import {
    app,
    BrowserWindow,
    desktopCapturer,
    dialog,
    globalShortcut,
    ipcMain,
    screen,
    systemPreferences
} from "electron";
import {join} from "path";
import {mainLogger} from "@/main/logger";
import fs from "fs";
import child_process from "child_process";
import {platform} from "process";

const winMap = new Map();

/**
 * 检查是否有截图权限
 */
function checkPreferences() {
    const status = systemPreferences.getMediaAccessStatus("screen");
    // not-determined， granted， denied， restricted 或 unknown
    mainLogger.info("截图权限检查： %o", status);
    // status === "granted";
    if (status !== "granted") {

        dialog.showMessageBox({
            type: 'warning',
            buttons: ['确定'],
            title: '提示',
            message: "当前截图没有权限，请开启权限后重新启动程序进行截图，点击“确定”打开系统设置",
            defaultId: 0,
        }).then((response) => {
            let command = "";
            if (platform === "darwin") {
                command = 'open "x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture"';
            }

            if (platform === "win32") {
                command = 'start ms-settings:privacy-broadcast';
            }
            // 执行命令
            // eslint-disable-next-line @typescript-eslint/no-unused-expressions
            command && child_process.exec(command, () => {
                mainLogger.info('Privacy_ScreenCapture');
            });
        })
        return false;
    }
    return true;
}

/**
 * 获取屏幕源的数据
 */
function getSources() {
    const displaysInfo: any = {};
    const allDisplays = screen.getAllDisplays();
    console.log(allDisplays);
    desktopCapturer.getSources({
        types: ["screen"],
        thumbnailSize: {
            width: allDisplays[0].size.width * 2,
            height: allDisplays[0].size.height * 2,
        }
    }).then((sources) => {
            console.log("sources:", sources);
            for (let i = 0; i < sources.length; i++) {
                const source = sources[i];
                // let displayId = source.display_id;
                if (source.display_id == "") {
                    source.display_id = String(allDisplays[i].id);
                }
                const savePath = join(app.getPath('desktop'), `/${source.display_id}.jpg`);
                fs.writeFileSync(savePath, source.thumbnail.toJPEG(100));
                displaysInfo[source.display_id] = {
                    id: source.id,
                    displayId: source.display_id,
                    name: source.name,
                    picture: savePath
                }
            }
            // 注册监听事件
            ipcMain.handle("screenshots:get-sources", () => {
                return displaysInfo;
            });

            for (let i = 0; i < allDisplays.length; i++) {
                const display = allDisplays[i];
                console.log("createScreenshotWindow", display);
                createScreenshotWindow(display);
            }

            registryEsc();
        }
    )
    ;
}

/**
 * 退出截图的操作
 */
export function exitScreenshot() {
    winMap.forEach(win => {
        console.log("退出截图", win);
        win.close();
        ipcMain.removeHandler("screenshots:get-sources")
    })

    winMap.clear();
    unRegistryEsc();
}

/**
 * 注册截图的esc退出功能
 */
function registryEsc() {
    globalShortcut.register('esc', () => {
        exitScreenshot();
    });
}

function unRegistryEsc() {
    globalShortcut.unregister('esc');
}

function createScreenshotWindow(display: any) {
    const win = new BrowserWindow({
        title: 'screenshot_' + display.id,
        x: display.bounds.x,
        y: display.bounds.y,
        width: display.bounds.width,
        height: display.bounds.height,
        useContentSize: true,
        // type: "panel",
        frame: false,
        resizable: false,
        movable: false,
        minimizable: false,
        maximizable: false,
        focusable: true,
        skipTaskbar: true,
        // alwaysOnTop: true,
        titleBarStyle: 'hidden',
        fullscreen: false,
        transparent: true,
        hasShadow: false,
        paintWhenInitiallyHidden: false,
        roundedCorners: false,
        enableLargerThanScreen: true,
        acceptFirstMouse: true,
        webPreferences: {
            nodeIntegration: true,
            preload: join(__dirname, 'preload.js'),
            devTools: true,
            webSecurity: false
        }
    });
    const query = `?${display.id}`;
    if (process.env.NODE_ENV === 'development') {
        win.loadURL(`${process.env.WEBPACK_DEV_SERVER_URL}screenshot${query}`);
    } else {
        win.loadURL(`app://./screenshot.html${query}`);
    }
    console.log("创建窗口了");
    winMap.set('screenshot_' + display.id, win);
    win.on('ready-to-show', () => {
        console.log("注册全局事件")
        win.show();
        win.webContents.openDevTools()
    })
    win.on('show', () => {
        console.log("窗口显示了")
    })
    win.on('close', () => {
        console.log('截图窗口关闭');
        win.setKiosk(false);
    })

}

/**
 * 开始截图
 */
export function startCapture() {
    const checkResult = checkPreferences();
    if(!checkResult) return;
    getSources();
}
