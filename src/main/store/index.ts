import Store from 'electron-store';
import migrations from './migrations';

Store.initRenderer();

interface UserData {
  name: string;
  userId: string;
}

export interface StoreData {
  isLogin: boolean;
  token: string;
  userInfo?: UserData;
}

// TODO: 后期扩展字段一定要写到migrations中
const preferences: StoreData = {
  isLogin: false,
  token: '',
  userInfo: {
    name: '',
    userId: ""
  },
};

const store = new Store<StoreData>({
  defaults: preferences,
  name: 'preferences',
  encryptionKey: 'rongdasoft',
  migrations,
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  projectVersion: '0.0.1'
});

export default store;
