export function useSectionScrollSpy(sections: Ref<Array<{ id: string }>>, activeSection: Ref<string>) {
  let activeObserver: IntersectionObserver | null = null

  const cleanup = () => {
    activeObserver?.disconnect()
    activeObserver = null
  }

  watch(
    sections,
    async (newSections) => {
      await nextTick()
      cleanup()

      if (!newSections || newSections.length === 0) return
      if (!globalThis.IntersectionObserver) return

      activeObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) activeSection.value = entry.target.id
          }
        },
        { rootMargin: "-30% 0px -60% 0px" }
      )

      for (const section of newSections) {
        const el = document.querySelector(`#${section.id}`)
        if (el) activeObserver.observe(el)
      }
    },
    { immediate: true }
  )

  onUnmounted(cleanup)
}
