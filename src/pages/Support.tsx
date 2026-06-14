import { useState, useEffect } from 'react'
import { Mail, Phone, Clock } from 'lucide-react'
import Card from '../components/Card'
import { supabase } from '../lib/supabase'

const CONTACT_INFO = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@prostheticshero.com',
    href: 'mailto:hello@prostheticshero.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon – Sat, 9am – 6pm IST',
    href: undefined,
  },
]

const CATEGORIES = [
  'Fitting request',
  'Product question',
  'Warranty claim',
  'General inquiry',
]

export default function Support() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = 'Support — Prosthetics Hero'
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in all required fields.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setIsSubmitting(true)

    if (!supabase) {
      setIsSubmitting(false)
      setError('Backend not configured. Please set up Supabase credentials.')
      return
    }

    const { error: dbError } = await supabase.from('support_tickets').insert({
      name: name.trim(),
      email: email.trim(),
      category,
      message: message.trim(),
    })

    setIsSubmitting(false)

    if (dbError) {
      setError('Something went wrong. Please try again.')
      return
    }

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f0f0ee]">
        <section className="px-6 sm:px-12 md:px-20 lg:px-28 pt-16 sm:pt-24 pb-16">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-blue-500 mb-4">
              Support
            </span>
            <h1 className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium text-gray-900 tracking-tight mb-3">
              Ticket submitted!
            </h1>
            <p className="text-[13px] text-gray-500 mb-6">
              Thanks, {name}. We&apos;ll get back to you within 24 hours.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false)
                setName('')
                setEmail('')
                setCategory(CATEGORIES[0])
                setMessage('')
              }}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-blue-500 hover:text-blue-600 transition-colors group"
            >
              Submit another ticket
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </button>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f0f0ee]">
      <section className="px-6 sm:px-12 md:px-20 lg:px-28 pt-16 sm:pt-24 pb-16">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-blue-500 mb-4">
            Support
          </span>

          <h1 className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium text-gray-900 tracking-tight mb-3">
            Get in touch.
          </h1>

          <p className="text-[13px] text-gray-500 mb-10">
            Reach out with questions, feedback, or to schedule a fitting.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mb-12">
          {CONTACT_INFO.map((item) => (
            <Card key={item.label} className="flex items-start gap-3">
              <item.icon size={16} className="text-gray-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-[11.5px] font-medium text-gray-500 mb-1">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-[13px] font-medium text-gray-900 hover:text-blue-500 transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-[13px] font-medium text-gray-900">
                    {item.value}
                  </p>
                )}
              </div>
            </Card>
          ))}
        </div>

        <div className="max-w-2xl">
          <h2 className="text-[1.125rem] font-medium text-gray-900 tracking-tight mb-4">
            Submit a ticket
          </h2>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl p-6 space-y-4"
            style={{ backgroundColor: '#EDEDED' }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg px-3 py-2 text-[13px] text-gray-900 bg-white border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg px-3 py-2 text-[13px] text-gray-900 bg-white border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg px-3 py-2 text-[13px] text-gray-900 bg-white border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
                Message *
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg px-3 py-2 text-[13px] text-gray-900 bg-white border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                placeholder="Tell us how we can help..."
              />
            </div>

            {error && (
              <p className="text-[13px] text-red-500">{error}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-white bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-full px-5 py-2.5 transition-all duration-200"
            >
              {isSubmitting ? 'Submitting...' : 'Submit ticket'}
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
