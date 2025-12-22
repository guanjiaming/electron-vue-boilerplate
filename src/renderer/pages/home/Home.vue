<template>
  <h1>💖 Hello Electron、Vue、webpack、ElementPlus!</h1>
  <h3>Welcome to your Electron application.</h3>
  <a href="https://gitee.com/uncleming0221/electron-vue3-boilerplate" target=_blank>Gitee项目地址</a>
  &nbsp;
  <a href="https://github.com/uncleming0221/electron-vue3-boilerplate" target=_blank>GitHub项目地址</a>
  <br>
  <br>
  <el-button @click="checkUpdate">检查更新</el-button>
  <el-button @click="screenshot">截图测试</el-button>
  <el-button @click="notify">调用系统通知</el-button>
  <el-button @click="databaseInsert">插入数据测试</el-button>

  <h2>gird布局</h2>
  <h3>动态展示列，根据窗口宽度自动调整列数</h3>
  <div class="grid-container">
    <div class="grid-item">1</div>
    <div class="grid-item">2</div>
    <div class="grid-item">3</div>
    <div class="grid-item">4</div>
    <div class="grid-item">5</div>
    <div class="grid-item">6</div>
  </div>
  <br>
  <h3>常见的后台管理页面布局</h3>
  <div class="section">
    <div class="grid-container2">
      <div class="header">header</div>
      <aside class="aside">aside</aside>
      <main class="main">main</main>
      <div class="footer">Footer</div>
    </div>
  </div>

</template>

<script lang="ts" setup>

function checkUpdate() {
  window.electron.ipcRenderer.send("home:check-update");
}

function screenshot() {
  window.electron.ipcRenderer.send("home:screenshot");
}

function notify() {
  window.electron.ipcRenderer.send("home:notify");
}

function databaseInsert() {
  window.electron.ipcRenderer.send("home:database-insert");
}
</script>
<style scoped lang="scss">
.section {
  width: 100%;
  height: 600px;
  border-radius: 10px;
  background: rgba(255, 157, 0, 0.67);
  padding: 20px;
  box-sizing: border-box;
}
.grid-container2 {
  height: 100%;
  display: grid;
  // 方案1
  //grid-template-columns: 200px 1fr;
  //grid-template-rows: 50px 200px 50px;
  //grid-template-areas:
  //    "header header"
  //    "aside main"
  //    "footer footer";

  // 方案2
  grid-template:
      "header header" 60px
      "aside main" 1fr
      "footer footer" 60px / 260px 5fr;
  grid-gap: 10px;

  .header {
    grid-area: header;
    background-color: rgb(0 0 255 / 0.2);
    border: 5px solid blue;
    border-radius: 10px;
  }

  .aside {
    grid-area: aside;
    background: salmon;
    border-radius: 10px;
    border: solid 10px rgba(100, 100, 100, 0.1);
  }
  .main {
    grid-area: main;
    border: 2px solid #ffa94d;
    border-radius: 10px;
    background-color: #ffd8a8;
  }
  .footer {
    grid-area: footer;
    border-radius: 10px;
    background-color: rgba(0, 255, 98, 0.2);
    border: 5px solid #00ffbb;
  }
}
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 100px));
  grid-gap: 10px;
  background: #b57903;
}

.grid-item {
  background-color: #d18002;
  padding: 20px;
  text-align: center;
  border-radius: 10px;
}
</style>
