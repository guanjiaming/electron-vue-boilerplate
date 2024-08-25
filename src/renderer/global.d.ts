import electronApi from '../preload/preload';
import { IbsaasConfig } from "@/main/utils/getConfig";

declare global {
  const __static: string;
  interface Window {
    electron: typeof electronApi;
    electronConfig: IbsaasConfig
  }
}
