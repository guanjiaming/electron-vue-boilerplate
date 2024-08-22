<template>
  <header class="title-bar">偏好设置</header>
  <aside class="settings-left">
    <!--  左侧菜单  -->
    <ul class="aside-menu">
      <li class="aside-menu-item" :class="[{'active': activeMenu === 0}]" @click="activeMenu = 0">
        <i class="iconfont shezhi"></i>
        <span class="text"> 基本设置 </span>
      </li>
      <li class="aside-menu-item" :class="[{'active': activeMenu === 1}]" @click="activeMenu = 1">
        <i class="iconfont shezhitixing"></i>
        <span class="text"> 提醒设置 </span>
      </li>
      <li class="aside-menu-item" :class="[{'active': activeMenu === 2}]" @click="activeMenu = 2">
        <i class="iconfont caozuorizhi1"></i>
        <span class="text"> 文件操作设置 </span>
      </li>
    </ul>
  </aside>

  <!--  右侧内容  -->
  <main class="setting-right">
    <!-- 基本设置 -->
    <section class="setting-base" v-show="activeMenu === 0">
      <h3 class="heading">基本设置</h3>
      <ul>
        <li class="setting-item-line">
          <el-checkbox v-model="state.openAutoLaunch" label="开机自动启动"/>
        </li>
        <li class="setting-item-line">
          <el-checkbox v-model="state.openAutoClearCache" label="自动清除缓存"/>
          <p class="setting-item-line-auxiliary">
            <el-button @click="openClearCacheWindowHandler">清理缓存</el-button>
            <span class="line-auxiliary__text">本地编辑缓存文件夹</span>
            <span class="line-auxiliary__text-button" @click="openEditorCacheDirHandler">查看</span>
          </p>
        </li>
      </ul>
    </section>

    <!--  提醒设置  -->
    <section class="setting-notice" v-show="activeMenu === 1">
      <h3 class="heading">提醒设置</h3>
      <dl>
        <dt class="setting-item-heading">文件</dt>
        <dd class="setting-item-line">
          <el-checkbox v-model="state.fileUnlockReminder" label="文件锁定被他人解锁后发送提醒"/>
        </dd>
        <dd class="setting-item-line">
          <el-checkbox v-model="state.fileEditingUpdateReminder" label="文件编辑更新成功后发送提醒"/>
        </dd>
        <dt class="setting-item-heading">日志</dt>
        <dd class="setting-item-line">
          <el-checkbox v-model="state.logStationMessage" label="日志抄送我时发送站内信提醒"/>
        </dd>
