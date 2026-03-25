<script setup lang="ts">
const faqItems = [
  {
    question: 'Can I connect my own backend API?',
    answer:
      'Yes. The contact form endpoint is configured through environment variables, so you can point it to any API.',
  },
  {
    question: 'Is this project suitable for production?',
    answer:
      'The setup includes typed configuration, structured services, and a clean Vuetify layout suitable for production extension.',
  },
  {
    question: 'Can I add more pages later?',
    answer:
      'Absolutely. Router is already configured, so you can add routes and views as your product grows.',
  },
]
</script>

<template>
  <section id="faq">
    <VContainer class="py-14">
      <div class="mb-8">
        <h2 class="text-h4 font-weight-bold mb-2">FAQ</h2>
        <p class="text-body-1 text-medium-emphasis">Common questions before launch.</p>
      </div>

      <VExpansionPanels variant="accordion">
        <VExpansionPanel v-for="item in faqItems" :key="item.question">
          <VExpansionPanelTitle>{{ item.question }}</VExpansionPanelTitle>
          <VExpansionPanelText>{{ item.answer }}</VExpansionPanelText>
        </VExpansionPanel>
      </VExpansionPanels>
    </VContainer>
  </section>
</template>
