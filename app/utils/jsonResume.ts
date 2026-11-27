import { escapeHtml, sanitizeLinkUrl, stripHtml } from "#shared/utils/sanitize"
import { TEMPLATES } from "~/constants/templates"
import type { TConfigs } from "~/utils/schemas/configs/configs.schema"
import type { TCoreSections, TPersonalContent } from "~/utils/schemas/content.schema"

export interface JsonResumeDocument {
  $schema?: string
  basics?: {
    name?: string
    label?: string
    email?: string
    phone?: string
    url?: string
    summary?: string
    location?: {
      city?: string
      region?: string
      countryCode?: string
    }
    profiles?: Array<{
      network?: string
      username?: string
      url?: string
    }>
  }
  work?: Array<{
    name?: string
    position?: string
    url?: string
    startDate?: string
    endDate?: string
    summary?: string
    highlights?: string[]
    location?: string
  }>
  education?: Array<{
    institution?: string
    area?: string
    studyType?: string
    startDate?: string
    endDate?: string
    score?: string
    courses?: string[]
  }>
  projects?: Array<{
    name?: string
    description?: string
    highlights?: string[]
    startDate?: string
    endDate?: string
    url?: string
  }>
  skills?: Array<{
    name?: string
    keywords?: string[]
  }>
  languages?: Array<{
    language?: string
    fluency?: string
  }>
  certificates?: Array<{
    name?: string
    issuer?: string
    date?: string
    url?: string
  }>
  awards?: Array<{
    title?: string
    awarder?: string
    date?: string
    summary?: string
  }>
}

function stripHtmlPreserveLines(html: string): string {
  return stripHtml(html, { preserveNewlines: true })
}

function linesToHtml(summary?: string, highlights?: string[]): string {
  const items = (highlights ?? []).map((h) => h.trim()).filter(Boolean)
  if (items.length > 0) {
    const prefix = summary?.trim() ? `<p>${escapeHtml(summary.trim())}</p>` : ""
    return `${prefix}<ul>${items.map((item) => `<li><p>${escapeHtml(item)}</p></li>`).join("")}</ul>`
  }
  if (summary?.trim()) {
    return `<p>${escapeHtml(summary.trim())}</p>`
  }
  return ""
}

function uid(): string {
  return crypto.randomUUID()
}

export function isJsonResumeFormat(data: unknown): data is JsonResumeDocument {
  if (!data || typeof data !== "object" || Array.isArray(data)) return false
  const obj = data as Record<string, unknown>
  return (
    !("content" in obj && "configs" in obj) &&
    (typeof obj.basics === "object" ||
      Array.isArray(obj.work) ||
      Array.isArray(obj.education) ||
      Array.isArray(obj.skills))
  )
}

