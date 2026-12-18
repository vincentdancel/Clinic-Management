import gsap from 'gsap'
import { onUnmounted } from 'vue'

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function gsapRouteEnter(el: Element, done: () => void): void {
  if (prefersReducedMotion()) {
    done()
    return
  }

  gsap.fromTo(
    el,
    { opacity: 0, y: 12 },
    {
      opacity: 1,
      y: 0,
      duration: 0.34,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      onComplete: done,
    },
  )
}

export function gsapRouteLeave(el: Element, done: () => void): void {
  if (prefersReducedMotion()) {
    done()
    return
  }

  gsap.to(el, {
    opacity: 0,
    y: -8,
    duration: 0.18,
    ease: 'power2.in',
    onComplete: done,
  })
}

export function useGsapAnimations() {
  const contexts: gsap.Context[] = []
  const cleanups: Array<() => void> = []

  function track(fn: () => void, scope?: Element | null): void {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(fn, scope ?? undefined)
    contexts.push(ctx)
  }

  function animatePageEntrance(scope: Element | null): void {
    if (!scope || prefersReducedMotion()) return
    track(() => {
      const headers = scope.querySelectorAll('.gsap-header, .welcome-row, .patient-page-heading, .patient-profile-heading')
      const cards = scope.querySelectorAll('.gsap-card, .stat-card')
      const panels = scope.querySelectorAll('.gsap-panel, .panel-card, .patient-list-card, .feature-card')

      if (headers.length) {
        gsap.from(headers, {
          opacity: 0,
          y: -10,
          duration: 0.42,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      }

      if (cards.length) {
        gsap.from(cards, {
          opacity: 0,
          y: 18,
          scale: 0.985,
          duration: 0.45,
          stagger: 0.045,
          delay: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      }

      if (panels.length) {
        gsap.from(panels, {
          opacity: 0,
          y: 18,
          duration: 0.48,
          stagger: 0.07,
          delay: cards.length ? 0.14 : 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        })
      }
    }, scope)
  }

  function animateAuthEntrance(scope: Element | null): void {
    if (!scope || prefersReducedMotion()) return
    track(() => {
      const brand = scope.querySelector('.auth-brand')
      const card = scope.querySelector('.auth-card')
      const foot = scope.querySelector('.auth-foot')

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      if (brand) {
        tl.from(brand, { opacity: 0, y: -14, duration: 0.42, clearProps: 'transform,opacity' })
      }
      if (card) {
        tl.from(
          card,
          { opacity: 0, y: 22, scale: 0.98, duration: 0.5, clearProps: 'transform,opacity' },
          '-=0.22',
        )
      }
      if (foot) {
        tl.from(foot, { opacity: 0, y: 10, duration: 0.35, clearProps: 'transform,opacity' }, '-=0.25')
      }
    }, scope)
  }

  function animateBars(scope: Element | null, selector = '.revenue-bar'): void {
    if (!scope || prefersReducedMotion()) return
    track(() => {
      const bars = scope.querySelectorAll(selector)
      if (!bars.length) return
      gsap.from(bars, {
        scaleY: 0,
        transformOrigin: 'bottom center',
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform',
      })
    }, scope)
  }

  function animateHorizontalBars(scope: Element | null, selector = '.legend-track i'): void {
    if (!scope || prefersReducedMotion()) return
    track(() => {
      const bars = scope.querySelectorAll(selector)
      if (!bars.length) return
      gsap.from(bars, {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
      })
    }, scope)
  }

  function attachCardHover(scope: Element | null, selector = '.stat-card'): void {
    if (!scope || prefersReducedMotion()) return
    const cards = Array.from(scope.querySelectorAll<HTMLElement>(selector))
    for (const card of cards) {
      const onEnter = () => {
        gsap.to(card, {
          y: -3,
          duration: 0.22,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }
      const onLeave = () => {
        gsap.to(card, {
          y: 0,
          duration: 0.25,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }
      card.addEventListener('mouseenter', onEnter)
      card.addEventListener('mouseleave', onLeave)
      cleanups.push(() => {
        card.removeEventListener('mouseenter', onEnter)
        card.removeEventListener('mouseleave', onLeave)
      })
    }
  }

  onUnmounted(() => {
    for (const cleanup of cleanups) {
      cleanup()
    }
    cleanups.length = 0
    for (const ctx of contexts) {
      ctx.revert()
    }
    contexts.length = 0
  })

  return {
    animatePageEntrance,
    animateAuthEntrance,
    animateBars,
    animateHorizontalBars,
    attachCardHover,
  }
}
