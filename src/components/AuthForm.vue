<script setup>
// Formular comun de e-mail/parolă. Validarea și verificarea datelor rămân
// în pagina de rol, în timp ce această componentă deține starea câmpurilor
// și vizibilitatea parolei.
import { computed, ref } from "vue";
import { useLanguage } from "../lib/language.js";

defineProps({
  formId: { type: String, required: true },
  livePreview: { type: Boolean, default: false },
  emailError: { type: String, default: "" },
  passwordError: { type: String, default: "" },
  credentialError: { type: String, default: "" },
});

const emit = defineEmits(["submit"]);

// Starea câmpurilor ținută cu v-model pentru reactivitate Vue.
const emailTyped = ref("");
const passwordTyped = ref("");
const showPassword = ref(false);
const passwordType = computed(() => (showPassword.value ? "text" : "password"));
// Butonul rămâne dezactivat până când ambele câmpuri au conținut;
// validarea reală are loc în scriptul paginii de rol la trimitere.
// Adica, dacă utilizatorul șterge totul din câmpuri,
//  butonul devine din nou dezactivat.
const loginDisabled = computed(
  () => !emailTyped.value.trim() || !passwordTyped.value,
);
const { t } = useLanguage(); // Funcția de traducere pentru afișarea textului în limba selectată.
</script>

<template>
  <form
    :id="formId"
    novalidate
    @submit.prevent="
      emit('submit', { email: emailTyped, password: passwordTyped })
    "
  >
    <!-- Slot numit pentru câmpuri specifice paginii, plasate înaintea
         câmpului de e-mail (acum selectorul de rol pe pagina de
         autentificare). -->
    <slot name="before-fields"></slot>

    <div class="field">
      <label for="email">{{ t("form.email") }}</label> // Afișează eticheta
      câmpului de e-mail, tradusă.
      <input
        id="email"
        name="email"
        type="email"
        autocomplete="username"
        :placeholder="t('form.emailPlaceholder')"
        aria-describedby="email-error"
        required
        v-model.trim="emailTyped"
      />
      <!-- Previzualizare live: v-model + interpolare în
           timpul tastării. Doar pentru afișare — niciodată citită de
           scripturile din js/. -->
      <p
        v-if="livePreview && emailTyped"
        class="mt-1 text-sm text-slate-500"
        aria-live="polite"
      >
        {{ t("form.signingInAs", { email: emailTyped }) }} // Afișează un mesaj
        de previzualizare live cu e-mailul introdus, tradus.
      </p>
      <p
        class="field-error"
        id="email-error"
        aria-live="polite"
        :hidden="!emailError"
      >
        {{ emailError }} // Afișează mesajul de eroare pentru câmpul de e-mail,
        dacă există.
      </p>
    </div>

    <div class="field">
      <label for="password">{{ t("form.password") }}</label> // Afișează
      eticheta câmpului de parolă, tradusă.
      <div class="password-control">
        <input
          id="password"
          name="password"
          :type="passwordType"
          autocomplete="current-password"
          :placeholder="t('form.passwordPlaceholder')"
          aria-describedby="password-error"
          required
          v-model="passwordTyped"
        />
        <!-- #password-toggle este legat și de scriptul din js/; acest
             handler Vue comută doar tipul câmpului, restul aparține
             scriptului. -->
        <button
          class="password-toggle"
          id="password-toggle"
          type="button"
          aria-controls="password"
          :aria-pressed="String(showPassword)"
          @click="showPassword = !showPassword"
        >
          {{ showPassword ? t("form.hidePassword") : t("form.showPassword") }}
          // Afișează textul butonului de comutare a vizibilității parolei,
          tradus.
        </button>
      </div>
      <p
        v-if="livePreview && passwordTyped"
        class="mt-1 text-sm text-slate-500"
        aria-live="polite"
      >
        {{
          passwordTyped.length >= 8
            ? t("form.longPassword")
            : t("form.shortPassword")
        }}
      </p>
      <p
        class="field-error"
        id="password-error"
        aria-live="polite"
        :hidden="!passwordError"
      >
        {{ passwordError }} // Afișează mesajul de eroare pentru câmpul de
        parolă, dacă există.
      </p>
      <a class="forgot-link" href="#/recovery">
        {{ t("form.forgotPassword") }} // Afișează legătura "Am uitat parola",
        tradusă.
      </a>
    </div>

    <p
      class="form-message"
      id="form-message"
      role="alert"
      aria-live="assertive"
      :hidden="!credentialError"
    >
      {{ credentialError }} // Afișează mesajul de eroare pentru acreditările //
      incorecte, dacă există.
    </p>
    <button
      class="login-button"
      id="login-button"
      type="submit"
      :disabled="loginDisabled"
      :class="{ 'opacity-50': loginDisabled }"
    >
      {{ t("form.login") }} // Afișează textul butonului de autentificare,
      tradus.
    </button>
  </form>
</template>
