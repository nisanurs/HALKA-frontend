import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register(form.username, form.email, form.password)
      navigate('/', { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || 'Kayıt oluşturulamadı, bilgileri kontrol eder misin?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-6 py-12">
      <p className="mb-1 text-xs uppercase tracking-widest text-rose">aramıza katıl</p>
      <h1 className="mb-8 font-display text-4xl italic text-plum">Kayıt ol</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm text-plum/80">
          Kullanıcı adı
          <input
            type="text"
            name="username"
            required
            value={form.username}
            onChange={handleChange}
            className="rounded-xl border border-plum/15 bg-white px-4 py-2.5 text-ink focus:border-rose focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-plum/80">
          E-posta
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            className="rounded-xl border border-plum/15 bg-white px-4 py-2.5 text-ink focus:border-rose focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-plum/80">
          Şifre
          <input
            type="password"
            name="password"
            required
            minLength={6}
            value={form.password}
            onChange={handleChange}
            className="rounded-xl border border-plum/15 bg-white px-4 py-2.5 text-ink focus:border-rose focus:outline-none"
          />
        </label>

        {error && <p className="text-sm text-rose-dark">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 rounded-full bg-rose px-5 py-2.5 text-sm font-medium text-cream shadow-sm shadow-rose/30 transition-colors hover:bg-rose-dark disabled:opacity-50"
        >
          {loading ? 'oluşturuluyor…' : 'Hesap oluştur'}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink/60">
        Zaten bir hesabın var mı?{' '}
        <Link to="/giris" className="font-medium text-rose hover:text-rose-dark">
          Giriş yap
        </Link>
      </p>
    </div>
  )
}
