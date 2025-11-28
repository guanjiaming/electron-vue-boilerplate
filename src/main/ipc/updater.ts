import {downloadUpdates, quitAndInstall} from "@/main/updater/updater";
import {ipcMain} from "electron";

ipcMain.on('update:download-update', () => {
    downloadUpdates();
});

ipcMain.on('update:quit-install', () => {
    quitAndInstall();
});