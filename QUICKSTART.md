# ⚡ Guia Rápido - Estacionei (15 minutos)

Seu código está pronto! Vamos colocar ele em produção em 15 minutos.

---

## 🎯 O que você vai fazer

1. ✅ Clonar o código (30 seg)
2. ✅ Criar projeto Firebase (2 min)
3. ✅ Configurar variáveis de ambiente (1 min)
4. ✅ Fazer deploy em Vercel (3 min)
5. ✅ Testar no navegador (1 min)

**Total: ~15 minutos**

---

## 1️⃣ Clonar o Código

```bash
# Copiar para seu computador
git clone https://github.com/seu-usuario/estacionei.git
cd estacionei

# Instalar dependências
npm install
```

**Tempo: ~30 segundos** ⏱️

---

## 2️⃣ Criar Projeto Firebase (Gratuito)

### Passo A: Criar projeto
1. Acesse [Firebase Console](https://console.firebase.google.com)
2. Clique **"Criar projeto"**
3. Nome: `Estacionei`
4. Clique **"Continuar"** (3x)
5. Clique **"Criar projeto"**

### Passo B: Criar aplicação web
1. Clique no ícone **`</>`** (Web App)
2. Nickname: `Web`
3. Clique **"Registrar app"**
4. Você vai ver o código com as credenciais:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "estacionei-xxxxx.firebaseapp.com",
  projectId: "estacionei-xxxxx",
  storageBucket: "estacionei-xxxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
  measurementId: "G-XXXXXXXXXX"
};
```

**Copie esses valores** (vai usar em breve)

### Passo C: Ativar Firestore
1. No menu esquerdo, vá em **"Firestore Database"**
2. Clique **"Criar banco de dados"**
3. Selecione **"Iniciar em modo de teste"** (para MVP)
4. Localização: **"nam5"** (América do Norte)
5. Clique **"Criar"**

### Passo D: Ativar Autenticação
1. No menu esquerdo, vá em **"Authentication"**
2. Clique **"Começar"**
3. Em **"Email/Senha"**, clique o ícone de edit
4. Ative **"Email/Senha"**
5. Clique **"Salvar"**

**Tempo: ~2 minutos** ⏱️

---

## 3️⃣ Configurar Variáveis de Ambiente

### Passo A: Criar arquivo `.env`

Na raiz do projeto (onde está `package.json`), crie um arquivo `.env`:

```bash
# No terminal:
cp .env.example .env
```

### Passo B: Preencher com credenciais do Firebase

Abra `.env` em um editor de texto e preencha:

```
REACT_APP_FIREBASE_API_KEY=AIzaSyD...
REACT_APP_FIREBASE_AUTH_DOMAIN=estacionei-xxxxx.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=estacionei-xxxxx
REACT_APP_FIREBASE_STORAGE_BUCKET=estacionei-xxxxx.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=1:123456789:web:abcdef123456
REACT_APP_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

**⚠️ Não compartilhe este arquivo!**

**Tempo: ~1 minuto** ⏱️

---

## 4️⃣ Testar Localmente (Opcional)

Antes de fazer deploy, teste localmente:

```bash
npm start
```

O app vai abrir em `http://localhost:3000`

✅ Tudo funcionando? Continue para o deploy.

---

## 5️⃣ Deploy em Vercel (Gratuito)

### Passo A: Fazer push para GitHub

```bash
# Adicionar todos os arquivos
git add .

# Commit
git commit -m "Initial commit - Estacionei MVP"

# Push (supondo que seu repositório esteja já configurado)
git push origin main
```

### Passo B: Conectar ao Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique **"Sign Up"** → Escolha **"GitHub"**
3. Autorize Vercel a acessar seu GitHub
4. Clique **"New Project"**
5. Procure **"estacionei"** e clique
6. Clique **"Import"**

### Passo C: Adicionar variáveis de ambiente

1. Vá em **"Environment Variables"**
2. Adicione as 7 variáveis do seu `.env`:

```
REACT_APP_FIREBASE_API_KEY = (copie do Firebase)
REACT_APP_FIREBASE_AUTH_DOMAIN = (copie do Firebase)
... (todas as 7)
```

3. Clique **"Deploy"**

### Passo D: Aguardar

Vercel vai compilar e fazer deploy. Pode levar 2-3 minutos.

Quando terminar, você vai ver: **"Congratulations! Your site is live"**

Seu URL: **`https://estacionei.vercel.app`** (ou similar)

**Tempo: ~3 minutos** ⏱️

---

## 6️⃣ Testar no Navegador

1. Abra sua URL (ex: `https://estacionei.vercel.app`)
2. Você deve ver a home page do Estacionei
3. Clique em **"Cadastro"**
4. Crie uma conta de teste
5. Faça login
6. Veja as vagas listadas

✅ Tudo funcionando?

---

## 🎉 Parabéns!

Seu MVP está em produção! 🚀

---

## 📚 Próximos Passos

### Para personalizar seu domínio:
1. Em Vercel, vá em **"Settings"** → **"Domains"**
2. Adicione um domínio customizado (ex: estacionei.com.br)
3. Configure DNS (seu provedor de domínio)

### Para ativar mais funcionalidades:
1. Siga **FIRESTORE_SETUP.md** para criar collections
2. Siga **DEPLOY.md** para guias mais detalhados
3. Leia **README.md** para entender a estrutura

### Para desenvolvimento contínuo:
```bash
# Fazer mudanças locais
# Editar arquivos...

# Push para GitHub (deploy automático!)
git add .
git commit -m "Descrição da mudança"
git push origin main

# Acompanhe em vercel.com/dashboard
```

---

## ❓ Problemas Comuns

### "Build failed"
→ Verifique se todas as 7 variáveis de ambiente estão adicionadas no Vercel

### "Cannot find module firebase"
→ Execute `npm install` localmente e faça push novamente

### "White screen"
→ Abra o console (F12) do navegador e veja se há erros de JavaScript

### "Login não funciona"
→ Verifique se autenticação está habilitada no Firebase Console

---

## 🚀 Você está pronto!

**Seu MVP está no ar!**

Próxima etapa: Convidar usuários para testar e coletar feedback.

Dúvidas? Veja:
- [README.md](./README.md) - Overview completo
- [DEPLOY.md](./DEPLOY.md) - Deploy detalhado
- [FIRESTORE_SETUP.md](./FIRESTORE_SETUP.md) - Banco de dados

---

**Sucesso! 🎊 Estacionei está vivo!**
