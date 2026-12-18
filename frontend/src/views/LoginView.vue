<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import gsap from 'gsap'
import clinicReceptionBg from '@/assets/clinic-reception.jpg'
import { prefersReducedMotion } from '@/composables/useGsapAnimations'
import { getApiErrorMessage, getApiRoot, prepareCsrfCookie } from '@/services/api'
import { useAuthStore } from '@/stores/auth'
import { useNotificationsStore } from '@/stores/notifications'

const auth = useAuthStore()
const notifications = useNotificationsStore()
const pageRef = ref<HTMLElement | null>(null)
const route = useRoute()
const router = useRouter()
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const remember = ref(true)
const loading = ref(false)
const googleLoading = ref(false)
const error = ref(typeof route.query.oauth_error === 'string' ? route.query.oauth_error : '')

const featureHighlights = [
  {
    icon: 'mdi-stethoscope',
    label: 'Manage Patient Records with Ease',
  },
  {
    icon: 'mdi-calendar-check-outline',
    label: 'Schedule Appointments Efficiently',
  },
  {
    icon: 'mdi-shield-check',
    label: 'Provide Better Care Together',
  },
]

let gsapCtx: gsap.Context | null = null

async function submit() {
  loading.value = true
  error.value = ''
  try {
    await auth.login(email.value, password.value, remember.value)
    notifications.show('Welcome back.', 'success')
    await router.replace(typeof route.query.redirect === 'string' ? route.query.redirect : '/')
  } catch (cause: unknown) {
    error.value = getApiErrorMessage(cause, 'Unable to sign in. Please try again.')
  } finally {
    loading.value = false
  }
}

function continueWithGoogle() {
  googleLoading.value = true
  error.value = ''
  window.location.assign(`${getApiRoot()}/auth/google/redirect`)
}

onMounted(() => {
  void prepareCsrfCookie().catch(() => undefined)
  if (!pageRef.value || prefersReducedMotion()) return

  gsapCtx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.from('.hero-stagger', {
      opacity: 0,
      y: 16,
      duration: 0.5,
      stagger: 0.075,
      clearProps: 'transform,opacity',
    }).from(
      '.signin-card',
      {
        opacity: 0,
        y: 22,
        scale: 0.985,
        duration: 0.55,
        clearProps: 'transform,opacity',
      },
      '-=0.42',
    )
  }, pageRef.value)
})

onUnmounted(() => {
  gsapCtx?.revert()
  gsapCtx = null
})
</script>

