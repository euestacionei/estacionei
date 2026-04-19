# 🚀 Guia de Deploy - Estacionei

## Pré-requisitos

- ✅ Código finalizado e testado localmente
- ✅ Conta no GitHub
- ✅ Conta no Vercel (gratuita)
- ✅ Credenciais do Firebase

---

## Opção 1: Deploy via GitHub + Vercel (Recomendado)

### Passo 1: Fazer push para GitHub

```bash
# Inicializar repositório (se não existir)
git init

# Adicionar todos os arquivos
git add .

# Fazer commit
git commit -m "Initial commit - Estacionei MVP"

# Adicionar remote do GitHub
git remote add origin https://github.com/seu-usuario/estacionei.git

# Push para main
git branch -M main
git push -u origin main
```

### Passo 2: Conectar ao Vercel

1. Acesse https://vercel.com
2. Clique em **"New Project"**
3. Selecione **"Import Git Repository"**
4. Procure por `estacionei` e selecione
5. Clique em **"Import"**

### Passo 3: Configurar variáveis de ambiente

Na página de configuração do projeto no Vercel:

1. Vá em **"Environment Variables"**
2. Adicione cada variável do `.env`:

```
REACT_APP_FIREBASE_API_KEY = sua_chave
REACT_APP_FIREBASE_AUTH_DOMAIN = seu_dominio
REACT_APP_FIREBASE_PROJECT_ID = seu_id
REACT_APP_FIREBASE_STORAGE_BUCKET = seu_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID = seu_id
REACT_APP_FIREBASE_APP_ID = seu_app_id
REACT_APP_FIREBASE_MEASUREMENT_ID = seu_measurement_id
```

3. Clique em **"Save"**

### Passo 4: Deploy

1. Clique em **"Deploy"**
2. Aguarde a compilação
3. Seu site estará em: `https://estacionei.vercel.app` (domínio padrão)

---

## Opção 2: Deploy via Vercel CLI

```bash
# Instalar Vercel CLI
npm install -g vercel

# Login no Vercel
vercel login

# Deploy
vercel

# Responda as perguntas:
# - Set up and deploy? Yes
# - Which scope? Selecione seu perfil
# - Encontrado estacionei? Link para o projeto (Yes)
# - Override settings? No

# Deploy para produção
vercel --prod
```

---

## Configurar Domínio Customizado (Opcional)

1. No Vercel, vá em **"Settings"** → **"Domains"**
2. Clique em **"Add"**
3. Digite seu domínio (ex: estacionei.com.br)
4. Siga as instruções de DNS do seu provedor de domínio
5. Aguarde propagação (até 48h)

---

## Verificar Logs e Monitorar

### Logs em tempo real
```bash
vercel logs
```

### Dashboard do Vercel
- https://vercel.com/dashboard
- Clique no projeto "estacionei"
- Veja deployments, analytics, logs

---

## Troubleshooting

### Erro: "Cannot find module"
**Solução:** Reinicie o deploy
```bash
git push origin main  # Isso dispara novo deploy automaticamente
```

### Erro: "Firebase config is missing"
**Solução:** Certifique-se de adicionar as variáveis no Vercel:
1. Vá em Settings → Environment Variables
2. Verifique se todas as 7 variáveis estão lá
3. Redeploy: `vercel --prod`

### Site branco/em branco
**Solução:**
1. Abra o console do navegador (F12)
2. Veja se há erros de JavaScript
3. Verifique as variáveis de ambiente

---

## Próximos Passos Após Deploy

### 1. Testar funcionalidades
- [ ] Fazer login/registro
- [ ] Buscar vagas
- [ ] Ver detalhe de vaga
- [ ] Testar formulário de reserva

### 2. Configurar Firebase em produção
- [ ] Ativar autenticação por Email
- [ ] Configurar Firestore (ler o README sobre Firestore)
- [ ] Definir regras de segurança do Firestore
- [ ] Ativar armazenamento (Storage) para fotos

### 3. Configurar CORS (se tiver API própria)
- [ ] Adicionar domínio do Vercel nas regras CORS

### 4. Monitoramento
- [ ] Configurar alertas de erro no Vercel
- [ ] Adicionar Google Analytics
- [ ] Monitorar performance

---

## CI/CD Automático

Vercel faz deploy **automaticamente** quando você:

```bash
# Qualquer push para main dispara novo deploy
git add .
git commit -m "Fix: melhorias no layout"
git push origin main  # Deploy automático!
```

Para desabilitar:
1. Vercel Settings → Git Integration
2. Desabilitar "Deploy on Push"

---

## Rollback para versão anterior

1. No Vercel, vá em **"Deployments"**
2. Encontre o deployment anterior
3. Clique em **"Redeploy"**

---

## Atualizar após mudanças locais

```bash
# Fazer mudanças locais
# Editar arquivos...

# Commit e push
git add .
git commit -m "Descrição das mudanças"
git push origin main

# Deploy automático acontece!
# Acompanhe em: https://vercel.com/dashboard
```

---

## Referências

- [Vercel Docs](https://vercel.com/docs)
- [Firebase Guide](https://firebase.google.com/docs/firestore)
- [React Router Guide](https://reactrouter.com/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)

---

**Parabéns! 🎉 Seu MVP está em produção!**

Próxima etapa: Convidar usuários para testar e coletar feedback.
