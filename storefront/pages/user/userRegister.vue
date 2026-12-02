<template>
  <!-- Main Content -->
  <div class="container mx-auto px-4 py-8 min-h-[calc(100vh-60px-320px)]">
    <div class="flex justify-between items-center mb-8">
      <PageTitle title-text="Utwórz konto" />
      <NuxtLink
        to="/"
        data-readdy="true"
        class="text-blue-900 hover:text-blue-700 flex items-center cursor-pointer"
      >
        <i class="fas fa-arrow-left mr-2"></i> Powrót do strony głównej
      </NuxtLink>
    </div>
    <div class="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8">
      <p class="text-gray-600 mb-6">
        Utwórz konto, aby uzyskać dostęp do spersonalizowanych funkcji, takich
        jak historia zamówień, zapisane adresy i lista życzeń. Ponadto możesz
        cieszyć się szybszą realizacją przyszłych zamówień.
      </p>
      <!-- Общая ошибка -->
      <div v-if="error && !emailError" class="text-red-500 text-sm mb-4">
        {{ error }}
      </div>
      <form @submit.prevent="submitForm" class="space-y-6">
        <!-- Name Field -->
        <div>
          <label
            for="fullName"
            class="block text-sm font-medium text-gray-700 mb-1"
            >Imię i nazwisko<span class="text-red-500">*</span></label
          >
          <div class="relative">
            <input
              id="fullName"
              type="text"
              v-model="form.fullName"
              :class="[
                'w-full p-3 border rounded-lg focus:outline-none focus:ring-2 text-sm',
                errors.fullName
                  ? 'border-red-300 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500',
              ]"
              @blur="validateField('fullName')"
              @input="clearError('fullName')"
              placeholder="Wpisz swoje imię i nazwisko"
            />
            <div v-if="errors.fullName" class="text-red-500 text-sm mt-1">
              {{ errors.fullName }}
            </div>
          </div>
        </div>
        <!-- Email Field -->
        <div>
          <label
            for="email"
            class="block text-sm font-medium text-gray-700 mb-1"
            >Adres e-mail <span class="text-red-500">*</span></label
          >
          <div class="relative">
            <input
              id="email"
              type="email"
              v-model="form.email"
              :class="[
                'w-full p-3 border rounded-lg focus:outline-none focus:ring-2 text-sm',
                errors.email || emailError
                  ? 'border-red-300 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500',
              ]"
              @blur="validateField('email')"
              @input="clearError('email')"
              placeholder="Wprowadź swój adress e-mail"
            />
            <div
              v-if="errors.email || emailError"
              class="text-red-500 text-sm mt-1"
            >
              {{ errors.email || emailError }}
            </div>
          </div>
        </div>
        <!-- Password Field -->
        <div>
          <label
            for="password"
            class="block text-sm font-medium text-gray-700 mb-1"
            >Hasło<span class="text-red-500">*</span></label
          >
          <div class="relative">
            <div class="relative">
              <input
                id="password"
                :type="showPassword ? 'text' : 'password'"
                v-model="form.password"
                :class="[
                  'w-full p-3 border rounded-lg focus:outline-none focus:ring-2 text-sm pr-10',
                  errors.password
                    ? 'border-red-300 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500',
                ]"
                @blur="validateField('password')"
                @input="validatePasswordStrength"
                placeholder="Utwórz hasło"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="btn-eye absolute right-3 top-1/2 text-gray-500 hover:text-gray-700 !rounded-button whitespace-nowrap cursor-pointer"
              >
                <i
                  :class="!showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"
                ></i>
              </button>
            </div>
            <div v-if="errors.password" class="text-red-500 text-sm mt-1">
              {{ errors.password }}
            </div>
            <!-- Password Strength Indicator -->
            <div class="mt-2" v-if="form.password">
              <div class="flex items-center mb-1">
                <div class="text-sm text-gray-600 mr-2">Siła hasła:</div>
                <div class="text-sm font-medium" :class="passwordStrengthColor">
                  {{ passwordStrength }}
                </div>
              </div>
              <div
                class="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden"
              >
                <div
                  class="h-full rounded-full transition-all duration-300"
                  :class="passwordStrengthBarColor"
                  :style="{ width: passwordStrengthPercentage + '%' }"
                ></div>
              </div>
              <div class="text-xs text-gray-500 mt-2">
                Hasło musi składać się z co najmniej 8 znaków i zawierać wielkie
                litery, małe litery, cyfry i znaki specjalne.
              </div>
            </div>
          </div>
        </div>
        <!-- Confirm Password Field -->
        <div>
          <label
            for="confirmPassword"
            class="block text-sm font-medium text-gray-700 mb-1"
            >Potwierdź hasło <span class="text-red-500">*</span></label
          >
          <div>
            <div class="relative">
              <input
                id="confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                v-model="form.confirmPassword"
                :class="[
                  'w-full p-3 border rounded-lg focus:outline-none focus:ring-2 text-sm pr-10',
                  errors.confirmPassword
                    ? 'border-red-300 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500',
                ]"
                @blur="validateField('confirmPassword')"
                @input="clearError('confirmPassword')"
                placeholder="Potwierdź hasło"
              />
              <button
                type="button"
                @click="showConfirmPassword = !showConfirmPassword"
                class="btn-eye absolute right-3 top-1/2 text-gray-500 hover:text-gray-700 !rounded-button whitespace-nowrap cursor-pointer"
              >
                <i
                  :class="
                    !showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'
                  "
                ></i>
              </button>
            </div>

            <div
              v-if="errors.confirmPassword"
              class="text-red-500 text-sm mt-1"
            >
              {{ errors.confirmPassword }}
            </div>
          </div>
        </div>
        <!-- Address Information (Collapsible) -->
        <div class="border border-gray-200 rounded-lg overflow-hidden">
          <div
            @click="showAddressFields = !showAddressFields"
            class="flex justify-between items-center p-4 bg-gray-50 cursor-pointer"
          >
            <h3 class="text-md font-medium text-gray-700">
              Informacje adresowe (opcjonalnie)
            </h3>
            <i
              :class="
                showAddressFields ? 'fas fa-chevron-up' : 'fas fa-chevron-down'
              "
              class="text-gray-500"
            ></i>
          </div>
          <div v-if="showAddressFields" class="p-4 space-y-4 bg-white">
            <!-- Street Address -->
            <div>
              <label
                for="streetAddress"
                class="block text-sm font-medium text-gray-700 mb-1"
                >Ulica</label
              >
              <input
                id="streetAddress"
                type="text"
                v-model="form.address.street"
                class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                placeholder="Wprowadź swój adress"
              />
            </div>
            <!-- City, State, Zip in a row -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label
                  for="state"
                  class="block text-sm font-medium text-gray-700 mb-1"
                  >Wojewódstwo</label
                >
                <input
                  id="state"
                  type="text"
                  v-model="form.address.state"
                  class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="Wojewódstwo"
                />
              </div>
              <div>
                <label
                  for="city"
                  class="block text-sm font-medium text-gray-700 mb-1"
                  >Miejscowość</label
                >
                <input
                  id="city"
                  type="text"
                  v-model="form.address.city"
                  class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="Miejscowość"
                />
              </div>
              <div>
                <label
                  for="zipCode"
                  class="block text-sm font-medium text-gray-700 mb-1"
                  >Kod pocztowy</label
                >
                <input
                  id="zipCode"
                  type="text"
                  v-model="form.address.zipCode"
                  class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="Kod pocztowy"
                />
              </div>
            </div>
          </div>
        </div>
        <!-- Terms and Conditions -->
        <div class="flex items-start">
          <div class="flex items-center h-5">
            <input
              id="terms"
              type="checkbox"
              v-model="form.termsAccepted"
              @change="clearError('termsAccepted')"
              class="w-4 h-4 border border-gray-300 rounded focus:ring-blue-500 text-blue-900"
            />
          </div>
          <div class="ml-3 text-sm">
            <label for="terms" class="text-gray-600">
              Zgadzam się z
              <NuxtLink to="/regulamin/" class="text-blue-900 hover:underline"
                >Warunkami korzystania z usługi
              </NuxtLink>
              i
              <NuxtLink
                to="/polityka-prywatnosci"
                class="text-blue-900 hover:underline"
                >Polityką prywatności</NuxtLink
              >
            </label>
            <div v-if="errors.termsAccepted" class="text-red-500 text-sm mt-1">
              {{ errors.termsAccepted }}
            </div>
          </div>
        </div>
        <!-- Submit Button -->
        <div>
          <button
            type="submit"
            :disabled="isSubmitting"
            :class="[
              'w-full py-3 px-4 rounded-lg text-white font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2 !rounded-button whitespace-nowrap cursor-pointer',
              isSubmitting ? 'bg-blue-700' : 'bg-blue-900 hover:bg-blue-800',
            ]"
          >
            <span v-if="isSubmitting" class="flex items-center justify-center">
              <i class="fas fa-circle-notch fa-spin mr-2" /> Tworzenie konta...
            </span>
            <span v-else>Utwórz konto</span>
          </button>
        </div>
      </form>
      <!-- Sign In Link -->
      <div class="text-center mt-6">
        <p class="text-gray-600">
          Masz już konto?
          <NuxtLink
            to="/user/userSignIn"
            class="text-blue-900 hover:underline font-medium"
            >Zaloguj się</NuxtLink
          >
        </p>
      </div>
    </div>
    <!-- Success Modal -->
    <div
      v-if="showSuccessModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div
        class="bg-white rounded-lg shadow-xl p-8 max-w-md w-full mx-4 animate-modal-appear"
      >
        <div class="text-center">
          <div
            class="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6"
          >
            <i class="fas fa-check text-2xl text-green-600" />
          </div>
          <h3 class="text-xl font-medium text-gray-900 mb-2">
            Konto utworzone pomyślnie!
          </h3>
          <p class="text-gray-600 mb-6">
            {{
              successMessage ||
              "Twoje konto zostało utworzone. Sprawdź email, aby potwierdzić adress."
            }}
          </p>
          <div class="flex justify-center">
            <NuxtLink
              to="/user/userSignIn"
              class="inline-flex justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 !rounded-button whitespace-nowrap cursor-pointer"
            >
              Zaloguj się teraz
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useAuth } from "~/composables/useAuth";
import useHeadRegister from "~/composables/useHead/useHeadRegister";