<template>
  <div ref="pageRef" class="signin-scene">
    <!-- Full-Bleed Softly Blurred Clinic Reception Background -->
    <div
      class="signin-scene__bg"
      :style="{ backgroundImage: `url(${clinicReceptionBg})` }"
      aria-hidden="true"
    />
    <div class="signin-scene__mist" aria-hidden="true" />
    <div class="signin-scene__top-accent" aria-hidden="true" />

    <!-- Bottom Sweeping Deep-Navy Wave with ECG Pulse & Tagline -->
    <div class="signin-wave" aria-hidden="true">
      <svg
        class="signin-wave__svg"
        viewBox="0 0 1440 260"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 112C155 72 340 94 520 156C690 214 860 250 1120 260H0V112Z"
          fill="#2B6CB0"
          fill-opacity="0.16"
        />
        <path
          d="M0 132C140 98 310 114 480 172C650 230 820 256 1040 260H0V132Z"
          fill="#153B75"
          fill-opacity="0.72"
        />
        <path
          d="M0 148C138 118 292 132 456 186C618 238 776 258 960 260H0V148Z"
          fill="#0D2754"
        />
        <path
          d="M0 202C125 186 270 198 425 232C520 252 620 260 720 260H0V202Z"
          fill="#091D40"
          fill-opacity="0.6"
        />
      </svg>

      <div class="signin-wave__content hero-stagger">
        <svg class="signin-wave__ecg" viewBox="0 0 160 54" fill="none">
          <path
            d="M0 31H64L74 17L82 42L93 5L103 48L111 26L119 31H160"
            stroke="#5CA4F6"
            stroke-width="2.4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <div class="signin-wave__quote">
          <p>A Healthier Community,<br />A Brighter Tomorrow.</p>
          <span class="signin-wave__underline" />
        </div>
      </div>
    </div>

    <!-- Split-Screen Content Layer -->
    <div class="signin-layout">
      <!-- Left Section: Brand, Welcome Heading, Tagline, 3 Feature Highlights -->
      <section class="signin-brand-col" aria-label="Clinic Care overview">
        <header class="brand-header hero-stagger">
          <div class="brand-emblem" aria-hidden="true">
            <svg width="56" height="52" viewBox="0 0 60 54" fill="none">
              <path
                d="M29.5 47.5C29.5 47.5 7 34.2 7 18.2C7 10.7 12.8 5 20.1 5C24.5 5 28.4 7.2 30.7 10.7C33 7.2 36.9 5 41.3 5C48.6 5 54.4 10.7 54.4 18.2C54.4 23.4 51.8 28.3 47.7 32.8"
                stroke="#0F2D5E"
                stroke-width="4.4"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M29.5 47.5C29.5 47.5 7 34.2 7 18.2C7 10.7 12.8 5 20.1 5C23.5 5 26.6 6.3 28.9 8.5"
                stroke="#1E63B5"
                stroke-width="4.4"
                stroke-linecap="round"
              />
              <rect x="28" y="18" width="6.5" height="20" rx="1.8" fill="#0F2D5E" />
              <rect x="21.25" y="24.75" width="20" height="6.5" rx="1.8" fill="#0F2D5E" />
            </svg>
          </div>
          <div class="brand-copy">
            <span class="brand-name">Clinic Care<span class="brand-plus">+</span></span>
            <span class="brand-sub">Clinic System</span>
          </div>
        </header>

        <div class="hero-copy">
          <h1 class="hero-title hero-stagger">
            <span class="hero-title__intro">Welcome to</span>
            <span class="hero-title__main">Clinic Care<span class="hero-title__plus">+</span></span>
          </h1>

          <div class="hero-tagline-wrap hero-stagger">
            <p class="hero-tagline">Your Health. Our Priority.</p>
            <svg class="hero-tagline__swoosh" viewBox="0 0 180 14" fill="none" aria-hidden="true">
              <path
                d="M4 10.5C52 3.5 118 2.2 176 4.8"
                stroke="#1E63B5"
                stroke-width="3"
                stroke-linecap="round"
              />
            </svg>
          </div>

          <ul class="feature-list" aria-label="Key clinic features">
            <li
              v-for="item in featureHighlights"
              :key="item.label"
              class="feature-item hero-stagger"
            >
              <span class="feature-item__badge" aria-hidden="true">
                <v-icon :icon="item.icon" size="21" />
              </span>
              <span class="feature-item__text">{{ item.label }}</span>
            </li>
          </ul>
        </div>
      </section>

      <!-- Right Section: Floating White Sign-In Card -->
      <main class="signin-card-col">
        <v-card class="signin-card" rounded="xl" elevation="0">
          <!-- Subtle decorative inner corner accents -->
          <span class="signin-card__accent-tr" aria-hidden="true" />
          <span class="signin-card__accent-bl" aria-hidden="true" />

          <div class="signin-card__inner">
            <!-- Centered Medical Cross Icon -->
            <div class="signin-card__header">
              <div class="medical-cross-circle" aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                  <rect x="13" y="4" width="10" height="28" rx="2.5" fill="#0F2D5E" />
                  <rect x="4" y="13" width="28" height="10" rx="2.5" fill="#0F2D5E" />
                </svg>
              </div>
              <h2 class="signin-heading">Sign In</h2>
              <p class="signin-subheading">Access your account to continue</p>
            </div>

            <v-alert
              v-if="error"
              type="error"
              variant="tonal"
              class="mb-4"
              density="comfortable"
              rounded="lg"
              role="alert"
            >
              {{ error }}
            </v-alert>

            <v-form class="signin-form" @submit.prevent="submit">
              <v-text-field
                id="signin-email"
                v-model="email"
                type="email"
                placeholder="Username or Email"
                aria-label="Username or Email"
                autocomplete="username"
                prepend-inner-icon="mdi-account"
                variant="outlined"
                density="comfortable"
                rounded="lg"
                color="#1D5CB5"
                hide-details="auto"
                class="signin-input"
                required
              />

              <v-text-field
                id="signin-password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Password"
                aria-label="Password"
                autocomplete="current-password"
                prepend-inner-icon="mdi-lock"
                variant="outlined"
                density="comfortable"
                rounded="lg"
                color="#1D5CB5"
                hide-details="auto"
                class="signin-input"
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
                    <v-icon
                      :icon="showPassword ? 'mdi-eye-outline' : 'mdi-eye-off-outline'"
                      size="20"
                    />
                  </button>
                </template>
              </v-text-field>

              <div class="signin-meta-row">
                <v-checkbox
                  v-model="remember"
                  label="Remember me"
                  density="compact"
                  hide-details
                  color="#0F2D5E"
                  class="signin-checkbox"
                />
                <RouterLink class="signin-forgot-link" to="/forgot-password">
                  Forgot password?
                </RouterLink>
              </div>

              <v-btn
                type="submit"
                size="large"
                block
                rounded="lg"
                :loading="loading"
                class="signin-submit-btn"
                elevation="0"
              >
                <span>Sign In</span>
                <v-icon icon="mdi-arrow-right" size="18" class="ml-2 signin-submit-arrow" />
              </v-btn>
            </v-form>

            <div class="signin-divider" role="separator" aria-label="or">
              <span class="signin-divider__line" />
              <span class="signin-divider__text">or</span>
              <span class="signin-divider__line" />
            </div>

            <v-btn
              variant="outlined"
              size="large"
              block
              rounded="lg"
              :loading="googleLoading"
              :disabled="loading"
              class="signin-google-btn"
              @click="continueWithGoogle"
            >
              <template #prepend>
                <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
              </template>
              Continue with Google
            </v-btn>

            <div class="signin-card__footer">
              <p class="signin-admin-note">
                Accounts are created by your clinic administrator.
              </p>
              <RouterLink class="signin-portal-link" to="/patient/login">
                Patient Portal sign in
              </RouterLink>
            </div>
          </div>
        </v-card>
      </main>
    </div>
  </div>
