import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-6xl italic text-blush">404</p>
      <h1 className="mt-2 font-display text-2xl italic text-plum">Burada bir şey yok</h1>
      <p className="mt-2 text-sm text-ink/55">Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.</p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-rose px-5 py-2 text-sm text-cream shadow-sm shadow-rose/30 hover:bg-rose-dark"
      >
        Ana sayfaya dön
      </Link>
    </div>
  )
}
