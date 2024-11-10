import { clipboard, nativeImage } from 'electron';

export async function copyImageFromArrayBuffer(data: ArrayBuffer) {
    clipboard.writeImage(nativeImage.createFromBuffer(Buffer.from(data)));
}
