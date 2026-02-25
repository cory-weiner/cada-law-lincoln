<template>
  <footer class="bg-indigo-900 text-white/80 font-body">
    <div class="max-w-7xl mx-auto px-4 py-12">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Brand Column -->
        <div>
          <NuxtLink to="/" class="font-heading text-amber-400 text-xl font-bold tracking-wide">Cada Law</NuxtLink>
          <p class="text-sm mt-3 leading-relaxed">Cada Jewson &amp; Bryant has served Lincoln and Southeast Nebraska since 1974. Over 50 years of trusted legal representation.</p>
          <p class="text-xs text-white/50 mt-3">Established 1974</p>
        </div>

        <!-- Practice Areas -->
        <div>
          <h3 class="font-heading text-amber-400 text-sm font-semibold tracking-wider uppercase mb-4">Practice Areas</h3>
          <ul class="space-y-2 text-sm">
            <li v-for="area in practiceAreas" :key="area.slug">
              <NuxtLink :to="`/practice-areas/${area.slug}`" class="hover:text-amber-400 transition-colors">{{ area.name }}</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Attorney Links -->
        <div>
          <h3 class="font-heading text-amber-400 text-sm font-semibold tracking-wider uppercase mb-4">Our Attorneys</h3>
          <ul class="space-y-2 text-sm">
            <li><NuxtLink to="/attorneys" class="hover:text-amber-400 transition-colors">James A. Cada</NuxtLink></li>
            <li><NuxtLink to="/attorneys" class="hover:text-amber-400 transition-colors">Linda M. Jewson</NuxtLink></li>
            <li><NuxtLink to="/attorneys" class="hover:text-amber-400 transition-colors">Robert L. Bryant</NuxtLink></li>
          </ul>
          <h3 class="font-heading text-amber-400 text-sm font-semibold tracking-wider uppercase mt-6 mb-4">Quick Links</h3>
          <ul class="space-y-2 text-sm">
            <li><NuxtLink to="/our-firm" class="hover:text-amber-400 transition-colors">Our Firm</NuxtLink></li>
            <li><NuxtLink to="/faq" class="hover:text-amber-400 transition-colors">FAQ</NuxtLink></li>
            <li><NuxtLink to="/contact" class="hover:text-amber-400 transition-colors">Contact</NuxtLink></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="font-heading text-amber-400 text-sm font-semibold tracking-wider uppercase mb-4">Contact Us</h3>
          <address class="not-italic text-sm space-y-2">
            <p>1024 K Street<br>Lincoln, NE 68508</p>
            <p>
              <a href="tel:4024772233" class="hover:text-amber-400 transition-colors">(402) 477-2233</a>
            </p>
            <p>
              Toll Free: <a href="tel:8885462232" class="hover:text-amber-400 transition-colors">888-546-2232</a>
            </p>
            <p>Fax: 402-477-2286</p>
          </address>
        </div>
      </div>

      <!-- Disclaimer & Bottom Bar -->
      <div class="border-t border-white/10 mt-10 pt-6 text-xs text-white/50">
        <p class="leading-relaxed">The information on this website is for general informational purposes only. Nothing on this site should be taken as legal advice for any individual case or situation. This information is not intended to create, and receipt or viewing does not constitute, an attorney-client relationship.</p>
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-4 gap-2">
          <p>&copy; {{ new Date().getFullYear() }} Cada Jewson &amp; Bryant. All rights reserved.</p>
          <NuxtLink to="/privacy-policy" class="hover:text-amber-400 transition-colors">Privacy Policy</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const practiceAreas = [
  { name: 'Personal Injury', slug: 'personal-injury' },
  { name: 'Car Accidents', slug: 'car-accidents' },
  { name: 'Truck & Commercial Vehicles', slug: 'truck-commercial-vehicle-accidents' },
  { name: 'Construction Accidents', slug: 'construction-accidents' },
  { name: 'Unsafe Products', slug: 'unsafe-products' },
  { name: 'Medical Malpractice', slug: 'medical-malpractice' },
  { name: 'Creditors\' Rights', slug: 'creditors-rights-collection-law' },
  { name: 'Estate Planning', slug: 'estate-planning' },
  { name: 'Business Law', slug: 'business-law' },
]
</script>
