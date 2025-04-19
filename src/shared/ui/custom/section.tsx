import { cn } from '@/shared/utils/cn'
import React from 'react'

interface SectionProps {
  children: React.ReactNode
  className?: string
  parentClassName?: string
}

export default function Section({ children, className, parentClassName }: SectionProps) {
  return (
    <section className={cn(parentClassName)}>
      <div className={cn('container', className)}>{children}</div>
    </section>
  )
}
