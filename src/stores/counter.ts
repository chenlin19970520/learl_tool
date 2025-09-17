import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// 使用组合式API风格定义store
export const useCounterStore = defineStore('counter', () => {
  // 状态
  const count = ref(0)
  const name = ref('计数器')

  // 计算属性
  const doubleCount = computed(() => count.value * 2)

  // 操作
  function increment() {
    count.value++
  }

  function decrement() {
    count.value--
  }

  function reset() {
    count.value = 0
  }

  function setName(newName: string) {
    name.value = newName
  }

  return { 
    count, 
    name, 
    doubleCount, 
    increment, 
    decrement, 
    reset,
    setName
  }
})