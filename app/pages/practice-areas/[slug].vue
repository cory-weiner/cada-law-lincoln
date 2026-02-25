<template>
  <div v-if="area">
    <!-- Hero -->
    <section class="bg-indigo-800">
      <div class="max-w-7xl mx-auto px-4 py-10">
        <div class="flex items-center gap-2 font-body text-white/50 text-sm mb-3">
          <NuxtLink to="/practice-areas" class="hover:text-amber-400 transition-colors">Practice Areas</NuxtLink>
          <span>/</span>
          <span class="text-white/80">{{ area.name }}</span>
        </div>
        <h1 class="font-heading text-white text-3xl md:text-4xl font-bold">{{ area.name }}</h1>
        <p class="font-body text-white/70 mt-3 max-w-2xl">{{ area.subtitle }}</p>
      </div>
    </section>

    <!-- Content -->
    <section class="py-14 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid lg:grid-cols-3 gap-10">
          <!-- Main Content -->
          <div class="lg:col-span-2">
            <div class="font-body text-gray-600 leading-relaxed space-y-4">
              <p v-for="(para, i) in area.content" :key="i">{{ para }}</p>
            </div>

            <!-- Services List -->
            <div v-if="area.services?.length" class="mt-8">
              <h2 class="section-heading">{{ area.servicesTitle || 'Our Services Include' }}</h2>
              <ul class="mt-4 grid sm:grid-cols-2 gap-2">
                <li v-for="service in area.services" :key="service" class="flex items-start gap-2">
                  <svg class="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                  <span class="font-body text-gray-600 text-sm">{{ service }}</span>
                </li>
              </ul>
            </div>

            <!-- Additional Sections -->
            <div v-if="area.sections?.length" class="mt-8 space-y-8">
              <div v-for="(section, i) in area.sections" :key="i">
                <h2 class="section-heading">{{ section.title }}</h2>
                <div class="font-body text-gray-600 leading-relaxed space-y-3 mt-3">
                  <p v-for="(para, j) in section.paragraphs" :key="j">{{ para }}</p>
                </div>
              </div>
            </div>

            <!-- CTA Box -->
            <div class="mt-10 bg-indigo-800 p-6 md:p-8">
              <h3 class="font-heading text-white text-xl font-bold">Free Consultation for {{ area.name }} Cases</h3>
              <p class="font-body text-white/70 mt-2 text-sm">Contact Cada Jewson &amp; Bryant today to discuss your case. We offer consultations and work on a contingency basis for personal injury matters &mdash; you pay nothing unless we recover for you.</p>
              <div class="flex flex-wrap gap-3 mt-4">
                <NuxtLink to="/contact" class="btn-primary">Get Started</NuxtLink>
                <a href="tel:4024772233" class="btn-outline">Call (402) 477-2233</a>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <aside class="lg:col-span-1">
            <!-- Practice Areas Nav -->
            <div class="bg-gray-50 border border-gray-100 p-5 mb-6">
              <h3 class="font-heading text-indigo-800 font-bold text-sm uppercase tracking-wider mb-3">All Practice Areas</h3>
              <ul class="space-y-1">
                <li v-for="pa in allAreas" :key="pa.slug">
                  <NuxtLink :to="`/practice-areas/${pa.slug}`" class="block py-2 px-3 text-sm font-body transition-colors" :class="pa.slug === slug ? 'bg-indigo-800 text-white font-semibold' : 'text-gray-600 hover:bg-gray-100'">{{ pa.name }}</NuxtLink>
                </li>
              </ul>
            </div>

            <!-- Contact Sidebar -->
            <div class="bg-indigo-900 text-white p-5">
              <h3 class="font-heading text-amber-400 font-bold mb-3">Need Legal Help?</h3>
              <p class="font-body text-white/70 text-sm mb-4">Contact our office today for a consultation about your {{ area.name.toLowerCase() }} matter.</p>
              <p class="font-body text-white text-lg font-bold mb-1">
                <a href="tel:4024772233" class="hover:text-amber-400 transition-colors">(402) 477-2233</a>
              </p>
              <p class="font-body text-white/50 text-sm">Toll Free: 888-546-2232</p>
              <NuxtLink to="/contact" class="btn-primary mt-4 w-full text-center">Contact Us</NuxtLink>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
  <div v-else>
    <section class="bg-indigo-800">
      <div class="max-w-7xl mx-auto px-4 py-10">
        <h1 class="font-heading text-white text-3xl font-bold">Practice Area Not Found</h1>
        <p class="font-body text-white/70 mt-3">The practice area you are looking for does not exist.</p>
        <NuxtLink to="/practice-areas" class="btn-primary mt-4">View All Practice Areas</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = computed(() => route.params.slug as string)

