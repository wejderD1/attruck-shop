<template>
  <!-- Metody dostawy -->
  <div>
    <div class="bg-white rounded-lg shadow-md overflow-hidden sticky top-24">
      <div class="p-6 border-b border-gray-200">
        <h2 class="text-xl font-medium text-gray-800 mb-4 uppercase">
          Sposób dostawy
        </h2>
      </div>

      <div class="p-6 space-y-4">
        <div class="space-y-3">
          <!-- Darmowa dostawa -->
          <label
            class="flex items-center p-3 border rounded-lg cursor-pointer"
            :class="[
              selectedDeliveryMethod === 'pickup'
                ? 'border-blue-800 bg-blue-50'
                : 'border-gray-200',
              isEmpty
                ? 'opacity-50 cursor-not-allowed pointer-events-none'
                : '',
            ]"
            :disabled="isEmpty"
            @click="setDeliveryMethod('pickup', 0)"
          >
            <input
              v-model="selectedDeliveryMethod"
              type="radio"
              name="delivery"
              class="hidden"
              value="pickup"
              :disabled="isEmpty"
            />
            <div class="flex items-center justify-between w-full">
              <div class="flex items-center">
                <i class="fas fa-store text-xl text-blue-900 mr-3" />
                <div>
                  <p class="font-medium text-gray-800">Odbiór osobisty</p>
                  <p class="text-sm text-gray-600">
                    ul. Portowa 24, 97-500 Radomsko
                  </p>
                </div>
              </div>
              <span class="font-medium text-blue-900">Za darmo</span>
            </div>
          </label>

          <!-- INPOST -->
          <label
            class="flex items-center p-3 border rounded-lg cursor-pointer"
            :class="[
              selectedDeliveryMethod === 'inpost'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200',
              isEmpty || paymentMethod === 'cod'
                ? 'opacity-50 cursor-not-allowed pointer-events-none'
                : '',
            ]"
            :disabled="isEmpty || paymentMethod === 'cod'"
            @click="setDeliveryMethod('inpost', 19.99)"
          >
            <input
              v-model="selectedDeliveryMethod"
              type="radio"
              name="delivery"
              class="hidden"
              value="inpost"
              :disabled="isEmpty || paymentMethod === 'cod'"
            />
            <div class="flex items-center justify-between w-full">
              <div class="flex items-center">
                <i class="fas fa-store text-xl text-blue-900 mr-3" />
                <div>
                  <p class="font-medium text-gray-800">InPost Paczkomaty 24/7</p>
                  <p class="text-sm text-gray-600">
                    Dostawa w ciągu 2-3 dni roboczych
                  </p>
                </div>
              </div>
              <span class="font-medium text-blue-900">19.99</span>
            </div>
          </label>

          <!-- COURIER -->
          <label
            class="flex items-center p-3 border rounded-lg cursor-pointer"
            :class="[
              selectedDeliveryMethod === 'courier'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200',
              isEmpty || paymentMethod === 'cod'
                ? 'opacity-50 cursor-not-allowed pointer-events-none'
                : '',
            ]"
            :disabled="isEmpty || paymentMethod === 'cod'"
            @click="setDeliveryMethod('courier', 21.99)"
          >
            <input
              v-model="selectedDeliveryMethod"
              type="radio"
              name="delivery"
              class="hidden"
              value="courier"
              :disabled="isEmpty || paymentMethod === 'cod'"
            />
            <div class="flex items-center justify-between w-full">
              <div class="flex items-center">
                <i class="fas fa-store text-xl text-blue-900 mr-3" />
                <div>
                  <p class="font-medium text-gray-800">Przesyłka kurierska</p>
                  <p class="text-sm text-gray-600">
                    Dostawa w ciągu 2-3 dni roboczych
                  </p>
                </div>
              </div>
              <span class="font-medium text-blue-900">21.99</span>
            </div>
          </label>

          <!-- <label
            v-for="i in deliveryData"
            :key="i.name"
            class="flex items-center p-3 border rounded-lg cursor-pointer"
            :class="[
              selectedDeliveryMethod === i.name
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200',
              isEmpty
                ? 'opacity-50 cursor-not-allowed pointer-events-none'
                : '',
              paymentMethod === 'cod' && i.name !== 'pickup'
                ? 'opacity-50 cursor-not-allowed pointer-events-none'
                : '',
            ]"
            :disabled="
              isEmpty || (paymentMethod === 'cod' && i.name !== 'pickup')
            "
            @click="setDeliveryMethod(i)"
          >
            <input
              v-model="selectedDeliveryMethod"
              type="radio"
              name="delivery"
              class="hidden"
              :value="i.name"
              :disabled="
                isEmpty || (paymentMethod === 'cod' && i.name !== 'pickup')
              "
            />
            <div class="flex items-center justify-between w-full">
              <div class="flex items-center">
                <i class="fas fa-store text-xl text-blue-900 mr-3" />
                <div>
                  <p class="font-medium text-gray-800">{{ i.title }}</p>
                  <p class="text-sm text-gray-600">{{ i.desc }}</p>
                </div>
              </div>
              <span class="font-medium text-blue-900">{{
                i.cost !== 0 ? i.cost : "Za darmo"
              }}</span>
            </div>
          </label> -->
        </div>
        <BlueButton
          v-if="selectedDeliveryMethod === 'inpost'"
          text="wybież paczkomat"
          @click="openModal"
        />
        <div
          v-if="isInpostPoint && selectedDeliveryMethod === 'inpost'"
          class="flex items-start flex-col p-6 border-t border-b border-gray-200"
        >
          <h2 class="text-xl font-medium text-gray-800">
            {{
              !inpostPointType
                ? "Nie wybrano miejscie dostawy"
                : `Wybrany ${inpostPointType}`
            }}
          </h2>
          <div class="flex items-center justify-between">
            <img :src="inpostIcon" class="w-1/5 p-2" />
            <div class="flex flex-col grow">
              <p class="text-sm text-gray-600">
                Numer {{ inpostPointType }}: {{ inpostPointNumber }}
              </p>
              <p class="text-sm text-gray-600">
                Adress: {{ inpostPointAdress }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- InPost Selected Modal window -->
    <div
      v-if="isOpen"
      class="modal-overlay fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
      @click="closeModal"
    >
      <div class="modal bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden" @click.stop>
        <div
          class="modal-header flex justify-between items-center bg-blue-900 text-white px-5 py-3"
        >
          <h2 class="font-medium">Wybierz paczkomat InPost</h2>
          <button class="cursor-pointer p-1 hover:opacity-80" @click="closeModal">
            <i class="fa-solid fa-xmark" />
          </button>
        </div>
        <div v-if="!hasInpostToken" class="p-5 space-y-3 max-h-[70vh] overflow-y-auto">
          <p class="text-sm text-gray-600 mb-3">
            Tryb offline demo — wybierz przykładowy Paczkomat InPost:
          </p>
          <button
            v-for="point in demoInpostPoints"
            :key="point.name"
            type="button"
            class="w-full text-left p-4 border border-gray-200 rounded-lg hover:border-blue-900 hover:bg-blue-50 transition flex items-center justify-between cursor-pointer"
            @click="handlePointSelection(point)"
          >
            <div>
              <p class="font-semibold text-blue-900">{{ point.name }}</p>
              <p class="text-sm text-gray-700">
                {{ point.address_details.post_code }}, {{ point.address_details.city }}, {{ point.address_details.street }} {{ point.address_details.building_number }}
              </p>
              <p class="text-xs text-gray-500">{{ point.location_description }}</p>
            </div>
            <span class="text-sm text-blue-900 font-medium">Wybierz →</span>
          </button>
        </div>
        <div v-else id="inpost-geowidget" class="modal-content h-[500px]" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRuntimeConfig } from "#imports";
