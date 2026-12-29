// src/components/ui/SectionHeading.jsx
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'
import { fadeIn } from '../../hooks/useScrollReveal'

/**
 * SectionHeading — a big condensed headline with the subtitle set beside it,
 * not stacked under it. The overline becomes a sticker.
 * overline: string
 * heading:  string — main H2
 * subtitle: string — optional
 * align: 'left' | 'center'
 * size: 'lg' | 'md'
 */
export default function SectionHeading({
  overline,
  heading,
  subtitle,
  align = 'left',
  size = 'lg',
  className,
}) {
  const centered = align === 'center'
  const headingSize =
    size === 'lg'
      ? 'text-[clamp(3rem,8.5vw,7.5rem)]'
      : 'text-[clamp(2.5rem,5.5vw,4.75rem)]'

  return (
    <motion.div
      className={cn(
        centered
          ? 'flex flex-col items-center text-center gap-5'
          : 'grid gap-5 md:grid-cols-12 md:gap-8 items-end',
        className,
      )}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={fadeIn}
    >
      <div className={cn(!centered && (subtitle ? 'md:col-span-8' : 'md:col-span-12'))}>
        {overline && <span className="section-overline mb-5 -rotate-2">{overline}</span>}
        <h2 className={cn('text-white', headingSize)}>{heading}</h2>
      </div>

      {subtitle && (
        <p
          className={cn(
            'text-white/75 text-base md:text-[17px] leading-snug',
            centered ? 'max-w-xl' : 'md:col-span-4 max-w-sm md:pb-2',
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
