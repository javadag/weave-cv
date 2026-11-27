<script setup lang="ts">
defineProps<{
  label?: string
}>()

const emit = defineEmits<{
  error: [message: string]
}>()

const supabase = useSupabaseClient()

const signInWithGoogle = async () => {
  const { error: googleError } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${location.origin}/confirm`
    }
  })

  if (googleError) {
    emit("error", googleError?.message || "An unexpected error occurred")
    console.error("Google sign-in error:", googleError?.message || "An unexpected error occurred")
  }
}
</script>
<template>
  <UButton color="neutral" variant="outline" size="lg" block @click="signInWithGoogle">
    <span
      class="text-inverted flex size-5 items-center justify-center rounded-sm bg-linear-to-r from-blue-500 to-red-500 text-xs font-bold"
      >G</span
    >
    {{ label || $t("common.withGoogle") }}
  </UButton>
</template>
