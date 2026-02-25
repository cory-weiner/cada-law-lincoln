<template>
  <div>
    <!-- Hero -->
    <section class="bg-indigo-800">
      <div class="max-w-7xl mx-auto px-4 py-10">
        <p class="font-body text-amber-400 text-sm font-semibold tracking-widest uppercase mb-2">Resources</p>
        <h1 class="font-heading text-white text-3xl md:text-4xl font-bold">Frequently Asked Questions</h1>
        <p class="font-body text-white/70 mt-3 max-w-2xl">Answers to common questions about legal matters handled by Cada Jewson &amp; Bryant. This information is for general guidance only and does not constitute legal advice.</p>
      </div>
    </section>

    <!-- FAQ Content -->
    <section class="py-14 bg-white">
      <div class="max-w-4xl mx-auto px-4">
        <!-- Category Tabs -->
        <div class="flex flex-wrap gap-2 mb-10">
          <button v-for="cat in categories" :key="cat.id" class="font-body text-sm font-semibold px-4 py-2 transition-colors" :class="activeCategory === cat.id ? 'bg-indigo-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'" @click="activeCategory = cat.id">{{ cat.label }}</button>
        </div>

        <!-- FAQ Items -->
        <div class="space-y-4">
          <div v-for="(faq, index) in filteredFaqs" :key="index" class="border border-gray-100">
            <button class="w-full text-left px-5 py-4 flex items-start justify-between gap-4" @click="toggleFaq(index)">
              <span class="font-body text-indigo-800 font-semibold text-sm md:text-base">{{ faq.question }}</span>
              <svg class="w-5 h-5 text-amber-400 shrink-0 mt-0.5 transition-transform" :class="{ 'rotate-180': openFaq === index }" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div v-if="openFaq === index" class="px-5 pb-4">
              <p class="font-body text-gray-600 text-sm leading-relaxed">{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-gray-50 py-10">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="section-heading">Have More Questions?</h2>
        <p class="section-subheading mx-auto mt-3">Every legal situation is unique. Contact our office for personalized answers to your specific questions.</p>
        <div class="flex flex-wrap justify-center gap-3 mt-6">
          <NuxtLink to="/contact" class="btn-primary">Contact Us</NuxtLink>
          <a href="tel:4024772233" class="btn-outline border-indigo-800 text-indigo-800 hover:bg-indigo-800 hover:text-white">Call (402) 477-2233</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'FAQ | Cada Jewson & Bryant - Lincoln NE Attorneys',
  meta: [
    { name: 'description', content: 'Frequently asked questions about personal injury, estate planning, medical malpractice, and other legal matters. Cada Jewson & Bryant, Lincoln, Nebraska.' },
  ],
})

const activeCategory = ref('general')
const openFaq = ref<number | null>(null)

const toggleFaq = (index: number) => {
  openFaq.value = openFaq.value === index ? null : index
}

const categories = [
  { id: 'general', label: 'General' },
  { id: 'personal-injury', label: 'Personal Injury' },
  { id: 'estate-planning', label: 'Estate Planning' },
  { id: 'medical-malpractice', label: 'Medical Malpractice' },
  { id: 'workers-comp', label: 'Workers\' Comp' },
]

