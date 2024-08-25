import Screenshots from "electron-screenshots";
import {app} from "electron";

let screenshots: Screenshots;
app.whenReady().then(() => {
    screenshots = new Screenshots();
    console.log("new Screenshots");
// 点击确定按钮回调事件
    screenshots.on("ok", (e, buffer, bounds) => {
        console.log("capture", buffer, bounds);
    });
// 点击取消按钮回调事件
    screenshots.on("cancel", () => {
        console.log("capture", "cancel1");
    });
    screenshots.on("cancel", (e) => {
        // 执行了preventDefault
        // 点击取消不会关闭截图窗口
        e.preventDefault();
        console.log("capture", "cancel2");
    });
// 点击保存按钮回调事件
    screenshots.on("save", (e, buffer, bounds) => {
        console.log("capture", buffer, bounds);
    });
// 保存后的回调事件
    screenshots.on("afterSave", (e, buffer, bounds, isSaved) => {
        console.log("capture", buffer, bounds);
        console.log("isSaved", isSaved) // 是否保存成功
    });
})
export function screenshotHandle() {
    console.log("screenshotHandle")
    screenshots?.startCapture();
}