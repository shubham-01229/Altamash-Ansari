// src/components/ui/FloatingPanel.jsx
// Stacked felt panel (two offset layers behind a front panel), green-room palette.

import { cn } from '../../utils/cn'

export default function FloatingPanel({ children, className }) {
  return (
    <div className={cn('relative w-full', className)}>
      {/* Back layer 2 — furthest */}
      <div
        className="absolute inset-0 rounded-4xl"
        style={{
          transform: 'scale(0.9) translateY(26px)',
          background: 'rgba(227,207,158,0.025)',
          border: '1px solid rgba(227,207,158,0.08)',
          zIndex: 1,
        }}
      />
      {/* Back layer 1 */}
      <div
        className="absolute inset-0 rounded-4xl"
        style={{
          transform: 'scale(0.95) translateY(13px)',
          background: 'rgba(227,207,158,0.035)',
          border: '1px solid rgba(227,207,158,0.11)',
          zIndex: 2,
        }}
      />
      {/* Main front panel */}
      <div
        className="relative rounded-4xl overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #16352A 0%, #10291F 60%, #0B1F19 100%)',
          border: '1px solid rgba(227,207,158,0.16)',
          boxShadow: '0 40px 80px -30px rgba(0,0,0,0.65)',
          zIndex: 3,
        }}
      >
        {children}
      </div>
    </div>
  )
}
