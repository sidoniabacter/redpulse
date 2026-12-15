<script setup>
// Pagina de cereri a aparținătorului (#/relative/requests). Aparținătorii
// partajează fluxurile de cereri ale pacientului, deci aceasta este
// pagina pacientului randată cu rolul "apartinator"; diferă doar textele
// și marcajul creat-de.
import PatientDashboardView from "./PatientDashboardView.vue";
</script>

<template>
  <PatientDashboardView role="apartinator" />
</template>
