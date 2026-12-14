<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import clinicReceptionBg from '@/assets/clinic-reception.jpg'
import { api, getApiErrorMessage, prepareCsrfCookie } from '@/services/api'
import { useNotificationsStore } from '@/stores/notifications'

const route = useRoute()
const router = useRouter()
const notifications = useNotificationsStore()
const password = ref('')
const passwordConfirmation = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const loading = ref(false)
const error = ref('')

async function submit() {
  loading.value = true
  error.value = ''
  try {
    await prepareCsrfCookie()
    const { data } = await api.post('/auth/reset-password', {
      token: route.query.token,
      email: route.query.email,
      password: password.value,
      password_confirmation: passwordConfirmation.value,
    })
    notifications.show(data.message, 'success')
    await router.replace('/login')
  } catch (cause: unknown) {
    error.value = getApiErrorMessage(cause, 'Unable to reset your password.')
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
            <v-icon icon="mdi-shield-key-outline" size="30" color="#0F2D5E" />
          </div>
          <p class="eyebrow mb-1">ACCOUNT RECOVERY</p>
          <h1 class="recovery-title">Choose a new password</h1>
          <p class="recovery-subtitle">Create a strong password with at least 8 characters.</p>
        </div>

        <v-alert v-if="error" type="error" variant="tonal" rounded="lg" class="mb-5" role="alert">
          {{ error }}
        </v-alert>

        <v-form class="d-flex flex-column ga-4" @submit.prevent="submit">
          <v-text-field
            v-model="password"
            placeholder="New password"
            aria-label="New password"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="new-password"
            prepend-inner-icon="mdi-lock-outline"
            variant="outlined"
            density="comfortable"
            rounded="lg"
            hide-details="auto"
            minlength="8"
            required
          >
            <template #append-inner>
              <button
                type="button"
                class="password-toggle-btn"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                :aria-pressed="showPassword"
                @click="showPassword = !showPassword"
              >
                <v-icon :icon="showPassword ? 'mdi-eye-outline' : 'mdi-eye-off-outline'" size="20" />
              </button>
            </template>
          </v-text-field>

          <v-text-field
            v-model="passwordConfirmation"
            placeholder="Confirm new password"
            aria-label="Confirm new password"
            :type="showConfirmPassword ? 'text' : 'password'"
            autocomplete="new-password"
            prepend-inner-icon="mdi-lock-check-outline"
            variant="outlined"
            density="comfortable"
            rounded="lg"
            hide-details="auto"
            required
          >
            <template #append-inner>
              <button
                type="button"
                class="password-toggle-btn"
                :aria-label="showConfirmPassword ? 'Hide password confirmation' : 'Show password confirmation'"
                :aria-pressed="showConfirmPassword"
                @click="showConfirmPassword = !showConfirmPassword"
              >
                <v-icon
                  :icon="showConfirmPassword ? 'mdi-eye-outline' : 'mdi-eye-off-outline'"
                  size="20"
                />
              </button>
            </template>
          </v-text-field>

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
            Update password
          </v-btn>
        </v-form>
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

.password-toggle-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: #64748b;
  cursor: pointer;
}

.password-toggle-btn:hover {
  color: #0f2d5e;
  background-color: #f2f7fe;
}

.recovery-submit-btn {
  height: 48px !important;
  border-radius: 12px !important;
  background: linear-gradient(135deg, #163e7c 0%, #0e2c5c 100%) !important;
  color: #ffffff !important;
  box-shadow: 0 10px 22px -6px rgba(13, 39, 84, 0.4) !important;
}
</style>
