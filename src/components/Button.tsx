import { type ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

export default function Button({ children, href, onClick, className = '', type = 'button' }: ButtonProps) {
  const base =
    'inline-flex items-center gap-2 text-[13px] font-medium text-blue-500 border border-blue-400 rounded-full px-5 py-2.5 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-200 group'

  const content = (
    <>
      {children}
      <span className="transition-transform duration-200 group-hover:translate-x-0.5">
        &rarr;
      </span>
    </>
  )

  if (href) {
    return (
      <a href={href} className={`${base} ${className}`}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={`${base} ${className}`}>
      {content}
    </button>
  )
}
