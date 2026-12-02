<template>
  <div class="min-h-screen bg-white">
    <Breadcrumb :link-data="'Polityka prywatności'" />
    <!-- Main Content -->
    <main class="py-8 min-h-[900px]">
      <div class="container mx-auto px-4 max-w-4xl">
        <!-- Header Section -->
        <div class="mb-8">
          <h1 class="text-4xl font-light text-blue-900 mb-4">
            Polityka prywatności
          </h1>
          <div class="flex items-center text-gray-600 mb-6">
            <i class="fas fa-calendar-alt mr-2" />
            <span>Ostatnia aktualizacja: 28 lipca 2025</span>
          </div>
          <p class="mt-2">
            Polityka prywatności opisuje zasady przetwarzania przez nas informacji na Twój temat, w tym danych osobowych
            oraz ciasteczek, czyli tzw. cookies.
          </p>

        </div>

        <!-- Table of Contents -->
        <div class="bg-gray-50 p-6 rounded-lg mb-8">
          <h2 class="text-xl font-medium text-gray-800 mb-4">Spis treści</h2>
          <ul class="space-y-2">
            <li>
              <a href="#section-1" class="text-blue-900 hover:text-blue-700 cursor-pointer">1. Informacje ogólne</a>
            </li>
            <li>
              <a href="#section-2" class="text-blue-900 hover:text-blue-700 cursor-pointer">2. Wybrane metody ochrony
                danych stosowane przez Operatora</a>
            </li>
            <li>
              <a href="#section-3" class="text-blue-900 hover:text-blue-700 cursor-pointer">3. Hosting</a>
            </li>
            <li>
              <a href="#section-4" class="text-blue-900 hover:text-blue-700 cursor-pointer">4. Twoje prawa i dodatkowe
                informacje o sposobie wykorzystania danych</a>
            </li>
            <li>
              <a href="#section-5" class="text-blue-900 hover:text-blue-700 cursor-pointer">5. Informacje w
                formularzach</a>
            </li>
            <li>
              <a href="#section-6" class="text-blue-900 hover:text-blue-700 cursor-pointer">6. Logi Administratora</a>
            </li>
            <li>
              <a href="#section-7" class="text-blue-900 hover:text-blue-700 cursor-pointer">7. Istotne techniki
                marketingowe</a>
            </li>
            <li>
              <a href="#section-8" class="text-blue-900 hover:text-blue-700 cursor-pointer">8. Informacja o plikach
                cookies</a>
            </li>
            <li>
              <a href="#section-9" class="text-blue-900 hover:text-blue-700 cursor-pointer">9. Zarządzanie plikami
                cookies - jak w praktyce wyrażać i cofać zgodę?</a>
            </li>
          </ul>
        </div>

        <!-- Terms Content -->
        <div class="prose prose-lg max-w-none">
          <!-- Section 1 -->
          <section id="section-1" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              1. Informacje ogólne
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                1.1. Niniejsza polityka dotyczy Serwisu www, funkcjonującego pod adresem url: https://attruck.eu
              </p>
              <p>
                1.2. Operatorem serwisu oraz Administratorem danych osobowych jest: HALINA SUKIENNIK ul. Portowej 23,
                97-500 Radomsko.
              </p>
              <p>
                1.3. Adres kontaktowy poczty elektronicznej operatora: {{mainEmail}}.
              </p>
              <p>
                1.4. Operator jest Administratorem Twoich danych osobowych w odniesieniu do danych podanych dobrowolnie
                w Serwisie.
              </p>
              <p>
                1.5. Serwis wykorzystuje dane osobowe w następujących celach:
              </p>
              <ul class="list-disc pl-6 space-y-2">
                <li>Obsługa zapytań przez formularz</li>
                <li>Przygotowanie, pakowanie, wysyłka towarów</li>
                <li>Realizacja zamówionych usług</li>
              </ul>
              <p>
                1.6. Serwis realizuje funkcje pozyskiwania informacji o użytkownikach i ich zachowaniu w następujący
                sposób:
              </p>
              <ul class="list-disc pl-6 space-y-2">
                <li>Poprzez dobrowolnie wprowadzone w formularzach dane, które zostają wprowadzone do systemów
                  Operatora.</li>
                <li>Poprzez zapisywanie w urządzeniach końcowych plików cookie (tzw. „ciasteczka”).</li>
              </ul>
            </div>
          </section>

          <!-- Section 2 -->
          <section id="section-2" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              2. Wybrane metody ochrony danych stosowane przez Operatora
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                2.1. Miejsca logowania i wprowadzania danych osobowych są chronione w warstwie transmisji (certyfikat
                SSL). Dzięki temu dane osobowe i dane logowania, wprowadzone na stronie, zostają zaszyfrowane w
                komputerze użytkownika i mogą być odczytane jedynie na docelowym serwerze.
              </p>
              <p>
                2.2. Dane osobowe przechowywane w bazie danych są zaszyfrowane w taki sposób, że jedynie posiadający
                Operator klucz może je odczytać. Dzięki temu dane są chronione na wypadek wykradzenia bazy danych z
                serwera.
              </p>
              <p>
                2.3. Hasła użytkowników są przechowywane w postaci hashowanej. Funkcja hashująca działa jednokierunkowo
                - nie jest możliwe odwrócenie jej działania, co stanowi obecnie współczesny standard w zakresie
                przechowywania haseł użytkowników.
              </p>
              <p>
                2.4. Operator okresowo zmienia swoje hasła administracyjne.
              </p>
              <p>
                2.5. W celu ochrony danych Operator regularnie wykonuje kopie bezpieczeństwa.
              </p>
              <p>
                2.6. Istotnym elementem ochrony danych jest regularna aktualizacja wszelkiego oprogramowania,
                wykorzystywanego przez Operatora do przetwarzania danych osobowych, co w szczególności oznacza regularne
                aktualizacje komponentów programistycznych.
              </p>
            </div>
          </section>

          <!-- Section 3 -->
          <section id="section-3" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              3. Hosting
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                3.1. Serwis jest hostowany (technicznie utrzymywany) na serwerach operatora: cyberFolks.pl
              </p>
              <p>
                3.2. Firma hostingowa w celu zapewnienia niezawodności technicznej prowadzi logi na poziomie serwera.
                Zapisowi mogą podlegać:
              </p>
              <ul class="list-disc pl-6 space-y-2">
                <li>zasoby określone identyfikatorem URL (adresy żądanych zasobów – stron, plików),</li>
                <li>czas nadejścia zapytania,</li>
                <li>czas wysłania odpowiedzi,</li>
                <li>nazwę stacji klienta – identyfikacja realizowana przez protokół HTTP,</li>
                <li>informacje o błędach jakie nastąpiły przy realizacji transakcji HTTP,</li>
                <li>adress URL strony poprzednio odwiedzanej przez użytkownika (referer link) – w przypadku gdy przejście
                  do Serwisu nastąpiło przez odnośnik,</li>
                <li>informacje o przeglądarce użytkownika,</li>
                <li>informacje o adresie IP,</li>
                <li>informacje diagnostyczne związane z procesem samodzielnego zamawiania usług poprzez rejestratory na
                  stronie,</li>
                <li>informacje związane z obsługą poczty elektronicznej kierowanej do Operatora oraz wysyłanej przez
                  Operatora.</li>
              </ul>
            </div>
          </section>

          <!-- Section 4 -->
          <section id="section-4" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              4. Twoje prawa i dodatkowe informacje o sposobie wykorzystania danych
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>4.1. W niektórych sytuacjach Administrator ma prawo przekazywać Twoje dane osobowe innym odbiorcom,
                jeśli będzie to niezbędne do wykonania zawartej z Tobą umowy lub do zrealizowania obowiązków ciążących
                na Administratorze. Dotyczy to takich grup odbiorców:</p>
              <ul class="list-disc pl-6 space-y-2">
                <li>kurierzy</li>
                <li>banki</li>
                <li>operatorzy płatności</li>
                <li>upoważnieni pracownicy i współpracownicy, którzy korzystają z danych w celu realizacji celu
                  działania strony</li>
              </ul>
              <p>4.2. Twoje dane osobowe przetwarzane przez Administratora nie dłużej, niż jest to konieczne do
                wykonania związanych z nimi czynności określonych osobnymi przepisami (np. o prowadzeniu rachunkowości).
                W odniesieniu do danych marketingowych dane nie będą przetwarzane dłużej niż przez 3 lata.</p>
              <p>4.3. Przysługuje Ci prawo żądania od Administratora:</p>
              <ul class="list-disc pl-6 space-y-2">
                <li>dostępu do danych osobowych Ciebie dotyczących,</li>
                <li>ich sprostowania,</li>
                <li>usunięcia,</li>
                <li>ograniczenia przetwarzania,</li>
                <li>oraz przenoszenia danych.</li>
              </ul>
              <p>
                4.4. Przysługuje Ci prawo do złożenia sprzeciwu w zakresie przetwarzania wskazanego w pkt 3.2 wobec
                przetwarzania danych osobowych w celu wykonania prawnie uzasadnionych interesów realizowanych przez
                Administratora, w tym profilowania, przy czym prawo sprzeciwu nie będzie mogło być wykonane w przypadku
                istnienia ważnych prawnie uzasadnionych podstaw do przetwarzania, nadrzędnych wobec Ciebie interesów,
                praw i wolności, w szczególności ustalenia, dochodzenia lub obrony roszczeń.
              </p>
              <p>
                4.5. Na działania Administratora przysługuje skarga do Prezesa Urzędu Ochrony Danych Osobowych, ul.
                Stawki 2, 00-193 Warszawa.
              </p>
              <p>
                4.6. Podanie danych osobowych jest dobrowolne, lecz niezbędne do obsługi Serwisu.
              </p>
              <p>
                4.7. W stosunku do Ciebie mogą być podejmowane czynności polegające na zautomatyzowanym podejmowaniu
                decyzji, w tym profilowaniu w celu świadczenia usług w ramach zawartej umowy oraz w celu prowadzenia
                przez Administratora marketingu bezpośredniego.
              </p>
              <p>
                4.8. Dane osobowe nie są przekazywane od krajów trzecich w rozumieniu przepisów o ochronie danych
                osobowych. Oznacza to, że nie przesyłamy ich poza teren Unii Europejskiej.
              </p>
            </div>
          </section>

          <!-- Section 5 -->
          <section id="section-5" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              5. Informacje w formularzach
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>5.1. Serwis zbiera informacje podane dobrowolnie przez użytkownika, w tym dane osobowe, o ile zostaną
                one podane.</p>
              <p>5.2. Serwis może zapisać informacje o parametrach połączenia (oznaczenie czasu, adress IP).</p>
              <p>5.3. Serwis, w niektórych wypadkach, może zapisać informację ułatwiającą powiązanie danych w formularzu
                z adresem e-mail użytkownika wypełniającego formularz. W takim wypadku adress e-mail użytkownika pojawia
                się wewnątrz adresu url strony zawierającej formularz.</p>
              <p>5.4. Dane podane w formularzu są przetwarzane w celu wynikającym z funkcji konkretnego formularza, np.
                w celu dokonania procesu obsługi zgłoszenia serwisowego lub kontaktu handlowego, rejestracji usług itp.
                Każdorazowo kontekst i opis formularza w czytelny sposób informuje, do czego on służy.</p>
            </div>
          </section>
          <!-- Section 6 -->
          <section id="section-6" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              6. Logi Administratora
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                6.1. Informacje zachowaniu użytkowników w serwisie mogą podlegać logowaniu. Dane te są wykorzystywane w
                celu administrowania serwisem.
              </p>
            </div>
          </section>
          <!-- Section 7 -->
          <section id="section-7" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              7. Istotne techniki marketingowe
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                7.1. Operator stosuje analizę statystyczną ruchu na stronie, poprzez Google Analytics (Google Inc. z
                siedzibą w USA). Operator nie przekazuje do operatora tej usługi danych osobowych, a jedynie
                zanonimizowane informacje. Usługa bazuje na wykorzystaniu ciasteczek w urządzeniu końcowym użytkownika.
                W zakresie informacji o preferencjach użytkownika gromadzonych przez sieć reklamową Google użytkownik
                może przeglądać i edytować informacje wynikające z plików cookies przy pomocy narzędzia:
                https://www.google.com/ads/preferences/
              </p>
            </div>
          </section>

          <!-- Section 8 -->
          <section id="section-8" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              8. Informacja o plikach cookies
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                8.1. Serwis korzysta z plików cookies.
              </p>
              <p>
                8.2. Pliki cookies (tzw. „ciasteczka”) stanowią dane informatyczne, w szczególności pliki tekstowe,
                które przechowywane są w urządzeniu końcowym Użytkownika Serwisu i przeznaczone są do korzystania ze
                stron internetowych Serwisu. Cookies zazwyczaj zawierają nazwę strony internetowej, z której pochodzą,
                czas przechowywania ich na urządzeniu końcowym oraz unikalny numer.
              </p>
              <p>
                8.3. Podmiotem zamieszczającym na urządzeniu końcowym Użytkownika Serwisu pliki cookies oraz uzyskującym
                do nich dostęp jest operator Serwisu.
              </p>
              <p>8.4. Pliki cookies wykorzystywane są w następujących celach:</p>
              <ul class="list-disc pl-6 space-y-2">
                <li>utrzymanie sesji użytkownika Serwisu (po zalogowaniu), dzięki której użytkownik nie musi na każdej
                  podstronie Serwisu ponownie wpisywać loginu i hasła;</li>
                <li>realizacji celów określonych powyżej w części "Istotne techniki marketingowe";</li>
              </ul>
              <p>
                8.5. W ramach Serwisu stosowane są dwa zasadnicze rodzaje plików cookies: „sesyjne” (session cookies)
                oraz „stałe” (persistent cookies). Cookies „sesyjne” są plikami tymczasowymi, które przechowywane są w
                urządzeniu końcowym Użytkownika do czasu wylogowania, opuszczenia strony internetowej lub wyłączenia
                oprogramowania (przeglądarki internetowej). „Stałe” pliki cookies przechowywane są w urządzeniu końcowym
                Użytkownika przez czas określony w parametrach plików cookies lub do czasu ich usunięcia przez
                Użytkownika.
              </p>
              <p>
                Oprogramowanie do przeglądania stron internetowych (przeglądarka internetowa) zazwyczaj domyślnie
                dopuszcza przechowywanie plików cookies w urządzeniu końcowym Użytkownika. Użytkownicy Serwisu mogą
                dokonać zmiany ustawień w tym zakresie. Przeglądarka internetowa umożliwia usunięcie plików cookies.
                Możliwe jest także automatyczne blokowanie plików cookies Szczegółowe informacje na ten temat zawiera
                pomoc lub dokumentacja przeglądarki internetowej.
              </p>
              <p>
                Ograniczenia stosowania plików cookies mogą wpłynąć na niektóre funkcjonalności dostępne na stronach
                internetowych Serwisu.
              </p>
              <p>
                Pliki cookies zamieszczane w urządzeniu końcowym Użytkownika Serwisu wykorzystywane mogą być również
                przez współpracujące z operatorem Serwisu podmioty, w szczególności dotyczy to firm: Google (Google Inc.
                z siedzibą w USA), Facebook (Facebook Inc. z siedzibą w USA), Twitter (Twitter Inc. z siedzibą w USA).
              </p>
            </div>
          </section>

          <!-- Section 9 -->
          <section id="section-9" class="mb-12">
            <h2 class="text-2xl font-medium text-blue-900 mb-6 border-b border-gray-200 pb-2">
              9. Zarządzanie plikami cookies – jak w praktyce wyrażać i cofać zgodę?
            </h2>
            <div class="space-y-4 text-gray-700 leading-relaxed">
              <p>
                9.1. Jeśli użytkownik nie chce otrzymywać plików cookies, może zmienić ustawienia przeglądarki.
                Zastrzegamy, że wyłączenie obsługi plików cookies niezbędnych dla procesów uwierzytelniania,
                bezpieczeństwa, utrzymania preferencji użytkownika może utrudnić, a w skrajnych przypadkach może
                uniemożliwić korzystanie ze stron www
              </p>
              <p>9.2. W celu zarządzania ustawienia cookies wybierz z listy poniżej przeglądarkę internetową, której
                używasz i postępuj zgodnie z instrukcjami:</p>
              <ul class="list-disc pl-6 space-y-2">
                <li>Edge</li>
                <li>Internet Explorer</li>
                <li>Chrome</li>
                <li>Safari</li>
                <li>Firefox</li>
                <li>Opera</li>
              </ul>
              <p>
                Urządzenia mobilne:
              </p>
              <ul class="list-disc pl-6 space-y-2">
                <li>Android</li>
                <li>Safari (iOS)</li>
                <li>Windows Phone</li>
              </ul>
            </div>
          </section>

        </div>
      </div>
    </main>
  </div>

</template>

<script setup>
import useHeadPolityka from '~/composables/useHead/useHeadPolityka';

useHeadPolityka();
const config = useRuntimeConfig()
const mainEmail = config.public.mainEmail
</script>