<template>
  <div class="min-h-screen bg-white">
    <Breadcrumb :link-data="groupName" />
    <!-- Category Banner -->
    <div class="relative h-[200px] overflow-hidden">
      <div class="absolute inset-0 bg-cover bg-center" :style="{ backgroundImage: `url(${bannerImage})` }" />
      <div class="absolute inset-0 bg-blue-900/75" />
      <div class="container mx-auto px-4 h-full flex items-center relative z-10">
        <div class="max-w-2xl">
          <h1 class="text-4xl font-light text-white mb-2">{{ groupName }}</h1>
          <p class="text-blue-100">
            Odkryj naszą szeroką gamę wysokiej jakości części samochodowych.
            Gwarantujemy niezawodność i bezpieczeństwo Twojego pojazdu.
          </p>
        </div>
      </div>
    </div>
    <!-- Main Content -->
    <div class="container mx-auto px-4 py-8">
      <!-- Filter and Sort Bar -->
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div class="flex items-center">
          <h2 class="text-xl font-medium text-blue-900">
            {{ filteredProducts.length }} Produktów
          </h2>
        </div>
        <div class="flex items-center gap-4">
          <div class="flex items-center">
            <span class="text-gray-600 mr-2">Sortuj według:</span>
            <div class="relative">
              <select v-model="sortOption"
                class="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm cursor-pointer">
                <option value="relevance">Trafność</option>
                <option value="price-low">Cena: od najniższej</option>
                <option value="price-high">Cena: od najwyższej</option>
                <option value="newest">Najnowsze</option>
              </select>
              <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <i class="fas fa-chevron-down text-xs"></i>
              </div>
            </div>
          </div>
          <button
            class="md:hidden bg-blue-900 text-white px-4 py-2 rounded-md flex items-center !rounded-button whitespace-nowrap cursor-pointer"
            @click="showFilters = !showFilters">
            <i class="fas fa-filter mr-2" /> Filtry
          </button>
        </div>
      </div>
      <div class="flex flex-col md:flex-row gap-8">
        <!-- Filter Sidebar -->
        <aside :class="[
          'md:w-[280px] bg-white rounded-lg shadow-md p-5 transition-all duration-300',
          showFilters ? 'block' : 'hidden md:block',
        ]">
          <div class="flex justify-between items-center mb-4 md:hidden">
            <h3 class="text-lg font-medium text-blue-900">Filtry</h3>
            <button class="text-gray-500 hover:text-gray-700 cursor-pointer !rounded-button whitespace-nowrap"
              @click="showFilters = false">
              <i class="fas fa-times" />
            </button>
          </div>
          <!-- Price Range Filter -->
          <div class="mb-6">
            <h4 class="text-md font-medium text-blue-900 mb-3">
              Zakres cenowy
            </h4>
            <div class="mb-4">
              <div class="relative h-4 bg-gray-200 rounded-full">
                <div class="absolute h-4 bg-blue-900 rounded-full" :style="{
                  left: `${(minPrice / maxPriceRange) * 100}%`,
                  width: `${((maxPrice - minPrice) / maxPriceRange) * 100}%`,
                }" />
                <input v-model.number="minPrice" type="range" :min="0" :max="maxPriceRange" step="1"
                  class="absolute w-full h-4 bg-transparent appearance-none cursor-pointer z-30"
                  @input="updatePriceRange" />
                <input v-model.number="maxPrice" type="range" :min="0" :max="maxPriceRange" step="1"
                  class="absolute w-full h-4 bg-transparent appearance-none cursor-pointer z-20"
                  @input="updatePriceRange" />
              </div>
            </div>
            <div class="flex items-center justify-between">
              <div class="w-[45%]">
                <label class="block text-sm text-gray-600 mb-1">Min</label>
                <input v-model.number="minPrice" type="number"
                  class="w-full p-2 border border-gray-300 rounded-md text-sm" placeholder="0 zł" min="0"
                  :max="maxPriceRange" @input="updatePriceRange" />
              </div>
              <span class="text-gray-400 translate-y-1/2">-</span>
              <div class="w-[45%]">
                <label class="block text-sm text-gray-600 mb-1">Max</label>
                <input v-model.number="maxPrice" type="number"
                  class="w-full p-2 border border-gray-300 rounded-md text-sm" placeholder="1000 zł" min="0"
                  :max="maxPriceRange" @input="updatePriceRange" />
              </div>
            </div>
          </div>
          <!-- Brands Filter -->
          <div class="mb-6">
            <h4 class="text-md font-medium text-blue-900 mb-3">Producent</h4>
            <div class="max-h-[200px] overflow-y-auto pr-2 space-y-2">
              <label v-for="brand in brandsList" :key="brand" class="flex items-center space-x-2 cursor-pointer">
                <input v-model="selectedBrands" type="checkbox" :value="brand" class="rounded text-blue-900" />
                <span class="text-sm text-gray-700">{{ brand }}</span>
              </label>
            </div>
          </div>
          <!-- Availability Filter -->
          <div class="mb-6">
            <h4 class="text-md font-medium text-blue-900 mb-3">Dostępność</h4>
            <div class="space-y-2">
              <label class="flex items-center space-x-2 cursor-pointer">
                <input v-model="availabilityFilter" type="radio" value="all" name="availability"
                  class="text-blue-900" />
                <span class="text-sm text-gray-700">Wszystkie produkty</span>
              </label>
              <label class="flex items-center space-x-2 cursor-pointer">
                <input v-model="availabilityFilter" type="radio" value="inStock" name="availability"
                  class="text-blue-900" />
                <span class="text-sm text-gray-700">Tylko dostępne</span>
              </label>
            </div>
          </div>
          <button
            class="w-full bg-blue-900 text-white py-2 rounded-md hover:bg-blue-700 transition mb-2 cursor-pointer !rounded-button whitespace-nowrap"
            @click="resetFilters">
            Wyczyść filtry
          </button>
        </aside>
        <!-- Product Grid + Pagination -->
        <div class="flex-1">
          <!-- Loader -->
          <div v-if="productStore.loading" class="flex justify-center items-center min-h-[300px]">
            <div class="w-12 h-12 border-4 border-blue-900 border-t-transparent rounded-full animate-spin" />
          </div>

          <!-- Products -->
          <div v-else-if="paginatedProducts.length > 0" class="space-y-4">
            <div v-for="product in paginatedProducts" :key="product.item"
              class="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
              <div class="flex flex-col md:flex-row">
                <div class="md:w-1/4 p-4 flex items-center justify-center">
                  <img :src="Array.isArray(product.picUrl) && product.picUrl.length
                      ? product.picUrl[0]
                      : placeholder
                    " alt="product.name" class="w-full h-[150px] object-contain" />
                </div>
                <div class="md:w-3/4 p-4 flex flex-col">
                  <div class="flex justify-between mb-1">
                    <span class="text-sm text-gray-500">Kod produktu: {{ product.item }}</span>
                    <span :class="product.stock > 0 ? 'text-green-600' : 'text-red-600'
                      " class="text-sm font-medium">
                      {{ product.stock > 0 ? "Dostępny" : "Niedostępny" }}
                    </span>
                  </div>
                  <NuxtLink :to="`/products/product?itemId=${encodeURIComponent(product.item)}`" class="cursor-pointer">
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
                      <span v-if="product.oldPrice" class="text-gray-400 line-through mr-2">
                        {{ product.oldPrice.toFixed(2) }} zł
                      </span>
                      <span class="text-blue-900 font-bold text-xl">{{ product.price }} zł</span>
                    </div>
                    <button class="bg-blue-900 text-white px-4 py-2 rounded-md" :disabled="product.stock <= 0" :class="product.stock > 0 ? 'hover:bg-blue-700' : 'opacity-50'
                      " @click="addToCart(product)">
                      Dodaj do koszyka
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- Pagination -->
          <nav v-if="totalPages > 1" class="flex justify-center items-center mt-8 space-x-1">
            <button v-for="(item, idx) in paginationItems" :key="idx" :class="[
              'px-3 py-1 rounded-md text-sm',
              item === currentPage
                ? 'bg-blue-900 text-white'
                : item === '...'
                  ? 'cursor-default text-gray-500'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300',
            ]" :disabled="item === '...'" @click="typeof item === 'number' && (currentPage = item)">
              {{ item }}
            </button>

            <button v-if="currentPage < totalPages"
              class="bg-gray-200 text-gray-700 hover:bg-gray-300 px-3 py-1 rounded-md text-sm" @click="currentPage++">
              Następny
            </button>
          </nav>
          <!-- Empty State -->
          <div v-else-if="!productStore.loading && filteredProducts.length === 0">
            <i class="fas fa-search text-gray-300 text-5xl mb-4"></i>
            <h3 class="text-xl font-medium text-gray-700 mb-2">
              Nie znaleziono produktów
            </h3>
            <p class="text-gray-600 mb-6">
              Nie znaleźliśmy żadnych produktów spełniających kryteria
              wyszukiwania. Spróbuj dostosować filtry lub przejrzyj inne
              kategorie.
            </p>
            <button
              class="bg-blue-900 text-white px-6 py-2 rounded-md hover:bg-blue-800 transition cursor-pointer !rounded-button whitespace-nowrap"
              @click="resetFilters">
              Wyczyść filtry
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="js" setup>
import { ref, computed, watch, onMounted } from "vue";
import { useRoute } from "#app";
import { useProductStore } from "@/stores/product";
import { useCartStore } from "@/stores/cart";
import { useDebounceFn } from "@vueuse/core";

