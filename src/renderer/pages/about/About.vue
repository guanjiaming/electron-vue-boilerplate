<template>
  <main class="about">
    <h2 class="heading">荣大智慧云</h2>
    <p class="text"> 0.1.0}</p>
    <p class="text">Copyright ©2023 荣大智慧云</p>
    <br>
    <div class="other-info">
      <span class="tell-number">售后电话：156 0025 6315</span>
      <!-- <a class="update-record" href="">更新记录</a>-->
    </div>
  </main>
</template>
<script setup lang="ts">
</script>
<style lang="scss">
.about {
  text-align: center;
  color: var(--text-darkgrey);
  user-select: none;

  .logo {
    margin-top: 40px;
    width: 64px;
    height: 64px;
    margin-bottom: 16px;
    pointer-events: none;
  }

  .heading {
    margin-bottom: 16px;
    font-size: 18px;
    font-weight: bold;
  }

  .text {
    margin-bottom: 16px;
    font-size: 12px;
  }

  .other-info {
    font-size: 12px;
    //display: flex;
    //justify-content: space-between;

    .tell-number {
      color: var(--text-lightgrey);
    }
  }

}
</style>
