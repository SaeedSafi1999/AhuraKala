<template>
  <div class="cart-container">
    <!-- Cart Items Panel -->
    <div class="cart-items-panel">
      <div class="cart-header">
        <h2>سبد خرید</h2>
        <span class="cart-count">{{ totalCartItems }} کالا</span>
      </div>

      <div v-if="cart.length === 0" class="cart-empty">
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        <h3>سبد خرید شما خالی است</h3>
        <p>برای خرید به صفحه اصلی بروید</p>
        <button class="btn-continue-shopping" @click="goHome">بازگشت به فروشگاه</button>
      </div>

      <div v-else class="cart-items">
        <div v-for="item in cart" :key="item.id" class="cart-item">
          <div class="cart-item-img">
            <img :src="item.image" :alt="item.title" />
          </div>
          <div class="cart-item-details">
            <h4 class="cart-item-title">{{ item.title }}</h4>
            <div class="cart-item-meta">
              <span class="cart-item-color" v-if="item.color">
                <span class="meta-label">رنگ:</span> {{ item.color }}
              </span>
              <span class="cart-item-size" v-if="item.size">
                <span class="meta-label">سایز:</span> {{ item.size }}
              </span>
            </div>
            <div class="cart-item-bottom">
              <div class="cart-stepper">
                <button class="stepper-btn" @click="removeFromCart(item.id)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </button>
                <span class="stepper-count">{{ item.quantity }}</span>
                <button class="stepper-btn" @click="addToCart(item)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </button>
              </div>
              <div class="cart-item-price">
                <span class="item-price">{{ (item.price * item.quantity).toLocaleString() }}</span>
                <span class="currency">تومان</span>
              </div>
              <button class="cart-item-remove" @click="removeItemCompletely(item.id)" title="حذف کالا">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="cart.length > 0" class="cart-footer-actions">
        <button class="btn-empty-cart" @click="clearCart">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
          </svg>
          خالی کردن سبد خرید
        </button>
      </div>
    </div>

    <!-- Order Summary Panel -->
    <div class="cart-summary-panel">
      <div class="summary-card">
        <h3 class="summary-title">خلاصه سفارش</h3>

        <!-- Discount Code -->
        <div class="discount-section">
          <div class="discount-input-group">
            <input
              type="text"
              v-model="discountCode"
              placeholder="کد تخفیف"
              class="discount-input"
              :disabled="discountApplied"
            />
            <button
              class="btn-apply-discount"
              @click="applyDiscount"
              :disabled="discountApplied || !discountCode.trim()"
            >
              {{ discountApplied ? 'اعمال شد' : 'اعمال' }}
            </button>
          </div>
          <div v-if="discountMessage" class="discount-message" :class="{ success: discountApplied, error: !discountApplied && discountMessage }">
            {{ discountMessage }}
          </div>
        </div>

        <!-- Free Shipping Info -->
        <div class="free-shipping-banner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
          <span v-if="freeShippingProgress <= 0">ارسال رایگان است!</span>
          <span v-else>{{ freeShippingRemaining.toLocaleString() }} تومان تا ارسال رایگان</span>
        </div>

        <!-- Progress Bar -->
        <div class="free-shipping-progress">
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: freeShippingPercent + '%' }"></div>
          </div>
        </div>

        <!-- Order Details -->
        <div class="summary-details">
          <div class="summary-row">
            <span class="summary-label">قیمت کالاها</span>
            <span class="summary-value">{{ cartTotalPrice.toLocaleString() }} تومان</span>
          </div>
          <div class="summary-row" v-if="discountAmount > 0">
            <span class="summary-label">تخفیف</span>
            <span class="summary-value discount-value">-{{ discountAmount.toLocaleString() }} تومان</span>
          </div>
          <div class="summary-row">
            <span class="summary-label">هزینه ارسال</span>
            <span class="summary-value" :class="{ free: freeShippingProgress <= 0 }">
              {{ freeShippingProgress <= 0 ? 'رایگان' : shippingCost.toLocaleString() + ' تومان' }}
            </span>
          </div>
          <div class="summary-divider"></div>
          <div class="summary-row summary-total">
            <span class="summary-label">مبلغ قابل پرداخت</span>
            <span class="summary-value total-value">{{ finalTotal.toLocaleString() }} تومان</span>
          </div>
        </div>

        <button class="btn-checkout" @click="checkout">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          ادامه فرآیند خرید
        </button>

        <div class="checkout-guarantees">
          <div class="guarantee-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            <span>ضمانت بازگشت کالا</span>
          </div>
          <div class="guarantee-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <span>پرداخت امن</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCart } from '../composables/useCart.js'

