<template>
  <div>
    <!-- Loading State -->
    <div v-if="loading" class="flex flex-col items-center justify-center py-24 text-center">
      <div class="w-12 h-12 border-4 border-[var(--color-border)] border-t-[var(--color-accent)] rounded-full animate-spin mb-4"></div>
      <p class="text-[var(--color-text-muted)] text-sm">در حال بارگذاری محصول...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="flex flex-col items-center justify-center py-24 text-center">
      <svg class="w-16 h-16 text-[var(--color-accent)] mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>
      <h2 class="text-xl font-bold text-[var(--color-text)] mb-2">محصول یافت نشد</h2>
      <p class="text-[var(--color-text-muted)] text-sm mb-5">محصول مورد نظر شما در فروشگاه موجود نیست.</p>
      <router-link to="/" class="inline-flex items-center gap-2 px-6 py-2.5 bg-[var(--color-accent)] text-white rounded-full text-sm font-medium no-underline transition-all hover:bg-[var(--color-accent-dark)]">
        بازگشت به فروشگاه
      </router-link>
    </div>

    <!-- Product Content -->
    <div v-else-if="product" class="space-y-6 animate-fade-in">
      <!-- Breadcrumb -->
      <nav class="flex items-center gap-2 text-sm text-[var(--color-text-muted)] flex-wrap">
        <router-link to="/" class="text-[var(--color-text-secondary)] no-underline transition-colors hover:text-[var(--color-accent)]">خانه</router-link>
        <span class="text-[var(--color-border)]">/</span>
        <router-link :to="{ path: '/', query: { category: product.category }}" class="text-[var(--color-text-secondary)] no-underline transition-colors hover:text-[var(--color-accent)]">{{ product.category }}</router-link>
        <span class="text-[var(--color-border)]">/</span>
        <span class="text-[var(--color-accent)] font-medium">{{ product.brand }}</span>
        <span class="text-[var(--color-border)]">/</span>
        <span class="text-[var(--color-text-muted)] max-w-[200px] truncate">{{ product.title }}</span>
      </nav>

      <!-- Product Main Section -->
      <section class="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-2xl p-4 md:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        <!-- Gallery -->
        <div class="flex gap-3">
          <div class="flex flex-col gap-2 w-[60px] shrink-0">
            <div v-for="(img, idx) in product.images" :key="idx"
              class="w-[60px] h-[60px] rounded-xl overflow-hidden border-2 cursor-pointer transition-all"
              :class="activeImage === idx ? 'border-[var(--color-accent)] shadow-[0_0_0_2px_rgba(227,52,47,0.2)]' : 'border-[var(--color-border)]'"
              @click="activeImage = idx"
            >
              <img :src="img" :alt="`${product.title} - ${idx + 1}`" class="w-full h-full object-cover" loading="lazy" />
            </div>
          </div>
          <div class="relative flex-1 rounded-xl bg-[var(--color-bg-secondary)] flex items-center justify-center min-h-[320px] md:min-h-[420px] overflow-hidden">
            <img :src="product.images[activeImage]" :alt="product.title" class="max-w-full max-h-[320px] md:max-h-[420px] object-contain transition-transform duration-300 cursor-zoom-in" @click="toggleZoom" />
            <button @click="toggleZoom" class="absolute bottom-3 left-3 w-9 h-9 flex items-center justify-center rounded-lg bg-[var(--color-bg-card)]/90 border-none cursor-pointer text-[var(--color-text-secondary)] transition-all hover:bg-white hover:text-[var(--color-accent)]">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg>
            </button>
          </div>
        </div>

        <!-- Product Info -->
        <div class="flex flex-col gap-5">
          <div class="border-b border-[var(--color-border)] pb-4">
            <div class="inline-block bg-[var(--color-accent-light)] text-[var(--color-accent)] text-xs font-semibold px-3 py-1 rounded-full mb-2.5">{{ product.brand }}</div>
            <h1 class="text-xl md:text-2xl font-bold text-[var(--color-text)] leading-relaxed mb-3">{{ product.title }}</h1>

            <div class="flex items-center justify-between flex-wrap gap-2 mb-2.5">
              <div class="flex items-center gap-1.5">
                <div class="flex gap-0.5">
                  <svg v-for="s in 5" :key="s" class="w-4 h-4" viewBox="0 0 24 24" :fill="s <= Math.round(product.rating) ? '#f59e0b' : '#ddd'" stroke="#f59e0b" stroke-width="1.5">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                </div>
                <span class="font-bold text-sm text-[var(--color-text)]">{{ product.rating }}</span>
                <span class="text-xs text-[var(--color-text-muted)]">({{ product.reviews.toLocaleString() }} نظر)</span>
              </div>
              <div class="flex items-center gap-2">
                <button @click="shareProduct" class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--color-border)] bg-transparent text-xs text-[var(--color-text-secondary)] cursor-pointer transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
                  اشتراک‌گذاری
                </button>
                <button @click="toggleLike" class="w-8 h-8 flex items-center justify-center rounded-lg border border-[var(--color-border)] bg-transparent cursor-pointer transition-all hover:border-red-400"
                  :class="{ '!border-red-400 !text-red-500 !bg-red-50 dark:!bg-red-900/20': isLiked }">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" :fill="isLiked ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                </button>
              </div>
            </div>
            <p class="text-sm text-[var(--color-text-secondary)] leading-6">{{ product.shortDesc }}</p>
          </div>

          <!-- Color Selection -->
          <div v-if="product.colors && product.colors.length" class="space-y-2.5">
            <h3 class="text-sm font-semibold text-[var(--color-text)]">رنگ: <span class="text-[var(--color-accent)] font-bold">{{ selectedColor }}</span></h3>
            <div class="flex flex-wrap gap-2">
              <button v-for="color in product.colors" :key="color"
                @click="selectedColor = color"
                class="flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs cursor-pointer transition-all"
                :class="selectedColor === color ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)] font-semibold' : 'border-[var(--color-border)] bg-transparent text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]'"
              >
                <span class="w-4 h-4 rounded-full border border-[var(--color-border)]" :style="{ backgroundColor: getColorHex(color) }"></span>
                {{ color }}
              </button>
            </div>
          </div>

          <!-- Storage Selection -->
          <div v-if="product.storage && product.storage.length" class="space-y-2.5">
            <h3 class="text-sm font-semibold text-[var(--color-text)]">حافظه داخلی: <span class="text-[var(--color-accent)] font-bold">{{ selectedStorage }}</span></h3>
            <div class="flex flex-wrap gap-2">
              <button v-for="storage in product.storage" :key="storage"
                @click="selectedStorage = storage"
                class="px-4 py-2 rounded-lg border text-xs cursor-pointer transition-all"
                :class="selectedStorage === storage ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)] font-semibold' : 'border-[var(--color-border)] bg-transparent text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]'"
              >{{ storage }}</button>
            </div>
          </div>

          <!-- Size Selection -->
          <div v-if="product.sizes && product.sizes.length" class="space-y-2.5">
            <h3 class="text-sm font-semibold text-[var(--color-text)]">سایز: <span class="text-[var(--color-accent)] font-bold">{{ selectedSize }}</span></h3>
            <div class="flex flex-wrap gap-2">
              <button v-for="size in product.sizes" :key="size"
                @click="selectedSize = size"
                class="w-12 h-12 flex items-center justify-center rounded-lg border text-xs cursor-pointer transition-all"
                :class="selectedSize === size ? 'border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)] font-semibold' : 'border-[var(--color-border)] bg-transparent text-[var(--color-text-secondary)] hover:border-[var(--color-accent)]'"
              >{{ size }}</button>
            </div>
          </div>

          <!-- Price & Add to Cart -->
          <div class="bg-[var(--color-bg-secondary)] rounded-xl p-4 md:p-5 flex items-center justify-between flex-wrap gap-4">
            <div class="flex items-center gap-3">
              <div v-if="product.discount > 0" class="flex flex-col items-center bg-[var(--color-accent)] text-white px-2.5 py-1.5 rounded-lg">
                <span class="text-lg font-extrabold leading-none">٪{{ product.discount }}</span>
                <span class="text-[10px]">تخفیف</span>
              </div>
              <div>
                <div v-if="product.discount > 0" class="text-xs text-[var(--color-text-muted)] line-through mb-0.5">{{ getOriginalPrice(product).toLocaleString() }} تومان</div>
                <div class="flex items-baseline gap-1">
                  <span class="text-2xl font-extrabold text-[var(--color-accent)]">{{ finalPrice.toLocaleString() }}</span>
                  <span class="text-xs text-[var(--color-text-muted)]">تومان</span>
                </div>
              </div>
            </div>
            <button @click="addToCart"
              class="flex items-center gap-2.5 px-6 md:px-8 py-3 rounded-xl border-none text-sm font-semibold cursor-pointer transition-all"
              :class="addedToCart ? 'bg-green-500 text-white' : 'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-dark)]'"
              :disabled="addedToCart"
            >
              <svg v-if="!addedToCart" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              <svg v-else class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              {{ addedToCart ? 'افزوده شد ✓' : 'افزودن به سبد خرید' }}
            </button>
          </div>

          <!-- Info Footer -->
          <div class="flex items-center gap-4 md:gap-6 flex-wrap">
            <div class="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
              <svg class="w-4 h-4 text-[var(--color-success)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              <span>{{ product.guarantee }}</span>
            </div>
            <div class="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
              <svg class="w-4 h-4 text-[var(--color-text-muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>
              <span>کد کالا: {{ product.sku }}</span>
            </div>
            <div v-if="product.inStock" class="flex items-center gap-2 text-xs text-[var(--color-success)]">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              <span class="font-semibold">موجود در انبار</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Tabs -->
      <section class="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
        <div class="flex border-b border-[var(--color-border)] overflow-x-auto scrollbar-none">
          <button v-for="tab in tabs" :key="tab.id"
            @click="activeTab = tab.id"
            class="flex items-center gap-1.5 px-5 py-3.5 text-sm font-medium whitespace-nowrap bg-transparent border-none cursor-pointer transition-all"
            :class="activeTab === tab.id ? 'text-[var(--color-accent)] border-b-2 border-[var(--color-accent)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)]'"
          >
            {{ tab.label }}
            <span v-if="tab.count && tab.count > 0" class="text-[11px] bg-[var(--color-bg-secondary)] px-2 py-0.5 rounded-full" :class="{ '!bg-[var(--color-accent-light)] !text-[var(--color-accent)]': activeTab === tab.id }">{{ tab.count }}</span>
          </button>
        </div>

        <div class="p-5 md:p-6">
          <!-- Description Tab -->
          <div v-if="activeTab === 'description'" class="animate-fade-in space-y-5">
            <div class="text-sm text-[var(--color-text-secondary)] leading-7 whitespace-pre-line">{{ product.description }}</div>
            <div v-if="product.features && product.features.length" class="space-y-3">
              <h3 class="text-base font-bold text-[var(--color-text)]">ویژگی‌های کلیدی</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div v-for="(feature, idx) in product.features" :key="idx" class="flex items-start gap-2.5 p-3 rounded-xl bg-[var(--color-bg-secondary)]">
                  <svg class="w-5 h-5 text-[var(--color-success)] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  <span class="text-sm text-[var(--color-text-secondary)]">{{ feature }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Specifications Tab -->
          <div v-if="activeTab === 'specifications'" class="animate-fade-in">
            <div v-if="product.specifications && product.specifications.length" class="space-y-3">
              <h3 class="text-base font-bold text-[var(--color-text)] mb-4">مشخصات فنی</h3>
              <div class="divide-y divide-[var(--color-border)] rounded-xl overflow-hidden border border-[var(--color-border)]">
                <div v-for="(spec, idx) in product.specifications" :key="idx"
                  class="flex items-center gap-4 px-4 py-3 text-sm"
                  :class="idx % 2 === 0 ? 'bg-[var(--color-bg-secondary)]' : 'bg-[var(--color-bg-card)]'"
                >
                  <span class="w-36 shrink-0 font-semibold text-[var(--color-text)]">{{ spec.label }}</span>
                  <span class="text-[var(--color-text-secondary)]">{{ spec.value }}</span>
                </div>
              </div>
            </div>
            <div v-else class="flex flex-col items-center py-12 text-center">
              <svg class="w-10 h-10 text-[var(--color-border)] mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
              <p class="text-sm text-[var(--color-text-muted)]">مشخصات فنی برای این محصول ثبت نشده است.</p>
            </div>
          </div>

          <!-- Q&A Tab -->
          <div v-if="activeTab === 'questions'" class="animate-fade-in">
            <div v-if="product.questions && product.questions.length" class="space-y-3">
              <div v-for="(qa, idx) in product.questions" :key="idx"
                class="border border-[var(--color-border)] rounded-xl overflow-hidden"
                :class="{ 'shadow-sm': openQA === idx }"
              >
                <button @click="openQA = openQA === idx ? null : idx"
                  class="flex items-center justify-between w-full px-4 py-3.5 bg-transparent border-none text-sm font-semibold text-[var(--color-text)] cursor-pointer transition-colors hover:bg-[var(--color-bg-secondary)]"
                >
                  <span>{{ qa.question }}</span>
                  <svg class="w-4 h-4 text-[var(--color-text-muted)] transition-transform" :class="{ 'rotate-180': openQA === idx }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
                <div v-if="openQA === idx" class="px-4 pb-4 animate-slide-down">
                  <p class="text-sm text-[var(--color-text-secondary)] leading-7">{{ qa.answer }}</p>
                  <span class="text-xs text-[var(--color-text-muted)] mt-1 block">پاسخ داده شده در {{ qa.date }}</span>
                </div>
              </div>
            </div>
            <div v-else class="flex flex-col items-center py-12 text-center">
              <svg class="w-10 h-10 text-[var(--color-border)] mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
              <p class="text-sm text-[var(--color-text-muted)]">هنوز پرسش و پاسخی ثبت نشده است.</p>
            </div>
          </div>

          <!-- Reviews Tab -->
          <div v-if="activeTab === 'reviews'" class="animate-fade-in">
            <div v-if="product.reviewsList && product.reviewsList.length" class="space-y-5">
              <!-- Summary -->
              <div class="flex items-center gap-5 p-4 rounded-xl bg-[var(--color-bg-secondary)] flex-wrap">
                <div class="text-center">
                  <div class="text-3xl font-extrabold text-[var(--color-text)]">{{ product.rating }}</div>
                  <div class="flex gap-0.5 mt-1">
                    <svg v-for="s in 5" :key="s" class="w-4 h-4" viewBox="0 0 24 24" :fill="s <= Math.round(product.rating) ? '#f59e0b' : '#ddd'" stroke="#f59e0b" stroke-width="1.5">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                  </div>
                  <span class="text-xs text-[var(--color-text-muted)] mt-1 block">({{ product.reviews }} نظر)</span>
                </div>
              </div>
              <!-- Reviews List -->
              <div class="space-y-3">
                <div v-for="review in product.reviewsList" :key="review.id" class="border border-[var(--color-border)] rounded-xl p-4">
                  <div class="flex items-start gap-3 mb-2.5">
                    <div class="w-9 h-9 rounded-full bg-[var(--color-accent-light)] flex items-center justify-center text-sm font-bold text-[var(--color-accent)] shrink-0">{{ review.user.charAt(0) }}</div>
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center justify-between gap-2 flex-wrap">
                        <div>
                          <div class="text-sm font-semibold text-[var(--color-text)]">{{ review.user }}</div>
                          <div class="text-xs text-[var(--color-text-muted)]">{{ review.date }}</div>
                        </div>
                        <div class="flex gap-0.5">
                          <svg v-for="s in 5" :key="s" class="w-3.5 h-3.5" viewBox="0 0 24 24" :fill="s <= review.rating ? '#f59e0b' : '#ddd'" stroke="#f59e0b" stroke-width="1.5">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p class="text-sm text-[var(--color-text-secondary)] leading-7 mb-3">{{ review.text }}</p>
                  <div class="flex items-center gap-3">
                    <button @click="likeReview(review)" class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-transparent border border-[var(--color-border)] text-xs text-[var(--color-text-muted)] cursor-pointer transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]">
                      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
                      <span>{{ review.likes }}</span>
                    </button>
                    <button @click="dislikeReview(review)" class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-transparent border border-[var(--color-border)] text-xs text-[var(--color-text-muted)] cursor-pointer transition-all hover:border-red-400 hover:text-red-500">
                      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3H10zM17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg>
                      <span>{{ review.dislikes }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div v-else class="flex flex-col items-center py-12 text-center">
              <svg class="w-10 h-10 text-[var(--color-border)] mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
              <p class="text-sm text-[var(--color-text-muted)]">هنوز نظری برای این محصول ثبت نشده است.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Related Products -->
      <section v-if="relatedProducts.length" class="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-2xl p-5 md:p-6">
        <h2 class="text-lg font-bold text-[var(--color-text)] mb-5">محصولات مرتبط</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <router-link v-for="rp in relatedProducts" :key="rp.id" :to="`/product/${rp.id}`"
            class="group bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-xl overflow-hidden no-underline text-inherit transition-all hover:shadow-md hover:-translate-y-1">
            <div class="relative h-32 md:h-36 bg-[var(--color-bg-secondary)]">
              <img :src="rp.image" :alt="rp.title" class="w-full h-full object-cover" loading="lazy" />
              <div v-if="rp.discount > 0" class="absolute top-2 right-2 bg-[var(--color-accent)] text-white text-[11px] font-bold px-2 py-0.5 rounded-full">-٪{{ rp.discount }}</div>
            </div>
            <div class="p-3">
              <h3 class="text-sm font-semibold leading-5 line-clamp-2 min-h-[2.5rem]">{{ rp.title }}</h3>
              <div class="flex items-center gap-1.5 my-1.5">
                <svg v-for="s in 5" :key="s" class="w-3 h-3" viewBox="0 0 24 24" :fill="s <= Math.round(rp.rating) ? '#f59e0b' : '#ddd'" stroke="#f59e0b" stroke-width="1.5">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                <span class="text-[11px] text-[var(--color-text-muted)]">{{ rp.rating }}</span>
              </div>
              <div class="flex items-baseline gap-1">
                <span class="text-sm font-extrabold text-[var(--color-accent)]">{{ finalRelatedPrice(rp).toLocaleString() }}</span>
                <span class="text-[10px] text-[var(--color-text-muted)]">تومان</span>
              </div>
            </div>
          </router-link>
        </div>
      </section>
    </div>

    <!-- Zoom Overlay -->
    <transition name="fade">
      <div v-if="zoomed" @click="toggleZoom" class="fixed inset-0 z-[1000] bg-black/85 flex items-center justify-center cursor-zoom-out">
        <img :src="product?.images[activeImage]" :alt="product?.title" class="max-w-[90vw] max-h-[90vh] object-contain rounded-lg" />
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProducts } from '../composables/useProducts'
import { useCart } from '../composables/useCart'