import { useOrderStore } from "@/stores/order";
import { useUserStore } from "@/stores/user";
import { useCartStore } from "@/stores/cart";
import inpostIcon from "@/assets/img/InPost-Paczkomat-logo-kwadrat.svg";

//ДОБАВИТЬ ПРОВЕРКУ НА ПОЛЬЗОВАТЕЛЯ И ПОТОМ ТОЛЬКО ПОКАЗИВАТЬ МЕТОДЫ ДОСТАВКИ
const orderStore = useOrderStore();
const user = useUserStore();
const cartStore = useCartStore();

const config = useRuntimeConfig();
const hasInpostToken = computed(() => Boolean(config.public.inpostApiToken));

const demoInpostPoints = [
  {
    name: "RDM01M",
    location_description: "Przy stacji paliw Orlen / trasa A1",
    address_details: { post_code: "97-500", city: "Radomsko", street: "ul. Krakowska", building_number: "112" },
  },
  {
    name: "WAW24A",
    location_description: "Centrum Handlowe Janki",
    address_details: { post_code: "05-090", city: "Warszawa / Janki", street: "ul. Mszczonowska", building_number: "3" },
  },
  {
    name: "KRK15M",
    location_description: "Węzeł autostradowy A4",
    address_details: { post_code: "30-415", city: "Kraków", street: "ul. Wadowicka", building_number: "8" },
  },
  {
    name: "POZ09N",
    location_description: "Terminal Logistyczny",
    address_details: { post_code: "61-005", city: "Poznań", street: "ul. Warszawska", building_number: "210" },
  },
];

