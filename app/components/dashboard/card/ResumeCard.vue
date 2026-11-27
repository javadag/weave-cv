<script setup lang="ts">
import DeleteResumeModal from "~/components/dashboard/card/DeleteResumeModal.vue"
import type { TResume } from "~/types/resume.types"
import ResumeCardContent from "./ResumeCardContent.vue"

interface Props {
  resume: TResume
  disableDuplicate?: boolean
}

const props = defineProps<Props>()

const emits = defineEmits<{
  refresh: []
}>()

const { t } = useI18n()
const { language } = useLocaleInfo()
const isDeleteModalOpen = ref(false)
const isDuplicating = ref(false)
const toast = useToast()

const formatDate = (dateString: string | null) => {
  if (!dateString) return ""
  return new Date(dateString).toLocaleDateString(language.value, {
    year: "numeric",
    month: "short",
    day: "numeric"
  })
}

const dateLabel = computed(() => {
  if (props.resume.updated_at && props.resume.updated_at !== props.resume.created_at) {
    return t("resumeCard.updatedAt", { date: formatDate(props.resume.updated_at) })
  }
  return t("resumeCard.createdAt", { date: formatDate(props.resume.created_at) })
})

const refreshData = () => {
  emits("refresh")
}

const handleDeleteClick = () => {
  isDeleteModalOpen.value = true
}

const handleDuplicateClick = async () => {
  if (isDuplicating.value) return

  isDuplicating.value = true

  try {
    await $fetch(`/api/resumes/${props.resume.id}/duplicate`, {
      method: "POST"
    })

    toast.add({
      title: t("resumeCard.duplicateSuccessTitle"),
      description: t("resumeCard.duplicateSuccessDesc"),
      color: "success"
    })

    refreshData()
  } catch (error) {
    console.error("Failed to duplicate resume:", error)

    toast.add({
      title: t("resumeCard.duplicateErrorTitle"),
      description: t("resumeCard.duplicateErrorDesc"),
      color: "error"
    })
  } finally {
    isDuplicating.value = false
  }
}
const handleCopyPublicLink = async () => {
  if (!props.resume.slug) return
  const origin = typeof globalThis !== "undefined" && globalThis.location ? location.origin : "https://weavecv.app"
  try {
    await navigator.clipboard.writeText(`${origin}/r/${props.resume.slug}`)
    toast.add({
      title: t("editor.share.linkCopied"),
      color: "success"
    })
  } catch {
    toast.add({
      title: t("editor.share.copyError"),
      color: "error"
    })
  }
}

const menuItems = computed(() => [
  [
    {
      label: t("resumeCard.openEditor"),
      icon: "i-lucide-pencil",
      onSelect: () => navigateTo(`/editor/${props.resume.id}`)
    },
    ...(props.resume.is_public && props.resume.slug
      ? [
          {
            label: t("editor.share.copyLink"),
            icon: "i-lucide-link",
            onSelect: () => handleCopyPublicLink()
          }
        ]
      : []),
    {
      label: t(isDuplicating.value ? "resumeCard.duplicating" : "resumeCard.duplicate"),
      icon: "i-lucide-copy",
      disabled: isDuplicating.value || props.disableDuplicate,
      onSelect: () => handleDuplicateClick()
    },
    {
      label: t("resumeCard.delete"),
      icon: "i-lucide-trash",
      onSelect: () => handleDeleteClick()
    }
  ]
])
</script>

<template>
  <UCard
    class="group hover:border-primary/40 relative flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
    :ui="{
      body: 'p-0 sm:p-0 flex flex-1 flex-col'
    }"
  >
    <div
      v-if="isDuplicating"
      class="bg-default/50 absolute inset-0 z-20 flex items-center justify-center backdrop-blur-[1px]"
    >
      <UIcon name="i-lucide-loader-2" class="text-primary size-8 animate-spin" />
    </div>
    <ResumeCardContent :resume="resume" />
    <div class="border-default/60 flex items-center justify-between gap-2 border-t px-3.5 py-3">
      <ULink :to="`/editor/${resume.id}`" class="min-w-0 flex-1">
        <h3 class="text-default group-hover:text-primary truncate text-sm font-semibold transition-colors">
          {{ resume.title }}
        </h3>
        <p class="text-muted mt-0.5 truncate text-xs">
          {{ dateLabel }}
        </p>
      </ULink>
      <UDropdownMenu :items="menuItems" size="sm">
        <UButton
          color="neutral"
          variant="ghost"
          icon="i-lucide-ellipsis-vertical"
          size="xs"
          class="shrink-0"
          :aria-label="$t('resumeCard.actions')"
          :loading="isDuplicating"
        />
      </UDropdownMenu>
    </div>
  </UCard>
  <DeleteResumeModal v-model="isDeleteModalOpen" :resume="resume" @deleted="refreshData" />
</template>
