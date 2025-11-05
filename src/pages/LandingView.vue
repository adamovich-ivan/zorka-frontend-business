<script setup lang="ts">
import LandingHeader from './landing/ui/LandingHeader.vue'
import LandingFooter from './landing/ui/LandingFooter.vue'
import HeroSection from './landing/ui/HeroSection.vue'
import SocialProofSection from './landing/ui/SocialProofSection.vue'
import ProblemSolutionSection from './landing/ui/ProblemSolutionSection.vue'
import FeaturesSection from './landing/ui/FeaturesSection.vue'
import HowItWorksSection from './landing/ui/HowItWorksSection.vue'
import PricingSection from './landing/ui/PricingSection.vue'
import FAQSection from './landing/ui/FAQSection.vue'
import FinalCTASection from './landing/ui/FinalCTASection.vue'
</script>

<template>
  <div class="min-h-screen bg-white">
    <LandingHeader />

    <main>
      <HeroSection />
      <SocialProofSection />
      <ProblemSolutionSection />
      <FeaturesSection id="features" />
      <HowItWorksSection />
      <PricingSection id="pricing" />
      <FAQSection id="faq" />
      <FinalCTASection />
    </main>

    <LandingFooter />
  </div>
</template>
