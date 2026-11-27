import { serverSupabaseClient } from "#supabase/server"
import { CURRENT_SCHEMA_VERSION } from "~/constants/config"
import type { TablesInsert } from "~/types/database.types"
import type { TConfigs } from "~/utils/schemas/configs/configs.schema"
import type { TCoreSections, TPersonalContent } from "~/utils/schemas/content.schema"
import { defineProtectedEventHandler, handleApiError } from "../utils/api"

type CreateResumeBody = {
  title: string
  content: {
    personal: TPersonalContent
    core: TCoreSections
  }
  configs: TConfigs
}

export default defineProtectedEventHandler(async (event, user) => {
  const client = await serverSupabaseClient(event)

  try {
    const body = await readBody<Partial<CreateResumeBody> | null>(event)

    if (!body || typeof body !== "object") {
      throw createError({ statusCode: 400, statusMessage: "Invalid request body" })
    }
    const trimmedTitle = typeof body.title === "string" ? body.title.trim() : ""
    if (!trimmedTitle || trimmedTitle.length > 200) {
      throw createError({ statusCode: 400, statusMessage: "Title must be a non-empty string (max 200 characters)" })
    }
    if (!body.content || typeof body.content !== "object" || !body.configs || typeof body.configs !== "object") {
      throw createError({ statusCode: 400, statusMessage: "Valid content and configs objects are required" })
    }

    const insertData: TablesInsert<"resumes"> = {
      owner_id: user.id,
      title: trimmedTitle,
      content: body.content,
      configs: body.configs,
      schemaVersion: CURRENT_SCHEMA_VERSION
    }

    const { data, error } = await client.from("resumes").insert(insertData).select().single()

    if (error) {
      throw createError({
        statusCode: 500,
        statusMessage: error.message || "Failed to create resume"
      })
    }

    return data
  } catch (error) {
    handleApiError(error)
  }
})
