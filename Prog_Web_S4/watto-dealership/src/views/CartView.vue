<script setup>
// Fonction pour simuler le paiement
const payWatto = () => {
  alert("🤌 Les crédits de la République n'ont aucune valeur ici !! \n\n... Bon, je prends quand même. Transaction validée ! (Pigeon...)");
  cart.value = []; // On vide le panier après le paiement
};
import { computed } from 'vue';
import { useCart } from '../composables/useCart';

const { cart } = useCart();

// Calcul du total
const cartTotal = computed(() => {
  return cart.value.reduce((total, item) => total + (item.price * item.quantity), 0);
});

// Supprimer un article
const removeFromCart = (itemToRemove) => {
  const index = cart.value.findIndex(item => item.id === itemToRemove.id);
  if (index > -1) cart.value.splice(index, 1);
};
</script>

<template>
  <div class="cart-container">
    <h1>Ton Panier</h1>
    
    <div v-if="cart.length === 0" class="empty-cart">
      Ton panier est vide. Watto n'est pas content.
    </div>

    <div v-else>
      <div v-for="item in cart" :key="item.id" class="cart-item">
        <img :src="item.image" :alt="item.name" class="item-img" />
        <div class="item-info">
          <h3>{{ item.name }}</h3>
          <p>Quantité : {{ item.quantity }}</p>
        </div>
        <div class="item-price">
          {{ (item.price * item.quantity).toLocaleString() }} Credits
        </div>
        <button @click="removeFromCart(item)" class="delete-btn">❌</button>
      </div>

      <div class="total-section">
        <h2>Total : {{ cartTotal.toLocaleString() }} Credits</h2>
        <button class="checkout-btn" @click="payWatto">Payer Watto</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-container { padding: 40px; color: white; max-width: 800px; margin: 0 auto; }
h1 { color: #ffe81f; text-align: center; margin-bottom: 30px; }
.empty-cart { text-align: center; color: #888; font-size: 1.2rem; }
.cart-item { display: flex; align-items: center; background: #111; padding: 15px; margin-bottom: 15px; border-radius: 8px; border: 1px solid #333; }
.item-img { width: 80px; height: 80px; object-fit: cover; border-radius: 5px; margin-right: 20px; }
.item-info { flex-grow: 1; }
.item-info h3 { margin: 0 0 5px 0; color: #fff; }
.item-price { font-weight: bold; color: #ffe81f; margin-right: 20px; }
.delete-btn { background: none; border: none; cursor: pointer; font-size: 1.2rem; }
.total-section { text-align: right; margin-top: 30px; padding-top: 20px; border-top: 2px solid #333; }
.checkout-btn { background: #ffe81f; color: black; font-weight: bold; padding: 15px 30px; border: none; border-radius: 5px; cursor: pointer; margin-top: 15px; font-size: 1.1rem; }
</style>