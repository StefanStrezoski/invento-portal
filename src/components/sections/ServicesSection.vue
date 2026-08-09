<template>
  <section id="services" class="section">
    <v-container>
      <v-row>
        <v-col cols="12" md="6">
          <div class="eyebrow mb-4">What we do</div>
          <h2 class="headline text-display-small font-weight-bold mb-4">
            Full-service design, <br class="d-none d-md-block">without the agency overhead.
          </h2>
        </v-col>
        <v-col class="d-flex align-end" cols="12" md="6">
          <p class="text-body-large text-medium-emphasis" style="max-width: 480px;">
            From first sketch to shipped product, we handle the whole visual identity
            &mdash; so you can focus on the business behind it.
          </p>
        </v-col>
      </v-row>

      <v-row class="mt-4">
        <v-col v-for="(service, i) in services" :key="service.title" cols="12" md="6" lg="4">
          <v-card class="pa-8 h-100 hover-lift card-outline" elevation="0">
            <v-avatar class="mb-6" color="surface-variant" rounded="lg" size="56">
              <v-icon :icon="service.icon" color="primary" size="28" />
            </v-avatar>
            <div class="eyebrow text-medium-emphasis mb-1">0{{ i + 1 }}</div>
            <h3 class="text-title-large font-weight-bold mb-3 headline">{{ service.title }}</h3>
            <p class="text-body-medium text-medium-emphasis">{{ service.description }}</p>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
  const services = [
    {
      title: 'Brand Identity',
      icon: 'mdi-palette-swatch-outline',
      description: 'Logos, color systems and brand guidelines that give your company a consistent, recognisable voice.',
    },
    {
      title: 'Web & Product Design',
      icon: 'mdi-monitor-cellphone',
      description: 'Responsive websites and product UI built in Figma and shipped in Vue, tuned for conversion.',
    },
    {
      title: 'Packaging & Print',
      icon: 'mdi-package-variant-closed',
      description: 'Packaging, editorial and print collateral that holds up as well on shelf as it does on screen.',
    },
    {
      title: 'Motion & Animation',
      icon: 'mdi-motion-outline',
      description: 'Subtle, purposeful motion design for launches, social and product walkthroughs.',
    },
    {
      title: 'Illustration',
      icon: 'mdi-vector-square',
      description: 'Custom illustration systems that give your brand a distinct, ownable visual language.',
    },
    {
      title: 'Design Strategy',
      icon: 'mdi-compass-outline',
      description: 'Workshops and audits that turn fuzzy brand goals into a clear, actionable creative direction.',
    },
  ]
</script>
