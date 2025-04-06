import axios from 'axios'

const request = axios.create({
  baseURL: 'http://39.103.151.139:3001/apis',
  timeout: 5000
})

// 响应拦截器
request.interceptors.response.use(response => {
  // 只返回响应的 data 部分
  return response.data
}, error => {
  // 错误处理
  return Promise.reject(error)
})

export default request
