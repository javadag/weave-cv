import { describe, it, expect } from "vitest"
import { DEFAULT_CONFIGS } from "../../app/constants/default"
import { analyzeResumeAts } from "../../app/utils/ats/checkAts"
import type { TCoreSections, TPersonalContent } from "../../app/utils/schemas/content.schema"

describe("analyzeResumeAts", () => {
  it("gives a high score to a well-structured resume with metrics and valid links", () => {
    const personal: TPersonalContent = {
      title: "Jane Doe",
      subtitle: "Senior Frontend Engineer",
      photo: { url: "" },
      details: [
        { type: "email", value: "jane@example.com", url: "mailto:jane@example.com", isHidden: false },
        { type: "linkedin", value: "janedoe", url: "https://linkedin.com/in/janedoe", isHidden: false }
      ]
    }
    const core: TCoreSections = {
      experiences: {
        type: "experiences",
        title: "Experience",
        isTitleVisible: true,
        isSectionVisible: true,
        contents: [
          {
            id: "exp-1",
            isHidden: false,
            title: "Senior Frontend Engineer",
            subtitle: "Acme Corp",
            location: "Remote",
            startDate: "2022-01",
            endDate: null,
            present: true,
            showDateDay: false,
            description:
              "<p>Led migration to Vue 3 and Nuxt 4 across 12 production services, cutting bundle size by 35% and improving LCP by 420ms for 250k monthly users. Mentored 5 engineers, established automated CI pipelines, and built reusable design system components adopted by 4 product squads across web and mobile surfaces.</p>".repeat(
                4
              ),
            subRoles: []
          }
        ]
      },
      skills: {
        type: "skills",
        title: "Skills",
        isTitleVisible: true,
        isSectionVisible: true,
        contents: [
          {
            id: "sk-1",
            isHidden: false,
            title: "Frontend",
            description: "<p>TypeScript, Vue, Nuxt, Tailwind CSS, Vitest, Playwright</p>"
          }
        ]
      }
    }

    const report = analyzeResumeAts({ personal, core, configs: DEFAULT_CONFIGS, pageCount: 1 })
    expect(report.score).toBe(100)
    expect(report.checks.every((c) => c.status === "pass")).toBe(true)
  })

  it("flags missing contact info, invalid links, and empty sections", () => {
    const personal: TPersonalContent = {
      title: "",
      subtitle: "",
      photo: { url: "" },
      details: [{ type: "website", value: "bad", url: "javascript:alert(1)", isHidden: false }]
    }
    const core: TCoreSections = {
      skills: {
        type: "skills",
        title: "Skills",
        isTitleVisible: true,
        isSectionVisible: true,
        contents: []
      }
    }

    const report = analyzeResumeAts({ personal, core, configs: DEFAULT_CONFIGS, pageCount: 3 })
    expect(report.score).toBeLessThan(40)
    expect(report.checks.find((c) => c.id === "nameAndRole")?.status).toBe("fail")
    expect(report.checks.find((c) => c.id === "contactInfo")?.status).toBe("fail")
    expect(report.checks.find((c) => c.id === "validLinks")?.status).toBe("fail")
    expect(report.checks.find((c) => c.id === "emptySections")?.status).toBe("warn")
    expect(report.checks.find((c) => c.id === "pageLength")?.status).toBe("warn")
  })
})
