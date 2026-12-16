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
    // Containerul principal al panoului, cu antet și titlu.
    <header class="dashboard-header">
      // Antetul panoului, cu legătura mărcii și navigarea între roluri.
      <RouterLink class="dashboard-brand" to="/">
        // Legătura mărcii RedPulse, cu pictograma heart-pulse și textul
        "RedPulse".
        <i class="bi bi-heart-pulse-fill" aria-hidden="true"></i>
        RedPulse
      </RouterLink>
      <nav class="dashboard-nav" aria-label="Role dashboards">
        // Navigarea între panourile de rol, cu legături către fiecare rol și
        butonul de ieșire.
        <RouterLink to="/donor">Donor</RouterLink> // Legătura către panoul de
        rol Donor.
        <RouterLink to="/patient">Patient</RouterLink>
        <RouterLink to="/relative">Relative</RouterLink>
        <RouterLink to="/login" @click="clearAuth"> Sign out </RouterLink> //
        Legătura de ieșire, care apelează funcția clearAuth pentru a șterge
        datele de autentificare.
      </nav>
    </header>
    <section class="dashboard-heading">
      <p>{{ eyebrow }}</p>
      // Afișează textul de introducere sau descriere a panoului.
      <h1>{{ title }}</h1>
      // Afișează titlul panoului, specific fiecărui rol.
      <span>Signed in as: {{ role }}</span> // Afișează rolul utilizatorului
      conectat.
    </section>
    <slot></slot>
  </main>
</template>
