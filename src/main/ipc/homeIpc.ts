import { ipcMain } from 'electron';
import createAboutWindow from '@/main/windows/update';
import {screenshotHandle} from "@/main/screenshots";
import {showNotification} from "@/main/notification";
import {mainLogger} from "@/main/logger";
import {exitScreenshot} from "@/main/screenshots/core";
import {insertDataText} from "@/database/service/cat";

ipcMain.on('home:check-update', () => {
    createAboutWindow();
});

ipcMain.on('home:screenshot', () => {
    screenshotHandle();
});

ipcMain.on('home:notify', () => {
    showNotification();
});

ipcMain.on("screenshots:exit", (event, args) => {
    mainLogger.info("退出截图, %o", args);
    if (args === "0") {
        mainLogger.info("Screenshots exit 0");
    } else {
        // todo
    }
    exitScreenshot();
});

ipcMain.on("home:database-insert", (event, args) => {
    mainLogger.info("插入数据, %o", args);
    insertDataText();
});
