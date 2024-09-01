import {BrowserWindow, screen, globalShortcut, session, desktopCapturer} from "electron";
import {join} from "path";

export function getDisplay() {
    const allDisplays = screen.getAllDisplays();
    const xBounds: number[] = [];
    const yBounds: number[] = [];

    allDisplays.forEach(display => {
        xBounds.push(display.bounds.x);
        xBounds.push(display.bounds.x + display.bounds.width);
        yBounds.push(display.bounds.y);
        yBounds.push(display.bounds.y + display.bounds.height);
    })
    const minX = Math.min(...xBounds);
    const maxX = Math.max(...xBounds);

    const minY = Math.min(...yBounds);
    const maxY = Math.max(...yBounds);

    // 计算画布的大小
    // mac需要绘制2张屏幕，windows的多个屏幕看成是一张
    if(process.platform === "darwin") {
        return {
            x: minX,
            y: minY,
            // width: allDisplays[0].bounds.width,
            // height: allDisplays[0].bounds.height,
            width: 800,
            height: 600,
        }
    }
    return {
        x: minX,
        y: minY,
        width: maxX - minX,
        height: maxY - minY,
    }
}

function checkPreferences() {
    // systemPreferences.getMediaAccessStatus
}

function getSources() {
    const sourceUrls: any[] = []
    return desktopCapturer.getSources({
        types: ['window', 'screen'], thumbnailSize: {
            width: 800,
            height: 800,
        }
    }).then((sources) => {
        for (const source of sources) {
            sourceUrls.push({
                id: source.id,
                displayId: source.display_id,
                toDataURL: source.thumbnail.toDataURL()
            });
        }
        return sourceUrls;
    });
}

export function createScreenshotWindow() {
    const display = getDisplay();
    console.log(display);
    getSources().then(res => {
        // win.setKiosk(true);
        win.webContents.send('screenshot:sources', res);
    })
    const win = new BrowserWindow({
        title: 'screenshot',
        x: 0,
        y: 0,
        width: display.width,
        height: display.height,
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
        // titleBarStyle: 'hidden',
        fullscreen: false,
        backgroundColor: '#000000',
        hasShadow: false,
        paintWhenInitiallyHidden: false,
        roundedCorners: false,
        enableLargerThanScreen: true,
        acceptFirstMouse: true,
        webPreferences: {
            preload: join(__dirname, 'preload.js'),
            devTools: true
        }
    });
    win.loadURL(`${process.env.WEBPACK_DEV_SERVER_URL}screenshot`)
    console.log("创建窗口了")
    win.on('ready-to-show', () => {
        console.log("注册全局事件")
        win.show();
        globalShortcut.register('esc', () => {
            win.close();
        });
    })
    win.on('show', () => {
        console.log("窗口显示了")
    })
    win.on('close', () => {
        console.log('取消注册全局事件');
        win.setKiosk(false);
        globalShortcut.unregister('esc');
    })

}
