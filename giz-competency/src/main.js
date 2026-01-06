import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router';
import store from './store';
import 'vuetify/styles';
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import '@mdi/font/css/materialdesignicons.css';
import '@fortawesome/fontawesome-free/css/all.css';
import axiosInstance from './plugins/axios';
import DayJsAdapter from '@date-io/dayjs';
import './assets/global.css';

const vuetify = createVuetify({
  components,
  directives,
  date: {
    adapter: DayJsAdapter,
  },
});

const app = createApp(App);
app.config.globalProperties.$axios = axiosInstance;
app.use(router);
app.use(store) ;
app.use(vuetify);
app.mount('#app');