import { BrowserWindow } from 'electron';
import { createWindow } from '../utils/createWindows';

const options = {
    name: 'home',
    title: 'Electron+Vue3+Webpack',
    width: 800,
    height: 600,
};
let window:BrowserWindow | null;

export default function createHomeWindow(): BrowserWindow {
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