import type { ReactNode } from 'react'
import type { Accent } from '../data'

export function Label({ accent, children, ...rest }: { accent: Accent; children: ReactNode } & React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={`label acc-${accent}`} {...rest}>
      <i className="dot" />
      {children}
    </p>
  )
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img src="/logo.webp" alt="" width={40} height={40} className="size-10 rounded-full bg-white/5 object-contain" />
      <span className="font-serif text-xl font-semibold italic tracking-wide">elya</span>
    </span>
  )
}