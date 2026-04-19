import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const [searchParams, setSearchParams] = useState({
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    location: '',
    radius: '500m'
  })

  // Mock data de vagas
  const mockListings = [
    {
      id: 1,
      title: 'Garagem Coberta - Rua das Flores',
      location: 'Centro, Porto Alegre',
      type: 'Garagem',
      price: 40,
      rating: 4.9,
      reviews: 45,
      distance: '0.5 km',
      emoji: '🏚️'
    },
    {
      id: 2,
      title: 'Vaga Descoberta - Bom Fim',
      location: 'Bom Fim, Porto Alegre',
      type: 'Descoberta',
      price: 25,
      rating: 4.5,
      reviews: 28,
      distance: '0.8 km',
      emoji: '🅿️'
    },
    {
      id: 3,
      title: 'Vaga em Prédio - Auxiliadora',
      location: 'Auxiliadora, Porto Alegre',
      type: 'Prédio',
      price: 35,
      rating: 4.9,
      reviews: 62,
      distance: '1.2 km',
      emoji: '🏗️'
    },
    {
      id: 4,
      title: 'Garagem Climatizada - Centro',
      location: 'Centro, Porto Alegre',
      type: 'Premium',
      price: 50,
      rating: 4.8,
      reviews: 34,
      distance: '0.3 km',
      emoji: '🚗'
    },
    {
      id: 5,
      title: 'Vaga Segura com Portaria 24h',
      location: 'Moinhos de Vento, Porto Alegre',
      type: 'Segura',
      price: 45,
      rating: 4.9,
      reviews: 51,
      distance: '2.1 km',
      emoji: '🔐'
    },
    {
      id: 6,
      title: 'Garagem Bem Iluminada - Praia',
      location: 'Praia de Belas, Porto Alegre',
      type: 'Iluminada',
      price: 30,
      rating: 4.6,
      reviews: 19,
      distance: '1.8 km',
      emoji: '💡'
    }
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    // TODO: Implementar busca real com Firebase
    console.log('Searching with params:', searchParams)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 text-center bg-gradient-to-br from-primary-50 to-success-50">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold text-primary-500 mb-4">
            Reserve aqui, pague no estacionamento
          </h1>
          <p className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto">
            Encontre vagas seguras e garantidas na cidade, sem estresse e sem perder tempo.
          </p>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-neutral-50 py-10 -mt-10 relative z-10 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white p-8 rounded-lg shadow-primary border border-primary-100">
            <form onSubmit={handleSearch}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-bold text-primary-500 mb-2 uppercase tracking-wide">
                    Data de Entrada
                  </label>
                  <input
                    type="date"
                    value={searchParams.startDate}
                    onChange={(e) => setSearchParams({...searchParams, startDate: e.target.value})}
                    className="w-full px-3 py-2 border border-neutral-300 rounded focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary-500 mb-2 uppercase tracking-wide">
                    Data de Saída
                  </label>
                  <input
                    type="date"
                    value={searchParams.endDate}
                    onChange={(e) => setSearchParams({...searchParams, endDate: e.target.value})}
                    className="w-full px-3 py-2 border border-neutral-300 rounded focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary-500 mb-2 uppercase tracking-wide">
                    Localização
                  </label>
                  <input
                    type="text"
                    placeholder="Bairro ou endereço"
                    value={searchParams.location}
                    onChange={(e) => setSearchParams({...searchParams, location: e.target.value})}
                    className="w-full px-3 py-2 border border-neutral-300 rounded focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-primary-500 mb-2 uppercase tracking-wide">
                    Raio de Busca
                  </label>
                  <select
                    value={searchParams.radius}
                    onChange={(e) => setSearchParams({...searchParams, radius: e.target.value})}
                    className="w-full px-3 py-2 border border-neutral-300 rounded focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  >
                    <option>Até 500m</option>
                    <option>Até 1km</option>
                    <option>Até 5km</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 px-6 py-2 bg-success-500 text-white rounded font-semibold hover:bg-success-600 transition"
                >
                  🔍 Pesquisar
                </button>
                <button
                  type="button"
                  onClick={() => setSearchParams({startDate: '', endDate: '', location: '', radius: '500m'})}
                  className="flex-1 px-6 py-2 bg-primary-50 text-primary-500 rounded font-semibold border border-primary-500 hover:bg-primary-500 hover:text-white transition"
                >
                  Limpar
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Listings Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-primary-500 mb-2">
              Vagas disponíveis em Porto Alegre
            </h2>
            <p className="text-neutral-600">
              {mockListings.length} vagas encontradas para suas datas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockListings.map((listing) => (
              <Link
                key={listing.id}
                to={`/vaga/${listing.id}`}
                className="border border-primary-100 rounded-lg overflow-hidden hover:shadow-lg hover:-translate-y-1 transition group"
              >
                {/* Image */}
                <div className="w-full h-48 bg-gradient-to-br from-primary-50 to-success-50 flex items-center justify-center relative">
                  <span className="text-5xl">{listing.emoji}</span>
                  <span className="absolute top-3 right-3 bg-success-500 text-white px-3 py-1 rounded text-xs font-semibold uppercase">
                    {listing.type}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-base font-semibold text-primary-500 mb-2 line-clamp-2 group-hover:text-primary-600">
                    {listing.title}
                  </h3>
                  <p className="text-neutral-600 text-sm mb-3">
                    {listing.location}
                  </p>

                  {/* Info */}
                  <div className="flex justify-between items-center mb-4 pb-4 border-b border-neutral-200">
                    <span className="text-xs text-neutral-600">
                      <span className="text-success-500 font-semibold">★</span> {listing.rating} ({listing.reviews})
                    </span>
                    <span className="text-xs font-semibold text-primary-500">
                      {listing.distance}
                    </span>
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <span className="text-2xl font-bold text-success-500">
                      R$ {listing.price}
                    </span>
                    <span className="text-neutral-600 text-xs">/dia</span>
                  </div>

                  {/* Button */}
                  <button className="w-full py-2 bg-primary-50 text-primary-500 rounded font-semibold border border-primary-500 hover:bg-primary-500 hover:text-white transition text-sm">
                    Ver detalhes
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary-500 text-center mb-16">
            Como funciona o Estacionei?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-6xl font-bold text-primary-100 mb-4">1</div>
              <h3 className="text-xl font-semibold text-primary-500 mb-3">Pesquisar vagas</h3>
              <p className="text-neutral-600">
                Use nosso mapa para encontrar vagas próximas ao seu destino, com detalhes e preços.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-primary-100 mb-4">2</div>
              <h3 className="text-xl font-semibold text-primary-500 mb-3">Reserve aqui</h3>
              <p className="text-neutral-600">
                Escolha a vaga, confirme sua reserva e estacione com segurança.
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-primary-100 mb-4">3</div>
              <h3 className="text-xl font-semibold text-primary-500 mb-3">Aproveite seu dia</h3>
              <p className="text-neutral-600">
                Chegue na sua vaga reservada sem filas ou preocupações.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-success-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-5xl mb-4">🔐</div>
              <h3 className="text-xl font-semibold text-primary-500 mb-3">Segurança Garantida</h3>
              <p className="text-neutral-600">
                Todas as vagas são verificadas e confiáveis. Reserve com segurança.
              </p>
            </div>
            <div>
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-semibold text-primary-500 mb-3">Melhores Preços</h3>
              <p className="text-neutral-600">
                Pague apenas pelo tempo que usar. Sem taxas ocultas ou surpresas.
              </p>
            </div>
            <div>
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-xl font-semibold text-primary-500 mb-3">Avaliações Reais</h3>
              <p className="text-neutral-600">
                Veja avaliações honestas de outros usuários antes de reservar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-success-500 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Pronto para estacionar melhor?</h2>
          <p className="text-lg mb-8 opacity-90">
            Junte-se a milhares de motoristas satisfeitos em Porto Alegre.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="px-8 py-3 bg-white text-primary-500 rounded font-semibold hover:bg-primary-50 transition">
              Buscar Vagas Agora
            </button>
            <button className="px-8 py-3 border-2 border-white text-white rounded font-semibold hover:bg-white hover:text-primary-500 transition">
              Anunciar Vaga
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