</template>

<style scoped>
/* ==========================================================================
   Clinic Care Split-Screen Sign-In
   Primary: Deep Navy Blue (#0D2754 / #0F2D5E / #133975)
   Background: Soft White & Very Light Blue over Softly Blurred Reception
   Accent: Subtle Medical Blue (#1E63B5 / #3B82F6 / #E8F0FC)
   ========================================================================== */

.signin-scene {
  --navy-950: #091d40;
  --navy-900: #0d2754;
  --navy-800: #0f2d5e;
  --navy-700: #163d7a;
  --med-blue-600: #1d5cb5;
  --med-blue-500: #2b7de9;
  --med-blue-100: #e8f0fc;
  --med-blue-50: #f2f7fe;
  --slate-700: #2d3f59;
  --slate-600: #4a5d78;
  --slate-500: #64748b;
  --border-soft: #d5dfec;

  position: relative;
  min-height: 100vh;
  width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #eef4fc;
  font-family:
    'Inter',
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    sans-serif;
}

/* Full-Bleed Softly Blurred Reception Background */
.signin-scene__bg {
  position: absolute;
  inset: -14px;
  background-size: cover;
  background-position: 54% center;
  filter: blur(4px) brightness(1.03);
  transform: scale(1.03);
  z-index: 0;
}

.signin-scene__mist {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    96deg,
    rgba(247, 250, 255, 0.94) 0%,
    rgba(244, 248, 255, 0.85) 28%,
    rgba(243, 248, 255, 0.34) 55%,
    rgba(235, 243, 255, 0.42) 100%
  );
  z-index: 1;
}

