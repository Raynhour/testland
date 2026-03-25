<script setup lang="ts">
import ContactFooterSection from '@/components/landing/ContactFooterSection.vue'
import FaqSection from '@/components/landing/FaqSection.vue'
import FeaturesSection from '@/components/landing/FeaturesSection.vue'
import HeroSection from '@/components/landing/HeroSection.vue'
import TestimonialsSection from '@/components/landing/TestimonialsSection.vue'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]
</script>

<template>
  <VLayout>
    <VAppBar flat>
      <VContainer class="d-flex align-center justify-space-between">
        <div class="text-h6 font-weight-bold">Landing Vue3</div>

        <nav class="d-none d-md-flex align-center ga-6">
          <a
            v-for="item in navLinks"
            :key="item.label"
            :href="item.href"
            class="text-decoration-none text-body-2"
          >
            {{ item.label }}
          </a>
        </nav>

        <VBtn color="primary" href="#contact">Contact Us</VBtn>
      </VContainer>
    </VAppBar>

    <VMain>
      <HeroSection />
      <FeaturesSection />
      <FaqSection />
      <TestimonialsSection />
      <ContactFooterSection />
    </VMain>
  </VLayout>
</template>
