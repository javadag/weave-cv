import { sanitizeLinkUrl, stripHtml } from "#shared/utils/sanitize"
import type { TConfigs } from "~/utils/schemas/configs/configs.schema"
import type { TCoreSections, TPersonalContent } from "~/utils/schemas/content.schema"

export type AtsCheckStatus = "pass" | "warn" | "fail"

export interface AtsCheckItem {
  id: string
  status: AtsCheckStatus
  weight: number
  params?: Record<string, string | number>
}

export interface AtsCheckReport {
  score: number
  wordCount: number
  pageCount: number
  checks: AtsCheckItem[]
}

const CONTACT_SECONDARY_TYPES = new Set(["phone", "linkedin", "github", "website"])

const METRIC_RE =
  /\b\d+(?:[.,]\d+)?(?:\s?%|\+|x|k|m|b|\s?(?:users|clients|customers|hours|days|months|years|projects|engineers|team|ms|sec))\b|[$€£]\s?\d+/i

export function analyzeResumeAts(input: {
  personal: TPersonalContent | null
  core: TCoreSections | null
  configs: TConfigs
  pageCount: number
}): AtsCheckReport {
  const { personal, core, configs, pageCount } = input

  // 1. Name & role
  const hasName = Boolean(personal?.title?.trim())
  const hasRole = Boolean(personal?.subtitle?.trim())

  // 2. Contact details (email + phone or profile link)
  const visibleDetails = (personal?.details ?? []).filter((d) => !d.isHidden && d.value?.trim())
  const hasEmail = visibleDetails.some((d) => d.type === "email" || d.value.includes("@"))
  const hasPhoneOrLink = visibleDetails.some((d) => CONTACT_SECONDARY_TYPES.has(d.type))

  // Collect sections & text stats
  const visibleSections = Object.values(core ?? {}).filter((s) => s.isSectionVisible)
  const emptySections: string[] = []
  let hasExperienceOrEdu = false
  let hasSkills = false
  let hasMetrics = false
  let invalidUrlCount = 0
  const textParts: string[] = []

  if (personal?.title) textParts.push(personal.title)
  if (personal?.subtitle) textParts.push(personal.subtitle)
  for (const d of visibleDetails) {
    textParts.push(d.value)
    if (d.url?.trim() && !sanitizeLinkUrl(d.url)) invalidUrlCount++
  }

  for (const section of visibleSections) {
    const visibleEntries = section.contents.filter((entry) => !("isHidden" in entry && entry.isHidden))
    if (visibleEntries.length === 0) {
      emptySections.push(section.title || section.type)
      continue
    }

    if (section.type === "experiences" || section.type === "educations") {
      hasExperienceOrEdu = true
    } else if (section.type === "skills") {
      hasSkills = true
    }

    for (const entry of visibleEntries) {
      if (entry.title) textParts.push(entry.title)
      if ("subtitle" in entry && typeof entry.subtitle === "string" && entry.subtitle) {
        textParts.push(entry.subtitle)
      }
      if ("url" in entry && typeof entry.url === "string" && entry.url.trim() && !sanitizeLinkUrl(entry.url)) {
        invalidUrlCount++
      }
      if ("description" in entry && typeof entry.description === "string" && entry.description) {
        const plain = stripHtml(entry.description)
        textParts.push(plain)
        if ((section.type === "experiences" || section.type === "projects") && METRIC_RE.test(plain)) {
          hasMetrics = true
        }
      }
    }
  }

  const wordCount = textParts
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length
  const wordStatus: AtsCheckStatus =
    wordCount >= 180 && wordCount <= 950 ? "pass" : wordCount >= 100 && wordCount <= 1200 ? "warn" : "fail"
  const fontSize = configs.general.typography.fontSize

  const checks: AtsCheckItem[] = [
    {
      id: "nameAndRole",
      status: hasName && hasRole ? "pass" : hasName ? "warn" : "fail",
      weight: 15
    },
    {
      id: "contactInfo",
      status: hasEmail && hasPhoneOrLink ? "pass" : hasEmail ? "warn" : "fail",
      weight: 15
    },
    {
      id: "coreSections",
      status: hasExperienceOrEdu && hasSkills ? "pass" : hasExperienceOrEdu ? "warn" : "fail",
      weight: 15
    },
    {
      id: "quantifiedImpact",
      status: hasMetrics ? "pass" : "warn",
      weight: 15
    },
    {
      id: "wordCount",
      status: wordStatus,
      weight: 10,
      params: { count: wordCount }
    },
    {
      id: "pageLength",
      status: pageCount <= 2 ? "pass" : "warn",
      weight: 10,
      params: { count: pageCount }
    },
    {
      id: "fontSize",
      status: fontSize >= 9 && fontSize <= 12.5 ? "pass" : "warn",
      weight: 5,
      params: { size: fontSize }
    },
    {
      id: "emptySections",
      status: emptySections.length === 0 ? "pass" : "warn",
      weight: 5,
      params: { count: emptySections.length }
    },
    {
      id: "validLinks",
      status: invalidUrlCount === 0 ? "pass" : "fail",
      weight: 10,
      params: { count: invalidUrlCount }
    }
  ]

  let totalWeight = 0
  let earned = 0
  for (const check of checks) {
    totalWeight += check.weight
    if (check.status === "pass") earned += check.weight
    else if (check.status === "warn") earned += check.weight * 0.5
  }

  return {
    score: totalWeight > 0 ? Math.round((earned / totalWeight) * 100) : 0,
    wordCount,
    pageCount,
    checks
  }
}
