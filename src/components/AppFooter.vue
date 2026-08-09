<template>
  <footer style="background: rgb(var(--v-theme-surface));" class="pt-12 pb-6 card-outline" :style="{ borderLeft: 'none', borderRight: 'none', borderBottom: 'none' }">
    <v-container>
      <v-row>
        <v-col cols="12" md="4">
          <div class="d-flex align-center mb-4">
            <v-avatar color="primary" rounded="lg" size="34">
              <span class="font-weight-bold headline">IV</span>
            </v-avatar>
            <span class="ml-3 text-title-large font-weight-bold headline">Invento</span>
          </div>
          <p class="text-body-medium text-medium-emphasis" style="max-width: 320px;">
            A boutique graphic design studio crafting brands, websites and motion
            for ambitious teams.
          </p>
        </v-col>

        <v-col cols="6" md="2">
          <div class="font-weight-bold mb-3">Studio</div>
          <div class="d-flex flex-column ga-2">
            <a v-for="l in ['Work', 'Services', 'About']" :key="l" class="footer-link" :href="`#${l.toLowerCase()}`">{{ l }}</a>
          </div>
        </v-col>

        <v-col cols="6" md="2">
          <div class="font-weight-bold mb-3">Connect</div>
          <div class="d-flex flex-column ga-2">
            <a v-for="l in ['Contact', 'Instagram', 'LinkedIn']" :key="l" class="footer-link" href="#contact">{{ l }}</a>
          </div>
        </v-col>

        <v-col cols="12" md="4">
          <div class="font-weight-bold mb-3">Stay in the loop</div>
          <v-text-field
            append-inner-icon="mdi-arrow-right"
            density="comfortable"
            hide-details
            label="Your email"
            variant="outlined"
          />
        </v-col>
      </v-row>

      <v-divider class="my-8" />

      <div class="d-flex flex-column flex-sm-row justify-space-between align-center ga-2">
        <span class="text-body-medium text-medium-emphasis">&copy; {{ year }} Invento Studio. All rights reserved.</span>
        <span class="text-body-medium text-medium-emphasis">Designed &amp; built with Vue &amp; Vuetify</span>
      </div>
    </v-container>
  </footer>
</template>

<script setup>
  const year = new Date().getFullYear()
</script>

<style scoped>
.footer-link {
  color: rgba(var(--v-theme-on-surface), 0.7);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s ease;
}
.footer-link:hover {
  color: rgb(var(--v-theme-primary));
}
</style>
