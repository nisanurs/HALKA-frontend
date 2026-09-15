import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import EventDetail from './pages/EventDetail'
import EventForm from './pages/EventForm'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/etkinlik/:id" element={<EventDetail />} />
          <Route path="/giris" element={<Login />} />
          <Route path="/kayit" element={<Register />} />

          <Route
            path="/etkinlik/olustur"
            element={
              <ProtectedRoute>
                <EventForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/etkinlik/:id/duzenle"
            element={
              <ProtectedRoute>
                <EventForm />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="border-t border-plum/10 py-6 text-center text-xs text-plum/40">
        HALKA — etkinlikleri keşfet, anlat, paylaş.
      </footer>
    </div>
  )
}
