import { ipcMain } from 'electron';
import createAboutWindow from '@/main/windows/update';
import {screenshotHandle} from "@/main/screenshots";
import {showNotification} from "@/main/notification";

ipcMain.on('home:check-update', () => {
    createAboutWindow();
});

ipcMain.on('home:screenshot', () => {
    screenshotHandle();
});

ipcMain.on('home:notify', () => {
    showNotification();
});
