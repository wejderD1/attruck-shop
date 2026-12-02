<!-- The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work. -->
<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Category Banner -->
    <CategoryBaner title-text="Podsumowanie zakupów"
      desc="Uzupełnij swoje dane. Po zakończeniu zostaniesz przekierowany na stronę płatności." />

    <!-- Checkout Container -->
    <div class="container mx-auto px-4 py-8 min-h-[1024px]">

      <!-- Checkout Content -->
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Left Column - Forms -->
        <div class="lg:w-2/3">


          <!-- Shipping Information -->
          <div class="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 class="text-xl font-medium text-gray-800 mb-4 uppercase">Informacje o dostawie</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="md:col-span-2">
                <label class="block text-gray-700 text-sm font-medium mb-2" for="fullName">Imię i nazwisko <span
                    class="text-red-500">*</span></label>
                <input type="text" id="fullName" v-model="shippingInfo.fullName"
                  class="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  :class="{ 'border-red-500': errors.fullName }">
                <p v-if="errors.fullName" class="text-red-500 text-xs mt-1">{{ errors.fullName }}</p>
              </div>
              <div class="md:col-span-2">
                <label class="block text-gray-700 text-sm font-medium mb-2" for="street">Ulica <span
                    class="text-red-500">*</span></label>
                <input type="text" id="street" v-model="shippingInfo.street"
                  class="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  :class="{ 'border-red-500': errors.street }">
                <p v-if="errors.street" class="text-red-500 text-xs mt-1">{{ errors.street }}</p>
              </div>
              <div class="md:col-span-2">
                <label class="block text-gray-700 text-sm font-medium mb-2" for="apt">Mieszkanie, lokal itp.
                  (opcjonalnie)</label>
                <input type="text" id="apt" v-model="shippingInfo.apt"
                  class="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm">
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-medium mb-2" for="city">Miasto <span
                    class="text-red-500">*</span></label>
                <input type="text" id="city" v-model="shippingInfo.city"
                  class="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  :class="{ 'border-red-500': errors.city }">
                <p v-if="errors.city" class="text-red-500 text-xs mt-1">{{ errors.city }}</p>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-medium mb-2" for="state">Województwo <span
                    class="text-red-500">*</span></label>
                <div class="relative">
                  <div
                    class="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm appearance-none cursor-pointer"
                    :class="{ 'border-red-500': errors.state }" @click="toggleStateDropdown">
                    {{ shippingInfo.state || 'Wybierz województwo' }}
                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                      <i class="fas fa-chevron-down" />
                    </div>
                  </div>
                  <div v-if="showStateDropdown"
                    class="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 max-h-40 overflow-y-auto">
                    <div v-for="state in states" :key="state" class="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                      @click="selectState(state)">
                      {{ state }}
                    </div>
                  </div>
                </div>
                <p v-if="errors.state" class="text-red-500 text-xs mt-1">{{ errors.state }}</p>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-medium mb-2" for="code">Kod pocztowy <span
                    class="text-red-500">*</span></label>
                <input type="text" id="code" v-model="shippingInfo.code"
                  class="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  :class="{ 'border-red-500': errors.code }">
                <p v-if="errors.code" class="text-red-500 text-xs mt-1">{{ errors.code }}</p>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-medium mb-2" for="phone">Numer telefonu <span
                    class="text-red-500">*</span></label>
                <input type="tel" id="phone" v-model="shippingInfo.phone"
                  class="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  :class="{ 'border-red-500': errors.phone }">
                <p v-if="errors.phone" class="text-red-500 text-xs mt-1">{{ errors.phone }}</p>
              </div>
              <div class="md:col-span-2">
                <label class="block text-gray-700 text-sm font-medium mb-2" for="email">Adres e-mail <span
                    class="text-red-500">*</span></label>
                <input type="email" id="email" v-model="shippingInfo.email"
                  class="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  :class="{ 'border-red-500': errors.email }">
                <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ errors.email }}</p>
              </div>
            </div>
            <div class="mt-4">
              <!-- <label class="flex items-center">
                <input type="checkbox" v-model="shippingInfo.saveAddress"
                  class="h-4 w-4 text-blue-900 focus:ring-blue-500 border-gray-300 rounded">
                <span class="ml-2 text-sm text-gray-700">Zapisz ten adress na przyszłe zakupy</span>
              </label> -->
            </div>
          </div>



          <!-- Payment Method -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-xl font-medium text-gray-800">Metoda płatności</h2>
              <div class="flex items-center text-gray-600 text-sm">
                <i class="fas fa-lock mr-2" /> Bezpieczna płatność
              </div>
            </div>
            <div class="mb-6">
              <div class="flex flex-wrap gap-4 mb-4">
                <div class="border rounded-md p-3 cursor-pointer flex items-center justify-center min-w-[100px]"
                  :class="{ 'border-blue-900 bg-blue-50': paymentMethod === 'cod', 'border-gray-200 hover:border-blue-900': paymentMethod !== 'cod' }"
                  @click="selectCodPayment">
                  <div class="flex flex-col items-center">
                    <i class="fas fa-hand-holding-usd text-yellow-600 text-2xl mb-1" />
                    <span class="text-sm text-gray-800">Opłata przy odbiorze</span>
                  </div>
                </div>
                <div class="border rounded-md p-3 cursor-pointer flex items-center justify-center min-w-[100px]"
                  :class="{ 'border-blue-900 bg-blue-50': paymentMethod === 'p24', 'border-gray-200 hover:border-blue-900': paymentMethod !== 'p24' }"
                  @click="paymentMethod = 'p24'">
                  <div class="flex flex-col items-center">
                    <i class="fas fa-university text-green-600 text-2xl mb-1" />
                    <span class="text-sm text-gray-800">Przelewy24</span>
                  </div>
                </div>
                <div class="border rounded-md p-3 cursor-pointer flex items-center justify-center min-w-[100px]"
                  :class="{ 'border-blue-900 bg-blue-50': paymentMethod === 'blik', 'border-gray-200 hover:border-blue-900': paymentMethod !== 'blik' }"
                  @click="paymentMethod = 'blik'">
                  <div class="flex flex-col items-center">
                    <i class="fas fa-mobile-alt text-blue-600 text-2xl mb-1" />
                    <span class="text-sm text-gray-800">BLIK</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Opłata przy odbiorze Info -->
            <div v-if="paymentMethod === 'cod'" class="bg-yellow-50 p-4 rounded-md border border-yellow-100">
              <div class="flex items-start">
                <i class="fas fa-info-circle text-yellow-600 mt-1 mr-3" />
                <div>
                  <p class="text-yellow-700 text-sm">
                    Zapłać gotówką kurierowi lub przy odbiorze w punkcie. Płatność zostanie dokonana po otrzymaniu
                    zamówienia.
                  </p>
                </div>
              </div>
            </div>
            <!-- Przelewy24 Info -->
            <div v-if="paymentMethod === 'p24'" class="bg-green-50 p-4 rounded-md border border-green-100">
              <div class="flex items-start">
                <i class="fas fa-info-circle text-green-600 mt-1 mr-3" />
                <div>
                  <p class="text-green-700 text-sm">Zostaniesz przekierowany do Przelewy24, aby dokończyć płatność po
                    przejrzeniu zamówienia.</p>
                </div>
              </div>
            </div>

            <!-- BLIK Info -->
            <div v-if="paymentMethod === 'blik'" class="bg-blue-50 p-4 rounded-md border border-blue-100">
              <div class="flex items-start">
                <i class="fas fa-info-circle text-blue-600 mt-1 mr-3" />
                <div>
                  <p class="text-blue-700 text-sm">Po złożeniu zamówienia otrzymasz instrukcje dotyczące płatności BLIK.
                  </p>
                </div>
              </div>
            </div>
            <div v-if="errors.paymentMethod" class="mt-2">
              <p class="text-red-500 text-sm">{{ errors.paymentMethod }}</p>
            </div>
          </div>
        </div>

        <!-- Right Column - Order Summary -->
        <div class="lg:w-1/3">
          <div class="bg-white rounded-lg shadow-md p-6 sticky top-[76px]">
            <h2 class="text-xl font-medium text-gray-800 mb-4 uppercase">Twoje zamówienie</h2>
            <!-- Product -->
            <div class="border-b border-gray-200 pb-4 mb-4">
              <div class="flex flex-col ">
                <div v-for="(item, index) in orderStore.cartItems" :key="index"
                  class="flex items-center border border-gray-200 p-3">
                  <div class="ml-4 flex-1">
                    <h3 class="text-gray-800 font-medium">{{ item.name }}</h3>
                    <p class="text-gray-600 text-sm">Ilość: {{ item.quantity }}</p>
                    <p class="text-gray-800 font-medium mt-1">
                      {{ item.price }} zł
                      <i class="fa-solid fa-xmark" />
                      {{ item.quantity }}
                    </p>
                  </div>
                  <div>
                    <p class="text-gray-800 font-medium mt-1">{{ (item.price * item.quantity).toFixed(2) }} zł</p>
                  </div>
                </div>

              </div>
            </div>

            <!-- Delivery method -->
            <DeliveryChecked />

            <!-- Order Summary Sidebar -->
            <div class="z-0">
              <div class="bg-white rounded-lg shadow-md overflow-hidden sticky top-24">
                <div class="p-6 border-b border-gray-200">
                  <h2 class="text-xl font-medium text-gray-800 mb-4 uppercase">
                    Podsumowanie koszyka
                  </h2>
                </div>

                <div class="p-6 space-y-4">
                  <OrderSummary :total-items="totalItems" :subtotal="subtotal" :total="total" />
                </div>
              </div>
            </div>

            <div class="my-4">
              <label class="flex items-center">
                <input type="checkbox" v-model="isConfirmation"
                  class="h-4 w-4 text-blue-900 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                  :class="{ 'border-red-500': errors.confirmRegulation }">
                <span class="ml-2 text-sm text-gray-700">Przeczytałem/am i akceptuję regulamin *</span>
              </label>
              <div v-if="errors.confirmRegulation" class="mt-2">
                <p class="text-red-500 text-sm">{{ errors.confirmRegulation }}</p>
              </div>
            </div>
            <!-- Terms -->
            <div class="mb-6 text-center text-xs text-gray-600">
              Składając zamówienie, zgadzasz się z naszymi
              <a href="/regulamin" class="text-blue-900 hover:underline cursor-pointer">Regulamin sklepu</a>.
              <a href="/polityka-prywatnosci" class="text-blue-900 hover:underline cursor-pointer">Polityka
                prywatności</a> i
            </div>
            <!-- Place Order Button -->
            <button
              class="w-full bg-blue-900 text-white py-3 rounded-md hover:bg-blue-800 transition cursor-pointer !rounded-button whitespace-nowrap"
              :disabled="isProcessing" @click="placeOrder">
              <span v-if="isProcessing">
                <i class="fas fa-spinner fa-spin mr-2" /> Przetwarzanie...
              </span>
              <span v-else>
                <i class="fas fa-lock mr-2" /> Złóż zamówienie
              </span>
            </button>

            <!-- Payment Icons -->
            <div class="mt-4 flex justify-center space-x-3">
              <i class="fab fa-cc-visa text-2xl text-gray-600" />
              <i class="fab fa-cc-mastercard text-2xl text-gray-600" />
              <i class="fab fa-cc-discover text-2xl text-gray-600" />
              <i class="fas fa-university text-2xl text-gray-600" />
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="js" setup>
import { ref, computed, watch } from 'vue';
import { useOrderStore } from '@/stores/order';
import { useUserStore } from '@/stores/user';
import { useCartStore } from '#imports';
import useHeadOrder from '~/composables/useHead/useHeadOrder';

