import { ref, computed } from 'vue'

const currentUser = ref(null)
const isAuthenticated = computed(() => !!currentUser.value)

// Load from localStorage on init
const savedUser = localStorage.getItem('novinmart-user')
if (savedUser) {
  try {
    currentUser.value = JSON.parse(savedUser)
  } catch {
    localStorage.removeItem('novinmart-user')
  }
}

export function useAuth() {
  function login(email, password) {
    // Simulated login - check stored users
    const users = JSON.parse(localStorage.getItem('novinmart-users') || '[]')
    const user = users.find(u => u.email === email && u.password === password)
    if (!user) {
      throw new Error('ایمیل یا رمز عبور اشتباه است')
    }
    currentUser.value = { email: user.email, name: user.name, phone: user.phone }
    localStorage.setItem('novinmart-user', JSON.stringify(currentUser.value))
    return currentUser.value
  }

  function register(userData) {
    const users = JSON.parse(localStorage.getItem('novinmart-users') || '[]')
    if (users.find(u => u.email === userData.email)) {
      throw new Error('این ایمیل قبلاً ثبت شده است')
    }
    const newUser = { name: userData.name, email: userData.email, phone: userData.phone, password: userData.password }
    users.push(newUser)
    localStorage.setItem('novinmart-users', JSON.stringify(users))

    // Auto login after register
    currentUser.value = { email: newUser.email, name: newUser.name, phone: newUser.phone }
    localStorage.setItem('novinmart-user', JSON.stringify(currentUser.value))
    return currentUser.value
  }

  function logout() {
    currentUser.value = null
    localStorage.removeItem('novinmart-user')
  }

  return {
    currentUser,
    isAuthenticated,
    login,
    register,
    logout,
  }
}