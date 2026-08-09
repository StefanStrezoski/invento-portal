<template>
  <v-app-bar
    :class="{ 'nav-scrolled': scrolled }"
    :elevation="0"
    class="px-2 px-md-6"
    color="transparent"
    height="80"
  >
    <a class="d-flex align-center text-decoration-none mr-4" href="#top" style="color: inherit;">
      <v-avatar color="primary" rounded="lg" size="38">
        <span class="text-title-large font-weight-bold headline">IV</span>
      </v-avatar>
      <span class="ml-3 text-title-large font-weight-bold headline d-none d-sm-inline">
        Invento
      </span>
    </a>

    <v-spacer />

    <div class="d-none d-md-flex align-center ga-2">
      <v-btn
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        class="text-body-medium"
        variant="text"
      >
        {{ link.label }}
      </v-btn>
    </div>

    <v-spacer class="d-md-none" />

    <v-btn
      class="ml-2"
      :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
      variant="text"
      @click="toggleTheme"
    />

    <v-btn
      class="d-none d-md-inline-flex ml-2"
      color="primary"
      href="#contact"
      variant="flat"
    >
      Start a project
    </v-btn>

    <v-btn
      class="d-md-none ml-1"
      icon="mdi-menu"
      variant="text"
      @click="drawer = true"
    />
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" location="right" temporary width="280">
    <v-list nav>
      <v-list-item
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        :title="link.label"
        @click="drawer = false"
      />
    </v-list>
    <v-divider class="my-2" />
    <div class="px-4">
      <v-btn block color="primary" href="#contact" variant="flat" @click="drawer = false">
        Start a project
      </v-btn>
    </div>
  </v-navigation-drawer>
</template>

<script setup>
  import { onBeforeUnmount, onMounted, ref } from 'vue'
  import { useTheme } from 'vuetify'

  const drawer = ref(false)
  const scrolled = ref(false)
  const theme = useTheme()
  const isDark = ref(theme.global.name.value === 'inkDark')

  function toggleTheme () {
    theme.change(isDark.value ? 'inkLight' : 'inkDark')
    isDark.value = !isDark.value
  }

  const links = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ]

  function onScroll () {
    scrolled.value = window.scrollY > 24
  }

  onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.nav-scrolled {
  background-color: rgba(var(--v-theme-surface), 0.72) !important;
  backdrop-filter: blur(16px) saturate(160%);
  border-bottom: 1px solid rgba(140, 107, 255, 0.14);
}
</style>
