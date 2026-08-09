<template>
  <section id="top" class="grain-bg" style="padding-top: 140px; padding-bottom: 80px;">
    <div class="glow-orb" style="width: 480px; height: 480px; top: -160px; left: -120px; background: #8C6BFF;" />
    <div class="glow-orb" style="width: 420px; height: 420px; top: 60px; right: -140px; background: #FF7A57;" />

    <v-container style="position: relative; z-index: 1;">
      <v-row align="center">
        <v-col cols="12" lg="7">
          <div class="eyebrow mb-4">Graphic design studio &mdash; est. 2016</div>
          <h1 class="headline text-display-small text-sm-display-medium text-lg-display-large font-weight-bold mb-6">
            We design brands that
            <span class="text-gradient">refuse to blend in.</span>
          </h1>
          <p class="text-body-large text-medium-emphasis mb-8" style="max-width: 560px; font-size: 1.15rem;">
            Invento is a small studio obsessed with big ideas &mdash; branding, web design and motion
            for founders who want their work to feel unmistakably theirs.
          </p>

          <div class="d-flex flex-wrap ga-4 mb-10">
            <v-btn color="primary" href="#work" size="x-large" variant="flat">
              View our work
              <v-icon end icon="mdi-arrow-right" />
            </v-btn>
            <v-btn href="#contact" size="x-large" variant="outlined">
              Let's talk
            </v-btn>
          </div>

          <div class="d-flex flex-wrap ga-8">
            <div v-for="stat in stats" :key="stat.label">
              <div class="text-headline-large font-weight-bold headline">{{ stat.value }}</div>
              <div class="text-body-medium text-medium-emphasis">{{ stat.label }}</div>
            </div>
          </div>
        </v-col>

        <v-col class="d-none d-lg-flex" lg="5">
          <div class="hero-stack">
            <v-card class="hero-card hero-card--1 hover-lift" elevation="12">
              <v-img aspect-ratio="1.1" cover src="https://picsum.photos/seed/invento-brand/640/560" />
            </v-card>
            <v-card class="hero-card hero-card--2 hover-lift" elevation="16">
              <v-img aspect-ratio="1.3" cover src="https://picsum.photos/seed/invento-print/560/420" />
            </v-card>
            <v-card class="pa-4 hero-card hero-card--3" color="primary" elevation="10">
              <div class="d-flex align-center ga-2">
                <v-icon icon="mdi-palette-swatch" />
                <span class="font-weight-bold">42 brands launched</span>
              </div>
            </v-card>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
  const stats = [
    { value: '120+', label: 'Projects shipped' },
    { value: '9', label: 'Years in business' },
    { value: '38', label: 'Design awards' },
  ]
</script>

<style scoped>
.hero-stack {
  position: relative;
  width: 100%;
  height: 560px;
}
.hero-card {
  position: absolute;
  overflow: hidden;
}
.hero-card--1 {
  width: 78%;
  top: 0;
  right: 0;
  border-radius: 24px;
}
.hero-card--2 {
  width: 52%;
  bottom: 30px;
  left: 0;
  border-radius: 20px;
}
.hero-card--3 {
  bottom: -10px;
  right: 10%;
  border-radius: 16px;
}
</style>