/**ASSETS */
import bannerImage from "@/assets/img/baner-category.jpg";
import placeholder from "@/assets/img/placeholder.svg";

/**ROUTE */
const route = useRoute();
/**STORES */
const productStore = useProductStore();
const cartStore = useCartStore();

/**FILTERS */
const groupName = ref(route.params.groupName);
const showFilters = ref(false);
const maxPriceLimit = ref(1000);
const minPrice = ref(0);
const maxPrice = ref(maxPriceLimit.value);
const maxPriceRange = ref(maxPriceLimit.value);
const selectedBrands = ref([]);
const availabilityFilter = ref("all");
const sortOption = ref("relevance");
const itemsPerPage = ref(20); // сколько товаров на страницу
const currentPage = ref(1); // текущая страница
const code = ref([route.query.code]);

/**COMPUTED */
const totalPages = computed(() =>
  Math.ceil(filteredProducts.value.length / itemsPerPage.value)
);

const filteredProducts = computed(() =>
  productStore.products
    .filter((p) => {
      const price = Number(p.price);
      return price >= minPrice.value && price <= maxPrice.value;
    })
    .filter(
      (p) =>
        !selectedBrands.value.length || selectedBrands.value.includes(p.brand)
    )
    .filter(
      (p) => availabilityFilter.value !== "inStock" || Number(p.stock) > 0
    )
    .sort((a, b) => {
      switch (sortOption.value) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "newest":
          return new Date(b.lastUpdated || 0) - new Date(a.lastUpdated || 0);
        default:
          return 0;
      }
    })
);

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return filteredProducts.value.slice(start, end).map((p) => ({
    ...p,
    code: (p.code || "").replace(/\//g, "-"), // безопасная замена слеша
  }));
});

