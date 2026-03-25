<script setup lang="ts">
const testimonials = [
  {
    name: 'Anna V.',
    role: 'Product Marketing Lead',
    quote:
      'We launched our campaign page in one sprint. The section structure and visual consistency are excellent.',
  },
  {
    name: 'Denis R.',
    role: 'Startup Founder',
    quote:
      'The contact form flow helped us collect qualified leads from day one with minimal implementation effort.',
  },
]
</script>

<template>
  <section id="testimonials" class="bg-surface-light">
    <VContainer class="py-14">
      <div class="mb-8 text-center">
        <h2 class="text-h4 font-weight-bold mb-2">What teams say</h2>
        <p class="text-body-1 text-medium-emphasis">Validated by product and growth teams.</p>
      </div>

      <VRow class="ga-6" justify="center">
        <VCol v-for="item in testimonials" :key="item.name" cols="12" md="5">
          <VCard rounded="xl" height="100%" class="pa-6" variant="tonal">
            <p class="text-body-1 mb-4">“{{ item.quote }}”</p>
            <div class="font-weight-medium">{{ item.name }}</div>
            <div class="text-body-2 text-medium-emphasis">{{ item.role }}</div>
          </VCard>
        </VCol>
      </VRow>
    </VContainer>
  </section>
</template>