const faqs = [
  // General
  { category: 'general', question: 'How much does it cost for an initial consultation?', answer: 'We offer initial consultations for personal injury and medical malpractice cases at no charge. For estate planning, business law, and other matters, please contact our office for fee information. We are happy to discuss our billing practices upfront so there are no surprises.' },
  { category: 'general', question: 'What areas does your firm serve?', answer: 'While our office is located in downtown Lincoln at 1024 K Street, we represent clients throughout Southeast Nebraska and across the state. We have handled cases in courts throughout Nebraska and can often accommodate clients who are unable to travel to our Lincoln office.' },
  { category: 'general', question: 'How do I get started with my case?', answer: 'The first step is to contact our office at (402) 477-2233 or toll-free at 888-546-2232. You can also use the contact form on our website. We will schedule a consultation to discuss your situation and explain your legal options. There is no obligation.' },
  { category: 'general', question: 'How long has Cada Jewson & Bryant been in practice?', answer: 'Our firm was founded in 1974 by James A. Cada. For over 50 years, we have served the Lincoln community with dedicated legal representation in personal injury, estate planning, business law, medical malpractice, and creditors\' rights.' },
  { category: 'general', question: 'What does AV Preeminent rated mean?', answer: 'The AV Preeminent rating from Martindale-Hubbell is the highest possible rating for legal ability and ethical standards. It is based on confidential peer reviews from other attorneys and judges. James A. Cada has earned this distinguished rating, which fewer than 10% of all attorneys nationwide receive.' },

  // Personal Injury
  { category: 'personal-injury', question: 'How much does it cost to hire a personal injury attorney?', answer: 'We handle personal injury cases on a contingency fee basis. This means you pay no attorney fees unless we successfully recover compensation for you. We also advance the costs of investigating and litigating your case. You only pay if we win.' },
  { category: 'personal-injury', question: 'What is the statute of limitations for personal injury in Nebraska?', answer: 'In Nebraska, you generally have four years from the date of your injury to file a personal injury lawsuit. However, there are exceptions that may shorten or extend this deadline. It is important to consult an attorney as soon as possible to protect your rights.' },
  { category: 'personal-injury', question: 'What if I was partially at fault for my accident?', answer: 'Nebraska follows a modified comparative fault rule. You can recover damages as long as your fault does not exceed 50%. Your recovery will be reduced by your percentage of fault. For example, if you are 20% at fault and your damages are $100,000, you would recover $80,000.' },
  { category: 'personal-injury', question: 'Should I give a recorded statement to the insurance company?', answer: 'We strongly recommend that you speak with an attorney before giving any recorded statement to an insurance company. Insurance adjusters are trained to ask questions that may be used to minimize or deny your claim. Anything you say can be taken out of context and used against you.' },
  { category: 'personal-injury', question: 'What types of damages can I recover?', answer: 'You may recover economic damages such as medical expenses, lost wages, and property damage. You may also recover non-economic damages including pain and suffering, emotional distress, and loss of enjoyment of life. In some cases, punitive damages may also be available.' },

  // Estate Planning
  { category: 'estate-planning', question: 'Do I really need an estate plan?', answer: 'Yes. Without an estate plan, Nebraska intestacy laws determine how your property is distributed after death, which may not match your wishes. An estate plan also allows you to designate who will make medical and financial decisions for you if you become incapacitated. Everyone over age 18 should have at least basic estate planning documents.' },
  { category: 'estate-planning', question: 'What is the difference between a will and a trust?', answer: 'A will takes effect only after death and must go through probate. A revocable living trust takes effect immediately, avoids probate, provides for management of assets during incapacity, and offers more privacy. Trusts are generally recommended for individuals with significant assets, real estate in multiple states, or complex family situations.' },
  { category: 'estate-planning', question: 'What is a power of attorney?', answer: 'A power of attorney is a legal document that authorizes another person to act on your behalf. A financial power of attorney allows someone to manage your finances and business affairs. A healthcare power of attorney allows someone to make medical decisions for you if you are unable to do so yourself.' },
  { category: 'estate-planning', question: 'How often should I update my estate plan?', answer: 'We recommend reviewing your estate plan every three to five years or whenever you experience a significant life event such as marriage, divorce, birth of a child or grandchild, death of a beneficiary, significant changes in your assets, or changes in tax laws.' },
  { category: 'estate-planning', question: 'Does my estate plan need to go through probate?', answer: 'A will must go through probate. However, assets held in a revocable living trust, joint tenancy property, and assets with beneficiary designations (such as life insurance and retirement accounts) can pass outside of probate. A comprehensive estate plan can significantly reduce or eliminate the need for probate.' },

  // Medical Malpractice
  { category: 'medical-malpractice', question: 'What qualifies as medical malpractice?', answer: 'Medical malpractice occurs when a healthcare provider fails to meet the accepted standard of care and that failure causes injury to the patient. The standard of care is what a reasonably competent provider in the same medical specialty would have done under similar circumstances.' },
  { category: 'medical-malpractice', question: 'Is there a cap on medical malpractice damages in Nebraska?', answer: 'Yes. Nebraska\'s Hospital-Medical Liability Act caps total damages at $2.25 million for claims arising after January 1, 2015. This cap applies to all types of damages, including medical expenses, lost wages, and pain and suffering.' },
  { category: 'medical-malpractice', question: 'What is the medical review panel process?', answer: 'Before filing a medical malpractice lawsuit in Nebraska, you must submit your claim to a medical review panel consisting of a judge and medical professionals. The panel reviews the evidence and issues an opinion on whether the standard of care was met. While the opinion is not binding, it is an important part of the process.' },
  { category: 'medical-malpractice', question: 'How long do I have to file a medical malpractice claim?', answer: 'The statute of limitations for medical malpractice in Nebraska is generally two years from the date of the alleged negligent act or one year from the date it was discovered, with an overall limit of ten years. These deadlines are strict, and failing to act in time can bar your claim permanently.' },

  // Workers Comp
  { category: 'workers-comp', question: 'Can I sue my employer if I was injured at work?', answer: 'In most cases, workers\' compensation is your exclusive remedy against your employer. However, you may have a third-party claim against someone other than your employer who contributed to your injury, such as a equipment manufacturer, a subcontractor, or a property owner.' },
  { category: 'workers-comp', question: 'What benefits does workers\' compensation provide?', answer: 'Workers\' compensation provides medical treatment for your work-related injury, temporary total disability benefits (typically two-thirds of your average weekly wage), permanent partial or total disability benefits, and vocational rehabilitation if you cannot return to your previous job.' },
  { category: 'workers-comp', question: 'What if my workers\' compensation claim is denied?', answer: 'If your claim is denied, you have the right to appeal the decision. An attorney can help you navigate the appeals process, gather additional evidence, and advocate for your right to benefits. It is important to act quickly because there are strict deadlines for filing an appeal.' },
  { category: 'workers-comp', question: 'Can I receive workers\' comp and also file a personal injury lawsuit?', answer: 'Yes, if a third party other than your employer was responsible for your injury. For example, if you were injured in a construction accident caused by a subcontractor\'s negligence, you may be entitled to both workers\' compensation benefits and a third-party personal injury award. Your workers\' compensation carrier may have a lien on part of your third-party recovery.' },
]

const filteredFaqs = computed(() => {
  return faqs.filter(f => f.category === activeCategory.value)
})

watch(activeCategory, () => {
  openFaq.value = null
})
</script>
