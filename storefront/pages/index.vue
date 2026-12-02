<!-- The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work. -->
<template>
  <div class="min-h-screen bg-white">
    <!-- Hero Section -->
    <section class="relative">
      <div
        class="absolute inset-0 bg-cover bg-center"
        :style="{ backgroundImage: `url(${heroImg})` }"
      />
      <div
        class="relative container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center"
      >
        <div
          class="lg:w-1/3 md:w-1/2 text-left z-10 bg-white bg-opacity-90 p-8 rounded-lg"
        >
          <h2 class="text-3xl md:text-4xl font-light text-blue-900 mb-4">
            Wysokiej jakości części do cziężarówek i aut dostawczych
          </h2>
          <p class="sm:block hidden text-gray-700 mb-6 text-lg">
            Znajdź idealne części do ciężarówek w naszym obszernym katalogu i
            zapewnij swojemu pojazdowi niezawodność. Szybka dostawa i wsparcie
            ekspertów. Wyszukiwanie części jest łatwe – możesz używać numeru OE,
            kodu dostawcy lub nazw części.
          </p>
        </div>
      </div>
    </section>
    <!-- Search Section -->
    <SearchSection />

    <!-- Categories Section -->
    <!-- нужно получить список категорий с API либо создать свой список в бд и подставлять его в Category.name -->
    <!-- <section class="py-12 bg-white">
            <div class="container mx-auto px-4">
                <h2 class="text-3xl font-light text-center text-blue-900 mb-10">Kupuj według kategorii</h2>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <a v-for="(category, index) in categories" :key="index" :href="category.link">
                        <div
                            class="bg-white rounded-lg shadow-md hover:shadow-lg transition cursor-pointer overflow-hidden">
                            <div class="h-40 overflow-hidden">
                                <img :src="category.image" alt="category.name"
                                    class="w-full h-full object-cover object-top">
                            </div>
                            <div class="p-4 text-center">
                                <h3 class="text-lg font-medium text-blue-900">{{ category.name }}</h3>
                                <p class="text-gray-600 text-sm mt-1">{{ category.count }} produkty</p>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </section> -->

    <!-- NOWOŚCI -->
    <ProductSlider
      :products="newProducts"
      :slider-title="'Nowości części do ciężarówek - Najnowsze produkty w naszym katalogu'"
    />

    <!-- Trusted Brands Banner -->
    <section class="py-12 bg-white">
      <div class="container mx-auto px-4">
        <div
          class="bg-gradient-to-r from-blue-900 to-blue-700 rounded-lg overflow-hidden"
        >
          <div class="flex flex-col md:flex-row items-center">
            <div class="md:w-1/2 p-8 md:p-12">
              <h2 class="text-3xl md:text-4xl font-light text-white mb-4">
                Marki, którym ufasz
              </h2>
              <p class="text-blue-100 mb-6">
                W naszej ofercie znajdziesz produkty renomowanych producentów —
                gwarancja jakości i niezawodności dla Twojego pojazdu.
              </p>
              <!-- <button
                                class="bg-white text-blue-900 px-6 py-3 rounded-md hover:bg-blue-50 transition cursor-pointer !rounded-button whitespace-nowrap">
                                Zobacz produkty
                            </button> -->
            </div>
            <div class="md:w-1/2 bg-white flex items-center justify-center p-6">
              <div class="grid md:grid-cols-3 gap-2 grid-cols-1">
                <img
                  v-for="brand in brands"
                  :key="brand.name"
                  :src="getLogo(brand.logo)"
                  :alt="`czięści do ciężarówek - ${brand.name}`"
                  class="h-16 object-contain bg-white border border-gray-400 rounded-2xl cursor-pointer hover:bg-gray-200 transition duration-100 w-1/3"
                  @click="handleSlectBrands(brand.name)"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="py-12 bg-gray-50">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-light text-center text-blue-900 mb-10">
          Dlaczego warto nas wybrać
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div
            v-for="(feature, index) in features"
            :key="index"
            class="bg-white p-6 rounded-lg shadow-md text-center"
          >
            <div
              class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-900 mb-4"
            >
              <i :class="feature.icon + ' text-2xl'" />
            </div>
            <h3 class="text-xl font-medium text-blue-900 mb-2">
              {{ feature.title }}
            </h3>
            <p class="text-gray-600">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- BRANDS SLIDER -->
    <BrandsSlider />

    <!-- Christmas Modal -->
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
    >
      <div
        class="relative max-w-3xl w-full mx-4 rounded-xl overflow-hidden shadow-2xl"
      >
        <!-- Close button -->
        <button
          @click="closeModal"
          class="absolute top-4 right-4 z-10 text-white bg-black/40 hover:bg-black/70 rounded-full w-10 h-10 flex items-center justify-center text-2xl transition"
          aria-label="Zamknij"
        >
          ✕
        </button>

        <!-- Background -->
        <div
          class="bg-cover bg-center p-10 md:p-14 text-blue-800 text-shadow-sm"
          :style="{ backgroundImage: `url(${modalBg})` }"
        >
          <div class="bg-gray-400/5 rounded-lg p-6 md:p-8">
            <h2 class="text-2xl md:text-3xl font-bold mb-6">
              Wesołych Świąt Wielkanocnych!
            </h2>

            <p class="mb-4 leading-relaxed">
              Z okazji nadchodzących Świąt Wielkanocnych pragniemy złożyć
              Państwu najserdeczniejsze życzenia zdrowia, radości oraz spokoju
              ducha. Niech ten wyjątkowy czas odrodzenia i nadziei napełni serca
              optymizmem, a wiosenna atmosfera przyniesie nową energię do
              realizacji wszystkich planów i marzeń.
            </p>

            <p class="mb-4 leading-relaxed">
              Życzymy, aby Święta były pełne ciepła, rodzinnej atmosfery oraz
              chwil wytchnienia od codziennych obowiązków. Niech każdy dzień
              przynosi powody do uśmiechu, a nadchodzący czas obfituje w sukcesy
              – zarówno w życiu osobistym, jak i zawodowym.
            </p>

            <p class="mb-4 leading-relaxed">
              Dziękujemy za Państwa zaufanie oraz obecność. To dzięki Wam możemy
              się rozwijać i nieustannie doskonalić naszą ofertę. Mamy nadzieję,
              że kolejny rok naszej współpracy będzie pełen satysfakcji i
              wzajemnych korzyści.
            </p>

            <p class="mt-6 font-medium">
              Z wyrazami wdzięczności i najlepszymi życzeniami,<br />
              Zespół <strong>ATTRUCK</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="js" setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "#vue-router";
