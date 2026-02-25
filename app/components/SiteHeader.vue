<template>
  <header class="relative z-50">
    <!-- Top Bar -->
    <div class="bg-indigo-900 text-white/80 text-xs font-body">
      <div class="max-w-7xl mx-auto px-4 flex items-center justify-between py-2">
        <span class="hidden sm:inline">1024 K Street, Lincoln, NE 68508</span>
        <div class="flex items-center gap-4">
          <a href="tel:4024772233" class="hover:text-amber-400 transition-colors">(402) 477-2233</a>
          <span class="hidden sm:inline text-white/40">|</span>
          <a href="tel:8885462232" class="hidden sm:inline hover:text-amber-400 transition-colors">Toll Free: 888-546-2232</a>
        </div>
      </div>
    </div>

    <!-- Main Nav -->
    <nav class="bg-indigo-800 shadow-md">
      <div class="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <!-- Brand -->
        <NuxtLink to="/" class="flex items-center gap-2 shrink-0">
          <span class="font-heading text-amber-400 text-lg md:text-xl font-bold tracking-wide">Cada Law</span>
        </NuxtLink>

        <!-- Desktop Nav -->
        <ul class="hidden lg:flex items-center gap-1 font-body text-sm font-semibold text-white/90">
          <li>
            <NuxtLink to="/our-firm" class="px-3 py-2 hover:text-amber-400 transition-colors">Our Firm</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/attorneys" class="px-3 py-2 hover:text-amber-400 transition-colors">Attorneys</NuxtLink>
          </li>
          <!-- Practice Areas Dropdown -->
          <li class="relative group">
            <NuxtLink to="/practice-areas" class="px-3 py-2 hover:text-amber-400 transition-colors inline-flex items-center gap-1">
              Practice Areas
              <svg class="w-3 h-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
            </NuxtLink>
            <ul class="absolute left-0 top-full mt-0 w-64 bg-white shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <li v-for="area in practiceAreas" :key="area.slug">
                <NuxtLink :to="`/practice-areas/${area.slug}`" class="block px-4 py-2.5 text-gray-700 text-sm hover:bg-indigo-800 hover:text-white transition-colors">{{ area.name }}</NuxtLink>
              </li>
            </ul>
          </li>
          <!-- Resources Dropdown -->
          <li class="relative group">
            <button class="px-3 py-2 hover:text-amber-400 transition-colors inline-flex items-center gap-1">
              Resources
              <svg class="w-3 h-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <ul class="absolute left-0 top-full mt-0 w-56 bg-white shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <li><NuxtLink to="/faq" class="block px-4 py-2.5 text-gray-700 text-sm hover:bg-indigo-800 hover:text-white transition-colors">FAQ</NuxtLink></li>
            </ul>
          </li>
          <li>
            <NuxtLink to="/contact" class="btn-primary ml-2">Contact Us</NuxtLink>
          </li>
        </ul>

        <!-- Mobile Hamburger -->
        <button class="lg:hidden text-white p-2" aria-label="Open menu" @click="mobileOpen = !mobileOpen">
          <svg v-if="!mobileOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div v-if="mobileOpen" class="lg:hidden bg-indigo-900 border-t border-white/10">
        <ul class="font-body text-sm font-semibold text-white/90 px-4 py-3 space-y-1">
          <li><NuxtLink to="/our-firm" class="block py-2 hover:text-amber-400" @click="mobileOpen = false">Our Firm</NuxtLink></li>
          <li><NuxtLink to="/attorneys" class="block py-2 hover:text-amber-400" @click="mobileOpen = false">Attorneys</NuxtLink></li>
          <li>
            <button class="w-full text-left py-2 hover:text-amber-400 flex items-center justify-between" @click="mobilePA = !mobilePA">
              Practice Areas
              <svg class="w-3 h-3 transition-transform" :class="{ 'rotate-180': mobilePA }" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <ul v-if="mobilePA" class="pl-4 space-y-1 pb-1">
              <li v-for="area in practiceAreas" :key="area.slug">
                <NuxtLink :to="`/practice-areas/${area.slug}`" class="block py-1.5 text-white/70 hover:text-amber-400 text-sm" @click="mobileOpen = false">{{ area.name }}</NuxtLink>
              </li>
            </ul>
          </li>
          <li><NuxtLink to="/faq" class="block py-2 hover:text-amber-400" @click="mobileOpen = false">FAQ</NuxtLink></li>
          <li><NuxtLink to="/contact" class="block py-2 hover:text-amber-400" @click="mobileOpen = false">Contact Us</NuxtLink></li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
const mobileOpen = ref(false)
const mobilePA = ref(false)

const practiceAreas = [
  { name: 'Personal Injury', slug: 'personal-injury' },
  { name: 'Car Accidents', slug: 'car-accidents' },
  { name: 'Truck & Commercial Vehicle Accidents', slug: 'truck-commercial-vehicle-accidents' },
  { name: 'Construction Accidents', slug: 'construction-accidents' },
  { name: 'Unsafe Products', slug: 'unsafe-products' },
  { name: 'Medical Malpractice', slug: 'medical-malpractice' },
  { name: 'Creditors\' Rights & Collection Law', slug: 'creditors-rights-collection-law' },
  { name: 'Estate Planning', slug: 'estate-planning' },
  { name: 'Business Law', slug: 'business-law' },
]
</script>
