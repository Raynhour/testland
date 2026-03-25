<script setup lang="ts">
const features = [
  {
    title: 'High-performance UI',
    description: 'Optimized Vue 3 architecture with clean component boundaries and fast rendering.',
    icon: 'mdi-rocket-launch-outline',
  },
  {
    title: 'Business-first layout',
    description: 'Sections designed for conversion: clear value proposition, trust blocks and CTA.',
    icon: 'mdi-bullseye-arrow',
  },
  {
    title: 'Production-ready contact flow',
    description: 'Validated contact form with API integration and robust submit state handling.',
    icon: 'mdi-send-outline',
  },
]
</script>

<template>
  <section id="features" class="bg-surface-light">
    <VContainer class="py-14">
      <div class="text-center mb-10">
        <h2 class="text-h4 font-weight-bold mb-2">Core features</h2>
        <p class="text-body-1 text-medium-emphasis">A practical foundation for your marketing website.</p>
      </div>

      <VRow class="ga-6" justify="center">
        <VCol v-for="feature in features" :key="feature.title" cols="12" md="4">
          <VCard rounded="xl" height="100%" class="pa-6" variant="outlined">
            <VIcon :icon="feature.icon" color="primary" size="34" class="mb-4" />
            <h3 class="text-h6 mb-3">{{ feature.title }}</h3>
            <p class="text-body-2 text-medium-emphasis mb-0">{{ feature.description }}</p>
          </VCard>
        </VCol>
      </VRow>
    </VContainer>
  </section>
</template>
