import { create } from 'zustand'
import { getCurrentUser, setCurrentUser, clearToken } from '../utils/auth'

// 默认用户
const defaultUser = {
  name: '张三',
  avatar: null,
  account: 'zhangsan',
  userId: 'default-user-001'
}

// 初始化时获取用户，如果没有则使用默认用户
const initialUser = getCurrentUser() || defaultUser

export const useUserStore = create((set) => ({
  user: initialUser,

  setUser: (user) => {
    if (user) {
      setCurrentUser(user)
    }
    set({ user: user || defaultUser })
  },

  logout: () => {
    clearToken()
    set({ user: defaultUser })
  },
}))