import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-plum/10 bg-cream/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">

        {/* Sol Taraf: Logo, Başlık ve Merhaba Yazısı Yan Yana */}
        <div className="flex items-center gap-4">
          <Link to="/" className="group flex items-center gap-2">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" className="shrink-0">
              <path
                d="M13 3c1 3.5 3.5 6 7 7-3.5 1-6 3.5-7 7-1-3.5-3.5-6-7-7 3.5-1 6-3.5 7-7Z"
                fill="#E85D75"
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </svg>
            <span className="font-display text-2xl italic text-plum">HALKA</span>
          </Link>

          {/* Merhaba Yazısı Logonun Hemen Yanında */}
          {isAuthenticated && (
            <span className="hidden text-sm text-plum/60 sm:inline">
              Merhaba, {user?.username ?? 'sen'}
            </span>
          )}
        </div>

        {/* Sağ Taraf: Navigasyon ve Butonlar */}
        <nav className="flex items-center gap-5 font-body text-sm">
          <Link to="/" className="text-plum/70 transition-colors hover:text-rose">
            Anasayfa
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/etkinlik/olustur"
                className="text-plum/70 transition-colors hover:text-rose"
              >
                Etkinlik oluştur
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-full border border-plum/20 px-4 py-1.5 text-plum transition-colors hover:border-rose hover:text-rose"
              >
                Çıkış yap
              </button>
            </>
          ) : (
            <>
              <Link to="/giris" className="text-plum/70 transition-colors hover:text-rose">
                Giriş yap
              </Link>
              <Link
                to="/kayit"
                className="rounded-full bg-rose px-4 py-1.5 text-cream shadow-sm shadow-rose/30 transition-colors hover:bg-rose-dark"
              >
                Kayıt ol
              </Link>
            </>
          )}
        </nav>

      </div>
    </header>
  )
}