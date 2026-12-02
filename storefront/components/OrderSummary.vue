<template>
  <!-- Subtotal -->
  <div class="flex justify-between items-center">
    <span class="text-gray-600">Wartość produktów ({{ totalItems }}
      {{ totalItems === 1 ? "produkt" : "produkty" }})</span>
    <span class="font-medium text-gray-800">{{ subtotal.toFixed(2) }} zł</span>
  </div>

  <!-- Shipping -->
  <div class="flex justify-between items-center">
    <span class="text-gray-600">Dostawa</span>
    <span class="font-medium text-gray-800">
      {{ (subtotal >= FREE_PRICE || deliveryCost === 0) ? "Darmowa" : deliveryCost }}
    </span>
  </div>

  <!-- Free shipping notice  -->
  <div v-if="subtotal < FREE_PRICE" class="bg-blue-50 p-3 rounded-md border border-blue-100">
    <div class="flex items-start">
      <i class="fas fa-info-circle text-blue-600 mt-0.5 mr-2" />
      <div class="text-sm">
        <p class="text-blue-800 font-medium">
          Dodaj {{ (FREE_PRICE - subtotal).toFixed(2) }} zł aby otrzymać
          darmową dostawę!
        </p>
      </div>
    </div>
  </div>

  <!-- Total -->
  <div class="border-t border-gray-200 pt-4">
    <div class="flex justify-between items-center">
      <span class="text-lg font-medium text-gray-800">Suma całkowita</span>
      <span class="text-2xl font-bold text-blue-900">{{ total.toFixed(2) }} zł</span>
    </div>
  </div>
</template>

<script setup>
  import {ref} from "vue";
  import { useOrderStore } from "@/stores/order";

  defineProps({
  totalItems: {
    type: Number,
    default: 0
  },
  subtotal: {
    type: Number,
    default: 0
  },
  total: {
    type: Number,
    default: 0
  }
})

const FREE_PRICE = 300;
const orderStore = useOrderStore();

const deliveryCost = ref(
  orderStore.deliveryInfo?.deliveryCost 
    ? Number(orderStore.deliveryInfo.deliveryCost.toFixed(2)) // если есть, округляем до 2 знаков
    : 0 // иначе 0
);

watch(
  () => orderStore.deliveryInfo, 
  (newVal) => deliveryCost.value = newVal.deliveryCost,
  { immediate: true, deep: true }
);

</script>

<style lang="css" scoped></style>