export function toJsonResume(personal: TPersonalContent | null, core: TCoreSections | null): JsonResumeDocument {
  const details = (personal?.details ?? []).filter((d) => !d.isHidden)
  const findDetail = (type: string) => details.find((d) => d.type === type)

  const profiles = details
    .filter((d) => ["linkedin", "github", "twitter", "x", "gitlab", "dribbble", "behance"].includes(d.type))
    .map((d) => ({
      network: d.type,
      username: d.value,
      url: d.url
    }))

  const sections = Object.values(core ?? {}).filter((s) => s.isSectionVisible)
  const summarySection = sections.find((s) => s.type === "summary")
  const summaryText = summarySection?.contents
    .filter((c) => !c.isHidden)
    .map((c) => stripHtmlPreserveLines(c.description))
    .filter(Boolean)
    .join("\n")

  const work = sections
    .filter((s) => s.type === "experiences")
    .flatMap((s) =>
      s.contents
        .filter((c) => !c.isHidden)
        .map((c) => {
          const text = stripHtmlPreserveLines(c.description)
          const lines = text.split("\n").filter(Boolean)
          return {
            name: "subtitle" in c ? c.subtitle : "",
            position: c.title,
            url: "url" in c ? c.url : undefined,
            startDate: "startDate" in c ? (c.startDate ?? undefined) : undefined,
            endDate: "present" in c && c.present ? undefined : "endDate" in c ? (c.endDate ?? undefined) : undefined,
            location: "location" in c ? c.location || undefined : undefined,
            summary: lines.length === 1 ? lines[0] : undefined,
            highlights: lines.length > 1 ? lines : undefined
          }
        })
    )

  const education = sections
    .filter((s) => s.type === "educations")
    .flatMap((s) =>
      s.contents
        .filter((c) => !c.isHidden)
        .map((c) => ({
          institution: "subtitle" in c ? c.subtitle : "",
          area: c.title,
          startDate: "startDate" in c ? (c.startDate ?? undefined) : undefined,
          endDate: "present" in c && c.present ? undefined : "endDate" in c ? (c.endDate ?? undefined) : undefined
        }))
    )

  const projects = sections
    .filter((s) => s.type === "projects")
    .flatMap((s) =>
      s.contents
        .filter((c) => !c.isHidden)
        .map((c) => ({
          name: c.title,
          description: stripHtml(c.description) || undefined,
          startDate: "startDate" in c ? (c.startDate ?? undefined) : undefined,
          endDate: "present" in c && c.present ? undefined : "endDate" in c ? (c.endDate ?? undefined) : undefined,
          url: "url" in c ? c.url : undefined
        }))
    )

  const skills = sections
    .filter((s) => s.type === "skills")
    .flatMap((s) =>
      s.contents
        .filter((c) => !c.isHidden)
        .map((c) => ({
          name: c.title,
          keywords: stripHtml(c.description)
            .split(/[,•|]\s*|\n/)
            .map((k) => k.trim())
            .filter(Boolean)
        }))
    )

  const languages = sections
    .filter((s) => s.type === "languages")
    .flatMap((s) =>
      s.contents
        .filter((c) => !c.isHidden)
        .map((c) => ({
          language: c.title,
          fluency: stripHtml(c.description) || undefined
        }))
    )

  const certificates = sections
    .filter((s) => s.type === "certificates")
    .flatMap((s) =>
      s.contents
        .filter((c) => !c.isHidden)
        .map((c) => ({
          name: c.title,
          issuer: stripHtml(c.description) || undefined,
          url: "url" in c ? c.url : undefined
        }))
    )

  const awards = sections
    .filter((s) => s.type === "awards")
    .flatMap((s) =>
      s.contents
        .filter((c) => !c.isHidden)
        .map((c) => ({
          title: c.title,
          awarder: "subtitle" in c ? c.subtitle || undefined : undefined,
          date: "startDate" in c ? (c.startDate ?? undefined) : undefined,
          summary: stripHtml(c.description) || undefined
        }))
    )

  return {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: personal?.title || "",
      label: personal?.subtitle || "",
      email: findDetail("email")?.value,
      phone: findDetail("phone")?.value,
      url: findDetail("website")?.url || findDetail("website")?.value,
      summary: summaryText || undefined,
      location: findDetail("location")?.value ? { city: findDetail("location")!.value } : undefined,
      profiles: profiles.length > 0 ? profiles : undefined
    },
    ...(work.length > 0 && { work }),
    ...(education.length > 0 && { education }),
    ...(projects.length > 0 && { projects }),
    ...(skills.length > 0 && { skills }),
    ...(languages.length > 0 && { languages }),
    ...(certificates.length > 0 && { certificates }),
    ...(awards.length > 0 && { awards })
  }
}

