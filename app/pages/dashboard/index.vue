<script setup lang="ts">
import CreateResumeButton from "~/components/dashboard/CreateResumeButton.vue"
import EmptyState from "~/components/dashboard/EmptyState.vue"
import ImportResumeButton from "~/components/dashboard/ImportResumeButton.vue"
import LoadingSkeleton from "~/components/dashboard/LoadingSkeleton.vue"
import ResumeGrid from "~/components/dashboard/ResumeGrid.vue"
import { useResumeCount } from "~/composables/useResumeCount"

const { t } = useI18n()

definePageMeta({ layout: "dashboard" })

useSeoMeta({
  title: () => t("seo.dashboardIndex.title"),
  description: () => t("seo.dashboardIndex.description"),
  ogTitle: () => t("seo.dashboardIndex.title"),
  ogDescription: () => t("seo.dashboardIndex.description"),
  ogUrl: "/dashboard",
  twitterTitle: () => t("seo.dashboardIndex.title"),
  twitterDescription: () => t("seo.dashboardIndex.description")
})

useHead({
  meta: [{ name: "robots", content: "noindex, nofollow" }]
})

const { resumes, count, status, error, refresh } = useResumeCount()

const isLoading = computed(() => status.value === "idle" || status.value === "pending")

const searchQuery = ref("")
const sortBy = ref<"updated" | "created" | "title">("updated")
const visibilityFilter = ref<"all" | "public">("all")

const sortOptions = computed(() => [
  { label: t("dashboard.myResumes.sortUpdated"), value: "updated" },
  { label: t("dashboard.myResumes.sortCreated"), value: "created" },
  { label: t("dashboard.myResumes.sortTitle"), value: "title" }
])

const hasPublicResumes = computed(() => (resumes.value ?? []).some((r) => r.is_public))

const filteredResumes = computed(() => {
  const list = [...(resumes.value ?? [])]
  const q = searchQuery.value.trim().toLowerCase()

  const filtered = list.filter((r) => {
    if (visibilityFilter.value === "public" && !r.is_public) return false
    if (!q) return true
    const personal = r.content?.personal
    return (
      r.title.toLowerCase().includes(q) ||
      (personal?.title ?? "").toLowerCase().includes(q) ||
      (personal?.subtitle ?? "").toLowerCase().includes(q)
    )
  })

  filtered.sort((a, b) => {
    if (sortBy.value === "title") return a.title.localeCompare(b.title)
    if (sortBy.value === "created") return Date.parse(b.created_at) - Date.parse(a.created_at)
    return Date.parse(b.updated_at) - Date.parse(a.updated_at)
  })

  return filtered
})
</script>

<template>
  <div class="mx-auto w-full max-w-7xl">
    <div class="border-default/60 mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-5">
      <div class="min-w-0 flex-1">
        <h1 class="text-default text-2xl font-bold tracking-tight sm:text-[1.75rem]">
          {{ $t("dashboard.myResumes.title") }}
        </h1>
        <p class="text-muted mt-1 text-sm">{{ $t("dashboard.myResumes.subtitle") }}</p>
      </div>
      <div class="flex flex-wrap items-center gap-2.5">
        <ImportResumeButton @created="() => refresh()" />
        <CreateResumeButton @created="() => refresh()" />
      </div>
    </div>
    <UAlert
      v-if="error"
      color="error"
      variant="soft"
      :title="$t('dashboard.myResumes.errorTitle')"
      :description="$t('dashboard.myResumes.errorDesc')"
      class="mb-6"
    >
      <template #actions>
        <UButton color="error" variant="outline" size="xs" @click="() => refresh()">
          {{ $t("dashboard.myResumes.retry") }}
        </UButton>
      </template>
    </UAlert>
    <div
      v-if="!isLoading && resumes && resumes.length > 0"
      class="mb-6 flex flex-wrap items-center justify-between gap-3"
    >
      <UInput
        v-model="searchQuery"
        icon="i-lucide-search"
        :placeholder="$t('dashboard.myResumes.searchPlaceholder')"
        class="w-full sm:w-72"
      />
      <div class="flex flex-wrap items-center gap-2.5">
        <div
          v-if="hasPublicResumes"
          class="bg-default border-default inline-flex items-center gap-0.5 rounded-lg border p-0.5"
        >
          <UButton
            size="xs"
            :color="visibilityFilter === 'all' ? 'primary' : 'neutral'"
            :variant="visibilityFilter === 'all' ? 'soft' : 'ghost'"
            @click="
              () => {
                visibilityFilter = 'all'
              }
            "
          >
            {{ $t("dashboard.myResumes.filterAll") }}
          </UButton>
          <UButton
            size="xs"
            :color="visibilityFilter === 'public' ? 'primary' : 'neutral'"
            :variant="visibilityFilter === 'public' ? 'soft' : 'ghost'"
            icon="i-lucide-globe"
            @click="
              () => {
                visibilityFilter = 'public'
              }
            "
          >
            {{ $t("dashboard.myResumes.filterPublic") }}
          </UButton>
        </div>
        <USelect v-model="sortBy" :items="sortOptions" value-key="value" label-key="label" class="w-44" />
      </div>
    </div>
    <LoadingSkeleton v-if="isLoading" />
    <EmptyState v-else-if="!error && resumes?.length === 0" />
    <div
      v-else-if="!error && filteredResumes.length === 0"
      class="bg-default/50 border-default flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center"
    >
      <UIcon name="i-lucide-search-x" class="text-muted mb-2 size-8" />
      <p class="text-default text-sm font-medium">{{ $t("dashboard.myResumes.noMatches") }}</p>
      <UButton
        color="neutral"
        variant="ghost"
        size="sm"
        class="mt-2"
        @click="
          () => {
            searchQuery = ''
            visibilityFilter = 'all'
          }
        "
      >
        {{ $t("dashboard.myResumes.clearFilters") }}
      </UButton>
    </div>
    <ResumeGrid
      v-else-if="filteredResumes.length > 0"
      :resumes="filteredResumes"
      :resume-count="count"
      @refresh="() => refresh()"
    />
  </div>
</template>
