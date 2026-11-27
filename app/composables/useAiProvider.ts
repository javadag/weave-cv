import { buildAiKeyStore, clampKeys, type AiKeyStore } from "~/services/ai/registry"

const STORAGE_KEY = "weave-cv:ai-keys"

function loadStoredKeys(): AiKeyStore | null {
  if (import.meta.server) return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return buildAiKeyStore(JSON.parse(raw))
  } catch {
    return null
  }
}

function persistKeys(v: AiKeyStore | null) {
  if (import.meta.server) return
  try {
    if (v) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clampKeys(v)))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // Ignore storage errors (private mode / quota)
  }
}

export function useAiProvider() {
  const keys = useState<AiKeyStore | null>("weave-cv:ai-keys", () => loadStoredKeys())

  function setKeys(k: AiKeyStore | null) {
    keys.value = k
    persistKeys(k)
  }

  function hasKeys(): boolean {
    return keys.value !== null && keys.value.key.trim().length > 0
  }

  return { keys, setKeys, hasKeys }
}
