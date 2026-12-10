<script setup>
// The shared email/password login form. The markup is controlled by the page
// scripts in js/*.js, which query these exact IDs; do not rename them here.
// The login behaviour (validation, submit, toggles) stays in the scripts;
// Vue handlers are used only for the optional live-preview readout, enabled
// per page with the live-preview prop.
import { ref } from "vue";
import { useLanguage } from "../lib/language.js";

defineProps({
  formId: { type: String, required: true },
  livePreview: { type: Boolean, default: false },
});

// Field state kept with v-model. It feeds only the live preview lines; the
// scripts read the fields from the DOM and never read these refs.
const emailTyped = ref("");
const passwordTyped = ref("");
const { t } = useLanguage();
</script>

<template>
  <form :id="formId" novalidate>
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
      <p
        v-if="livePreview && emailTyped"
        class="mt-1 text-sm text-slate-500"
        aria-live="polite"
      >
        {{ t("form.signingInAs", { email: emailTyped }) }}
      </p>
      <p class="field-error" id="email-error" aria-live="polite" hidden></p>
    </div>

    <div class="field">
      <label for="password">{{ t("form.password") }}</label>
      <div class="password-control">
        <input
          id="password"
          name="password"
          type="password"
          autocomplete="current-password"
          :placeholder="t('form.passwordPlaceholder')"
          aria-describedby="password-error"
          required
          v-model="passwordTyped"
        />
        <button
          class="password-toggle"
          id="password-toggle"
          type="button"
          aria-controls="password"
          aria-pressed="false"
        >
          {{ t("form.showPassword") }}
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
      <p class="field-error" id="password-error" aria-live="polite" hidden></p>
      <a class="forgot-link" href="recovery.html">
        {{ t("form.forgotPassword") }}
      </a>
    </div>

    <p
      class="form-message"
      id="form-message"
      role="alert"
      aria-live="assertive"
      hidden
    ></p>
    <button class="login-button" id="login-button" type="submit" disabled>
      {{ t("form.login") }}
    </button>
  </form>
</template>
