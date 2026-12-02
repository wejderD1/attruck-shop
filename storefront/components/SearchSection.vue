<template>
  <section class="bg-blue-50 py-10">
    <div class="container mx-auto px-4">
      <div class="bg-white rounded-lg shadow-lg p-6 -mt-20 relative z-20">
        <h3 class="text-2xl font-light text-center text-blue-900 mb-6">
          Znajdź Odpowiednie Części
        </h3>
        <div class="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <div class="md:w-1/3">
            <div class="relative">
              <USelectMenu v-model="selectedGroup" :items="groups" value-attribute="value" :searchable="fetchGroups"
                searchable-placeholder="Wyszukaj grupę produktów..." :loading="loading"
                :search-attrs="{ debounce: 300 }" placeholder="Wybież grupy towarów" class="w-full p-3"
                @update:search-term="fetchGroups">
                <template #option="{ option }">
                  <span :class="{ 'text-red-500': option.value === null }">
                    {{ option.item }}
                  </span>
                </template>
              </USelectMenu>
            </div>
          </div>
          <div class="md:w-1/3">
            <div class="relative">
              <input v-model="searchNumberOe" type="text" placeholder="Szukaj po numerze OE..."
                class="w-full p-3 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                @keydown.enter="handleSearch" />
              <i class="fas fa-barcode absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </div>
          <div class="md:w-1/3">
            <div class="relative">
              <input v-model="searchNumberId" type="text" placeholder="Szukaj po kodzie dostawcy..."
                class="w-full p-3 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                @keydown.enter="handleSearch" />
              <i class="fas fa-tag absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </div>
        </div>
        <div class="mt-6">
          <div class="relative flex flex-col md:flex-row gap-4">
            <div class="flex-1 md:w-1/2">
              <div class="relative">
                <input v-model="searchText" type="text" placeholder="Szukaj po nazwie części lub słowie kluczowym..."
                  class="w-full p-3 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  @keydown.enter="handleSearch" />
                <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <button
              class="px-4 py-2 bg-blue-900 text-white rounded-md hover:bg-blue-800 transition flex items-center !rounded-button whitespace-nowrap"
              @click="handleSearch">
              <i class="fas fa-search mr-2" /> Szukaj
            </button>
          </div>
        </div>
        <!-- <div class="mt-6">
          <span class="text-sm text-gray-600"
            >Najpopularniejsze Kategorie:</span
          >
          <div class="flex flex-wrap gap-2 mt-2">
            <a
              href="#"
              class="text-sm text-blue-900 hover:text-blue-700 cursor-pointer"
              >Lampy</a
            >
            <span class="text-gray-400">•</span>
            <a
              href="#"
              class="text-sm text-blue-900 hover:text-blue-700 cursor-pointer"
              >Lusterka</a
            >
            <span class="text-gray-400">•</span>
            <a
              href="#"
              class="text-sm text-blue-900 hover:text-blue-700 cursor-pointer"
              >Części Karoserii</a
            >
            <span class="text-gray-400">•</span>
            <a
              href="#"
              class="text-sm text-blue-900 hover:text-blue-700 cursor-pointer"
              >Wycieraczki</a
            >
            <span class="text-gray-400">•</span>
            <a
              href="#"
              class="text-sm text-blue-900 hover:text-blue-700 cursor-pointer"
              >Akcesoria</a
            >
          </div>
        </div>
        <div class="mt-4 flex flex-wrap gap-2">
          <span class="text-sm text-gray-600">Popularne wyszukiwania:</span>
          <a
            href="#"
            class="text-sm text-blue-900 hover:text-blue-700 cursor-pointer"
            >Filtr Oleju</a
          >
          <span class="text-gray-400">•</span>
          <a
            href="#"
            class="text-sm text-blue-900 hover:text-blue-700 cursor-pointer"
            >Klocki Hamulcowe</a
          >
          <span class="text-gray-400">•</span>
          <a
            href="#"
            class="text-sm text-blue-900 hover:text-blue-700 cursor-pointer"
            >Świece Zapłonowe</a
          >
          <span class="text-gray-400">•</span>
          <a
            href="#"
            class="text-sm text-blue-900 hover:text-blue-700 cursor-pointer"
            >Filtr Powietrza</a
          >
        </div> -->
      </div>
    </div>
  </section>
</template>

<script lang="js" setup>
import { ref, watch } from "vue";
import debounce from "lodash/debounce.js";
import { useRouter } from "#vue-router";

import { useProductStore } from "@/stores/product";

const selectedGroup = ref(null);
const loading = ref(false);
const searchText = ref("");
const searchNumberOe = ref("");
const searchNumberId = ref("");

const productStore = useProductStore();

const router = useRouter();

const groups = computed(() => productStore.groups.map(g => ({
  label: g.groupName,
  value: g.groupName,
  code: g.groupCode
})));

// Ensure groups are loaded on the server
if (!productStore.groups.length) {
  await productStore.fetchGroups();
}

/**HANDLER FUNCTIONS */
//Search by GROUP name
const fetchGroups = debounce(async () => {
  if (!productStore.groups.length) {
    await productStore.fetchGroups();
  }
}, 0);

//Search by Text
async function handleSearch() {
  if (!searchText.value && !searchNumberOe.value && !searchNumberId.value) return;

  const queryParams = {};

  if (searchText.value) {
    queryParams.query = searchText.value
  }

  if (searchNumberOe.value) {
    queryParams.numOe = searchNumberOe.value
  }

  // Вызываем функцию поиска из store
  await productStore.searchByItemOeOrName(searchNumberOe.value, searchText.value);

  if (searchNumberId.value) {
    queryParams.itemId = searchNumberId.value;
    await productStore.findProductById(searchNumberId.value);
  }

  // Переход на страницу с результатами поиска
  await router.push({
    path: "/products/search",
    query: queryParams
  });
}

/**WATCH */
watch(selectedGroup, async (newValue) => {
  if (!newValue) return

  const group = groups.value.find(g => g.value === newValue.value)
  if (!group?.code) return

  const normalized = newValue.value.toUpperCase()
  await router.push({
    path: `/products/${normalized}`,
    query: { code: group.code }
  })
})

</script>

<style scoped></style>
