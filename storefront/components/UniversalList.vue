<template>
  <!-- Product Grid + Pagination -->
  <div class="flex-1">
    <!-- Products -->
    <div v-if="products.length > 0" class="space-y-4">
      <div
        v-for="product in products"
        :key="product.item"
        class="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
      >
        <div class="flex flex-col md:flex-row">
          <div class="md:w-1/4 p-4 flex items-center justify-center">
            <img
              :src="
                Array.isArray(product.picUrl) && product.picUrl.length
                  ? product.picUrl[0]
                  : placeholder
              "
              :alt="product.name"
              class="w-full h-[150px] object-contain"
            />
          </div>
          <div class="md:w-3/4 p-4 flex flex-col">
            <div class="flex justify-between mb-1">
              <span class="text-sm text-gray-500"
                >Kod produktu: {{ product.item }}</span
              >
              <span
                :class="product.stock > 0 ? 'text-green-600' : 'text-red-600'"
                class="text-sm font-medium"
              >
                {{ product.stock > 0 ? "Dostępny" : "Niedostępny" }}
              </span>
            </div>
            <NuxtLink
              :to="`/products/product?itemId=${encodeURIComponent(product.item)}`"
              class="cursor-pointer"
            >
              <h3 class="text-lg font-medium text-blue-900 mb-1">
                {{ product.name }}
              </h3>
            </NuxtLink>
            <p class="text-sm text-gray-600 mb-2 max-w-md">
              {{
                product.itemOe
                  ? (() => {
                      const codes = product.itemOe.split(";");
                      return `Kody Oe: ${codes.slice(0, 5).join(", ")} ${codes.length > 5 ? " ..." : ""}`;
                    })()
                  : "Brak danych"
              }}
            </p>
            <p class="text-sm text-gray-600 mb-2 max-w-md">
              {{ product.brand }}
            </p>
            <div class="mt-auto flex justify-between items-center">
              <div>
                <span
                  v-if="product.oldPrice"
                  class="text-gray-400 line-through mr-2"
                >
                  {{ product.oldPrice.toFixed(2) }} zł
                </span>
                <span class="text-blue-900 font-bold text-xl"
                  >{{ product.price }} zł</span
                >
              </div>
              <button
                class="bg-blue-900 text-white px-4 py-2 rounded-md"
                :disabled="product.stock <= 0"
                :class="product.stock > 0 ? 'hover:bg-blue-700' : 'opacity-50'"
                @click="handleAddToCart(product.item, product.name)"
              >
                Dodaj do koszyka
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="products.length === 0">
      <i class="fas fa-search text-gray-300 text-5xl mb-4" />
      <h3 class="text-xl font-medium text-gray-700 mb-2">
        Nie znaleziono produktów
      </h3>
      <p class="text-gray-600 mb-6">
        Nie znaleźliśmy żadnych produktów spełniających kryteria wyszukiwania.
        Spróbuj dostosować filtry lub przejrzyj inne kategorie.
      </p>
      <button
        class="bg-blue-900 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition cursor-pointer !rounded-button whitespace-nowrap"
        @click="resetFilters"
      >
        Wyczyść filtry
      </button>
    </div>
  </div>
</template>

<script setup>
import placeholder from "@/assets/img/placeholder.svg";

defineProps({
  products: { type: Array, default: () => [] },
});
const emit = defineEmits(["add"]);

const handleAddToCart = (productItem, productName) => {
  emit("add", productItem, productName);
};
</script>
