import { Star } from 'lucide-react'

// Reusable star rating. Read-only by default; pass `interactive` + `onChange` for input.
function StarRating({
  rating = 0,
  max = 5,
  size = 'h-4 w-4',
  interactive = false,
  onChange,
  className = '',
}) {
  return (
    <div className={`flex items-center gap-1 text-[#ffad33] ${className}`}>
      {Array.from({ length: max }, (_, index) => {
        const value = index + 1
        const filled = interactive ? value <= rating : value <= Math.round(rating)

        if (interactive) {
          return (
            <button
              aria-label={`Rate ${value} star${value > 1 ? 's' : ''}`}
              className="transition hover:scale-110"
              key={value}
              onClick={() => onChange?.(value)}
              type="button"
            >
              <Star className={size} fill={filled ? 'currentColor' : 'none'} strokeWidth={1.8} />
            </button>
          )
        }

        return (
          <Star
            aria-hidden="true"
            className={size}
            fill={filled ? 'currentColor' : 'none'}
            key={value}
            strokeWidth={1.8}
          />
        )
      })}
    </div>
  )
}

export default StarRating