const route = useRoute()
const router = useRouter()
const { getProductById, getRelatedProducts } = useProducts()
const cartStore = useCart()

// State
const loading = ref(true)
const error = ref(false)
const product = ref(null)
const relatedProducts = ref([])
const activeImage = ref(0)
const activeTab = ref('description')
const openQA = ref(null)
const isLiked = ref(false)
const zoomed = ref(false)
const addedToCart = ref(false)

// Product options
const selectedColor = ref('')
const selectedStorage = ref('')
const selectedSize = ref('')

// Tabs config
const tabs = computed(() => [
  { id: 'description', label: 'توضیحات' },
  { id: 'specifications', label: 'مشخصات فنی', count: product.value?.specifications?.length || 0 },
  { id: 'questions', label: 'پرسش و پاسخ', count: product.value?.questions?.length || 0 },
  { id: 'reviews', label: 'نظرات', count: product.value?.reviewsList?.length || 0 },
])

// Computed
const finalPrice = computed(() => {
  if (!product.value) return 0
  return Math.round(product.value.price * (1 - product.value.discount / 100))
})

function getOriginalPrice(product) {
  if (product.discount && product.discount > 0) {
    return Math.round(product.price / (1 - product.discount / 100))
  }
  return product.price
}

function finalRelatedPrice(rp) {
  return Math.round(rp.price * (1 - rp.discount / 100))
}