useHeadRegister();

const { register, showPassword, emailError, error } = useAuth();

// Form data
const form = ref({
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  address: {
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
  },
  termsAccepted: false,
});

// Form validation errors
const errors = ref({
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  termsAccepted: "",
});

// Form states
const showConfirmPassword = ref(false);
const showAddressFields = ref(false);
const isSubmitting = ref(false);
const showSuccessModal = ref(false);
const successMessage = ref("");

// Password strength calculation
const passwordStrength = computed(() => {
  if (!form.value.password) return "";
  const password = form.value.password;
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  return score <= 2 ? "Słaby" : score <= 4 ? "Średni" : "Silny";
});

const passwordStrengthColor = computed(() => {
  return (
    {
      Słaby: "text-red-500",
      Średni: "text-yellow-500",
      Silny: "text-green-500",
    }[passwordStrength.value] || ""
  );
});

const passwordStrengthBarColor = computed(() => {
  return (
    {
      Słaby: "bg-red-500",
      Średni: "bg-yellow-500",
      Silny: "bg-green-500",
    }[passwordStrength.value] || ""
  );
});

const passwordStrengthPercentage = computed(() => {
  return (
    {
      Słaby: 33,
      Średni: 66,
      Silny: 100,
    }[passwordStrength.value] || 0
  );
});

