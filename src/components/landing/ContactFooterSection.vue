<script setup lang="ts">
import { reactive, ref } from 'vue'

import { submitContactForm } from '@/services/contact'
import type { ContactFormPayload } from '@/types/contact'

const formRef = ref<{ validate: () => Promise<{ valid: boolean }> } | null>(null)
const isSubmitting = ref(false)
const submitStatus = ref<'idle' | 'success' | 'error'>('idle')

const form = reactive<ContactFormPayload>({
  name: '',
  email: '',
  message: '',
})

const nameRules = [
  (value: string) => Boolean(value?.trim()) || 'Name is required',
]

const emailRules = [
  (value: string) => Boolean(value?.trim()) || 'Email is required',
  (value: string) => /.+@.+\..+/.test(value) || 'Email format is invalid',
]

const messageRules = [
  (value: string) => Boolean(value?.trim()) || 'Message is required',
  (value: string) => value.trim().length >= 10 || 'Message should be at least 10 characters',
]

async function onSubmit() {
  if (isSubmitting.value)
    return

  submitStatus.value = 'idle'

  const validationResult = await formRef.value?.validate()
  if (!validationResult?.valid)
    return

  isSubmitting.value = true

  try {
    await submitContactForm({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    })

    submitStatus.value = 'success'
    form.name = ''
    form.email = ''
    form.message = ''
  }
  catch {
    submitStatus.value = 'error'
  }
  finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section id="contact">
    <VContainer class="py-14">
      <VRow class="ga-10" align="start">
        <VCol cols="12" md="5">
          <h2 class="text-h4 font-weight-bold mb-3">Get in touch</h2>
          <p class="text-body-1 text-medium-emphasis mb-4">
            Tell us about your project and we will get back to you shortly.
          </p>
          <div class="text-body-2 mb-2">
            <VIcon icon="mdi-email-outline" class="me-2" /> hello@example.com
          </div>
          <div class="text-body-2">
            <VIcon icon="mdi-phone-outline" class="me-2" /> +1 (555) 010-2026
          </div>
        </VCol>

        <VCol cols="12" md="7">
          <VCard rounded="xl" variant="outlined" class="pa-6">
            <VForm ref="formRef" @submit.prevent="onSubmit">
              <VRow>
                <VCol cols="12" md="6">
                  <VTextField
                    v-model="form.name"
                    label="Name"
                    :rules="nameRules"
                    variant="outlined"
                    autocomplete="name"
                  />
                </VCol>

                <VCol cols="12" md="6">
                  <VTextField
                    v-model="form.email"
                    label="Email"
                    type="email"
                    :rules="emailRules"
                    variant="outlined"
                    autocomplete="email"
                  />
                </VCol>

                <VCol cols="12">
                  <VTextarea
                    v-model="form.message"
                    label="Message"
                    :rules="messageRules"
                    rows="4"
                    variant="outlined"
                    auto-grow
                  />
                </VCol>

                <VCol cols="12">
                  <VBtn
                    type="submit"
                    color="primary"
                    size="large"
                    :loading="isSubmitting"
                    :disabled="isSubmitting"
                  >
                    Send Request
                  </VBtn>
                </VCol>

                <VCol cols="12" v-if="submitStatus === 'success'">
                  <VAlert type="success" variant="tonal">
                    Thank you. Your request has been sent successfully.
                  </VAlert>
                </VCol>

                <VCol cols="12" v-if="submitStatus === 'error'">
                  <VAlert type="error" variant="tonal">
                    Failed to send your request. Please try again in a moment.
                  </VAlert>
                </VCol>
              </VRow>
            </VForm>
          </VCard>
        </VCol>
      </VRow>
    </VContainer>

    <VFooter class="border-t" height="auto">
      <VContainer class="py-6 d-flex flex-column flex-md-row align-md-center justify-space-between ga-2">
        <div class="text-body-2">© 2026 Landing Vue3. All rights reserved.</div>
        <div class="text-body-2 text-medium-emphasis">Built with Vue 3 and Vuetify</div>
      </VContainer>
    </VFooter>
  </section>
</template>
