<template>
  <div>
    <!-- Hero -->
    <section class="bg-indigo-800">
      <div class="max-w-7xl mx-auto px-4 py-10">
        <p class="font-body text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">Our Team</p>
        <h1 class="font-heading text-white text-3xl md:text-4xl font-bold">Our Attorneys</h1>
        <p class="font-body text-white/70 mt-3 max-w-2xl">Three experienced attorneys with a shared commitment to excellent client service and aggressive advocacy.</p>
      </div>
    </section>

    <!-- Attorneys -->
    <section class="py-14 bg-white">
      <div class="max-w-7xl mx-auto px-4 space-y-14">
        <div v-for="(attorney, index) in attorneys" :key="attorney.name" :id="attorney.id" class="grid md:grid-cols-3 gap-8 items-start">
          <!-- Photo / Initials -->
          <div class="md:col-span-1">
            <div class="w-full aspect-square max-w-xs mx-auto md:mx-0 bg-indigo-800 flex items-center justify-center">
              <span class="font-heading text-amber-400 text-5xl md:text-6xl font-bold">{{ attorney.initials }}</span>
            </div>
          </div>

          <!-- Bio -->
          <div class="md:col-span-2">
            <h2 class="font-heading text-indigo-800 text-2xl md:text-3xl font-bold">{{ attorney.name }}</h2>
            <p class="font-body text-amber-500 font-semibold mt-1">{{ attorney.title }}</p>

            <!-- Badges -->
            <div class="flex flex-wrap gap-2 mt-3">
              <span v-for="badge in attorney.badges" :key="badge" class="bg-gray-100 text-indigo-800 text-xs font-semibold font-body px-3 py-1">{{ badge }}</span>
            </div>

            <!-- Bio Text -->
            <div class="font-body text-gray-600 mt-4 space-y-3 leading-relaxed">
              <p v-for="(para, i) in attorney.bio" :key="i">{{ para }}</p>
            </div>

            <!-- Practice Areas -->
            <div class="mt-6">
              <h3 class="font-heading text-indigo-800 font-bold text-sm uppercase tracking-wider mb-3">Practice Focus</h3>
              <div class="flex flex-wrap gap-2">
                <NuxtLink v-for="area in attorney.areas" :key="area.slug" :to="`/practice-areas/${area.slug}`" class="border border-indigo-800/20 text-indigo-800 text-sm font-body font-semibold px-4 py-1.5 hover:bg-indigo-800 hover:text-white transition-colors">{{ area.name }}</NuxtLink>
              </div>
            </div>
          </div>

          <!-- Divider (except last) -->
          <div v-if="index < attorneys.length - 1" class="md:col-span-3 border-t border-gray-100"></div>
        </div>
      </div>
    </section>

    <!-- Staff Note -->
    <section class="py-10 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center">
          <h2 class="section-heading">Our Support Team</h2>
          <p class="section-subheading mx-auto mt-3">Behind our attorneys stands a dedicated team of legal professionals, including Judy Cada, RN, who brings unique medical expertise to our personal injury and medical malpractice cases. Our paralegals and support staff work tirelessly to ensure every client receives prompt, thorough attention.</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-indigo-800 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-white text-2xl md:text-3xl font-bold">Speak with an Attorney Today</h2>
        <p class="font-body text-white/70 mt-3">Schedule a consultation to discuss your legal needs with one of our experienced attorneys.</p>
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
  title: 'Our Attorneys | Cada Jewson & Bryant - Lincoln NE Lawyers',
  meta: [
    { name: 'description', content: 'Meet the attorneys at Cada Jewson & Bryant in Lincoln, NE. James A. Cada, Linda M. Jewson, and Robert L. Bryant bring 50+ years of combined trial experience.' },
  ],
})

const attorneys = [
  {
    name: 'James A. Cada',
    id: 'james-cada',
    initials: 'JAC',
    title: 'Founding Partner',
    badges: ['AV Preeminent Rated', 'Founding Partner', '30+ Years Experience'],
    bio: [
      'James A. Cada founded the firm in 1974 with the goal of providing Lincoln families with honest, aggressive legal representation. Over his distinguished career spanning more than four decades, Jim has established himself as one of the leading trial attorneys in Southeast Nebraska.',
      'Jim holds the AV Preeminent rating from Martindale-Hubbell, the highest mark of professional excellence attainable by an attorney. This rating reflects the confidential opinions of members of the bar and judiciary and recognizes both legal ability and ethical standards of the highest caliber.',
      'His practice focuses on personal injury and medical malpractice cases, where his meticulous preparation and courtroom presence have delivered outstanding results for his clients. Jim is known for his ability to simplify complex medical and legal issues for juries while maintaining an unwavering commitment to his clients\' interests.',
    ],
    areas: [
      { name: 'Personal Injury', slug: 'personal-injury' },
      { name: 'Car Accidents', slug: 'car-accidents' },
      { name: 'Medical Malpractice', slug: 'medical-malpractice' },
      { name: 'Truck Accidents', slug: 'truck-commercial-vehicle-accidents' },
      { name: 'Construction Accidents', slug: 'construction-accidents' },
      { name: 'Unsafe Products', slug: 'unsafe-products' },
    ],
  },
  {
    name: 'Linda M. Jewson',
    id: 'linda-jewson',
    initials: 'LMJ',
    title: 'Partner',
    badges: ['Estate Planning', 'Business Law', 'Partner'],
    bio: [
      'Linda M. Jewson brings a thoughtful, detail-oriented approach to her practice at Cada Jewson & Bryant. With extensive experience in estate planning and business law, Linda helps individuals and families protect their assets, plan for the future, and navigate complex legal transactions.',
      'Linda works closely with clients to develop comprehensive estate plans tailored to their unique circumstances. From simple wills and powers of attorney to complex trust structures and estate administration, she guides clients through every step of the process with patience and clarity.',
      'Her business law practice encompasses entity formation, contract drafting and review, commercial transactions, and general business counsel. Linda serves as trusted outside counsel to numerous Lincoln-area businesses, providing practical legal advice that supports their growth and operations.',
    ],
    areas: [
      { name: 'Estate Planning', slug: 'estate-planning' },
      { name: 'Business Law', slug: 'business-law' },
    ],
  },
  {
    name: 'Robert L. Bryant',
    id: 'robert-bryant',
    initials: 'RLB',
    title: 'Partner',
    badges: ['Collections Law', 'Creditors\' Rights', 'Partner'],
    bio: [
      'Robert L. Bryant is a seasoned litigator and collections attorney whose practice focuses on creditors\' rights and collection law. Bob represents creditors, lenders, and businesses throughout Nebraska in all aspects of the collections process, from demand letters through judgment enforcement.',
      'Bob brings a practical, results-oriented approach to collections matters. He understands that timely recovery of debts is essential to his clients\' business operations, and he works efficiently to maximize recovery while minimizing costs. His deep familiarity with Nebraska collections law and court procedures allows him to move cases forward quickly and effectively.',
      'In addition to his collections practice, Bob handles general civil litigation and business disputes. His courtroom experience and negotiation skills make him a valuable advocate for clients facing complex legal challenges.',
    ],
    areas: [
      { name: 'Creditors\' Rights & Collection Law', slug: 'creditors-rights-collection-law' },
      { name: 'Business Law', slug: 'business-law' },
    ],
  },
]
</script>
