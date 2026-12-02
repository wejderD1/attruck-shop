// stores/order.js
import { defineStore } from "pinia";

export const useOrderStore = defineStore("order", {
  state: () => ({
    cartItems: [], // Товары в корзине
    totalAmount: 0, // Общая сумма заказа
    deliveryInfo: {
      deliveryMethod: "pickup", // Метод доставки (по умолчанию 'pickup')
      deliveryCost: 0, // Метод доставки (по умолчанию 'pickup')
    },
    shippingInfo: {
      fullName: "",
      address: "",
      city: "",
      state: "",
      code: "",
      phone: "",
      email: "",
    }, // Информация о доставке
    inpostDetails: {},
    paymentMethod: "p24", // Метод оплаты (по умолчанию 'card')
  }),
  actions: {
    // Добавить товары в корзину
    setCartItems(items) {
      this.cartItems = items;
    },
    // Установить общую сумму заказа
    setTotalAmount(amount) {
      if (typeof amount !== "number" || isNaN(amount)) {
        console.error("Invalid amount:", amount);
        return;
      }
      this.totalAmount = amount.toFixed(2);
    },
    // Установить метод доставки
    setDeliveryMethod(method) {
      this.deliveryInfo.deliveryMethod = method;
      if (method === 'pickup') {
        this.setDeliveryCost(0);
      }
      if (method === 'inpost') {
        this.setDeliveryCost(19.99);
      }
      if (method === 'courier') {
        this.setDeliveryCost(21.99);
      }
    },
    setDeliveryCost(cost) {
      this.deliveryInfo.deliveryCost = cost;
    },
    // Установить информацию о доставке
    setShippingInfo(info) {
      this.shippingInfo = info;
    },
    // Установить метод оплаты
    setPaymentMethod(method) {
      this.paymentMethod = method;
    },
    setInpostDetails(data) {
      if (!data) return;
      this.inpostDetails = data;
    },
    clearInpostDetails() {
      this.inpostDetails = {};
    },
    clearOrder() {
      this.setCartItems([]);
      this.setDeliveryMethod("pickup");
      this.setDeliveryCost(0);
      this.setTotalAmount(0);
      this.setPaymentMethod("p24");
      this.clearInpostDetails();
      this.setShippingInfo({});
    },
  },
  persist: true, // Включаем сохранение состояния
});
