import { serverSupabaseClient, serverSupabaseServiceRole } from "#supabase/server"
import { defineProtectedEventHandler, handleApiError, requireUuidParam } from "../../../utils/api"

const RESERVED_SLUGS = new Set(["new", "edit", "api", "admin", "login", "register", "dashboard", "editor"])
const CUSTOM_SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{1,58}[a-z0-9])$/

function normalizeCustomSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replaceAll(/[^a-z0-9-]+/g, "-")
    .replaceAll(/-{2,}/g, "-")
    .replaceAll(/^-+|-+$/g, "")
}

function generateSlug(title: string): string {
  const base =
    title
      .toLowerCase()
      .replaceAll(/[^\w\s-]/g, "")
      .replaceAll(/[\s_]+/g, "-")
      .replaceAll(/^-+|-+$/g, "")
      .slice(0, 80) || "resume"

  // Always append a short random suffix so slugs are unique
  const suffix = crypto.randomUUID().slice(0, 6)
  return `${base}-${suffix}`
}

export default defineProtectedEventHandler(async (event, user) => {
  const client = await serverSupabaseClient(event)
  const adminClient = serverSupabaseServiceRole(event)
  const id = requireUuidParam(event, "id")

  const body = await readBody<{ is_public?: unknown; slug?: unknown } | null>(event)
  const hasPublicToggle = typeof body?.is_public === "boolean"
  const hasCustomSlug = typeof body?.slug === "string"

  if (!body || (!hasPublicToggle && !hasCustomSlug)) {
    throw createError({ statusCode: 400, statusMessage: "is_public or slug is required" })
  }

  try {
    let updatePayload: { is_public?: boolean; slug?: string; public_updated_at?: string } = {}

    if (hasCustomSlug) {
      const normalized = normalizeCustomSlug(body.slug as string)
      if (!CUSTOM_SLUG_RE.test(normalized) || RESERVED_SLUGS.has(normalized)) {
        throw createError({
          statusCode: 400,
          statusMessage: "Custom URL must be 3-60 characters using lowercase letters, numbers, and hyphens"
        })
      }

      const { data: conflict } = await adminClient
        .from("resumes")
        .select("id")
        .eq("slug", normalized)
        .neq("id", id)
        .maybeSingle()

      if (conflict) {
        throw createError({ statusCode: 409, statusMessage: "This custom URL is already taken" })
      }

      updatePayload.slug = normalized
      updatePayload.public_updated_at = new Date().toISOString()
    }

    if (hasPublicToggle && body.is_public) {
      const { data: resume, error: fetchError } = await client
        .from("resumes")
        .select("id, title, slug")
        .eq("id", id)
        .eq("owner_id", user.id)
        .single()

      if (fetchError || !resume) {
        throw createError({ statusCode: 404, statusMessage: "Resume not found" })
      }

      let slug = updatePayload.slug || resume.slug

      if (!slug) {
        const baseSlug = generateSlug(resume.title)

        // Check global slug uniqueness across all users via service role (RLS would hide other users' slugs)
        for (let attempt = 0; attempt < 5; attempt++) {
          const candidate = attempt === 0 ? baseSlug : `${baseSlug}-${crypto.randomUUID().slice(0, 4)}`

          const { data: existing } = await adminClient.from("resumes").select("id").eq("slug", candidate).maybeSingle()

          if (!existing) {
            slug = candidate
            break
          }
        }

        if (!slug) {
          slug = crypto.randomUUID().slice(0, 12)
        }
      }

      updatePayload = {
        ...updatePayload,
        is_public: true,
        slug,
        public_updated_at: new Date().toISOString()
      }
    } else if (hasPublicToggle && !body.is_public) {
      updatePayload = { ...updatePayload, is_public: false }
    }

    const { data: updated, error: updateError } = await client
      .from("resumes")
      .update(updatePayload)
      .eq("id", id)
      .eq("owner_id", user.id)
      .select("is_public, slug, public_view_count")
      .single()

    if (updateError) {
      if (updateError.code === "PGRST116") {
        throw createError({ statusCode: 404, statusMessage: "Resume not found" })
      }
      throw createError({ statusCode: 500, statusMessage: "Failed to update publish status" })
    }

    return {
      is_public: updated.is_public,
      slug: updated.slug,
      public_view_count: updated.public_view_count
    }
  } catch (error) {
    handleApiError(error)
  }
})
