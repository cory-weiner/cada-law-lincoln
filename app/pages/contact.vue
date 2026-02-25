<template>
  <div>
    <!-- Hero -->
    <section class="bg-indigo-800">
      <div class="max-w-7xl mx-auto px-4 py-10">
        <p class="font-body text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">Get in Touch</p>
        <h1 class="font-heading text-white text-3xl md:text-4xl font-bold">Contact Us</h1>
        <p class="font-body text-white/70 mt-3 max-w-2xl">Reach out to Cada Jewson &amp; Bryant today. We are here to answer your questions and help you understand your legal options.</p>
      </div>
    </section>

    <!-- Contact Content -->
    <section class="py-14 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-5 gap-10">
          <!-- Form -->
          <div class="lg:col-span-3">
            <h2 class="section-heading mb-6">Send Us a Message</h2>

            <!-- Disclaimer -->
            <div class="bg-amber-400/10 border border-amber-400/30 p-4 mb-6">
              <p class="font-body text-gray-700 text-sm leading-relaxed"><strong>Important:</strong> Submitting this form does not create an attorney-client relationship. Please do not include any confidential or sensitive information in this form. An attorney-client relationship is not established until a written fee agreement has been signed by both the client and an attorney of the firm.</p>
            </div>

            <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" @submit.prevent="handleSubmit">
              <input type="hidden" name="form-name" value="contact">
              <p class="hidden"><label>Don&rsquo;t fill this out: <input name="bot-field"></label></p>

              <div class="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label for="name" class="block font-body text-sm font-semibold text-gray-700 mb-1">Full Name <span class="text-red-500">*</span></label>
                  <input id="name" type="text" name="name" required class="w-full border border-gray-200 px-4 py-2.5 font-body text-sm focus:outline-none focus:border-indigo-800 transition-colors">
                </div>
                <div>
                  <label for="phone" class="block font-body text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                  <input id="phone" type="tel" name="phone" class="w-full border border-gray-200 px-4 py-2.5 font-body text-sm focus:outline-none focus:border-indigo-800 transition-colors">
                </div>
              </div>

              <div class="mb-4">
                <label for="email" class="block font-body text-sm font-semibold text-gray-700 mb-1">Email Address <span class="text-red-500">*</span></label>
                <input id="email" type="email" name="email" required class="w-full border border-gray-200 px-4 py-2.5 font-body text-sm focus:outline-none focus:border-indigo-800 transition-colors">
              </div>

              <div class="mb-4">
                <label for="how-found" class="block font-body text-sm font-semibold text-gray-700 mb-1">How Did You Find Us?</label>
                <select id="how-found" name="how-found" class="w-full border border-gray-200 px-4 py-2.5 font-body text-sm focus:outline-none focus:border-indigo-800 transition-colors bg-white">
                  <option value="">Please select...</option>
                  <option value="search-engine">Search Engine (Google, Bing, etc.)</option>
                  <option value="referral">Referral from Friend/Family</option>
                  <option value="attorney-referral">Attorney Referral</option>
                  <option value="social-media">Social Media</option>
                  <option value="directory">Online Directory</option>
                  <option value="drove-by">Drove By Office</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div class="mb-4">
                <label for="message" class="block font-body text-sm font-semibold text-gray-700 mb-1">Message <span class="text-red-500">*</span></label>
                <textarea id="message" name="message" rows="5" required class="w-full border border-gray-200 px-4 py-2.5 font-body text-sm focus:outline-none focus:border-indigo-800 transition-colors resize-y" placeholder="Briefly describe your legal matter..."></textarea>
              </div>

              <button type="submit" class="btn-primary">Send Message</button>
            </form>

            <!-- Success Message -->
            <div v-if="submitted" class="mt-6 bg-green-50 border border-green-200 p-4">
              <p class="font-body text-green-800 font-semibold">Thank you for your message.</p>
              <p class="font-body text-green-700 text-sm mt-1">We will review your inquiry and respond as soon as possible, typically within one business day.</p>
            </div>
          </div>

          <!-- Contact Info Sidebar -->
          <aside class="lg:col-span-2">
            <div class="bg-indigo-800 p-6 mb-6">
              <h3 class="font-heading text-amber-400 font-bold text-lg mb-4">Lincoln Office</h3>
              <address class="not-italic font-body text-white/80 space-y-4 text-sm">
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  <div>
                    <p class="font-semibold text-white">Cada Jewson &amp; Bryant</p>
                    <p>1024 K Street</p>
                    <p>Lincoln, NE 68508</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                  <div>
                    <p><a href="tel:4024772233" class="hover:text-amber-400 transition-colors font-semibold text-white">(402) 477-2233</a></p>
                    <p>Toll Free: <a href="tel:8885462232" class="hover:text-amber-400 transition-colors">888-546-2232</a></p>
                    <p>Fax: 402-477-2286</p>
                  </div>
                </div>
              </address>
            </div>

            <div class="bg-gray-50 border border-gray-100 p-6">
              <h3 class="font-heading text-indigo-800 font-bold text-lg mb-3">Office Hours</h3>
              <ul class="font-body text-sm text-gray-600 space-y-2">
                <li class="flex justify-between"><span>Monday - Friday</span> <span class="font-semibold text-gray-800">8:00 AM - 5:00 PM</span></li>
                <li class="flex justify-between"><span>Saturday</span> <span class="text-gray-400">Closed</span></li>
                <li class="flex justify-between"><span>Sunday</span> <span class="text-gray-400">Closed</span></li>
              </ul>
              <p class="font-body text-gray-500 text-xs mt-4">Evening and weekend appointments available upon request.</p>
            </div>

            <div class="bg-indigo-900 p-6 mt-6">
              <h3 class="font-heading text-amber-400 font-bold mb-3">Prefer to Call?</h3>
              <p class="font-body text-white/70 text-sm mb-3">Speak directly with a member of our team about your legal matter.</p>
              <a href="tel:4024772233" class="btn-primary w-full text-center">(402) 477-2233</a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Contact Us | Cada Jewson & Bryant - Lincoln NE Attorneys',
  meta: [
    { name: 'description', content: 'Contact Cada Jewson & Bryant at 1024 K Street, Lincoln, NE 68508. Call (402) 477-2233 or toll-free 888-546-2232. Personal injury, estate planning, and business law consultations.' },
  ],
})

const submitted = ref(false)

const handleSubmit = async (event: Event) => {
  const form = event.target as HTMLFormElement
  const formData = new FormData(form)
  try {
    await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData as any).toString(),
    })
    submitted.value = true
    form.reset()
  } catch (error) {
    // Silently handle
  }
}
</script>