export function fromJsonResume(doc: JsonResumeDocument): {
  title: string
  content: { personal: TPersonalContent; core: TCoreSections }
  configs: TConfigs
} {
  const basics = doc.basics ?? {}
  const details: TPersonalContent["details"] = []

  if (basics.email) {
    details.push({ value: basics.email, isHidden: false, type: "email", url: `mailto:${basics.email}` })
  }
  if (basics.phone) {
    details.push({ value: basics.phone, isHidden: false, type: "phone" })
  }
  const locationParts = [basics.location?.city, basics.location?.region, basics.location?.countryCode].filter(Boolean)
  if (locationParts.length > 0) {
    details.push({ value: locationParts.join(", "), isHidden: false, type: "location" })
  }
  if (basics.url) {
    details.push({ value: basics.url, isHidden: false, type: "website", url: sanitizeLinkUrl(basics.url) })
  }
  const profiles = basics.profiles ?? []
  for (const profile of profiles) {
    const net = (profile.network || "").toLowerCase()
    const type = net.includes("linkedin") ? "linkedin" : net.includes("github") ? "github" : "website"
    const value = profile.username || profile.url || ""
    if (!value) continue
    details.push({ value, isHidden: false, type, url: sanitizeLinkUrl(profile.url) })
  }

  const personal: TPersonalContent = {
    title: basics.name || "",
    subtitle: basics.label || "",
    photo: { url: "" },
    details
  }

  const core: TCoreSections = {
    summary: {
      type: "summary",
      title: "Summary",
      isTitleVisible: true,
      isSectionVisible: Boolean(basics.summary),
      contents: basics.summary
        ? [{ id: uid(), isHidden: false, title: "", description: `<p>${escapeHtml(basics.summary)}</p>` }]
        : []
    },
    experiences: {
      type: "experiences",
      title: "Experience",
      isTitleVisible: true,
      isSectionVisible: (doc.work?.length ?? 0) > 0,
      contents: (doc.work ?? []).map((w) => ({
        id: uid(),
        isHidden: false,
        title: w.position || "",
        subtitle: w.name || "",
        location: w.location || "",
        startDate: w.startDate || null,
        endDate: w.endDate || null,
        present: Boolean(w.startDate && !w.endDate),
        showDateDay: false,
        description: linesToHtml(w.summary, w.highlights),
        url: sanitizeLinkUrl(w.url),
        subRoles: []
      }))
    },
    educations: {
      type: "educations",
      title: "Education",
      isTitleVisible: true,
      isSectionVisible: (doc.education?.length ?? 0) > 0,
      contents: (doc.education ?? []).map((e) => ({
        id: uid(),
        isHidden: false,
        title: [e.studyType, e.area].filter(Boolean).join(" — "),
        subtitle: e.institution || "",
        location: "",
        startDate: e.startDate || null,
        endDate: e.endDate || null,
        present: Boolean(e.startDate && !e.endDate),
        showDateDay: false,
        description: e.score ? `<p>GPA / Score: ${escapeHtml(e.score)}</p>` : "",
        subRoles: []
      }))
    },
    projects: {
      type: "projects",
      title: "Projects",
      isTitleVisible: true,
      isSectionVisible: (doc.projects?.length ?? 0) > 0,
      contents: (doc.projects ?? []).map((p) => ({
        id: uid(),
        isHidden: false,
        title: p.name || "",
        subtitle: "",
        location: "",
        startDate: p.startDate || null,
        endDate: p.endDate || null,
        present: false,
        showDateDay: false,
        description: linesToHtml(p.description, p.highlights),
        url: sanitizeLinkUrl(p.url),
        subRoles: []
      }))
    },
    skills: {
      type: "skills",
      title: "Skills",
      isTitleVisible: true,
      isSectionVisible: (doc.skills?.length ?? 0) > 0,
      contents: (doc.skills ?? []).map((s) => ({
        id: uid(),
        isHidden: false,
        title: s.name || "Skills",
        description: s.keywords?.length ? `<p>${escapeHtml(s.keywords.join(", "))}</p>` : ""
      }))
    },
    languages: {
      type: "languages",
      title: "Languages",
      isTitleVisible: true,
      isSectionVisible: (doc.languages?.length ?? 0) > 0,
      contents: (doc.languages ?? []).map((l) => ({
        id: uid(),
        isHidden: false,
        title: l.language || "",
        description: l.fluency ? `<p>${escapeHtml(l.fluency)}</p>` : ""
      }))
    },
    certificates: {
      type: "certificates",
      title: "Certificates",
      isTitleVisible: true,
      isSectionVisible: (doc.certificates?.length ?? 0) > 0,
      contents: (doc.certificates ?? []).map((c) => ({
        id: uid(),
        isHidden: false,
        title: c.name || "",
        description: c.issuer ? `<p>${escapeHtml(c.issuer)}</p>` : "",
        url: sanitizeLinkUrl(c.url)
      }))
    },
    awards: {
      type: "awards",
      title: "Awards",
      isTitleVisible: true,
      isSectionVisible: (doc.awards?.length ?? 0) > 0,
      contents: (doc.awards ?? []).map((a) => ({
        id: uid(),
        isHidden: false,
        title: a.title || "",
        subtitle: a.awarder || "",
        location: "",
        startDate: a.date || null,
        endDate: null,
        present: false,
        showDateDay: false,
        description: a.summary ? `<p>${escapeHtml(a.summary)}</p>` : "",
        subRoles: []
      }))
    }
  }

  return {
    title: basics.name?.trim() || "Imported JSON Resume",
    content: { personal, core },
    configs: structuredClone(TEMPLATES[0]!.configs)
  }
}
