import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// 导入格式化样式的 css 文件
import 'normalize.css/normalize.css'

// 导入样式
import './index.scss'

// 弹出框的样式
// Toast
import 'vant/es/toast/style';
// Dialog
import 'vant/es/dialog/style';
// Notify
import 'vant/es/notify/style';
// ImagePreview
import 'vant/es/image-preview/style';

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
