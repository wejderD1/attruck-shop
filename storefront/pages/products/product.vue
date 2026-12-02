<template>
  <div>
    <!-- Состояние загрузки или ошибка -->
    <div v-if="isLoading"
      class="container mx-auto px-4 py-8 text-center flex-grow flex items-center justify-center min-h-[400px]">
      <p class="text-xl text-gray-600">Ładowanie danych...</p>
    </div>
    <div v-else-if="!product"
      class="container mx-auto px-4 py-8 text-center flex-grow flex items-center justify-center min-h-[400px]">
      <p class="text-xl text-red-600">
        Produkt nie znaleziony. Spróbuj przejść z listy produktów.
      </p>
    </div>
    <div v-else class="flex-grow">
      <!-- Breadcrumb -->
      <Breadcrumb back="#" :link-data="product.name" />

      <!-- Product Detail Section -->
      <section class="py-8">
        <div class="container mx-auto px-4">
          <div class="flex flex-col lg:flex-row gap-8">
            <!-- Product Images -->
            <div class="lg:w-1/2">
              <div class="bg-white rounded-lg overflow-hidden shadow-md mb-4">
                <img :src="selectedImage" alt="Product image" class="w-full h-[400px] object-contain" />
              </div>
              <div v-if="product?.images?.length > 1" class="grid grid-cols-4 gap-2">
                <div v-for="(image, index) in product.images" :key="index"
                  class="cursor-pointer border rounded-md overflow-hidden" :class="{
                    'border-blue-900': selectedImage === image,
                    'border-gray-200': selectedImage !== image,
                  }" @click="selectedImage = image">
                  <img :src="image || placeholder" alt="Thumbnail" class="w-full h-24 object-contain" />
                </div>
              </div>
            </div>

            <!-- Product Info -->
            <div class="lg:w-1/2">
              <div class="flex justify-between items-start">
                <h1 class="text-3xl font-medium text-blue-900">
                  {{ product.name }}
                </h1>
                <!-- Add favourite -->
                <!-- <button
                class="text-gray-400 hover:text-red-500 cursor-pointer !rounded-button whitespace-nowrap"
              >
                <i
                  :class="
                    isFavorite ? 'fas fa-heart text-red-500' : 'far fa-heart'
                  "
                  class="text-2xl"
                  @click="toggleFavorite"
                ></i>
              </button> -->
              </div>

              <!-- STOCK -->
              <div class="flex items-center mt-2">
                <span :class="product.stock > 0 ? 'text-green-600' : 'text-red-600'" class="flex items-center">
                  <i class="fas fa-check-circle mr-1"></i>
                  {{
                    product.stock > 0
                      ? `Na stanie ${product.stock}`
                      : "Brak na stanie"
                  }}
                </span>
              </div>

              <!-- Numer produktu && Brand-->
              <div class="mt-4">
                <p class="text-gray-600">
                  Numer produktu:
                  <span class="text-gray-800">{{ product.partNumber }}</span>
                </p>
                <p class="text-gray-600 mt-1">
                  Marka: <span class="text-gray-800">{{ product.brand }}</span>
                </p>
              </div>
              <div class="mt-6">
                <div class="flex items-baseline">
                  <span class="text-blue-900 font-bold text-3xl">{{ product.price }} zł</span>
                  <span v-if="product.discount" class="ml-3 bg-red-500 text-white text-sm px-2 py-1 rounded">{{
                    product.discount }}%OFF</span>
                </div>
              </div>

              <!-- ADD TO CART -->
              <div class="mt-16">
                <div class="flex items-center gap-4">
                  <div class="flex items-center">
                    <span class="text-gray-700 mr-3">Ilość:</span>
                    <div class="flex border border-gray-300 rounded-md w-32">
                      <button
                        class="px-3 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer !rounded-button whitespace-nowrap"
                        :disabled="quantity <= 1" @click="decrementQuantity">
                        <i class="fas fa-minus" />
                      </button>
                      <input v-model="quantity" type="text" class="w-full text-center border-none focus:outline-none"
                        readonly />
                      <button
                        class="px-3 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer !rounded-button whitespace-nowrap"
                        :disabled="quantity >= product.stock" @click="incrementQuantity">
                        <i class="fas fa-plus" />
                      </button>
                    </div>
                  </div>
                  <div class="flex-1">
                    <button
                      class="w-full text-white py-2 rounded-md transition cursor-pointer !rounded-button whitespace-nowrap"
                      :disabled="!product.stock" :class="{
                        'bg-blue-300 hover:bg-blue-300 cursor-not-allowed':
                          !product.stock,
                        'bg-blue-900 hover:bg-blue-800': product.stock !== 0,
                      }" @click="addToCart(product, quantity)">
                      <i class="fas fa-cart-plus mr-2" /> Dodaj do koszyka
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <!-- Product Details Tabs -->
      <section class="py-8 bg-gray-50">
        <div class="container mx-auto px-4">
          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <div class="flex border-b">
              <button v-for="(tab, index) in tabs" :key="index"
                class="px-6 py-4 font-medium cursor-pointer !rounded-button whitespace-nowrap" :class="activeTab === tab.id
                  ? 'text-blue-900 border-b-2 border-blue-900'
                  : 'text-gray-600 hover:text-blue-900'
                  " @click="activeTab = tab.id">
                {{ tab.name }}
              </button>
            </div>
            <div class="p-6">
              <!-- Description Tab -->
              <div v-if="activeTab === 'description'" class="space-y-4">
                <p v-if="product.description" class="text-gray-700" v-html="product.description" />
                <!-- <ul class="list-disc pl-5 text-gray-700 space-y-2">
                <li v-for="(feature, index) in product.features" :key="index">
                  {{ feature }}
                </li>
              </ul> -->
                <h3 class="text-lg font-medium text-gray-800 mt-6">
                  Specyfikacje:
                </h3>
                <div v-if="!product.params" class="border rounded-md overflow-hidden">
                  <table class="w-full text-left">
                    <tbody>
                      <tr v-for="(spec, key, index) in product.specifications" :key="index"
                        :class="index % 2 === 0 ? 'bg-gray-50' : 'bg-white'">
                        <td class="px-4 py-3 border-b border-gray-200 font-medium text-gray-700 w-1/3">
                          {{ key }}
                        </td>
                        <td class="px-4 py-3 border-b border-gray-200 text-gray-700">
                          {{ spec }}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <!-- Params list -->
                <div v-else class="border rounded-md overflow-hidden">
                  <table class="w-full text-left">
                    <tbody>
                      <tr v-for="(spec, key, index) in product.params" :key="index"
                        :class="index % 2 === 0 ? 'bg-gray-50' : 'bg-white'">
                        <td class="px-4 py-3 border-b border-gray-200 font-medium text-gray-700 w-1/3">
                          {{ key }}
                        </td>
                        <td class="px-4 py-3 border-b border-gray-200 text-gray-700">
                          {{ spec }}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <!-- Fitment Tab -->
              <div v-if="activeTab === 'codesOe'" class="space-y-4">
                <p class="text-gray-700">
                  Numery oryginałów
                </p>
                <div class="border rounded-md overflow-hidden">
                  <table class="w-full text-left">
                    <p class="text-red-300 p-10" v-if="productsOe.length === 0">Brak danych</p>
                    <tbody>
                      <tr v-for="(p, index) in productsOe" :key="index"
                        class="flex flex-col hover:bg-blue-100 hover:cursor-pointer transition-colors duration-300"
                        :class="index % 2 === 0 ? 'bg-gray-50' : 'bg-white'" @click="handlerRedirect(p.item)">
                        <NuxtLink :to="{ path: '/products/product', query: { itemId: p.item } }">
                          <td class="px-4 py-3 border-b border-gray-200 text-gray-700">
                            {{ p.item }}
                          </td>
                          <td class="px-4 py-3 border-b border-gray-200 text-gray-700">
                            {{ p.name }}
                          </td>
                          <td class="px-4 py-3 border-b border-gray-200 text-gray-700">
                            {{ p.brand }}
                          </td>
                          <td class="px-4 py-3 border-b border-gray-200 text-gray-700">
                            {{ p.price }} zł
                          </td>
                        </NuxtLink>
                      </tr>
                    </tbody>
                  </table>
                </div>

              </div>
              <!-- Shipping Tab
            <div v-if="activeTab === 'shipping'" class="space-y-6">
              <div
                class="bg-blue-50 p-4 rounded-md border border-blue-100 mb-6"
              >
                <div class="flex items-start">
                  <i class="fas fa-info-circle text-blue-600 mt-1 mr-3"></i>
                  <div>
                    <h4 class="font-medium text-blue-800">
                      Free Shipping on Orders Over $75
                    </h4>
                    <p class="text-blue-700 text-sm mt-1">
                      This item qualifies for free shipping when your order
                      total exceeds $75.
                    </p>
                  </div>
                </div>
              </div>
              <h3 class="text-lg font-medium text-gray-800">
                Shipping Options
              </h3>
              <div class="border rounded-md overflow-hidden">
                <table class="w-full text-left">
                  <thead class="bg-gray-100">
                    <tr>
                      <th class="px-4 py-3 text-gray-700">Shipping Method</th>
                      <th class="px-4 py-3 text-gray-700">
                        Estimated Delivery
                      </th>
                      <th class="px-4 py-3 text-gray-700">Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="(option, index) in shippingOptions"
                      :key="index"
                      :class="index % 2 === 0 ? 'bg-white' : 'bg-gray-50'"
                    >
                      <td
                        class="px-4 py-3 border-t border-gray-200 text-gray-700"
                      >
                        {{ option.method }}
                      </td>
                      <td
                        class="px-4 py-3 border-t border-gray-200 text-gray-700"
                      >
                        {{ option.delivery }}
                      </td>
                      <td
                        class="px-4 py-3 border-t border-gray-200 text-gray-700"
                      >
                        {{ option.cost }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h3 class="text-lg font-medium text-gray-800 mt-6">
                Return Policy
              </h3>
              <p class="text-gray-700">
                We offer a 30-day return policy on most items. To be eligible
                for a return, your item must be unused and in the same condition
                that you received it. It must also be in the original packaging.
              </p>
              <p class="text-gray-700 mt-2">
                Please note that some items are non-returnable, including:
              </p>
              <ul class="list-disc pl-5 text-gray-700 mt-2 space-y-1">
                <li>Custom or personalized orders</li>
                <li>Items marked as non-returnable</li>
                <li>Items that have been installed or used</li>
              </ul>
              <p class="text-gray-700 mt-2">
                To initiate a return, please contact our customer service team
                at support@autoparts.com or call (123) 456-7890.
              </p>
            </div> -->
            </div>
          </div>
        </div>
      </section>

    </div>
  </div>

</template>

<script lang="js" setup>
import { ref, watch, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useProductStore } from "~/stores/product";
import { useCartStore } from "~/stores/cart";
import placeholder from "@/assets/img/placeholder-800x600.svg";
import { NuxtLink } from "#components";
import { useProductSEO } from "@/composables/useProductSEO";

const route = useRoute();
const router = useRouter();
const productStore = useProductStore();
const cartStore = useCartStore();
const product = ref(null);
const productsOe = ref(null);
const selectedImage = ref("");
const quantity = ref(1);
const isLoading = ref(false);
const activeTab = ref("description");

// Определяем данные для вкладок и других компонентов
const tabs = [
  { id: "description", name: "Informacje" },
  { id: "codesOe", name: "Zamienniki" },
  // { id: "shipping", name: "Shipping & Returns" },
];

// Функция для форматирования данных продукта
const formatProduct = (data) => {
  if (!data) {
    return null;
  }

  return {
    id: data._id,
    name: data.name,
    partNumber: data.item,
    brand: data.brand || "Brak",
    price: data.price || 0,
    discount: null,
    stock: Math.trunc(data.stock),
    identical: data.identical || null,
    description: data.opis || data.name,
    group: data.group,
    params: data.paramsObj,
    specifications: {
      "waga[kg]": data.weightNet || "brak",
      długość: data.lengthItem || "brak",
      wysokość: data.heightItem || "brak",
      szerokość: data.widthItem || "brak",
      producent: data.producer || "brak",
    },
    originalNumber: data.itemOe ? [data.itemOe] : [],
    replacementNumber: data.itemRep ? [data.itemRep] : [],
    images: data.picUrl && data.picUrl.length ? data.picUrl : [placeholder],
  };
};

const loadProduct = async () => {
  const itemId = route.query.itemId;

  if (!itemId) {
    console.error("No itemId provided in query");
    isLoading.value = false;
    product.value = null;
    return;
  }

  isLoading.value = true;

  try {
    await productStore.fetchProductById(itemId);
    if (productStore.selectedProduct) {
      product.value = formatProduct(productStore.selectedProduct);
      selectedImage.value = product.value.images[0] || placeholder;

      useProductSEO(product.value);
    } else {
      product.value = null;
    }
  } catch (error) {
    console.error("Error loading product:", error);
    product.value = null;
  } finally {
    isLoading.value = false;
  }

};

// const numberOe = computed(() => {
//   if (!product.value || !product.value.originalNumber) return

//   const cleanedList = product.value.originalNumber[0].split(';')
//     .map(oe => oe.replace(/\s+/g, '')) // Удаляем пробелы
//     .filter(Boolean); // Удаляем пустые строки

//   // Удаление дубликатов
//   const uniqueList = [...new Set(cleanedList)];
//   return uniqueList;
// })

const handlerRedirect = (id) => {
  if (id) {
    router.push({ path: `/products/product`, query: { itemId: id }, replace: true });
  } else {
    console.error("Invalid itemId for redirection");
  }
};

// Следим за изменением itemId в query
watch(
  () => route.query.itemId,
  async (newItemId) => {
    if (newItemId) {
      await loadProduct();
      await fetchProductsByOe(route.query.itemId);
    }
  },
  { immediate: true }
);

// Методы для функционала страницы
const incrementQuantity = () => {
  quantity.value++;
};

const decrementQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--;
  }
};

const addToCart = async (product, quantity) => {
  const success = await cartStore.addToCart(product.partNumber, quantity);
  if (success) {
    alert(`Dodano ${quantity} x ${product.name} do koszyka!`);
  } else {
    alert(cartStore.error || "Błąd podczas dodawania do koszyka");
  }
};

// Загрузка товаров с кодами OE
const fetchProductsByOe = async () => {
  if (product.value && product.value.originalNumber) {
    await productStore.fetchProductsByOe(product.value.originalNumber);

    productsOe.value = productStore.productsByOe.filter(i => i.item !== product.value.partNumber);
  }
};

onMounted(async () => {
  if (!product.value && route.query.itemId) {
    isLoading.value = true;
    await loadProduct();
  }
  if (product.value && product.value.originalNumber) {
    await fetchProductsByOe(product.value.originalNumber);

  }
});

</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@keyframes slide-in {
  from {
    transform: translateX(100%);
    opacity: 0;
  }

  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.animate-slide-in {
  animation: slide-in 0.3s ease-out forwards;
}

input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
}
</style>
