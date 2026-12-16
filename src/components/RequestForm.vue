<script setup>
// Formular autonom de "creare cerere" (etichete engleză, hardcodate),
// folosit de panourile de rol mai vechi. Dialogurile bilingve de creare/
// editare de pe pagina de cereri a pacientului/aparținătorului sunt
// construite direct în PatientDashboardView, deci această componentă nu
// este partajată cu ele.
import { computed, ref } from "vue";

const emit = defineEmits(["create"]);
const patient = ref("");
const bloodGroup = ref("A+");
const hospital = ref("");
const units = ref(1);
const approved = ref(false);
const error = ref("");
// Rezumat aproximativ de afișat: o unitate înseamnă circa 450 ml de sânge
// integral.
const volume = computed(() => units.value * 450);

// Validează local, transmite câmpurile colectate în sus prin `create` și
// resetează formularul pentru următoarea înregistrare.
function createRequest() {
  if (
    !patient.value.trim() ||
    !hospital.value.trim() ||
    !units.value ||
    units.value < 1 ||
    !approved.value
  ) {
    error.value = "Complete all fields and confirm the request details.";
    return;
  }

  emit("create", {
    patient: patient.value.trim(),
    bloodGroup: bloodGroup.value,
    hospital: hospital.value.trim(),
    units: Number(units.value),
    status: "Open",
  });

  patient.value = "";
  bloodGroup.value = "A+";
  hospital.value = "";
  units.value = 1;
  approved.value = false;
  error.value = "";
}

// Șterge mesajul de validare din interiorul formularului imediat ce utilizatorul editează din
// nou orice câmp.
function clearError() {
  if (error.value) {
    error.value = "";
  }
}
</script>

<template>
  <form class="request-form" @submit.prevent="createRequest">
    <label>
      Patient name
      <input v-model.trim="patient" type="text" @input="clearError" />
    </label>
    <label>
      Blood group
      <select v-model="bloodGroup" @change="clearError">
        <option>A+</option>
        <option>A-</option>
        <option>B+</option>
        <option>B-</option>
        <option>AB+</option>
        <option>AB-</option>
        <option>0+</option>
        <option>0-</option>
      </select>
    </label>
    <label>
      Hospital
      <input v-model.trim="hospital" type="text" @input="clearError" />
    </label>
    <label>
      Units needed
      <input
        v-model.number="units"
        type="number"
        min="1"
        max="10"
        @input="clearError"
      />
    </label>
    <label class="terms-check">
      <input v-model="approved" type="checkbox" @change="clearError" />
      I confirm that these details are correct
    </label>
    <p class="request-summary">
      Summary: {{ units || 0 }} units × 450 ml = {{ volume }} ml // Afișează un
      rezumat aproximativ al volumului de sânge necesar, calculat pe baza
      numărului de unități.
    </p>
    <p v-if="error" class="inline-error" role="alert">{{ error }}</p>
    // Afișează mesajul de eroare dacă există.
    <button type="submit" class="dashboard-button primary">Save request</button>
  </form>
</template>
