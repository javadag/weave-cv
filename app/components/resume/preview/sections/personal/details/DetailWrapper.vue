<script setup lang="ts">
import type { CSSProperties } from "vue"
import { sanitizeLinkUrl } from "#shared/utils/sanitize"

interface Props {
  style: CSSProperties
  url?: string
}

const props = withDefaults(defineProps<Props>(), {
  url: undefined
})

const safeUrl = computed(() => sanitizeLinkUrl(props.url))
const hasUrl = computed(() => Boolean(safeUrl.value))

const configsStore = useConfigsStore()
const { configs } = storeToRefs(configsStore)

const combinedStyle = computed<CSSProperties>(() => ({
  color: configs.value.general.colors.primary.textColor,
  minWidth: "0",
  textDecorationLine: configs.value.personal.details.underline && hasUrl.value ? "underline" : "none",
  textUnderlineOffset: "0.15em",
  textDecorationColor: configs.value.personal.details.color,
  ...props.style
}))
</script>

<template>
  <a v-if="safeUrl" :href="safeUrl" target="_blank" rel="noopener noreferrer" :style="combinedStyle">
    <slot />
  </a>
  <span v-else :style="combinedStyle">
    <slot />
  </span>
</template>
