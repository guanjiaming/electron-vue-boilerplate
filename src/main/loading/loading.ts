import { getWindow } from '@/main/utils/createWindows';
import {BrowserView, BrowserWindow} from 'electron';

const viewMap: Map<string, BrowserView> = new Map();

export function addBrowserViewForWindowName(windowName: string) {
    const window = getWindow(windowName) as BrowserWindow;
    let view = viewMap.get(windowName);
    if (!view) {
        view = new BrowserView();
        viewMap.set(windowName, view);

        if (process.env.NODE_ENV === 'development') {
            view.webContents.loadURL(`${process.env.WEBPACK_DEV_SERVER_URL}loading`);
            view.webContents.openDevTools({mode: 'detach'});
        } else {
            view.webContents.loadURL('app://./loading.html');
        }
    }
    window.addBrowserView(view);
    view.setBounds({
        x: 0,
        y: 0,
        width: window.getBounds().width,
        height: window.getBounds().height,
    });
    view.setAutoResize({width: true, height: true});
    if (windowName === 'main') {
        window.setFullScreenable(false);
    }
    window.setClosable(false);
    window.setMaximizable(false);
}

export function removeBrowserViewForWindowName(windowName: string) {
    const window = getWindow(windowName);
    const view = viewMap.get(windowName);

    if (window && view) {
        window?.removeBrowserView(view);
        window?.setClosable(true);
        window?.setMaximizable(true);
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        view.webContents.destroy();
        viewMap.delete(windowName);
    }
}