<!--        <dt class="setting-item-heading">传输列表</dt>
        <dd class="setting-item-line">
          <el-checkbox v-model="state.logStationMessage" label="任务完成时发送站内信提醒"/>
        </dd>
        <dd class="setting-item-line">
          <el-checkbox v-model="state.logStationMessage" label="任务出现异常情况时发送站内信提醒"/>
        </dd>-->
      </dl>
    </section>

    <!--  文件操作设置  -->
    <section class="setting-file-operate" v-show="activeMenu === 2">
      <h3 class="heading">文件操作设置</h3>
      <p class="tips">该设置将根据文件格式影响在【项目文档】与【底稿视图】中文件的操作效果</p>
      <ul class="file-type-list">
        <li class="file-type-item">
          <h4 class="heading4">PDF格式文件</h4>
          <dl class="file-type-item__client-type">
            <dt class="heading5">客户端双击操作</dt>
            <dd>
              <span class="label-text">本地编辑模式:</span>
              <el-radio-group v-model="state.pdfPcLocal">
                <el-radio :label="0">预览</el-radio>
                <el-radio :label="1">编辑</el-radio>
              </el-radio-group>
            </dd>
            <dd>
              <span class="label-text">多人编辑模式:</span>
              <el-radio-group v-model="state.pdfPcOnline">
                <el-radio :label="0">预览</el-radio>
                <el-radio :label="1">编辑</el-radio>
              </el-radio-group>
            </dd>
          </dl>

          <dl class="file-type-item__client-type">
            <dt class="heading5">网页版双击操作</dt>
            <dd>
              <span class="label-text">本地编辑模式:</span>
              <el-radio-group size="large" v-model="state.pdfWebLocal">
                <el-radio :label="0" disabled>预览</el-radio>
              </el-radio-group>
            </dd>
            <dd>
              <span class="label-text">多人编辑模式:</span>
              <el-radio-group v-model="state.pdfWebOnline">
                <el-radio :label="0">预览</el-radio>
                <el-radio :label="1">编辑</el-radio>
              </el-radio-group>
            </dd>
          </dl>
        </li>

        <!-- Word格式文件 -->
        <li class="file-type-item">
          <h4 class="heading4">Word格式文件</h4>
          <dl class="file-type-item__client-type">
            <dt class="heading5">客户端双击操作</dt>
            <dd>
              <span class="label-text">本地编辑模式:</span>
              <el-radio-group v-model="state.wordPcLocal">
                <el-radio :label="0">预览</el-radio>
                <el-radio :label="1">编辑</el-radio>
              </el-radio-group>
            </dd>
            <dd>
              <span class="label-text">多人编辑模式:</span>
              <el-radio-group v-model="state.wordPcOnline">
                <el-radio :label="0">预览</el-radio>
                <el-radio :label="1">编辑</el-radio>
              </el-radio-group>
            </dd>
          </dl>

          <dl class="file-type-item__client-type">
            <dt class="heading5">网页版双击操作</dt>
            <dd>
              <span class="label-text">本地编辑模式:</span>
              <el-radio-group size="large" v-model="state.wordWebLocal">
                <el-radio :label="0" disabled>预览</el-radio>
              </el-radio-group>
            </dd>
            <dd>
              <span class="label-text">多人编辑模式:</span>
              <el-radio-group v-model="state.wordWebOnline">
                <el-radio :label="0">预览</el-radio>
                <el-radio :label="1">编辑</el-radio>
              </el-radio-group>
            </dd>
          </dl>
        </li>

        <!-- Excel格式文件 -->
        <li class="file-type-item">
          <h4 class="heading4">Excel格式文件</h4>
          <dl class="file-type-item__client-type">
            <dt class="heading5">客户端双击操作</dt>
            <dd>
              <span class="label-text">本地编辑模式:</span>
              <el-radio-group v-model="state.excelPcLocal">
                <el-radio :label="0">预览</el-radio>
                <el-radio :label="1">编辑</el-radio>
              </el-radio-group>
            </dd>
            <dd>
              <span class="label-text">多人编辑模式:</span>
              <el-radio-group v-model="state.excelPcOnline">
                <el-radio :label="0">预览</el-radio>
                <el-radio :label="1">编辑</el-radio>
              </el-radio-group>
            </dd>
          </dl>

          <dl class="file-type-item__client-type">
            <dt class="heading5">网页版双击操作</dt>
            <dd>
              <span class="label-text">本地编辑模式:</span>
              <el-radio-group size="large" v-model="state.excelWebLocal">
                <el-radio :label="0" disabled>预览</el-radio>
              </el-radio-group>
            </dd>
            <dd>
              <span class="label-text">多人编辑模式:</span>
              <el-radio-group v-model="state.excelWebOnline">
                <el-radio :label="0">预览</el-radio>
                <el-radio :label="1">编辑</el-radio>
              </el-radio-group>
            </dd>
          </dl>
        </li>
      </ul>
    </section>
  </main>

  <footer class="setting-footer">
    <el-button @click="cancelHandler" :disabled="isSaving">取消</el-button>
    <el-button type="primary" :loading="isSaving">保存</el-button>
  </footer>

  <ClearCache v-model="isShowClearCacheWindow"/>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';

/* 菜单切换 */
const activeMenu = ref(0);

const state = reactive<{
  openAutoLaunch?: boolean;
  openAutoClearCache?: boolean;
  fileUnlockReminder: boolean | number;
  fileEditingUpdateReminder: boolean | number;
  logStationMessage: boolean | number;
  pdfPcLocal: number;
  pdfPcOnline: number;
  pdfWebLocal: number;
  pdfWebOnline: number;
  wordPcLocal: number;
  wordPcOnline: number;
  wordWebLocal: number;
  wordWebOnline: number;
  excelPcLocal: number;
  excelPcOnline: number;
  excelWebLocal: number;
  excelWebOnline: number;
}>({
  openAutoLaunch: false,
  openAutoClearCache: false,
  fileUnlockReminder: true, // 1
  fileEditingUpdateReminder: true, // 1
  logStationMessage: true, // 1
  pdfPcLocal: 0,
  pdfPcOnline: 1,
  pdfWebLocal: 0,
  pdfWebOnline: 1,
  wordPcLocal: 1,
  wordPcOnline: 1,
  wordWebLocal: 0,
  wordWebOnline: 1,
  excelPcLocal: 1,
  excelPcOnline: 1,
  excelWebLocal: 0,
  excelWebOnline: 1,
});


/**
 * 取消设置
 */
function cancelHandler() {
  window.electron.ipcRenderer.send('close-win:setting');
}

// 保存loading
const isSaving = ref(false);
/**
 * 保存配置
 */

const isShowClearCacheWindow = ref(false);
/**
 * 打开清除缓存窗口
 */
function openClearCacheWindowHandler() {
  // window.electron.ipcRenderer.send('open-win:clear-cache');
  isShowClearCacheWindow.value = true;
}

