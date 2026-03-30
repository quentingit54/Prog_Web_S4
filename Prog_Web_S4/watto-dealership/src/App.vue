<script setup>
import { computed } from 'vue';
import { useCart } from './composables/useCart';

const { cart } = useCart();

// Calcule le nombre total d'articles dans le panier
const cartItemCount = computed(() => {
  return cart.value.reduce((total, item) => total + item.quantity, 0);
});
</script>

<template>
  <nav class="navbar">
    <div class="logo">
      <router-link to="/">WATTO'S DEALERSHIP</router-link>
    </div>
    <div class="nav-links">
      <router-link to="/">Accueil</router-link>
      <router-link to="/shop">Boutique</router-link>
      <router-link to="/cart" class="cart-link">
        🛒 <span v-if="cartItemCount > 0" class="cart-count">{{ cartItemCount }}</span>
      </router-link>
    </div>
  </nav>

  <router-view></router-view>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 40px;
  background-color: #111;
  border-bottom: 2px solid #ffe81f;
  position: sticky;
  top: 0;
  z-index: 1000; 
}

.logo a {
  color: #ffe81f;
  font-size: 1.5rem;
  font-weight: bold;
  text-decoration: none;
  font-family: 'Arial Black', sans-serif;
}

.nav-links {
  display: flex;
  gap: 20px;
  align-items: center;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-size: 1.1rem;
  transition: color 0.3s;
}

.nav-links a:hover, .nav-links a.router-link-active {
  color: #ffe81f;
}

.cart-link {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #222;
  padding: 8px 15px;
  border-radius: 20px;
}

.cart-count {
  background: #ff0055;
  color: white;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: bold;
}
</style>