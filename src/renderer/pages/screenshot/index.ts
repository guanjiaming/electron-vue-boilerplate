import { createApp } from 'vue';
import { ElButton } from 'element-plus';


import Update from './Screenshot.vue';

const app = createApp(Update);

app.use(ElButton);

app.mount('#app');

export default app;
