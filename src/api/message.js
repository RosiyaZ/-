import http from './http'

export function getMessages(params) {
  return http.get('/api/message/list', { params })
}

export function readMessage(messageId) {
  return http.post('/api/message/read', { messageId })
}

export function readAllMessages() {
  return http.post('/api/message/read-all')
}

export function getUnreadCount() {
  return http.get('/api/message/unread-count')
}
