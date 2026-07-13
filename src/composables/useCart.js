import { ref, computed } from 'vue'

const cart = ref([])

// Load cart from localStorage on init
const savedCart = localStorage.getItem('novinmart-cart')
if (savedCart) {
  try {
    cart.value = JSON.parse(savedCart)
  } catch {
    localStorage.removeItem('novinmart-cart')
  }
}

function saveCart() {
  localStorage.setItem('novinmart-cart', JSON.stringify(cart.value))
}

export function useCart() {
  function addToCart(product) {
    const existing = cart.value.find(item => item.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      cart.value.push({ ...product, quantity: 1 })
    }
    saveCart()
  }

  function removeFromCart(productId) {
    const index = cart.value.findIndex(item => item.id === productId)
    if (index !== -1) {
      if (cart.value[index].quantity > 1) {
        cart.value[index].quantity--
      } else {
        cart.value.splice(index, 1)
      }
    }
    saveCart()
  }

  function removeItemCompletely(productId) {
    const index = cart.value.findIndex(item => item.id === productId)
    if (index !== -1) {
      cart.value.splice(index, 1)
    }
    saveCart()
  }

  function clearCart() {
    cart.value = []
    saveCart()
  }

  function cartItemCount(productId) {
    const item = cart.value.find(item => item.id === productId)
    return item ? item.quantity : 0
  }

  const totalCartItems = computed(() => {
    return cart.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const cartTotalPrice = computed(() => {
    return cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  })

  function getOriginalPrice(product) {
    if (product.discount && product.discount > 0) {
      return Math.round(product.price / (1 - product.discount / 100))
    }
    return product.price
  }

  return {
    cart,
    addToCart,
    removeFromCart,
    removeItemCompletely,
    clearCart,
    cartItemCount,
    totalCartItems,
    cartTotalPrice,
    getOriginalPrice,
  }
}