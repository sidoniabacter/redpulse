<template>
  <main class="landing-page">
    <header class="site-header">
      <a class="brand" href="./" :aria-label="t('brand.home')">
        <span class="brand-mark" aria-hidden="true">
          <i class="bi bi-heart-pulse-fill"></i>
        </span>
        <span>RedPulse</span>
      </a>
      <div class="header-actions">
        <label class="sr-only" for="language-select">
          {{ t("language.label") }}
        </label>
        <select
          id="language-select"
          class="language-select"
          :aria-label="t('language.label')"
          :value="language"
          @change="changeLanguage($event.target.value)"
        >
          <option value="ro">RO</option>
          <option value="en">EN</option>
        </select>
        <a class="admin-link" href="#/admin-login">
          <i class="bi bi-shield-lock" aria-hidden="true"></i>
          <span class="admin-link-label">
            {{ t("landing.adminSignIn") }}
          </span>
        </a>
      </div>
    </header>

    <section class="landing-content" aria-labelledby="landing-title">
      <p class="eyebrow">{{ t("landing.eyebrow") }}</p>
      <h1 id="landing-title">{{ t("landing.title") }}</h1>
      <p class="landing-intro">{{ t("landing.intro") }}</p>

      <nav class="role-grid" :aria-label="t('landing.navLabel')">
        <a class="role-card" href="#/login?role=donator">
          <span class="role-icon" aria-hidden="true">
            <i class="bi bi-heart-pulse"></i>
          </span>
          <span class="role-title">{{ t("landing.donor") }}</span>
          <span class="role-description">
            {{ t("landing.donorDescription") }}
          </span>
          <span class="role-action">
            {{ t("landing.continueDonor") }}
            <i class="bi bi-arrow-right" aria-hidden="true"></i>
          </span>
        </a>

        <a class="role-card" href="#/login?role=pacient">
          <span class="role-icon" aria-hidden="true">
            <i class="bi bi-person-heart"></i>
          </span>
          <span class="role-title">{{ t("landing.patient") }}</span>
          <span class="role-description">
            {{ t("landing.patientDescription") }}
          </span>
          <span class="role-action">
            {{ t("landing.continuePatient") }}
            <i class="bi bi-arrow-right" aria-hidden="true"></i>
          </span>
        </a>

        <a class="role-card" href="#/login?role=apartinator">
          <span class="role-icon" aria-hidden="true">
            <i class="bi bi-people"></i>
          </span>
          <span class="role-title">{{ t("landing.relative") }}</span>
          <span class="role-description">
            {{ t("landing.relativeDescription") }}
          </span>
          <span class="role-action">
            {{ t("landing.continueRelative") }}
            <i class="bi bi-arrow-right" aria-hidden="true"></i>
          </span>
        </a>
      </nav>
    </section>

    <footer class="site-footer">
      <span>{{ t("landing.footerBrand") }}</span>
      <span>{{ t("common.footerNote") }}</span>
    </footer>
  </main>
</template>

<script setup>
// The public landing page (#/): role selection for Donor, Patient and
// Relative (each links to the login with the role preselected in the URL
// query) plus the Admin sign-in link. This is also the only page with the
// RO/EN selector that sets the project-wide language preference.
import "../../css/index.css";
import { useLanguage } from "../lib/language.js";

const { language, setLanguage, t } = useLanguage();
document.title = t("title.landing");

// Persists the choice project-wide, then re-reads the title because
// document.title was captured with the previous language.
function changeLanguage(nextLanguage) {
  setLanguage(nextLanguage);
  document.title = t("title.landing");
}
</script>