useHeadOrder();
const FREE_PRICE = 300;

const userStore = useUserStore();
const orderStore = useOrderStore();
const cartStore = useCartStore();
const isConfirmation = ref(false);

// Payment method
const paymentMethod = ref(null);

const { imieNazwisko, adress = {}, email } = userStore.user;

// Вычисление totalItems, subtotal, total
const totalItems = computed(() => cartStore.totalItems);

const subtotal = computed(() =>
  cartStore.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
);

const total = computed(() =>
  subtotal.value >= FREE_PRICE ? subtotal.value : subtotal.value + orderStore.deliveryInfo.deliveryCost
);

// Shipping information
const shippingInfo = ref({
  fullName: imieNazwisko,
  street: adress?.street || "",
  apt: adress?.apt || "",
  city: adress?.city || "",
  state: adress?.voivodeship || "",
  code: adress?.postalCode || "",
  phone: '',
  email: email,
  saveAddress: false,
  shippingMethod: orderStore.deliveryInfo?.deliveryMethod || '',
  deliveryCost: orderStore.deliveryInfo?.deliveryCost,
  deliveryDesc: orderStore?.inpostDetails,
});


// States list for Poland
const states = [
  'Dolnośląskie', 'Kujawsko-pomorskie', 'Lubelskie', 'Lubuskie', 'Łódzkie',
  'Małopolskie', 'Mazowieckie', 'Opolskie', 'Podkarpackie', 'Podlaskie',
  'Pomorskie', 'Śląskie', 'Świętokrzyskie', 'Warmińsko-mazurskie', 'Wielkopolskie',
  'Zachodniopomorskie'
];
const showStateDropdown = ref(false);

