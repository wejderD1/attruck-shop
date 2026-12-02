<template>
  <div>
    <div v-if="pending" class="flex items-center justify-center h-screen">
      <span class="text-xl font-medium animate-pulse">Ładowanie danych...</span>
    </div>
    <!-- Confirmation Content -->
    <div v-if="isSuccess || !pending" class="max-w-4xl mx-auto my-10"> <!-- Success Icon and Message -->
      <div class="text-center mb-12">
        <div class="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"> <i
            class="fas fa-check text-5xl text-green-600" /> </div>
        <h2 class="text-4xl font-medium text-gray-800 mb-4">Dziękujemy za zakupy!</h2>
        <div class="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
          <p class="text-gray-600 mb-2">Numer zamówienia:</p>
          <p class="text-2xl font-bold text-blue-900 mb-4">#ZAM-{{ orderId }}</p>
          <p class="text-gray-600">Data zakupu: {{ formatDate(order?.createdAt) }}</p>
        </div>
      </div> <!-- Order Details -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12"> <!-- Delivery Address -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4"> <i
                class="fas fa-map-marker-alt text-blue-900 text-xl" /> </div>
            <h3 class="text-lg font-medium text-gray-800">Dane kupującego</h3>
          </div>
          <div class="text-gray-600 space-y-1">
            <p class="font-medium text-gray-800">{{ order?.shippingInfo?.fullName }}</p>
            <p>{{ order?.shippingInfo?.street }}</p>
            <p>{{ order?.shippingInfo?.code }} {{ order?.shippingInfo?.city }}</p>
            <p>{{ order?.shippingInfo?.state }}</p>
            <p>telefon: {{ order?.shippingInfo?.phone }}</p>
            <p>e-mail: {{ order?.shippingInfo?.email }}</p>
          </div>
        </div> <!-- Delivery Method -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4"> <i
                class="fas fa-truck text-blue-900 text-xl" /> </div>
            <h3 class="text-lg font-medium text-gray-800">Metoda dostawy</h3>
          </div>
          <div class="text-gray-600 space-y-1">
            <p class="font-medium text-gray-800">{{ deliveryMethod }}</p>
            <p>3-5 dni roboczych</p>
            <p v-if="order?.shippingInfo.deliveryCost === 0" class="text-green-600 font-medium"> <i
                class="fas fa-gift mr-1" />GRATIS </p>
            <p class="text-sm">Przewidywana dostawa: {{ formatDeliveryDate() }}</p>
          </div>
          <div v-if="order?.shippingInfo?.deliveryDesc" class="flex flex-col justify-between items-center"> <span
              class="text-gray-600">Numer
              paczkomatu: {{ order?.shippingInfo?.deliveryDesc?.name }} </span>
            <span class="text-gray-800">
              Adres: {{ order?.shippingInfo?.deliveryDesc?.address_details?.post_code }},
              {{ order?.shippingInfo?.deliveryDesc?.address_details?.city }},
              {{ order?.shippingInfo?.deliveryDesc?.address_details?.street }}
              {{ order?.shippingInfo?.deliveryDesc?.address_details?.building_number }} </span>
          </div>
        </div> <!-- Payment Method -->
        <div class="bg-white rounded-lg shadow-md p-6">
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4"> <i
                class="fas fa-credit-card text-blue-900 text-xl" /> </div>
            <h3 class="text-lg font-medium text-gray-800">Metoda płatności</h3>
          </div>
          <div class="text-gray-600 space-y-1">
            <p class="font-medium text-gray-800 uppercase">{{ paymentMethod }}</p>
          </div>
        </div>
      </div> <!-- Order Summary -->
      <div class="bg-white rounded-lg shadow-md p-8 mb-12">
        <h3 class="text-xl font-medium text-gray-800 mb-6">Zamówienie</h3> <!-- Product Item -->
        <div v-for="(item, index) in order?.items || []" :key="index"
          class="flex items-center gap-6 mb-8 pb-6 border-b border-gray-200">
          <!-- <div class="w-24 h-24 rounded-lg overflow-hidden"> <img src="https://readdy.ai/api/search-image?query=High%20quality%20ceramic%20brake%20pads%20set%20for%20cars%20arranged%20professionally%20on%20a%20clean%20blue%20gradient%20background%2C%20product%20photography%20with%20soft%20lighting%2C%20automotive%20parts%20looking%20premium%20and%20well-engineered%2C%20detailed%20texture%20of%20brake%20pads&width=200&height=200&seq=101&orientation=squarish" alt="Klocki hamulcowe" class="w-full h-full object-cover object-top"> </div> -->
          <div class="flex-1">
            <h4 class="text-lg font-medium text-gray-800 mb-2">{{ item.name }}</h4>
            <p class="text-gray-600 mb-1">Numer: {{ item.itemId }}</p>
            <p class="text-gray-600">Ilość: {{ item.quantity }}</p>
          </div>
          <div class="text-right">
            <p class="text-xl font-bold text-gray-800">{{ (item.price * item.quantity).toFixed(2) }} {{ item.currency }}
            </p>
          </div>
        </div> <!-- Cost Breakdown -->
        <div class="space-y-4">
          <div class="flex justify-between items-center"> <span class="text-gray-600">Suma częściowa</span> <span
              class="text-gray-800 font-medium">{{ subtotal }}</span> </div>
          <div class="flex justify-between items-center"> <span class="text-gray-600">Koszt dostawy</span> <span
              class="font-medium"
              :class="(order?.shippingInfo?.deliveryCost === 0 || Number(subtotal) > 300) ? 'text-green-600' : 'text-blue-600'">
              {{ (order?.shippingInfo?.deliveryCost === 0 || Number(subtotal) > 300) ? 'GRATIS' :
                order?.shippingInfo?.deliveryCost }} </span> </div>
          <!-- <div class="flex justify-between items-center"> <span class="text-gray-600">Kwota VAT (23%)</span> <span class="text-gray-800 font-medium">82,79 zł</span> </div> -->
          <div class="border-t border-gray-200 pt-4">
            <div class="flex justify-between items-center"> <span class="text-xl font-medium text-gray-800">Suma
                całkowita</span> <span class="text-2xl font-bold text-blue-900">{{ order?.totalAmount }}</span> </div>
          </div>
        </div>
      </div> <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12"> <button
          class="px-8 py-4 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition font-medium !rounded-button whitespace-nowrap cursor-pointer"
          @click="handleRedirect"> <i class="fas fa-shopping-cart mr-2" /> Kontynuuj zakupy </button>
        <!-- <button @click="goToOrderStatus">Проверить статус заказа</button> --> </div>
      <!-- Additional Information -->
      <div class="bg-blue-50 rounded-lg p-6 text-center">
        <div class="flex items-center justify-center mb-4"> <i class="fas fa-envelope text-blue-900 text-2xl mr-3" />
          <h4 class="text-lg font-medium text-gray-800">Potwierdzenie wysłane</h4>
        </div>
        <p class="text-gray-600"> Wysłaliśmy szczegółowe potwierdzenie zamówienia na adres e-mail: <span
            class="font-medium text-gray-800">{{ order?.shippingInfo.email }}</span> </p>
        <p class="text-sm text-gray-500 mt-2"> Jeśli nie otrzymałeś wiadomości, sprawdź folder spam lub skontaktuj się z
          naszym działem obsługi klienta. </p>
      </div>
    </div> <!-- ERROR block -->
    <div v-if="!pending && !isSuccess"> <!-- Error Icon and Message -->
      <div class="text-center mb-12">
        <div class="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6"> <i
            class="fas fa-check text-5xl text-red-600" /> </div>
        <h2 class="text-4xl font-medium text-gray-800 mb-4">Coś poszlo nie tak! Sprobuj ponownie</h2>
        <div class="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto mb-10">
          <p class="text-gray-600 mb-2">Numer zamówienia:</p>
          <p class="text-2xl font-bold text-blue-900 mb-4">#ZAM-{{ orderId }}</p>
          <p class="text-gray-600">Data zakupu: {{ formatDate(order?.createdAt) }}</p>
        </div> <!-- Additional Information -->
        <div class="bg-blue-50 rounded-lg p-6 text-center">
          <div class="flex items-center justify-center mb-4"> <i class="fas fa-info text-blue-900 text-2xl mr-3" />
            <h4 class="text-lg font-medium text-gray-800">Bląd pod czas zakupu</h4>
          </div>
          <p class="text-gray-600"> Prosimy sprobuj jeszcze raz. </p>
          <p class="text-sm text-gray-500 mt-2"> Jeśli będziesz miał problemy, skontaktuj się z naszym działem obsługi
            klienta. </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "#vue-router";
