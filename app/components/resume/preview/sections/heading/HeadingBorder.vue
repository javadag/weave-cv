<script setup lang="ts">
import HeadingIcon from "./HeadingIcon.vue"

const props = defineProps<{
  section: { title: string }
  headingColor: string
  iconHtml?: string | null
  iconSize?: number
}>()
</script>
<template>
  <div
    :style="{
      borderColor: props.headingColor,
      borderBlockStartWidth: '0.15em',
      borderBlockEndWidth: '0.15em',
      padding: '0.15em 0.5em',
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      borderRadius: '0.2em',
      lineHeight: '1.2'
    }"
  >
    <HeadingIcon :icon-html="iconHtml" />
    <span :style="{ display: 'inline-flex', alignItems: 'center', lineHeight: '1.2' }">
      {{ props.section.title }}
    </span>
  </div>
</template>
