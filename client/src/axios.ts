import axios from 'axios'
import { GetTokenFromLS } from './utils/GetTokenFromLS'

export const baseURL= 'http://localhost:5000'


const instance= axios.create({
    baseURL: baseURL
})

// instance.interceptors.request.use((config)=> {
//     const token=GetTokenFromLS()
//     config.headers.Authorization=`Bearer ${token}`

//     return config
// })

// instance.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     if (error.response?.status === 403 && !originalRequest._retry) {
//       originalRequest._retry = true;

//       try {
//         const res = await instance.post('/refresh', {}, { withCredentials: true });
//         const newToken = res.data.accessToken;
//         window.localStorage.setItem('token', newToken) // Обновить в состоянии
//         originalRequest.headers.Authorization = `Bearer ${newToken}`;
//         return instance(originalRequest);
//       } catch (e) {
//         // refresh не прошел — редирект на логин
//         // window.location.href = '/authorization';
//       }
//     }

//     return Promise.reject(error);
//   }
// );


export default instance