const brandsList = computed(() => [
  ...new Set(
    productStore.products.map((product) => product.brand).filter(Boolean)
  ),
]);

const paginationItems = computed(() => {
  const total = totalPages.value;
  const current = currentPage.value;

  if (total <= 5) {
    // 1 2 3 4 5
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages = [];

  // всегда показываем 1-ю, текущую, последнюю и 2 точки
  pages.push(1);

  // левая точка
  if (current > 3) pages.push("...");

  // окно вокруг текущей страницы
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);
  for (let p = left; p <= right; p++) pages.push(p);

  // правая точка
  if (current < total - 2) pages.push("...");

  pages.push(total);
  return [...new Set(pages)]; // убираем дубли
});

/* recalculate price range */
const recalcPriceLimit = () => {
  const prices = productStore.products.map((p) => Number(p.price) || 0);
  const newMax = prices.length ? Math.max(...prices) : 10000;
  maxPriceLimit.value = newMax;
  maxPriceRange.value = newMax;
  maxPrice.value = newMax;
};

/**UI FUNCTIONS */
const updatePriceRange = useDebounceFn(() => {
  if (minPrice.value > maxPrice.value) {
    [minPrice.value, maxPrice.value] = [maxPrice.value, minPrice.value];
  }
}, 250);

const resetFilters = () => {
  minPrice.value = 0;
  maxPrice.value = maxPriceLimit.value;
  selectedBrands.value = [];
  availabilityFilter.value = "all";
};

const addToCart = async (product) => {
  const ok = await cartStore.addToCart(product.item);
  void (ok
    ? alert(`Dodano 1 x ${product.name} do koszyka!`)
    : alert(cartStore.error || "Błąd podczas dodawania do koszyka"));
};

/**LIVE CYCLES */
onMounted(() => {
  productStore.fetchProductsFromGroups(code.value);

  // if(code.value.includes("KTT")) {
  //   productStore.fetchLamps();
  // } else {
  //   productStore.fetchProductsFromGroups(code.value);
  // }
});

/**WATCHERS */
watch(
  [minPrice, maxPrice, selectedBrands, availabilityFilter, sortOption],
  () => (currentPage.value = 1)
);
watch(() => productStore.products, recalcPriceLimit, { immediate: true });
watch(
  () => route.query.code,
  (newCode) => {
    if (newCode) {
      productStore.fetchProductsFromGroups(newCode);
    }
  },
  { immediate: true }
);
</script>

<style scoped>
input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
}

.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: #c5c5c5;
  border-radius: 10px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: #a0a0a0;
}

input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  background: #ffffff;
  border: 1px solid #1e40af;
  border-radius: 50%;
  cursor: pointer;
  z-index: 40;
}

input[type="range"]::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: #1e40af;
  border-radius: 50%;
  cursor: pointer;
  z-index: 40;
}

input[type="range"] {
  pointer-events: none;
}

input[type="range"]::-webkit-slider-thumb {
  pointer-events: auto;
}

input[type="range"]::-moz-range-thumb {
  pointer-events: auto;
}

input[type="range"]:first-of-type {
  z-index: 30;
}

input[type="range"]:last-of-type {
  z-index: 20;
}
</style>
