// export default defineNuxtRouteMiddleware(async () => {
//   const userStore = useUserStore()
//   if (!userStore.user && localStorage.getItem('token')) {
//     await userStore.fetchUser()
//   }
// })
import { useUserStore } from "~/stores/user";

export default defineNuxtRouteMiddleware(async () => {
  const userStore = useUserStore();
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");

    if (!userStore.user && token) {
      await userStore.fetchUser();
    }
  }
});
