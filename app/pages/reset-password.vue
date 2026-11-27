<script setup lang="ts">
import { CONTACT_EMAIL } from "~/constants/config"

const { t } = useI18n()

useHead({
  title: () => t("seo.resetPassword.title"),
  meta: [{ name: "robots", content: "noindex, nofollow" }]
})
const route = useRoute()
const supabase = useSupabaseClient()

const status = ref<"initializing" | "ready" | "error">("initializing")
const errorDescription = ref<string>("")

const formState = reactive({ password: "", confirmPassword: "" })
const loading = ref(false)
const formError = ref("")

let authListener: ReturnType<typeof supabase.auth.onAuthStateChange> | null = null
let initTimeout: ReturnType<typeof setTimeout> | null = null

const clearInitTimeout = () => {
  if (!initTimeout) return
  clearTimeout(initTimeout)
  initTimeout = null
}

onMounted(() => {
  const isArrivedWithCode = !!route.query.code

  authListener = supabase.auth.onAuthStateChange((event, session) => {
    if (event !== "PASSWORD_RECOVERY" && !(event === "INITIAL_SESSION" && session && isArrivedWithCode)) return
    clearInitTimeout()
    status.value = "ready"
  })

  const hashParams = route.hash
    ? Object.fromEntries(new URLSearchParams(route.hash.startsWith("#") ? route.hash.slice(1) : route.hash))
    : {}
  const authError =
    (route.query.error_description as string) ||
    (route.query.error as string) ||
    (hashParams.error_description as string) ||
    (hashParams.error as string) ||
    ""
  if (authError) {
    errorDescription.value = authError
    status.value = "error"
    return
  }

  if (isArrivedWithCode) {
    initTimeout = setTimeout(() => {
      if (status.value !== "initializing") return
      errorDescription.value = t("resetPassword.expiredSubtitle")
      status.value = "error"
    }, 10_000)
    return
  }

  // No code and no error — user navigated here directly
  navigateTo("/forgot-password")
})

onUnmounted(() => {
  clearInitTimeout()
  authListener?.data.subscription.unsubscribe()
})

const submit = async () => {
  if (!formState.password) {
    formError.value = t("resetPassword.errorEmpty")
    return
  }
  if (formState.password.length < 8) {
    formError.value = t("resetPassword.errorShort")
    return
  }
  if (formState.password !== formState.confirmPassword) {
    formError.value = t("resetPassword.errorMatch")
    return
  }

  loading.value = true
  formError.value = ""

  try {
    const { error: updateError } = await supabase.auth.updateUser({
      password: formState.password
    })

    if (updateError) {
      formError.value = updateError.message
    } else {
      await navigateTo("/dashboard")
    }
  } catch {
    formError.value = t("common.error")
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex items-center justify-center">
    <div class="relative w-full max-w-md">
      <template v-if="status === 'error'">
        <div class="mb-8 text-center">
          <h1 class="text-toned mb-2 text-3xl font-bold">{{ $t("resetPassword.expiredTitle") }}</h1>
          <p class="text-muted">{{ $t("resetPassword.expiredSubtitle") }}</p>
        </div>
        <UCard class="bg-default/70 shadow-2xl">
          <div class="space-y-3">
            <UAlert
              color="error"
              variant="soft"
              :title="$t('resetPassword.invalidAlertTitle')"
              :description="errorDescription"
            />
            <UButton to="/forgot-password" color="primary" size="lg" block>{{
              $t("resetPassword.requestNewLink")
            }}</UButton>
            <UButton :to="`mailto:${CONTACT_EMAIL}`" color="neutral" variant="ghost" size="lg" block>
              {{ $t("resetPassword.contactSupport") }}
            </UButton>
          </div>
        </UCard>
      </template>

      <template v-else-if="status === 'initializing'">
        <div class="text-center">
          <div class="mb-4 flex justify-center">
            <span
              class="text-primary inline-block size-8 animate-spin rounded-full border-2 border-current border-t-transparent"
            />
          </div>
          <h1 class="text-highlighted mb-2 text-xl font-semibold">{{ $t("resetPassword.verifying") }}</h1>
          <p class="text-muted text-sm">{{ $t("resetPassword.redirecting") }}</p>
        </div>
      </template>

      <template v-else>
        <div class="mb-8 text-center">
          <h1 class="text-toned mb-2 text-3xl font-bold">{{ $t("resetPassword.title") }}</h1>
          <p class="text-muted">{{ $t("resetPassword.subtitle") }}</p>
        </div>
        <UCard class="bg-default/70 shadow-2xl">
          <UForm :state="formState" class="space-y-3" @submit="submit">
            <UAlert
              v-if="formError"
              color="error"
              variant="soft"
              :title="$t('common.error')"
              :description="formError"
            />
            <UFormField :label="$t('resetPassword.passwordLabel')" name="password" required>
              <AuthPasswordInput
                v-model="formState.password"
                :placeholder="$t('resetPassword.passwordPlaceholder')"
                :disabled="loading"
              />
            </UFormField>
            <UFormField :label="$t('resetPassword.confirmPasswordLabel')" name="confirmPassword" required>
              <AuthPasswordInput
                v-model="formState.confirmPassword"
                :placeholder="$t('resetPassword.confirmPasswordPlaceholder')"
                :disabled="loading"
              />
            </UFormField>
            <UButton type="submit" color="primary" size="lg" block :loading="loading">
              {{ loading ? $t("resetPassword.saving") : $t("resetPassword.submitBtn") }}
            </UButton>
          </UForm>
        </UCard>
      </template>
    </div>
  </div>
</template>
