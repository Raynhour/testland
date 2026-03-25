<template>
  <VContainer id="hero" class="py-16 py-md-24">
    <VRow align="center" class="ga-10">
      <VCol cols="12" md="7">
        <h1 class="text-h3 text-md-h2 font-weight-bold mb-4">
          Build fast, convert better, scale confidently
        </h1>
        <p class="text-body-1 text-medium-emphasis mb-8">
          A focused Vue 3 + Vuetify landing page starter with modern UI and a production-ready
          contact flow.
        </p>
        <div class="d-flex flex-wrap ga-4">
          <VBtn color="primary" size="large" href="#contact">
            Get Started
          </VBtn>
          <VBtn variant="outlined" size="large" href="#features">
            See Features
          </VBtn>
        </div>
      </VCol>
      <VCol cols="12" md="5">
        <VCard elevation="2" rounded="xl" class="pa-6">
          <div class="text-overline mb-2">Launch kit</div>
          <div class="text-h6 mb-2">Everything you need for a high-converting page</div>
          <VList density="compact" lines="one">
            <VListItem prepend-icon="mdi-check-circle-outline" title="Vue 3 + Vuetify setup" />
            <VListItem prepend-icon="mdi-check-circle-outline" title="Responsive section system" />
            <VListItem prepend-icon="mdi-check-circle-outline" title="API-ready contact form" />
          </VList>
        </VCard>
      </VCol>
    </VRow>
  </VContainer>
</template>
