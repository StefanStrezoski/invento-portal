<template>
  <section id="work" class="section" style="background: rgb(var(--v-theme-surface));">
    <v-container>
      <v-row align="end" class="mb-6">
        <v-col cols="12" md="7">
          <div class="eyebrow mb-4">Selected work</div>
          <h2 class="headline text-display-small font-weight-bold">
            A few of our favourite <span class="text-gradient">launches.</span>
          </h2>
        </v-col>
        <v-col class="d-flex justify-md-end" cols="12" md="5">
          <v-chip-group v-model="filter" class="flex-wrap" mandatory selected-class="text-primary">
            <v-chip v-for="cat in categories" :key="cat" :text="cat" :value="cat" variant="outlined" />
          </v-chip-group>
        </v-col>
      </v-row>

      <v-row>
        <v-col
          v-for="project in filteredProjects"
          :key="project.title"
          cols="12"
          sm="6"
          lg="4"
        >
          <v-card class="hover-lift" elevation="0" rounded="lg">
            <div class="project-media">
              <v-img
                :aspect-ratio="1"
                class="project-img"
                cover
                :src="project.image"
              />
              <div class="project-overlay d-flex flex-column justify-end pa-5">
                <v-icon icon="mdi-arrow-top-right" size="28" />
              </div>
            </div>
            <div class="pt-4">
              <div class="d-flex align-center justify-space-between">
                <h3 class="text-title-large font-weight-bold headline">{{ project.title }}</h3>
                <v-chip color="primary" size="small" variant="tonal">{{ project.category }}</v-chip>
              </div>
              <p class="text-body-medium text-medium-emphasis mt-1">{{ project.blurb }}</p>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <div class="text-center mt-10">
        <v-btn size="large" variant="outlined">
          View all projects
          <v-icon end icon="mdi-arrow-right" />
        </v-btn>
      </div>
    </v-container>
  </section>
</template>

<script setup>
  import { computed, ref } from 'vue'

  const categories = ['All', 'Branding', 'Web', 'Packaging', 'Motion']
  const filter = ref('All')

  const projects = [
    { title: 'Marlow Coffee', category: 'Branding', blurb: 'Identity & packaging for a specialty roaster.', image: 'https://picsum.photos/seed/marlow/600/600' },
    { title: 'Northfield Studio', category: 'Web', blurb: 'Portfolio site for an architecture practice.', image: 'https://picsum.photos/seed/northfield/600/600' },
    { title: 'Fauna Skincare', category: 'Packaging', blurb: 'Shelf-ready packaging for a botanical skincare line.', image: 'https://picsum.photos/seed/fauna/600/600' },
    { title: 'Pulse Fitness', category: 'Motion', blurb: 'Launch trailer & motion system for a fitness app.', image: 'https://picsum.photos/seed/pulse/600/600' },
    { title: 'Ledger & Co.', category: 'Branding', blurb: 'Rebrand for a fintech consultancy.', image: 'https://picsum.photos/seed/ledger/600/600' },
    { title: 'Atlas Travel', category: 'Web', blurb: 'Booking platform redesign with a bold new UI kit.', image: 'https://picsum.photos/seed/atlas/600/600' },
  ]

  const filteredProjects = computed(() =>
    filter.value === 'All' ? projects : projects.filter(p => p.category === filter.value),
  )
</script>

<style scoped>
.project-media {
  position: relative;
  overflow: hidden;
  border-radius: 16px;
}
.project-img {
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.project-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(11,10,16,0) 40%, rgba(11,10,16,0.55) 100%);
  opacity: 0;
  transition: opacity 0.35s ease;
}
.hover-lift:hover .project-overlay {
  opacity: 1;
}
.hover-lift:hover .project-img {
  transform: scale(1.06);
}
</style>
