<template>
  <div class="min-h-screen bg-white">
    <Breadcrumb :link-data="'Kontakty'" />
    <!-- Main Content -->
    <main class="py-8 min-h-[900px]">
      <div class="container mx-auto px-4">
        <!-- Header Section -->
        <div class="mb-12 text-center">
          <h1 class="text-4xl font-light text-blue-900 mb-4">
            Skontaktuj się z nami
          </h1>
          <p class="text-lg text-gray-600 max-w-7xl mx-auto">
            Szukasz części do tira? Akcesoriów do autobusów, truck części? Chcesz nawiązać współpracę z godnym zaufania
            sklepem motoryzacyjnym? Zapraszamy do naszej firmy AT Truck z Radomska. Jesteśmy hurtownią części do
            samochodów ciężarowych i zapraszamy wszystkich klientów do naszej siedziby przy trasie A1 Warszawa –
            Katowice tuż obok PORTU Radomsko. Jeśli chcecie sprawdzić dostępność części do ciężarówek, prosimy o kontakt telefoniczny. Zapraszamy!
          </p>
        </div>
        <!-- Contact Cards Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <!-- Company Information -->
          <div class="bg-white rounded-lg shadow-lg p-8 border border-gray-100">
            <div class="text-center mb-6">
              <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-building text-2xl text-blue-900" />
              </div>
              <h2 class="text-2xl font-medium text-blue-900 mb-4">
                Informacje o firmie
              </h2>
            </div>
            <div class="space-y-4">
              <div class="flex items-start">
                <i class="fas fa-building text-blue-900 mt-1 mr-3 w-5" />
                <div>
                  <h3 class="font-medium text-gray-800">ATTruck</h3>
                  <p class="text-gray-600">
                    Specjaliści od części samochodowych
                  </p>
                </div>
              </div>
              <div class="flex items-start">
                <i class="fas fa-map-marker-alt text-blue-900 mt-1 mr-3 w-5" />
                <div>
                  <p class="text-gray-600">
                    97-500 Radomsko
                    ul. Portowa 23
                    DK1 / A1 / E75 439km
                    NIP: 772-134-45-78
                  </p>
                </div>
              </div>
              <div class="flex items-center">
                <i class="fas fa-phone text-blue-900 mr-3 w-5" />
                <div class="flex flex-col items-start">
                  <p class="text-gray-600 hover:text-blue-900 cursor-pointer">+48 509 753 222</p>
                  <p class="text-gray-600 hover:text-blue-900 cursor-pointer">+48 501 598 757</p>
                </div>
              </div>
              <div class="flex items-center">
                <i class="fas fa-envelope text-blue-900 mr-3 w-5" />
                <div class="flex flex-col items-start">
                  <p href="mailto:kontakt@attruck.pl" class="text-gray-600 hover:text-blue-900 cursor-pointer">
                    sklep@attruck.eu
                  </p>
                  <p href="mailto:kontakt@attruck.pl" class="text-gray-600 hover:text-blue-900 cursor-pointer">
                    agnieszka@attruck.pl
                  </p>
                  <p href="mailto:kontakt@attruck.pl" class="text-gray-600 hover:text-blue-900 cursor-pointer">
                    beata@attruck.pl
                  </p>
                </div>

              </div>
              <div class="border-t pt-4 mt-4">
                <h4 class="font-medium text-gray-800 mb-2">Godziny otwarcia</h4>
                <div class="space-y-1 text-sm text-gray-600">
                  <p>Poniedziałek - Piątek: 7:00 - 18:00</p>
                  <p>Sobota: 7:00 - 13:00</p>
                </div>
              </div>
              <div class="border-t pt-4 mt-4" />
            </div>
          </div>
          <!-- Map Section -->
          <div class="bg-white rounded-lg shadow-lg p-8 border border-gray-100">
            <div class="text-center mb-6">
              <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fas fa-map-marked-alt text-2xl text-green-700" />
              </div>
              <h2 class="text-2xl font-medium text-blue-900 mb-4">
                Nasza lokalizacja
              </h2>
            </div>
            <div class="space-y-4">
              <div class="bg-gray-100 rounded-lg h-96 flex items-center justify-center relative overflow-hidden">
                <!-- <img
                src="https://readdy.ai/api/search-image?query=modern%20warehouse%20building%20with%20automotive%20parts%20store%20signage%20located%20in%20Warsaw%20Poland%20industrial%20district%20with%20clear%20blue%20sky%20background%20professional%20commercial%20photography&width=400&height=300&seq=map001&orientation=landscape"
                alt="Lokalizacja ATTruck" class="w-full h-full object-cover" /> -->
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d20051.55893226734!2d19.374634!3d51.081797!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4710aa8292e223f9%3A0x3e12935bde3199e9!2zQ3rEmcWbY2kgZG8gY2nEmcW8YXLDs3dlayBBVCBUUlVDSw!5e0!3m2!1spl!2spl!4v1753280112825!5m2!1spl!2spl"
                  width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade" />
              </div>
              <div class="text-center">
                <NuxtLink to="https://maps.google.com/?q=Portowa 23, 97-500 Radomsko" target="_blank"
                  class="inline-flex items-center px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition !rounded-button whitespace-nowrap cursor-pointer">
                  <i class="fas fa-directions mr-2" />
                  Jak dojechać
                </NuxtLink>
              </div>
              <div class="text-sm text-gray-600">
                <p><strong>Parking:</strong> Bezpłatny parking dla klientów</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>

</template>

<script setup>
import { NuxtLink } from '#components';
import useHeadContakt from '~/composables/useHead/useHeadContakt';

useHeadContakt();
</script>

<style scoped></style>