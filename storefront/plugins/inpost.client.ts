// plugins/inpost.client.ts
import { defineNuxtPlugin } from '#imports';

export default defineNuxtPlugin((nuxtApp) => {
  if (process.client) {
    // Создаем промис для отслеживания загрузки скрипта
    const loadScript = () => {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://geowidget.inpost.pl/inpost-geowidget.js';
        script.async = true;
        script.onload = () => {
          console.log('InPost Geowidget SDK загружен');
          resolve(window.InpostGeowidget);
        };
        script.onerror = () => {
          console.error('Ошибка загрузки InPost Geowidget SDK');
          reject(new Error('Failed to load InPost Geowidget SDK'));
        };
        document.head.appendChild(script);
      });
    };

    return {
      provide: {
        inpost: async () => {
          try {
            const InpostGeowidget = await loadScript();
            if (InpostGeowidget) {
              return InpostGeowidget;
            }
            console.error('InPost Geowidget SDK не доступен');
            return null;
          } catch (error) {
            console.error('Ошибка при загрузке InPost SDK:', error);
            return null;
          }
        },
      },
    };
  }
});