const toggleStateDropdown = () => {
  showStateDropdown.value = !showStateDropdown.value;
};

const selectState = (state) => {
  shippingInfo.value.state = state;
  showStateDropdown.value = false;
  errors.value.state = '';
};


// Form validation
const errors = ref({
  fullName: '',
  street: '',
  city: '',
  apt: '',
  state: '',
  code: '',
  phone: '',
  email: '',
  shippingMethod: '',
  paymentMethod: '',
  confirmRegulation: ''
});

const errorsClear = () => {
  errors.value = {
    fullName: '',
    street: '',
    city: '',
    apt: '',
    state: '',
    code: '',
    phone: '',
    email: '',
    shippingMethod: '',
    paymentMethod: '',
    confirmRegulation: ''
  };
}

// Order processing
const isProcessing = ref(false);

const validateForm = () => {
  let isValid = true;
  // Reset errors
  errorsClear();

  // Validate shipping info
  if (!shippingInfo.value.fullName) {
    errors.value.fullName = 'Imię i nazwisko jest wymagane';
    console.log(errors.value);

    isValid = false;
  }
  if (!shippingInfo.value.street) {
    errors.value.street = 'Adres jest wymagany';
    isValid = false;
  }
  if (!shippingInfo.value.city) {
    errors.value.city = 'Miasto jest wymagane';
    isValid = false;
  }
  if (!shippingInfo.value.state) {
    errors.value.state = 'Województwo jest wymagane';
    isValid = false;
  }
  if (!shippingInfo.value.code) {
    errors.value.code = 'Kod pocztowy jest wymagany';
    isValid = false;
  } else if (!/^\d{2}-\d{3}$/.test(shippingInfo.value.code)) {
    errors.value.code = 'Proszę podać prawidłowy kod pocztowy (XX-XXX)';
    isValid = false;
  }
  if (!shippingInfo.value.phone) {
    errors.value.phone = 'Numer telefonu jest wymagany';
    isValid = false;
  } else if (!/^\+?[48]?[\s\-]?\d{3}[\s\-]?\d{3}[\s\-]?\d{3}$/.test(shippingInfo.value.phone)) {
    errors.value.phone = 'Proszę podać prawidłowy numer telefonu';
    isValid = false;
  }
  if (!shippingInfo.value.email) {
    errors.value.email = 'Adres e-mail jest wymagany';
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shippingInfo.value.email)) {
    errors.value.email = 'Proszę podać prawidłowy adress e-mail';
    isValid = false;
  }
  if (!shippingInfo.value.shippingMethod) {
    errors.value.shippingMethod = 'Proszę wybrać metodę dostawy';
    isValid = false;
    if (!orderStore.inpostDetails || !orderStore.inpostDetails.name || !orderStore.inpostDetails.address_details) {
      alert("Wybież punkt dostawy!");
      isValid = false
    }
  }

  if (!isConfirmation.value) {
    errors.value.confirmRegulation = 'Proszę przeczytać i zaakceptować regulamin, aby kontynuować składanie zamówienia.';
    isValid = false;
  }

  if (!paymentMethod.value) {
    errors.value.paymentMethod = 'Wybierz jedną z metod płatności'
    isValid = false;
  }

  if (orderStore.deliveryInfo.deliveryMethod === 'inpost' && (!orderStore.inpostDetails || !orderStore.inpostDetails.name || !orderStore.inpostDetails.address_details)) {
    alert("Wybież punkt dostawy!");
    isValid = false;
  }
  return isValid;
};

