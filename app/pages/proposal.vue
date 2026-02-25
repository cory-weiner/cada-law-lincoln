<template>
  <div>
    <!-- Hero -->
    <section class="bg-indigo-800">
      <div class="max-w-7xl mx-auto px-4 py-10">
        <p class="font-body text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">Website Redesign</p>
        <h1 class="font-heading text-white text-3xl md:text-4xl font-bold">Performance Proposal</h1>
        <p class="font-body text-white/70 mt-3 max-w-2xl">A detailed comparison of your current website performance versus our modern rebuild, based on Google Lighthouse audits.</p>
      </div>
    </section>

    <!-- Score Overview -->
    <section class="py-14 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="section-heading">Lighthouse Score Comparison</h2>
          <p class="section-subheading mx-auto">Google Lighthouse measures website quality across four key categories. Here is how the current site compares to our rebuild.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="score in scores" :key="score.label" class="border border-gray-100 p-6 text-center">
            <p class="font-body text-gray-500 text-sm font-semibold uppercase tracking-wider mb-4">{{ score.label }}</p>
            <div class="flex items-center justify-center gap-3 mb-2">
              <div class="text-center">
                <p class="font-heading text-3xl font-bold" :class="score.oldColor">{{ score.old }}</p>
                <p class="font-body text-xs text-gray-400 mt-1">Current</p>
              </div>
              <svg class="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
              <div class="text-center">
                <p class="font-heading text-3xl font-bold text-green-600">{{ score.new }}</p>
                <p class="font-body text-xs text-gray-400 mt-1">New</p>
              </div>
            </div>
            <p class="font-body text-green-600 text-sm font-semibold">+{{ score.improvement }} points</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Web Vitals -->
    <section class="py-14 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="section-heading">Core Web Vitals</h2>
          <p class="section-subheading mx-auto">These metrics directly impact your Google search rankings and user experience. Faster sites rank higher and convert more visitors into clients.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="vital in vitals" :key="vital.label" class="bg-white border border-gray-100 p-6">
            <p class="font-body text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">{{ vital.label }}</p>
            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-body text-xs text-gray-400">Current</span>
                <span class="font-body text-lg font-bold" :class="vital.oldColor">{{ vital.old }}</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="font-body text-xs text-gray-400">New</span>
                <span class="font-body text-lg font-bold text-green-600">{{ vital.new }}</span>
              </div>
            </div>
            <p class="font-body text-gray-500 text-xs mt-3 leading-relaxed">{{ vital.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Issues Found -->
    <section class="py-14 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="section-heading">Key Issues Identified</h2>
          <p class="section-subheading mx-auto">Critical problems on the current website that our rebuild resolves.</p>
        </div>
        <div class="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div v-for="issue in issues" :key="issue.title" class="border border-gray-100 p-5">
            <div class="flex items-start gap-3">
              <div class="w-8 h-8 flex items-center justify-center shrink-0" :class="issue.severity === 'critical' ? 'bg-red-100' : 'bg-amber-100'">
                <svg class="w-4 h-4" :class="issue.severity === 'critical' ? 'text-red-600' : 'text-amber-600'" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
              </div>
              <div>
                <h3 class="font-body text-indigo-800 font-semibold text-sm">{{ issue.title }}</h3>
                <p class="font-body text-gray-500 text-xs mt-1 leading-relaxed">{{ issue.description }}</p>
                <span class="inline-block mt-2 text-xs font-semibold px-2 py-0.5" :class="issue.severity === 'critical' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'">{{ issue.severity === 'critical' ? 'Critical' : 'Warning' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Summary -->
    <section class="py-14 bg-gray-50">
      <div class="max-w-3xl mx-auto px-4 text-center">
        <h2 class="section-heading mb-4">The Bottom Line</h2>
        <p class="font-body text-gray-600 leading-relaxed">The current Cada Law website suffers from a massive Largest Contentful Paint time of 19.2 seconds, a high Cumulative Layout Shift of 0.177, missing meta descriptions, and significant accessibility gaps. Our modern rebuild eliminates all of these issues, delivering a site that loads in under a second, scores perfect 100s on Accessibility, Best Practices, and SEO, and jumps from a 56 to a 95 on Performance. This means better Google rankings, more client conversions, and a professional web presence that matches the quality of your legal services.</p>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-indigo-800 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-white text-2xl md:text-3xl font-bold">Ready to Upgrade Your Online Presence?</h2>
        <p class="font-body text-white/70 mt-3">Let us discuss how this new website can help grow your practice.</p>
        <NuxtLink to="/contact" class="btn-primary mt-6">Get in Touch</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Website Proposal | Cada Jewson & Bryant',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' },
    { name: 'description', content: 'Performance proposal for the Cada Jewson & Bryant website redesign. Lighthouse audit comparison and improvement metrics.' },
  ],
})

const scores = [
  { label: 'Performance', old: 56, new: 95, improvement: 39, oldColor: 'text-red-500' },
  { label: 'Accessibility', old: 87, new: 100, improvement: 13, oldColor: 'text-amber-500' },
  { label: 'Best Practices', old: 79, new: 100, improvement: 21, oldColor: 'text-amber-500' },
  { label: 'SEO', old: 92, new: 100, improvement: 8, oldColor: 'text-amber-500' },
]

const vitals = [
  { label: 'FCP', old: '3.2s', new: '0.4s', oldColor: 'text-amber-500', description: 'First Contentful Paint \u2014 time until the first visible content appears. Directly affects perceived load speed.' },
  { label: 'LCP', old: '19.2s', new: '0.8s', oldColor: 'text-red-600', description: 'Largest Contentful Paint \u2014 time until the main content loads. At 19.2 seconds, visitors are leaving before the page finishes loading.' },
  { label: 'CLS', old: '0.177', new: '0', oldColor: 'text-red-500', description: 'Cumulative Layout Shift \u2014 measures visual stability. A score above 0.1 means content jumps around as the page loads.' },
  { label: 'TBT', old: '50ms', new: '0ms', oldColor: 'text-amber-500', description: 'Total Blocking Time \u2014 how long the page is unresponsive to user input during loading.' },
]

const issues = [
  { title: 'Massive LCP (19.2 seconds)', description: 'The current homepage takes 19.2 seconds to render its largest content element. Google considers anything over 2.5 seconds as poor. This severely hurts search rankings.', severity: 'critical' },
  { title: 'High Cumulative Layout Shift', description: 'Page elements shift position as content loads, causing a poor visual experience. Users may accidentally click the wrong element as the page jumps around.', severity: 'critical' },
  { title: 'Missing Meta Descriptions', description: 'Multiple pages lack meta description tags, reducing click-through rates from search results and giving Google less context about page content.', severity: 'warning' },
  { title: 'Accessibility Gaps', description: 'Missing form labels, insufficient color contrast, missing alt text on images, and other accessibility issues that affect users with disabilities and reduce the Lighthouse score.', severity: 'warning' },
  { title: 'Outdated Best Practices', description: 'The site uses deprecated APIs, lacks proper HTTPS security headers, and includes outdated JavaScript libraries that impact security and performance scores.', severity: 'warning' },
  { title: 'Unoptimized Images', description: 'Images are not properly sized, compressed, or served in modern formats, contributing significantly to the slow load times and poor performance score.', severity: 'critical' },
]
</script>
