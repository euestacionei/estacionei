import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function ListingDetail() {
  const { id } = useParams()
  const [showReservationModal, setShowReservationModal] = useState(false)

  // Mock listing data
  const listing = {
    id: 1,
    title: 'Garagem Coberta - Rua das Flores',
    location: 'Centro, Porto Alegre',
    distance: '0.5 km',
    rating: 4.9,
    reviews: 45,
    price: 40,
    type: 'Garagem Coberta',
    description: 'Garagem coberta segura e bem cuidada no coração do Centro. Perfeita para quem quer estacionar com tranquilidade. Acesso 24 horas, câmeras de segurança, iluminação completa e portaria monitorada.',
    features: ['Coberta', 'Câmeras', 'Acesso 24h', 'Portaria', 'Iluminada', 'Acessibilidade'],
    owner: {
      name: 'João Silva',
      rating: 4.9,
      reviews: 45,
      avatar: 'JS'
    },
    reviews_list: [
      {
        id: 1,
        author: 'Maria Silva',
        rating: 5,
        text: 'Excelente espaço! Lugar seguro e bem cuidado. Recomendo!',
        date: '21 de abril de 2025'
      },
      {
        id: 2,
        author: 'Carlos Mendes',
        rating: 5,
        text: 'Ótima localização, perfeito para quem trabalha no Centro.',
        date: '18 de abril de 2025'
      }
    ]
  }

  return (
    <div>
      {/* Hero Image */}
      <div className="h-96 bg-gradient-to-br from-primary-50 to-success-50 flex items-center justify-center text-9xl">
        🏚️
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main */}
          <div className="lg:col-span-2">
            <h1 className="text-4xl font-bold text-primary-500 mb-3">
              {listing.title}
            </h1>
            <p className="text-neutral-600 text-sm mb-4">
              {listing.location} • {listing.distance} do seu destino
            </p>

            <div className="flex items-center gap-2 mb-6">
              <span className="text-success-500 font-semibold text-lg">★</span>
              <span className="text-lg font-semibold text-neutral-700">
                {listing.rating} ({listing.reviews} avaliações)
              </span>
            </div>

            <p className="text-neutral-600 leading-relaxed mb-8 text-lg">
              {listing.description}
            </p>

            {/* Features */}
            <div className="mb-12">
              <h3 className="text-sm font-bold text-primary-500 mb-4 uppercase tracking-wide">
                Características
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {listing.features.map((feature, idx) => (
                  <div key={idx} className="text-neutral-600 flex items-center gap-2">
                    <span className="text-success-500 font-bold">✓</span>
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <h3 className="text-xl font-bold text-primary-500 mb-6">
                Avaliações
              </h3>
              <div className="space-y-6">
                {listing.reviews_list.map((review) => (
                  <div key={review.id} className="pb-6 border-b border-neutral-200">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-success-500 flex-shrink-0"></div>
                      <div className="flex-grow">
                        <div className="font-semibold text-primary-500 mb-1">
                          {review.author}
                        </div>
                        <div className="text-success-500 font-semibold text-sm mb-2">
                          {'★'.repeat(review.rating)}
                        </div>
                        <p className="text-neutral-600 text-sm mb-2">
                          {review.text}
                        </p>
                        <p className="text-neutral-500 text-xs">
                          {review.date}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Price Box */}
            <div className="bg-gradient-to-br from-success-50 to-primary-50 p-6 rounded-lg border border-success-200 mb-6 sticky top-24">
              <div className="text-4xl font-bold text-success-500 mb-1">
                R$ {listing.price}
              </div>
              <div className="text-neutral-600 text-sm mb-6">
                por dia
              </div>
              <button
                onClick={() => setShowReservationModal(true)}
                className="w-full px-6 py-3 bg-success-500 text-white rounded font-semibold hover:bg-success-600 transition mb-3"
              >
                Reservar agora
              </button>
              <button className="w-full px-6 py-2 bg-white text-primary-500 rounded font-semibold border border-primary-500 hover:bg-primary-500 hover:text-white transition">
                Ver calendário
              </button>
            </div>

            {/* Owner Box */}
            <div className="bg-primary-50 p-6 rounded-lg border border-primary-200">
              <div className="text-xs font-bold text-primary-500 mb-4 uppercase tracking-wide">
                Proprietário
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-success-500 flex items-center justify-center text-white font-bold text-sm">
                  {listing.owner.avatar}
                </div>
                <div>
                  <div className="font-bold text-primary-500">
                    {listing.owner.name}
                  </div>
                  <div className="text-xs text-neutral-600">
                    ⭐ {listing.owner.rating} ({listing.owner.reviews} avaliações)
                  </div>
                </div>
              </div>
              <button className="w-full py-2 bg-white text-primary-500 rounded font-semibold border border-primary-500 hover:bg-primary-500 hover:text-white transition text-sm">
                Enviar mensagem
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reservation Modal */}
      {showReservationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-8">
            <h2 className="text-2xl font-bold text-primary-500 mb-6">
              Confirmar Reserva
            </h2>

            <div className="bg-neutral-50 p-4 rounded-lg mb-6 space-y-4">
              <div>
                <div className="text-xs text-neutral-600 font-bold uppercase mb-1">Vaga</div>
                <div className="font-semibold text-neutral-800">{listing.title}</div>
              </div>
              <div>
                <div className="text-xs text-neutral-600 font-bold uppercase mb-1">Data Entrada</div>
                <div className="font-semibold text-neutral-800">20/04/2025 - 14:00</div>
              </div>
              <div>
                <div className="text-xs text-neutral-600 font-bold uppercase mb-1">Data Saída</div>
                <div className="font-semibold text-neutral-800">21/04/2025 - 14:00</div>
              </div>
              <div>
                <div className="text-xs text-neutral-600 font-bold uppercase mb-1">Duração</div>
                <div className="font-semibold text-neutral-800">1 dia</div>
              </div>
              <div className="border-t border-neutral-200 pt-4">
                <div className="text-xs text-neutral-600 font-bold uppercase mb-1">Preço</div>
                <div className="text-2xl font-bold text-success-500">R$ 40,00</div>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-bold text-primary-500 mb-2 uppercase">
                Placa do Veículo (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ex: ABC-1234"
                className="w-full px-3 py-2 border border-neutral-300 rounded focus:outline-none focus:border-primary-500"
              />
            </div>

            <div className="mb-6">
              <label className="block text-xs font-bold text-primary-500 mb-2 uppercase">
                Mensagem (Opcional)
              </label>
              <textarea
                placeholder="Deixe uma mensagem ao proprietário..."
                className="w-full px-3 py-2 border border-neutral-300 rounded focus:outline-none focus:border-primary-500 resize-none h-20"
              />
            </div>

            <button className="w-full py-3 bg-success-500 text-white rounded font-semibold hover:bg-success-600 transition mb-2">
              ✓ Confirmar Reserva
            </button>
            <button
              onClick={() => setShowReservationModal(false)}
              className="w-full py-2 bg-neutral-200 text-neutral-700 rounded font-semibold hover:bg-neutral-300 transition"
            >
              ← Voltar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
