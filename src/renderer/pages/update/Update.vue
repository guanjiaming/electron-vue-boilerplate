<template>
  <header class="title-bar">
    <img class="logo" src="../../../static/logo.png" alt="">
    <h1 class="title">v0.1.1</h1>
  </header>

  <main class="update-main">
    <div class="update-info">
      <p class="update-info__title">新版本已经下载完成，重新启动应用来完成更新。</p>
    </div>

    <div class="button-list" v-if="!isDownloading">
      <el-button type="primary">稍后</el-button>
      <el-button type="primary">立即重启</el-button>
    </div>

    <!--  下载进度条  -->
    <div class="download-progress" v-else>
      <div class="progress-bar">
        <div class="progress-bar__inner" :style="{width: downloadProgress + '%'}"></div>
      </div>
      {{ downloadProgress }}
      <p class="progress-hint">正在下载</p>
    </div>
  </main>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const isDownloading = ref(false); // 是否正在下载中

const downloadProgress = ref(1); // 下载进度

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
  text-align: center;
}

.logo {
  width: 80px;
  height: 80px;
}
</style>
