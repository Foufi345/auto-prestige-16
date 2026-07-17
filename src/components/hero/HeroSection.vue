<template>
  <section class="relative h-screen bg-brand-black overflow-hidden" ref="sectionRef">

    <!-- ─── BACKGROUND PARTICLES (canvas — subtle gold dots) ─── -->
    <canvas
      ref="particleCanvas"
      class="absolute inset-0 w-full h-full pointer-events-none z-0"
    />

    <!-- ─── SPEED LINES (flash during car entry, then disappear) ─── -->
    <div ref="speedLinesRef" class="absolute inset-0 z-10 pointer-events-none opacity-0">
      <div
        v-for="i in 12" :key="i"
        class="speed-line"
        :style="speedLineStyle(i)"
      />
    </div>

    <!-- ─── GROUND REFLECTION (below car, right side) ─── -->
    <div
      ref="reflectionRef"
      class="absolute bottom-0 w-full md:w-3/5 h-32 pointer-events-none z-10 opacity-0"
      :class="$i18n.locale === 'ar' ? 'left-0' : 'right-0'"
      style="
        background: linear-gradient(to top,
          rgba(200, 168, 98, 0.08) 0%,
          rgba(201, 168, 76, 0.04) 40%,
          transparent 100%
        );
        filter: blur(8px);
      "
    />

    <!-- ─── DESKTOP GRADIENT OVERLAY (text readable) ─── -->
    <div
      class="absolute inset-0 z-20 pointer-events-none hidden md:block"
      :style="`
        background: linear-gradient(
          to ${$i18n.locale === 'ar' ? 'left' : 'right'},
          rgba(10,10,10,1)    0%,
          rgba(10,10,10,0.92) 30%,
          rgba(10,10,10,0.55) 58%,
          rgba(10,10,10,0.1)  80%,
          rgba(10,10,10,0)    100%
        );
      `"
    />

    <!-- ─── MOBILE GRADIENT OVERLAY (Always bright on front of car) ─── -->
    <div
      class="absolute inset-0 z-20 pointer-events-none md:hidden"
      style="
        background: linear-gradient(
          to left,
          rgba(10,10,10,1)    0%,
          rgba(10,10,10,0.92) 30%,
          rgba(10,10,10,0.55) 58%,
          rgba(10,10,10,0.1)  80%,
          rgba(10,10,10,0)    100%
        );
      "
    />

    <!-- ─── THE AUDI RS6 CAR ─── -->
    <div
      ref="carWrapRef"
      class="absolute z-15 pointer-events-none car-wrap"
    >
      <!-- Glow halo behind car -->
      <div ref="glowRef" class="car-glow" />

      <!-- The PNG car image -->
      <img
        ref="carRef"
        src="/audi-rs6-hero.svg"
        alt="Audi RS6 — Auto Prestige"
        class="car-image select-none"
        draggable="false"
      />
    </div>

    <!-- ─── HERO TEXT CONTENT ─── -->
    <div class="relative z-30 flex flex-col justify-center h-full px-4 md:px-8 lg:px-16 pt-24 md:pt-20 lg:pt-30">
      <div class="w-full max-w-none md:max-w-xl ltr:mr-auto rtl:ml-auto text-center md:ltr:text-left md:rtl:text-right">

        <!-- Tag line -->
        <p
          ref="tagRef"
          class="font-sans text-brand-gold text-xs md:text-sm uppercase tracking-widest mb-4 opacity-0"
        >
          {{ $t('hero.tagline') }}
        </p>

        <!-- Heading -->
        <h1
          ref="headRef"
          class="font-serif text-white leading-tight mb-6 opacity-0"
          style="font-size: clamp(2.4rem, 6vw, 5rem);"
        >
          {{ $t('hero.heading1') }}<br/>
          <span class="text-brand-silver">{{ $t('hero.heading2') }}</span><br/>
          {{ $t('hero.heading3') }}
        </h1>

        <!-- Subtitle -->
        <p
          ref="subRef"
          class="font-sans text-gray-400 text-base md:text-lg mb-10 opacity-0"
        >
          {{ $t('hero.subtitle') }}
        </p>

        <!-- Buttons -->
        <div ref="btnsRef" class="flex flex-col sm:flex-row gap-4 opacity-0">
          <!-- Primary: silver fill → gold shimmer on hover -->
          <RouterLink
            to="/inventaire"
            class="hero-btn hero-btn--primary font-sans font-medium text-sm md:text-base px-8 py-4 text-center"
          >
            {{ $t('hero.view_cars') }}
          </RouterLink>
          <!-- Secondary: gold outline → fills gold on hover -->
          <RouterLink
            to="/vendre"
            class="hero-btn hero-btn--outline font-sans font-medium text-sm md:text-base px-8 py-4 text-center"
          >
            {{ $t('hero.sell_car') }}
          </RouterLink>
        </div>

      </div>
    </div>

    <!-- ─── SCROLL INDICATOR ─── -->
    <div
      ref="scrollRef"
      class="absolute bottom-2 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30 opacity-0"
    >
      <span class="font-sans text-gray-600 text-[10px] md:text-xs tracking-widest">{{ $t('hero.scroll') }}</span>
      <div class="w-px h-8 md:h-14 bg-gradient-to-b from-brand-gold to-transparent animate-pulse" />
    </div>

  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import gsap from 'gsap'

// ─── Template refs ──────────────────────────────────────────────────────────
const sectionRef     = ref(null)
const particleCanvas = ref(null)
const speedLinesRef  = ref(null)
const reflectionRef  = ref(null)
const carWrapRef     = ref(null)
const carRef         = ref(null)
const glowRef        = ref(null)
const tagRef         = ref(null)
const headRef        = ref(null)
const subRef         = ref(null)
const btnsRef        = ref(null)
const scrollRef      = ref(null)

// ─── Particle system ────────────────────────────────────────────────────────
let particleCtx  = null
let particles    = []
let animFrameId  = null

function initParticles() {
  const canvas = particleCanvas.value
  if (!canvas) return
  const W = canvas.width  = window.innerWidth
  const H = canvas.height = window.innerHeight
  particleCtx = canvas.getContext('2d')

  particles = Array.from({ length: 80 }, () => ({
    x:    Math.random() * W,
    y:    Math.random() * H,
    r:    Math.random() * 1.5 + 0.3,
    dx:   (Math.random() - 0.5) * 0.3,
    dy:   (Math.random() - 0.5) * 0.3,
    alpha: Math.random() * 0.5 + 0.1,
  }))

  function drawParticles() {
    particleCtx.clearRect(0, 0, W, H)
    particles.forEach(p => {
      p.x += p.dx
      p.y += p.dy
      if (p.x < 0) p.x = W
      if (p.x > W) p.x = 0
      if (p.y < 0) p.y = H
      if (p.y > H) p.y = 0
      particleCtx.beginPath()
      particleCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      particleCtx.fillStyle = `rgba(201, 168, 76, ${p.alpha})`
      particleCtx.fill()
    })
    animFrameId = requestAnimationFrame(drawParticles)
  }
  drawParticles()
}

// ─── Speed line style (random horizontal lines) ─────────────────────────────
function speedLineStyle(i) {
  const top    = 10 + (i / 12) * 80
  const width  = 15 + Math.random() * 35
  const opacity = 0.04 + (i % 3) * 0.03
  return {
    position: 'absolute',
    top:      `${top}%`,
    right:    '0',
    width:    `${width}%`,
    height:   '1px',
    background: `linear-gradient(to left, rgba(255,255,255,${opacity}), transparent)`,
  }
}

// ─── Car positioning: responsive ────────────────────────────────────────────
function getCarStyles() {
  const vw = window.innerWidth

  if (vw < 768) {
    // Mobile: car behind text, centered
    return {
      top:       '50%',
      bottom:    'auto',
      insetInlineStart: '0',
      insetInlineEnd:   '0',
      margin:    '0 auto',
      width:     '90vw',
      maxWidth:  '420px',
    }
  } else if (vw < 1024) {
    // Tablet: vertically centered
    return {
      top:       '50%',
      bottom:    'auto',
      insetInlineStart: 'auto',
      insetInlineEnd:   '-5%',
      margin:    '0',
      width:     '60vw',
    }
  } else {
    // Desktop: vertically centered
    return {
      top:       '55%',
      bottom:    'auto',
      insetInlineStart: 'auto',
      insetInlineEnd:   '1%',
      margin:    '0',
      width:     '50vw',
      maxWidth:  '800px',
    }
  }
}

// ─── Master animation timeline ───────────────────────────────────────────────
onMounted(() => {
  // Start particle system
  initParticles()

  // Apply car positioning
  const carStyles = getCarStyles()
  const wrap = carWrapRef.value
  Object.assign(wrap.style, carStyles)

  const isMobile = window.innerWidth < 768
  const isRtl = document.documentElement.dir === 'rtl'

  // Set initial states
  gsap.set(carWrapRef.value, {
    x:        isMobile ? 0     : (isRtl ? '-110vw' : '110vw'),
    y:        0,
    yPercent: -50,
    opacity:  0,
    scale:    isMobile ? 0.92  : 1.04,
  })

  gsap.set(glowRef.value,        { opacity: 0, scale: 0.6 })
  gsap.set(reflectionRef.value,  { opacity: 0, scaleX: 0.3, transformOrigin: 'right center' })
  gsap.set(speedLinesRef.value,  { opacity: 0 })

  gsap.set([tagRef.value, headRef.value, subRef.value, btnsRef.value, scrollRef.value], {
    opacity: 0,
    y:       24,
  })

  // ── Master timeline ──────────────────────────────────────────────────────
  const tl = gsap.timeline({ delay: 0.3 })

  // 1. Speed lines flash in (gives feeling of speed before car appears)
  tl.to(speedLinesRef.value, {
    opacity: 1,
    duration: 0.15,
    ease: 'power2.out',
  })

  // 2. Car slides in from right — main cinematic move
  tl.to(carWrapRef.value, {
    x:        0,
    y:        0,
    opacity:  1,
    scale:    1,
    duration: isMobile ? 1.8 : 2.2,
    ease:     'power4.out',
  }, '<0.05')

  // 3. Glow appears as car arrives
  tl.to(glowRef.value, {
    opacity:  0.7,
    scale:    1,
    duration: 1.2,
    ease:     'power2.out',
  }, '-=1.4')

  // 4. Speed lines fade out as car settles
  tl.to(speedLinesRef.value, {
    opacity:  0,
    duration: 0.6,
    ease:     'power2.in',
  }, '-=1.5')

  // 5. Ground reflection expands
  tl.to(reflectionRef.value, {
    opacity:  1,
    scaleX:   1,
    duration: 1.4,
    ease:     'power2.out',
  }, '-=1.2')

  // 6. Text animates in — staggered left side
  tl.to(tagRef.value, {
    opacity:  1,
    y:        0,
    duration: 0.8,
    ease:     'power2.out',
  }, '-=1.4')

  tl.to(headRef.value, {
    opacity:  1,
    y:        0,
    duration: 1.0,
    ease:     'power2.out',
  }, '-=0.7')

  tl.to(subRef.value, {
    opacity:  1,
    y:        0,
    duration: 0.8,
    ease:     'power2.out',
  }, '-=0.7')

  tl.to(btnsRef.value, {
    opacity:  1,
    y:        0,
    duration: 0.8,
    ease:     'power2.out',
  }, '-=0.6')

  tl.to(scrollRef.value, {
    opacity:  1,
    y:        0,
    duration: 0.7,
    ease:     'power2.out',
  }, '-=0.5')

  // ── After timeline: continuous idle animations ──────────────────────────

  // Car breathing float — slow infinite vertical oscillation
  tl.add(() => {
    gsap.to(carWrapRef.value, {
      y:        '-18px',
      duration: 4.0,
      ease:     'sine.inOut',
      yoyo:     true,
      repeat:   -1,
    })

    // Glow pulse — in sync with float
    gsap.to(glowRef.value, {
      opacity:  0.45,
      scale:    0.88,
      duration: 4.0,
      ease:     'sine.inOut',
      yoyo:     true,
      repeat:   -1,
    })

    // Headlight shimmer — subtle brightness flicker
    gsap.to(carRef.value, {
      filter:   'brightness(1.06) drop-shadow(0 0 22px rgba(201,168,76,0.18))',
      duration: 2.5,
      ease:     'sine.inOut',
      yoyo:     true,
      repeat:   -1,
    })
  })

  // Handle window resize
  const handleResize = () => {
    const canvas = particleCanvas.value
    if (canvas) {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    const newStyles = getCarStyles()
    Object.assign(carWrapRef.value.style, newStyles)
    
    gsap.set(carWrapRef.value, { yPercent: -50 })
  }
  window.addEventListener('resize', handleResize)

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    cancelAnimationFrame(animFrameId)
    gsap.killTweensOf([
      carWrapRef.value,
      glowRef.value,
      carRef.value,
      speedLinesRef.value,
      reflectionRef.value,
    ])
  })
})
</script>

<style scoped>
/* ─── HERO BUTTONS ───────────────────────────────────────────────────────── */

/* Shared base */
.hero-btn {
  position: relative;
  display: inline-block;
  overflow: hidden;
  cursor: pointer;
  letter-spacing: 0.02em;
  /* Lift + scale on hover */
  transition:
    transform        0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow       0.35s ease,
    color            0.30s ease,
    background-color 0.30s ease,
    border-color     0.30s ease;
  will-change: transform, box-shadow;
}

/* Shimmer pseudo-element — shared by both buttons */
.hero-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  /* angled shimmer stripe */
  background: linear-gradient(
    110deg,
    transparent       25%,
    rgba(255,255,255,0.22) 50%,
    transparent       75%
  );
  transform: translateX(-120%);
  transition: transform 0.55s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
  z-index: 1;
}
.hero-btn:hover::before {
  transform: translateX(120%);
}

/* Text sits above the shimmer layer */
.hero-btn > * {
  position: relative;
  z-index: 2;
}

/* Lift on hover */
.hero-btn:hover {
  transform: translateY(-3px) scale(1.03);
}
.hero-btn:active {
  transform: translateY(0px) scale(0.98);
  transition-duration: 0.1s;
}

/* ── PRIMARY button (silver fill) ───────────────── */
.hero-btn--primary {
  background-color: #E2E8F0; /* brand-silver */
  color: #0A0A0A;            /* brand-black  */
  border: none;
}
.hero-btn--primary:hover {
  background-color: #CBD5E1; /* slightly deeper silver on hover */
  color: #0A0A0A;
  box-shadow:
    0 8px 24px rgba(203, 213, 225, 0.35),
    0 2px  8px rgba(203, 213, 225, 0.20);
}

/* ── OUTLINE button (gold border) ───────────────── */
.hero-btn--outline {
  background-color: transparent;
  color: #C8A862;            /* brand-gold */
  border: 1.5px solid #C8A862;
}
.hero-btn--outline:hover {
  background-color: #C8A862;
  color: #0A0A0A;
  border-color: #C8A862;
  box-shadow:
    0 8px 24px rgba(200, 168, 98, 0.45),
    0 0  0 1px rgba(200, 168, 98, 0.30);
}

/* Car wrapper — position set dynamically in JS */
.car-wrap {
  will-change: transform, opacity;
  transform-style: preserve-3d;
}

/* The PNG car image */
.car-image {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  /* Initial drop shadow — subtle depth */
  filter: drop-shadow(0 30px 60px rgba(0, 0, 0, 0.7))
          drop-shadow(0 0 40px rgba(200, 168, 98, 0.12))
          brightness(1.02);
  will-change: filter, transform;
}

/* Gold/red glow halo behind the car */
.car-glow {
  position: absolute;
  inset: -10%;
  border-radius: 50%;
  background: radial-gradient(
    ellipse at 55% 70%,
    rgba(192,  22,  42, 0.14) 0%,
    rgba(201, 168,  76, 0.08) 35%,
    transparent 70%
  );
  filter: blur(40px);
  will-change: opacity, transform;
  pointer-events: none;
  transform-origin: center center;
}

/* Speed lines container */
.speed-line {
  will-change: opacity;
}

/* Make z-index work on absolute children */
section {
  isolation: isolate;
}

/* ─── MOBILE ADJUSTMENTS ─────────────────────────────── */
@media (max-width: 767px) {
  .car-image {
    filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.8))
            brightness(1.02);
  }

  .car-glow {
    background: radial-gradient(
      ellipse at 50% 60%,
      rgba(200, 168, 98, 0.18) 0%,
      rgba(201, 168, 76, 0.10) 40%,
      transparent 70%
    );
  }
}

/* ─── TABLET ADJUSTMENTS ─────────────────────────────── */
@media (min-width: 768px) and (max-width: 1023px) {
  .car-image {
    filter: drop-shadow(0 25px 50px rgba(0, 0, 0, 0.75))
            drop-shadow(0 0 30px rgba(200, 168, 98, 0.10))
            brightness(1.02);
  }
}
</style>
