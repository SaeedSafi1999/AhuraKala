<template>
  <div class="space-y-8">
    <!-- Hero Slider -->
    <section class="relative bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
      <div class="relative min-h-[240px] md:min-h-[300px]">
        <div
          v-for="(slide, idx) in heroSlides"
          :key="idx"
          class="absolute inset-0 flex items-center justify-between p-8 md:p-12 opacity-0 transition-opacity duration-500 pointer-events-none"
          :class="{ 'opacity-100 pointer-events-auto relative': currentSlide === idx }"
        >
          <div class="max-w-sm">
            <h2 class="text-2xl md:text-3xl font-extrabold text-[var(--color-text)] mb-3 leading-tight">{{ slide.title }}</h2>
            <p class="text-base text-[var(--color-text-muted)] mb-6">{{ slide.desc }}</p>
            <button class="bg-[var(--color-accent)] text-white border-none px-8 py-3 rounded-full text-sm font-semibold cursor-pointer transition-all hover:bg-[var(--color-accent-dark)]">خرید کنید</button>
          </div>
          <div class="text-7xl md:text-8xl animate-float">{{ slide.icon }}</div>
        </div>
      </div>
      <div class="flex justify-center gap-2 pb-4">
        <span v-for="(slide, idx) in heroSlides" :key="idx" class="w-2.5 h-2.5 rounded-full bg-[var(--color-border)] cursor-pointer transition-all" :class="{ '!bg-[var(--color-accent)] w-7 rounded-md': currentSlide === idx }" @click="currentSlide = idx"></span>
      </div>
    </section>

    <!-- Flash Sale -->
    <section class="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-2xl p-6">
      <div class="flex items-center justify-between flex-wrap gap-4 mb-5">
        <div class="flex items-center gap-5">
          <span class="text-xl font-extrabold text-[var(--color-accent)]">⚡ حراج ویژه</span>
          <div class="flex gap-2">
            <span v-for="(val, key) in timer" :key="key" class="flex flex-col items-center bg-[var(--color-bg-secondary)] px-2.5 py-1.5 rounded-lg min-w-[44px] stagger-1">
              <span class="text-lg font-extrabold text-[var(--color-accent)] leading-tight">{{ val }}</span>
              <span class="text-[10px] text-[var(--color-text-muted)]">{{ { hours: 'ساعت', minutes: 'دقیقه', seconds: 'ثانیه' }[key] }}</span>
            </span>
          </div>
        </div>
        <button class="bg-transparent border-none text-[var(--color-accent)] font-[Vazirmatn,sans-serif] text-sm cursor-pointer flex items-center gap-1 transition-all hover:gap-2">مشاهده همه <span class="text-base">←</span></button>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <router-link v-for="(product, idx) in flashProducts" :key="product.id" :to="`/product/${product.id}`" class="group bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl overflow-hidden no-underline text-inherit transition-all hover:shadow-md hover:-translate-y-1 animate-fade-in-up" :class="`stagger-${idx + 1}`">
          <div class="relative h-36 bg-[var(--color-bg-secondary)] flex items-center justify-center overflow-hidden">
            <div class="absolute top-2 right-2 z-10 bg-[var(--color-accent)] text-white text-xs font-bold px-2.5 py-1 rounded-full">-{{ product.discount }}%</div>
            <img :src="product.image" :alt="product.title" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" loading="lazy" />
          </div>
          <div class="p-3">
            <h4 class="text-sm font-semibold text-[var(--color-text)] leading-5 line-clamp-2 min-h-[2.5rem]">{{ product.title }}</h4>
            <div class="flex items-center gap-1.5 my-2">
              <span class="text-yellow-500 text-xs">{{ '★'.repeat(product.rating) }}{{ '☆'.repeat(5 - product.rating) }}</span>
              <span class="text-[11px] text-[var(--color-text-muted)]">({{ product.reviews }})</span>
            </div>
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-xs text-[var(--color-text-muted)] line-through">{{ getOriginalPrice(product).toLocaleString() }}</span>
              <span class="text-base font-extrabold text-[var(--color-accent)]">{{ product.price.toLocaleString() }}</span>
              <span class="text-[11px] text-[var(--color-text-muted)]">تومان</span>
            </div>
            <button @click.prevent="addToCart(product)" class="w-full flex items-center justify-center gap-1.5 py-2 mt-2.5 border border-[var(--color-accent)] rounded-lg bg-transparent text-[var(--color-accent)] font-[Vazirmatn,sans-serif] text-xs font-medium cursor-pointer transition-all hover:bg-[var(--color-accent)] hover:text-white">
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              افزودن به سبد
            </button>
          </div>
        </router-link>
      </div>
    </section>

    <!-- Banners -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="flex items-center justify-between p-6 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-200 animate-fade-in-up stagger-1">
        <div>
          <span class="text-xs font-bold text-[var(--color-accent)] bg-white/30 px-3 py-1 rounded-full">فروش ویژه</span>
          <h3 class="text-xl font-bold text-gray-800 mt-2 mb-1">تا ۶۰٪ تخفیف</h3>
          <p class="text-sm text-gray-600 mb-3">روی محصولات منتخب</p>
          <button class="bg-gray-800 text-white border-none px-5 py-2 rounded-full text-sm font-medium cursor-pointer transition-all hover:bg-gray-700">خرید کنید</button>
        </div>
        <div class="text-5xl">🏷️</div>
      </div>
      <div class="flex items-center justify-between p-6 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 animate-fade-in-up stagger-2">
        <div>
          <span class="text-xs font-bold text-[var(--color-accent)] bg-white/30 px-3 py-1 rounded-full">ارسال سریع</span>
          <h3 class="text-xl font-bold text-gray-800 mt-2 mb-1">تحویل امروز</h3>
          <p class="text-sm text-gray-600 mb-3">فقط در تهران</p>
          <button class="bg-gray-800 text-white border-none px-5 py-2 rounded-full text-sm font-medium cursor-pointer transition-all hover:bg-gray-700">خرید کنید</button>
        </div>
        <div class="text-5xl">🚀</div>
      </div>
      <div class="flex items-center justify-between p-6 rounded-2xl bg-gradient-to-br from-pink-100 to-pink-200 animate-fade-in-up stagger-3">
        <div>
          <span class="text-xs font-bold text-[var(--color-accent)] bg-white/30 px-3 py-1 rounded-full">جدیدترین‌ها</span>
          <h3 class="text-xl font-bold text-gray-800 mt-2 mb-1">محصولات جدید</h3>
          <p class="text-sm text-gray-600 mb-3">بهترین برندها</p>
          <button class="bg-gray-800 text-white border-none px-5 py-2 rounded-full text-sm font-medium cursor-pointer transition-all hover:bg-gray-700">خرید کنید</button>
        </div>
        <div class="text-5xl">✨</div>
      </div>
    </section>

    <!-- Product Tabs -->
    <section class="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-2xl p-6">
      <div class="flex items-center justify-between flex-wrap gap-3 mb-5">
        <h2 class="text-xl font-bold text-[var(--color-text)]">محصولات</h2>
        <div class="flex gap-2">
          <button v-for="tab in productTabs" :key="tab.key" @click="activeTab = tab.key" class="flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-card)] text-sm text-[var(--color-text-secondary)] font-[Vazirmatn,sans-serif] cursor-pointer transition-all" :class="{ '!bg-[var(--color-accent)] !border-[var(--color-accent)] !text-white': activeTab === tab.key }">
            {{ tab.label }}
            <span class="text-[11px] bg-[var(--color-bg-secondary)] px-2 py-0.5 rounded-full text-[var(--color-text-muted)]" :class="{ '!bg-white/20 !text-white': activeTab === tab.key }">{{ tab.count }}</span>
          </button>
        </div>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <router-link v-for="(product, idx) in filteredProducts" :key="product.id" :to="`/product/${product.id}`" class="group bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl overflow-hidden no-underline text-inherit transition-all hover:shadow-md hover:-translate-y-1 animate-fade-in-up" :class="`stagger-${(idx % 8) + 1}`">
          <div v-if="product.discount" class="absolute top-2 right-2 z-10 bg-[var(--color-accent)] text-white text-xs font-bold px-2.5 py-1 rounded-full">-{{ product.discount }}%</div>
          <div class="relative h-40 bg-[var(--color-bg-secondary)] flex items-center justify-center overflow-hidden">
            <img :src="product.image" :alt="product.title" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" loading="lazy" />
          </div>
          <div class="p-3">
            <h4 class="text-sm font-semibold text-[var(--color-text)] leading-5 line-clamp-2 min-h-[2.5rem]">{{ product.title }}</h4>
            <div class="flex items-center gap-1.5 my-2">
              <span class="text-yellow-500 text-xs">{{ '★'.repeat(product.rating) }}{{ '☆'.repeat(5 - product.rating) }}</span>
              <span class="text-[11px] text-[var(--color-text-muted)]">({{ product.reviews }})</span>
            </div>
            <div class="flex items-center gap-2 flex-wrap">
              <span v-if="product.discount" class="text-xs text-[var(--color-text-muted)] line-through">{{ getOriginalPrice(product).toLocaleString() }}</span>
              <span class="text-base font-extrabold text-[var(--color-accent)]">{{ product.price.toLocaleString() }}</span>
              <span class="text-[11px] text-[var(--color-text-muted)]">تومان</span>
            </div>
            <button @click.prevent="addToCart(product)" class="w-full flex items-center justify-center gap-1.5 py-2 mt-2.5 border border-[var(--color-accent)] rounded-lg bg-transparent text-[var(--color-accent)] font-[Vazirmatn,sans-serif] text-xs font-medium cursor-pointer transition-all hover:bg-[var(--color-accent)] hover:text-white">
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              افزودن به سبد
            </button>
          </div>
        </router-link>
      </div>
    </section>

    <!-- Brands -->
    <section class="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-2xl p-6">
      <h2 class="text-xl font-bold text-[var(--color-text)] mb-5">برندهای محبوب</h2>
      <div class="grid grid-cols-3 md:grid-cols-5 gap-3">
        <div v-for="(brand, idx) in brands" :key="brand" class="text-center py-5 bg-[var(--color-bg-secondary)] rounded-xl text-sm font-semibold text-[var(--color-text-secondary)] cursor-pointer transition-all hover:bg-[var(--color-accent-light)] hover:text-[var(--color-accent)] animate-fade-in-up" :class="`stagger-${idx + 1}`">{{ brand }}</div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useCart } from '../composables/useCart.js'

