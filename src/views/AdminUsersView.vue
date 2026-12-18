<script setup>
// Gestionarea utilizatorilor de către admin (#/admin-users), potrivită
// machetei „Utilizatori (panou de acțiuni)”. Conturile sunt date
// demonstrative fixe, cu e-mailuri mascate; rolul, suspendarea și
// ștergerea trăiesc doar în pagina curentă — nimic nu se salvează.
import "../../css/dashboard.css";
import { computed, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import { useLanguage } from "../lib/language.js";

const { t } = useLanguage();

// Conturile demonstrative din machetă, cu e-mailurile mascate ca acolo.
const accounts = ref([
  { id: "U-201", name: "S.T.", email: "s***@mail.ro", role: "donator" },
  { id: "U-202", name: "I.P.", email: "i***@mail.ro", role: "pacient" },
  { id: "U-203", name: "M.D.", email: "m***@mail.ro", role: "apartinator" },
  { id: "U-204", name: "A.M.", email: "a***@mail.ro", role: "donator" },
]);

const search = ref("");
const roleFilter = ref("all");
// Contul căruia îi este deschis panoul de acțiuni; unul singur odată.
const openAccountId = ref(null);
// Confirmarea ștergerii este vizibilă doar după ce a fost cerută.
const deleteConfirmId = ref(null);
// Ultima ștergere, afișată ca notă demonstrativă.
const deletedNote = ref(null);

const roles = ["donator", "pacient", "apartinator", "admin"];

// Lista filtrată live după text și rol, fără reîncărcare.
const visibleAccounts = computed(() => {
  const query = search.value.trim().toLowerCase();
  return accounts.value.filter((account) => {
    const matchesRole =
      roleFilter.value === "all" || account.role === roleFilter.value;
    const matchesQuery =
      !query ||
      `${account.name} ${account.email} ${account.id}`
        .toLowerCase()
        .includes(query);
    return matchesRole && matchesQuery;
  });
});

// Contul deschis în panoul de acțiuni.
const openAccount = computed(() =>
  accounts.value.find((account) => account.id === openAccountId.value) ??
  null,
);

function toggleActions(id) {
  openAccountId.value = openAccountId.value === id ? null : id;
  deleteConfirmId.value = null;
}

// Schimbarea rolului se reflectă imediat în tabel (doar în pagină).
function changeRole(id, event) {
  const account = accounts.value.find((item) => item.id === id);
  if (account) account.role = event.target.value;
}

function suspendAccount(id) {
  const account = accounts.value.find((item) => item.id === id);
  if (account) account.state = "Suspended";
}

// Ștergerea cere confirmare; abia butonul din confirmare o aplică.
function askDelete(id) {
  deleteConfirmId.value = id;
}

function cancelDelete() {
  deleteConfirmId.value = null;
}

function applyDelete(id) {
  accounts.value = accounts.value.filter((account) => account.id !== id);
  openAccountId.value = null;
  deleteConfirmId.value = null;
  deletedNote.value = id;
}

watchEffect(() => {
  document.title = t("adminUsers.pageTitle");
});
</script>

<template>
  <AppDashboardShell role="admin" @sign-out="clearAuth">
    <header class="mockup-page-heading">
      <h1>{{ t("adminUsers.title") }}</h1>
      <p>{{ t("adminUsers.subtitle") }}</p>
    </header>

    <section class="admin-panel">
      <form class="admin-users-filter" @submit.prevent>
        <label class="filter-control">
          {{ t("adminUsers.searchLabel") }}
          <input
            v-model="search"
            type="search"
            :placeholder="t('adminUsers.searchPlaceholder')"
          />
        </label>
        <label class="filter-control">
          {{ t("adminUsers.roleLabel") }}
          <select v-model="roleFilter">
            <option value="all">{{ t("adminUsers.allRoles") }}</option>
            <option v-for="role of roles" :key="role" :value="role">
              {{ t(`role.${role}`) }}
            </option>
          </select>
        </label>
        <span class="table-counter">
          {{ t("adminUsers.total", { total: accounts.length }) }}
        </span>
      </form>

      <p v-if="deletedNote" class="admin-users-note">
        {{ t("adminUsers.deletedNote", { id: deletedNote }) }}
      </p>

      <table v-if="visibleAccounts.length" class="request-table">
        <thead>
          <tr>
            <th>{{ t("adminUsers.idColumn") }}</th>
            <th>{{ t("adminUsers.userColumn") }}</th>
            <th>{{ t("adminUsers.roleColumn") }}</th>
            <th>{{ t("adminUsers.actions") }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="account of visibleAccounts" :key="account.id">
            <td>{{ account.id }}</td>
            <td>{{ account.name }} · {{ account.email }}</td>
            <td>{{ t(`role.${account.role}`) }}</td>
            <td>
              <button
                type="button"
                class="table-action"
                :aria-expanded="String(openAccountId === account.id)"
                @click="toggleActions(account.id)"
              >
                {{ t("adminUsers.openActions") }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-else class="empty-state">
        {{ t("adminUsers.empty") }}
      </p>
    </section>

    <section v-if="openAccount" class="admin-users-panel">
      <header class="admin-users-panel-heading">
        <h2>{{ openAccount.id }} · {{ openAccount.name }}</h2>
        <p>
          {{ t(`role.${openAccount.role}`) }} · {{ openAccount.email }}
        </p>
        <p class="admin-users-state">
          {{
            t("adminUsers.accountState", {
              state: t(`account.${openAccount.state ?? "Active"}`),
            })
          }}
        </p>
      </header>

      <div class="admin-users-actions">
        <label class="filter-control">
          {{ t("adminUsers.changeRole") }}
          <select
            :value="openAccount.role"
            @change="changeRole(openAccount.id, $event)"
          >
            <option v-for="role of roles" :key="role" :value="role">
              {{ t(`role.${role}`) }}
            </option>
          </select>
        </label>
        <button
          type="button"
          class="mockup-button"
          @click="suspendAccount(openAccount.id)"
        >
          {{ t("adminUsers.suspendAccount") }}
        </button>
        <button
          type="button"
          class="mockup-button danger"
          @click="askDelete(openAccount.id)"
        >
          {{ t("adminUsers.deleteAccount") }}
        </button>
      </div>

      <div v-if="deleteConfirmId === openAccount.id" class="admin-confirm">
        <p class="admin-confirm-title">
          {{ t("adminUsers.deleteConfirmTitle", { id: openAccount.id }) }}
        </p>
        <p>{{ t("adminUsers.deleteConfirmNote") }}</p>
        <div class="admin-confirm-actions">
          <button
            type="button"
            class="mockup-button danger"
            @click="applyDelete(openAccount.id)"
          >
            {{ t("adminUsers.deleteApply") }}
          </button>
          <button
            type="button"
            class="mockup-button"
            @click="cancelDelete"
          >
            {{ t("adminUsers.deleteCancel") }}
          </button>
        </div>
      </div>
    </section>
  </AppDashboardShell>
</template>
