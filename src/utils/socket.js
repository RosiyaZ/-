import { io } from 'socket.io-client'
import { getToken } from './auth'

let socket = null

export function connectSocket() {
  if (socket && socket.connected) return socket

  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

  socket = io(baseUrl, {
    auth: { token: getToken() },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionDelay: 1000,
  })

  socket.on('connect', () => {
    console.log('[Socket] 已连接:', socket.id)
  })

  // 收到新消息
  socket.on('new-message', (data) => {
    window.dispatchEvent(new CustomEvent('new-message', { detail: data }))
  })

  // 表格变更广播
  socket.on('table-changed', (data) => {
    window.dispatchEvent(new CustomEvent('table-changed', { detail: data }))
  })

  // 已知晓确认
  socket.on('task-acknowledged', (data) => {
    window.dispatchEvent(new CustomEvent('task-acknowledged', { detail: data }))
  })

  return socket
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export function emit(event, data) {
  if (socket && socket.connected) {
    socket.emit(event, data)
  }
}