const { cart, addToCart, removeFromCart, removeItemCompletely, clearCart, totalCartItems, cartTotalPrice } = useCart()
const router = useRouter()

const discountCode = ref('')
const discountApplied = ref(false)
const discountMessage = ref('')
const discountPercent = ref(0)

function goHome() {
  router.push('/')
}

function applyDiscount() {
  const code = discountCode.value.trim().toUpperCase()
  const discounts = {
    'NOVIN10': 10,
    'NOVIN20': 20,
    'WELCOME15': 15,
  }
  if (discounts[code]) {
    discountPercent.value = discounts[code]
    discountApplied.value = true
    discountMessage.value = `تخفیف ${discounts[code]}% با موفقیت اعمال شد`
  } else {
    discountApplied.value = false
    discountMessage.value = 'کد تخفیف نامعتبر است'
    discountPercent.value = 0
  }
}

const discountAmount = computed(() => {
  if (!discountApplied.value || discountPercent.value === 0) return 0
  return Math.round(cartTotalPrice.value * discountPercent.value / 100)
})

const subtotalAfterDiscount = computed(() => {
  return cartTotalPrice.value - discountAmount.value
})

const FREE_SHIPPING_THRESHOLD = 500000
const shippingCost = 35000

const freeShippingProgress = computed(() => {
  return Math.max(0, FREE_SHIPPING_THRESHOLD - subtotalAfterDiscount.value)
})

const freeShippingRemaining = computed(() => {
  return freeShippingProgress.value
})

const freeShippingPercent = computed(() => {
  return Math.min(100, (subtotalAfterDiscount.value / FREE_SHIPPING_THRESHOLD) * 100)
})

const finalTotal = computed(() => {
  let total = subtotalAfterDiscount.value
  if (freeShippingProgress.value > 0) {
    total += shippingCost
  }
  return total
})

function checkout() {
  alert('سفارش شما با موفقیت ثبت شد!')
}
</script>

<style scoped>
/* ===== Cart Page Layout ===== */
.cart-container {
  display: flex;
  gap: 24px;
  align-items: flex-start;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px 40px;
}

/* ===== Cart Items Panel ===== */
.cart-items-panel {
  flex: 1;
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

:root .cart-items-panel,
:root .summary-card {
  background: #fafaff;
}
.dark .cart-items-panel,
.dark .summary-card {
  background: var(--bg-card);
}

.cart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--border-color);
}

.cart-header h2 {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
}

.cart-count {
  font-size: 14px;
  color: var(--text-muted);
  background: var(--bg-secondary);
  padding: 4px 12px;
  border-radius: 20px;
}

.cart-empty {
  text-align: center;
  padding: 60px 24px;
}

.cart-empty svg {
  color: var(--text-muted);
  margin-bottom: 16px;
  opacity: 0.5;
}

.cart-empty h3 {
  font-size: 18px;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.cart-empty p {
  font-size: 14px;
  color: var(--text-muted);
  margin-bottom: 24px;
}

.btn-continue-shopping {
  background: var(--accent);
  color: #fff;
  border: none;
  padding: 10px 28px;
  border-radius: var(--radius-sm);
  font-family: var(--font);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background var(--transition);
}

.btn-continue-shopping:hover {
  background: var(--accent-dark);
}

.cart-items {
  padding: 8px 0;
}

.cart-item {
  display: flex;
  gap: 16px;
  padding: 16px 24px;
  border-bottom: 1px solid var(--border-color);
  transition: background var(--transition);
}

.cart-item:last-child {
  border-bottom: none;
}

.cart-item:hover {
  background: var(--bg-secondary);
}

.cart-item-img {
  width: 100px;
  height: 100px;
  min-width: 100px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
}

.cart-item-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cart-item-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cart-item-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.5;
}

.cart-item-meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--text-muted);
}

.meta-label {
  color: var(--text-secondary);
}

.cart-item-bottom {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: auto;
}

.cart-stepper {
  display: flex;
  align-items: center;
  gap: 0;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: var(--bg-primary);
}

.stepper-btn {
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: var(--bg-secondary);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition);
  font-size: 14px;
}

.stepper-btn:hover {
  background: var(--accent);
  color: #fff;
}

