<script setup>
import { computed, ref } from "vue";

const emit = defineEmits(["create"]);
const patient = ref("");
const bloodGroup = ref("A+");
const hospital = ref("");
const units = ref(1);
const approved = ref(false);
const error = ref("");
const volume = computed(() => units.value * 450);

function createRequest() {
  if (
    !patient.value.trim() ||
    !hospital.value.trim() ||
    !units.value ||
    units.value < 1 ||
    !approved.value
  ) {
    error.value =
      "Complete all fields and confirm the request details.";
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
      Summary: {{ units || 0 }} units × 450 ml =
      {{ volume }} ml
    </p>
    <p v-if="error" class="inline-error" role="alert">{{ error }}</p>
    <button type="submit" class="dashboard-button primary">
      Save request
    </button>
  </form>
</template>
