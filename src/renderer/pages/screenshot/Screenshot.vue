<template>
  <div class="buttons">
    <button>取消</button>
    <button @click="screenshotInfo.">完成</button>
  </div>
  <canvas id="sourceCanvas" ref="sourceCanvasRef"></canvas>
  <canvas id="targetCanvas" ref="targetCanvasRef"></canvas>
</template>

<script lang="ts" setup>
import {onMounted, ref} from 'vue'

const sourceCanvasRef = ref();
const targetCanvasRef = ref();

let startPosition: any[] = [];
let screenshotInfo: any[] = [];
onMounted(() => {
  const ctx = sourceCanvasRef.value.getContext('2d');

  let canvasWidth = sourceCanvasRef.value.width = window.innerWidth;
  let canvasHeight = sourceCanvasRef.value.height = window.innerHeight;
  console.log(canvasWidth, canvasHeight)

  const imageBox = new Image();
  window.electron.ipcRenderer.on('screenshot:sources', (event, sources) => {
    console.log(sources);
    imageBox.src = sources[0]?.toDataURL;

    imageBox.onload = () => {
      ctx.drawImage(imageBox, 0, 0, canvasWidth, canvasHeight);
    }
  });

  sourceCanvasRef.value.addEventListener('mousedown', (event: MouseEvent) => {
    startPosition = [event.offsetX, event.offsetY];
    console.log('mousedown', startPosition);
    sourceCanvasRef.value.addEventListener('mousemove', mousemoveHandler, false);
    sourceCanvasRef.value.addEventListener('mouseup', mouseUpHandler)
  })
  function mousemoveHandler(event: MouseEvent) {
    const {offsetX, offsetY} = event;
    const [startOffsetX, startOffsetY] = startPosition;
    const [reactWidth, reactHeight] = [offsetX -startOffsetX, offsetY -startOffsetY];
    console.log("选区的大小", reactWidth, reactHeight);
    screenshotInfo = [startOffsetX, startOffsetY, reactWidth, reactHeight];

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    // 黑色遮罩
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000';
    ctx.fillRect(startOffsetX, startOffsetY , reactWidth, reactHeight);
    ctx.globalCompositeOperation = 'destination-over';
    ctx.drawImage(imageBox, 0, 0, canvasWidth, canvasHeight, 0, 0, canvasWidth, canvasHeight);
  }

  function mouseUpHandler() {
    console.log("移出监听事件");
    sourceCanvasRef.value.removeEventListener('mousemove', mousemoveHandler, false);
    sourceCanvasRef.value.removeEventListener('mouseup', mouseUpHandler, false);
  }
})


</script>

<style lang="scss">
* {
  margin: 0;
  padding: 0;
}

html, body {
  height: 100%;
  width: 100%;
  overflow: hidden;
  background: #000;
}

#app {
  width: 100%;
  height: 100%;
  background: #fff;
}

#sourceCanvas {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  z-index: 1;
  background: green;
}

.buttons {
  position: fixed;
  top: 200px;
  left: 0;
  z-index: 2;
  background: #000;
}

</style>
