import axios from 'axios';
import store from '../store/index'; // Adjust the path based on your project structure
import router from '../router/index';

const axiosInstance = axios.create({
  //baseURL:'http://127.0.0.1:8000/',
  baseURL: 'https://giz-api.kuntacloud.dz/',
  timeout: 5000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    // Add any headers or transformations
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      const { status } = error.response;
      if (status === 401) {
        // Dispatch Vuex logout action
        store.dispatch('logout');
        router.push({ name: "home" });
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
