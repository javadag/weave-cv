<script setup lang="ts">
import type { CSSProperties } from "vue"

const props = defineProps<{
  iconHtml?: string | null
}>()

const iconStyle = computed<CSSProperties>(() => ({
  display: "inline-flex",
  alignItems: "center",
  marginInlineEnd: props.iconHtml ? "0.4em" : "0",
  flexShrink: 0,
  color: "currentColor"
}))
</script>

<template>
  <span v-if="iconHtml" :style="iconStyle" v-html="iconHtml" />
</template>
