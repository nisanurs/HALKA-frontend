const IMG_BASE = 'https://picsum.photos/seed'

export default function FeatureImageCard({ seed, title, subtitle, tilt = '', offset = '' }) {
  return (
    <div
      className={`group relative w-64 overflow-hidden rounded-2xl border border-plum/10 bg-white shadow-md shadow-plum/10 transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-xl hover:shadow-rose/20 ${tilt} ${offset}`}
    >
      <div className="relative h-36 overflow-hidden">
        <img
          src={`${IMG_BASE}/${seed}/400/300`}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/70 via-plum/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="relative px-4 py-3">
        <h3 className="font-display text-lg italic text-plum transition-colors duration-300 group-hover:text-rose-dark">
          {title}
        </h3>
        <p className="mt-0.5 text-xs text-ink/55">{subtitle}</p>
      </div>

      {/* a little rose corner that peeks out on hover, like a sticker */}
      <span className="pointer-events-none absolute -right-2 -top-2 h-6 w-6 rotate-45 rounded-sm bg-rose opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100" />
    </div>
  )
}