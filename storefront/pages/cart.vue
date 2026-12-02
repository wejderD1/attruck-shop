<template>
  <div>
    <Breadcrumb :link-data="'Koszyk'" />

    <section class="py-8 min-h-[800px]">
      <div class="container mx-auto px-4">
        <div class="flex flex-col lg:flex-row gap-8">
          <!-- Cart Items -->
          <div class="lg:w-2/3">
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
              <div class="p-6 border-b border-gray-200">
                <h1 class="text-3xl font-light text-blue-900">Twój Koszyk</h1>
                <p class="text-gray-600 mt-2">
                  {{ cartItems.length }}
                  {{ cartItems.length === 1 ? "produkt" : "produkty" }} w
                  koszyku
                </p>
              </div>

              <!-- Empty Cart State -->
              <div v-if="cartItems.length === 0" class="p-12 text-center">
                <EmptyCart />
              </div>

              <!-- Cart Items List -->
              <div v-else class="divide-y divide-gray-200">
                <div v-for="(item, index) in cartItems" :key="index" class="p-6">
                  <div class="flex flex-col md:flex-row gap-4">
                    <!-- Product Image -->
                    <div class="md:w-32 md:h-32 w-full h-48">
                      <img :src="item.picUrl[0] || placeholder" :alt="item.picUrl[0]"
                        class="w-full h-36 object-contain object-center rounded-lg" />
                    </div>
                    <!-- Product Details -->
                    <div class="flex-1">
                      <div class="flex justify-between items-start">
                        <div>
                          <NuxtLink :to="`/products/product?itemId=${item.itemId}`">
                            <h3 class="text-lg font-medium text-blue-900 hover:text-blue-700 cursor-pointer">
                              {{ item.name }}
                            </h3>
                          </NuxtLink>

                          <p class="text-gray-600 text-sm mt-1">
                            Numer części: {{ item.itemId }}
                          </p>
                        </div>
                        <button
                          class="text-gray-400 hover:text-red-500 transition !rounded-button whitespace-nowrap cursor-pointer"
                          @click="removeFromCart(index)">
                          <i class="fas fa-trash text-lg" />
                        </button>
                      </div>

                      <!-- Quantity and Price -->
                      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4 gap-4">
                        <div class="flex items-center">
                          <span class="text-gray-600 mr-3 text-sm">Ilość:</span>
                          <div class="flex border border-gray-300 rounded-md">
                            <button
                              class="px-3 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer !rounded-button whitespace-nowrap"
                              :disabled="item.quantity <= 1" @click="decrementQuantity(index)">
                              <i class="fas fa-minus text-sm" />
                            </button>
                            <input type="text" :value="item.quantity"
                              class="w-16 text-center border-none focus:outline-none text-sm" readonly />
                            <button
                              class="px-3 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer !rounded-button whitespace-nowrap"
                              @click="incrementQuantity(index)">
                              <i class="fas fa-plus text-sm" />
                            </button>
                          </div>
                        </div>

                        <div class="text-right">
                          <div class="text-blue-900 font-bold text-xl">
                            {{ (item.price * item.quantity).toFixed(2) }} zł
                          </div>
                          <div class="text-gray-600 text-sm">
                            {{ item.price.toFixed(2) }} zł za sztukę
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Continue Shopping -->
              <div v-if="cartItems.length > 0" class="p-6 bg-gray-50 border-t border-gray-200">
                <NuxtLink to="/"
                  class="inline-flex items-center text-blue-900 hover:text-blue-700 font-medium cursor-pointer">
                  <i class="fas fa-arrow-left mr-2" />
                  Kontynuuj zakupy
                </NuxtLink>
              </div>
            </div>
          </div>

          <div class="lg:w-1/3 flex flex-col">
            <!-- Metody dostawy -->
            <DeliveryChecked @delivery="setDeliveryMethod" />

            <!-- Order Summary Sidebar -->
            <div class="z-0">
              <div class="bg-white rounded-lg shadow-md overflow-hidden sticky top-24">
                <div class="p-6 border-b border-gray-200">
                  <h2 class="text-xl font-medium text-gray-800">
                    Podsumowanie koszyka
                  </h2>
                </div>

                <div class="p-6 space-y-4">
                  <OrderSummary :total-items="totalItems" :subtotal="subtotal" :total="total"/>
                  <!-- Checkout Button -->
                  <button :disabled="cartItems.length === 0"
                    class="w-full bg-blue-900 text-white py-4 rounded-lg hover:bg-blue-800 transition font-medium text-lg !rounded-button whitespace-nowrap cursor-pointer disabled:bg-gray-300 disabled:cursor-not-allowed"
                    @click="proceedToCheckout">
                    <i class="fas fa-credit-card mr-2" />
                    Przejdź do płatności
                  </button>

                  <!-- Payment Methods -->
                  <div class="pt-4 border-t border-gray-200">
                    <p class="text-sm text-gray-600 mb-3">Akceptujemy:</p>
                    <div class="flex space-x-3">
                      <i class="fab fa-cc-visa text-2xl text-gray-400" />
                      <i class="fab fa-cc-mastercard text-2xl text-gray-400" />
                      <i class="fab fa-cc-amex text-2xl text-gray-400" />
                      <i class="fab fa-cc-paypal text-2xl text-gray-400" />
                    </div>
                  </div>

                  <!-- Security Notice -->
                  <div class="bg-green-50 p-3 rounded-md border border-green-100">
                    <div class="flex items-center">
                      <i class="fas fa-shield-alt text-green-600 mr-2" />
                      <span class="text-sm text-green-800">Bezpieczne płatności SSL</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


    </section>
    <!-- Recommended Products -->
    <section v-if="cartItems.length > 0" class="py-12 bg-gray-50">
      <ProductsContainer :kategory-name="'Polecane produkty'" :products="recommendedProducts" />
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useCartStore } from "@/stores/cart";
import { useUserStore } from "@/stores/user";
import { useProductStore } from "@/stores/product";
import { useOrderStore } from "@/stores/order";
import useHeadCart
 from "~/composables/useHead/useHeadCart";