/**
 * 打开缓存缓存文件目录
 */
function openEditorCacheDirHandler() {
  window.electron.ipcRenderer.send('open-path:editor-cache');
}

</script>

<style lang="scss">
html, body, #app {
  width: 100%;
  height: 100%;
  background: #fff;
  overflow: hidden;
}

#app {
  padding-top: 28px;
  position: relative;
  display: flex;
  box-sizing: border-box;
  user-select: none;
}

.title-bar {
  position: absolute;
  top: 0;
  width: 100%;
  -webkit-app-region: drag;
  background: #F0F2F5;
  height: 28px;
  line-height: 28px;
  text-align: center;
  user-select: none;
  color: #222D38;
  box-sizing: border-box;
  border-bottom: 1px solid #E2E4EA;
  font-family: PingFangSC-Medium;
  font-weight: 500;
  font-size: 14px;
}

/* 左侧区域 */
.settings-left {
  width: 200px;
  height: 100%;
  overflow: hidden;
  border-right: 1px solid #EFEFEF;

  .aside-menu {
    height: 100%;
    padding: 16px 12px;
    box-sizing: border-box;
    overflow-x: hidden;
    overflow-y: auto;
  }

  .aside-menu-item {
    display: flex;
    align-items: center;
    height: 32px;
    padding: 0 14px;
    line-height: 32px;
    margin-bottom: 8px;
    border-radius: 6px;
    font-size: 14px;
    font-family: PingFangSC-Regular;
    font-weight: 400;
    color: #222D38;
    //cursor: pointer;
    user-select: none;

    &.active {
      color: #0080FF;
      background: #E2F1FF;
    }

    &:hover {
      background: #F5F7FA;
    }

    > .iconfont {
      font-size: 18px;
      margin-right: 3px;
    }
  }
}

/* 右侧区域 */
.setting-right {
  position: absolute;
  right: 0;
  height: 448px;
  width: 519px;
  padding: 20px 25px;
  font-family: PingFangSC-Regular;
  font-weight: 400;
  font-size: 14px;
  color: #222D38;
  box-sizing: border-box;
  overflow-x: hidden;
  overflow-y: auto;
}

.heading {
  margin-bottom: 10px;
  font-family: PingFangSC-Medium;
  font-weight: 500;
  font-size: 18px;
  line-height: 26px;
  color: #222D38;
}

.setting-item-heading {
  margin: 16px 0 10px;
  line-height: 20px;
  font-family: PingFangSC-Regular;
  font-weight: 400;
  font-size: 14px;
  color: #7D8791;
}

.setting-item-line {
  padding-left: 8px;
  margin-bottom: 10px;
}

/* 辅助文字 */
.setting-item-line-auxiliary {
  display: flex;
  align-items: center;
  margin-top: 12px;
  padding-left: 24px;
  color: #7D8791;
  font-size: 12px;

  .line-auxiliary__text {
    margin-left: 15px;
  }

  .line-auxiliary__text-button {
    margin-left: 8px;
    font-weight: 400;
    font-size: 12px;
    color: #0080FF;
    cursor: pointer;
  }
}

/* 文件操作 */
.setting-file-operate {
  font-family: PingFangSC-Regular;

  .tips {
    margin-bottom: 12px;
    font-weight: 400;
    font-size: 12px;
    color: #7D8791;
    line-height: 18px;
  }

  .heading4 {
    margin-bottom: 8px;
    line-height: 20px;
    font-weight: 400;
    font-size: 14px;
    color: #4C5661;
  }

  .file-type-item__client-type {
    padding-bottom: 12px;
    margin-bottom: 12px;
    border: 1px solid #DCDFE6;
    border-radius: 6px;
    color: #4C5661;

    dd {
      margin-top: 12px;
      display: flex;
      font-weight: 400;
      font-size: 14px;
      padding-left: 12px;
      color: #4C5661;
      line-height: 22px;
      box-sizing: border-box;
    }

    .label-text {
      margin-right: 24px;
    }

    .el-radio {
      height: auto;
    }
  }

  .heading5 {
    width: 134px;
    height: 24px;
    padding-left: 12px;
    line-height: 24px;
    font-weight: 400;
    font-size: 14px;
    color: #222D38;
    background-image: linear-gradient(270deg, rgba(243, 249, 255, 0.15) 6%, #E2F1FF 94%);
    border-radius: 6px 100px 44px 0;
  }
}

/* 保存取消按钮 */
.setting-footer {
  position: absolute;
  bottom: 8px;
  right: 0;
  width: 519px;
  display: flex;
  justify-content: flex-end;
  padding: 12px 20px;
  box-sizing: border-box;
}

</style>
