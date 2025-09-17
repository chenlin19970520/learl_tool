import { defineStore } from 'pinia'
import { ref } from 'vue'

// 定义用户store
export const useUserStore = defineStore('user', () => {
  // 状态
  const user = ref({
    id: '',
    name: '',
    email: '',
    isLoggedIn: false
  })

  // 操作
  function login(userData: { id: string; name: string; email: string }) {
    user.value = {
      ...userData,
      isLoggedIn: true
    }
  }

  function logout() {
    user.value = {
      id: '',
      name: '',
      email: '',
      isLoggedIn: false
    }
  }

  function updateUserInfo(userData: Partial<{ name: string; email: string }>) {
    user.value = {
      ...user.value,
      ...userData
    }
  }

  return { 
    user,
    login,
    logout,
    updateUserInfo
  }
})