const allAreas = [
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

interface PracticeArea {
  name: string
  subtitle: string
  content: string[]
  services?: string[]
  servicesTitle?: string
  sections?: { title: string; paragraphs: string[] }[]
}

const practiceAreaData: Record<string, PracticeArea> = {
  'personal-injury': {
    name: 'Personal Injury',
    subtitle: 'Aggressive representation for accident victims throughout Lincoln and Southeast Nebraska.',
    content: [
      'When you or a loved one has been injured due to someone else\'s negligence, the consequences can be devastating. Medical bills pile up, you may be unable to work, and the pain and suffering can affect every aspect of your life. At Cada Jewson & Bryant, we believe that negligent parties should be held accountable for the harm they cause.',
      'Our personal injury attorneys have decades of experience handling complex injury cases throughout Nebraska. Founding partner James A. Cada has built a reputation as one of Lincoln\'s most effective personal injury trial lawyers, earning the AV Preeminent rating from Martindale-Hubbell for his exceptional legal ability and ethical standards.',
      'We handle personal injury cases on a contingency fee basis, which means you pay no attorney fees unless we successfully recover compensation on your behalf. This allows injured individuals to access top-quality legal representation regardless of their financial situation.',
      'From the initial investigation through trial or settlement, we pursue every available avenue of recovery. We work with medical experts, accident reconstruction specialists, and economists to build the strongest possible case for maximum compensation.',
    ],
    services: [
      'Auto and motorcycle accidents',
      'Slip, trip, and fall injuries',
      'Workplace injuries',
      'Dog bites and animal attacks',
      'Wrongful death claims',
      'Nursing home abuse and neglect',
      'Premises liability claims',
      'Catastrophic injuries',
      'Brain and spinal cord injuries',
      'Insurance bad faith claims',
    ],
    sections: [
      {
        title: 'What Compensation Can You Recover?',
        paragraphs: [
          'Nebraska law allows injured persons to recover compensation for all damages resulting from another party\'s negligence. This includes economic damages such as past and future medical expenses, lost wages, diminished earning capacity, and property damage.',
          'You may also recover non-economic damages including pain and suffering, emotional distress, loss of enjoyment of life, and loss of consortium. In cases involving particularly egregious conduct, punitive damages may be available to punish the wrongdoer and deter similar behavior.',
        ],
      },
      {
        title: 'The Importance of Acting Quickly',
        paragraphs: [
          'Nebraska has a four-year statute of limitations for most personal injury claims. While four years may seem like a long time, critical evidence can disappear quickly. Witnesses move away, surveillance footage gets erased, and memories fade. The sooner you contact an attorney, the better we can preserve the evidence necessary to build a strong case.',
        ],
      },
    ],
  },
  'car-accidents': {
    name: 'Car Accidents',
    subtitle: 'Experienced auto accident attorneys fighting for full and fair compensation.',
    content: [
      'Car accidents are the leading cause of personal injury claims in Nebraska. Even a seemingly minor collision can result in significant injuries such as whiplash, herniated discs, concussions, and soft tissue damage that may not manifest symptoms for days or weeks after the crash.',
      'At Cada Jewson & Bryant, our car accident attorneys understand the complexities of Nebraska automobile insurance law and the tactics insurance companies use to minimize or deny claims. We level the playing field, ensuring that accident victims receive the full compensation they deserve.',
      'Our approach begins with a thorough investigation of your accident. We obtain police reports, interview witnesses, gather photographic evidence, and consult with accident reconstruction experts when needed. We then calculate the full extent of your damages, including future medical needs and lost earning potential that insurance adjusters often overlook.',
      'Insurance companies employ teams of adjusters and attorneys whose job is to pay as little as possible on every claim. When you have Cada Jewson & Bryant on your side, the insurance company knows they are dealing with experienced trial lawyers who are prepared to take your case to a jury if a fair settlement cannot be reached.',
    ],
    services: [
      'Rear-end collisions',
      'Head-on crashes',
      'Intersection accidents',
      'T-bone/side-impact collisions',
      'Multi-vehicle pileups',
      'Hit-and-run accidents',
      'Uninsured/underinsured motorist claims',
      'Distracted driving accidents',
      'Drunk driving accidents',
      'Rideshare accident claims',
    ],
    sections: [
      {
        title: 'Nebraska\'s Fault-Based Insurance System',
        paragraphs: [
          'Nebraska follows a fault-based (or "tort") system for car accidents. This means the driver who caused the accident is responsible for paying the damages of the other parties. You have the right to file a claim against the at-fault driver\'s insurance company or file a lawsuit to recover your damages.',
          'Nebraska also follows a modified comparative fault rule. You can recover damages as long as your fault does not exceed 50%. However, your recovery will be reduced by your percentage of fault. For example, if you are found to be 20% at fault, your recovery will be reduced by 20%.',
        ],
      },
    ],
  },
  'truck-commercial-vehicle-accidents': {
    name: 'Truck & Commercial Vehicle Accidents',
    subtitle: 'Complex trucking litigation requiring specialized knowledge and resources.',
    content: [
      'Accidents involving semi-trucks, tractor-trailers, and commercial vehicles are fundamentally different from ordinary car accidents. The sheer size and weight of commercial trucks means that collisions frequently result in catastrophic injuries or death. These cases also involve a complex web of federal and state regulations that govern the trucking industry.',
      'At Cada Jewson & Bryant, we have the experience and resources to handle complex commercial vehicle accident cases. We understand the Federal Motor Carrier Safety Regulations (FMCSRs) that govern driver qualifications, hours of service, vehicle maintenance, cargo securement, and other critical safety standards.',
      'Trucking companies and their insurers are known for deploying rapid response teams to accident scenes to preserve evidence favorable to their position while potentially destroying evidence that supports the victim\'s claim. When you contact us immediately after a truck accident, we can take swift action to preserve critical evidence including electronic logging device data, onboard computer records, driver qualification files, and maintenance logs.',
      'Multiple parties may bear liability in a trucking accident, including the truck driver, the trucking company, the cargo loading company, the vehicle manufacturer, and maintenance providers. We conduct thorough investigations to identify all responsible parties and maximize your potential recovery.',
    ],
    services: [
      'Semi-truck and tractor-trailer collisions',
      'Delivery vehicle accidents',
      'Bus accidents',
      'Hours of service violations',
      'Driver fatigue cases',
      'Overloaded or improperly loaded cargo',
      'Defective truck equipment',
      'Hazardous material spills',
      'Wide-turn accidents',
      'Jackknife and rollover crashes',
    ],
    sections: [
      {
        title: 'Federal Regulations and Trucking Safety',
        paragraphs: [
          'The Federal Motor Carrier Safety Administration (FMCSA) regulates the trucking industry through detailed safety standards. Violations of these regulations can serve as powerful evidence of negligence in a truck accident case. Common violations include exceeding hours of service limits, failing to maintain vehicles properly, employing unqualified drivers, and inadequate drug and alcohol testing.',
          'Our attorneys stay current on FMCSA regulations and know how to use regulatory violations to strengthen your case. We also work with trucking industry experts who can analyze electronic data recorders, review maintenance records, and testify about industry standards of care.',
        ],
      },
    ],
  },
  'construction-accidents': {
    name: 'Construction Accidents',
    subtitle: 'Protecting workers injured on construction sites throughout Nebraska.',
    content: [
      'Construction is one of the most dangerous industries in America. Workers face hazards every day from falls, electrocution, being struck by objects, and getting caught in or between machinery and equipment. When construction companies, property owners, or subcontractors fail to maintain safe working conditions, the consequences can be devastating.',
      'At Cada Jewson & Bryant, we represent construction workers who have been injured due to unsafe conditions, OSHA violations, defective equipment, or the negligence of third parties on the job site. While workers\' compensation provides some benefits, it may not fully compensate you for your injuries. In many cases, you may have a third-party claim against parties other than your employer.',
      'Nebraska law allows injured construction workers to pursue claims against negligent third parties such as general contractors, property owners, subcontractors, equipment manufacturers, and architects or engineers whose design defects contributed to your injury. These third-party claims can provide compensation for pain and suffering and other damages not available through workers\' compensation.',
      'Our attorneys work closely with construction safety experts and engineers to investigate your accident, identify safety violations, and determine all potentially liable parties. We build thorough cases that account for the full extent of your injuries, including long-term disability and reduced earning capacity.',
    ],
    services: [
      'Falls from heights and scaffolding',
      'Electrocution injuries',
      'Struck-by-object injuries',
      'Caught-in/between accidents',
      'Crane and heavy equipment accidents',
      'Trench and excavation collapses',
      'Defective power tools and equipment',
      'Toxic substance exposure',
      'Third-party liability claims',
      'OSHA violation cases',
    ],
    sections: [
      {
        title: 'Workers\' Compensation vs. Third-Party Claims',
        paragraphs: [
          'Workers\' compensation provides medical treatment and partial wage replacement for on-the-job injuries regardless of fault. However, it does not compensate you for pain and suffering, and the wage replacement benefits are often insufficient to cover your actual losses.',
          'If a third party other than your employer contributed to your injury, you may be able to pursue a separate personal injury claim for full damages. Our attorneys can evaluate your case to determine whether third-party claims are available and help you maximize your total recovery.',
        ],
      },
    ],
  },
  'unsafe-products': {
    name: 'Unsafe Products',
    subtitle: 'Holding manufacturers accountable for defective and dangerous products.',
    content: [
      'Every product sold to consumers should be safe for its intended use. When manufacturers, distributors, or retailers put dangerous or defective products into the marketplace, innocent consumers can suffer serious injuries. Nebraska product liability law provides a means for injured consumers to seek compensation from the parties responsible for their harm.',
      'At Cada Jewson & Bryant, we handle product liability cases involving a wide range of consumer and industrial products. Whether you were injured by a defective vehicle, a dangerous pharmaceutical, a malfunctioning appliance, or a hazardous children\'s product, our attorneys have the experience to hold manufacturers accountable.',
      'Product liability claims can be based on manufacturing defects, design defects, or failure to provide adequate warnings or instructions. Nebraska law applies strict liability principles, meaning you do not necessarily need to prove the manufacturer was negligent &mdash; only that the product was defective and that the defect caused your injury.',
      'These cases often require extensive technical investigation, expert testimony, and discovery from large corporate defendants. We have the resources and determination to take on manufacturers and their insurance companies, regardless of their size.',
    ],
    services: [
      'Defective vehicle components',
      'Dangerous pharmaceuticals and medical devices',
      'Defective household appliances',
      'Children\'s product hazards',
      'Industrial equipment defects',
      'Defective power tools',
      'Food contamination and safety',
      'Toxic substances and chemicals',
      'Product recall claims',
      'Failure-to-warn cases',
    ],
    sections: [
      {
        title: 'Types of Product Defects',
        paragraphs: [
          'Manufacturing defects occur when a specific product deviates from its intended design during production. Design defects affect an entire product line and exist when the product\'s design is inherently unreasonably dangerous. Marketing defects involve inadequate warnings, instructions, or labeling that fail to alert consumers to known risks.',
          'Our attorneys analyze each case to determine the type of defect involved and develop the most effective legal strategy. We work with engineering experts, toxicologists, and other specialists to demonstrate how the product defect caused your injury.',
        ],
      },
    ],
  },
  'medical-malpractice': {
    name: 'Medical Malpractice',
    subtitle: 'Holding healthcare providers accountable when negligence causes patient harm.',
    content: [
      'Medical professionals hold positions of extraordinary trust. When they fail to meet the accepted standard of care and patients are harmed as a result, the consequences can be life-altering. Medical malpractice cases are among the most complex areas of personal injury law, requiring specialized medical knowledge and extensive resources.',
      'At Cada Jewson & Bryant, our medical malpractice practice benefits from the unique perspective of having Judy Cada, RN, on staff. Her nursing expertise allows our firm to quickly evaluate the medical merits of potential cases and communicate effectively with medical experts throughout the litigation process.',
      'James A. Cada has dedicated a significant portion of his career to representing victims of medical negligence. His AV Preeminent rating and decades of trial experience make him a formidable advocate against hospitals, physicians, and their insurance companies, who typically retain the most experienced defense lawyers available.',
      'We understand that medical malpractice cases require substantial upfront investment in expert review and testimony. We advance all costs associated with your case and only charge attorney fees if we successfully recover compensation on your behalf.',
    ],
    services: [
      'Surgical errors and wrong-site surgery',
      'Misdiagnosis and delayed diagnosis',
      'Medication errors',
      'Birth injuries and obstetric negligence',
      'Emergency room negligence',
      'Anesthesia errors',
      'Hospital-acquired infections',
      'Nursing home negligence',
      'Failure to obtain informed consent',
      'Radiology and lab errors',
    ],
    servicesTitle: 'Types of Cases We Handle',
    sections: [
      {
        title: 'Nebraska\'s Medical Malpractice Requirements',
        paragraphs: [
          'Nebraska has specific procedural requirements for medical malpractice claims. Before filing a lawsuit, you must submit your claim to a medical review panel, which consists of a judge and medical professionals who review the evidence and issue an opinion. While the panel\'s opinion is not binding, it plays an important role in the litigation process.',
          'The statute of limitations for medical malpractice in Nebraska is generally two years from the date the alleged act of negligence occurred, or one year from the date it was discovered, with an overall limit of ten years. Because of these strict deadlines, it is critical to consult with an attorney as soon as you suspect medical negligence.',
        ],
      },
      {
        title: 'The Nebraska Hospital-Medical Liability Act',
        paragraphs: [
          'Nebraska\'s Hospital-Medical Liability Act caps the total amount of damages recoverable in a medical malpractice case. Currently, the cap is set at $2.25 million for claims arising after January 1, 2015. This cap includes all damages, including medical expenses, lost wages, and pain and suffering. Our attorneys work to maximize your recovery within these statutory limits.',
        ],
      },
    ],
  },
  'creditors-rights-collection-law': {
    name: 'Creditors\' Rights & Collection Law',
    subtitle: 'Efficient debt recovery solutions for creditors and businesses.',
    content: [
      'Unpaid debts can significantly impact your business\'s cash flow and bottom line. At Cada Jewson & Bryant, Robert L. Bryant leads our creditors\' rights and collection law practice, providing efficient, cost-effective debt recovery services to creditors, lenders, and businesses throughout Nebraska.',
      'We understand that every dollar owed to your business matters. Our approach combines aggressive pursuit of outstanding debts with practical cost-benefit analysis to ensure that the collection process makes economic sense for your situation. We handle everything from initial demand letters to litigation, judgment enforcement, and post-judgment collection proceedings.',
      'Our firm represents creditors in all Nebraska courts, including county courts, district courts, and bankruptcy courts. We are experienced in all aspects of the collection process and understand the procedural requirements and debtor protections that must be navigated to achieve successful outcomes.',
      'We also advise creditors on compliance with the Fair Debt Collection Practices Act (FDCPA) and other consumer protection laws, helping you avoid the legal pitfalls that can arise in the collection process.',
    ],
    services: [
      'Demand letters and pre-suit negotiations',
      'Collection lawsuits and litigation',
      'Judgment enforcement and execution',
      'Wage garnishment proceedings',
      'Bank levies and asset seizures',
      'Debtor examinations',
      'Lien perfection and foreclosure',
      'Creditor representation in bankruptcy',
      'Commercial debt recovery',
      'Account receivable management',
    ],
    servicesTitle: 'Collection Services',
    sections: [
      {
        title: 'Our Collection Process',
        paragraphs: [
          'Our collection process begins with a thorough review of your account documentation and debtor information. We then send a formal demand letter on firm letterhead, which alone is often sufficient to prompt payment. When demand letters are unsuccessful, we move quickly to file suit and obtain a judgment.',
          'Once a judgment is obtained, we have extensive experience with all forms of judgment enforcement available under Nebraska law, including garnishment of wages and bank accounts, execution on real and personal property, and debtor examinations to locate assets. We pursue every available remedy to maximize your recovery.',
        ],
      },
    ],
  },
  'estate-planning': {
    name: 'Estate Planning',
    subtitle: 'Protecting your family and preserving your legacy through comprehensive estate plans.',
    content: [
      'Estate planning is one of the most important things you can do for your family. A properly drafted estate plan ensures that your wishes are carried out, your loved ones are provided for, and your assets are distributed according to your instructions. Without a plan in place, Nebraska intestacy laws will determine how your property is distributed, which may not align with your desires.',
      'At Cada Jewson & Bryant, Linda M. Jewson leads our estate planning practice with a thoughtful, client-centered approach. She takes the time to understand your family dynamics, financial situation, and goals before recommending a customized plan that addresses your specific needs.',
      'Whether you need a simple will and power of attorney or a comprehensive trust-based plan, we guide you through every step of the process. We explain your options in plain language, answer all your questions, and ensure you are comfortable with every aspect of your plan.',
      'Estate planning is not a one-time event. We encourage our clients to review their plans periodically and update them as life circumstances change, such as marriage, divorce, birth of children or grandchildren, significant changes in assets, or changes in tax laws. Our firm is always available to assist with plan reviews and amendments.',
    ],
    services: [
      'Last wills and testaments',
      'Revocable living trusts',
      'Irrevocable trusts',
      'Durable powers of attorney',
      'Healthcare powers of attorney',
      'Living wills and advance directives',
      'Beneficiary designations',
      'Estate and trust administration',
      'Probate proceedings',
      'Guardianship and conservatorship',
    ],
    servicesTitle: 'Estate Planning Services',
    sections: [
      {
        title: 'Why Estate Planning Matters',
        paragraphs: [
          'Without a valid estate plan, Nebraska law determines who inherits your property, who makes medical decisions for you if you become incapacitated, and who manages your financial affairs. The default rules may not reflect your wishes and can lead to family disputes, unnecessary taxes, and lengthy probate proceedings.',
          'A comprehensive estate plan gives you control over these important decisions. It can help minimize estate taxes, avoid probate, protect assets for your beneficiaries, and ensure that someone you trust is authorized to make decisions on your behalf if you are ever unable to do so yourself.',
        ],
      },
      {
        title: 'Trusts vs. Wills',
        paragraphs: [
          'While wills are the foundation of most estate plans, trusts offer additional benefits such as probate avoidance, privacy, and more flexible distribution options. A revocable living trust allows you to maintain control of your assets during your lifetime while providing seamless management and distribution after your death or incapacity.',
          'Our attorneys will explain the advantages and costs of each approach and help you determine which strategy best serves your needs and goals. There is no one-size-fits-all estate plan, and we customize our recommendations to your specific situation.',
        ],
      },
    ],
  },
  'business-law': {
    name: 'Business Law',
    subtitle: 'Comprehensive legal counsel for Lincoln-area businesses of all sizes.',
    content: [
      'Running a successful business requires sound legal counsel at every stage, from formation and initial setup through growth, transactions, and potential disputes. At Cada Jewson & Bryant, Linda M. Jewson and our business law team provide practical, results-oriented legal services to entrepreneurs, small businesses, and established companies throughout the Lincoln area.',
      'We serve as trusted outside general counsel for businesses that need reliable legal support without the expense of a full-time in-house attorney. Our clients range from sole proprietors and startups to established corporations and professional practices.',
      'Our approach to business law emphasizes preventive counsel. We help you structure your business properly, draft clear contracts, comply with applicable regulations, and plan for the future. By addressing potential legal issues before they become problems, we help you avoid costly litigation and keep your focus on growing your business.',
      'When business disputes do arise, our experienced litigators are prepared to protect your interests through negotiation, mediation, arbitration, or trial. We bring the same aggressive advocacy to business disputes that we bring to our personal injury practice.',
    ],
    services: [
      'Business entity formation (LLC, corporation, partnership)',
      'Operating agreements and bylaws',
      'Contract drafting and review',
      'Commercial transactions',
      'Buy-sell agreements',
      'Business succession planning',
      'Commercial real estate transactions',
      'Employment agreements and policies',
      'Regulatory compliance',
      'Business dispute resolution',
    ],
    servicesTitle: 'Business Legal Services',
    sections: [
      {
        title: 'Choosing the Right Business Structure',
        paragraphs: [
          'The structure of your business affects everything from your personal liability to your tax obligations. We help you evaluate the options, including sole proprietorships, partnerships, limited liability companies, S corporations, and C corporations, and select the structure that best fits your business goals and circumstances.',
          'Our attorneys handle all aspects of entity formation, from filing articles of organization or incorporation with the Nebraska Secretary of State to drafting comprehensive operating agreements, partnership agreements, or corporate bylaws that protect your interests and establish clear governance procedures.',
        ],
      },
      {
        title: 'Contract and Transaction Support',
        paragraphs: [
          'Clear, well-drafted contracts are the foundation of successful business relationships. We draft and review all types of business contracts, including purchase agreements, service contracts, lease agreements, vendor agreements, and non-compete and confidentiality agreements. Our goal is to protect your interests while facilitating productive business relationships.',
        ],
      },
    ],
  },
}

const area = computed(() => practiceAreaData[slug.value])

useHead(() => {
  if (!area.value) return {}
  return {
    title: `${area.value.name} Attorney | Cada Jewson & Bryant - Lincoln NE`,
    meta: [
      { name: 'description', content: `${area.value.name} legal services from Cada Jewson & Bryant in Lincoln, Nebraska. ${area.value.subtitle} Call (402) 477-2233 for a consultation.` },
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: `${area.value.name} - Cada Jewson & Bryant`,
          provider: {
            '@type': 'LegalService',
            name: 'Cada Jewson & Bryant',
            telephone: '+14024772233',
            address: {
              '@type': 'PostalAddress',
              streetAddress: '1024 K Street',
              addressLocality: 'Lincoln',
              addressRegion: 'NE',
              postalCode: '68508',
            },
          },
          areaServed: {
            '@type': 'State',
            name: 'Nebraska',
          },
          description: area.value.subtitle,
        }),
      },
    ],
  }
})
</script>
