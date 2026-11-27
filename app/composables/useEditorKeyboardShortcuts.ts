interface UndoRedo {
  canUndo: Ref<boolean>
  canRedo: Ref<boolean>
  undo: () => void
  redo: () => void
}

interface SaveController {
  save: () => Promise<boolean>
}

export function useEditorKeyboardShortcuts(undoRedo?: UndoRedo, autosave?: SaveController) {
  const { t } = useI18n()
  const toast = useToast()

  const handleKeydown = (e: KeyboardEvent) => {
    const isMod = e.metaKey || e.ctrlKey
    if (!isMod) return

    const key = e.key.toLowerCase()

    // Ctrl/Cmd + S → Save (works even while focused in inputs or Tiptap)
    if (key === "s" && autosave) {
      e.preventDefault()
      void (async () => {
        const success = await autosave.save()
        if (success) {
          toast.add({
            title: t("editor.header.savedTitle"),
            description: t("editor.header.savedDesc"),
            color: "success"
          })
        }
      })()
      return
    }

    // Don't intercept undo/redo when focus is inside an editable element
    // — let Tiptap/inputs handle their own undo/redo
    const target = e.target as HTMLElement | null
    if (!target) return
    const isEditable = target.isContentEditable
    const isInput = target.tagName === "INPUT" || target.tagName === "TEXTAREA"
    if (isEditable || isInput) return

    // Ctrl/Cmd + Z (without Shift) → Undo
    if (!e.shiftKey && key === "z") {
      e.preventDefault()
      undoRedo?.undo()
      return
    }

    // Ctrl/Cmd + Shift + Z  OR  Ctrl/Cmd + Y → Redo
    if ((e.shiftKey && key === "z") || key === "y") {
      e.preventDefault()
      undoRedo?.redo()
      return
    }
  }

  onMounted(() => {
    addEventListener("keydown", handleKeydown)
  })

  onUnmounted(() => {
    removeEventListener("keydown", handleKeydown)
  })
}
