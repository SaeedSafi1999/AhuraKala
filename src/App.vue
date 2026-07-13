<template>
  <div class="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] font-[Vazirmatn,Tahoma,sans-serif] dir-rtl">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-[var(--color-bg-card)] border-b border-[var(--color-border)] shadow-sm transition-shadow duration-300" :class="{ 'shadow-md': isScrolled }">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex items-center gap-5 py-3">
          <!-- Logo -->
          <router-link to="/" class="flex items-center gap-2 no-underline shrink-0">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="var(--color-accent)"/>
              <text x="16" y="22" text-anchor="middle" font-size="18" font-weight="bold" fill="white" font-family="Vazir, sans-serif">N</text>
            </svg>
            <span class="text-lg font-bold text-[var(--color-accent)]">نوین‌کالا</span>
          </router-link>

          <!-- Search -->
          <div class="flex-1 max-w-md hidden md:block">
            <div class="relative">
              <svg class="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-text-muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input type="text" placeholder="جستجوی محصولات ..." v-model="searchQuery" class="w-full pr-10 pl-4 py-2.5 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-full text-sm outline-none transition-colors focus:border-[var(--color-accent)]" @keyup.enter="handleSearch" />
            </div>
          </div>

          <!-- Actions -->
          <div class="flex items-center gap-2">
            <!-- Theme Toggle -->
            <button @click="toggleTheme" class="w-9 h-9 flex items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-card)] text-[var(--color-text-secondary)] cursor-pointer transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]" :title="isDark ? 'حالت روشن' : 'حالت تاریک'">
              <svg v-if="isDark" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
              <svg v-else class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            </button>

            <!-- Auth -->
            <template v-if="!isAuthenticated">
              <router-link to="/auth" class="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] text-sm text-[var(--color-text-secondary)] no-underline transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]">
                <svg class="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <span class="hidden sm:inline">ورود | ثبت‌نام</span>
              </router-link>
            </template>
            <template v-else>
              <div class="relative" @click.stop>
                <button @click="showDropdown = !showDropdown" class="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] text-sm text-[var(--color-text-secondary)] cursor-pointer transition-all hover:border-[var(--color-accent)]">
                  <svg class="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  <span class="hidden sm:inline max-w-24 truncate">{{ currentUser.name }}</span>
                  <svg class="w-3.5 h-3.5 transition-transform" :class="{ 'rotate-180': showDropdown }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div v-if="showDropdown" class="absolute left-0 top-full mt-1.5 w-56 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl shadow-lg z-50 overflow-hidden animate-slide-down">
                  <div class="p-4 border-b border-[var(--color-border)]">
                    <div class="font-semibold text-sm">{{ currentUser.name }}</div>
                    <div class="text-xs text-[var(--color-text-muted)] mt-0.5">{{ currentUser.email }}</div>
                  </div>
                  <button @click="logout" class="flex items-center gap-2 w-full px-4 py-3 text-sm text-red-500 bg-transparent border-none cursor-pointer transition-colors hover:bg-red-50 dark:hover:bg-red-900/20">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                    خروج از حساب
                  </button>
                </div>
              </div>
            </template>

            <!-- Cart -->
            <router-link to="/cart" class="relative flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-card)] text-sm text-[var(--color-text-secondary)] no-underline transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]">
              <svg class="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              <span class="hidden sm:inline">سبد خرید</span>
              <span v-if="totalCartItems > 0" class="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] flex items-center justify-center px-1 rounded-full bg-[var(--color-accent)] text-white text-[10px] font-bold border-2 border-[var(--color-bg-card)]">{{ totalCartItems }}</span>
            </router-link>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="border-t border-[var(--color-border)] hidden md:block">
        <div class="max-w-7xl mx-auto px-4">
          <div class="flex items-center gap-1 py-1 overflow-x-auto scrollbar-none">
            <div class="flex items-center gap-1.5 px-3.5 py-2 rounded-full cursor-pointer text-sm font-semibold bg-[var(--color-accent-light)] text-[var(--color-accent)] shrink-0 transition-all hover:bg-[var(--color-accent)] hover:text-white"
              @mouseenter="showCategoryDropdown = true"
              @mouseleave="showCategoryDropdown = false">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              دسته‌بندی کالاها
            </div>
            <div v-for="item in navItems" :key="item.name" class="flex items-center gap-1.5 px-3.5 py-2 rounded-full cursor-pointer text-sm text-[var(--color-text-secondary)] whitespace-nowrap transition-all hover:bg-[var(--color-accent-light)] hover:text-[var(--color-accent)]" @click="$router.push('/')">
              <span v-html="item.icon"></span>
              {{ item.name }}
            </div>
          </div>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 py-6 pb-24">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Mobile Bottom Navigation -->
    <nav class="fixed bottom-0 left-0 right-0 z-50 bg-[var(--color-bg-card)] border-t border-[var(--color-border)] md:hidden safe-area-bottom">
      <div class="flex items-center justify-around py-2">
        <router-link to="/" class="flex flex-col items-center gap-0.5 px-3 py-1 no-underline text-[10px] transition-colors" :class="$route.path === '/' ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span>خانه</span>
        </router-link>
        <div class="flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] text-[var(--color-text-muted)] cursor-pointer" @click="openMobileCategories">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          <span>دسته‌بندی</span>
        </div>
        <router-link to="/cart" class="relative flex flex-col items-center gap-0.5 px-3 py-1 no-underline text-[10px] transition-colors" :class="$route.path === '/cart' ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span>سبد خرید</span>
          <span v-if="totalCartItems > 0" class="absolute -top-0.5 -right-0 min-w-[16px] h-4 flex items-center justify-center px-1 rounded-full bg-[var(--color-accent)] text-white text-[9px] font-bold">{{ totalCartItems }}</span>
        </router-link>
        <div class="flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] text-[var(--color-text-muted)]">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <span>علاقه‌مندی</span>
        </div>
        <router-link to="/auth" class="flex flex-col items-center gap-0.5 px-3 py-1 no-underline text-[10px] transition-colors" :class="$route.path === '/auth' ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span>{{ isAuthenticated ? 'پروفایل' : 'ورود' }}</span>
        </router-link>
      </div>
    </nav>

    <!-- Scroll to Top -->
    <transition name="fade">
      <button v-if="showScrollTop" @click="scrollToTop" class="fixed bottom-24 md:bottom-8 left-6 z-40 w-11 h-11 flex items-center justify-center rounded-full bg-[var(--color-accent)] text-white shadow-lg border-none cursor-pointer transition-all hover:bg-[var(--color-accent-dark)] hover:scale-110 animate-bounce-in" title="بازگشت به بالا">
        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m18 15-6-6-6 6"/></svg>
      </button>
    </transition>

    <!-- Footer -->
    <footer class="bg-[var(--color-bg-card)] border-t border-[var(--color-border)] mt-8 hidden md:block">
      <div class="max-w-7xl mx-auto px-4 py-8">
        <div class="grid grid-cols-5 gap-6 pb-8 border-b border-[var(--color-border)]">
          <div class="col-span-2">
            <div class="flex items-center gap-2 mb-3">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none"><rect width="32" height="32" rx="8" fill="var(--color-accent)"/><text x="16" y="22" text-anchor="middle" font-size="18" font-weight="bold" fill="white" font-family="Vazir, sans-serif">N</text></svg>
              <span class="text-lg font-bold text-[var(--color-accent)]">نوین‌کالا</span>
            </div>
            <p class="text-sm text-[var(--color-text-muted)] leading-7">فروشگاه اینترنتی نوین‌کالا، با ارائه طیف گسترده‌ای از کالاهای اورجینال، تجربه خریدی مطمئن و لذت‌بخش را برای شما فراهم می‌کند.</p>
          </div>
          <div>
            <h4 class="font-bold text-sm mb-4">خدمات مشتریان</h4>
            <ul class="space-y-2.5 text-sm text-[var(--color-text-muted)]">
              <li><a href="#" class="no-underline text-inherit transition-colors hover:text-[var(--color-accent)]">پرسش‌های متداول</a></li>
              <li><a href="#" class="no-underline text-inherit transition-colors hover:text-[var(--color-accent)]">راهنمای خرید</a></li>
              <li><a href="#" class="no-underline text-inherit transition-colors hover:text-[var(--color-accent)]">رویه بازگرداندن کالا</a></li>
              <li><a href="#" class="no-underline text-inherit transition-colors hover:text-[var(--color-accent)]">شرایط استفاده</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold text-sm mb-4">خدمات نوین‌کالا</h4>
            <ul class="space-y-2.5 text-sm text-[var(--color-text-muted)]">
              <li><a href="#" class="no-underline text-inherit transition-colors hover:text-[var(--color-accent)]">فروش در نوین‌کالا</a></li>
              <li><a href="#" class="no-underline text-inherit transition-colors hover:text-[var(--color-accent)]">مجله نوین‌کالا</a></li>
              <li><a href="#" class="no-underline text-inherit transition-colors hover:text-[var(--color-accent)]">ارسال اکسپرس</a></li>
              <li><a href="#" class="no-underline text-inherit transition-colors hover:text-[var(--color-accent)]">خرید سازمانی</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold text-sm mb-4">ارتباط با ما</h4>
            <ul class="space-y-2.5 text-sm text-[var(--color-text-muted)]">
              <li><a href="#" class="no-underline text-inherit transition-colors hover:text-[var(--color-accent)]">تماس با ما</a></li>
              <li><a href="#" class="no-underline text-inherit transition-colors hover:text-[var(--color-accent)]">درباره ما</a></li>
              <li><a href="#" class="no-underline text-inherit transition-colors hover:text-[var(--color-accent)]">حریم خصوصی</a></li>
            </ul>
          </div>
        </div>
        <div class="flex items-center justify-between pt-6">
          <span class="text-xs text-[var(--color-text-muted)]">© ۱۴۰۵ - ۱۴۰۶ نوین‌کالا - تمام حقوق محفوظ است.</span>
          <div class="flex gap-3">
            <a href="#" class="w-8 h-8 flex items-center justify-center rounded-lg bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-accent)] hover:text-white" title="اینستاگرام">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
            </a>
            <a href="#" class="w-8 h-8 flex items-center justify-center rounded-lg bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-accent)] hover:text-white" title="تلگرام">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.127.037.358.028.503-.024.324-1.172 5.052-1.62 6.69-.2.73-.612.976-1.005.996-.68.035-1.196-.449-1.857-.88-.477-.319-.997-.674-1.582-.68a1.348 1.348 0 0 0-.824.274c-.557.443-1.106.829-1.28 1.054l-.008.007c-.306.39-.622.77-.954.895-.5.191-.944.065-1.305-.423-.433-.586-.843-1.214-1.277-1.911l-.144-.23c-.27-.428-1.593-2.622-1.754-2.836-.168-.222-.24-.496-.14-.752.093-.24.315-.373.639-.392.46-.027 1.082.29 1.73.546.749.296 1.515.622 2.26.53.413-.052.8-.213 1.114-.528.303-.303.597-.623.892-.944.186-.202.73-.793.832-.967.16-.273.203-.59-.069-.851-.211-.203-.56-.278-.848-.322-.435-.066-2.29-.673-3.034-.847-.59-.138-1.305-.3-1.92-.28-.644.02-1.57.146-2.262.852-.636.648-1.096 1.529-.87 1.944.07.13.208.21.342.278.22.112.447.214.666.33.15.08.29.164.386.286.145.185.1.32.008.464-.03.046-.454.606-.654.834-.115.132-.266.245-.457.18-.204-.07-.394-.166-.592-.258l-.026-.012c-.268-.124-.745-.346-.914-.367-.508-.064-.82.13-.902.38-.074.226.06.833.272 1.372.25.639.576 1.248.852 1.767l.025.048c.286.532.614 1.147.698 1.358.12.305.132.567-.004.824-.106.2-.305.316-.555.307-.09-.004-3.43-1.05-4.878-2.036a.533.533 0 0 1-.118-.145c-.154-.238-.23-.618-.028-.83.04-.043.09-.082.138-.12.068-.056.138-.11.206-.166.556-.452 1.108-.9 1.647-1.36.42-.36.834-.729 1.241-1.103.148-.137.304-.26.466-.375.394-.278.72-.55 1.188-.774.274-.13.466-.17.57-.244.11-.078.127-.24.122-.39-.006-.21-.015-.418-.024-.627-.013-.34-.027-.68-.027-1.02 0-.404.045-1.104.157-1.532.068-.258.229-.482.478-.605.28-.139.62-.167.962-.15.23.012.465.044.695.077l.042.006c.492.07 1.104.2 1.34.371.156.114.254.299.244.518-.01.2-.287.38-.642.53z"/></svg>
            </a>
            <a href="#" class="w-8 h-8 flex items-center justify-center rounded-lg bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-accent)] hover:text-white" title="لینکدین">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>

    <!-- Toast -->
    <transition name="toast">
      <div v-if="toastVisible" class="fixed bottom-28 md:bottom-20 left-1/2 -translate-x-1/2 z-[9999] flex items-center gap-2.5 px-5 py-3.5 bg-[#1a1a2e] text-white rounded-xl shadow-2xl text-sm font-medium pointer-events-auto">
        <svg v-if="toastType === 'success'" class="w-5 h-5 text-green-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        <svg v-if="toastType === 'error'" class="w-5 h-5 text-red-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        <svg v-if="toastType === 'info'" class="w-5 h-5 text-blue-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        <span>{{ toastMessage }}</span>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from './composables/useAuth.js'
