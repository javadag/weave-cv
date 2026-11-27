<script setup lang="ts">
import type { TResume } from "~/types/resume.types"
import MiniResumePreview from "./MiniResumePreview.vue"

interface Props {
  resume: TResume
}

const props = defineProps<Props>()
</script>

<template>
  <div class="bg-muted/40 relative h-56 overflow-hidden p-2.5">
    <div
      v-if="props.resume.is_public"
      class="bg-default/90 absolute inset-e-4 top-4 z-10 inline-flex items-center gap-1 rounded-full border border-emerald-500/25 px-2 py-0.5 text-[11px] font-medium text-emerald-600 shadow-xs backdrop-blur-sm dark:text-emerald-400"
    >
      <UIcon name="i-lucide-globe" class="size-3" />
      <span>{{ props.resume.public_view_count ?? 0 }}</span>
    </div>
    <ULink
      :to="`/editor/${props.resume.id}`"
      class="border-default/60 block h-full w-full cursor-pointer overflow-hidden rounded-lg border shadow-xs transition-transform duration-200 group-hover:scale-[1.015]"
    >
      <MiniResumePreview
        :resume-id="props.resume.id"
        :personal="props.resume.content.personal"
        :core="props.resume.content.core"
        :configs="props.resume.configs"
        :resume-title="props.resume.title"
      />
    </ULink>
  </div>
</template>