const { addToCart, getOriginalPrice } = useCart()

const currentSlide = ref(0)
const heroSlides = [
  { title: 'خرید هوشمند، زندگی آسان', desc: 'بهترین محصولات با بهترین قیمت‌ها در دیجی‌کالا', icon: '🎯' },
  { title: 'فروش بزرگ تابستانه', desc: 'تا ۵۰٪ تخفیف روی محصولات منتخب', icon: '☀️' },
  { title: 'ارسال رایگان', desc: 'برای خرید‌های بالای ۵۰۰ هزار تومان', icon: '🚚' },
]

const timer = ref({ hours: '۰۲', minutes: '۱۵', seconds: '۴۵' })
const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
function toPersianNum(num) {
  return num.toString().padStart(2, '0').split('').map(d => persianDigits[parseInt(d)]).join('')
}

let countdownInterval = null
let slideInterval = null

onMounted(() => {
  slideInterval = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % heroSlides.value.length
  }, 4000)

  let totalSeconds = 2 * 3600 + 15 * 60 + 45
  countdownInterval = setInterval(() => {
    if (totalSeconds <= 0) return
    totalSeconds--
    const h = Math.floor(totalSeconds / 3600)
    const m = Math.floor((totalSeconds % 3600) / 60)
    const s = totalSeconds % 60
    timer.value.hours = toPersianNum(h)
    timer.value.minutes = toPersianNum(m)
    timer.value.seconds = toPersianNum(s)
  }, 1000)
})