import { useCart } from './composables/useCart.js'

const { currentUser, isAuthenticated, logout } = useAuth()
const { totalCartItems } = useCart()
const router = useRouter()

const searchQuery = ref('')
const isDark = ref(false)
const isScrolled = ref(false)
const showScrollTop = ref(false)
const showDropdown = ref(false)
const showCategoryDropdown = ref(false)
const showMobileCategories = ref(false)
const toastVisible = ref(false)
const toastMessage = ref('')
const toastType = ref('success')

function showToast(msg, type = 'success') {
  toastMessage.value = msg
  toastType.value = type
  toastVisible.value = true
  setTimeout(() => { toastVisible.value = false }, 2500)
}

// Expose showToast for children
window.__toast = showToast

function handleSearch() {
  if (searchQuery.value.trim()) {
    router.push({ path: '/', query: { search: searchQuery.value.trim() } })
  }
}

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('novin-theme', isDark.value ? 'dark' : 'light')
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function handleScroll() {
  isScrolled.value = window.scrollY > 10
  showScrollTop.value = window.scrollY > 400
}

function closeDropdown(e) {
  if (showDropdown.value) showDropdown.value = false
}

function openMobileCategories() {
  showMobileCategories.value = true
}

const navItems = [
  { name: 'موبایل', icon: '📱' },
  { name: 'لپ تاپ', icon: '💻' },
  { name: 'کتاب', icon: '📚' },
  { name: 'آرایشی', icon: '💄' },
  { name: 'ورزشی', icon: '⚽' },
  { name: 'خانه', icon: '🏠' },
  { name: 'خودرو', icon: '🚗' },
  { name: 'ابزار', icon: '🔧' },
  { name: 'غذایی', icon: '🍔' },
  { name: 'کودک', icon: '🧸' },
]

onMounted(() => {
  const savedTheme = localStorage.getItem('novin-theme')
  if (savedTheme === 'dark') {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('click', closeDropdown)
  handleScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('click', closeDropdown)
})
</script>

<style>
/* Page transition */
.page-enter-active {
  animation: fadeInUp 0.4s ease;
}
.page-leave-active {
  animation: fadeIn 0.2s ease reverse;
}

/* Toast transition */
.toast-enter-active {
  animation: toastIn 0.3s ease;
}
.toast-leave-active {
  animation: toastOut 0.3s ease;
}

/* Fade transition for scroll to top */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* Dir RTL for the whole app */
[dir="rtl"] { direction: rtl; }
.dir-rtl { direction: rtl; }

/* Safe area for mobile */
.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom, 0);
}

/* Hide scrollbar */
.scrollbar-none::-webkit-scrollbar { display: none; }
.scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
</style>