import { defineStore } from "pinia";
import { useOrderStore } from "./order";
import { useProductStore } from "./product";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.$pinia.use(piniaPluginPersistedstate);
});

export const useUserStore = defineStore("user", {
  state: () => ({
    user: null,
    loading: false,
  }),
  persist: true,
  actions: {
    setUser(user) {
      this.user = user;
    },
    async logout() {
      this.loading = true;

      const orderStore = useOrderStore();
      const productStore = useProductStore();

      try {
        await $fetch("/api/auth/logout", {
          method: "POST",
          baseURL: useRuntimeConfig().public.apiBase,
          credentials: "include", // используем HttpOnly cookies
        });
      } catch (e) {
        console.error("Ошибка при логауте", e);
      }

      // очищаем store
      this.user = null;
      orderStore.clearOrder();
      productStore.groups = [];

      this.loading = false;
    },

    async fetchUser() {
      this.loading = true;

      try {
        const res = await $fetch("/api/user/profile", {
          baseURL: useRuntimeConfig().public.apiBase,
          credentials: "include",
        });

        const data = await res;
        this.user = data;
        this.user = data;
      } catch (e) {
        await this.logout();
      } finally {
        this.loading = false;
      }
    },
  },
});
