<template>
  <div class="buttons"
       v-show="buttonsPosition.isShow"
       :style="{left: buttonsPosition.x + 'px', top: buttonsPosition.y+'px'}"
  >
    <el-button @click="cancelHandle" :icon="CloseBold" />
    <el-button @click="finishHandle"  :icon="Select" />
  </div>
  <canvas id="sourceCanvas" ref="sourceCanvasRef"></canvas>
  <canvas id="targetCanvas" ref="targetCanvasRef"></canvas>
</template>

<script lang="ts" setup>
import {onMounted, reactive, ref} from 'vue'
import {Select, CloseBold } from '@element-plus/icons-vue'
import {ElMessage} from "element-plus";

const sourceCanvasRef = ref();
const targetCanvasRef = ref();

let startPosition: any[] = [];
let screenshotInfo: any[] = [];

const displayId = window.location.href.split("?")[1];
console.log(displayId);

// 初始化通信
let broadcast = new BroadcastChannel("screenshot");

const buttonsPosition = reactive({
  x: 0,
  y: 0,
  isShow: false,
})

// 屏幕选取的截图信息
let screenshotCutInfo = "";

onMounted(() => {
  const ctx = sourceCanvasRef.value.getContext('2d');

  let canvasWidth = sourceCanvasRef.value.width = window.screen.width;
  let canvasHeight = sourceCanvasRef.value.height = window.screen.height;

  const imageBox = new Image();
  window.electron.ipcRenderer.invoke('screenshots:get-sources').then(sources => {
    console.log(sources);
    imageBox.src = "file:///" + sources[displayId]?.picture;

    imageBox.onload = () => {
      ctx.drawImage(imageBox, 0, 0, canvasWidth, canvasHeight);
    }
  });

  // 监听其它屏幕的的截图, 如果有，清空还原
  broadcast.addEventListener("message", () => {
    buttonsPosition.isShow = false;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // 黑色遮罩
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(imageBox, 0, 0, canvasWidth, canvasHeight);
  });

  sourceCanvasRef.value.addEventListener('mousedown', (event: MouseEvent) => {
    startPosition = [event.offsetX, event.offsetY];
    console.log('mousedown', startPosition);

    broadcast.postMessage({
      message: "screenshot",
      type: "mousedown",
    })

    buttonsPosition.isShow = false;

    sourceCanvasRef.value.addEventListener('mousemove', mousemoveHandler, false);
    sourceCanvasRef.value.addEventListener('mouseup', mouseUpHandler);
  })

  function mousemoveHandler(event: MouseEvent) {
    const {offsetX, offsetY} = event;
    const [startOffsetX, startOffsetY] = startPosition;
    const [reactWidth, reactHeight] = [offsetX - startOffsetX, offsetY - startOffsetY];

    screenshotInfo = [startOffsetX, startOffsetY, reactWidth, reactHeight];

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    // 黑色遮罩
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000';
    ctx.fillRect(startOffsetX, startOffsetY, reactWidth, reactHeight);
    ctx.globalCompositeOperation = 'destination-over';
    ctx.drawImage(imageBox, 0, 0, canvasWidth, canvasHeight);

    buttonsPosition.x = event.offsetX - 200;
    buttonsPosition.y = event.offsetY;
  }

  function mouseUpHandler(event: MouseEvent) {
    console.log("移出监听事件", event);
    sourceCanvasRef.value.removeEventListener('mousemove', mousemoveHandler, false);
    sourceCanvasRef.value.removeEventListener('mouseup', mouseUpHandler, false);

    // 绘制选中区域
    let [x, y, w, h] = screenshotInfo;
    console.log(screenshotInfo);
    if (h < 0) {
      h = Math.abs(h);
      y = y - h;
    }
    if (w < 0) {
      w = Math.abs(w);
      x = x - w;
    }

    if (w <=0 || h <= 0) {
      buttonsPosition.isShow = false;
      return;
    }

    // 设置按钮显示
    buttonsPosition.isShow = true;

    // 保存到另一个画布上
    targetCanvasRef.value.width = w;
    targetCanvasRef.value.height = h;
    const ctx2 = targetCanvasRef.value.getContext('2d');
    console.log(ctx2);
    ctx2.clearRect(0, 0, w, h);
    const data = ctx.getImageData(x, y, w, h);
    if (!data) {
      alert("截图失败");
    }
    ctx2.putImageData(data, 0, 0);
    // screenshotCutInfo = targetCanvasRef.value.toDataURL("jpg", 0.9);
  }

})

function cancelHandle() {
  window.electron.ipcRenderer.send("screenshots:exit", "0");
}

function finishHandle() {
  console.log(window.electron);
  targetCanvasRef.value.toBlob((blob: Blob) => {
    if (!blob) {
      alert("不支持blob")
      return;
    }
    console.log(blob);
    blob.arrayBuffer().then((bufferData: ArrayBuffer) => {
      window.electron.utils.copyImageFromArrayBuffer(bufferData);
      ElMessage.success("截图复制成功！")
    });
  })
  window.electron.ipcRenderer.send("screenshots:exit", {
    position: screenshotInfo,
    imageData: screenshotCutInfo || ""
  });
}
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
  top: 0;
  left: 0;
  width: 200px;
  height: 46px;
  z-index: 2;
  display: flex;
  justify-content: flex-end;
  background: #000;
}

</style>
