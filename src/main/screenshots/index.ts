import {app} from "electron";
import {createScreenshotWindow, getDisplay} from "@/main/screenshots/core";


export function screenshotHandle() {
    createScreenshotWindow();
}