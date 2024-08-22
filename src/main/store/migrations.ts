import type { Migrations } from 'conf/dist/source/types';
import type { StoreData } from '@/main/store/index';

/**
 *  写升级逻辑时注意：
 *  1、版本号请写 >=version
 *  2、同步修改ibsaas.config中的MIGRATIONS_V字段为version
 *
 *  每次启动跑完迁移逻辑后会记录上次更新版本为version
 *  如果迁移脚本版本号在上次更新版本号区间内，则会跳过此版本迁移逻辑
 */
export default {
  '>=0.0.1': (store) => {
    store.set('isLogin', false);
    store.set('settings', {
      clearCache: {
        autoClearCacheTime: 0,
        autoClearSwitch: true,
        autoClearOffsets: 1000 * 60 * 60 * 24 * 7,
        editorFileClearOffsets: 1000 * 60 * 60 * 24 * 90,
      },
    });
    store.set('openUrl', '');
    store.set('wakeupDownloadInfo', null);
  },
} as Migrations<StoreData>;
