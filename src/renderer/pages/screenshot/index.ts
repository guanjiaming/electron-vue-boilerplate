import { createApp } from 'vue';
import { ElButton } from 'element-plus';
import "element-plus/dist/index.css";

import Screenshot from './Screenshot.vue';

const app = createApp(Screenshot);

app.use(ElButton);

app.mount('#app');

export default app;
