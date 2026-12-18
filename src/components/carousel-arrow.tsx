import { cn } from '@/lib/utils'

type CarouselArrowProps = {
  direction: 'prev' | 'next'
  label: string
  onClick: () => void
  tone?: 'light' | 'red'
  className?: string
}

export function CarouselArrow({
  direction,
  label,
  onClick,
  tone = 'light',
  className,
}: CarouselArrowProps) {
  const isRed = tone === 'red'

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'absolute top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border shadow-lg backdrop-blur-sm transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none motion-reduce:hover:scale-100',
        isRed
          ? 'border-white bg-[#b60d18] text-white shadow-[0_10px_15px_-3px_rgba(16,42,63,0.35),0_4px_6px_-4px_rgba(16,42,63,0.3)] outline-[#b60d18] hover:bg-[#c90f1b]'
          : 'border-white/70 bg-white/95 text-[#b60d18] shadow-[0_10px_15px_-3px_rgba(40,0,0,0.35),0_4px_6px_-4px_rgba(40,0,0,0.3)] outline-white hover:bg-white',
        className,
      )}
    >
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d={direction === 'prev' ? 'M15 18l-6-6 6-6' : 'M9 6l6 6-6 6'}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
        />
      </svg>
    </button>
  )
}
