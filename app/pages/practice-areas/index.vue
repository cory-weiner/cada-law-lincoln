<template>
  <div>
    <!-- Hero -->
    <section class="bg-indigo-800">
      <div class="max-w-7xl mx-auto px-4 py-10">
        <p class="font-body text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">Legal Services</p>
        <h1 class="font-heading text-white text-3xl md:text-4xl font-bold">Practice Areas</h1>
        <p class="font-body text-white/70 mt-3 max-w-2xl">Cada Jewson &amp; Bryant provides skilled legal representation across a broad range of practice areas to serve the diverse needs of Lincoln and Southeast Nebraska.</p>
      </div>
    </section>

    <!-- Practice Area Cards -->
    <section class="py-14 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <NuxtLink v-for="area in areas" :key="area.slug" :to="`/practice-areas/${area.slug}`" class="border border-gray-100 p-6 hover:shadow-lg hover:border-amber-400/40 transition-all duration-300 group">
            <div class="w-12 h-12 bg-indigo-800 flex items-center justify-center mb-4 group-hover:bg-amber-400 transition-colors">
              <svg class="w-6 h-6 text-amber-400 group-hover:text-indigo-900 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="area.icon"/></svg>
            </div>
            <h2 class="font-heading text-indigo-800 font-bold text-lg mb-2 group-hover:text-amber-500 transition-colors">{{ area.name }}</h2>
            <p class="font-body text-gray-500 text-sm leading-relaxed">{{ area.description }}</p>
            <span class="inline-block mt-3 text-amber-500 text-sm font-semibold group-hover:translate-x-1 transition-transform">Learn More &rarr;</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-indigo-800 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-white text-2xl md:text-3xl font-bold">Not Sure Where to Start?</h2>
        <p class="font-body text-white/70 mt-3 max-w-xl mx-auto">Contact our office for a consultation. We will listen to your situation and help you understand your legal options.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <NuxtLink to="/contact" class="btn-primary">Contact Us</NuxtLink>
          <a href="tel:4024772233" class="btn-outline">Call (402) 477-2233</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Practice Areas | Cada Jewson & Bryant - Lincoln NE Attorneys',
  meta: [
    { name: 'description', content: 'Cada Jewson & Bryant practice areas: personal injury, car accidents, truck accidents, construction accidents, unsafe products, medical malpractice, creditors\' rights, estate planning, and business law.' },
  ],
})

const areas = [
  {
    name: 'Personal Injury',
    slug: 'personal-injury',
    description: 'Aggressive representation for accident victims. We help you recover compensation for medical bills, lost wages, pain and suffering, and other damages caused by another party\'s negligence.',
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
  },
  {
    name: 'Car Accidents',
    slug: 'car-accidents',
    description: 'Experienced auto accident attorneys who understand Nebraska insurance laws and fight for maximum compensation for injuries sustained in automobile collisions.',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    name: 'Truck & Commercial Vehicle Accidents',
    slug: 'truck-commercial-vehicle-accidents',
    description: 'Complex commercial trucking accident cases involving federal regulations, multiple liable parties, and catastrophic injuries requiring thorough investigation and expert analysis.',
    icon: 'M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10 M17 16V8a1 1 0 00-1-1h-2',
  },
  {
    name: 'Construction Accidents',
    slug: 'construction-accidents',
    description: 'Representation for workers injured at construction sites due to unsafe conditions, defective equipment, or the negligence of property owners, contractors, or third parties.',
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
  },
  {
    name: 'Unsafe Products',
    slug: 'unsafe-products',
    description: 'Product liability claims against manufacturers, distributors, and retailers of defective products that cause injury. We hold corporations accountable for putting dangerous products on the market.',
    icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
  },
  {
    name: 'Medical Malpractice',
    slug: 'medical-malpractice',
    description: 'Holding medical providers accountable when their negligence causes patient harm. We have the resources and medical knowledge to take on hospitals, doctors, and insurance companies.',
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
  },
  {
    name: 'Creditors\' Rights & Collection Law',
    slug: 'creditors-rights-collection-law',
    description: 'Representing creditors and businesses in all aspects of the debt collection process, from demand letters and litigation to judgment enforcement and asset recovery.',
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    name: 'Estate Planning',
    slug: 'estate-planning',
    description: 'Comprehensive estate planning services including wills, trusts, powers of attorney, healthcare directives, and estate administration to protect your family and preserve your legacy.',
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  },
  {
    name: 'Business Law',
    slug: 'business-law',
    description: 'Full-service business legal counsel including entity formation, contract drafting and review, commercial transactions, disputes, and regulatory compliance for Lincoln-area businesses.',
    icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
]
</script>
