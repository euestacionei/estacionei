import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export default function Header() {
  const user = useAuthStore((state) => state.user)

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-primary-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🅿️</span>
            <span className="text-2xl font-bold text-primary-500">Estacionei</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex gap-8 items-center">
            <a href="#buscar" className="text-neutral-600 hover:text-primary-500 text-sm font-medium transition">
              Buscar
            </a>
            <Link to="/anunciar" className="text-neutral-600 hover:text-primary-500 text-sm font-medium transition">
              Anunciar
            </Link>
            {user && (
              <>
                <Link to="/reservas" className="text-neutral-600 hover:text-primary-500 text-sm font-medium transition">
                  Minhas Reservas
                </Link>
                <Link to="/mensagens" className="text-neutral-600 hover:text-primary-500 text-sm font-medium transition">
                  Mensagens
                </Link>
              </>
            )}
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            {!user ? (
              <>
                <Link to="/login" className="text-neutral-600 hover:text-primary-500 text-sm font-medium">
                  Entrar
                </Link>
                <Link to="/register" className="px-6 py-2 bg-success-500 text-white rounded text-sm font-semibold hover:bg-success-600 transition">
                  Cadastro
                </Link>
              </>
            ) : (
              <Link to="/perfil" className="px-6 py-2 bg-primary-50 text-primary-500 rounded text-sm font-semibold border border-primary-500 hover:bg-primary-500 hover:text-white transition">
                Meu Perfil
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
