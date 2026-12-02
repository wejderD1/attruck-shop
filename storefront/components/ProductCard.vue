<template>
  <div :key="index" class="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
    <div class="relative">
      <img :src="Array.isArray(product.picUrl) && product.picUrl.length > 0 ? product.picUrl[0] : placeholder"
        alt="product.name" class="w-full h-48 object-cover object-top" />
    </div>
    <div class="p-4">
      <div class="flex justify-between items-start">
        <NuxtLink :to="`/products/product?itemId=${encodeURIComponent(product.item)}`" class="cursor-pointer">
          <h3 class="text-lg font-medium text-blue-900 mb-1">
            {{ product.name }}
          </h3>
        </NuxtLink>
        <button class="text-gray-400 hover:text-red-500 cursor-pointer !rounded-button whitespace-nowrap">
          <i class="far fa-heart"></i>
        </button>
      </div>
      <p class="text-gray-600 text-sm mt-1">Producent: {{ product.producer }}</p>
      <div class="mt-3 flex justify-between items-center">
        <div>
          <span class="text-blue-900 font-bold text-lg ml-1">{{ product.price }}zł</span>
        </div>
        <span :class="product.stock > 0 ? 'text-green-600' : 'text-red-600'" class="text-sm">
          {{ product.stock > 0 ? "Na stanie" : "Brak w magazynie" }}
        </span>
      </div>
      <BlueButton text="Dodaj do koszyka" class="w-full mt-3" @click="addToCart(product)">
        <i class="fas fa-cart-plus mr-2" />
      </BlueButton>

    </div>
  </div>
</template>

<script lang="js" setup>
import placeholder from '@/assets/img/placeholder.svg';
import { useCartStore } from '@/stores/cart';

const cartStore = useCartStore();

defineProps({
  index: {
    type: Number,
    default: 0
  },
  product: {
    type: Object,
  }
});

const addToCart = async (product, quantity = 1) => {
  const success = await cartStore.addToCart(product.item, quantity);
  if (success) {
    alert(`Dodano ${quantity} x ${product.name} do koszyka!`);
  } else {
    alert(cartStore.error || "Błąd podczas dodawania do koszyka");
  }
};
</script>

<style scoped></style>
