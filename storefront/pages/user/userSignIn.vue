<template>
    <!-- Main Content -->
    <main class="flex-grow flex items-center justify-center py-12 px-4">
        <div class="w-full max-w-md">
            <!-- Logo -->
            <div class="text-center mb-8">
                <a href="/" data-readdy="true">
                    <img src="../../assets/img/Attruck-logo.png" alt="ATTruck Logo" class="h-8 mx-auto">
                </a>
            </div>
            <!-- Sign In Form -->
            <div class="bg-white rounded-lg shadow-lg p-8">
                <h1 class="text-2xl font-light text-blue-900 mb-6 text-center">Zaloguj się</h1>
                <div v-if="error" class="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                    {{ error }}
                </div>
                <form @submit.prevent="handleSubmit">
                    <!-- Email/Username Field -->
                    <div class="mb-4">
                        <label for="email" class="block text-sm font-medium text-gray-700 mb-1">E-mail lub Nazwa
                            użytkownika</label>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-envelope text-gray-400"/>
                            </div>
                            <input id="email" v-model="email" type="text" @blur="validateForm"
                                class="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                                :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': emailError }"
                                placeholder="Wpisz swój adress e-mail lub nazwę użytkownika" @input="emailError = ''">
                        </div>
                        <p v-if="emailError" class="mt-1 text-sm text-red-600">{{ emailError }}</p>
                    </div>
                    <!-- Password Field -->
                    <div class="mb-4">
                        <div class="flex justify-between items-center mb-1">
                            <label for="password" class="block text-sm font-medium text-gray-700">Hasło</label>
                            <a href="#" class="text-sm text-blue-900 hover:text-blue-700 cursor-pointer">Zapomniałeś
                                hasła?</a>
                        </div>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="fas fa-lock text-gray-400"/>
                            </div>
                            <input id="password" v-model="password" :type="showPassword ? 'text' : 'password'"
                                @blur="validateForm"
                                class="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                                :class="{ 'border-red-500 focus:border-red-500 focus:ring-red-500': passwordError }"
                                placeholder="Wprowadź hasło" @input="passwordError = ''">
                            <div class="absolute inset-y-0 right-0 pr-3 flex items-center">
                                <button type="button" @click="showPassword = !showPassword"
                                    class="text-gray-400 hover:text-gray-600 focus:outline-none !rounded-button whitespace-nowrap cursor-pointer">
                                    <i :class="!showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"/>
                                </button>
                            </div>
                        </div>
                        <p v-if="passwordError" class="mt-1 text-sm text-red-600">{{ passwordError }}</p>
                    </div>
                    <!-- Remember Me Checkbox -->
                    <div class="flex items-center mb-6">
                        <input id="remember" v-model="rememberMe" type="checkbox"
                            class="h-4 w-4 text-blue-900 focus:ring-blue-500 border-gray-300 rounded cursor-pointer">
                        <label for="remember" class="ml-2 block text-sm text-gray-700 cursor-pointer">Zapamiętaj
                            mnie</label>
                    </div>
                    <!-- Sign In Button -->
                    <button type="submit"
                        class="w-full bg-blue-900 text-white py-3 rounded-lg hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition text-sm font-medium !rounded-button whitespace-nowrap cursor-pointer"
                        :disabled="isLoading">
                        <span v-if="isLoading" class="flex items-center justify-center">
                            <i class="fas fa-circle-notch fa-spin mr-2"/>
                            Logowanie...
                        </span>
                        <span v-else>Zaloguj się</span>
                    </button>
                </form>
                <!-- Divider -->
                <div class="flex items-center my-6">
                    <div class="flex-grow border-t border-gray-300"/>
                    <span class="px-4 text-sm text-gray-500">lub</span>
                    <div class="flex-grow border-t border-gray-300"/>
                </div>
                <!-- Portfolio Demo Quick Login -->
                <div class="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p class="text-xs font-semibold uppercase tracking-wide text-blue-900 mb-1">
                        Tryb Demo (Portfolio)
                    </p>
                    <p class="text-xs text-gray-600 mb-3">
                        E-mail: <span class="font-mono font-medium">demo@attruck.eu</span> · Hasło: <span class="font-mono font-medium">Demo1234!</span>
                    </p>
                    <button
                        type="button"
                        @click="handleDemoLogin"
                        :disabled="isLoading"
                        class="w-full py-2.5 px-4 bg-white border border-blue-900 text-blue-900 rounded-lg hover:bg-blue-900 hover:text-white transition text-sm font-medium cursor-pointer"
                    >
                        <i class="fas fa-bolt mr-2"/>Zaloguj jednym kliknięciem (Konto Demo)
                    </button>
                </div>
                <!-- Social Login Buttons -->
                <!-- <div class="mb-6">
                    <button
                        class="w-full flex items-center justify-center py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium !rounded-button whitespace-nowrap cursor-pointer">
                        <i class="fab fa-google text-red-500 mr-2"/>
                        Kontynuuj z Google
                    </button>
                </div> -->
                <!-- Register Link -->
                <div class="text-center">
                    <p class="text-sm text-gray-600">
                        Nie masz konta?
                        <NuxtLink to="/user/userRegister"
                            class="text-blue-900 hover:text-blue-700 font-medium cursor-pointer">Zarejestruj się
                        </NuxtLink>
                    </p>
                </div>
            </div>
            <!-- Back to Home -->
            <div class="text-center mt-6">
                <a href="/" data-readdy="true" class="text-sm text-gray-600 hover:text-blue-900 cursor-pointer">
                    <i class="fas fa-arrow-left mr-1"/> Powrót do strony głównej
                </a>
            </div>
        </div>
    </main>
</template>

<script lang="js" setup>
import { watch } from 'vue';
import { useAuth } from '~/composables/useAuth';
import useHeadSignIn from '~/composables/useHead/useHeadSignIn';

useHeadSignIn();
// Form state
const {
    email,
    password,
    rememberMe,
    showPassword,
    isLoading,
    emailError,
    passwordError,
    error,
    validateEmail,
    validatePassword,
    validateForm,
    login,
} = useAuth();

const handleSubmit = async () => {
    await login();
}

const handleDemoLogin = async () => {
    email.value = 'demo@attruck.eu';
    password.value = 'Demo1234!';
    await login();
}

// WATCHERS
watch(email, (newVal) => {
    validateEmail(newVal);
})

watch(password, (newVal) => {
    validatePassword(newVal);
})

</script>

<style scoped>
/* Form focus styles */
input:focus {
    transition: all 0.2s ease-in-out;
}

/* Button hover transition */
button {
    transition: all 0.2s ease-in-out;
}

/* Hide number input arrows */
input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
}

input[type="number"] {
    -moz-appearance: textfield;
}

/* Custom checkbox styling */
input[type="checkbox"] {
    cursor: pointer;
}

/* Card shadow effect */
.shadow-lg {
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
    transition: box-shadow 0.3s ease-in-out;
}

.shadow-lg:hover {
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}
</style>