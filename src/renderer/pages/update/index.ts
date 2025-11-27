import { createApp } from 'vue';
import { ElButton } from 'element-plus';
import "element-plus/dist/index.css";
import Update from './Update.vue';

const app = createApp(Update);

app.use(ElButton);

app.mount('#app');

export default app;
