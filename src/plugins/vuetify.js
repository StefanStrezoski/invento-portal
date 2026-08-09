/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com
 */

// Composables
import { createVuetify } from 'vuetify'
// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

const inkLight = {
  dark: false,
  colors: {
    background: '#F7F5F2',
    surface: '#FFFFFF',
    'surface-variant': '#EFEBE5',
    primary: '#5B3DF5',
    secondary: '#141019',
    accent: '#FF6B4A',
    tertiary: '#1FC8A9',
    error: '#E5484D',
    'on-background': '#141019',
    'on-surface': '#141019',
  },
}

const inkDark = {
  dark: true,
  colors: {
    background: '#0B0A10',
    surface: '#141220',
    'surface-variant': '#1D1B2B',
    primary: '#8C6BFF',
    secondary: '#F7F5F2',
    accent: '#FF7A57',
    tertiary: '#2FE3C2',
    error: '#FF6B6B',
    'on-background': '#F7F5F2',
    'on-surface': '#F7F5F2',
  },
}

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'inkDark',
    themes: {
      inkLight,
      inkDark,
    },
  },
  defaults: {
    VBtn: {
      rounded: 'pill',
      style: 'letter-spacing: 0.02em; text-transform: none; font-weight: 600;',
    },
    VCard: {
      rounded: 'lg',
    },
  },
})
