<script setup lang="ts">
import type { CSSProperties } from "vue"

const props = defineProps<{
  section: { title: string }
  headingColor: string
  iconHtml?: string | null
  iconSize?: number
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
  <div
    :style="{
      borderBottomColor: props.headingColor,
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      borderBottomWidth: '0.15em',
      paddingBottom: '0.15em',
      lineHeight: '1.2'
    }"
  >
    <span v-if="iconHtml" :style="iconStyle" v-html="iconHtml" />
    <span :style="{ display: 'inline-flex', alignItems: 'center', lineHeight: '1.2' }">
      {{ props.section.title }}
    </span>
  </div>
</template>