.signin-scene__top-accent {
  position: absolute;
  top: -90px;
  right: -70px;
  width: 340px;
  height: 340px;
  border-radius: 50%;
  background: radial-gradient(
    circle at center,
    rgba(30, 99, 181, 0.22) 0%,
    rgba(191, 219, 254, 0.16) 55%,
    transparent 74%
  );
  z-index: 1;
  pointer-events: none;
}

/* Bottom Deep-Navy Wave with ECG Pulse */
.signin-wave {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 215px;
  z-index: 2;
  pointer-events: none;
}

.signin-wave__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.signin-wave__content {
  position: absolute;
  left: 0;
  bottom: 24px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding-left: clamp(0px, 1vw, 12px);
}

.signin-wave__ecg {
  width: clamp(110px, 12vw, 162px);
  height: 50px;
  flex-shrink: 0;
}

.signin-wave__quote p {
  margin: 0;
  font-size: 14.5px;
  font-style: italic;
  font-weight: 500;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.94);
  letter-spacing: 0.01em;
}

.signin-wave__underline {
  display: block;
  width: 72px;
  height: 2px;
  margin-top: 5px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(147, 197, 253, 0.85), transparent);
}

/* Main Split-Screen Container */
.signin-layout {
  position: relative;
  z-index: 3;
  width: 100%;
  max-width: 1280px;
  min-height: 100vh;
  margin: 0 auto;
  padding: clamp(28px, 4vw, 48px) clamp(24px, 5vw, 68px);
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 448px);
  align-items: center;
  gap: clamp(32px, 5vw, 72px);
}

/* --------------------------------------------------------------------------
   Left Column: Brand & Feature Highlights
   -------------------------------------------------------------------------- */
.signin-brand-col {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(26px, 3.6vh, 42px);
  padding-bottom: 112px;
}

.brand-header {
  display: inline-flex;
  align-items: center;
  gap: 14px;
}

.brand-emblem {
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.brand-copy {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.brand-name {
  font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
  font-size: 27px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--navy-900);
  line-height: 1.1;
}

.brand-plus {
  color: var(--med-blue-600);
  font-weight: 800;
  margin-left: 1px;
}

.brand-sub {
  font-size: 14.5px;
  font-weight: 500;
  color: var(--slate-700);
  letter-spacing: 0.01em;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 520px;
}

.hero-title {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
  color: var(--navy-900);
}

.hero-title__intro {
  font-size: clamp(1.9rem, 3vw, 2.75rem);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.hero-title__main {
  font-size: clamp(2.45rem, 4vw, 3.55rem);
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: -0.03em;
}

.hero-title__plus {
  color: var(--med-blue-600);
}

.hero-tagline-wrap {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  margin-top: 2px;
}

.hero-tagline {
  margin: 0;
  font-size: clamp(1.1rem, 1.55vw, 1.38rem);
  font-style: italic;
  font-weight: 500;
  color: var(--navy-800);
  letter-spacing: -0.005em;
}

.hero-tagline__swoosh {
  width: 158px;
  height: 12px;
  margin-top: 3px;
  margin-left: 72px;
}

/* Three Feature Highlights */
.feature-list {
  list-style: none;
  margin: 14px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.feature-item {
  display: inline-flex;
  align-items: center;
  gap: 15px;
  max-width: 340px;
  transition: transform 0.22s ease;
}

.feature-item:hover {
  transform: translateX(4px);
}

.feature-item__badge {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--med-blue-100);
  border: 2.5px solid #ffffff;
  color: var(--navy-800);
  box-shadow: 0 6px 16px rgba(15, 45, 94, 0.1);
  flex-shrink: 0;
  transition:
    background-color 0.22s ease,
    color 0.22s ease,
    box-shadow 0.22s ease;
}

.feature-item:hover .feature-item__badge {
  background: var(--navy-800);
  color: #ffffff;
  box-shadow: 0 10px 22px rgba(15, 45, 94, 0.2);
}

.feature-item__text {
  font-size: 14.5px;
  font-weight: 600;
  line-height: 1.35;
  color: var(--navy-900);
}

/* --------------------------------------------------------------------------
   Right Column: Floating White Sign-In Card
   -------------------------------------------------------------------------- */
.signin-card-col {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.signin-card {
  position: relative;
  width: 100%;
  max-width: 440px;
  overflow: hidden;
  background: #ffffff !important;
  border: 1px solid rgba(15, 45, 94, 0.08);
  border-radius: 26px !important;
  box-shadow:
    0 26px 64px -14px rgba(11, 34, 73, 0.18),
    0 8px 24px -6px rgba(11, 34, 73, 0.08) !important;
}

.signin-card__accent-tr {
  position: absolute;
  top: -46px;
  right: -46px;
  width: 132px;
  height: 132px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(219, 234, 254, 0.72) 0%, rgba(239, 246, 255, 0.2) 70%);
  pointer-events: none;
}

.signin-card__accent-bl {
  position: absolute;
  bottom: -52px;
  left: -48px;
  width: 144px;
  height: 144px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(219, 234, 254, 0.65) 0%, rgba(239, 246, 255, 0.15) 70%);
  pointer-events: none;
}

.signin-card__inner {
  position: relative;
  z-index: 1;
  padding: 40px 36px 34px;
}

.signin-card__header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 26px;
}

