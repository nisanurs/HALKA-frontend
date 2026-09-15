export default function StarRating({ value, onChange, readOnly = false, size = 18 }) {
  const stars = [1, 2, 3, 4, 5]

  return (
    <div className="flex items-center gap-0.5">
      {stars.map((star) => {
        const filled = star <= value
        const Star = (
          <svg
            width={size}
            height={size}
            viewBox="0 0 20 20"
            fill={filled ? '#D4A574' : 'none'}
            stroke={filled ? '#D4A574' : '#D8C9CE'}
            strokeWidth="1.2"
          >
            <path d="M10 1.5l2.47 5.28 5.78.66-4.3 4.03 1.15 5.72L10 14.9l-5.1 2.29 1.15-5.72-4.3-4.03 5.78-.66L10 1.5Z" />
          </svg>
        )

        if (readOnly) {
          return <span key={star}>{Star}</span>
        }

        return (
          <button
            key={star}
            type="button"
            aria-label={`${star} yıldız`}
            onClick={() => onChange(star)}
            className="transition-transform hover:scale-110"
          >
            {Star}
          </button>
        )
      })}
    </div>
  )
}
