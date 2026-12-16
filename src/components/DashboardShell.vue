<script setup>
// Cadru simplu partajat pentru panourile de rol create în sesiunea
// 2026-12-13: legătura mărcii, ieșirea demonstrativă și un titlu.
// Panourile mai noi, potrivite machetelor, folosesc în schimb
// AppDashboardShell.
//Adica se crează un shell de panou cu antet și titlu,
// iar conținutul specific fiecărui panou este plasat în slotul principal.
import { clearAuth } from "../lib/app-config.js";

defineProps({
  title: { type: String, required: true },
  eyebrow: { type: String, required: true },
  role: { type: String, required: true },
});
</script>

<template>
  <main class="dashboard-shell">
    <header class="dashboard-header">
      <RouterLink class="dashboard-brand" to="/">
        <i class="bi bi-heart-pulse-fill" aria-hidden="true"></i>
        RedPulse
      </RouterLink>
      <nav class="dashboard-nav" aria-label="Role dashboards">
        <RouterLink to="/donor">Donor</RouterLink>
        <RouterLink to="/patient">Patient</RouterLink>
        <RouterLink to="/relative">Relative</RouterLink>
        <RouterLink to="/login" @click="clearAuth"> Sign out </RouterLink>
      </nav>
    </header>
    <section class="dashboard-heading">
      <p>{{ eyebrow }}</p>
      <h1>{{ title }}</h1>
      <span>Signed in as: {{ role }}</span>
    </section>
    <slot></slot>
  </main>
</template>
