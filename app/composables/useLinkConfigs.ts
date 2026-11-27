import { computed, unref, type MaybeRef } from "vue"
import { sanitizeLinkUrl } from "#shared/utils/sanitize"

export function useLinkConfigs(url?: MaybeRef<string | undefined>) {
  const configsStore = useConfigsStore()
  const { configs } = storeToRefs(configsStore)

  const linksConfig = computed(() => configs.value.general.links)

  const safeUrl = computed(() => sanitizeLinkUrl(unref(url)))

  const isLink = computed(() => Boolean(safeUrl.value))

  const linkAttributes = computed(() => {
    if (!safeUrl.value) return {}

    return {
      href: safeUrl.value,
      target: "_blank",
      rel: "noopener noreferrer"
    }
  })

  const linkStyles = computed<{ textDecoration: string; textUnderlineOffset: string; color: string }>(() => {
    return {
      textDecoration: linksConfig.value.underline ? "underline" : "none",
      textUnderlineOffset: linksConfig.value.underline ? "0.15em" : "0",
      color: linksConfig.value.color
    }
  })
  const linkIconStyles = computed(() => {
    return {
      visible: linksConfig.value.icon.visible,
      color: linksConfig.value.icon.color,
      type: linksConfig.value.icon.type
    }
  })

  return {
    isLink,
    linkAttributes,
    linkStyles,
    linkIconStyles
  }
}
