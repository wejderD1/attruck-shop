// plugins/sync-token.client.js
export default defineNuxtPlugin(() => {
  const userStore = useUserStore();

  // читаем из хранилищ, как раньше
  const token = localStorage.getItem('token') || sessionStorage.getItem('token');

  if (token) {
    // 1) кладём в cookie, чтобы SSR тоже видел
    const tokenCookie = useCookie('auth-token', { maxAge: 60 * 60 * 24 * 7 });
    tokenCookie.value = token;

    // 2) обновляем стор (если там ещё пусто)
    userStore.token = token;
  }
})