
import { ref, computed } from 'vue'

const savedUser = localStorage.getItem('currentUser')

export const currentUser = ref(
  savedUser ? JSON.parse(savedUser) : null
)

export const isAuthenticated = computed(() => !!currentUser.value)

export function login(email, password) {
  const users = JSON.parse(localStorage.getItem('users') || '[]')

  const user = users.find(
    (item) => item.email === email && item.password === password
  )

  if (!user) {
    return { success: false, message: 'Неправильний email або пароль' }
  }

  currentUser.value = {
    name: user.name,
    email: user.email
  }

  localStorage.setItem('currentUser', JSON.stringify(currentUser.value))

  return { success: true }
}

export function register(name, email, password) {
  const users = JSON.parse(localStorage.getItem('users') || '[]')

  const existingUser = users.find((item) => item.email === email)

  if (existingUser) {
    return { success: false, message: 'Такий email вже зареєстрований' }
  }

  const newUser = { name, email, password }

  users.push(newUser)
  localStorage.setItem('users', JSON.stringify(users))

  currentUser.value = { name, email }
  localStorage.setItem('currentUser', JSON.stringify(currentUser.value))

  return { success: true }
}

export function logout() {
  currentUser.value = null
  localStorage.removeItem('currentUser')
}