onBeforeUnmount(() => {
  clearInterval(slideInterval)
  clearInterval(countdownInterval)
})

const activeTab = ref('most-sold')
const productTabs = [
  { key: 'most-sold', label: 'پرفروش‌ترین', count: 12 },
  { key: 'newest', label: 'جدیدترین', count: 8 },
  { key: 'cheapest', label: 'ارزان‌ترین', count: 15 },
]

const allProducts = [
  { id: 1, title: 'گوشی موبایل اپل آیفون ۱۵ پرو مکس ۲۵۶ گیگ', price: 54900000, discount: 12, rating: 4, reviews: 128, image: 'https://picsum.photos/seed/iphone15/200/200' },
  { id: 2, title: 'لپ تاپ ایسوس ROG Zephyrus G14', price: 38900000, discount: 8, rating: 5, reviews: 96, image: 'https://picsum.photos/seed/asusrog/200/200' },
  { id: 3, title: 'هدفون بی‌سیم سونی WH-1000XM5', price: 12500000, discount: 15, rating: 4, reviews: 207, image: 'https://picsum.photos/seed/sonyxm5/200/200' },
  { id: 4, title: 'کفش ورزشی نایک ایر مکس ۲۰۲۴', price: 5800000, discount: 0, rating: 4, reviews: 64, image: 'https://picsum.photos/seed/nikeair/200/200' },
  { id: 5, title: 'ساعت هوشمند اپل واچ سری ۹', price: 22400000, discount: 10, rating: 5, reviews: 312, image: 'https://picsum.photos/seed/applewatch9/200/200' },
  { id: 6, title: 'پلی استیشن ۵ اسلیم + دو دسته', price: 33200000, discount: 5, rating: 4, reviews: 183, image: 'https://picsum.photos/seed/ps5/200/200' },
  { id: 7, title: 'کتاب صوتی – هنر شفاف اندیشیدن', price: 245000, discount: 20, rating: 3, reviews: 45, image: 'https://picsum.photos/seed/book1/200/200' },
  { id: 8, title: 'اسپیکر قابل حمل جی بی ال فلپ ۶', price: 7800000, discount: 0, rating: 4, reviews: 91, image: 'https://picsum.photos/seed/jblflip6/200/200' },
  { id: 9, title: 'قهوه‌ساز دلونگی مگنفیکا اس', price: 18500000, discount: 18, rating: 5, reviews: 76, image: 'https://picsum.photos/seed/delonghi/200/200' },
  { id: 10, title: 'عطر ادکلن شنل شماره ۵', price: 12500000, discount: 0, rating: 4, reviews: 42, image: 'https://picsum.photos/seed/chanel5/200/200' },
  { id: 11, title: 'مانیتور منحنی سامسونگ ۳۲ اینچ 4K', price: 16900000, discount: 7, rating: 4, reviews: 58, image: 'https://picsum.photos/seed/samsungmonitor/200/200' },
  { id: 12, title: 'کیبورد مکانیکی لاجیتک G Pro X', price: 5200000, discount: 0, rating: 5, reviews: 134, image: 'https://picsum.photos/seed/logitechkey/200/200' },
]

const filteredProducts = computed(() => {
  const sorted = [...allProducts]
  if (activeTab.value === 'most-sold') sorted.sort((a, b) => b.reviews - a.reviews)
  else if (activeTab.value === 'newest') sorted.sort((a, b) => b.id - a.id)
  else if (activeTab.value === 'cheapest') sorted.sort((a, b) => a.price - b.price)
  return sorted
})

const flashProducts = computed(() => allProducts.filter(p => p.discount > 0).slice(0, 6))
const brands = ['اپل', 'سامسونگ', 'شیائومی', 'نایک', 'ایسوس', 'لنوو', 'سونی', 'الجی', 'بوش', 'هوآوی']
</script>