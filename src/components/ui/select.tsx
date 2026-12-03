import type { SelectHTMLAttributes, OptionHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  value: string
  onValueChange: (value: string) => void
  children: ReactNode
}

export function Select({ value, onValueChange, children, className, ...props }: SelectProps) {
  return <select {...props} value={value} onChange={(event) => onValueChange(event.currentTarget.value)} className={cn('h-10 px-3 text-sm rounded-lg border border-[var(--glass-border)] bg-[var(--bg)] text-[var(--text)]', className)}>{children}</select>
}

export function SelectItem(props: OptionHTMLAttributes<HTMLOptionElement>) {
  return <option {...props} />
}
