import { MacUpdater, UpdateInfo } from 'electron-updater';

const autoUpdater = new MacUpdater({
    provider: 'generic',
    url: 'http://localhost:3000/update' // 此url为服务器地址，用于检查更新；实际使用时需要替换为实际的服务器地址
});

autoUpdater.on('checking-for-update', onCheckingForUpdate);

autoUpdater.on('error', onUpdateError);

autoUpdater.on('update-available', updateAvailable);

autoUpdater.on('update-not-available', onUpdateNotAvailable);

autoUpdater.on('download-progress', downloadProgress);

autoUpdater.on('update-downloaded', onUpdateDownloaded);

function onCheckingForUpdate(): void {
    console.log('checking-for-update');
}
function onUpdateNotAvailable(): void {
    console.log('update-not-available');
}
function onUpdateDownloaded(): void {
    console.log('downloaded');
}
function onUpdateError() {
    console.log('update-not-available');
    autoUpdater.quitAndInstall();
}
function downloadProgress() {
    console.log('download-progress');
}
function updateAvailable(updateInfo: UpdateInfo): void {
    console.log('update-available', updateInfo);
}

export function checkAppUpdates() {
    autoUpdater.checkForUpdates();
}
export function downloadUpdates() {
    autoUpdater.downloadUpdate();
}
export function quitAndInstall() {
    autoUpdater.quitAndInstall();
}