.stepper-count {
  width: 36px;
  text-align: center;
  font-weight: 600;
  font-size: 14px;
  color: var(--text-primary);
}

.cart-item-price {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 700;
  color: var(--accent);
}

.cart-item-price .currency {
  font-size: 11px;
  font-weight: 400;
  color: var(--text-muted);
}

.cart-item-remove {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  border-radius: var(--radius-sm);
  transition: all var(--transition);
  margin-right: auto;
}

.cart-item-remove:hover {
  background: var(--danger-light);
  color: var(--danger);
}

.cart-footer-actions {
  padding: 16px 24px;
  border-top: 1px solid var(--border-color);
}

.btn-empty-cart {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border: 1px solid var(--danger);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--danger);
  font-family: var(--font);
  font-size: 13px;
  cursor: pointer;
  transition: all var(--transition);
}

.btn-empty-cart:hover {
  background: var(--danger-light);
}

/* ===== Order Summary Panel ===== */
.cart-summary-panel {
  width: 360px;
  min-width: 360px;
  position: sticky;
  top: 84px;
}

.summary-card {
  background: var(--bg-card);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  padding: 24px;
  box-shadow: var(--shadow-sm);
}

.summary-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 20px;
}

.discount-section {
  margin-bottom: 20px;
}

.discount-input-group {
  display: flex;
  gap: 8px;
}

.discount-input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-family: var(--font);
  font-size: 13px;
  outline: none;
  transition: border-color var(--transition);
  direction: ltr;
  text-align: left;
}

.discount-input:focus {
  border-color: var(--accent);
}

.discount-input:disabled {
  opacity: 0.6;
}

.btn-apply-discount {
  padding: 10px 18px;
  border: 1px solid var(--accent);
  border-radius: var(--radius-sm);
  background: var(--accent);
  color: #fff;
  font-family: var(--font);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition);
  white-space: nowrap;
}

.btn-apply-discount:hover:not(:disabled) {
  background: var(--accent-dark);
}

.btn-apply-discount:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.discount-message {
  font-size: 12px;
  margin-top: 8px;
  padding: 6px 12px;
  border-radius: var(--radius-sm);
}

.discount-message.success {
  background: var(--success-light);
  color: var(--success);
}

.discount-message.error {
  background: var(--danger-light);
  color: var(--danger);
}

.free-shipping-banner {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  background: var(--accent-light);
  border-radius: var(--radius-sm);
  color: var(--accent);
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 12px;
}

.free-shipping-banner svg {
  min-width: 20px;
}

.free-shipping-progress {
  margin-bottom: 20px;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background: var(--bg-secondary);
  border-radius: 10px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #a855f7);
  border-radius: 10px;
  transition: width 0.3s ease;
}

.summary-details {
  margin-bottom: 20px;
}

.summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 14px;
}

.summary-label {
  color: var(--text-secondary);
}

.summary-value {
  font-weight: 500;
  color: var(--text-primary);
}

.summary-value.free {
  color: var(--success);
  font-weight: 600;
}

.discount-value {
  color: var(--danger);
}

.summary-divider {
  height: 1px;
  background: var(--border-color);
  margin: 8px 0;
}

.summary-total {
  padding: 12px 0 8px;
}

.summary-total .summary-label {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
}

.total-value {
  font-size: 18px;
  font-weight: 800;
  color: var(--accent);
}

.btn-checkout {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px;
  border: none;
  border-radius: var(--radius-sm);
  background: var(--accent);
  color: #fff;
  font-family: var(--font);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background var(--transition);
  margin-bottom: 16px;
}

.btn-checkout:hover {
  background: var(--accent-dark);
}

.checkout-guarantees {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.guarantee-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-muted);
}

.guarantee-item svg {
  color: var(--success);
}

/* ===== Responsive ===== */
@media (max-width: 1024px) {
  .cart-container {
    flex-direction: column-reverse;
  }

  .cart-summary-panel {
    width: 100%;
    min-width: unset;
    position: static;
  }
}

@media (max-width: 768px) {
  .cart-header {
    padding: 16px;
  }

  .cart-header h2 {
    font-size: 17px;
  }

  .cart-item {
    padding: 12px 16px;
    flex-direction: column;
  }

  .cart-item-img {
    width: 80px;
    height: 80px;
    min-width: 80px;
  }

  .cart-item-bottom {
    flex-wrap: wrap;
  }

  .cart-item-title {
    font-size: 13px;
  }

  .summary-card {
    padding: 16px;
  }
}
</style>