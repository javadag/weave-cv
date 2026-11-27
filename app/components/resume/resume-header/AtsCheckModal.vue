<script setup lang="ts">
import { analyzeResumeAts } from "~/utils/ats/checkAts"

const modelValue = defineModel<boolean>({ default: false })

const resumeStore = useResumeStore()
const configsStore = useConfigsStore()
const { personal, core } = storeToRefs(resumeStore)
const { configs } = storeToRefs(configsStore)

const pageCount = ref(1)

watch(
  modelValue,
  (isOpen) => {
    if (!isOpen || import.meta.server) return
    const rendered = document.querySelectorAll("#resumePages .resumePage").length
    pageCount.value = Math.max(rendered, 1)
  },
  { immediate: true }
)

const report = computed(() =>
  analyzeResumeAts({
    personal: personal.value,
    core: core.value,
    configs: configs.value,
    pageCount: pageCount.value
  })
)

const scoreColor = computed(() => {
  if (report.value.score >= 80) return "text-green-600 dark:text-green-400"
  if (report.value.score >= 55) return "text-amber-600 dark:text-amber-400"
  return "text-red-600 dark:text-red-400"
})

const scoreBadgeColor = computed<"success" | "warning" | "error">(() => {
  if (report.value.score >= 80) return "success"
  if (report.value.score >= 55) return "warning"
  return "error"
})

function statusIcon(status: "pass" | "warn" | "fail"): string {
  if (status === "pass") return "i-lucide-check-circle-2"
  if (status === "warn") return "i-lucide-alert-triangle"
  return "i-lucide-x-circle"
}

function statusClass(status: "pass" | "warn" | "fail"): string {
  if (status === "pass") return "text-green-600 dark:text-green-400"
  if (status === "warn") return "text-amber-600 dark:text-amber-400"
  return "text-red-600 dark:text-red-400"
}
</script>

<template>
  <UModal v-model:open="modelValue" :ui="{ content: 'sm:max-w-lg' }">
    <template #content>
      <UCard :ui="{ body: 'p-4 sm:p-6' }">
        <template #header>
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="bg-primary/10 dark:bg-primary/20 flex size-10 shrink-0 items-center justify-center rounded-full">
                <UIcon name="i-lucide-shield-check" class="text-primary size-5" />
              </div>
              <div>
                <h3 class="text-default text-lg font-semibold">{{ $t("editor.ats.title") }}</h3>
                <p class="text-muted mt-0.5 text-xs">{{ $t("editor.ats.subtitle") }}</p>
              </div>
            </div>
            <div class="text-end">
              <div class="text-2xl font-bold" :class="scoreColor">{{ report.score }}%</div>
              <UBadge :color="scoreBadgeColor" variant="subtle" size="xs">
                {{ $t(`editor.ats.grade.${scoreBadgeColor}`) }}
              </UBadge>
            </div>
          </div>
        </template>

        <div class="space-y-2.5">
          <div
            v-for="check in report.checks"
            :key="check.id"
            class="border-muted/60 flex items-start gap-2.5 rounded-lg border p-3"
          >
            <UIcon :name="statusIcon(check.status)" :class="statusClass(check.status)" class="mt-0.5 size-4 shrink-0" />
            <div class="min-w-0 flex-1">
              <p class="text-default text-sm font-medium">{{ $t(`editor.ats.checks.${check.id}.title`) }}</p>
              <p class="text-muted text-xs">
                {{ $t(`editor.ats.checks.${check.id}.${check.status}`, check.params ?? {}) }}
              </p>
            </div>
          </div>
        </div>

        <template #footer>
          <div class="flex items-center justify-between">
            <span class="text-muted text-xs">
              {{ $t("editor.ats.stats", { words: report.wordCount, pages: report.pageCount }) }}
            </span>
            <UButton
              color="neutral"
              variant="ghost"
              @click="
                () => {
                  modelValue = false
                }
              "
            >
              {{ $t("editor.share.done") }}
            </UButton>
          </div>
        </template>
      </UCard>
    </template>
  </UModal>
</template>