function getColorHex(color) {
  const map = {
    'طوسی': '#808080', 'نقره‌ای': '#C0C0C0', 'مشکی': '#1a1a2e', 'طلایی': '#FFD700',
    'کرم': '#FFFDD0', 'سفید': '#F5F5F5', 'آبی': '#2563EB', 'قرمز': '#DC2626',
    'صورتی': '#EC4899', 'خاکستری': '#6B7280', 'خاکی': '#C3B091',
  }
  return map[color] || '#808080'
}

function addToCart() {
  if (!product.value) return
  cartStore.addToCart({
    id: product.value.id,
    title: product.value.title,
    price: finalPrice.value,
    image: product.value.images[0],
    quantity: 1,
    color: selectedColor.value || undefined,
    storage: selectedStorage.value || undefined,
    size: selectedSize.value || undefined,
  })
  addedToCart.value = true
  showToast('محصول به سبد خرید اضافه شد')
  setTimeout(() => { addedToCart.value = false }, 2000)
}

function showToast(msg) {
  if (window.__toast) {
    window.__toast(msg)
  }
}

function toggleLike() {
  isLiked.value = !isLiked.value
  showToast(isLiked.value ? 'به علاقه‌مندی‌ها اضافه شد' : 'از علاقه‌مندی‌ها حذف شد')
}

