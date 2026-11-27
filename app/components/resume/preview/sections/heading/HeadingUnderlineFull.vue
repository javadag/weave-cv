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
      borderBottomColor: props.headingColor,
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      borderBottomWidth: '0.15em',
      paddingBottom: '0.15em',
      lineHeight: '1.2'
    }"
  >
    <HeadingIcon :icon-html="iconHtml" />
    <span :style="{ display: 'inline-flex', alignItems: 'center', lineHeight: '1.2' }">
      {{ props.section.title }}
    </span>
  </div>
</template>
