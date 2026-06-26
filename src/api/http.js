import axios from 'axios'
import { message } from 'antd'
import { getToken, clearToken } from '../utils/auth'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
  timeout: 30000,
})

http.interceptors.request.use(
  (config) => {
    const token = getToken()
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

http.interceptors.response.use(
  (response) => {
    const res = response.data
    if (res.code !== 0) {
      message.error(res.message || '请求失败')
      return Promise.reject(new Error(res.message))
    }
    return res.data
  },
  (error) => {
    console.error('[HTTP]', error)
    if (error.response?.status === 401) {
      clearToken()
      message.error('登录已过期')
      setTimeout(() => window.location.href = '/login', 1000)
    } else if (error.response?.status === 500) {
      message.error('服务器错误')
    } else {
      message.error(error.message || '网络错误')
    }
    return Promise.reject(error)
  }
)

export default http
