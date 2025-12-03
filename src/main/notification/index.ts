import {Notification} from 'electron';
import {mainLogger} from "@/main/logger";

export function showNotification() {
    if (!Notification.isSupported()) {
        mainLogger.error('Notification is not supported');
        return;
    }
    const notification = new Notification({
        title: '来自Electron',
        body: '你收到一条新消息'
    });

    notification.show();
    notification.once('click', () => {
        // toto 此处可以唤起消息窗口或主窗口
        mainLogger.info('Notification clicked');
    });
}


