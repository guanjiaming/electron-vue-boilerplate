import Store from 'electron-store';
import getConfig from '@/main/utils/getConfig';
import migrations from './migrations';

Store.initRenderer();

export interface STSToken {
  bucketName:string,
  bucket:string,
  endPoint:string,
  region:string,
  previewPath:string,
  accessKeySecret:string,
  accessKeyId:string,
  expiration:string,
  stsToken:string,
  securityToken:string,
  requestId:string,
}

interface UserData {
  name: string,
  crmId: string,
  job: string,
  userImg: string
  mobile: string,
  email: string,
  company: string,
  isRelation: number,
  userNameId: string,
}

interface UserInfo {
  grayLevelVerify: boolean,
  grayscaleList: string[],
  im: string,
  isNewUser?: boolean,
  token: string,
  userInfo: UserData
}

interface Settings {
  clearCache: {
    // 自动清理缓存开关
    autoClearSwitch: boolean,
    // 上次自动清理时间戳
    autoClearCacheTime: number,
    // 自动清理时间偏移
    autoClearOffsets: number,
    // 本地编辑文件清理时间偏移
    editorFileClearOffsets: number
  }
}

// 唤醒客户端下载数据
interface WakeupDownloadInfo {
  datas: {
    docId: number;
    docName: string;
    docType: number;
    id: number;
    parentId: number;
    parentName: string;
    rfsId: string;
    source: number;
    sourceName: string;
    version: number;
  }[];
  loginName: string;
  source: number;
  crmId: string;
  userdata: {
    orgId: number;
    userId: number;
    projectId: number;
  };
}

export interface StoreData {
  // 是否处于登录成功状态
  isLogin: boolean,
  settings: Settings,
  loginParams: any,
  userInfo: UserInfo,
  stsToken: STSToken,
  crmId: string,
  preDirPath: string,
  isFirstStart: boolean,
  appQuitCount: number,
  openUrl: string,
  wakeupDownloadInfo: WakeupDownloadInfo | null
}

export const stsToken = {
  bucketName: '',
  endPoint: '',
  region: '',
  previewPath: '',
  accessKeySecret: '',
  accessKeyId: '',
  expiration: '',
  securityToken: '',
  requestId: '',
  bucket: '',
  stsToken: '',
};

// TODO: 后期扩展字段一定要写到migrations中
const preferences: StoreData = {
  isLogin: false,
  settings: {
    clearCache: {
      autoClearCacheTime: 0,
      autoClearSwitch: true,
      autoClearOffsets: 1000 * 60 * 60 * 24 * 7,
      editorFileClearOffsets: 1000 * 60 * 60 * 24 * 90,
    },
  },
  loginParams: {
    isSavePassword: false,
    isAutoLogin: false,
    email: '',
    password: '',
    isRememberCheckedAgreement1: false,
    accounts: [],
  },
  userInfo: {
    grayLevelVerify: false,
    grayscaleList: [],
    im: '',
    token: '',
    userInfo: {
      name: '',
      crmId: '',
      job: '',
      userImg: '',
      mobile: '',
      email: '',
      company: '',
      isRelation: 0,
      userNameId: '',
    },
  },
  stsToken: JSON.parse(JSON.stringify(stsToken)),
  crmId: '',
  preDirPath: '', // 选择目录弹框上一次选择位置
  isFirstStart: false, // 程序是否安装后首次启动
  appQuitCount: 0, // 程序是否退出
  openUrl: '',
  wakeupDownloadInfo: null,
};

const store = new Store<StoreData>({
  defaults: preferences,
  name: 'preferences',
  encryptionKey: 'rongdasoft',
  migrations,
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  projectVersion: getConfig().MIGRATIONS_V,
});

export default store;