// Validation functions
const validateField = (field) => {
  switch (field) {
    case "fullName":
      if (!form.value.fullName.trim()) {
        errors.value.fullName = "Wymagane jest pełne imię i nazwisko";
      } else if (form.value.fullName.trim().length < 2) {
        errors.value.fullName = "Nazwa musi składać się z co najmniej 2 znaków";
      }
      break;
    case "email":
      if (!form.value.email.trim()) {
        errors.value.email = "Adres e-mail jest wymagany";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
        errors.value.email = "Wprowadź prawidłowy adress e-mail";
      }
      break;
    case "password":
      if (!form.value.password) {
        errors.value.password = "Hasło jest wymagane";
      } else if (form.value.password.length < 8) {
        errors.value.password = "Hasło musi składać się z co najmniej 8 znaków";
      } else if (!/[A-Z]/.test(form.value.password)) {
        errors.value.password = "Hasło musi zawierać wielką literę";
      } else if (!/[a-z]/.test(form.value.password)) {
        errors.value.password = "Hasło musi zawierać małą literę";
      } else if (!/[0-9]/.test(form.value.password)) {
        errors.value.password = "Hasło musi zawierać cyfrę";
      } else if (!/[^A-Za-z0-9]/.test(form.value.password)) {
        errors.value.password = "Hasło musi zawierać znak specjalny";
      }
      break;
    case "confirmPassword":
      if (!form.value.confirmPassword) {
        errors.value.confirmPassword = "Potwierdź swoje hasło";
      } else if (form.value.password !== form.value.confirmPassword) {
        errors.value.confirmPassword = "Hasła nie są zgodne";
      }
      break;
    case "termsAccepted":
      if (!form.value.termsAccepted) {
        errors.value.termsAccepted =
          "Użytkownik musi zaakceptować Warunki korzystania z usługi";
      }
      break;
  }
};

