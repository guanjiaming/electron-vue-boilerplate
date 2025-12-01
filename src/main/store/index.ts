import Store from 'electron-store';
import migrations from './migrations';

Store.initRenderer();
//
// 建议使用大写
export interface StoreData {
    IS_LOGIN: boolean;
    USER_NAME: string;
    OPEN_AT_LOGIN: boolean;
}

// TODO: 后面升级版本扩展的字段一定要写到migrations中
const preferences: StoreData = {
    IS_LOGIN: false,
    USER_NAME: '',
    OPEN_AT_LOGIN: false,
};

const store = new Store<StoreData>({
    defaults: preferences,
    name: 'preferences',
    // encryptionKey: 'genius', // 加密密钥, 不使用也可以
    migrations,
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    projectVersion: '0.0.1'
});

export default store;
