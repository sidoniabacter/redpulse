<script setup>
// Gestionarea utilizatorilor de către admin (#/admin-users), cu persistență
// în localStorage pentru rol, suspendare și ștergere demonstrativă.
import "../../css/dashboard.css";
import { computed, ref, watchEffect } from "vue";
import AppDashboardShell from "../components/AppDashboardShell.vue";
import { clearAuth } from "../lib/app-config.js";
import { useLanguage } from "../lib/language.js";

const USERS_STORAGE_KEY = "redpulse_admin_users";
const defaultAccounts = [
  { id: "U-201", name: "S.T.", email: "s***@mail.ro", role: "donator" },
  { id: "U-202", name: "I.P.", email: "i***@mail.ro", role: "pacient" },
  { id: "U-203", name: "M.D.", email: "m***@mail.ro", role: "apartinator" },
  { id: "U-204", name: "A.M.", email: "a***@mail.ro", role: "donator" },
];

function loadAccounts() {
  try {
    const saved = window.localStorage.getItem(USERS_STORAGE_KEY);
    if (!saved) return defaultAccounts.map((item) => ({ ...item }));
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed)
      ? parsed
      : defaultAccounts.map((item) => ({ ...item }));
  } catch {
    return defaultAccounts.map((item) => ({ ...item }));
  }
}

const { t } = useLanguage();
const accounts = ref(loadAccounts());

function saveAccounts() {
  try {
    window.localStorage.setItem(
      USERS_STORAGE_KEY,
      JSON.stringify(accounts.value),
    );
  } catch {
    // Ignore storage quota errors in demo mode.
  }
}

const search = ref("");
const roleFilter = ref("all");
const openAccountId = ref(null);
const deleteConfirmId = ref(null);
const deletedNote = ref(null);

const roles = ["donator", "pacient", "apartinator", "admin"];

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

const openAccount = computed(() =>
  accounts.value.find((account) => account.id === openAccountId.value) ??
  null,
);

function toggleActions(id) {
  openAccountId.value = openAccountId.value === id ? null : id;
  deleteConfirmId.value = null;
}

function changeRole(id, event) {
  const account = accounts.value.find((item) => item.id === id);
  if (account) {
    account.role = event.target.value;
    saveAccounts();
  }
}

function suspendAccount(id) {
  const account = accounts.value.find((item) => item.id === id);
  if (account) {
    account.state = "Suspended";
    saveAccounts();
  }
}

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
  saveAccounts();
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