const selectCodPayment = () => {
  paymentMethod.value = "cod";
  orderStore.setDeliveryMethod('pickup');
  shippingInfo.value.shippingMethod = 'pickup';
}

watch(paymentMethod, (newVal) => {
  orderStore.setPaymentMethod(newVal);
});

watch(
  () => [orderStore.deliveryInfo.deliveryMethod, orderStore.deliveryInfo.deliveryCost, orderStore.inpostDetails],
  ([newMethod, newCost, newDetails]) => {

    shippingInfo.value.shippingMethod = newMethod || '';
    shippingInfo.value.deliveryCost = newCost || 0;
    shippingInfo.value.deliveryDesc = newDetails ? orderStore.inpostDetails : null;
  },
  { immediate: true }
);

//Создание заказа
const placeOrder = async () => {
  if (!validateForm()) {
    // Scroll to the first error
    const firstErrorElement = document.querySelector('.border-red-500');
    if (firstErrorElement) {
      firstErrorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  // Process order
  isProcessing.value = true;

  try {
    orderStore.setShippingInfo(shippingInfo.value);

    const response = await $fetch('/api/orders/create',
      {
        baseURL: useRuntimeConfig().public.apiBase,
        method: "POST",
        body: JSON.stringify({
          items: orderStore.cartItems,
          totalAmount: total.value.toFixed(2),
          shippingInfo: shippingInfo.value,
          paymentMethod: paymentMethod.value,
        }),
        credentials: "include"
      });

    // Order created successfully
    const data = await response;
    console.log("data ---   ", data);
    

    // Redirect to payment gateway
    const { order } = data;

    // ✅ Если оплата при odbiorze, сразу перенаправляем на страницу подтверждения
    if (paymentMethod.value === 'cod') {
      orderStore.clearOrder();
      window.location.href = `/order/success?order=${order._id.toString()}`;
      return;
    }

    // Create payment
    const paymentResponse = await $fetch('/api/payments/create', {
      baseURL: useRuntimeConfig().public.apiBase,
      method: 'POST',
      body: { orderId: order._id },
      credentials: "include"
    });

    if (paymentResponse) {
      const paymentData = await paymentResponse;
      const { redirectUrl } = paymentData;

      // Redirect to payment gateway
      window.location.href = redirectUrl; //Отправка пользователя на страницу оплат przelewy24
      orderStore.clearOrder();

    } else {
      // Handle error
      console.error('Error creating order:', response.message);
      alert('Błąd podczas tworzenia zamówienia');
    }
  } catch (error) {
    console.error('Error creating order:', error);
    alert('Błąd podczas tworzenia zamówienia');
  } finally {
    isProcessing.value = false;
  }
};

</script>
<style scoped>
/* Remove number input arrows */
input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
}

@keyframes slide-up {
  from {
    transform: translateY(50px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.animate-slide-up {
  animation: slide-up 0.3s ease-out forwards;
}
</style>