const validatePasswordStrength = () => {
  clearError("password");
  validateField("password");
  if (form.value.confirmPassword) {
    validateField("confirmPassword");
  }
};

const clearError = (field) => {
  errors.value[field] = "";
};

const validateForm = () => {
  Object.keys(errors.value).forEach((key) => {
    errors.value[key] = "";
  });
  validateField("fullName");
  validateField("email");
  validateField("password");
  validateField("confirmPassword");
  validateField("termsAccepted");
  return !Object.values(errors.value).some((error) => error !== "");
};

const submitForm = async () => {
  if (!validateForm()) {
    const firstErrorField = document.querySelector(".text-red-500");
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return;
  }

  isSubmitting.value = true;
  try {
    const res = await register({
      imieNazwisko: form.value.fullName,
      email: form.value.email,
      haslo: form.value.password,
      adress: {
        street: form.value.address.street,
        city: form.value.address.city,
        voivodeship: form.value.address.state,
        postalCode: form.value.address.zipCode,
      },
    });

    // userStore.setUser(res.user); // Save user data
    successMessage.value = res.message; // Save success message
    showSuccessModal.value = true;

    // Clear form
    form.value = {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      address: { street: "", city: "", state: "", zipCode: "", country: "" },
      termsAccepted: false,
    };
  } catch (errors) {
    errors.email = emailError.value || error.value;
    if (emailError.value) {
      const emailField = document.querySelector("#email");
      if (emailField) {
        emailField.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } else if (error.value) {
      const firstErrorField = document.querySelector(".text-red-500");
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
/* Hide number input arrows */
input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
}

.btn-eye {
  transform: translateY(-50%);
}

/* Modal animation */
@keyframes modal-appear {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-modal-appear {
  animation: modal-appear 0.3s ease-out forwards;
}

/* Custom scrollbar */
.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: #c5c5c5;
  border-radius: 10px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: #a0a0a0;
}
</style>
