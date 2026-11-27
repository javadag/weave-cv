/* eslint-disable unicorn/prefer-structured-clone */
import type { TConfigs } from "~/utils/schemas/configs/configs.schema"
import type { TCoreSections, TPersonalContent } from "~/utils/schemas/content.schema"

const MAX_HISTORY = 30
const DEBOUNCE_MS = 500

type Snapshot = {
  title: string
  personal: TPersonalContent
  core: TCoreSections
  configs: TConfigs
}

function cloneSnapshot(snap: Snapshot): Snapshot {
  return JSON.parse(JSON.stringify(snap))
}

export function useUndoRedo() {
  const resumeStore = useResumeStore()
  const configsStore = useConfigsStore()
  const { title, personal, core } = storeToRefs(resumeStore)
  const { configs } = storeToRefs(configsStore)
  const { initialized } = useStoreReady()

  const stack: Snapshot[] = []
  const stackLength = ref(0)
  const pointer = ref(-1)
  let isRestoring = false
  let timer: ReturnType<typeof setTimeout> | null = null
  let isSnapshotInitialized = false

  const takeSnapshot = (): Snapshot =>
    cloneSnapshot({
      title: title.value,
      personal: toRaw(personal.value!),
      core: core.value ? toRaw(core.value) : {},
      configs: toRaw(configs.value)
    })

  const commit = () => {
    if (!personal.value) return
    if (pointer.value < stack.length - 1) {
      stack.splice(pointer.value + 1)
    }
    stack.push(takeSnapshot())
    if (stack.length > MAX_HISTORY) stack.shift()
    stackLength.value = stack.length
    pointer.value = stack.length - 1
  }

  const clearTimer = () => {
    if (!timer) return
    clearTimeout(timer)
    timer = null
  }

  const scheduleCommit = () => {
    if (isRestoring || !isSnapshotInitialized) return
    clearTimer()
    timer = setTimeout(() => {
      timer = null
      commit()
    }, DEBOUNCE_MS)
  }

  const flushPending = () => {
    if (!timer) return
    clearTimer()
    commit()
  }

  watch([title, personal, core, configs], scheduleCommit, { deep: true })

  // Seed the snapshot stack once the store is ready
  watch(
    initialized,
    (ready) => {
      if (!ready || isSnapshotInitialized || !personal.value) {
        return
      }

      isSnapshotInitialized = true
      stack.length = 0
      stack.push(takeSnapshot())
      stackLength.value = stack.length
      pointer.value = 0
    },
    { immediate: true }
  )

  onUnmounted(() => {
    clearTimer()
  })

  const canUndo = computed(() => pointer.value > 0)
  const canRedo = computed(() => pointer.value < stackLength.value - 1)

  const applySnapshot = (snap: Snapshot) => {
    isRestoring = true
    const cloned = cloneSnapshot(snap)
    resumeStore.setTitle(cloned.title)
    resumeStore.setContent({ personal: cloned.personal, core: cloned.core })
    configsStore.setConfigs(cloned.configs)
    nextTick(() => {
      isRestoring = false
    })
  }

  const undo = () => {
    flushPending()
    if (!canUndo.value) return
    pointer.value--
    applySnapshot(stack[pointer.value]!)
  }

  const redo = () => {
    flushPending()
    if (!canRedo.value) return
    pointer.value++
    applySnapshot(stack[pointer.value]!)
  }

  return { canUndo, canRedo, undo, redo }
}
