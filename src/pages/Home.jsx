import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { eventsAPI } from '../api/api'
import EventCard from '../components/EventCard'
import FeatureImageCard from '../components/FeatureImageCard'
import { useAuth } from '../context/AuthContext'

const CATEGORIES = [
  {
    seed: 'atolye-buluşma',
    title: 'Yaratıcı Atölyeler',
    subtitle: 'Sanat, seramik ve el becerisi buluşmaları',
    tilt: '-rotate-2',
    offset: '',
  },
  {
    seed: 'kosu-buluşma',
    title: 'Açık Hava Koşuları',
    subtitle: 'Sahil boyu sabah koşuları ve antrenmanlar',
    tilt: 'rotate-1',
    offset: 'translate-x-10 -mt-6',
  },
  {
    seed: 'kitap-buluşma',
    title: 'Kitap & Sohbet Kulübü',
    subtitle: 'Kahve eşliğinde derin edebiyat sohbetleri',
    tilt: '-rotate-1',
    offset: '-mt-6',
  },
]

export default function Home() {
  const { isAuthenticated } = useAuth()
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    eventsAPI
      .getAll()
      .then((res) => setEvents(res.data.events ?? res.data))
      .catch(() => setError('Etkinlikler yüklenemedi. Backend çalışıyor mu?'))
      .finally(() => setLoading(false))
  }, [isAuthenticated])

  // --- GİRİŞ YAPMAMIŞ ZİYARETÇİLER İÇİN TANITIM SAYFASI ---
  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <span className="w-max rounded-full bg-rose/10 px-3 py-1 text-xs uppercase tracking-widest text-rose">
              sosyal buluşma platformu
            </span>
            <h1 className="font-display text-5xl italic leading-[1.1] text-plum sm:text-6xl">
              Şehrindeki ritmi yakala, anılar biriktir.
            </h1>
            <p className="max-w-md text-base leading-relaxed text-ink/70">
              Atölyelerden açık hava koşularına, kitap kulüplerinden doğa yürüyüşlerine kadar
              ilgi alanına uygun etkinlikleri keşfet. Kendi buluşmanı kur, insanları etrafında
              topla ve topluluğun bir parçası ol.
            </p>

            <div className="flex flex-col items-start gap-3 pt-2">
              <Link
                to="/kayit"
                className="rounded-full bg-rose px-7 py-3 text-sm font-medium text-cream shadow-sm shadow-rose/30 transition-colors hover:bg-rose-dark"
              >
                Hemen ücretsiz katıl
              </Link>
              <p className="text-sm text-ink/50">
                Zaten bir hesabın var mı?{' '}
                <Link to="/giris" className="font-medium text-rose hover:text-rose-dark">
                  giriş yap
                </Link>
              </p>
            </div>
          </div>

          {/* İnteraktif fotoğraf kolajı */}
          <div className="relative flex flex-col items-center pb-6 pl-6 pt-2 lg:items-start">
            {CATEGORIES.map((cat) => (
              <FeatureImageCard
                key={cat.seed}
                seed={cat.seed}
                title={cat.title}
                subtitle={cat.subtitle}
                tilt={cat.tilt}
                offset={cat.offset}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  // --- GİRİŞ YAPMIŞ KULLANICILAR İÇİN ETKİNLİK AKIŞI ---
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const activeEvents = events.filter((event) => new Date(event.date) >= today)
  const pastEvents = events.filter((event) => new Date(event.date) < today)

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <section className="mb-14 max-w-xl">
        <p className="mb-2 text-xs uppercase tracking-widest text-rose">buluşma zamanı</p>
        <h1 className="font-display text-5xl italic leading-[1.1] text-plum">
          Bu hafta neler oluyor?
        </h1>
        <p className="mt-4 text-ink/65">
          Etrafındaki atölyelerden konser gecelerine, kitap kulüplerinden pikniklere — katılmak
          istediğin bir şey mutlaka vardır. Bir tanesine yorum bırak veya kendi etkinliğini kur!
        </p>
      </section>

      {loading && <p className="text-sm text-plum/50">etkinlikler getiriliyor…</p>}

      {error && (
        <p className="rounded-2xl border border-rose/30 bg-rose/5 px-5 py-4 text-sm text-rose-dark">
          {error}
        </p>
      )}

      {!loading && !error && events.length === 0 && (
        <div className="rounded-2xl border border-dashed border-plum/20 px-6 py-14 text-center">
          <p className="font-display text-xl italic text-plum">Henüz bir etkinlik yok</p>
          <p className="mt-2 text-sm text-ink/55">İlk etkinliği sen oluşturarak başlat.</p>
        </div>
      )}

      {activeEvents.length > 0 && (
        <div className="mb-14">
          <h2 className="mb-6 font-display text-2xl italic text-plum">Aktif Buluşmalar</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {activeEvents.map((event, i) => (
              <EventCard key={event._id} event={event} index={i} />
            ))}
          </div>
        </div>
      )}

      {pastEvents.length > 0 && (
        <div>
          <h2 className="mb-6 font-display text-2xl italic text-plum/50">
            Tamamlanan Buluşmalar
          </h2>
          <div className="grid grid-cols-1 gap-5 opacity-75 sm:grid-cols-2">
            {pastEvents.map((event, i) => (
              <EventCard key={event._id} event={event} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}