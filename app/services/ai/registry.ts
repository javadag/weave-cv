import { AI_PROVIDERS, type AiProviderConfig, type AiProviderId } from "#shared/utils/ai/providers"

export { AI_PROVIDERS, type AiProviderConfig as AiProviderRegistry, type AiProviderId } from "#shared/utils/ai/providers"

export interface AiKeyStore {
  provider: AiProviderId
  key: string
  model?: string
  baseUrl?: string
}

export function clampKeys(k: Partial<AiKeyStore>): AiKeyStore | null {
  if (!k || typeof k.key !== "string" || !k.key.trim()) return null
  const provider = (AI_PROVIDERS.some((p: AiProviderConfig) => p.id === k.provider) ? k.provider : AI_PROVIDERS[0]!.id) as AiProviderId
  return {
    provider,
    key: k.key.trim(),
    model: typeof k.model === "string" && k.model.trim() ? k.model.trim() : undefined,
    baseUrl: typeof k.baseUrl === "string" && k.baseUrl.trim() ? k.baseUrl.trim() : undefined
  }
}

export function buildAiKeyStore(data: unknown): AiKeyStore | null {
  if (!data || typeof data !== "object") return null
  return clampKeys(data as Partial<AiKeyStore>)
}
