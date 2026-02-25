<template>
  <div>
    <!-- Hero -->
    <section class="bg-indigo-800">
      <div class="max-w-7xl mx-auto px-4 py-10">
        <p class="font-body text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">About Us</p>
        <h1 class="font-heading text-white text-3xl md:text-4xl font-bold">Our Firm</h1>
        <p class="font-body text-white/70 mt-3 max-w-2xl">A tradition of trusted legal service in Lincoln, Nebraska since 1974.</p>
      </div>
    </section>

    <!-- History -->
    <section class="py-14 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-10">
          <div>
            <h2 class="section-heading">Founded on Commitment</h2>
            <p class="font-body text-gray-600 mt-4 leading-relaxed">Cada Jewson &amp; Bryant was founded in 1974 by James A. Cada with a simple philosophy: provide every client with the highest quality legal representation, treat them with respect, and fight relentlessly for their rights. What started as a solo practice on K Street in downtown Lincoln has grown into one of the area&rsquo;s most respected law firms.</p>
            <p class="font-body text-gray-600 mt-3 leading-relaxed">Over the decades, Linda M. Jewson and Robert L. Bryant joined the firm, each bringing their own areas of expertise and shared commitment to client service. Together, our attorneys bring more than 50 years of combined trial experience to every case we handle.</p>
            <p class="font-body text-gray-600 mt-3 leading-relaxed">Our firm operates under the principle that every person deserves access to skilled legal counsel. Whether you are facing a personal injury claim, planning your estate, or navigating a complex business dispute, we approach your matter with the same level of dedication and attention to detail.</p>
          </div>
          <div class="space-y-6">
            <div class="bg-gray-50 border border-gray-100 p-6">
              <h3 class="font-heading text-indigo-800 font-bold text-lg mb-3">Our Values</h3>
              <ul class="space-y-3">
                <li v-for="value in values" :key="value.title" class="flex items-start gap-3">
                  <span class="w-6 h-6 bg-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                    <svg class="w-3.5 h-3.5 text-indigo-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                  </span>
                  <div>
                    <p class="font-body text-indigo-800 font-semibold text-sm">{{ value.title }}</p>
                    <p class="font-body text-gray-500 text-sm mt-0.5">{{ value.description }}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- AV Rating -->
    <section class="py-14 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-10 items-center">
          <div class="bg-indigo-800 p-8 text-center">
            <p class="font-heading text-amber-400 text-4xl font-bold">AV</p>
            <p class="font-heading text-white text-lg font-bold mt-2">Preeminent Rated</p>
            <p class="font-body text-white/60 text-sm mt-1">Martindale-Hubbell</p>
            <div class="w-16 h-0.5 bg-amber-400 mx-auto mt-4"></div>
            <p class="font-body text-white/70 text-sm mt-4 max-w-xs mx-auto">The highest possible rating for legal ability and ethical standards, based on peer review from other attorneys and judges.</p>
          </div>
          <div>
            <h2 class="section-heading">Recognized Excellence</h2>
            <p class="font-body text-gray-600 mt-4 leading-relaxed">James A. Cada has earned the AV Preeminent rating from Martindale-Hubbell, the gold standard in attorney ratings. This peer-review rating signifies that a lawyer has reached the height of professional excellence and is recognized for the highest levels of skill and integrity.</p>
            <p class="font-body text-gray-600 mt-3 leading-relaxed">This rating is not something an attorney can buy or apply for. It is earned through the confidential opinions of other lawyers and judges who have observed the attorney&rsquo;s work firsthand. Fewer than 10% of all attorneys nationwide receive this prestigious distinction.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Community -->
    <section class="py-14 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="section-heading">Rooted in Lincoln</h2>
          <p class="section-subheading mx-auto">Our attorneys don&rsquo;t just work in Lincoln &mdash; we live here, raise our families here, and care deeply about this community.</p>
        </div>
        <div class="grid sm:grid-cols-3 gap-6">
          <div v-for="item in community" :key="item.title" class="border border-gray-100 p-6">
            <div class="w-10 h-10 bg-amber-400 flex items-center justify-center mb-3">
              <svg class="w-5 h-5 text-indigo-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon"/></svg>
            </div>
            <h3 class="font-heading text-indigo-800 font-bold mb-2">{{ item.title }}</h3>
            <p class="font-body text-gray-500 text-sm leading-relaxed">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-indigo-800 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-white text-2xl md:text-3xl font-bold">Experience the Cada Law Difference</h2>
        <p class="font-body text-white/70 mt-3">Contact our office today and let us put 50+ years of experience to work for you.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <NuxtLink to="/contact" class="btn-primary">Schedule a Consultation</NuxtLink>
          <a href="tel:4024772233" class="btn-outline">Call (402) 477-2233</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Our Firm | Cada Jewson & Bryant - Lincoln NE Law Firm Since 1974',
  meta: [
    { name: 'description', content: 'Learn about Cada Jewson & Bryant, a Lincoln, Nebraska law firm founded in 1974. Over 50 years of combined trial experience in personal injury, estate planning, and business law.' },
  ],
})

const values = [
  { title: 'Client-Centered Service', description: 'Every case receives personal attention from an experienced attorney.' },
  { title: 'Integrity & Honesty', description: 'We provide straightforward legal advice you can trust.' },
  { title: 'Aggressive Advocacy', description: 'We fight tenaciously for the best possible outcome in every case.' },
  { title: 'Accessible Communication', description: 'We return calls promptly and keep you informed throughout the process.' },
  { title: 'Proven Results', description: 'Decades of successful outcomes for clients across Nebraska.' },
]

const community = [
  {
    title: 'Local Involvement',
    description: 'Our attorneys actively participate in Lincoln community organizations, charitable events, and civic initiatives that make our city a better place to live.',
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
  },
  {
    title: 'Bar Association Leadership',
    description: 'Our firm members serve in leadership positions within the Nebraska State Bar Association and Lancaster County Bar Association, contributing to the advancement of the legal profession.',
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
  },
  {
    title: 'Continuing Education',
    description: 'Our attorneys regularly attend and present at continuing legal education programs, ensuring we stay current on the latest developments in Nebraska law and trial practice.',
    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
  },
]
</script>
