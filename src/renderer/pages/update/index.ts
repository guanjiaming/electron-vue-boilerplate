import { createApp } from 'vue';
import { ElButton, ElSelect } from 'element-plus';


import Update from './Update.vue';

const app = createApp(Update);

app.use(ElButton);
app.use(ElSelect);

app.mount('#app');

export default app;
