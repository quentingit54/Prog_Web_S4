<script setup>
</script>

<template>
  <div class="home">
    <h1>Bienvenue chez Watto !</h1>
    <p>Les meilleures pièces de la Bordure Extérieure.</p>
    <img src="/images/Watto.jpg" alt="Watto" width="300" />
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  align-items: center;      /* Centre horizontalement */
  justify-content: center; /* Centre verticalement si une hauteur est définie */
  text-align: center;
  min-height: 80vh;        /* Permet de centrer par rapport à la hauteur de l'écran */
  padding: 20px;
}

h1 {
  margin-bottom: 10px;
}

p {
  margin-bottom: 20px;
}

img {
  display: block;
  max-width: 100%;
  height: auto;
  border-radius: 10px; /* Optionnel : pour un rendu plus propre */
}
</style>