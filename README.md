# 🅿️ Estacionei - Marketplace de Vagas de Estacionamento

Plataforma digital para conectar proprietários de vagas de estacionamento com pessoas que precisam estacionar em Porto Alegre.

## 🎯 Características

- ✅ Autenticação com Firebase
- ✅ Listagem de vagas com filtros
- ✅ Detalhe de vaga com avaliações
- ✅ Sistema de reservas
- ✅ Chat entre usuários (em desenvolvimento)
- ✅ Avaliações e ratings
- ✅ Dashboard proprietário (em desenvolvimento)
- ✅ Responsivo para mobile

## 🛠️ Tech Stack

- **Frontend:** React 18 + React Router
- **Styling:** TailwindCSS
- **Backend:** Firebase (Auth + Firestore)
- **State Management:** Zustand
- **UI Feedback:** React Hot Toast

## 📦 Instalação

### Pré-requisitos
- Node.js 16+ instalado
- NPM ou Yarn
- Conta Firebase gratuita

### Passo 1: Clonar o repositório

```bash
git clone https://github.com/seu-usuario/estacionei.git
cd estacionei
```

### Passo 2: Instalar dependências

```bash
npm install
```

### Passo 3: Configurar Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com)
2. Crie um novo projeto (ou use um existente)
3. Ative autenticação por Email/Senha
4. Crie um banco de dados Firestore (modo teste por enquanto)
5. Copie suas credenciais

### Passo 4: Configurar variáveis de ambiente

1. Copie o arquivo `.env.example` para `.env`
```bash
cp .env.example .env
```

2. Preencha com suas credenciais do Firebase:
```
REACT_APP_FIREBASE_API_KEY=sua_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=seu_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=seu_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=seu_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=seu_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=seu_app_id
REACT_APP_FIREBASE_MEASUREMENT_ID=seu_measurement_id
```

### Passo 5: Rodar localmente

```bash
npm start
```

O app será aberto em `http://localhost:3000`

## 📁 Estrutura do Projeto

```
estacionei/
├── public/                 # Assets estáticos
├── src/
│   ├── components/        # Componentes reutilizáveis
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   ├── config/            # Configurações
│   │   └── firebase.js
│   ├── pages/             # Páginas da aplicação
│   │   ├── Home.jsx
│   │   ├── ListingDetail.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── store/             # Zustand stores
│   │   └── authStore.js
│   ├── App.jsx            # Componente principal
│   ├── main.jsx           # Ponto de entrada
│   └── index.css          # Estilos globais
├── .env.example           # Template de variáveis de ambiente
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🚀 Deploy em Vercel

### Opção 1: Via GitHub

1. Faça push do seu código para GitHub
```bash
git push origin main
```

2. Acesse [Vercel](https://vercel.com)
3. Clique em "New Project"
4. Selecione seu repositório do GitHub
5. Adicione variáveis de ambiente (firebase config)
6. Clique em "Deploy"

### Opção 2: Via CLI do Vercel

```bash
npm install -g vercel
vercel
```

## 🗄️ Estrutura do Firestore

### Collections

**users**
```
{
  uid: string
  name: string
  email: string
  userType: "cliente" | "proprietario"
  createdAt: timestamp
  rating: number
  reviews: number
}
```

**listings** (vagas)
```
{
  proprietarioId: string
  titulo: string
  localizacao: string
  tipo: string
  preco: number
  descricao: string
  fotos: array
  caracteristicas: array
  datasCriacao: timestamp
  ativa: boolean
  rating: number
  totalReservas: number
}
```

**reservas**
```
{
  clienteId: string
  vagazId: string
  proprietarioId: string
  dataEntrada: date
  dataSaida: date
  placa: string (opcional)
  mensagem: string (opcional)
  status: "pendente" | "confirmada" | "cancelada" | "concluida"
  dataCriacao: timestamp
}
```

**mensagens**
```
{
  reservaId: string
  remetenteId: string
  destinatarioId: string
  conteudo: string
  lido: boolean
  dataCriacao: timestamp
}
```

**avaliacoes**
```
{
  reservaId: string
  avaliadorId: string
  avaliadoId: string
  rating: 1-5
  comentario: string
  dataCriacao: timestamp
}
```

## 🔐 Segurança

- Todas as operações do banco de dados usam regras de Firestore (implemente depois)
- Senhas são criptografadas pelo Firebase Auth
- HTTPS obrigatório em produção

## 📝 Próximas Funcionalidades

- [ ] Sistema de chat em tempo real
- [ ] Dashboard proprietário
- [ ] Calendário integrado
- [ ] Sistema de pagamento (MercadoPago)
- [ ] App mobile (React Native)
- [ ] Notificações por email
- [ ] Integração Google Maps
- [ ] Expandir para outras cidades

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Suporte

Para dúvidas ou problemas:
- Abra uma issue no GitHub
- Entre em contato: contato@estacionei.com.br

## 📄 Licença

Este projeto está sob licença MIT - veja o arquivo LICENSE para detalhes.

## 🙏 Agradecimentos

- React team pela excelente biblioteca
- Vercel pelo hosting gratuito
- Firebase pela infraestrutura escalável
- TailwindCSS pelo design system

---

**Desenvolvido com ❤️ para motoristas de Porto Alegre**

**Status:** MVP em desenvolvimento
**Última atualização:** Abril 2025
