import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { supabase } from '../lib/supabase'

const FOOTER_LINKS = [
  { label: 'Story', to: '/story' },
  { label: 'Products', to: '/products' },
  { label: 'Help', to: '/help' },
  { label: 'Support', to: '/support' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [error, setError] = useState('')

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email.')
      return
    }

    if (!supabase) {
      setError('Backend not configured.')
      return
    }

    const { error: dbError } = await supabase
      .from('newsletter_signups')
      .insert({ email: email.trim() })

    if (dbError) {
      if (dbError.code === '23505') {
        setSubscribed(true)
        setEmail('')
        return
      }
      setError('Something went wrong. Try again.')
      return
    }

    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer
      className="py-10 px-6 sm:px-12 md:px-20 lg:px-28"
      style={{ backgroundColor: '#EDEDED' }}
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center rounded-full w-10 h-10 shrink-0"
            style={{ backgroundColor: '#f0f0ee' }}
          >
            <Logo />
          </div>
          <span className="text-[13px] text-gray-500 font-medium">
            Prosthetics Hero
          </span>
        </div>

        <div className="flex items-center gap-6 sm:gap-10">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-[12px] sm:text-[13px] text-gray-500 hover:text-gray-900 transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-8 pt-6 border-t border-gray-300">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-gray-400">
            &copy; {new Date().getFullYear()} Prosthetics Hero. All rights
            reserved.
          </p>

          <div className="flex items-center gap-2">
            {subscribed ? (
              <p className="text-[12px] text-green-600 font-medium">
                You&apos;re subscribed!
              </p>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="flex items-center gap-2"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email for updates"
                  className="rounded-full px-4 py-1.5 text-[12px] text-gray-900 bg-white border border-gray-300 focus:outline-none focus:border-blue-500 transition-colors w-48"
                />
                <button
                  type="submit"
                  className="text-[12px] font-medium text-blue-500 hover:text-blue-600 transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}
            {error && (
              <p className="text-[11px] text-red-500">{error}</p>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