import { useRouter } from "#vue-router";

import placeholder from "@/assets/img/placeholder.svg";

const FREE_PRICE = 300;

// Инициализация сторов
const cartStore = useCartStore();
const userStore = useUserStore();
const productStore = useProductStore();
const orderStore = useOrderStore();

const router = useRouter();

useHeadCart();
const selectedDeliveryMethod = ref(null);

// Маппинг данных корзины для шаблона
const cartItems = computed(() => {
  return cartStore.items.map((item) => ({
    itemId: item.itemId,
    name: item.name,
    brand: item.brand || "Brak marki", // Заглушка, так как brand отсутствует в cartStore.items
    quantity: item.quantity,
    price: item.price,
    picUrl: item.picUrl,
  }));
});

// Вычисление totalItems, subtotal, total
const totalItems = computed(() => cartStore.totalItems);

const subtotal = computed(() =>
  cartStore.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
);

const total = computed(() => {
  const rawTotal = subtotal.value >= FREE_PRICE 
    ? subtotal.value 
    : subtotal.value + orderStore.deliveryInfo.deliveryCost;

  return Number(rawTotal.toFixed(2));
});


// Заглушка для recommendedProducts (может быть заменена реальными данными)
const recommendedProducts = computed(() => {
  return productStore.products.slice(0, 4);
});

// Increment product quantity
const incrementQuantity = async (index) => {
  const item = cartItems.value[index];
  const success = await cartStore.incrementQuantity(item.itemId);
  if (!success) {
    alert(cartStore.error || "Błąd podczas aktualizacji ilości");
  }
};

//Decrement cart quantity
const decrementQuantity = async (index) => {
  const item = cartItems.value[index];

  if (item.quantity <= 1) {
    removeFromCart(index);
    return;
  }
  const success = await cartStore.decrementQuantity(item.itemId)
  if (!success) {
    alert(cartStore.error || "Błąd podczas aktualizacji ilości");
  }
};

//Remove product from cart by product itemId
const removeFromCart = async (index) => {
  const item = cartItems.value[index];
  const confirmed = window.confirm(
    `Czy na pewno chcesz usunąć ${item.name} z koszyka?`
  );
  if (!confirmed) return;
  const success = await cartStore.removeFromCart(item.itemId);
  if (success) {
    alert("Produkt usunięty z koszyka");
    
    if (totalItems.value === 0) {
      orderStore.clearOrder();
    }
  } else {
    alert(cartStore.error || "Błąd podczas usuwania produktu");
  }
};

// Функция для установки метода доставки и его цены
const setDeliveryMethod = (cost, name) => {
  selectedDeliveryMethod.value = name;
};

//Обработка нажатия на кнопку "Przejdz do platnosci"
const proceedToCheckout = () => {
  if (cartItems.value.length === 0) return;

  if (selectedDeliveryMethod.value === 'inpost' && (!orderStore.inpostDetails || !orderStore.inpostDetails.name || !orderStore.inpostDetails.address_details) ) {
    alert("Wybież punkt dostawy!");
    return;
  }

  const { setCartItems, setTotalAmount } = orderStore;
  setTotalAmount(total.value);
  setCartItems(cartItems.value);

  router.push("/order"); // Предполагаемый путь для страницы оплаты
};

// Загрузка корзины при монтировании
onMounted(() => {
  //Проверяю на наличие пользователя
  if (userStore.user) {
    cartStore.fetchCart();
  } else {
    cartStore.items = [];
    cartStore.totalItems = 0;
    orderStore.clearOrder();
  }
  if(!cartStore.items.length) {
    orderStore.clearOrder();
  }
  if (orderStore.deliveryInfo.deliveryMethod) {
    selectedDeliveryMethod.value = orderStore.deliveryInfo.deliveryMethod;
  }
});
</script>
