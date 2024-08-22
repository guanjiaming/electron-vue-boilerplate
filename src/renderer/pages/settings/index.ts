import { createApp } from 'vue';
import { ElButton, ElCheckbox, ElDialog, ElRadio, ElRadioGroup } from 'element-plus';

import Settings from './Settings.vue';

const app = createApp(Settings);

app.use(ElButton);
app.use(ElCheckbox);
app.use(ElRadioGroup);
app.use(ElRadio);
app.use(ElDialog);

app.mount('#app');

export default app;
