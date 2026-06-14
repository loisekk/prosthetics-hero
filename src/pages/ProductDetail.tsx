import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { supabase } from '../lib/supabase'

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const product = PRODUCTS.find((p) => p.slug === id)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = product
      ? `${product.name} — Prosthetics Hero`
      : 'Product Not Found — Prosthetics Hero'
  }, [product])

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim() || !email.trim()) {
      setError('Please fill in your name and email.')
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

    const { error: dbError } = await supabase.from('product_inquiries').insert({
      name: name.trim(),
      email: email.trim(),
      product_slug: product!.slug,
      message: message.trim() || null,
    })

    setIsSubmitting(false)

    if (dbError) {
      setError('Something went wrong. Please try again.')
      return
    }

    setSubmitted(true)
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f0f0ee]">
        <section className="px-6 sm:px-12 md:px-20 lg:px-28 pt-16 sm:pt-24 pb-16">
          <div className="max-w-2xl">
            <h1 className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium text-gray-900 tracking-tight mb-3">
              Product not found.
            </h1>
            <p className="text-[13px] text-gray-500 mb-6">
              The product you&apos;re looking for doesn&apos;t exist.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-blue-500 hover:text-blue-600 transition-colors group"
            >
              Back to products
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </Link>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f0f0ee]">
      <section className="px-6 sm:px-12 md:px-20 lg:px-28 pt-16 sm:pt-24 pb-16">
        <div className="max-w-3xl">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-gray-500 hover:text-gray-900 transition-colors mb-6 group"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-0.5">
              &larr;
            </span>
            All products
          </Link>

          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-blue-500 mb-4">
            Product
          </span>

          <h1 className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium text-gray-900 tracking-tight mb-2">
            {product.name}
          </h1>

          <p className="text-[13px] text-gray-400 mb-6">{product.price}</p>

          <p className="text-[13px] text-gray-500 leading-relaxed mb-8 max-w-2xl">
            {product.description}
          </p>

          <h2 className="text-[1.125rem] font-medium text-gray-900 tracking-tight mb-4">
            Specifications
          </h2>

          <ul className="space-y-2 mb-10">
            {product.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-center gap-2 text-[13px] text-gray-600"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                {spec}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 mb-12">
            <a
              href={`/fitting?product=${product.slug}`}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-blue-500 border border-blue-400 rounded-full px-5 py-2.5 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-200 group"
            >
              Book a fitting
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </a>
          </div>

          <div className="max-w-2xl">
            <h2 className="text-[1.125rem] font-medium text-gray-900 tracking-tight mb-4">
              Ask about this product
            </h2>

            {submitted ? (
              <div
                className="rounded-xl p-6"
                style={{ backgroundColor: '#EDEDED' }}
              >
                <p className="text-[13px] text-gray-700 font-medium mb-1">
                  Inquiry sent!
                </p>
                <p className="text-[13px] text-gray-500">
                  We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleInquiry}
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
                    Message
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-lg px-3 py-2 text-[13px] text-gray-900 bg-white border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder="What would you like to know?"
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
                  {isSubmitting ? 'Sending...' : 'Send inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
