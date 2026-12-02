<template>
  <div class="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full mx-4 animate-slide-up">
    <div class="text-center mb-8">
      <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <i class="fas fa-check text-4xl text-green-600" />
      </div>
      <h2 class="text-3xl font-medium text-gray-800 mb-2">Dziękujemy za zakupy!</h2>
      <p class="text-gray-600">Twoje zamówienie zostało przyjęte do realizacji</p>
    </div>

    <div class="bg-gray-50 rounded-lg p-6 mb-6">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-medium text-gray-800">Numer zamówienia: #{{ orderNumber }}</h3>
        <span class="text-sm text-gray-500">{{ new Date().toLocaleDateString('pl-PL', {
          day: '2-digit', month:
            '2-digit', year: 'numeric'
        }) }}</span>
      </div>

      <div class="space-y-4">
        <div class="flex items-start gap-4">
          <i class="fas fa-map-marker-alt text-blue-900 mt-1" />
          <div>
            <h4 class="font-medium text-gray-800 mb-1">Adres dostawy</h4>
            <p class="text-gray-600">
              {{ shippingInfo.fullName }}<br>
              {{ shippingInfo.street }}{{ shippingInfo.apt ? ', ' + shippingInfo.apt : '' }}<br>
              {{ shippingInfo.zip }} {{ shippingInfo.city }}<br>
              {{ shippingInfo.state }}<br>
              {{ shippingInfo.phone }}
            </p>
          </div>
        </div>

        <div class="flex items-start gap-4">
          <i class="fas fa-truck text-blue-900 mt-1" />
          <div>
            <h4 class="font-medium text-gray-800 mb-1">Metoda dostawy</h4>
            <p class="text-gray-600">{{ deliveryInfo?.deliveryMethod }}</p>
            <p v-if="inpostInfo" class="text-sm text-gray-500">
              Adres Paczkomatu: {{ inpostDetails.address }}<br>
              Numer Paczkomatu: {{ inpostDetails.name }}
            </p>
          </div>
        </div>

        <div class="flex items-start gap-4">
          <i class="fas fa-credit-card text-blue-900 mt-1" />
          <div>
            <h4 class="font-medium text-gray-800 mb-1">Metoda płatności</h4>
            <p class="text-gray-600">
              {{ paymentMethod === 'card' ? 'Karta płatnicza' : paymentMethod === 'p24' ? 'Przelewy24' : 'BLIK' }}
              {{ paymentMethod === 'card' ? ' ****' + paymentInfo.cardNumber.slice(-4) : '' }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- <div class="border-t border-gray-200 pt-6">
          <div class="flex justify-between mb-4">
            <span class="text-gray-600">Suma częściowa</span>
            <span class="text-gray-800">{{ subtotal }} zł</span>
          </div>
          <div class="flex justify-between mb-4">
            <span class="text-gray-600">Dostawa</span>
            <span class="text-gray-800">{{ shippingCost === 0 ? 'GRATIS' : shippingCost.toFixed(2) + ' zł' }}</span>
          </div>
          <div class="flex justify-between mb-4">
            <span class="text-gray-600">Podatek VAT (23%)</span>
            <span class="text-gray-800">{{ tax.toFixed(2) }} zł</span>
          </div>
          <div class="flex justify-between text-lg font-medium">
            <span class="text-gray-800">Razem</span>
            <span class="text-blue-900">{{ orderTotal.toFixed(2) }} zł</span>
          </div>
        </div> -->

    <div class="mt-8 text-center space-y-4">
      <p class="text-gray-600">Wysłaliśmy potwierdzenie zamówienia na adress {{ shippingInfo.email }}</p>
      <div class="space-x-4">
        <button
          class="bg-blue-900 text-white py-3 px-6 rounded-md hover:bg-blue-800 transition cursor-pointer !rounded-button whitespace-nowrap"
          @click="closeSuccessModal">
          Kontynuuj zakupy
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref, onMounted} from "vue";

const props = defineProps({
  shippingInfo: Object,
  deliveryInfo: Object,
  inpostInfo: Object
})

const inpostDetails = ref({
  address: "",
  numerPaczkomatu: ""
})

const emit = defineEmits(["closeModal"]);

const closeSuccessModal = () => {
  
}

</script>

<style lang="scss" scoped></style>