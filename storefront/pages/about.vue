<template>
  <div class="min-h-screen bg-white">
    <Breadcrumb :link-data="'O nas'" />

    <!-- Hero Section -->
    <section class="relative bg-gradient-to-r from-blue-900 to-blue-800 py-20 overflow-hidden">
      <div class="absolute inset-0">
        <img
          :src="aboutBG"
          alt="ATTruck Warehouse" class="w-full h-full object-cover object-top opacity-30" />
      </div>
      <div class="relative container mx-auto px-4">
        <div class="flex items-center justify-between">
          <div class=" md:w-1/2 w-full">
            <h1 class="text-5xl font-light text-white mb-6">
              O firmie ATTruck
            </h1>
            <p class="text-xl text-blue-100 mb-8 leading-relaxed">
              Jesteśmy zaufanym dostawcą oryginalnych i zamiennych części samochodowych w Radomsku. Dzięki naszej bogatej ofercie oraz profesjonalnej obsłudze znajdziesz u nas wszystko, czego potrzebujesz do naprawy i konserwacji Twojego pojazdu.
            </p>
            <div class="flex flex-col items-start md:gap-8 md:flex-row">
              <div class="md:text-center">
                <div ref="yearsCounter" class="text-4xl font-bold text-white mb-2">
                  {{ animatedYears }}
                </div>
                <div class="text-blue-200">Lat doświadczenia</div>
              </div>
              <div class="md:text-center">
                <div ref="clientsCounter" class="text-4xl font-bold text-white mb-2">
                  {{ animatedClients }}
                </div>
                <div class="text-blue-200">Zadowolonych klientów</div>
              </div>
              <div class="md:text-center">
                <div ref="partsCounter" class="text-4xl font-bold text-white mb-2" >
                  {{ animatedParts }}
                </div>
                <div class="text-blue-200">Części w ofercie</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Company Story Section -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="flex items-center gap-16 flex-col md:flex-row">
          <div class="w-full md:w-1/2 ">
            <h2 class="text-4xl font-light text-blue-900 mb-8">
              Nasza historia
            </h2>
            <div class="space-y-6 text-gray-700 leading-relaxed">
              <p class="text-lg">
                Nasza hurtownia AT Truck oferuje pełen asortyment zapasowych części samochodowych najlepszych producentów dostępnych na rynku motoryzacyjnym. Ponad 15 lat temu z miłości do motoryzacji otworzyliśmy mały sklep z częściami samochodowymi. Dzięki ciężkiej pracy, doskonałej obsłudze klienta, jaki i asortymentowi najwyższej jakości, obecnie możemy się pochwalić mianem jednego z najlepszych sklepów motoryzacyjnych w kraju. Wychodząc naprzeciw oczekiwaniom naszych Klientów, stale rozwijamy nasza bazę części samochodowym do TIR-ów, aut dostawczych, ciężarowych i innych, oferując zarówno oryginalne części, jak i ich zamienniki w niższych cenach. Na bieżąco śledzimy również wiadomości motoryzacyjne, więc w AT Truck znajdziesz także nowości rynkowe do najpopularniejszych marek aut dostawczych, TIR-ów, naczep i osi.
              </p>
              <p class="text-lg">
                Jesteśmy zaufanym dostawcą oryginalnych i zamiennych części samochodowych w Radomsku. Dzięki naszej bogatej ofercie oraz profesjonalnej obsłudze znajdziesz u nas wszystko, czego potrzebujesz do naprawy i konserwacji Twojego pojazdu. Oferujemy szeroki wybór oryginalnych części, których użycie gwarantuje doskonałą wydajność. Wśród asortymentu znajdziesz także sprawdzone zamienniki do aut, które są atrakcyjną cenowo alternatywą dla oryginalnych części – zachowując równocześnie wysoką wydajność i trwałość.
              </p>
              <p class="text-lg">
                Oferujemy produkty do różnych marek i modeli samochodów, obejmujące m.in. układy napędowe, hamulcowe, zawieszenia, silnikowe, oświetlenie oraz wiele innych. Bez względu na rodzaj naprawy czy konserwacji, jesteśmy gotowi dostarczyć Ci kompleksowe rozwiązania, które zapewnią bezpieczeństwo, wydajność i komfort jazdy Twojego pojazdu.
              </p>
            </div>
          </div>
          <div class="w-1/2">
            <div class="bg-gray-100 rounded-lg overflow-hidden shadow-lg hidden md:block">
              <img
                :src="aboutBG"
                alt="ATTruck Store Interior" class="w-full h-full object-cover object-top" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-light text-blue-900 mb-4">Nasz zespół</h2>
          <p class="text-xl text-gray-600 max-w-6xl mx-auto">
            Nasz zespół składa się z doświadczonych specjalistów, którzy służą fachową pomocą i doradztwem przy wyborze odpowiednich akcesoriów do TIR-ów, w tym części do naczep i osi. Dzięki naszej wiedzy i zaangażowaniu możesz mieć pewność, że otrzymasz najlepsze rozwiązania, dostosowane do Twoich potrzeb i oczekiwań. 
          </p>
        </div>

        <!-- <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(member, index) in teamMembers" :key="index"
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div class="aspect-square overflow-hidden">
              <img :src="member.image" :alt="member.name" class="w-full h-full object-cover object-top" />
            </div>
            <div class="p-6">
              <h3 class="text-xl font-medium text-blue-900 mb-2">
                {{ member.name }}
              </h3>
              <p class="text-blue-600 font-medium mb-3">
                {{ member.position }}
              </p>
              <p class="text-gray-600 text-sm leading-relaxed">
                {{ member.description }}
              </p>
            </div>
          </div>
        </div> -->
      </div>
    </section>

    <!-- Values Section -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-light text-blue-900 mb-4">Nasze wartości</h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Wartości, które kierują naszą działalnością i definiują sposób, w
            jaki obsługujemy naszych klientów.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(value, index) in companyValues" :key="index" class="text-center group">
            <div
              class="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-100 transition">
              <i :class="value.icon" class="text-3xl text-blue-900"></i>
            </div>
            <h3 class="text-xl font-medium text-blue-900 mb-4">
              {{ value.title }}
            </h3>
            <p class="text-gray-600 leading-relaxed">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Certifications Section -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-light text-blue-900 mb-4">
            Certyfikaty i partnerzy
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Współpracujemy z renomowanymi producentami i posiadamy certyfikaty
            potwierdzające wysoką jakość naszych usług.
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          <div v-for="(partner, index) in partners" :key="index"
            class="bg-white rounded-lg shadow-md p-6 flex items-center justify-center hover:shadow-lg transition">
            <div class="text-center">
              <i :class="partner.icon" class="text-4xl text-gray-600 mb-2"></i>
              <p class="text-sm font-medium text-gray-800">
                {{ partner.name }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import aboutBG from "@/assets/img/about-bg.jpg";
import { ref, onMounted } from "vue";
import useHeadAbout from "~/composables/useHead/useHeadAbout";

// Animated counters
const animatedYears = ref(0);
const animatedClients = ref(0);
const animatedParts = ref(0);

useHeadAbout();
// Team members data
// const teamMembers = ref([
//   {
//     name: "Marek Kowalski",
//     position: "Dyrektor Generalny",
//     description:
//       "Z ponad 20-letnim doświadczeniem w branży motoryzacyjnej, kieruje strategicznym rozwojem firmy i buduje relacje z kluczowymi partnerami.",
//     image:
//       "https://readdy.ai/api/search-image?query=Professional%20middle-aged%20male%20CEO%20in%20business%20suit%20standing%20confidently%2C%20clean%20corporate%20background%2C%20professional%20headshot%20photography%2C%20automotive%20industry%20executive%2C%20trustworthy%20and%20experienced%20appearance&width=400&height=400&seq=102&orientation=squarish",
//   },
//   {
//     name: "Anna Nowak",
//     position: "Kierownik Sprzedaży",
//     description:
//       "Odpowiedzialna za obsługę klientów B2B i rozwój sieci sprzedaży. Specjalizuje się w doradztwie technicznym i doborze części.",
//     image:
//       "https://readdy.ai/api/search-image?query=Professional%20female%20sales%20manager%20in%20business%20attire%2C%20confident%20and%20friendly%20appearance%2C%20clean%20corporate%20background%2C%20professional%20headshot%20photography%2C%20automotive%20industry%20professional&width=400&height=400&seq=103&orientation=squarish",
//   },
//   {
//     name: "Tomasz Wiśniewski",
//     position: "Specjalista ds. Logistyki",
//     description:
//       "Zarządza magazynem i procesami logistycznymi. Dba o terminowe dostawy i optymalizację procesów magazynowych.",
//     image:
//       "https://readdy.ai/api/search-image?query=Professional%20male%20logistics%20specialist%20in%20casual%20business%20attire%2C%20warehouse%20or%20office%20background%2C%20professional%20headshot%20photography%2C%20automotive%20parts%20industry%20worker%2C%20organized%20and%20efficient%20appearance&width=400&height=400&seq=104&orientation=squarish",
//   },
//   {
//     name: "Katarzyna Zielińska",
//     position: "Kierownik ds. Jakości",
//     description:
//       "Nadzoruje kontrolę jakości produktów i certyfikację. Odpowiada za utrzymanie najwyższych standardów w ofercie firmy.",
//     image:
//       "https://readdy.ai/api/search-image?query=Professional%20female%20quality%20manager%20in%20business%20attire%2C%20confident%20and%20detail-oriented%20appearance%2C%20clean%20corporate%20background%2C%20professional%20headshot%20photography%2C%20automotive%20industry%20quality%20specialist&width=400&height=400&seq=105&orientation=squarish",
//   },
// ]);

// Company values data
const companyValues = ref([
  {
    icon: "fas fa-award",
    title: "Jakość",
    description:
      "Oferujemy wyłącznie oryginalne części i zamienniki najwyższej jakości od sprawdzonych producentów.",
  },
  {
    icon: "fas fa-handshake",
    title: "Zaufanie",
    description:
      "Budujemy długotrwałe relacje z klientami oparte na uczciwości, transparentności i profesjonalizmie.",
  },
  {
    icon: "fas fa-shipping-fast",
    title: "Szybkość",
    description:
      "Zapewniamy błyskawiczne realizacje zamówień i terminowe dostawy dzięki efektywnej logistyce.",
  },
  {
    icon: "fas fa-users",
    title: "Obsługa",
    description:
      "Nasz doświadczony zespół zapewnia profesjonalne doradztwo i kompleksową obsługę klienta.",
  },
]);

// Partners data
const partners = ref([
  { name: "Bosch", icon: "fas fa-cog" },
  { name: "Mann Filter", icon: "fas fa-filter" },
  { name: "Brembo", icon: "fas fa-circle" },
  { name: "Valeo", icon: "fas fa-lightbulb" },
  { name: "Febi", icon: "fas fa-wrench" },
  { name: "Gates", icon: "fas fa-link" },
]);

// Animation function for counters
const animateCounter = (target, finalValue, duration) => {
  const startValue = 0;
  const increment = finalValue / (duration / 16);
  let currentValue = startValue;

  const timer = setInterval(() => {
    currentValue += increment;
    if (currentValue >= finalValue) {
      target.value = finalValue;
      clearInterval(timer);
    } else {
      target.value = Math.floor(currentValue);
    }
  }, 16);
};

onMounted(() => {
  // Start counter animations after component mounts
  setTimeout(() => {
    animateCounter(animatedYears, 20, 2000);
    animateCounter(animatedClients, 5000, 2500);
    animateCounter(animatedParts, 9000, 2000);
  }, 500);
});

</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Remove number input arrows */
input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
}
</style>
