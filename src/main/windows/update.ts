import { BrowserWindow } from 'electron';
import { createWindow } from '../utils/createWindows';

const options = {
    name: 'update',
    title: '更新',
    width: 400,
    height: 300,
    resizable: false,
    minimizable: false,
    fullscreen: false,
    fullscreenable: false,
};
let window:BrowserWindow | null;

export default function createAboutWindow(): BrowserWindow {
    if (window && !window.isDestroyed()) {
        window.show();
    } else {
        window = createWindow(options);
    }

    window.once('ready-to-show', () => {
        window?.show();
    });

    return window;
}