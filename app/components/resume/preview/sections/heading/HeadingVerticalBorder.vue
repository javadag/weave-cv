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
      borderInlineStartColor: props.headingColor,
      display: 'flex',
      alignItems: 'center',
      paddingInlineStart: '0.3em',
      borderInlineStartWidth: '0.2em',
      borderInlineStartStyle: 'solid',
      lineHeight: '1.2'
    }"
  >
    <HeadingIcon :icon-html="iconHtml" />
    <span :style="{ display: 'inline-flex', alignItems: 'center', lineHeight: '1.2' }">
      {{ props.section.title }}
    </span>
  </div>
</template>
