import { type ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`rounded-xl p-6 ${className}`}
      style={{ backgroundColor: '#EDEDED' }}
    >
      {children}
    </div>
  )
}
