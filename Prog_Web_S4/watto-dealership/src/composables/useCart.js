// src/composables/useCart.js
import { ref, watch } from 'vue';

const cart = ref(JSON.parse(localStorage.getItem('watto-cart')) || []);

watch(cart, (newCart) => {
  localStorage.setItem('watto-cart', JSON.stringify(newCart));
}, { deep: true });

export function useCart() {
  const addToCart = (item) => {
    const existingItem = cart.value.find(i => i.id === item.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.value.push({ ...item, quantity: 1 });
    }
    // L'alerte a été supprimée ici ! L'ajout est maintenant 100% fluide.
  };

  return {
    cart,
    addToCart
  };
}