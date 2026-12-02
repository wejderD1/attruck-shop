<template>
  <!-- Category Banner -->
  <div class="relative h-[200px] overflow-hidden">
    <div class="absolute inset-0 bg-cover bg-center" :style="{ backgroundImage: `url(${bgImg})` }"></div>
    <div class="absolute inset-0 bg-blue-900/75"></div>
    <div class="container mx-auto px-4 h-full flex items-center relative z-10">
      <div class="max-w-2xl">
        <h1 class="text-4xl font-light text-white mb-2">{{ titleText }}</h1>
        <p class="text-blue-100">
          {{ desc }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import defImg from '@/assets/img/baner-category.jpg';

defineProps({
  bgImg: { type: String, default: defImg },
  titleText: { type: String, default: "Winniki wyszukiwania" },
  desc: { type: String, default: "Odkryj naszą szeroką gamę wysokiej jakości części samochodowych Gwarantujemy niezawodność i bezpieczeństwo Twojego pojazdu." }
})
</script>
