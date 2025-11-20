<template>
  <h1>💖 Hello World!</h1>
  <h3>Welcome to your Electron application.</h3>
  <a href="https://gitee.com/uncleming0221/electron-vue3-boilerplate" target=_blank>Gitee项目地址</a>
  &nbsp;
  <a href="https://github.com/uncleming0221/electron-vue3-boilerplate" target=_blank>GitHub项目地址</a>
  <br>
  <br>
  <el-button @click="checkUpdate">检查更新</el-button>
  <el-button @click="screenshot">截图测试</el-button>
</template>

<script lang="ts" setup>

function checkUpdate() {
  window.electron.ipcRenderer.send("check-update");
}

function screenshot() {
  window.electron.ipcRenderer.send("screenshot");
}
</script>
