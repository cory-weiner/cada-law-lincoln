<template>
  <div>
    <!-- Hero -->
    <section class="bg-indigo-800 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-indigo-900/60 to-indigo-800/40"></div>
      <div class="relative max-w-7xl mx-auto px-4 py-10 md:py-12">
        <div class="max-w-3xl">
          <p class="font-body text-amber-400 text-sm font-semibold tracking-widest uppercase mb-3">Lincoln, Nebraska Attorneys</p>
          <h1 class="font-heading text-white text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">At Cada Law, We Care About Your Future</h1>
          <p class="font-body text-white/80 mt-4 text-lg max-w-2xl leading-relaxed">For over 50 years, Cada Jewson &amp; Bryant has provided dedicated legal representation to individuals, families, and businesses throughout Lincoln and Southeast Nebraska.</p>
          <div class="flex flex-wrap gap-3 mt-6">
            <NuxtLink to="/contact" class="btn-primary">Free Consultation</NuxtLink>
            <NuxtLink to="/practice-areas" class="btn-outline">Our Practice Areas</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="bg-indigo-900">
      <div class="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div v-for="stat in stats" :key="stat.label">
          <p class="font-heading text-amber-400 text-2xl md:text-3xl font-bold">{{ stat.value }}</p>
          <p class="font-body text-white/70 text-sm mt-1">{{ stat.label }}</p>
        </div>
      </div>
    </section>

    <!-- About Teaser -->
    <section class="py-14 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 class="section-heading">Trusted Legal Counsel Since 1974</h2>
            <p class="section-subheading mt-3">Founded by James A. Cada, our firm has built a reputation for vigorous advocacy and compassionate client service. We treat every client like family, guiding you through the legal process with honesty, integrity, and commitment.</p>
            <p class="font-body text-gray-500 mt-3">Our attorneys bring over 50 years of combined trial experience across personal injury, estate planning, business law, and more. James Cada holds the prestigious AV Preeminent rating from Martindale-Hubbell, the highest mark of professional excellence.</p>
            <NuxtLink to="/our-firm" class="btn-primary mt-6">About Our Firm</NuxtLink>
          </div>
          <div class="bg-gray-50 border border-gray-100 p-8">
            <div class="flex items-center gap-4 mb-5">
              <div class="w-14 h-14 bg-amber-400 flex items-center justify-center">
                <svg class="w-7 h-7 text-indigo-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
              </div>
              <div>
                <p class="font-heading text-indigo-800 font-bold text-lg">AV Preeminent Rated</p>
                <p class="font-body text-gray-500 text-sm">Martindale-Hubbell</p>
              </div>
            </div>
            <p class="font-body text-gray-600 text-sm leading-relaxed">The AV Preeminent rating is the highest possible rating in both legal ability and ethical standards. James A. Cada earned this distinction through decades of exceptional legal practice and peer recognition.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Practice Areas -->
    <section class="py-14 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="section-heading">How We Can Help</h2>
          <p class="section-subheading mx-auto">Our attorneys handle a wide range of legal matters, from personal injury and medical malpractice to estate planning and business law.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <NuxtLink v-for="area in featuredAreas" :key="area.slug" :to="`/practice-areas/${area.slug}`" class="bg-white border border-gray-100 p-6 hover:shadow-lg hover:border-amber-400/40 transition-all duration-300 group">
            <div class="w-12 h-12 bg-indigo-800 flex items-center justify-center mb-4 group-hover:bg-amber-400 transition-colors">
              <svg class="w-6 h-6 text-amber-400 group-hover:text-indigo-900 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="area.icon"/></svg>
            </div>
            <h3 class="font-heading text-indigo-800 font-bold text-lg mb-2">{{ area.name }}</h3>
            <p class="font-body text-gray-500 text-sm leading-relaxed">{{ area.description }}</p>
            <span class="inline-block mt-3 text-amber-500 text-sm font-semibold group-hover:translate-x-1 transition-transform">Learn More &rarr;</span>
          </NuxtLink>
        </div>
        <div class="text-center mt-8">
          <NuxtLink to="/practice-areas" class="btn-outline">View All Practice Areas</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Attorneys Snippet -->
    <section class="py-14 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="section-heading">Meet Our Attorneys</h2>
          <p class="section-subheading mx-auto">Experienced trial lawyers dedicated to protecting your rights and securing the best possible outcome for your case.</p>
        </div>
        <div class="grid sm:grid-cols-3 gap-6">
          <div v-for="attorney in attorneys" :key="attorney.name" class="text-center">
            <div class="w-24 h-24 mx-auto bg-indigo-800 flex items-center justify-center mb-4">
              <span class="font-heading text-amber-400 text-2xl font-bold">{{ attorney.initials }}</span>
            </div>
            <h3 class="font-heading text-indigo-800 font-bold text-lg">{{ attorney.name }}</h3>
            <p class="font-body text-amber-500 text-sm font-semibold mt-1">{{ attorney.title }}</p>
            <p class="font-body text-gray-500 text-sm mt-2">{{ attorney.focus }}</p>
          </div>
        </div>
        <div class="text-center mt-8">
          <NuxtLink to="/attorneys" class="btn-primary">Attorney Profiles</NuxtLink>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-indigo-800 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-white text-2xl md:text-3xl font-bold">Ready to Discuss Your Legal Matter?</h2>
        <p class="font-body text-white/70 mt-3 max-w-xl mx-auto">Contact Cada Jewson &amp; Bryant today for a consultation. We are here to listen, advise, and fight for you.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <NuxtLink to="/contact" class="btn-primary">Get in Touch</NuxtLink>
          <a href="tel:4024772233" class="btn-outline">Call (402) 477-2233</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Cada Jewson & Bryant | Lincoln NE Personal Injury & Estate Planning Attorneys',
  meta: [
    { name: 'description', content: 'Cada Jewson & Bryant — Lincoln, Nebraska personal injury lawyers and estate planning attorneys. Over 50 years of combined trial experience. Call (402) 477-2233.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LegalService',
        name: 'Cada Jewson & Bryant',
        alternateName: 'Cada Law',
        url: 'https://cada-law-lincoln.netlify.app',
        telephone: '+14024772233',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '1024 K Street',
          addressLocality: 'Lincoln',
          addressRegion: 'NE',
          postalCode: '68508',
          addressCountry: 'US',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 40.8136,
          longitude: -96.7026,
        },
        foundingDate: '1974',
        description: 'Cada Jewson & Bryant provides personal injury, estate planning, business law, and medical malpractice legal services in Lincoln, Nebraska. Over 50 years of combined trial experience.',
        areaServed: {
          '@type': 'State',
          name: 'Nebraska',
        },
        priceRange: '$$',
      }),
    },
  ],
})

