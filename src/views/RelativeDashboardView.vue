<script setup>
// The relative requests page (#/relative/requests). Relatives share the
// patient's request workflows, so this is the patient dashboard rendered
// with the "apartinator" role; only labels and the created-by tag differ.
import PatientDashboardView from "./PatientDashboardView.vue";
</script>

<template>
  <PatientDashboardView role="apartinator" />
</template>
