<template>
  <section id="testimonials" class="section" style="background: rgb(var(--v-theme-surface));">
    <v-container>
      <div class="text-center mb-10">
        <div class="eyebrow mb-4">Client words</div>
        <h2 class="headline text-display-small font-weight-bold">
          Don't just take our word for it.
        </h2>
      </div>

      <v-row justify="center">
        <v-col cols="12" lg="9">
          <v-carousel
            v-model="active"
            :continuous="true"
            height="auto"
            hide-delimiter-background
            show-arrows="hover"
          >
            <v-carousel-item v-for="(t, i) in testimonials" :key="i">
              <v-card class="pa-8 pa-md-12 text-center mx-auto" elevation="0" max-width="760">
                <v-icon color="primary" icon="mdi-format-quote-open" size="40" />
                <p class="text-headline-small font-weight-medium headline my-6" style="line-height: 1.4;">
                  {{ t.quote }}
                </p>
                <v-avatar class="mb-3" size="56">
                  <v-img :src="t.avatar" />
                </v-avatar>
                <div class="font-weight-bold">{{ t.name }}</div>
                <div class="text-body-medium text-medium-emphasis">{{ t.role }}</div>
              </v-card>
            </v-carousel-item>
          </v-carousel>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
  import { ref } from 'vue'

  const active = ref(0)

  const testimonials = [
    {
      quote: 'Invento didn’t just design a logo, they gave us a whole visual language we’re still using three years later.',
      name: 'Maya Lindqvist',
      role: 'Founder, Marlow Coffee',
      avatar: 'https://i.pravatar.cc/120?img=32',
    },
    {
      quote: 'The team moved fast without ever feeling rushed. Every round of feedback made the work sharper.',
      name: 'Daniel Osei',
      role: 'Head of Marketing, Ledger & Co.',
      avatar: 'https://i.pravatar.cc/120?img=15',
    },
    {
      quote: 'Our conversion rate jumped 34% after the redesign. Great design that also just works.',
      name: 'Priya Nathan',
      role: 'CEO, Atlas Travel',
      avatar: 'https://i.pravatar.cc/120?img=47',
    },
  ]
</script>
