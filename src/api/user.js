import http from './http'

export function loginByWechat(code) {
  return http.post('/api/auth/wechat', { code })
}

export function getMyInfo() {
  return http.get('/api/user/me')
}

export function getMembers(params) {
  return http.get('/api/user/list', { params })
}

export function addMember(data) {
  return http.post('/api/user/add', data)
}

export function removeMember(userId) {
  return http.post('/api/user/remove', { userId })
}

export function updateMember(userId, data) {
  return http.post('/api/user/update', { userId, ...data })
}

export function generateInviteLink() {
  return http.post('/api/user/invite')
}
