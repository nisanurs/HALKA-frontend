import { useState } from 'react'
import StarRating from './StarRating'
import ReviewForm from './ReviewForm'
import { useAuth } from '../context/AuthContext'

function reviewOwnerId(review) {
  if (!review.user) return null
  // Kullanıcı ID'si string mi, nesne içinde _id mi yoksa id mi kontrol ediyoruz:
  if (typeof review.user === 'string') return review.user
  return review.user._id || review.user.id || null
}

function reviewOwnerName(review) {
  if (!review.user) return 'bir katılımcı'
  return typeof review.user === 'string' ? 'bir katılımcı' : review.user.username
}

export default function ReviewList({ reviews, onUpdate, onDelete }) {
  const { user } = useAuth()
  const [editingId, setEditingId] = useState(null)

  if (!reviews || reviews.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-plum/20 px-5 py-8 text-center text-sm text-ink/50">
        Henüz yorum yok — ilk yorumu sen bırak.
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-3">
      {reviews.map((review) => {
        // Oturum açan kullanıcının ID'sini _id veya id olarak güvenle alıyoruz
        const currentUserId = user?._id || user?.id
        const ownerId = reviewOwnerId(review)

        // Artık karşılaştırma çok daha güvenli!
        const isOwner = Boolean(currentUserId && ownerId && currentUserId === ownerId)
        const isEditing = editingId === review._id

        return (
          <li key={review._id} className="rounded-2xl border border-plum/10 bg-white p-4">
            {isEditing ? (
              <ReviewForm
                initialText={review.text}
                initialRating={review.rating}
                submitLabel="Güncelle"
                onCancel={() => setEditingId(null)}
                onSubmit={async (data) => {
                  await onUpdate(review._id, data)
                  setEditingId(null)
                }}
              />
            ) : (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-plum">{reviewOwnerName(review)}</p>
                    <StarRating value={review.rating} readOnly size={14} />
                  </div>

                  {isOwner && (
                    <div className="flex shrink-0 gap-3 text-xs">
                      <button
                        onClick={() => setEditingId(review._id)}
                        className="text-plum/60 hover:text-rose"
                      >
                        Düzenle
                      </button>
                      <button
                        onClick={() => onDelete(review._id)}
                        className="text-plum/60 hover:text-rose-dark"
                      >
                        Sil
                      </button>
                    </div>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{review.text}</p>
              </>
            )}
          </li>
        )
      })}
    </ul>
  )
}