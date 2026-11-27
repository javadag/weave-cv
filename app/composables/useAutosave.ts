import { onBeforeRouteLeave } from "vue-router"
import type { TConfigs } from "~/utils/schemas/configs/configs.schema"
import type { TCoreSections, TPersonalContent } from "~/utils/schemas/content.schema"

const SAVE_DEBOUNCE_MS = 2 * 1000
const AUTOSAVE_INTERVAL_MS = 30 * 1000
const storageKey = (id: string) => `autosave_${id}`

interface OfflineDraft {
  payload: {
    title: string
    content: { personal: TPersonalContent | null; core: TCoreSections | null }
    configs: TConfigs
  }
  savedAt: string
}

function safeGetOfflineDraft(id: string): OfflineDraft | null {
  try {
    const raw = localStorage.getItem(storageKey(id))
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<OfflineDraft>
    if (!parsed?.payload || typeof parsed.savedAt !== "string") return null
    return parsed as OfflineDraft
  } catch {
    return null
  }
}

function safeRemoveOfflineDraft(id: string): void {
  try {
    localStorage.removeItem(storageKey(id))
  } catch {
    // Ignore storage errors (private mode / restricted storage)
  }
}

export function useAutosave(resumeId: Ref<string>) {
  const resumeStore = useResumeStore()
  const configsStore = useConfigsStore()
  const { title, personal, core } = storeToRefs(resumeStore)
  const { configs } = storeToRefs(configsStore)
  const toast = useToast()
  const { initialized } = useStoreReady()

  const isOnline = useOnline()
  const isDirty = ref(false)
  const isSaving = ref(false)
  const lastSavedAt = ref<Date | null>(null)
  const hasPendingOfflineChanges = ref(false)

  let revision = 0
  let isHydratingOffline = false
  let saveTimer: ReturnType<typeof setTimeout> | null = null
  let saveTail: Promise<boolean> = Promise.resolve(true)

  const getPayload = () => ({
    title: title.value,
    content: { personal: personal.value, core: core.value },
    configs: configs.value
  })

  const runSave = async (targetId: string, payload: ReturnType<typeof getPayload>, savedRevision: number): Promise<boolean> => {
    if (!targetId) return false
    isSaving.value = true
    try {
      await $fetch(`/api/resumes/${targetId}`, {
        method: "PUT",
        body: payload
      })
      // Only clear dirty/offline state if we're still on the same resume and nothing changed while in flight
      if (resumeId.value === targetId && revision === savedRevision) {
        isDirty.value = false
        lastSavedAt.value = new Date()
        safeRemoveOfflineDraft(targetId)
        hasPendingOfflineChanges.value = false
      } else if (resumeId.value !== targetId) {
        safeRemoveOfflineDraft(targetId)
      }
      return true
    } catch {
      return false
    } finally {
      isSaving.value = false
    }
  }

  // Serialize saves so concurrent requests can never drop newer changes.
  const saveToServer = (): Promise<boolean> => {
    const targetId = resumeId.value
    const payload = getPayload()
    const savedRevision = revision
    const tail = saveTail
    const result = (async () => {
      await tail
      return runSave(targetId, payload, savedRevision)
    })()
    saveTail = result
    return result
  }

  const saveOffline = () => {
    try {
      localStorage.setItem(
        storageKey(resumeId.value),
        JSON.stringify({ payload: getPayload(), savedAt: new Date().toISOString() })
      )
      hasPendingOfflineChanges.value = true
      isDirty.value = false
    } catch {
      // QuotaExceededError or disabled storage — keep isDirty true so user knows changes aren't persisted
    }
  }

  const restoreOfflineDraft = (serverUpdatedAt?: string | null): void => {
    const draft = safeGetOfflineDraft(resumeId.value)
    if (!draft) return

    const draftTime = Date.parse(draft.savedAt)
    const serverTime = serverUpdatedAt ? Date.parse(serverUpdatedAt) : 0

    if (!Number.isNaN(draftTime) && !Number.isNaN(serverTime) && draftTime <= serverTime) {
      safeRemoveOfflineDraft(resumeId.value)
      hasPendingOfflineChanges.value = false
      return
    }

    isHydratingOffline = true
    if (draft.payload.content?.personal) {
      resumeStore.setContent({
        personal: draft.payload.content.personal,
        core: draft.payload.content.core ?? {}
      })
    }
    if (draft.payload.configs) {
      configsStore.setConfigs(draft.payload.configs)
    }
    if (typeof draft.payload.title === "string") {
      resumeStore.setTitle(draft.payload.title)
    }
    hasPendingOfflineChanges.value = true
    isDirty.value = true
    nextTick(() => {
      isHydratingOffline = false
    })
  }

  const backgroundSave = async (shouldShowSyncToast = false) => {
    if (!isDirty.value && !hasPendingOfflineChanges.value) return
    if (isOnline.value) {
      const ok = await saveToServer()
      if (ok && shouldShowSyncToast) {
        toast.add({ title: "Back online", description: "Offline changes have been synced", color: "success" })
      }
    } else {
      saveOffline()
    }
  }

  const clearSaveTimer = () => {
    if (!saveTimer) return
    clearTimeout(saveTimer)
    saveTimer = null
  }

  const scheduleSave = (delay = SAVE_DEBOUNCE_MS) => {
    clearSaveTimer()
    saveTimer = setTimeout(() => {
      saveTimer = null
      void backgroundSave()
    }, delay)
  }

  const flushPendingSave = () => {
    clearSaveTimer()
    return backgroundSave()
  }

  // Called by the save button / Ctrl+S — cancels any pending debounce and saves current state
  const save = async (): Promise<boolean> => {
    clearSaveTimer()
    if (isOnline.value) return saveToServer()
    saveOffline()
    return false
  }

  // Track dirty state — skip changes from initial store population or offline draft hydration
  watch(
    [title, personal, core, configs],
    () => {
      if (!initialized.value || isHydratingOffline) return
      revision++
      isDirty.value = true
      scheduleSave()
    },
    { deep: true }
  )

  onMounted(() => {
    if (safeGetOfflineDraft(resumeId.value)) {
      hasPendingOfflineChanges.value = true
    }
  })

  onUnmounted(() => {
    clearSaveTimer()
  })

  // Best-effort save before navigating away inside the app
  onBeforeRouteLeave(async () => {
    await flushPendingSave()
  })

  // Safety net / retry for saves that fail or slip through the watcher
  useIntervalFn(() => void backgroundSave(), AUTOSAVE_INTERVAL_MS)

  watch(isOnline, (online, wasOnline) => {
    if (online && !wasOnline) void backgroundSave(true)
  })

  return {
    isDirty,
    isSaving,
    lastSavedAt,
    isOnline,
    hasPendingOfflineChanges,
    save,
    restoreOfflineDraft
  }
}

export type AutosaveContext = ReturnType<typeof useAutosave>
