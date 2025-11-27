import { createApp } from 'vue';
import About from './Home.vue';
import { ElButton } from 'element-plus';
import "element-plus/dist/index.css";

const app = createApp(About);
app.use(ElButton);
app.mount('#app');

export default app;
