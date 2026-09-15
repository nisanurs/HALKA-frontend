import { Link } from 'react-router-dom'

const MONTHS = [
  'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz',
  'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara',
]

function formatDay(dateStr) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return { day: '--', month: '---' }
  return { day: d.getDate(), month: MONTHS[d.getMonth()] }
}

export default function EventCard({ event, index = 0 }) {
  const { day, month } = formatDay(event.date)
  const tilt = index % 3 === 0 ? '-rotate-1' : index % 3 === 1 ? 'rotate-0' : 'rotate-1'

  return (
    <Link
      to={`/etkinlik/${event._id}`}
      className={`group relative flex overflow-hidden rounded-2xl border border-plum/10 bg-white shadow-sm shadow-plum/5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-rose/15 ${tilt} hover:rotate-0`}
    >
      {/* date stub */}
      <div className="relative flex w-24 shrink-0 flex-col items-center justify-center bg-plum py-5 text-cream">
        <span className="font-display text-3xl leading-none">{day}</span>
        <span className="mt-1 text-xs uppercase tracking-widest text-blush/80">{month}</span>
      </div>

      {/* perforation */}
      <div className="ticket-notch relative w-px bg-transparent">
        <div className="absolute inset-y-2 left-1/2 -translate-x-1/2 border-l border-dashed border-plum/20" />
      </div>

      {/* info */}
      <div className="flex flex-1 flex-col justify-center gap-1.5 px-5 py-4">
        <h3 className="font-display text-lg text-plum group-hover:text-rose-dark">
          {event.title}
        </h3>
        <p className="line-clamp-2 text-sm text-ink/60">{event.description}</p>
        <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M6 0C3.5 0 1.5 2 1.5 4.5c0 3.4 4 7.2 4.2 7.4a.5.5 0 0 0 .6 0c.2-.2 4.2-4 4.2-7.4C10.5 2 8.5 0 6 0Zm0 6.3a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6Z"
              fill="#E85D75"
            />
          </svg>
          {event.location}
        </p>
      </div>
    </Link>
  )
}