import heroImg from "@/assets/img/hero-bg.jpg";
import { useProductStore } from "@/stores/product";
import useHeadHome from "~/composables/useHead/useHeadHome";

// import modalBg from '@/assets/img/christmas-modal-bg.png';
import modalBg from "@/assets/img/hero-bg.jpg";
const showModal = ref(false);

const getLogo = (file) =>
  new URL(`../assets/img/brands/${file}`, import.meta.url).href;

const productStore = useProductStore();
const router = useRouter();

const newProducts = computed(() => productStore.newProducts);

// Categories data
// const categories = ref([
//     {
//         name: 'Części do silnika',
//         count: 0,
//         link: "/category",
//         image: 'https://readdy.ai/api/search-image?query=Car%20engine%20parts%20including%20pistons%2C%20valves%2C%20and%20gaskets%20arranged%20professionally%20on%20a%20clean%20blue%20gradient%20background%2C%20product%20photography%20with%20soft%20lighting%2C%20automotive%20parts%20looking%20premium%20and%20well-engineered%2C%20detailed%20texture%20of%20engine%20components&width=400&height=300&seq=3&orientation=landscape'
//     },
//     {
//         name: 'Układ hamulcowy',
//         count: 0,
//         link: "/category",
//         image: 'https://readdy.ai/api/search-image?query=Car%20brake%20system%20parts%20including%20brake%20pads%2C%20rotors%2C%20and%20calipers%20arranged%20professionally%20on%20a%20clean%20blue%20gradient%20background%2C%20product%20photography%20with%20soft%20lighting%2C%20automotive%20parts%20looking%20premium%20and%20well-engineered%2C%20detailed%20texture%20of%20brake%20components&width=400&height=300&seq=4&orientation=landscape'
//     },
//     {
//         name: 'Zawieszenie',
//         count: 0,
//         link: "/category",
//         image: 'https://readdy.ai/api/search-image?query=Car%20suspension%20parts%20including%20shock%20absorbers%2C%20springs%2C%20and%20control%20arms%20arranged%20professionally%20on%20a%20clean%20blue%20gradient%20background%2C%20product%20photography%20with%20soft%20lighting%2C%20automotive%20parts%20looking%20premium%20and%20well-engineered%2C%20detailed%20texture%20of%20suspension%20components&width=400&height=300&seq=5&orientation=landscape'
//     },
//     {
//         name: 'Elektryka',
//         count: 0,
//         link: "/category",
//         image: 'https://readdy.ai/api/search-image?query=Car%20electrical%20parts%20including%20alternators%2C%20starters%2C%20and%20sensors%20arranged%20professionally%20on%20a%20clean%20blue%20gradient%20background%2C%20product%20photography%20with%20soft%20lighting%2C%20automotive%20parts%20looking%20premium%20and%20well-engineered%2C%20detailed%20texture%20of%20electrical%20components&width=400&height=300&seq=6&orientation=landscape'
//     }
// ]);

