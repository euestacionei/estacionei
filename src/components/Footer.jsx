export default function Footer() {
  return (
    <footer className="bg-neutral-50 border-t-2 border-primary-500 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Sobre */}
          <div>
            <h4 className="text-sm font-bold text-primary-500 mb-4 uppercase tracking-wide">Sobre</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-neutral-600 text-sm hover:text-primary-500 transition">Como funciona</a></li>
              <li><a href="#" className="text-neutral-600 text-sm hover:text-primary-500 transition">Blog</a></li>
              <li><a href="#" className="text-neutral-600 text-sm hover:text-primary-500 transition">Contato</a></li>
            </ul>
          </div>

          {/* Para Motoristas */}
          <div>
            <h4 className="text-sm font-bold text-primary-500 mb-4 uppercase tracking-wide">Para Motoristas</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-neutral-600 text-sm hover:text-primary-500 transition">Buscar vagas</a></li>
              <li><a href="#" className="text-neutral-600 text-sm hover:text-primary-500 transition">FAQ</a></li>
              <li><a href="#" className="text-neutral-600 text-sm hover:text-primary-500 transition">Suporte</a></li>
            </ul>
          </div>

          {/* Para Proprietários */}
          <div>
            <h4 className="text-sm font-bold text-primary-500 mb-4 uppercase tracking-wide">Para Proprietários</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-neutral-600 text-sm hover:text-primary-500 transition">Anunciar vaga</a></li>
              <li><a href="#" className="text-neutral-600 text-sm hover:text-primary-500 transition">Dashboard</a></li>
              <li><a href="#" className="text-neutral-600 text-sm hover:text-primary-500 transition">Ganhe com a gente</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-bold text-primary-500 mb-4 uppercase tracking-wide">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-neutral-600 text-sm hover:text-primary-500 transition">Termos de Serviço</a></li>
              <li><a href="#" className="text-neutral-600 text-sm hover:text-primary-500 transition">Privacidade</a></li>
              <li><a href="#" className="text-neutral-600 text-sm hover:text-primary-500 transition">Cookies</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-neutral-200 pt-8 flex justify-between items-center flex-wrap gap-4">
          <p className="text-neutral-600 text-sm">© 2025 Estacionei. Todos os direitos reservados.</p>
          <p className="text-neutral-600 text-sm font-semibold">Simples assim.</p>
        </div>
      </div>
    </footer>
  )
}
