import { NavLink } from 'react-router-dom'
import Logo from './Logo'

const NAV_LINKS = [
  { label: 'Story', to: '/story' },
  { label: 'Products', to: '/products' },
  { label: 'Help', to: '/help' },
  { label: 'Support', to: '/support' },
] as const

export default function Navbar() {
  return (
    <nav className="flex items-center justify-center pt-4 sm:pt-6 px-4 sm:px-8 gap-2 sm:gap-3">
      <NavLink
        to="/"
        aria-label="Go to homepage"
        className="flex items-center justify-center rounded-full w-10 h-10 sm:w-11 sm:h-11 shrink-0"
        style={{ backgroundColor: '#EDEDED' }}
      >
        <Logo />
      </NavLink>

      <div
        className="flex items-center gap-4 sm:gap-10 rounded-xl px-4 sm:px-8 py-2.5 sm:py-3"
        style={{ backgroundColor: '#EDEDED' }}
      >
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `text-[12px] sm:text-[14px] font-medium transition-colors duration-200 ${
                isActive ? 'text-gray-900' : 'text-gray-700 hover:text-gray-900'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