const deliveryData = [
  {
    name: "pickup",
    title: "Odbiór osobisty",
    cost: 0,
    desc: "ul. Portowa 24, 97-500 Radomsko",
  },
  {
    name: "inpost",
    title: "InPost Paczkomaty 24/7",
    cost: 19.99,
    desc: "Dostawa w ciągu 2-3 dni roboczych",
  },
  {
    name: "courier",
    title: "Przesyłka kurierska",
    cost: 21.99,
    desc: "Dostawa w ciągu 2-3 dni roboczych",
  },
];

const isOpen = ref(false);
const isInpostPoint = ref(false);
const inpostPointType = ref(null);
const inpostPointNumber = ref(null);
const inpostPointAdress = ref(null);
const selectedDeliveryMethod = ref("");

const emit = defineEmits(["delivery"]);

const isEmpty = ref(false);

const paymentMethod = computed(() => orderStore.paymentMethod); // если store хранит

watch(
  () => orderStore.deliveryInfo,
  (newVal) => (selectedDeliveryMethod.value = newVal.deliveryMethod),
  { deep: true }
);

watch(
  () => cartStore.items,
  (newVal) => {
    isEmpty.value = !newVal.length ? true : false;
  },
  { immediate: true }
);

// Функция для установки метода доставки и его цены
const setDeliveryMethod = (name, cost) => {
  selectedDeliveryMethod.value = name;
  orderStore.setDeliveryMethod(name);
  orderStore.setDeliveryCost(cost);
  emit("delivery", cost, name);
};

// Функция, вызываемая при выборе точки
const handlePointSelection = (data) => {
  if (!data || !data.name || !data.address_details) {
    return;
  }

  orderStore.setInpostDetails(data);

  const { name, address_details, location_description_1 } =
    orderStore.inpostDetails;

  isInpostPoint.value = true;
  inpostPointType.value = !location_description_1 ? "Paczkomat" : "PaczkoPunkt";
  inpostPointNumber.value = name;
  const { post_code, city, street, building_number } = address_details;
  inpostPointAdress.value = `${post_code}, ${city}, ${street} ${building_number}`;
  closeModal();
};

// Функция для инициализации виджета
const initializeInPostGeowidget = () => {
  const token = config.public.inpostApiToken;

  const language = "pl"; // Язык интерфейса
  const widgetConfig = "parcelCollect"; // Конфигурация виджета

  const script = document.createElement("script");
  script.src = "https://geowidget.inpost.pl/inpost-geowidget.js";
  script.defer = true;

  script.onload = () => {
    const geowidget = document.createElement("inpost-geowidget");
    geowidget.setAttribute("token", token);
    geowidget.setAttribute("language", language);
    geowidget.setAttribute("config", widgetConfig);
    geowidget.setAttribute("onpoint", "handlePointSelection");

    document.getElementById("inpost-geowidget").appendChild(geowidget);
  };

  window.handlePointSelection = handlePointSelection;
  document.head.appendChild(script);
};

//Open & close modal window inPost
const openModal = () => {
  isOpen.value = true;
  if (hasInpostToken.value) {
    initializeInPostGeowidget();
  }
};

const closeModal = () => {
  isOpen.value = false;
};

// Инициализация виджета при монтировании компонента
onMounted(() => {
  if (isOpen.value) {
    initializeInPostGeowidget();
  }

  if (orderStore.deliveryInfo.deliveryMethod || user)
    selectedDeliveryMethod.value = orderStore.deliveryInfo.deliveryMethod;
  if (selectedDeliveryMethod.value === "inpost") isInpostPoint.value = true;

  if (!orderStore.inpostDetails) return;
  handlePointSelection(orderStore.inpostDetails);
});
</script>

<style lang="scss" scoped></style>
