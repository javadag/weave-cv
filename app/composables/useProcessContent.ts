import type { TResumeState } from "~/stores/resume.store"
import { processContents, type ContentCacheEntry } from "~/utils/preview/core/contentComparator"
import type { TCoreSections } from "~/utils/schemas/content.schema"

export function useProcessContent(core: Ref<TResumeState["core"]>, _title?: Ref<TResumeState["title"]>) {
  // Component-scoped cache so title edits never leak memory and SSR requests stay isolated
  const cache: ContentCacheEntry = {
    previousState: {} as TCoreSections
  }

  function processContent() {
    const previewStore = usePreviewStore()
    const { contentLines } = storeToRefs(previewStore)
    const { setContentLines } = previewStore

    if (!core.value) {
      cache.previousState = {} as TCoreSections
      setContentLines(new Map())
      return
    }

    const processedContents = new Map(contentLines.value)
    processContents(core.value, cache, processedContents)

    // Snapshot descriptions so unchanged entries are skipped on subsequent keystrokes
    const nextSnapshot: Record<string, TCoreSections[string]> = {}
    for (const [sectionKey, section] of Object.entries(core.value)) {
      nextSnapshot[sectionKey] = {
        ...section,
        contents: section.contents.map((item) => ({ ...item }))
      } as TCoreSections[string]
    }
    cache.previousState = nextSnapshot

    setContentLines(processedContents)
  }

  watch(core, processContent, { deep: true, immediate: true })
}