.medical-cross-circle {
  display: grid;
  place-items: center;
  width: 78px;
  height: 78px;
  border-radius: 50%;
  background: var(--med-blue-100);
  margin-bottom: 18px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
}

.signin-heading {
  margin: 0;
  font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--navy-900);
  line-height: 1.2;
}

.signin-subheading {
  margin: 7px 0 0;
  font-size: 14px;
  color: var(--slate-600);
}

/* Form Inputs */
.signin-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.signin-input :deep(.v-field) {
  background-color: #ffffff;
  border-radius: 12px;
  font-size: 14.5px;
  color: var(--navy-900);
  transition:
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.signin-input :deep(.v-field__outline) {
  --v-field-border-opacity: 0.28;
  color: #64748b;
}

.signin-input :deep(.v-field:hover .v-field__outline) {
  --v-field-border-opacity: 0.5;
}

.signin-input :deep(.v-field--focused) {
  box-shadow: 0 0 0 3.5px rgba(29, 92, 181, 0.14);
}

.signin-input :deep(.v-field--focused .v-field__outline) {
  --v-field-border-opacity: 1;
  color: var(--med-blue-600);
}

.signin-input :deep(.v-field__prepend-inner .v-icon) {
  color: var(--navy-800);
  opacity: 0.88;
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
  color: var(--slate-500);
  cursor: pointer;
  transition:
    color 0.18s ease,
    background-color 0.18s ease;
}

.password-toggle-btn:hover {
  color: var(--navy-800);
  background-color: var(--med-blue-50);
}

.password-toggle-btn:focus-visible {
  outline: 2px solid var(--med-blue-500);
  outline-offset: 2px;
}

/* Remember Me & Forgot Password */
.signin-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: -2px;
  margin-bottom: 4px;
}

.signin-checkbox :deep(.v-label) {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--navy-900);
  opacity: 0.9;
}

.signin-forgot-link {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--med-blue-600);
  text-decoration: none;
  transition: color 0.18s ease;
}

