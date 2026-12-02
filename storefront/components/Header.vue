<template>
  <!-- Header -->
  <header class="sticky top-0 z-50 bg-white shadow-md">
    <div class="container mx-auto px-4 py-4">
      <div class="flex items-center justify-between gap-8">
        <NuxtLink
          to="/"
          class="flex items-center cursor-pointer whitespace-nowrap h-10 py-[3px]"
        >
          <img
            src="../assets/img/Attruck-logo.png"
            alt="ATTruck Logo"
            class="h-full"
          />
        </NuxtLink>

        <div class="flex items-center gap-6">
          <!-- <button
            class="text-gray-600 hover:text-blue-900 transition !rounded-button whitespace-nowrap cursor-pointer"
          >
            <i class="fas fa-heart text-xl"/>
          </button> -->
          <div class="relative">
            <button
              id="userMenuButton"
              class="text-gray-600 hover:text-blue-900 transition !rounded-button whitespace-nowrap cursor-pointer"
              @click="toggleDropdown('userDropdown')"
            >
              <i class="fas fa-user text-xl"/>
              <ClientOnly>
                <span>{{ userStore.user?.imieNazwisko || "Gość" }}</span>
              </ClientOnly>
            </button>
            <div
              v-if="dropdowns.userDropdown"
              class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50"
            >
              <template v-if="!isLoggedIn">
                <NuxtLink
                  to="/user/userSignIn"
                  class="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm cursor-pointer"
                  @click="toggleDropdown('userDropdown')"
                >
                  <i class="fas fa-sign-in-alt mr-2"/>Zaloguj się
                </NuxtLink>
                <NuxtLink
                  to="/user/userRegister"
                  data-readdy="true"
                  class="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm cursor-pointer"
                  @click="toggleDropdown('userDropdown')"
                >
                  <i class="fas fa-user-plus mr-2" />Zarejestruj się
                </NuxtLink>
              </template>
              <template v-else>
                <!-- <NuxtLink
                  to="#"
                  class="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm cursor-pointer"
                >
                  <i class="fas fa-user-circle mr-2"/>Moje konto
                </NuxtLink>
                <NuxtLink
                  to="#"
                  class="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm cursor-pointer"
                >
                  <i class="fas fa-history mr-2"/>Historia zamówień
                </NuxtLink>
                <NuxtLink
                  to="#"
                  class="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm cursor-pointer"
                >
                  <i class="fas fa-map-marker-alt mr-2"/>Zapisane adresy
                </NuxtLink> -->
                <div class="border-t my-2"/>
                <button
                  to="#"
                  class="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm cursor-pointer"
                  @click="logOut"
                >
                  <i class="fas fa-sign-out-alt mr-2"/>Wylogój się
                </button>
              </template>
            </div>
          </div>
          <div class="relative">
            <NuxtLink
              to="/cart"
              class="flex items-center text-gray-600 hover:text-blue-900"
            >
              <i class="fas fa-shopping-cart text-xl"/>
              <span
                v-if="cartStore.totalItems > 0"
                class="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
              >
                {{ cartStore.totalItemsCount }}
              </span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script lang="js" setup>
import { ref} from "vue";
import { useUserStore } from "~/stores/user";
import { useCartStore } from "~/stores/cart";
import {useRouter} from "#vue-router";

const router = useRouter();

const userStore = useUserStore();
const cartStore = useCartStore();

// Dropdown states
const dropdowns = ref({
  userDropdown: false,
});
// Toggle dropdown visibility
const toggleDropdown = (dropdown) => {
  dropdowns.value[dropdown] = !dropdowns.value[dropdown];
};

// Login status
const isLoggedIn = computed(() => userStore.user !== null);

//LopgOut handler
const logOut = () => {
  userStore.logout();
  router.push("/");
};

onMounted(() => {
    cartStore.fetchCart();
});
</script>

<style scoped></style>
