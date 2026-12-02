<template>
  <div class="mb-6">
    <i class="fas fa-shopping-cart text-6xl text-gray-300" />
  </div>
  <h3 class="text-xl font-medium text-gray-800 mb-4">
    Twój koszyk jest pusty
  </h3>
  <p class="text-gray-600 mb-6">
    Dodaj produkty do koszyka, aby kontynuować zakupy
  </p>
  <NuxtLink to="/"
    class="inline-flex items-center bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition !rounded-button whitespace-nowrap cursor-pointer">
    <i class="fas fa-arrow-left mr-2" />
    Kontynuuj zakupy
  </NuxtLink>
</template>

<script setup>

</script>

<style lang="scss" scoped></style>