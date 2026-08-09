<template>
  <div>
    <NavBar />
    <HeroSection />
    <ServicesSection />
    <PortfolioSection />
    <AboutSection />
    <TestimonialsSection />
    <ContactSection />
    <AppFooter />
  </div>
</template>

<script setup>
  import NavBar from '@/components/NavBar.vue'
  import AppFooter from '@/components/AppFooter.vue'
  import AboutSection from '@/components/sections/AboutSection.vue'
  import ContactSection from '@/components/sections/ContactSection.vue'
  import HeroSection from '@/components/sections/HeroSection.vue'
  import PortfolioSection from '@/components/sections/PortfolioSection.vue'
  import ServicesSection from '@/components/sections/ServicesSection.vue'
  import TestimonialsSection from '@/components/sections/TestimonialsSection.vue'
</script>
