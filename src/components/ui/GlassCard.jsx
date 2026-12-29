// src/components/ui/GlassCard.jsx
import { cn } from '../../utils/cn'

/**
 * GlassCard — kept name; now a flat, square-edged panel of the current band.
 * variant: 'sm' | 'md' | 'lg' | 'featured'
 *   featured = an ink block that flips the colours inside it.
 * hover: boolean — outline on hover
 */
export default function GlassCard({
  children,
  className,
  variant = 'md',
  hover = false,
  onClick,
  as: Tag = 'div',
  ...rest
}) {
  const base = 'relative bg-navy-mid transition-shadow duration-200'

  const variants = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-7 md:p-10',
    featured: 'band-ink p-8 md:p-14',
  }

  const hoverStyles = hover ? 'cursor-pointer hover:shadow-[inset_0_0_0_2px_rgb(var(--fg))]' : ''

  return (
    <Tag
      className={cn(base, variants[variant], hoverStyles, className)}
      onClick={onClick}
      {...rest}
    >
      {children}
    </Tag>
  )
}