function toggleZoom() {
  zoomed.value = !zoomed.value
}

function shareProduct() {
  if (navigator.share) {
    navigator.share({ title: product.value?.title, text: product.value?.shortDesc, url: window.location.href }).catch(() => {})
  } else {
    navigator.clipboard.writeText(window.location.href)
    showToast('لینک محصول کپی شد')
  }
}

function likeReview(review) {
  review.likes++
}

function dislikeReview(review) {
  review.dislikes++
}

function loadProduct(id) {
  loading.value = true
  activeImage.value = 0
  openQA.value = null
  const found = getProductById(id)
  if (found) {
    product.value = found
    relatedProducts.value = getRelatedProducts(found, 4)
    selectedColor.value = found.colors?.[0] || ''
    selectedStorage.value = found.storage?.[0] || ''
    selectedSize.value = found.sizes?.[0] || ''
    error.value = false
  } else {
    error.value = true
    product.value = null
  }
  loading.value = false
}

onMounted(() => {
  loadProduct(route.params.id)
})

watch(() => route.params.id, (newId) => {
  loadProduct(newId)
  window.scrollTo({ top: 0, behavior: 'smooth' })
})
</script>

<style scoped>
/* Fade transition for zoom overlay */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

/* Hide scrollbar */
.scrollbar-none::-webkit-scrollbar { display: none; }
.scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }

/* Animation for panels */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes slideDown {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in {
  animation: fadeIn 0.3s ease both;
}

.animate-slide-down {
  animation: slideDown 0.25s ease both;
}
</style>