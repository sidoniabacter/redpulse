<script setup>
// Shared email/password form. Validation and credential checks stay in the
// role page, while this component owns field state and password visibility.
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

// Field state kept with v-model for Vue reactivity.
const emailTyped = ref("");
const passwordTyped = ref("");
const showPassword = ref(false);
const passwordType = computed(() =>
  showPassword.value ? "text" : "password",
);
// The button stays disabled until both fields hold something; real
// validation happens in the role page script on submit.
const loginDisabled = computed(
  () => !emailTyped.value.trim() || !passwordTyped.value,
);
const { t } = useLanguage();
</script>

<template>
  <form
    :id="formId"
    novalidate
    @submit.prevent="
      emit('submit', { email: emailTyped, password: passwordTyped })
    "
  >
    <!-- Named slot for page-specific fields placed before the e-mail field
         (currently the role select on the login page). -->
    <slot name="before-fields"></slot>

    <div class="field">
      <label for="email">{{ t("form.email") }}</label>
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
      <!-- Course lecture-5 live preview: v-model + interpolation while
           typing. Display only — never read by the js/ scripts. -->
      <p
        v-if="livePreview && emailTyped"
        class="mt-1 text-sm text-slate-500"
        aria-live="polite"
      >
        {{ t("form.signingInAs", { email: emailTyped }) }}
      </p>
      <p
        class="field-error"
        id="email-error"
        aria-live="polite"
        :hidden="!emailError"
      >
        {{ emailError }}
      </p>
    </div>

    <div class="field">
      <label for="password">{{ t("form.password") }}</label>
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
        <!-- #password-toggle is also bound by the js/ script; this Vue
             handler only flips the input type, the script owns the rest. -->
        <button
          class="password-toggle"
          id="password-toggle"
          type="button"
          aria-controls="password"
          :aria-pressed="String(showPassword)"
          @click="showPassword = !showPassword"
        >
          {{
            showPassword
              ? t("form.hidePassword")
              : t("form.showPassword")
          }}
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
        {{ passwordError }}
      </p>
      <a class="forgot-link" href="#/recovery">
        {{ t("form.forgotPassword") }}
      </a>
    </div>

    <p
      class="form-message"
      id="form-message"
      role="alert"
      aria-live="assertive"
      :hidden="!credentialError"
    >
      {{ credentialError }}
    </p>
    <button
      class="login-button"
      id="login-button"
      type="submit"
      :disabled="loginDisabled"
      :class="{ 'opacity-50': loginDisabled }"
    >
      {{ t("form.login") }}
    </button>
  </form>
</template>
