import { defineStore } from "pinia";

// полностью совместимый с Map LRU
class LRUMap extends Map {
  constructor(max = 2000) {
    super();
    this.max = max;
  }
  set(key, val) {
    if (super.has(key)) super.delete(key);
    super.set(key, val);
    if (super.size > this.max) super.delete(super.keys().next().value);
    return this;
  }
}

const hash = (arr) => arr.slice().sort().join(":");

export const useProductStore = defineStore("product", {
  state: () => ({
    productId: null,
    name: null,
    loading: false,
    products: [], // Список продуктов для текущей страницы
    newProducts: [], // Список новых продуктов
    groups: [], //Список груп товаров
    groupsLoaded: false,
    totalProducts: 0, // Общее количество продуктов
    currentPage: 1, // Текущая страница
    cache: new LRUMap(2000), // Кэш продуктов по ключу {groupCode}:{page}
    isNewProductsLoaded: false, // Флаг загрузки новых продуктов
    isProductsLoaded: new LRUMap(2000),
    productsByOe: [], //Массив товаров с одинаковыми кодами ОЕ
    selectedProduct: [], //Один товар
  }),

  actions: {
    setProduct(productId) {
      this.productId = productId;
    },
    setName(name) {
      this.name = name;
    },
    clearCache() {
      this.cache.clear();
      this.isProductsLoaded.clear();
      this.products = [];
      this.newProducts = [];
      this.groups = [];
      this.totalProducts = 0;
      this.currentPage = 1;
      this.isNewProductsLoaded = false;
      this.selectedProduct = [];
      this.findProducts = [];

      if (import.meta.client) {
        localStorage.removeItem("new-products-data");
        localStorage.removeItem("new-products-date");
      }
    },

    /* ---------- 1. Загрузка по массиву кодов групп ---------- */
    async fetchProductsFromGroups(groupCodes) {
      const codes = Array.isArray(groupCodes) ? groupCodes : [groupCodes];

      if (!codes.length) return;

      const key = hash(codes);
      if (this.isProductsLoaded.has(key)) return;

      this.loading = true;
      try {
        // 1. Запрашиваем у своего бэкенда
        const products = await $fetch("/api/local/products/by-group", {
          baseURL: useRuntimeConfig().public.apiBase,
          query: { groupCodes: codes.join(",") },
        });

        if (!products.length) {
          this.products = [];
          this.totalProducts = products.length;
          return;
        }

        // 2. Сразу пишем в стор
        this.products = products;
        this.totalProducts = products.length;

        // 3. Обновляем LRU-кэш
        products.forEach((p) => this.cache.set(p.item, p));
        this.isProductsLoaded.set(key, true);
      } catch (e) {
        console.error("Ошибка загрузки товаров по группам:", e);
      } finally {
        this.loading = false;
      }
    },
    // async fetchUser() {
    //   const token = import.meta.client
    //     ? localStorage.getItem("token") || sessionStorage.getItem("token")
    //     : null;
    //   if (!token) return;

    //   this.loading = true;
    //   this.token = token;

    //   try {
    //     const res = await $fetch("/api/user/profile", {
    //       baseURL: useRuntimeConfig().public.apiBase,
    //       headers: {
    //         Authorization: `Bearer ${token}`,
    //       },
    //     });

    //     const data = await res.json();

    //     if (res.ok) {
    //       this.user = data;
    //     } else {
    //       this.logout();
    //     }
    //   } catch (e) {
    //     this.logout();
    //   } finally {
    //     this.loading = false;
    //   }
    // },
    async fetchGroups() {     
      this.loading = true;
      try {
        const res = await $fetch("/api/martex/groups", {
          baseURL: useRuntimeConfig().public.apiBase,
        });

        if (res.success) {
          this.groups = res.data || [];
          this.groupsLoaded = true;
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        this.loading = false;
      }
    },
    async searchByName(query) {
      const q = query?.trim();
      if (!q) {
        this.products = [];
        return;
      }

      const key = `search:${q.toUpperCase()}`;
      if (this.isProductsLoaded.has(key)) return;

      this.loading = true;
      try {
        // локальный поиск
        const res = await $fetch("/api/local/search", {
          baseURL: useRuntimeConfig().public.apiBase,
          query: { name: q, limit: 800 },
        });
        this.products = res;
        this.totalProducts = res.length;
        this.isProductsLoaded.set(key, true);
      } finally {
        this.loading = false;
      }
    },
    /**Выборка товаров по номеру OE */
    async searchByItemOe(itemOe) {
      if (!itemOe?.trim()) {
        this.products = [];
        return;
      }

      const key = `itemOe:${itemOe.trim().toUpperCase()}`;
      if (this.isProductsLoaded.has(key)) return;

      this.loading = true;
      try {
        // локальный поиск по itemOe
        const res = await $fetch("/api/local/products/by-itemOe", {
          baseURL: useRuntimeConfig().public.apiBase,
          query: { itemOe: itemOe.trim(), limit: 800 },
        });
        this.products = res;
        this.totalProducts = res.length;
        this.isProductsLoaded.set(key, true);
      } catch (e) {
        console.error("Ошибка поиска товаров по itemOe:", e);
      } finally {
        this.loading = false;
      }
    },
    async searchByItemOeOrName(itemOe, name) {
      if (!itemOe && !name) {
        this.products = [];
        return;
      }

      this.loading = true;
      try {
        // поиск по itemOe или name
        const res = await $fetch("/api/local/products/search", {
          baseURL: useRuntimeConfig().public.apiBase,
          query: { itemOe: itemOe?.trim(), name: name?.trim(), limit: 800 },
        });
        this.products = res;
        this.totalProducts = res.length;
      } catch (e) {
        console.error("Ошибка поиска товаров:", e);
      } finally {
        this.loading = false;
      }
    },
    //Выбор товаров с одинаковыми номерами ОЕ
    async fetchProductsByOe(itemOe) {
      if (!itemOe) {
        this.productsByOe = [];
        return;
      }

      const key = `productsByOe:${itemOe}`;
      if (this.isProductsLoaded.has(key)) return;

      this.loading = true;
      try {
        // локальный поиск товаров по коду OE
        const res = await $fetch("/api/local/products/by-itemOes", {
          baseURL: useRuntimeConfig().public.apiBase,
          query: { itemOe: itemOe },
        });
        this.productsByOe = res;

        this.isProductsLoaded.set(key, true);
      } catch (e) {
        console.error("Ошибка поиска товаров по коду OE:", e);
      } finally {
        this.loading = false;
      }
    },
    // Получение товара по itemId
    async fetchProductById(itemId) {
      if (!itemId) {
        this.products = [];
        return;
      }

      const key = `itemId:${itemId}`;

      this.loading = true;
      try {
        // локальный поиск товара по itemId
        const res = await $fetch("/api/local/products/by-itemId", {
          baseURL: useRuntimeConfig().public.apiBase,
          query: { itemId: itemId },
        });
        this.selectedProduct = res[0]; // Сохраняем результаты в сторе

        this.isProductsLoaded.set(key, true); // Обновляем флаг загрузки
      } catch (e) {
        console.error("Ошибка поиска товара по itemId:", e);
      } finally {
        this.loading = false;
      }
    },
    //Получение новых товаров
    async fetchNewProducts() {
      this.loading = true; // Устанавливаем индикатор загрузки в true
      try {
        // Выполняем запрос на сервер для получения 10 случайных товаров
        const res = await $fetch("/api/local/products/random", {
          baseURL: useRuntimeConfig().public.apiBase,
          query: { limit: 10 }, // Ограничение на 10 товаров
        });

        // Сохраняем результаты в newProducts
        this.newProducts = res;

        // Обновляем флаг загрузки новых товаров
        this.isNewProductsLoaded = true;
      } catch (e) {
        console.error("Ошибка загрузки новых товаров:", e);
      } finally {
        this.loading = false; // Устанавливаем индикатор загрузки в false
      }
    },
    //Поиск товара по itemId
    async findProductById(itemId) {
      if (!itemId) {
        this.products = [];
        return;
      }

      const key = `itemId:${itemId}`;

      this.loading = true;
      try {
        // локальный поиск товара по itemId
        const res = await $fetch("/api/local/products/by-itemId", {
          baseURL: useRuntimeConfig().public.apiBase,
          query: { itemId: itemId },
        });
        this.products = res; // Сохраняем результаты в сторе
        this.isProductsLoaded.set(key, true); // Обновляем флаг загрузки
      } catch (e) {
        console.error("Ошибка поиска товара по itemId:", e);
      } finally {
        this.loading = false;
      }
    },
  },
});
