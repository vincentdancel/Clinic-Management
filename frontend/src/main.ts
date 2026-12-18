import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify'

import App from './App.vue'
import router from './router'
import { applyDocumentThemeClass, getSavedTheme } from './composables/useThemeMode'

const initialTheme = getSavedTheme()
applyDocumentThemeClass(initialTheme)

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(createVuetify({
  theme: {
    defaultTheme: initialTheme,
    themes: {
      clinicLight: {
        dark: false,
        colors: {
          primary: '#0F2D5E',
          secondary: '#1D5CB5',
          background: '#F2F6FC',
          surface: '#FFFFFF',
          'surface-variant': '#EBF2FC',
          'on-background': '#0D2754',
          'on-surface': '#0D2754',
          'on-surface-variant': '#4A5D78',
          success: '#15803D',
          warning: '#D97706',
          error: '#DC2626',
          info: '#1D5CB5',
        },
      },
      clinicDark: {
        dark: true,
        colors: {
          primary: '#3B82F6',
          secondary: '#60A5FA',
          background: '#081326',
          surface: '#0F1C33',
          'surface-variant': '#172947',
          'on-background': '#F1F5F9',
          'on-surface': '#F1F5F9',
          'on-surface-variant': '#94A3B8',
          success: '#22C55E',
          warning: '#F59E0B',
          error: '#EF4444',
          info: '#38BDF8',
        },
      },
    },
  },
  defaults: {
    VBtn: {
      style: 'text-transform: none; letter-spacing: 0.005em; font-weight: 600;',
    },
    VDialog: {
      scrollable: true,
    },
    VTextField: {
      color: 'secondary',
    },
    VSelect: {
      color: 'secondary',
    },
    VTextarea: {
      color: 'secondary',
    },
    VAutocomplete: {
      color: 'secondary',
    },
    VCombobox: {
      color: 'secondary',
    },
  },
}))

app.mount('#app')
