const TOKEN_KEY = 'team_collab_token'
const USER_KEY = 'team_collab_user'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export function getCurrentUser() {
  const str = localStorage.getItem(USER_KEY)
  if (!str) {
    // 返回默认用户，这样不需要登录就能使用
    return {
      name: '张三',
      avatar: null,
      account: 'zhangsan',
      userId: 'default-user-001'
    }
  }
  try { return JSON.parse(str) } catch { 
    return {
      name: '张三',
      avatar: null,
      account: 'zhangsan',
      userId: 'default-user-001'
    }
  }
}

export function setCurrentUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function isLoggedIn() {
  return !!getToken()
}