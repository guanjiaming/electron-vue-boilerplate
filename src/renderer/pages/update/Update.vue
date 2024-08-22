<template>
  <header class="title-bar">
    <h1 class="title">软件更新</h1>

    <button class="close-button" v-if="!isForceUpdate">
      <i class="icon-win-close-button"></i>
    </button>
  </header>

  <main class="update-main">
    <div class="update-version">
      <div class="text">
        <h2 class="h2">新版本的 荣大智慧云 已经发布</h2>
        <p class="p" v-if="isDownloading">
          荣大智慧云 {{ newVersion }} 版本开始下载，您现在的版本是 。
        </p>
        <p class="p" v-else>荣大智慧云 {{ newVersion }} 版本可供下载，您现在的版本是，要现在下载吗?</p>
      </div>
    </div>

    <div class="update-info">
      <p class="update-info__title">更新信息：</p>
      <textarea class="update-info__textarea" rows="10" readonly :value="description"></textarea>
    </div>

    <div class="button-list" v-if="!isDownloading">
      <el-select
        v-if="delayTimes < 3"
        v-model="promptLater"
        placeholder="稍后提示"
      >
        <el-option label="1小时后提醒" value="1"/>
        <el-option label="2小时后提醒" value="2"/>
        <el-option label="3小时后提醒" value="3"/>
      </el-select>
      <el-button type="primary">立即更新</el-button>
    </div>

    <!--  下载进度条  -->
    <div class="download-progress" v-else>
      <div class="progress-bar">
        <div class="progress-bar__inner" :style="{width: downloadProgress + '%'}"></div>
      </div>

      <p class="progress-hint">正在下载</p>
    </div>
  </main>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const isDownloading = ref(false); // 是否正在下载中

const downloadProgress = ref(1); // 下载进度

const isForceUpdate = ref(false); // 强制更新

const promptLater = ref(''); // 稍后更新时间

const newVersion = ref(''); // 可用最新版本号

const delayTimes = ref(3); // 稍后更新次数


const description = ref(''); // 更新信息

</script>

<style lang="scss">
html, body {
  height: auto;
}

#app {
  width: 100%;
  //height: 100%;
  //overflow: hidden;
  background: #fff;
  border-radius: 15px;
}

.title-bar {
  height: 64px;
  -webkit-app-region: drag;
  user-select: none;
  position: relative;

  > .title {
    line-height: 64px;
    padding-left: 24px;
    box-sizing: border-box;
    font-size: 18px;
    color: var(--text-darkgrey);
  }

  > .close-button {
    -webkit-app-region: no-drag;
    position: absolute;
    right: 8px;
    top: 5px;
    width: 32px;
    height: 32px;

    > .icon-win-close-button {
      -webkit-app-region: no-drag;
      cursor: pointer;
      display: block;
      width: 32px;
      height: 32px;
      background-size: cover;
    }
  }
}

.update-main {
  padding: 0 24px;
  margin-top: 12px;
  width: 100%;
  height: 100%;
  box-sizing: border-box;

  .update-version {
    display: flex;

    .logo {
      width: 72px;
      height: 72px;
      margin-right: 16px;
    }

    > .text {
      padding-top: 8px;

      > .h2 {
        margin-bottom: 10px;
        font-size: 20px;
        color: var(--text-darkgrey);
        line-height: 26px;
      }

      > .p {
        font-size: 15px;
        color: var(--text-lightgrey);
      }
    }
  }

  .update-info {
    padding-top: 12px;

    > .update-info__title {
      margin-bottom: 12px;
      font-size: 14px;
      line-height: 18px;
      color: var(--text-darkgrey);
    }

    > .update-info__textarea {
      width: 100%;
      height: 224px;
      padding: 12px 16px;
      margin: 0;
      box-sizing: border-box;
      background: #FFFFFF;
      border: 1px solid var(--rd-border-color);
      font-size: 14px;
      color: var(--text-grey);
      resize: none;
      cursor: default;
    }
  }

  .button-list {
    padding-top: 12px;
    padding-bottom: 15px;
    display: flex;
    justify-content: flex-end;

    .el-select {
      width: 102px;
      height: 30px;
      line-height: 30px;

      .el-input__wrapper {
        padding: 0 11px;
      }
    }

    .el-button {
      margin-left: 12px;
      font-size: 14px;
      height: 30px;
    }
  }

  .download-progress {
    height: 55px;
    padding-top: 10px;
    box-sizing: border-box;
  }

  .progress-bar {
    height: 10px;
    background: #F0F2F5;
    margin-bottom: 7px;
  }

  .progress-bar__inner {
    height: 10px;
    background: var(--rd-color-primary);
  }

  .progress-hint {
    font-size: 14px;
    color: var(--text-grey);
  }
}

//.el-select-dropdown__list {
//  padding: 0 8px;
//  box-sizing: border-box;
//}
//
//.el-select-dropdown__item {
//  width: 124px;
//  padding: 7px 8px;
//}

.el-popper__arrow {
  opacity: 0;
}

//.el-select-dropdown__item.hover, .el-select-dropdown__item:hover {
//  position: relative;
//  background: transparent;
//
//  &::before {
//    content: '';
//    width: 124px;
//    height: 32px;
//    background: #F5F7FA;
//    border-radius: 6px;
//    position: absolute;
//    top: 0;
//    left: 4px;
//    z-index: -1;
//  }
//}

</style>
