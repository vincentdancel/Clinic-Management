<script setup lang="ts">
import { ref } from 'vue'
import clinicReceptionBg from '@/assets/clinic-reception.jpg'
import { api, getApiErrorMessage, prepareCsrfCookie } from '@/services/api'
import { useNotificationsStore } from '@/stores/notifications'

const email = ref('')
const loading = ref(false)
const sent = ref(false)
const notifications = useNotificationsStore()

async function submit() {
  loading.value = true
  try {
    await prepareCsrfCookie()
    const { data } = await api.post('/auth/forgot-password', { email: email.value })
    sent.value = true
    notifications.show(data.message, 'success')
  } catch (error: unknown) {
    notifications.show(getApiErrorMessage(error, 'Unable to send a reset link.'), 'error')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="recovery-scene">
    <div
      class="recovery-scene__bg"
      :style="{ backgroundImage: `url(${clinicReceptionBg})` }"
      aria-hidden="true"
    />
    <div class="recovery-scene__mist" aria-hidden="true" />

    <main class="recovery-container">
      <v-card class="recovery-card" rounded="xl" elevation="0">
        <div class="recovery-header">
          <div class="recovery-icon-circle" aria-hidden="true">
            <v-icon icon="mdi-lock-reset" size="30" color="#0F2D5E" />
          </div>
          <p class="eyebrow mb-1">ACCOUNT RECOVERY</p>
          <h1 class="recovery-title">Reset your password</h1>
          <p class="recovery-subtitle">
            Enter your email address and we’ll send a reset link if the account exists.
          </p>
        </div>

        <v-alert v-if="sent" type="success" variant="tonal" rounded="lg" class="mb-5">
          Check your inbox for next steps.
        </v-alert>

        <v-form class="d-flex flex-column ga-4" @submit.prevent="submit">
          <v-text-field
            v-model="email"
            placeholder="Email address"
            aria-label="Email address"
            type="email"
            autocomplete="email"
            prepend-inner-icon="mdi-email-outline"
            variant="outlined"
            density="comfortable"
            rounded="lg"
            hide-details="auto"
            required
          />
          <v-btn
            type="submit"
            color="primary"
            size="large"
            block
            rounded="lg"
            :loading="loading"
            class="recovery-submit-btn"
            elevation="0"
          >
            Send reset link
          </v-btn>
        </v-form>

        <div class="text-center mt-6">
          <RouterLink to="/login" class="recovery-back-link">
            <v-icon icon="mdi-arrow-left" size="16" class="mr-1" />
            <span>Back to sign in</span>
          </RouterLink>
        </div>
      </v-card>
    </main>
  </div>
</template>

<style scoped>
.recovery-scene {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  overflow: hidden;
  background-color: #eef4fc;
}

.recovery-scene__bg {
  position: absolute;
  inset: -14px;
  background-size: cover;
  background-position: center;
  filter: blur(5px) brightness(1.03);
  transform: scale(1.03);
  z-index: 0;
}

.recovery-scene__mist {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    145deg,
    rgba(247, 250, 255, 0.9) 0%,
    rgba(235, 243, 255, 0.78) 100%
  );
  z-index: 1;
}

.recovery-container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 440px;
}

.recovery-card {
  padding: 40px 36px 34px;
  background: #ffffff !important;
  border: 1px solid rgba(15, 45, 94, 0.08);
  border-radius: 26px !important;
  box-shadow:
    0 26px 64px -14px rgba(11, 34, 73, 0.16),
    0 8px 24px -6px rgba(11, 34, 73, 0.08) !important;
}

.recovery-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 24px;
}

.recovery-icon-circle {
  display: grid;
  place-items: center;
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: #e8f0fc;
  margin-bottom: 16px;
}

.recovery-title {
  margin: 0;
  font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
  font-size: 26px;
  font-weight: 700;
  color: #0d2754;
  letter-spacing: -0.02em;
}

.recovery-subtitle {
  margin: 8px 0 0;
  font-size: 14px;
  color: #4a5d78;
  line-height: 1.5;
}

.recovery-submit-btn {
  height: 48px !important;
  border-radius: 12px !important;
  background: linear-gradient(135deg, #163e7c 0%, #0e2c5c 100%) !important;
  color: #ffffff !important;
  box-shadow: 0 10px 22px -6px rgba(13, 39, 84, 0.4) !important;
}

.recovery-back-link {
  display: inline-flex;
  align-items: center;
  font-size: 13.5px;
  font-weight: 600;
  color: #1d5cb5;
  text-decoration: none;
}

.recovery-back-link:hover {
  color: #0d2754;
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
