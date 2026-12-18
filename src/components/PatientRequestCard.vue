<script setup>
// Un card din lista de cereri a pacientului/aparținătorului. Arată starea,
// unitățile, vizualizările reale și acțiunile de publicare/editare/îndeplinire/închidere.
import { computed, ref } from "vue";
import { useLanguage } from "../lib/language.js";
import {
  isRequestExpired,
  pledgedUnits,
} from "../lib/request-store.js";
import {
  buildAppealMessage,
  copyAppealToClipboard,
} from "../lib/appeal.js";

const props = defineProps({
  request: { type: Object, required: true },
});

const emit = defineEmits(["edit", "close", "publish", "fulfill", "reopen"]);
const { t, language } = useLanguage();
const expired = computed(() => isRequestExpired(props.request));
const isArchived = computed(
  () => props.request.status === "Closed" || props.request.status === "Fulfilled",
);
const seenCount = computed(() => props.request.seenCount ?? 0);
const copied = ref(false);
const pledgeProgress = computed(() =>
  props.request ? `${pledgedUnits(props.request)} / ${props.request.units} units pledged` : "",
);
const locationSubtitle = computed(() =>
  props.request.city
    ? `${props.request.hospital} · ${props.request.city}`
    : `${props.request.hospital} · ${t("dashboard.createdToday")}`,
);

function shareAppeal() {
  const message = buildAppealMessage(props.request, language.value);
  copyAppealToClipboard(message).then(() => {
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2000);
  });
}
</script>

<template>
  <section class="patient-request-card">
    <div class="patient-request-heading">
      <div>
        <h2>
          {{
            request.status === "Open"
              ? t("dashboard.requestActive", {
                  group: request.bloodGroup,
                })
              : `${t(`status.${request.status}`)} · ${request.bloodGroup}`
          }}
        </h2>
        <p>{{ locationSubtitle }}</p>
      </div>
      <span class="request-status-badge">
        {{
          request.status === "Open"
            ? t("dashboard.waiting")
            : t(`status.${request.status}`)
        }}
      </span>
    </div>

    <p class="request-units">
      {{ t("dashboard.unitsNeeded", { count: request.units }) }}
      <template v-if="request.urgent"> · {{ t("dashboard.urgent") }} </template>
    </p>

    <p class="pledge-progress" v-if="pledgeProgress">
      <strong>{{ pledgeProgress }}</strong>
    </p>

    <div v-if="request.responses && request.responses.length" class="pledge-list">
      <div
        v-for="pledge of request.responses"
        :key="pledge.id"
        class="pledge-item"
      >
        <span>{{ pledge.donorName || t("dashboard.anonymousDonor") }} · {{ pledge.units }} unit{{ pledge.units !== 1 ? "s" : "" }}</span>
        <button
          v-if="pledge.status === 'pledged'"
          type="button"
          class="mockup-button"
          @click="emit('fulfill', request, pledge)"
        >
          {{ t("dashboard.markCompleted") }}
        </button>
        <span v-else class="pledge-status">{{ pledge.status }}</span>
      </div>
    </div>

    <p v-if="expired" class="request-expired-note">
      {{ t("dashboard.expiredHint", { date: request.neededBy }) }}
    </p>

    <p class="request-progress-label">
      {{ t("dashboard.progress") }}
    </p>
    <div class="request-progress">
      <span>{{ t("dashboard.published") }}</span>
      <span>{{ t("dashboard.seenBy", { count: seenCount }) }}</span>
      <span>{{ t("dashboard.responses") }}</span>
    </div>

    <div class="patient-actions">
      <button
        v-if="request.status === 'Draft'"
        type="button"
        class="mockup-button primary"
        @click="emit('publish', request)"
      >
        {{ t("dashboard.publishDraft") }}
      </button>
      <button
        v-if="isArchived"
        type="button"
        class="mockup-button primary"
        @click="emit('reopen', request)"
      >
        {{ t("dashboard.reopenRequest") }}
      </button>
      <button
        v-if="!isArchived"
        type="button"
        class="mockup-button"
        @click="emit('edit', request)"
      >
        {{ t("dashboard.editRequest") }}
      </button>
      <button
        v-if="request.status === 'Matched'"
        type="button"
        class="mockup-button"
        @click="emit('fulfill', request)"
      >
        {{ t("dashboard.markFulfilled") }}
      </button>
      <button
        type="button"
        class="mockup-button"
        @click="shareAppeal"
      >
        {{ copied ? t("dashboard.appealCopied") : t("dashboard.copyAppeal") }}
      </button>
      <button
        v-if="!isArchived"
        type="button"
        class="mockup-button"
        @click="emit('close', request)"
      >
        {{ t("dashboard.closeRequest") }}
      </button>
    </div>
  </section>
</template>