const stats = [
  { value: '50+', label: 'Years Combined Experience' },
  { value: '1974', label: 'Year Founded' },
  { value: '3', label: 'Dedicated Attorneys' },
  { value: '9', label: 'Practice Areas' },
]

const featuredAreas = [
  {
    name: 'Personal Injury',
    slug: 'personal-injury',
    description: 'Aggressive representation for accident victims suffering injuries due to the negligence of others. We fight for maximum compensation.',
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
  },
  {
    name: 'Estate Planning',
    slug: 'estate-planning',
    description: 'Protect your family and assets with comprehensive wills, trusts, powers of attorney, and estate administration services.',
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  },
  {
    name: 'Business Law',
    slug: 'business-law',
    description: 'Comprehensive counsel for businesses of all sizes, including formation, contracts, commercial litigation, and regulatory compliance.',
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
  },
]

const attorneys = [
  { name: 'James A. Cada', initials: 'JAC', title: 'Founding Partner', focus: 'Personal Injury, Medical Malpractice' },
  { name: 'Linda M. Jewson', initials: 'LMJ', title: 'Partner', focus: 'Estate Planning, Business Law' },
  { name: 'Robert L. Bryant', initials: 'RLB', title: 'Partner', focus: 'Creditors\' Rights, Collections' },
]
</script>