// Features data
const features = ref([
  {
    title: "Oryginalne części",
    description:
      "Sprzedajemy wyłącznie autentyczne części OEM i wysokiej jakości części zamienne.",
    icon: "fas fa-certificate",
  },
  {
    title: "Szybka wysyłka",
    description:
      "Wysyłka tego samego dnia w przypadku produktów dostępnych w magazynie.",
    icon: "fas fa-shipping-fast",
  },
  {
    title: "Wsparcie ekspertów",
    description:
      "Nasz zespół ekspertów motoryzacyjnych jest tutaj, aby pomóc Ci znaleźć odpowiednie części.",
    icon: "fas fa-headset",
  },
  {
    title: "Łatwe zwroty",
    description:
      "14-dniowy bezproblemowy zwrot, jeśli nie jesteś w pełni zadowolony.",
    icon: "fas fa-undo",
  },
]);

const brands = ref([
  { name: "bosch", logo: "bosch.svg" },
  { name: "fristom", logo: "fristom.svg" },
  { name: "horpol", logo: "horpol.svg" },
  { name: "steinhof", logo: "steinhof.svg" },
  { name: "tangde", logo: "tangde.svg" },
  { name: "textar", logo: "textar.svg" },
  { name: "varta", logo: "varta.svg" },
  { name: "banner", logo: "banner.svg" },
  { name: "kttrade", logo: "kttrade.svg" },
]);

const handleSlectBrands = (brands) => {
  const groupName = brands;
  let groupValue = [];
  switch (brands) {
    case "bosch":
      groupValue = ["BOSA", "BS01", "BS02", "BO07", "BS08", "BS10", "BS13"];
      break;
    case "fristom":
      groupValue = ["FR"];
      break;
    case "horpol":
      groupValue = ["EMA"];
      break;
    case "steinhof":
      groupValue = ["STET", "STEI"];
      break;
    case "tangde":
      groupValue = ["LUST", "TKAR", "TL"];
      break;
    case "textar":
      groupValue = ["TEX"];
      break;
    case "varta":
      groupValue = ["VART"];
      break;
    case "banner":
      groupValue = ["BANN"];
      break;
    case "kttrade":
      groupValue = ["KTT"];
      break;
    default:
      break;
  }

  // Переход на страницу с результатами поиска
  router.push({
    path: "/products/search",
    query: {
      groupName,
      groupValue: groupValue.join("/"),
    },
  });
};

useHeadHome();

const closeModal = () => {
  showModal.value = false;

  if (process.client) {
    localStorage.setItem("christmasModalClosed", "1");
  }
};

onMounted(() => {
  if (process.client) {
    const modalClosed = localStorage.getItem("christmasModalClosed");

    // if (!modalClosed) {
    //   showModal.value = true;
    // }
  }
});
</script>

<style>
.popular-products-swiper {
  padding-bottom: 40px;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
