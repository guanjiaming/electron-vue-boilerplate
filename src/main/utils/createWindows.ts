import {BrowserWindow, BrowserWindowConstructorOptions, shell} from "electron";
import {join} from "path"
import {mainLogger} from "@/main/logger";
import {addBrowserViewForWindowName} from "@/main/loading/loading";

interface CreateWindowsOptions extends BrowserWindowConstructorOptions {
    name: string;
    watchWindowMax?: boolean;
    isShowLoading?: boolean;
}

export interface Window extends BrowserWindow {
    _name: string;
}

const windowManager = new Map<string, Window>();

export function getWindow(windowName: string): Window | undefined {
    return windowManager.get(windowName);
}

export function getAllWindow(): Map<string, Window> {
    return windowManager;
}

export function createWindow(options: CreateWindowsOptions): Window {
    const {
        name,
        isShowLoading = false, // 后期拓展
        watchWindowMax = false,
        webPreferences = {},
    } = options;

    const opts = {
        title: 'Electron+vue3+webpack',
        acceptFirstMouse: true,
        backgroundColor: '#FFFFFF',
        icon: join(__static, 'favicon.ico'),
        ...options,
    };

    opts.webPreferences = {
        nodeIntegration: (process.env
            .ELECTRON_NODE_INTEGRATION as unknown) as boolean,
        contextIsolation: !process.env.ELECTRON_NODE_INTEGRATION,
        spellcheck: false,
        preload: join(__dirname, 'preload.js'),
        ...webPreferences
    };

    const window = new BrowserWindow(opts) as Window;
    window._name = name;

    if (isShowLoading) {
        addBrowserViewForWindowName(name);
    }

    const maxHandler = () => {
        window.webContents.send('window:maximize');
    };

    const unMaxHandler = () => {
        window.webContents.send('window:un-maximize');
    };

    const enterFullScreen = () => {
        window.webContents.send('window:enter-fullscreen');
    };

    const leaveFullScreen = () => {
        window.webContents.send('window:leave-fullscreen');
    };

    // 监听窗口最大化/还原
    if (watchWindowMax) {
        window.on('maximize', maxHandler);
        window.on('unmaximize', unMaxHandler);

        // mac 主窗口监听全屏事件
        window.on('enter-full-screen', enterFullScreen);
        window.on('leave-full-screen', leaveFullScreen);
    }

    window.once('closed', () => {
        if (watchWindowMax) {
            window.off('maximize', maxHandler);
            window.off('unmaximize', unMaxHandler);
            window.off('enter-full-screen', maxHandler);
            window.off('leave-full-screen', unMaxHandler);
        }
        // eslint-disable-next-line no-underscore-dangle
        windowManager.delete(window._name);
    });

    window.webContents.on('dom-ready', () => {
        if (process.env.NODE_ENV === 'development') {
            window.webContents.openDevTools({
                mode: 'detach',
            });
        }
    });

    const url = process.env.WEBPACK_DEV_SERVER_URL
        ? `${process.env.WEBPACK_DEV_SERVER_URL}${name}`
        : `app://./${name}.html`;
    window.loadURL(url);

    mainLogger.info('创建窗口: %s', opts.name);

    window.webContents.setWindowOpenHandler(({ url: openUrl }) => {
        shell.openExternal(openUrl);
        return { action: 'deny' }
    })

    return window;
}
