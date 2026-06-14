import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { supabase } from '../lib/supabase'

function getInitialProduct(searchParams: URLSearchParams) {
  const val = searchParams.get('product')
  if (val && PRODUCTS.some((p) => p.slug === val)) return val
  return ''
}

export default function Fitting() {
  const [searchParams] = useSearchParams()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [productInterest, setProductInterest] = useState(() =>
    getInitialProduct(searchParams)
  )
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = 'Book a Fitting — Prosthetics Hero'
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim() || !email.trim() || !phone.trim() || !city.trim() || !productInterest) {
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

    const { error: dbError } = await supabase.from('fitting_requests').insert({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      product_interest: productInterest,
      message: message.trim() || null,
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
              Fitting Request
            </span>
            <h1 className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium text-gray-900 tracking-tight mb-3">
              Request received!
            </h1>
            <p className="text-[13px] text-gray-500 mb-6">
              Thank you, {name}. Our team will reach out within 48 hours to
              schedule your fitting.
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-blue-500 hover:text-blue-600 transition-colors group"
            >
              Back to home
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </a>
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
            Fitting Request
          </span>

          <h1 className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium text-gray-900 tracking-tight mb-3">
            Book a free fitting.
          </h1>

          <p className="text-[13px] text-gray-500 mb-10">
            Fill out the form below and our team will contact you to schedule a
            session at a location near you.
          </p>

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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
                  Phone *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg px-3 py-2 text-[13px] text-gray-900 bg-white border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-lg px-3 py-2 text-[13px] text-gray-900 bg-white border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Your city"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
                Product interest *
              </label>
              <select
                required
                value={productInterest}
                onChange={(e) => setProductInterest(e.target.value)}
                className="w-full rounded-lg px-3 py-2 text-[13px] text-gray-900 bg-white border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
              >
                <option value="">Select a product</option>
                {PRODUCTS.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name} — {p.price}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[12px] font-medium text-gray-700 mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg px-3 py-2 text-[13px] text-gray-900 bg-white border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                placeholder="Any special requirements or questions..."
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
              {isSubmitting ? 'Submitting...' : 'Request fitting'}
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
