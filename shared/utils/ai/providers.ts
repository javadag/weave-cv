export type AiProviderId =
  | "deepseek"
  | "groq"
  | "openai"
  | "anthropic"
  | "gemini"
  | "mistral"
  | "perplexity"
  | "openrouter"
  | "custom"

export type AiId = AiProviderId

export type HonestyLevel = "faithful" | "balanced" | "bold"

export interface AiProviderConfig {
  id: AiProviderId
  label: string
  baseURL: string
  defaultModel: string
  /** Popular models the user can pick from in the settings UI */
  models: string[]
  modelEditable: boolean
  baseUrlRequired?: boolean
  keyHintUrl?: string
}

export const AI_PROVIDERS: AiProviderConfig[] = [
  {
    id: "deepseek",
    label: "DeepSeek",
    baseURL: "https://api.deepseek.com/v1",
    defaultModel: "deepseek-chat",
    models: ["deepseek-chat", "deepseek-reasoner"],
    modelEditable: true,
    keyHintUrl: "https://platform.deepseek.com/api_keys"
  },
  {
    id: "groq",
    label: "Groq",
    baseURL: "https://api.groq.com/openai/v1",
    defaultModel: "llama-3.3-70b-versatile",
    models: [
      "llama-3.3-70b-versatile",
      "llama-3.1-8b-instant",
      "gemma2-9b-it",
      "mixtral-8x7b-32768",
      "deepseek-r1-distill-llama-70b"
    ],
    modelEditable: true,
    keyHintUrl: "https://console.groq.com/keys"
  },
  {
    id: "openai",
    label: "OpenAI",
    baseURL: "https://api.openai.com/v1",
    defaultModel: "gpt-4.1-mini",
    models: ["gpt-4.1-mini", "gpt-4.1", "gpt-4o-mini", "gpt-4o", "o4-mini", "o3-mini"],
    modelEditable: true,
    keyHintUrl: "https://platform.openai.com/api-keys"
  },
  {
    id: "anthropic",
    label: "Anthropic",
    baseURL: "https://api.anthropic.com/v1",
    defaultModel: "claude-sonnet-4-20250514",
    models: [
      "claude-sonnet-4-20250514",
      "claude-3-5-sonnet-latest",
      "claude-3-5-haiku-latest",
      "claude-opus-4-20250514"
    ],
    modelEditable: true,
    keyHintUrl: "https://console.anthropic.com/settings/keys"
  },
  {
    id: "gemini",
    label: "Gemini",
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai",
    defaultModel: "gemini-2.5-flash",
    models: ["gemini-2.5-flash", "gemini-2.5-pro", "gemini-2.0-flash", "gemini-2.0-flash-lite"],
    modelEditable: true,
    keyHintUrl: "https://aistudio.google.com/app/apikey"
  },
  {
    id: "mistral",
    label: "Mistral",
    baseURL: "https://api.mistral.ai/v1",
    defaultModel: "mistral-small-latest",
    models: ["mistral-small-latest", "mistral-medium-latest", "mistral-large-latest", "open-mistral-nemo"],
    modelEditable: true,
    keyHintUrl: "https://console.mistral.ai/api-keys"
  },
  {
    id: "perplexity",
    label: "Perplexity",
    baseURL: "https://api.perplexity.ai",
    defaultModel: "sonar-pro",
    models: ["sonar-pro", "sonar", "sonar-reasoning-pro", "sonar-reasoning"],
    modelEditable: true,
    keyHintUrl: "https://www.perplexity.ai/settings/api"
  },
  {
    id: "openrouter",
    label: "OpenRouter",
    baseURL: "https://openrouter.ai/api/v1",
    defaultModel: "deepseek/deepseek-chat",
    models: [
      "deepseek/deepseek-chat",
      "google/gemini-2.0-flash-001",
      "openai/gpt-4o-mini",
      "anthropic/claude-3.5-sonnet",
      "meta-llama/llama-3.3-70b-instruct"
    ],
    modelEditable: true,
    keyHintUrl: "https://openrouter.ai/keys"
  },
  {
    id: "custom",
    label: "Custom (OpenAI-compatible)",
    baseURL: "",
    defaultModel: "",
    models: [],
    modelEditable: true,
    baseUrlRequired: true,
    keyHintUrl: "https://openai.com"
  }
]

const index = new Map<AiProviderId, AiProviderConfig>(AI_PROVIDERS.map((p) => [p.id, p]))

export function getAiProvider(id: AiProviderId): AiProviderConfig {
  const cfg = index.get(id)
  if (!cfg) throw new Error(`Unknown provider: ${id}`)
  return cfg
}

export function isCustomProvider(id: string): boolean {
  return id === "custom"
}