.signin-forgot-link:hover {
  color: var(--navy-900);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.signin-forgot-link:focus-visible {
  outline: 2px solid var(--med-blue-500);
  outline-offset: 3px;
  border-radius: 4px;
}

/* Deep Navy Sign In Button */
.signin-submit-btn {
  height: 48px !important;
  border-radius: 12px !important;
  background: linear-gradient(135deg, #163e7c 0%, #0e2c5c 100%) !important;
  color: #ffffff !important;
  font-size: 15.5px !important;
  font-weight: 600 !important;
  box-shadow: 0 10px 22px -6px rgba(13, 39, 84, 0.44) !important;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    filter 0.2s ease !important;
}

.signin-submit-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 14px 28px -6px rgba(13, 39, 84, 0.54) !important;
  filter: brightness(1.06);
}

.signin-submit-btn:active:not(:disabled) {
  transform: translateY(0);
}

.signin-submit-arrow {
  transition: transform 0.2s ease;
}

.signin-submit-btn:hover .signin-submit-arrow {
  transform: translateX(3px);
}

/* Divider */
.signin-divider {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 18px 0;
}

.signin-divider__line {
  flex: 1;
  height: 1px;
  background: #e2e8f2;
}

.signin-divider__text {
  font-size: 13px;
  font-weight: 500;
  color: var(--slate-500);
}

/* Continue with Google Button */
.signin-google-btn {
  height: 46px !important;
  border-radius: 12px !important;
  border-color: #c5d4e8 !important;
  background-color: #ffffff !important;
  color: var(--navy-900) !important;
  font-size: 14.5px !important;
  font-weight: 600 !important;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease !important;
}

.signin-google-btn:hover:not(:disabled) {
  background-color: var(--med-blue-50) !important;
  border-color: #9cb6d8 !important;
  transform: translateY(-1px);
  box-shadow: 0 6px 16px -4px rgba(15, 45, 94, 0.1);
}

/* Card Footer */
.signin-card__footer {
  margin-top: 22px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.signin-admin-note {
  margin: 0;
  font-size: 12.5px;
  color: var(--slate-600);
}

.signin-portal-link {
  font-size: 13px;
  font-weight: 600;
  color: var(--med-blue-600);
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.18s ease;
}

.signin-portal-link:hover {
  color: var(--navy-900);
}

/* --------------------------------------------------------------------------
   Responsive Breakpoints
   -------------------------------------------------------------------------- */
@media (max-width: 1023px) {
  .signin-scene {
    align-items: flex-start;
  }

  .signin-scene__mist {
    background: linear-gradient(
      180deg,
      rgba(247, 250, 255, 0.94) 0%,
      rgba(243, 248, 255, 0.82) 52%,
      rgba(235, 243, 255, 0.72) 100%
    );
  }

  .signin-layout {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 32px 24px 128px;
    min-height: 100vh;
    align-content: start;
  }

  .signin-brand-col {
    padding-bottom: 0;
    align-items: center;
    text-align: center;
  }

  .hero-copy {
    align-items: center;
  }

  .hero-tagline-wrap {
    align-items: center;
  }

  .hero-tagline__swoosh {
    margin-left: 0;
  }

  .feature-list {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    width: 100%;
    max-width: 640px;
  }

  .feature-item {
    flex-direction: column;
    text-align: center;
    gap: 8px;
    max-width: none;
  }

  .feature-item:hover {
    transform: translateY(-2px);
  }

  .signin-wave {
    height: 120px;
  }

  .signin-wave__content {
    bottom: 14px;
  }

  .signin-wave__quote p {
    font-size: 13px;
  }
}

@media (max-width: 639px) {
  .signin-layout {
    padding: 24px 16px 104px;
    gap: 22px;
  }

  .brand-name {
    font-size: 22px;
  }

  .feature-list {
    grid-template-columns: 1fr;
    gap: 10px;
    max-width: 300px;
  }

  .feature-item {
    flex-direction: row;
    text-align: left;
    gap: 12px;
  }

  .feature-item__badge {
    width: 40px;
    height: 40px;
  }

  .signin-card__inner {
    padding: 30px 22px 26px;
  }

  .medical-cross-circle {
    width: 66px;
    height: 66px;
    margin-bottom: 14px;
  }

  .signin-heading {
    font-size: 24px;
  }

  .signin-meta-row {
    flex-wrap: wrap;
    gap: 6px;
  }

  .signin-wave {
    height: 92px;
  }

  .signin-wave__ecg {
    width: 90px;
    height: 36px;
  }

  .signin-wave__quote p {
    font-size: 11.5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .feature-item,
  .feature-item__badge,
  .signin-submit-btn,
  .signin-submit-arrow,
  .signin-google-btn,
  .password-toggle-btn {
    transition: none !important;
  }

  .feature-item:hover,
  .signin-submit-btn:hover,
  .signin-google-btn:hover {
    transform: none !important;
  }
}
</style>
