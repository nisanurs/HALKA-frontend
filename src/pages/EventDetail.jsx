import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { eventsAPI, reviewsAPI } from '../api/api'
import { useAuth } from '../context/AuthContext'
import ReviewForm from '../components/ReviewForm'
import ReviewList from '../components/ReviewList'

const MONTHS = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
]

function formatDateTime(dateStr, timeStr) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return `${dateStr} ${timeStr || ''}`
  const dateFormatted = `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
  return timeStr ? `${dateFormatted} • Saat: ${timeStr}` : dateFormatted
}

function eventOwnerId(event) {
  const owner = event.creator ?? event.organizer ?? event.user
  if (!owner) return null
  return typeof owner === 'string' ? owner : owner._id
}

export default function EventDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()

  const [event, setEvent] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    setLoading(true)
    Promise.all([eventsAPI.getById(id), reviewsAPI.getByEvent(id)])
      .then(([eventRes, reviewsRes]) => {
        setEvent(eventRes.data.event ?? eventRes.data)
        setReviews(reviewsRes.data.reviews ?? reviewsRes.data)
      })
      .catch(() => setError('Bu etkinlik bulunamadı.'))
      .finally(() => setLoading(false))
  }, [id])

  const handleCreateReview = async (data) => {
    const res = await reviewsAPI.create(id, data)
    const newReview = res.data.review ?? res.data
    setReviews((prev) => [newReview, ...prev])
  }

  const handleUpdateReview = async (reviewId, data) => {
    const res = await reviewsAPI.update(id, reviewId, data)
    const updated = res.data.review ?? res.data
    setReviews((prev) => prev.map((r) => (r._id === reviewId ? { ...r, ...updated } : r)))
  }

  const handleDeleteReview = async (reviewId) => {
    if (!confirm('Bu yorumu silmek istediğine emin misin?')) return
    await reviewsAPI.remove(id, reviewId)
    setReviews((prev) => prev.filter((r) => r._id !== reviewId))
  }

  const handleDeleteEvent = async () => {
    if (!confirm('Etkinliği kalıcı olarak silmek istediğine emin misin?')) return
    setDeleting(true)
    try {
      await eventsAPI.remove(id)
      navigate('/')
    } catch {
      setDeleting(false)
      alert('Etkinlik silinemedi.')
    }
  }

  if (loading) {
    return <p className="px-6 py-20 text-center text-sm text-plum/50">etkinlik getiriliyor…</p>
  }

  if (error || !event) {
    return (
      <div className="mx-auto max-w-xl px-6 py-20 text-center">
        <p className="font-display text-2xl italic text-plum">{error || 'Bir şeyler ters gitti.'}</p>
        <Link to="/" className="mt-4 inline-block text-sm text-rose hover:text-rose-dark">
          ← Etkinliklere dön
        </Link>
      </div>
    )
  }

  const isOwner = user && eventOwnerId(event) === user._id

  // Tarih kontrolü (Geçmiş etkinlik mi?)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const eventDate = new Date(event.date)
  const isPast = eventDate < today

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <Link to="/" className="mb-6 inline-block text-sm text-plum/50 hover:text-rose">
        ← Tüm etkinlikler
      </Link>

      {/* Geçmiş etkinlikse kartı gri/soluk tonlara büründürüyoruz */}
      <div className={`rounded-3xl border p-8 shadow-sm transition-all ${isPast
          ? 'border-stone-200 bg-stone-50/80 text-stone-600 grayscale-[30%]'
          : 'border-plum/10 bg-white shadow-plum/5'
        }`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <p className={`text-xs uppercase tracking-widest ${isPast ? 'text-stone-400' : 'text-rose'}`}>
                {formatDateTime(event.date, event.time)}
              </p>
              {isPast && (
                <span className="rounded-full bg-stone-200 px-2.5 py-0.5 text-[10px] font-medium text-stone-600">
                  Geçmiş Zaman
                </span>
              )}
            </div>
            <h1 className={`mt-1 font-display text-3xl italic ${isPast ? 'text-stone-700' : 'text-plum'}`}>
              {event.title}
            </h1>
            <p className="mt-1 flex items-center gap-1 text-sm text-ink/55">
              <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
                <path
                  d="M6 0C3.5 0 1.5 2 1.5 4.5c0 3.4 4 7.2 4.2 7.4a.5.5 0 0 0 .6 0c.2-.2 4.2-4 4.2-7.4C10.5 2 8.5 0 6 0Zm0 6.3a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6Z"
                  fill={isPast ? '#A8A29E' : '#E85D75'}
                />
              </svg>
              {event.location}
            </p>
          </div>

          {isOwner && (
            <div className="flex shrink-0 gap-3 text-xs">
              <Link
                to={`/etkinlik/${id}/duzenle`}
                className="rounded-full border border-plum/20 px-3 py-1.5 text-plum hover:border-rose hover:text-rose"
              >
                Düzenle
              </Link>
              <button
                onClick={handleDeleteEvent}
                disabled={deleting}
                className="rounded-full border border-plum/20 px-3 py-1.5 text-plum hover:border-rose-dark hover:text-rose-dark disabled:opacity-50"
              >
                {deleting ? 'siliniyor…' : 'Sil'}
              </button>
            </div>
          )}
        </div>

       <p className="mt-6 whitespace-pre-line break-words overflow-hidden text-ink/75">{event.description}</p>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 font-display text-2xl italic text-plum">
          Yorumlar <span className="text-base not-italic text-ink/40">({reviews.length})</span>
        </h2>

        {isAuthenticated ? (
          <div className="mb-6">
            <ReviewForm onSubmit={handleCreateReview} />
          </div>
        ) : (
          <p className="mb-6 rounded-2xl border border-dashed border-plum/20 px-5 py-4 text-sm text-ink/55">
            Yorum bırakmak için{' '}
            <Link to="/giris" className="font-medium text-rose hover:text-rose-dark">
              giriş yapmalısın
            </Link>
            .
          </p>
        )}

        <ReviewList
          reviews={reviews}
          onUpdate={handleUpdateReview}
          onDelete={handleDeleteReview}
        />
      </section>
    </div>
  )
}