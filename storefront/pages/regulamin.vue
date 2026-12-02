<template>
  <div class="min-h-screen bg-white">
    <Breadcrumb :link-data="'Regulamin sklepu'" />
    <!-- Main Content -->
    <main class="py-8 min-h-[900px]">
      <div class="container mx-auto px-4 max-w-4xl">
        <!-- Header Section -->
        <div class="mb-8">
          <h1 class="text-4xl font-light text-blue-900 mb-4">
            Regulamin Sklepu ATTruck
          </h1>
          <div class="flex items-center text-gray-600 mb-6">
            <i class="fas fa-calendar-alt mr-2" />
            <span>Ostatnia aktualizacja: 28 lipca 2025</span>
          </div>
        </div>

        <!-- Table of Contents -->
        <div class="bg-gray-50 p-6 rounded-lg mb-8">
          <h2 class="text-xl font-medium text-gray-800 mb-4">Spis treści</h2>
          <ul class="space-y-2">
            <li>
              <a href="#section-1" class="text-blue-900 hover:text-blue-700 cursor-pointer">1. Postanowienia ogólne</a>
            </li>
            <li>
              <a href="#section-2" class="text-blue-900 hover:text-blue-700 cursor-pointer">2. Definicje</a>
            </li>
            <li>
              <a href="#section-3" class="text-blue-900 hover:text-blue-700 cursor-pointer">3. Zasady korzystania ze
                sklepu</a>
            </li>
            <li>
              <a href="#section-4" class="text-blue-900 hover:text-blue-700 cursor-pointer">4. Warunki zawierania
                umów</a>
            </li>
            <li>
              <a href="#section-5" class="text-blue-900 hover:text-blue-700 cursor-pointer">5. Ceny i Płatności</a>
            </li>
            <li>
              <a href="#section-6" class="text-blue-900 hover:text-blue-700 cursor-pointer">6. Dostawa</a>
            </li>
            <li>
              <a href="#section-7" class="text-blue-900 hover:text-blue-700 cursor-pointer">7. Prawo odstąpienia od
                umowy</a>
            </li>
            <li>
              <a href="#section-8" class="text-blue-900 hover:text-blue-700 cursor-pointer">8. Reklamacje i zwroty</a>
            </li>
            <li>
              <a href="#section-9" class="text-blue-900 hover:text-blue-700 cursor-pointer">9. Ochrona danych
                osobowych</a>
            </li>
            <li>
              <a href="#section-10" class="text-blue-900 hover:text-blue-700 cursor-pointer">10. Postanowienia
                końcowe</a>
            </li>
          </ul>
        </div>

        <!-- Terms Content -->
        <div class="prose prose-lg max-w-none">
          <!-- Section 1 -->
          <section id="section-1" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              1. Postanowienia ogólne
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                1.1. Niniejszy regulamin (zwany dalej „Regulaminem”) określa zasady korzystania ze sklepu internetowego
                dostępnego pod adresem attruck.com.pl (zwanego dalej „Sklepem”).
              </p>
              <p>
                1.2. Właścicielem Sklepu jest HALINA SUKIENNIK prowadząca działalność gospodarczą pod firmą HALINA
                SUKIENNIK AT TRUCK, z siedzibą przy ul. Portowa 23, 97-500 Radomsko, powiat radomszczański, gmina
                Radomsko, województwo łódzkie, Polska, NIP: 7721344578, REGON: 592146647 (zwana dalej „Sprzedawcą”).
              </p>
              <p>
                1.3. Regulamin skierowany jest do konsumentów oraz przedsiębiorców korzystających ze Sklepu (zwanych
                dalej „Klientami”).
              </p>
              <p>
                1.4. Sklep prowadzi sprzedaż części do ciężarówek za pośrednictwem sieci Internet.
              </p>
              <p>
                1.5. Korzystanie ze Sklepu oznacza akceptację niniejszego Regulaminu.
              </p>
            </div>
          </section>

          <!-- Section 2 -->
          <section id="section-2" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              2. Definicje
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                2.1. <strong>Sprzedawca</strong> - HALINA SUKIENNIK AT TRUCK, z siedzibą przy ul. Portowa 23, 97-500
                Radomsko, powiat radomszczański, gmina Radomsko, województwo łódzkie, Polska, NIP: 7721344578, REGON:
                592146647
              </p>
              <p>
                2.2. <strong>Klient</strong> - osoba fizyczna, osoba prawna lub jednostka organizacyjna niebędąca osobą
                prawną,
                której przepisy szczególne przyznają zdolność prawną, dokonująca zakupów w Sklepie.
              </p>
              <p>
                2.3. <strong>Konsument</strong> - osoba fizyczna dokonująca z przedsiębiorcą czynności prawnej
                niezwiązanej bezpośrednio z jej działalnością gospodarczą lub zawodową.
              </p>
              <p>
                2.4. <strong>Konto</strong> - indywidualne konto Klienta w Sklepie, umożliwiające składanie zamówień i
                zarządzanie danymi osobowymi.
              </p>
              <p>
                2.5. <strong>Sklep</strong> - sklep internetowy prowadzony przez Sprzedawcę pod adresem
                https://attruck.eu.
              </p>
              <p>
                2.6. <strong>Product</strong> - dostępna w Sklepie rzecz ruchoma/usługa będąca przedmiotem Umowy
                Sprzedaży między Klientem a Sprzedawcą, za zapłatą Ceny. Wszystkie Produkty prezentowane w Sklepie są
                wolne od wad fizycznych i prawnych oraz zostały legalnie wprowadzone na rynek polski.
              </p>
              <p>
                2.7. <strong>Koszyk</strong> - element oprogramowania Sklepu, w którym widoczne są wybrane przez Klienta
                Produkty do zakupu, a także istnieje możliwość ustalenia i modyfikacji danych Zamówienia, w
                szczególności ilości Produktów.
              </p>
              <p>
                2.8. <strong>Zamówienie</strong> - oświadczenie woli Klienta zmierzające do zawarcia umowy sprzedaży
                Produktów ze Sprzedawcą.
              </p>
              <p>
                2.9. <strong>Umowa sprzedaży</strong> - umowa zawarta między Sprzedawcą a Klientem za pośrednictwem
                Sklepu.
              </p>
            </div>
          </section>

          <!-- Section 3 -->
          <section id="section-3" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              3. Zasady korzystania ze sklepu
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                3.1. Aby korzystać ze Sklepu, Klient powinien posiadać:
              </p>
              <ul class="list-disc pl-6 space-y-2">
                <li>urządzenie z dostępem do Internetu,</li>
                <li>przeglądarkę internetową (np. Google Chrome, Mozilla Firefox, Safari) w aktualnej wersji,</li>
                <li>aktywny adress e-mail.</li>
              </ul>
              <p>
                3.2. Klient zobowiązany jest do:
              </p>
              <ul class="list-disc pl-6 space-y-2">
                <li>podawania prawdziwych danych podczas składania Zamówienia lub zakładania Konta,</li>
                <li>korzystania ze Sklepu zgodnie z przepisami prawa i zasadami Regulaminu,</li>
                <li>niepodejmowania działań mogących zakłócić funkcjonowanie Sklepu.</li>
              </ul>
              <p>
                3.3. Sprzedawca nie ponosi odpowiedzialności za problemy techniczne wynikające z nieodpowiedniego
                sprzętu lub oprogramowania po stronie Klienta.
              </p>
            </div>
          </section>

          <!-- Section 4 -->
          <section id="section-4" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              4. Warunki zawierania umów
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                4.1. Zamówienia można składać przez 24 godziny na dobę, 7 dni w tygodniu, za pośrednictwem strony
                internetowej Sklepu.
              </p>
              <p>4.2. Proces składania zamówienia obejmuje:</p>
              <ul class="list-disc pl-6 space-y-2">
                <li>Wybór Towaru i dodanie go do koszyka</li>
                <li>Uzupełnienie danych do dostawy i płatności</li>
                <li>Wybór sposobu dostawy i płatności</li>
                <li>Potwierdzenie zamówienia</li>
              </ul>
              <p>
                4.4. Po złożeniu Zamówienia Klient otrzymuje potwierdzenie na podany adress e-mail, zawierające
                szczegóły
                Zamówienia.
              </p>
              <p>
                4.5. Umowa sprzedaży zostaje zawarta z chwilą potwierdzenia przyjęcia Zamówienia przez Sprzedawcę.
              </p>
              <p>
                4.6. Sprzedawca zastrzega sobie prawo do weryfikacji Zamówienia i jego anulowania w przypadku braku
                możliwości realizacji (np. brak Produktu w magazynie).
              </p>
            </div>
          </section>

          <!-- Section 5 -->
          <section id="section-5" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              5. Ceny i Płatności
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>5.1. Ceny Produktów podane w Sklepie są wyrażone w polskich złotych (PLN) i zawierają podatek VAT.</p>
              <p>5.2. Cena Produktu nie obejmuje kosztów dostawy, które są podawane w trakcie składania Zamówienia.</p>
              <p>5.3. <strong>Sposoby płatności:</strong></p>
              <ul class="list-disc pl-6 space-y-2">
                <li>
                  Płatności online (BLIK, przelewy bankowe)
                </li>
                <li>Płatność przy odbiorze (za pobraniem)</li>
              </ul>
              <p>5.4. <strong>Sposoby dostawy:</strong></p>
              <ul class="list-disc pl-6 space-y-2">
                <li>Kurier - dostawa w ciągu 2-3 dni roboczych</li>
                <li>Paczkomaty - dostawa w ciągu 2-3 dni roboczych</li>
                <li>Odbiór osobisty - po wcześniejszym umówieniu</li>
              </ul>
              <p>
                5.5. Koszty dostawy są uzależnione od wybranego sposobu dostawy
                i wartości zamówienia. Darmowa dostawa przy zamówieniach powyżej
                300 zł.
              </p>
              <p>
                5.6. Ryzyko przypadkowej utraty lub uszkodzenia Towaru
                przechodzi na Kupującego z chwilą wydania Towaru.
              </p>
            </div>
          </section>
          <!-- Section 6 -->
          <section id="section-6" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              6. Dostawa
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                6.1. Dostawa Produktów realizowana jest na terenie Polski
              </p>
              <p>
                6.2. Dostępne metody dostawy oraz ich koszty są wskazywane w trakcie składania Zamówienia.
              </p>
              <p>6.3. Termin dostawy wynosi od 2 do 7 dni roboczych od momentu potwierdzenia Zamówienia, chyba że w
                opisie Produktu wskazano inaczej. </p>
              <p>
                6.4. Sprzedawca nie ponosi odpowiedzialności za opóźnienia wynikające z działania firm kurierskich.
              </p>
            </div>
          </section>
          <!-- Section 7 -->
          <section id="section-7" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              7. Prawo odstąpienia od umowy
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                7.1. Konsument ma prawo odstąpić od umowy sprzedaży bez podania przyczyny w terminie 14 dni od
                otrzymania Produktu.
              </p>
              <p>
                7.2. Aby skorzystać z prawa odstąpienia, Konsument powinien poinformować Sprzedawcę o decyzji w formie
                pisemnej, wysyłając oświadczenie na adress: HALINA SUKIENNIK AT TRUCK, ul. Portowa 23, 97-500 Radomsko,
                lub e-mailem (jeśli udostępniony).
              </p>
              <p>
                7.3. Produkt zwracany w ramach odstąpienia od umowy powinien być nieużywany, w oryginalnym opakowaniu i
                kompletny.
              </p>
              <p>
                7.4. Zwrot Produktu następuje na koszt Konsumenta.
              </p>
              <p>
                7.5. Sprzedawca zwraca Konsumentowi wszystkie dokonane płatności, w tym koszty dostawy (z wyjątkiem
                dodatkowych kosztów wynikających z wyboru droższej metody dostawy), w terminie 14 dni od otrzymania
                oświadczenia o odstąpieniu od umowy.
              </p>
            </div>
          </section>

          <!-- Section 8 -->
          <section id="section-8" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              8. Reklamacje i zwroty
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                8.1. Sprzedawca odpowiada za niezgodność Produktu z umową zgodnie z przepisami Kodeksu cywilnego.
              </p>
              <p>
                8.2. Reklamacje należy zgłaszać pisemnie na adress: HALINA SUKIENNIK AT TRUCK, ul. Portowa 23, 97-500
                Radomsko, lub e-mailem (jeśli udostępniony).
              </p>
              <p>8.3. <strong>Reklamacja powinna zawierać:</strong></p>
              <ul class="list-disc pl-6 space-y-2">
                <li>dane Klienta,</li>
                <li>opis niezgodności Produktu z umową,</li>
                <li>żądanie Klienta (np. naprawa, wymiana, zwrot pieniędzy).</li>
              </ul>
              <p>
                8.4. Sprzedawca rozpatruje reklamację w terminie 14 dni od jej otrzymania.
              </p>
              <p>
                8.5. W przypadku uznania reklamacji Sprzedawca pokrywa koszty przesyłki zwrotnej.
              </p>
            </div>
          </section>

          <!-- Section 9 -->
          <section id="section-9" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              9. Ochrona danych osobowych
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                9.1. Administratorem danych osobowych Klientów jest HALINA SUKIENNIK AT TRUCK.
              </p>
              <p>9.2. Dane osobowe są przetwarzane w celu:</p>
              <ul class="list-disc pl-6 space-y-2">
                <li>Realizacji zamówień</li>
                <li>Prowadzenia konta Kupującego</li>
                <li>Obsługi reklamacji i zwrotów</li>
                <li>Marketingu bezpośredniego (za zgodą)</li>
              </ul>
              <p>
                9.3. Klient ma prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania
                oraz wniesienia skargi do organu nadzorczego.
              </p>
              <p>
                9.4. Szczegółowe informacje dotyczące ochrony danych osobowych dostępne są w <a
                  href="/polityka-prywatnosci" class="text-blue-900 hover:text-blue-700 cursor-pointer">Polityce
                  Prywatności Sklepu</a>.
              </p>
            </div>
          </section>

          <!-- Section 10 -->
          <section id="section-10" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              10. Postanowienia końcowe
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                10.1. Regulamin wchodzi w życie z dniem publikacji na stronie Sklepu.
              </p>
              <p>
                10.2. Sprzedawca zastrzega sobie prawo do zmiany Regulaminu. Zmiany nie mają wpływu na Zamówienia
                złożone przed ich wprowadzeniem.
              </p>
              <p>
                10.3. W sprawach nieuregulowanych niniejszym Regulaminem mają zastosowanie przepisy Kodeksu cywilnego,
                Ustawy o prawach konsumenta oraz inne obowiązujące przepisy prawa polskiego.
              </p>
              <p>
                10.4. Wszelkie spory między Sprzedawcą a Klientem będą rozstrzygane polubownie, a w przypadku braku
                porozumienia – przez sąd właściwy dla siedziby Sprzedawcy.
              </p>
              <p>
                10.5. Regulamin dostępny jest na stronie Sklepu pod adresem https://attruck.eu/regulamin/.
              </p>
            </div>
          </section>
        </div>

        <!-- Contact Information -->
        <div class="bg-blue-50 p-6 rounded-lg mt-12">
          <h3 class="text-xl font-medium text-blue-900 mb-4">
            Dane kontaktowe
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 class="font-medium text-gray-800 mb-2">HALINA SUKIENNIK AT TRUCK</h4>
              <div class="space-y-1 text-gray-600">
                <p>
                  <i class="fas fa-map-marker-alt w-4 mr-2" />ul. Portowa 23, 97-500 Radomsko
                </p>
                <p><i class="fas fa-phone w-4 mr-2" />+48 123 456 789</p>
                <p>
                  <i class="fas fa-envelope w-4 mr-2" />{{ mainEmail }}
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  </div>

</template>

<script setup>
import useHeadRegulamin from '~/composables/useHead/useHeadRegulamin';

useHeadRegulamin();
const config = useRuntimeConfig()
const mainEmail = config.public.mainEmail
</script>