import { useCartStore } from "@/stores/cart";
import useHeadSuccess from "~/composables/useHead/useHeadSuccess";

useHeadSuccess();
const cartStore = useCartStore();

const route = useRoute();
const router = useRouter();

const { order: orderId } = route.query;
const order = ref(null);

const isSuccess = ref(false);
const pending = ref(true); // флаг загрузки

const formatDate = (isoString) => {
  if (!isoString) return "";
  const date = new Date(isoString);
  return `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;
};

// Получаем заказ и определяем статус
const fetchOrder = async () => {
  pending.value = true;

  try {
    const res = await $fetch(`/api/orders/${orderId}`, {
      baseURL: useRuntimeConfig().public.apiBase,
      credentials: "include"
    });

    const data = await res;
    order.value = data;

    // Флаг успеха зависит от статуса заказа
    isSuccess.value = data.status === "confirmed";
  } catch (err) {
    console.error("Fetch order error:", err);
    isSuccess.value = false;
  } finally {
    pending.value = false;
  }
};

const subtotal = computed(() =>
  (order.value?.items || []).reduce(
    (acc, item) => acc + Number(item.price) * Number(item.quantity),
    0
  ).toFixed(2)
);

const deliveryMethod = computed(() => {
  let metod = '';
  switch (order.value?.shippingInfo?.shippingMethod) {
    case 'pickup':
      metod = 'Odbiór osobisty';
      break;
    case 'inpost':
      metod = 'InPost paczkomat';
      break;
    case 'courier':
      metod = 'Dostawa kurierem';
      break;
    default:
      break;
  }

  return metod;
});

const paymentMethod = computed(() => {
  let method = '';
  switch (order.value?.paymentMethod) {
    case 'cod':
      method = "Opłata przy odbiorze";
      break;
    case 'p24':
      method = "Przelewy24";
      break;
    case 'blik':
      method = "BLIK";
      break;
    default:
      break;
  }

  return method;
})

const formatDeliveryDate = () => {
  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(today.getDate() + 2); // +2 дня
  const endDate = new Date(today);
  endDate.setDate(today.getDate() + 4); // +4 дня для диапазона

  const options = { day: "2-digit", month: "long" };
  return `${startDate.toLocaleDateString("pl-PL", options)} - ${endDate.toLocaleDateString("pl-PL", options)}`;
};

const handleRedirect = () => { router.push("/"); }

onMounted(() => {
  fetchOrder();
  cartStore.clearCart();
});
</script>
