import { ipcMain } from 'electron';
import createAboutWindow from '@/main/windows/update';
import {screenshotHandle} from "@/main/screenshots";

ipcMain.on('check-update', () => {
    createAboutWindow();
});

ipcMain.on('screenshot', () => {
    screenshotHandle();
});