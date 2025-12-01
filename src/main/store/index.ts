import Store from 'electron-store';
import migrations from './migrations';

Store.initRenderer();
//
/**
 * 建议使用大写
 * 建议只存储一些简单配置信息
 */
export interface StoreData {
    IS_LOGIN: boolean;
    USER_NAME: string;
    OPEN_AT_LOGIN: boolean;
}

// todo: 后面升级版本扩展的字段一定要写到migrations中
const preferences: StoreData = {
    IS_LOGIN: false,
    USER_NAME: '',
    OPEN_AT_LOGIN: false,
};

const store = new Store<StoreData>({
    defaults: preferences,
    name: 'preferences',
    // encryptionKey: 'genius', // 加密密钥；如果存储的信息比较敏感，建议开启加密
    migrations,
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    projectVersion: '0.0.1'
});

export default store;
