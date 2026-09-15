import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { eventsAPI } from '../api/api'

const emptyForm = { title: '', description: '', date: '', time: '', location: '' }
const todayStr = new Date().toISOString().split('T')[0]

export default function EventForm() {
  const { id } = useParams()
  const isEditing = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(isEditing)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isEditing) return
    eventsAPI
      .getById(id)
      .then((res) => {
        const event = res.data.event ?? res.data
        setForm({
          title: event.title ?? '',
          description: event.description ?? '',
          date: event.date ? event.date.slice(0, 10) : '',
          time: event.time ?? '',
          location: event.location ?? '',
        })
      })
      .catch(() => setError('Etkinlik bilgileri yüklenemedi.'))
      .finally(() => setLoading(false))
  }, [id, isEditing])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      if (isEditing) {
        await eventsAPI.update(id, form)
        navigate(`/etkinlik/${id}`)
      } else {
        const res = await eventsAPI.create(form)
        const created = res.data.event ?? res.data
        navigate(`/etkinlik/${created._id}`)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Etkinlik kaydedilemedi.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p className="px-6 py-20 text-center text-sm text-plum/50">yükleniyor…</p>
  }

  return (
    <div className="mx-auto max-w-xl px-6 py-14">
      <p className="mb-1 text-xs uppercase tracking-widest text-rose">
        {isEditing ? 'değişiklik zamanı' : 'yeni bir davet'}
      </p>
      <h1 className="mb-8 font-display text-4xl italic text-plum">
        {isEditing ? 'Etkinliği düzenle' : 'Etkinlik oluştur'}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm text-plum/80">
          Başlık
          <input
            type="text"
            name="title"
            required
            value={form.title}
            onChange={handleChange}
            placeholder="örn. Sahilde Gün Batımı Yogası"
            className="rounded-xl border border-plum/15 bg-white px-4 py-2.5 text-ink placeholder:text-ink/30 focus:border-rose focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-plum/80">
          Açıklama
          <textarea
            name="description"
            required
            rows={4}
            value={form.description}
            onChange={handleChange}
            placeholder="Katılımcıların bilmesi gerekenler..."
            className="resize-none rounded-xl border border-plum/15 bg-white px-4 py-2.5 text-ink placeholder:text-ink/30 focus:border-rose focus:outline-none"
          />
        </label>

        {/* Tarih, Saat ve Konum Alanları Yan Yana */}
        <div className="flex flex-col gap-4 sm:flex-row sm:gap-4">
          <label className="flex flex-1 flex-col gap-1.5 text-sm text-plum/80">
            Tarih
            <input
              type="date"
              min={todayStr}
              name="date"
              required
              value={form.date}
              onChange={handleChange}
              className="rounded-xl border border-plum/15 bg-white px-4 py-2.5 text-ink focus:border-rose focus:outline-none"
            />
          </label>

          <label className="flex flex-1 flex-col gap-1.5 text-sm text-plum/80">
            Saat
            <input
              type="time"
              name="time"
              required
              value={form.time}
              onChange={handleChange}
              className="rounded-xl border border-plum/15 bg-white px-4 py-2.5 text-ink focus:border-rose focus:outline-none"
            />
          </label>

          <label className="flex flex-1 flex-col gap-1.5 text-sm text-plum/80">
            Konum
            <input
              type="text"
              name="location"
              required
              value={form.location}
              onChange={handleChange}
              placeholder="örn. Moda Sahili"
              className="rounded-xl border border-plum/15 bg-white px-4 py-2.5 text-ink placeholder:text-ink/30 focus:border-rose focus:outline-none"
            />
          </label>
        </div>

        {error && <p className="text-sm text-rose-dark">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="mt-2 self-start rounded-full bg-rose px-6 py-2.5 text-sm font-medium text-cream shadow-sm shadow-rose/30 transition-colors hover:bg-rose-dark disabled:opacity-50"
        >
          {saving ? 'kaydediliyor…' : isEditing ? 'Değişiklikleri kaydet' : 'Etkinliği yayınla'}
        </button>
      </form>
    </div>
  )
}