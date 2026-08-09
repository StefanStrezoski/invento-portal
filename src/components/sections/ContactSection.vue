<template>
  <section id="contact" class="section grain-bg">
    <div class="glow-orb" style="width: 420px; height: 420px; bottom: -160px; left: -100px; background: #2FE3C2;" />

    <v-container style="position: relative; z-index: 1;">
      <v-row>
        <v-col cols="12" md="5">
          <div class="eyebrow mb-4">Get in touch</div>
          <h2 class="headline text-display-small font-weight-bold mb-6">
            Have a project in mind? <span class="text-gradient">Let's make it real.</span>
          </h2>
          <p class="text-body-large text-medium-emphasis mb-8" style="max-width: 420px;">
            Tell us a bit about what you're working on and we'll get back to you within
            two business days with next steps.
          </p>

          <div class="d-flex flex-column ga-4">
            <div class="d-flex align-center ga-3">
              <v-avatar color="surface-variant" rounded="lg" size="44">
                <v-icon icon="mdi-email-outline" />
              </v-avatar>
              <div>
                <div class="text-body-medium text-medium-emphasis">Email us</div>
                <div class="font-weight-medium">hello@invento.studio</div>
              </div>
            </div>
            <div class="d-flex align-center ga-3">
              <v-avatar color="surface-variant" rounded="lg" size="44">
                <v-icon icon="mdi-map-marker-outline" />
              </v-avatar>
              <div>
                <div class="text-body-medium text-medium-emphasis">Studio</div>
                <div class="font-weight-medium">Amsterdam, NL &middot; Remote-friendly</div>
              </div>
            </div>
          </div>

          <div class="d-flex ga-2 mt-8">
            <v-btn v-for="s in socials" :key="s.icon" :icon="s.icon" variant="tonal" />
          </div>
        </v-col>

        <v-col cols="12" md="7">
          <v-card class="pa-6 pa-md-10 card-outline" elevation="0">
            <v-form @submit.prevent="submit">
              <v-row>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="form.name" label="Full name" required variant="outlined" />
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="form.email" label="Email" required type="email" variant="outlined" />
                </v-col>
                <v-col cols="12">
                  <v-select
                    v-model="form.budget"
                    :items="['< $5k', '$5k – $15k', '$15k – $40k', '$40k+']"
                    label="Approximate budget"
                    variant="outlined"
                  />
                </v-col>
                <v-col cols="12">
                  <v-textarea v-model="form.message" label="Tell us about your project" rows="4" variant="outlined" />
                </v-col>
                <v-col cols="12">
                  <v-btn
                    :loading="sending"
                    block
                    color="primary"
                    size="x-large"
                    type="submit"
                    variant="flat"
                  >
                    Send message
                    <v-icon end icon="mdi-send-outline" />
                  </v-btn>
                </v-col>
              </v-row>
            </v-form>

            <v-alert v-if="sent" class="mt-4" text="Thanks! We'll be in touch shortly." type="success" variant="tonal" />
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
  import { reactive, ref } from 'vue'

  const form = reactive({ name: '', email: '', budget: null, message: '' })
  const sending = ref(false)
  const sent = ref(false)

  const socials = [
    { icon: 'mdi-instagram' },
    { icon: 'mdi-dribbble' },
    { icon: 'mdi-linkedin' },
    { icon: 'mdi-behance' },
  ]

  function submit () {
    sending.value = true
    setTimeout(() => {
      sending.value = false
      sent.value = true
    }, 900)
  }
</script>
