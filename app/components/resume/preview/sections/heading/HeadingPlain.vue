<script setup lang="ts">
import HeadingIcon from "./HeadingIcon.vue"

const props = defineProps<{
  section: { title: string }
  iconHtml?: string | null
  iconSize?: number
}>()
</script>
<template>
  <span :style="{ display: 'flex', alignItems: 'center', lineHeight: '1.2' }">
    <HeadingIcon :icon-html="iconHtml" />
    <span :style="{ display: 'inline-flex', alignItems: 'center', lineHeight: '1.2' }">
      {{ props.section.title }}
    </span>
  </span>
</template>
