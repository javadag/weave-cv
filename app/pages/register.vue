<script setup lang="ts">
import GitHubSignIn from "~/components/auth/GitHubSignIn.vue"
import GoogleSignIn from "~/components/auth/GoogleSignIn.vue"

const { t } = useI18n()

useSeoMeta({
  title: () => t("seo.register.title"),
  description: () => t("seo.register.description"),
  ogTitle: () => t("seo.register.title"),
  ogDescription: () => t("seo.register.description"),
  ogUrl: "/register",
  twitterTitle: () => t("seo.register.title"),
  twitterDescription: () => t("seo.register.description"),
  robots: {
    nofollow: true,
    noindex: true
  }
})

const user = useSupabaseUser()
if (user.value) {
  navigateTo("/dashboard")
}

const supabase = useSupabaseClient()

const formState = reactive({
  email: "",
  password: "",
  confirmPassword: ""
})

const loading = ref(false)
const error = ref("")

const signUpWithPassword = async () => {
  if (!formState.email) {
    error.value = t("auth.register.errorEmail")
    return
  }
  if (!formState.password) {
    error.value = t("auth.register.errorPassword")
    return
  }
  if (!formState.confirmPassword) {
    error.value = t("auth.register.errorConfirm")
    return
  }
  if (formState.password !== formState.confirmPassword) {
    error.value = t("auth.register.errorMatch")
    return
  }

  loading.value = true
  error.value = ""

  try {
    const { error: signUpError } = await supabase.auth.signUp({
      email: formState.email,
      password: formState.password,
      options: {
        emailRedirectTo: `${location.origin}/confirm`
      }
    })

    if (signUpError) {
      error.value = signUpError.message
    } else {
      await navigateTo(`/confirm?email=${encodeURIComponent(formState.email)}`)
    }
  } catch {
    error.value = t("auth.register.errorUnexpected")
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex items-center justify-center">
    <div class="relative w-full max-w-md">
      <div class="mb-8 text-center">
        <h1 class="text-toned mb-2 text-3xl font-bold">{{ $t("auth.register.title") }}</h1>
        <p class="text-muted">{{ $t("auth.register.subtitle") }}</p>
      </div>
      <UCard class="bg-default/70 shadow-2xl">
        <UForm :state="formState" class="space-y-3" @submit="signUpWithPassword">
          <UAlert
            v-if="error"
            color="error"
            variant="soft"
            :title="$t('userDropdown.errorTitle')"
            :description="error"
          />
          <UFormField :label="$t('auth.register.emailLabel')" name="email" required>
            <UInput
              v-model="formState.email"
              type="email"
              :placeholder="$t('auth.register.emailPlaceholder')"
              size="lg"
              class="w-full"
              :disabled="loading"
            />
          </UFormField>
          <UFormField :label="$t('auth.register.passwordLabel')" name="password" required>
            <AuthPasswordInput
              v-model="formState.password"
              :placeholder="$t('auth.register.passwordPlaceholder')"
              :disabled="loading"
            />
          </UFormField>
          <UFormField :label="$t('auth.register.confirmPasswordLabel')" name="confirmPassword" required>
            <AuthPasswordInput
              v-model="formState.confirmPassword"
              :placeholder="$t('auth.register.confirmPasswordPlaceholder')"
              :disabled="loading"
            />
          </UFormField>
          <UButton
            type="submit"
            color="primary"
            size="lg"
            block
            class="cursor-pointer"
            :loading="loading"
            :disabled="!formState.email || !formState.password || !formState.confirmPassword"
          >
            {{ loading ? $t("auth.register.creating") : $t("auth.register.createBtn") }}
          </UButton>
          <div
            class="after:border-muted relative flex items-center justify-center after:absolute after:inset-0 after:top-1/2 after:z-[-1] after:border-t after:content-['']"
          >
            <span class="text-muted relative flex justify-center px-2 text-sm">{{
              $t("auth.register.orContinueWith")
            }}</span>
          </div>
          <GoogleSignIn :label="$t('auth.register.withGoogle')" @error="(msg: string) => (error = msg)" />
          <GitHubSignIn :label="$t('auth.register.withGithub')" @error="(msg: string) => (error = msg)" />
        </UForm>
      </UCard>
      <p class="text-muted mt-8 text-center text-sm">
        {{ $t("auth.register.haveAccount") }}
        <ULink class="text-primary font-medium" to="/login"> {{ $t("auth.register.signInHere") }} </ULink>
      </p>
    </div>
  </div>
</template>
