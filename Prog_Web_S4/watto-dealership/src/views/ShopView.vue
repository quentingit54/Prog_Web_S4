<script setup>
import { ref, onMounted, computed } from 'vue';
import { getWattoStock } from '../services/swapiService';
import { useCart } from '../composables/useCart';

const stock = ref([]);
const isLoading = ref(true);

// Filtres et Tris
const searchQuery = ref('');
const sortBy = ref('name');
const filterType = ref('all');
const maxPrice = ref(100000); // Valeur par défaut
const absoluteMax = ref(100000); // Pour borner le slider dynamiquement

const { addToCart } = useCart();

onMounted(async () => {
  const data = await getWattoStock();
  stock.value = data;
  
  // Calcul du prix le plus élevé pour ajuster le slider automatiquement
  if (data.length > 0) {
    const highestPrice = Math.max(...data.map(item => item.price));
    absoluteMax.value = highestPrice;
    maxPrice.value = highestPrice;
  }
  
  isLoading.value = false;
});

const displayedStock = computed(() => {
  // 1. Filtrage (Recherche + Type + Prix)
  let result = stock.value.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchType = filterType.value === 'all' || item.type === filterType.value;
    const matchPrice = item.price <= maxPrice.value;
    
    return matchSearch && matchType && matchPrice;
  });

  // 2. Tri
  return result.sort((a, b) => {
    if (sortBy.value === 'price-asc') return a.price - b.price;
    if (sortBy.value === 'price-desc') return b.price - a.price;
    return a.name.localeCompare(b.name);
  });
});

const handleImageError = (e) => {
  e.target.src = "https://via.placeholder.com/400x400/1a1a1d/ffe81f?text=Hologramme+Introuvable";
};
</script>

<template>
  <div class="shop-container">
    <div class="header-shop">
      <h1>Garage & Cryo-Stock</h1>
      <p>Les meilleures affaires de la Bordure Extérieure (Ni repris, ni échangé)</p>
    </div>
    
    <div class="controls-bar">
      <input v-model="searchQuery" type="text" placeholder="Rechercher..." class="search-input"/>
      
      <select v-model="filterType" class="select-input">
        <option value="all">Tout le stock</option>
        <option value="vaisseau">Vaisseaux 🚀</option>
        <option value="cryo">Cartes Cryo ❄️</option>
      </select>

      <div class="price-filter">
        <label>Budget max : <strong>{{ maxPrice.toLocaleString() }}</strong> Credits</label>
        <input 
          type="range" 
          v-model.number="maxPrice" 
          min="0" 
          :max="absoluteMax" 
          step="500"
          class="slider"
        />
      </div>

      <select v-model="sortBy" class="select-input">
        <option value="name">Trier par Nom (A-Z)</option>
        <option value="price-asc">Prix (Moins cher d'abord)</option>
        <option value="price-desc">Prix (Plus cher d'abord)</option>
      </select>
    </div>
    
    <div v-if="isLoading" class="loading">Watto fouille dans l'arrière-boutique...</div>

    <div v-else class="grid">
      <div v-for="item in displayedStock" :key="item.id" class="card">
        
        <div class="image-wrapper">
          <img :src="item.image" :alt="item.name" referrerpolicy="no-referrer" @error="handleImageError" />
          <span class="badge" :class="item.type">{{ item.type === 'vaisseau' ? '🚀' : '❄️' }}</span>
        </div>
        
        <div class="card-content">
          <h2>{{ item.name }}</h2>
          <p class="model">{{ item.model }}</p>
          <div class="price-row">
            <span class="price">{{ item.price.toLocaleString() }} Credits</span>
            <button class="buy-btn" @click="addToCart(item)">ACHETER</button>
          </div>
        </div>

      </div>
    </div>
    
    <div v-if="!isLoading && displayedStock.length === 0" class="no-results">
      Aucun article ne correspond à vos critères. Watto s'impatiente...
    </div>
  </div>
</template>

<style scoped>
.shop-container { padding: 40px; background: #050505; min-height: 100vh; }
.header-shop { text-align: center; margin-bottom: 30px; }
h1 { color: #ffe81f; text-shadow: 0 0 15px #ffe81f; font-family: 'Arial Black', sans-serif; }
p { color: #888; }

.controls-bar { 
  display: flex; 
  gap: 20px; 
  justify-content: center; 
  align-items: flex-end;
  margin-bottom: 40px; 
  flex-wrap: wrap; 
  background: #111;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #333;
}

.price-filter {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 200px;
  color: #ffe81f;
}

.slider {
  accent-color: #ffe81f;
  cursor: pointer;
}

.search-input, .select-input { 
  padding: 12px 20px; 
  background-color: #1a1a1d; 
  border: 1px solid #ffe81f; 
  color: white; 
  border-radius: 8px; 
  outline: none; 
}

.search-input { flex: 1; max-width: 300px; }

.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 25px; }

.card { 
  background: #121212; 
  border-radius: 15px; 
  border: 1px solid #333; 
  overflow: hidden; 
  transition: all 0.3s ease; 
  display: flex; 
  flex-direction: column; 
}

.card:has(.cryo) { border-bottom: 5px solid #00f2ff; }
.card:has(.vaisseau) { border-bottom: 5px solid #ff0055; }
.card:hover { transform: translateY(-10px); border-color: #fff; box-shadow: 0 10px 20px rgba(255, 232, 31, 0.2); }

.image-wrapper { position: relative; height: 280px; background: #000; }
.image-wrapper img { width: 100%; height: 100%; object-fit: cover; object-position: top; }

.badge { 
  position: absolute; 
  top: 10px; 
  right: 10px; 
  font-size: 1.5rem; 
  background: rgba(0,0,0,0.6); 
  padding: 5px; 
  border-radius: 50%; 
}

.card-content { padding: 15px; flex-grow: 1; display: flex; flex-direction: column; }
h2 { color: #fff; margin: 0 0 5px 0; font-size: 1.2rem; }
.model { color: #666; font-size: 0.8rem; text-transform: uppercase; margin-bottom: 15px; }

.price-row { display: flex; justify-content: space-between; align-items: center; margin-top: auto; }
.price { font-size: 1.2rem; color: #ffe81f; font-weight: bold; }

.buy-btn { 
  background: transparent; 
  color: #ffe81f; 
  border: 1px solid #ffe81f; 
  padding: 8px 15px; 
  font-weight: bold; 
  border-radius: 5px; 
  cursor: pointer; 
  transition: 0.2s; 
}

.buy-btn:hover { background: #ffe81f; color: #000; }

.loading, .no-results { text-align: center; color: #ffe81f; font-size: 1.2rem; margin-top: 50px; }
</style>