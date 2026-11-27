import { serverSupabaseClient } from "#supabase/server"
import { defineProtectedEventHandler, handleApiError, requireUuidParam } from "../../utils/api"

export default defineProtectedEventHandler(async (event, user) => {
  const id = requireUuidParam(event, "id")

  try {
    const client = await serverSupabaseClient(event)

    const { error: deleteError } = await client
      .from("resumes")
      .delete()
      .eq("id", id)
      .eq("owner_id", user.id)
      .select("id")
      .single()

    if (deleteError) {
      if (deleteError.code === "PGRST116") {
        throw createError({
          statusCode: 404,
          statusMessage: "Resume not found"
        })
      }
      throw createError({
        statusCode: 500,
        statusMessage: "Failed to delete resume"
      })
    }

    return { success: true, id }
  } catch (error) {
    handleApiError(error)
  }
})
