import { ref } from "vue";
import { useRuntimeConfig, navigateTo } from "#app";

export function useAuth() {
  const config = useRuntimeConfig();
  const apiBase = config.public.apiBase;

  const useStore = useUserStore();
  // Form state
  const email = ref("");
  const password = ref("");
  const rememberMe = ref(false);
  const showPassword = ref(false);

  // Loading state
  const isLoading = ref(false);
  const error = ref(null);
  const success = ref(false);

  // Error states
  const emailError = ref("");
  const passwordError = ref("");

  // Email validate
  const validateEmail = (val) => {
    const email = val?.trim() || "";
    let isValid = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      emailError.value = "Wymagany jest adress e-mail";
      isValid = false;
    } else if (!emailRegex.test(email)) {
      emailError.value = "Wprowadź prawidłowy adress e-mail";
      isValid = false;
    } else {
      emailError.value = "";
    }

    return isValid;
  };

  // Password validate
  const validatePassword = (val) => {
    const password = val?.trim();
    let isValid = true;

    if (!password) {
      passwordError.value = "Wymagane jest hasło";
      isValid = false;
    } else if (password.length < 8) {
      passwordError.value = "Hasło musi składać się z co najmniej 8 znaków";
      isValid = false;
    } else {
      passwordError.value = "";
    }

    return isValid;
  };

  // Form validation
  const validateForm = () => {
    let isValid = true;
    if (!validateEmail(email.value)) isValid = false;
    if (!validatePassword(password.value)) isValid = false;
    return isValid;
  };

  // Register hundler
  const register = async (formData) => {
    isLoading.value = true;
    error.value = null;
    emailError.value = "";
    success.value = false;

    try {
      const res = await $fetch(`${apiBase}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest", // Дополнительный заголовок для безопасности
        },
        body: formData,
        credentials: "include",
      });

      success.value = true;
      return res; // Возвращаем { message, user } для компонента
    } catch (e) {
      if (
        e.status === 400 &&
        e.data?.message?.startsWith("Email już istnieje")
      ) {
        emailError.value = e.data.message;
      } else {
        error.value = e.data?.message || "Błąd rejestracji";
      }
      throw new Error(error.value || emailError.value); // Пробрасываем ошибку
    } finally {
      isLoading.value = false;
    }
  };
  // Form submission
  const login = async () => {
    if (!validateForm()) return;

    isLoading.value = true;
    error.value = null;
    emailError.value = "";
    passwordError.value = "";

    try {
      const config = useRuntimeConfig();
      const apiBase = config.public.apiBase;
      const res = await $fetch(`${apiBase}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: {
          email: email.value,
          haslo: password.value,
        },
        credentials: "include",
      });

      const { user } = res;

      useStore.setUser(user);
      const cartStore = useCartStore();
      await cartStore.fetchCart();

      email.value = "";
      password.value = "";
      success.value = true;

      await navigateTo("/");

      return { user };
    } catch (e) {
      if (e.status === 401 || e.status === 400) {
        passwordError.value =
          e.data?.message || "Nie prawidłowe dane użytkownika";
      } else if (e.status === 403) {
        emailError.value = "Email nie został potwierdzony";
      } else {
        error.value = e.data?.message || "Wystąpił błąd";
      }
    } finally {
      isLoading.value = false;
    }
  };

  const refreshAccessToken = async () => {
    try {
      await $fetch(`${apiBase}/api/auth/refresh-token`, {
        method: "POST",
        credentials: "include", // обязательно, чтобы куки шли на сервер
      });

      // После успешного обновления, можем обновить токен в Pinia
      return true;
    } catch (err) {
      // Если обновление не удалось, делаем logout
      await useStore.logout();
      return false;
    }
  };

  const logout = async () => {
    await $fetch(`${apiBase}/api/auth/logout`, {
      method: "POST",
      credentials: "include",
    });

    useStore.setUser(null);
  };

  return {
    email,
    password,
    rememberMe,
    showPassword,
    isLoading,
    emailError,
    passwordError,
    validateEmail,
    validatePassword,
    validateForm,
    login,
    register,
    refreshAccessToken,
    logout,
    error,
  };
}
