import { defineStore } from "pinia";
import { useUserStore } from "./user";

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: [], // Товары в корзине
    totalItems: 0, // Общее количество товаров
    loading: false,
    error: null,
  }),
  getters: {
    totalItemsCount: (state) => state.totalItems, // Количество уникальных элементов
  },
  actions: {
    //Добавляю в корзину
    async addToCart(itemId, quantity = 1) {
      if (!useUserStore().user) {
        this.error = "Musisz być zalogowany, aby dodać produkt do koszyka";
        return false;
      }

      this.loading = true;
      this.error = null;

      try {
        const response = await $fetch("/api/cart/add", {
          baseURL: useRuntimeConfig().public.apiBase,
          method: "POST",
          body: {
            itemId,
            quantity,
          },
          credentials: "include", 
        });

        if (response.success) {
          this.items = response.cart.items;
          this.totalItems = response.cart.items.reduce(
            (sum, item) => sum + item.quantity,
            0
          );

          return true;
        } else {
          this.error = response.message || "Błąd podczas dodawania do koszyka";
          return false;
        }
      } catch (error) {
        const errorMessage =
          error.data?.error || error.message || "Wystąpił błąd";
        this.error = errorMessage;
        return false;
      } finally {
        this.loading = false;
      }
    },

    //Получаю корзину
    async fetchCart() {
      if (!useUserStore().user) {
        console.log("USER ", user);
        
        this.items = [];
        this.totalItems = 0;
        return;
      }
      
      this.loading = true;
      this.error = null;
      try {
        const apiBase = useRuntimeConfig().public.apiBase;
        const response = await $fetch(`${apiBase}/api/cart`, {
          responseType: 'json',
          credentials: "include", 
        });

        if (response.success) {
          this.items = response.cart.items;
          this.totalItems = response.cart.items.reduce(
            (sum, item) => sum + item.quantity,
            0
          );
        } else {
          this.items = [];
          this.totalItems = 0;
          this.error = response.message || "Błąd podczas pobierania koszyka";
        }
      } catch (error) {
        this.items = [];
        this.totalItems = 0;
        this.error = error.message || "Wystąpił błąd";
      } finally {
        this.loading = false;
      }
    },

    //Удаляю из корзины
    async removeFromCart(itemId) {
      if (!useUserStore().user) {
        this.error = "Musisz być zalogowany, aby usunąć produkt z koszyka";
        return false;
      }

      this.loading = true;
      this.error = null;

      try {
        const response = await $fetch("/api/cart/remove", {
          baseURL: useRuntimeConfig().public.apiBase,
          method: "DELETE",
          body: {
            itemId,
          },
          credentials: "include",
        });

        if (response.success) {
          this.items = response.cart.items;
          this.totalItems = response.cart.items.reduce(
            (sum, item) => sum + item.quantity,
            0
          );
          return true;
        } else {
          this.error =
            response.error || "Błąd podczas usuwania produktu z koszyka";
          return false;
        }
      } catch (error) {
        console.log("eerrr", error);
        const errorMessage =
          error.data?.error || error.message || "Wystąpił błąd";
        this.error = errorMessage;
        return false;
      } finally {
        this.loading = false;
      }
    },

    async incrementQuantity(itemId) {
      if (!useUserStore().user) {
        this.error = "Musisz być zalogowany";
        return false;
      }
      this.loading = true;
      try {
        const response = await $fetch("/api/cart/increment", {
          baseURL: useRuntimeConfig().public.apiBase,
          method: "POST",
          body: { userId: useUserStore().user.id, itemId },
          credentials: "include",
        });
        if (response.success) {
          this.items = response.cart.items;
          this.totalItems = this.items.reduce((s, i) => s + i.quantity, 0);
          return true;
        }
        this.error = response.error || "Błąd";
        return false;
      } catch (e) {
        this.error = e.data?.error || e.message;
        return false;
      } finally {
        this.loading = false;
      }
    },

    async decrementQuantity(itemId) {
      if (!useUserStore().user) {
        this.error = "Musisz być zalogowany";
        return false;
      }

      this.loading = true;
      try {
        const response = await $fetch("/api/cart/decrement", {
          baseURL: useRuntimeConfig().public.apiBase,
          method: "POST",
          body: { userId: useUserStore().user.id, itemId },
          credentials: "include",
        });
        if (response.success) {
          this.items = response.cart.items;
          this.totalItems = this.items.reduce((s, i) => s + i.quantity, 0);
          return true;
        }
        this.error = response.error || "Błąd";
        return false;
      } catch (e) {
        this.error = e.data?.error || e.message;
        return false;
      } finally {
        this.loading = false;
      }
    },
    // Очистить корзину
    async clearCart() {
      const userStore = useUserStore();
      if (!userStore.user) {
        this.error = "Musisz być zalogowany";
        return false;
      }

      this.loading = true;
      try {
        const response = await $fetch("/api/cart/remove-all", {
          baseURL: useRuntimeConfig().public.apiBase,
          method: "DELETE",
          body: { userId: userStore.user.id },
          credentials: "include"
        });

        if (response.success) {
          this.items = [];
          this.totalItems = 0;
          return true;
        }
        this.error = response.error || "Błąd";
        return false;
      } catch (e) {
        this.error = e.data?.error || e.message;
        return false;
      } finally {
        this.loading = false;
      }
    },
  },
});
