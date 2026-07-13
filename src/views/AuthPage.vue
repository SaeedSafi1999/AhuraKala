<template>
  <div class="auth-container">
    <div class="auth-card">
      <!-- Logo -->
      <div class="auth-logo">
        <svg viewBox="0 0 120 30" fill="none">
          <rect width="120" height="30" rx="6" fill="#7c3aed"/>
          <text x="14" y="21" font-family="Vazirmatn, sans-serif" font-weight="900" font-size="14" fill="white">نوین مارت</text>
        </svg>
      </div>

      <!-- Tabs -->
      <div class="auth-tabs">
        <button
          class="auth-tab"
          :class="{ active: tab === 'login' }"
          @click="tab = 'login'"
        >
          ورود
        </button>
        <button
          class="auth-tab"
          :class="{ active: tab === 'register' }"
          @click="tab = 'register'"
        >
          ثبت‌نام
        </button>
      </div>

      <!-- Login Form -->
      <form v-if="tab === 'login'" @submit.prevent="handleLogin" class="auth-form">
        <div class="form-group">
          <label for="login-email">ایمیل</label>
          <input
            id="login-email"
            v-model="loginForm.email"
            type="email"
            placeholder="example@email.com"
            required
            autocomplete="email"
          />
        </div>
        <div class="form-group">
          <label for="login-password">رمز عبور</label>
          <div class="password-wrapper">
            <input
              id="login-password"
              v-model="loginForm.password"
              :type="showLoginPass ? 'text' : 'password'"
              placeholder="********"
              required
              autocomplete="current-password"
            />
            <button type="button" class="pass-toggle" @click="showLoginPass = !showLoginPass">
              <svg v-if="!showLoginPass" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            </button>
          </div>
        </div>
        <button type="submit" class="auth-submit" :disabled="loginLoading">
          <span v-if="loginLoading" class="spinner"></span>
          <span v-else>ورود به حساب</span>
        </button>
        <p v-if="loginError" class="auth-error">{{ loginError }}</p>
      </form>

      <!-- Register Form -->
      <form v-if="tab === 'register'" @submit.prevent="handleRegister" class="auth-form">
        <div class="form-group">
          <label for="reg-name">نام و نام خانوادگی</label>
          <input
            id="reg-name"
            v-model="registerForm.name"
            type="text"
            placeholder="مثلاً: علی محمدی"
            required
          />
        </div>
        <div class="form-group">
          <label for="reg-email">ایمیل</label>
          <input
            id="reg-email"
            v-model="registerForm.email"
            type="email"
            placeholder="example@email.com"
            required
            autocomplete="email"
          />
        </div>
        <div class="form-group">
          <label for="reg-phone">شماره موبایل</label>
          <input
            id="reg-phone"
            v-model="registerForm.phone"
            type="tel"
            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
            dir="ltr"
          />
        </div>
        <div class="form-group">
          <label for="reg-password">رمز عبور</label>
          <div class="password-wrapper">
            <input
              id="reg-password"
              v-model="registerForm.password"
              :type="showRegPass ? 'text' : 'password'"
              placeholder="حداقل ۶ کاراکتر"
              required
              autocomplete="new-password"
              minlength="6"
            />
            <button type="button" class="pass-toggle" @click="showRegPass = !showRegPass">
              <svg v-if="!showRegPass" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            </button>
          </div>
        </div>
        <button type="submit" class="auth-submit" :disabled="regLoading">
          <span v-if="regLoading" class="spinner"></span>
          <span v-else>ثبت‌نام</span>
        </button>
        <p v-if="regError" class="auth-error">{{ regError }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth.js'

const { login, register } = useAuth()
const router = useRouter()

const tab = ref('login')

const loginForm = ref({ email: '', password: '' })
const registerForm = ref({ name: '', email: '', phone: '', password: '' })

const showLoginPass = ref(false)
const showRegPass = ref(false)

const loginLoading = ref(false)
const regLoading = ref(false)
const loginError = ref('')
const regError = ref('')

async function handleLogin() {
  loginLoading.value = true
  loginError.value = ''
  try {
    await login(loginForm.value.email, loginForm.value.password)
    router.push('/')
  } catch (e) {
    loginError.value = e.message || 'ایمیل یا رمز عبور اشتباه است'
  } finally {
    loginLoading.value = false
  }
}

async function handleRegister() {
  regLoading.value = true
  regError.value = ''
  try {
    await register(registerForm.value)
    router.push('/')
  } catch (e) {
    regError.value = e.message || 'خطا در ثبت‌نام'
  } finally {
    regLoading.value = false
  }
}
</script>

<style scoped>
.auth-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 200px);
}

.auth-container {
  width: 100%;
  max-width: 420px;
  margin: 40px auto;
  padding: 0 16px;
}

.auth-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 32px;
  box-shadow: var(--shadow-md);
}

.auth-logo {
  display: flex;
  justify-content: center;
  margin-bottom: 28px;
}

.auth-logo svg {
  height: 30px;
}

.auth-tabs {
  display: flex;
  border-bottom: 2px solid var(--border-color);
  margin-bottom: 24px;
}

.auth-tab {
  flex: 1;
  text-align: center;
  padding: 12px 16px;
  border: none;
  background: none;
  font-family: var(--font);
  font-size: 15px;
  font-weight: 600;
  color: var(--text-muted);
  cursor: pointer;
  position: relative;
  transition: color var(--transition);
}

.auth-tab.active {
  color: var(--accent);
}

.auth-tab.active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--accent);
  border-radius: 2px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
}

.form-group input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-family: var(--font);
  font-size: 14px;
  outline: none;
  transition: border-color var(--transition);
  box-sizing: border-box;
}

.form-group input:focus {
  border-color: var(--accent);
}

.password-wrapper {
  position: relative;
}

.password-wrapper input {
  padding-left: 44px;
}

.pass-toggle {
  position: absolute;
  left: 4px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  display: flex;
  padding: 6px;
  border-radius: var(--radius-sm);
  transition: color var(--transition);
}

.pass-toggle:hover {
  color: var(--accent);
}

.auth-submit {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: var(--radius-sm);
  background: var(--accent);
  color: #fff;
  font-family: var(--font);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background var(--transition);
  display: flex;
  align-items: center;
  justify-content: center;
}

.auth-submit:hover:not(:disabled) {
  background: var(--accent-dark);
}

.auth-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.auth-error {
  font-size: 13px;
  color: var(--danger);
  text-align: center;
  background: var(--danger-light);
  padding: 8px 12px;
  border-radius: var(--radius-sm);
}
</style>