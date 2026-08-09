<template>
  <section id="about" class="section">
    <v-container>
      <v-row align="center">
        <v-col cols="12" md="5">
          <v-card class="overflow-hidden" elevation="12" rounded="lg">
            <v-img aspect-ratio="1" cover src="https://picsum.photos/seed/invento-studio/700/700" />
          </v-card>
        </v-col>

        <v-col cols="12" md="7">
          <div class="eyebrow mb-4">About the studio</div>
          <h2 class="headline text-display-small font-weight-bold mb-6">
            Nine years of turning ideas into identities.
          </h2>
          <p class="text-body-large text-medium-emphasis mb-6" style="max-width: 560px;">
            Invento is a five-person studio based between Amsterdam and remote. We partner
            with founders and marketing teams who need design that's strategic first,
            beautiful second &mdash; never the other way around.
          </p>

          <v-row class="mb-2">
            <v-col v-for="s in stats" :key="s.label" cols="6" sm="3">
              <div class="text-headline-large font-weight-bold headline text-gradient">{{ s.value }}</div>
              <div class="text-body-medium text-medium-emphasis">{{ s.label }}</div>
            </v-col>
          </v-row>

          <v-divider class="my-6" />

          <v-row>
            <v-col v-for="step in process" :key="step.title" cols="12" sm="6">
              <div class="d-flex ga-3">
                <v-icon color="primary" :icon="step.icon" size="22" />
                <div>
                  <div class="font-weight-bold mb-1">{{ step.title }}</div>
                  <div class="text-body-medium text-medium-emphasis">{{ step.description }}</div>
                </div>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
  const stats = [
    { value: '120+', label: 'Projects' },
    { value: '38', label: 'Awards' },
    { value: '96%', label: 'Repeat clients' },
    { value: '5', label: 'Designers' },
  ]

  const process = [
    { title: 'Discover', icon: 'mdi-magnify', description: 'Workshops to align on goals, audience and voice.' },
    { title: 'Design', icon: 'mdi-pencil-ruler', description: 'Concepts, iteration and refinement in close collaboration.' },
    { title: 'Build', icon: 'mdi-hammer-wrench', description: 'Production-ready assets and front-end implementation.' },
    { title: 'Launch', icon: 'mdi-rocket-launch-outline', description: 'Handover, guidelines and ongoing support.' },
  ]
</script>
