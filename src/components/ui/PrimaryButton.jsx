// src/components/ui/PrimaryButton.jsx
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

/**
 * PrimaryButton — hard-edged block buttons (styles live in index.css)
 * variant: 'solid' (band text colour, fills cyan on hover) | 'ghost' (outlined) | 'glass' (= ghost)
 * size: 'sm' | 'md' | 'lg'
 */
export default function PrimaryButton({
  children,
  variant = 'solid',
  size = 'md',
  className,
  href,
  onClick,
  icon,
  ...rest
}) {
  const sizes = {
    sm: 'text-[13px] px-4 py-3',
    md: '',
    lg: 'text-[17px] px-8 py-[1.1rem]',
  }

  const variants = {
    solid: 'btn-primary',
    ghost: 'btn-ghost',
    glass: 'btn-ghost',
  }

  const cls = cn(variants[variant], sizes[size], className)

  const content = (
    <>
      {children}
      {icon && <span className="shrink-0">{icon}</span>}
    </>
  )

  if (href) {
    return (
      <motion.a href={href} className={cls} whileTap={{ scale: 0.98 }} {...rest}>
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button className={cls} onClick={onClick} whileTap={{ scale: 0.98 }} {...rest}>
      {content}
    </motion.button>
  )
}
