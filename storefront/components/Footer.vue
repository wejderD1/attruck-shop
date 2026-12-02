<template>
    <footer class="bg-gray-900 text-white pt-12 pb-6">
        <div class="container mx-auto px-4">
            <div class="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <!-- LOGO + SOCIALS -->
                <div class="col-span-5 md:col-span-5 lg:col-span-1 flex flex-col items-start mb-6 md:mb-4 lg:mb-0">
                    <h3 class="text-xl font-light mb-4">ATTruck</h3>
                    <p class="text-gray-400 mb-4 md:block hidden">
                        Zaufaj naszemu doświadczeniu i profesjonalizmowi. Skontaktuj się z nami już dziś i przekonaj
                        się, dlaczego jesteśmy najlepszym wyborem!
                    </p>
                    <div class="flex space-x-4">
                        <a href="https://www.facebook.com/profile.php?id=61581629101313" target="_blank"
                            class="text-gray-400 hover:text-white">
                            <i class="fab fa-facebook-f" />
                        </a>    
                        <a href="https://www.instagram.com/attruck_sklep/" class="text-gray-400 hover:text-white">
                            <i class="fab fa-instagram" />
                        </a>
                        <a href="#" class="text-gray-400 hover:text-white">
                            <i class="fab fa-youtube" />
                        </a>
                    </div>
                </div>

                <!-- MENUS -->
                <div class="col-span-5 md:col-span-5 lg:col-span-3 flex flex-col md:flex-row md:justify-between gap-6">
                    <FooterMenu :menu-items="informacje" menu-title="Informacja" class="flex-1" />
                    <FooterMenu :menu-items="regulaminy" menu-title="Obsługa klienta" class="flex-1" />
                    <FooterMenu :menu-items="partners" menu-title="Partnery" class="flex-1" />
                </div>

                <!-- CONTACTS -->
                <div class="col-span-5 md:col-span-5 lg:col-span-1 mt-8 lg:mt-0">
                    <h3 class="text-xl font-light mb-4">Kontakt</h3>
                    <ul class="space-y-2 text-gray-400 text-sm">
                        <li class="flex items-start">
                            <i class="fas fa-map-marker-alt mt-1 mr-3" />
                            97-500, Radomsko, ul.Portowa 23
                        </li>
                        <li class="flex items-center">
                            <i class="fas fa-phone-alt mr-3" />
                            +48 509 753 222, +48 501 598 757
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-envelope mr-3" />
                            <div class="flex flex-col">
                                <span>{{mainEmail}}</span>
                                <span>agnieszka@attruck.pl</span>
                                <span>beata@attruck.pl</span>
                            </div>
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-clock mr-3" />
                            <div class="flex flex-col">
                                <span>poniedziałek–piątek 7:00–18:00</span>
                                <span>sobota 7:00–13:00</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            <hr class="border-gray-800 my-8" />

            <div class="flex flex-col md:flex-row justify-between items-center">
                <p class="text-gray-400 text-sm mb-4 md:mb-0">© 2025 ATTruck. Wszelkie prawa zastrzeżone..</p>
                <div class="flex space-x-3 mt-4 md:mt-0">
                    <i class="fab fa-cc-visa text-2xl text-gray-400" />
                    <i class="fab fa-cc-mastercard text-2xl text-gray-400" />
                    <i class="fab fa-cc-amex text-2xl text-gray-400" />
                    <i class="fab fa-cc-paypal text-2xl text-gray-400" />
                </div>
            </div>
        </div>
    </footer>
</template>



<script setup>
import FooterMenu from './FooterMenu.vue';

const config = useRuntimeConfig()
const mainEmail = config.public.mainEmail

const regulaminy = ref([
    {
        link: "/regulamin",
        label: "Regulamin sklepu"
    },
    {
        link: "/polityka-prywatnosci",
        label: "Polityka prywatności"
    }
]);

const informacje = ref([
    {
        link: "/about",
        label: "O nas"
    },
    {
        link: "/kontakt",
        label: "Kontakty"
    },
    // {
    //     link: "#",
    //     label: "Moje konto"
    // },
    {
        link: "/cart",
        label: "Koszyk"
    }
]);
const partners = ref([
    {
        link: "https://eraebike.com.pl",
        label: `"Era E-Bike" - rowery elektryczne"`
    },
    {
        link: "https://awokids.pl",
        label: `"AWO Kids - sklep ubrań dla dzieczi"`
    },
]);
</script>

<style scoped>
.child2 {
    grid-column: span 3 / span 3;
}
</style>