import {mainLogger} from "@/main/logger";
import {app, protocol} from "electron";

export default function openUrlHandler(url?: string) {
    if (!url) {
        return;
    }
    // 打开应用程序的示例 genius://id=132123&type=login
    mainLogger.info('唤醒应用 %s', url);
}