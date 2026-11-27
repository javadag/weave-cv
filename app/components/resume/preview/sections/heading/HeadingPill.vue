<script setup lang="ts">
import HeadingIcon from "./HeadingIcon.vue"

const props = defineProps<{
  section: { title: string }
  headingColor: string
  iconHtml?: string | null
  iconSize?: number
}>()

const backgroundColor = computed(() => {
  const raw = props.headingColor.replace("#", "").trim()
  const hex = raw.length === 3 ? [...raw].map((c) => c + c).join("") : raw
  const r = Number.parseInt(hex.slice(0, 2), 16)
  const g = Number.parseInt(hex.slice(2, 4), 16)
  const b = Number.parseInt(hex.slice(4, 6), 16)
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return "rgba(0, 0, 0, 0.15)"
  }
  return `rgba(${r}, ${g}, ${b}, 0.15)`
})
</script>

<template>
  <div
    :style="{
      backgroundColor: backgroundColor,
      color: props.headingColor,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      padding: '0.3em 1em',
      borderRadius: '1.5em',
      lineHeight: '1.2'
    }"
  >
    <HeadingIcon :icon-html="iconHtml" />
    <span :style="{ display: 'inline-flex', alignItems: 'center', lineHeight: '1.2' }">
      {{ props.section.title }}
    </span>
  </div>
</template>
