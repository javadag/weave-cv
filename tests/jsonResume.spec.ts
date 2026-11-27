import { describe, it, expect } from "vitest"
import { fromJsonResume, isJsonResumeFormat, toJsonResume } from "../../app/utils/jsonResume"

describe("jsonResume converter", () => {
  it("detects standard JSON Resume documents vs native Weave CV exports", () => {
    expect(isJsonResumeFormat({ basics: { name: "Jane" }, work: [] })).toBe(true)
    expect(isJsonResumeFormat({ title: "CV", content: {}, configs: {} })).toBe(false)
    expect(isJsonResumeFormat(null)).toBe(false)
  })

  it("round-trips a standard JSON Resume safely and sanitizes HTML/URLs", () => {
    const imported = fromJsonResume({
      basics: {
        name: "Jane Doe",
        label: "Staff Engineer",
        email: "jane@example.com",
        url: "javascript:alert(1)",
        summary: "Builds <script>x</script> resilient systems",
        location: { city: "Berlin", countryCode: "DE" },
        profiles: [{ network: "GitHub", username: "janedoe", url: "https://github.com/janedoe" }]
      },
      work: [
        {
          name: "Acme",
          position: "Staff Engineer",
          startDate: "2022-01",
          highlights: ["Cut latency by 40%", "Scaled team to 10"]
        }
      ],
      skills: [{ name: "Languages", keywords: ["TypeScript", "Go"] }]
    })

    expect(imported.title).toBe("Jane Doe")
    expect(imported.content.personal.details.find((d) => d.type === "website")?.url).toBeUndefined()
    expect(imported.content.core.summary?.contents[0]?.description).toContain("&lt;script&gt;")

    const exported = toJsonResume(imported.content.personal, imported.content.core)
    expect(exported.basics?.name).toBe("Jane Doe")
    expect(exported.basics?.email).toBe("jane@example.com")
    expect(exported.work?.[0]?.position).toBe("Staff Engineer")
    expect(exported.work?.[0]?.highlights).toEqual(["Cut latency by 40%", "Scaled team to 10"])
    expect(exported.skills?.[0]?.keywords).toEqual(["TypeScript", "Go"])
  })
})
