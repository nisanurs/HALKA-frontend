import { useState } from 'react'
import StarRating from './StarRating'

export default function ReviewForm({
  initialText = '',
  initialRating = 5,
  onSubmit,
  onCancel,
  submitLabel = 'Yorumu paylaş',
}) {
  const [text, setText] = useState(initialText)
  const [rating, setRating] = useState(initialRating)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim()) {
      setError('Yorumun boş olamaz.')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      await onSubmit({ text: text.trim(), rating })
      if (!initialText) setText('') // yeni yorum formunu temizle, düzenlemede kalsın
    } catch (err) {
      setError(err.response?.data?.message || 'Yorum kaydedilemedi, tekrar dener misin?')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-blush bg-white/70 p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-medium text-plum">Puanın</span>
        <StarRating value={rating} onChange={setRating} />
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        placeholder="Bu etkinlik nasıldı, kısaca anlatır mısın?"
        className="w-full resize-none rounded-xl border border-plum/15 bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-rose focus:outline-none"
      />

      {error && <p className="mt-2 text-xs text-rose-dark">{error}</p>}

      <div className="mt-3 flex items-center gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-rose px-4 py-1.5 text-sm text-cream shadow-sm shadow-rose/30 transition-colors hover:bg-rose-dark disabled:opacity-50"
        >
          {submitting ? 'kaydediliyor…' : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full px-4 py-1.5 text-sm text-plum/60 transition-colors hover:text-plum"
          >
            vazgeç
          </button>
        )}
      </div>
    </form>
  )
}
