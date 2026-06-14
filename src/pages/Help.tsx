import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQ_ITEMS = [
  {
    question: 'How do I book a fitting?',
    answer:
      'Visit our Support page and fill out the ticket form. Our team will reach out within 48 hours to schedule a fitting at a location near you.',
  },
  {
    question: 'What materials do you use?',
    answer:
      'We use medical-grade silicone, carbon fiber, and lightweight aluminum alloys. All materials are hypoallergenic and tested for long-term durability.',
  },
  {
    question: 'Do you offer financing?',
    answer:
      'Yes. We partner with healthcare financing providers to offer EMI options starting at ₹999/month. Contact us for details.',
  },
  {
    question: 'How long does a prosthetic last?',
    answer:
      'With proper care, our prosthetics last 3-5 years. Junior Fit models are designed to be adjusted as the child grows.',
  },
  {
    question: 'Can I try before I buy?',
    answer:
      'Absolutely. We offer a free trial fitting so you can experience the comfort and fit before committing.',
  },
  {
    question: 'Do you ship internationally?',
    answer:
      'We currently operate in India, Southeast Asia, and select African countries. Contact us to check availability in your region.',
  },
]

export default function Help() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-[#f0f0ee]">
      <section className="px-6 sm:px-12 md:px-20 lg:px-28 pt-16 sm:pt-24 pb-16">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-blue-500 mb-4">
            Help Center
          </span>

          <h1 className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium text-gray-900 tracking-tight mb-3">
            Frequently asked questions.
          </h1>

          <p className="text-[13px] text-gray-500 mb-10">
            Can&apos;t find what you&apos;re looking for? Reach out via the Support page.
          </p>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, index) => (
              <div
                key={index}
                className="rounded-xl overflow-hidden"
                style={{ backgroundColor: '#EDEDED' }}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                >
                  <span className="text-[13px] font-medium text-gray-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-gray-500 transition-transform duration-200 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    openIndex === index ? 'max-h-40 pb-4' : 'max-h-0'
                  }`}
                >
                  <p className="px-5 text-[13px] text-gray-500 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
