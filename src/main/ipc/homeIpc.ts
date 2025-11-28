import { ipcMain } from 'electron';
import createAboutWindow from '@/main/windows/update';
import {screenshotHandle} from "@/main/screenshots";

ipcMain.on('home:check-update', () => {
    createAboutWindow();
});

ipcMain.on('home:screenshot', () => {
    screenshotHandle();
});