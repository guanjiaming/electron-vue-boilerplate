import electronApi from '../preload/preload';
import { IbsaasConfig } from "@/main/utils/getConfig";

declare global {

  interface Window {
    electron: typeof electronApi;
    electronConfig: IbsaasConfig
  }
}
