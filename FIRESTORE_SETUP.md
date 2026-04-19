# 🗄️ Setup do Firestore - Estacionei

Guia passo-a-passo para criar e configurar seu banco de dados no Firebase Firestore.

---

## 📋 Pré-requisitos

- ✅ Projeto Firebase criado
- ✅ Firestore Database inicializado
- ✅ Estar logado no [Firebase Console](https://console.firebase.google.com)

---

## 1️⃣ Criar Collections

Acesse seu Firebase Console → Firestore Database → Comece uma coleção

### Collection 1: `users`

**Estrutura do documento:**

```
Document ID: {uid do usuário}
Fields:
- uid (string): ID único do Firebase Auth
- name (string): Nome completo
- email (string): Email do usuário
- userType (string): "cliente" ou "proprietario"
- phone (string): Telefone (opcional)
- city (string): Cidade
- avatar (string): URL da foto (opcional)
- bio (string): Biografia (opcional)
- rating (number): Avaliação média
- totalReviews (number): Total de avaliações
- createdAt (timestamp): Data de criação
- updatedAt (timestamp): Data de atualização
```

**Como criar:**
1. Clique em **"Start collection"**
2. Nome: `users`
3. Document ID: Gere automático (deixe em branco)
4. Clique **"Save"**

---

### Collection 2: `listings` (Vagas)

**Estrutura do documento:**

```
Document ID: {gere automático}
Fields:
- title (string): Título da vaga
- description (string): Descrição completa
- address (string): Endereço completo
- zipCode (string): CEP
- neighborhood (string): Bairro
- latitude (number): Coordenada
- longitude (number): Coordenada
- type (string): "coberta" | "descoberta" | "rua" | "prédio"
- proprietarioId (reference): Link para user (collection: users)
- pricePerDay (number): Preço por dia em R$
- pricePerWeek (number): Preço por semana (opcional)
- pricePerMonth (number): Preço por mês (opcional)
- minPeriod (string): "dia" | "semana" | "mês"
- features (array): ["cameras", "portaria", "iluminada", "pcd", "24h"]
- photos (array): [URLs das fotos]
- rating (number): Avaliação média
- totalReviews (number): Total de avaliações
- isActive (boolean): true
- createdAt (timestamp): Data de criação
- updatedAt (timestamp): Data de atualização
```

---

### Collection 3: `reservas`

**Estrutura do documento:**

```
Document ID: {gere automático}
Fields:
- clienteId (reference): Link para user (collection: users)
- listingId (reference): Link para listing
- proprietarioId (reference): Link para user
- checkInDate (timestamp): Data de entrada
- checkOutDate (timestamp): Data de saída
- carPlate (string): Placa do veículo (opcional)
- carModel (string): Modelo do carro (opcional)
- clientMessage (string): Mensagem do cliente (opcional)
- status (string): "pendente" | "confirmada" | "cancelada" | "concluida"
- totalPrice (number): Preço total (quando pagamento ativar)
- confirmedAt (timestamp): Data de confirmação (opcional)
- cancellationReason (string): Motivo do cancelamento (opcional)
- createdAt (timestamp): Data de criação
- updatedAt (timestamp): Data de atualização
```

---

### Collection 4: `mensagens`

**Estrutura do documento:**

```
Document ID: {gere automático}
Fields:
- reservaId (reference): Link para reserva
- senderId (reference): Link para user (quem enviou)
- recipientId (reference): Link para user (quem recebeu)
- message (string): Conteúdo da mensagem
- isRead (boolean): false
- createdAt (timestamp): Data de criação
```

---

### Collection 5: `avaliacoes`

**Estrutura do documento:**

```
Document ID: {gere automático}
Fields:
- reservaId (reference): Link para reserva
- reviewerId (reference): Link para user (quem avalia)
- reviewedId (reference): Link para user (quem é avaliado)
- rating (number): 1 a 5
- comment (string): Comentário (opcional)
- createdAt (timestamp): Data de criação
```

---

## 2️⃣ Configurar Índices (Opcional para MVP)

Firestore cria índices automaticamente quando você faz queries. Você pode ver em Firestore → Indexes.

### Índices recomendados:
- `listings`: orderBy proprietarioId, descending
- `reservas`: orderBy clienteId, descending
- `reservas`: orderBy status, proprietarioId

---

## 3️⃣ Criar Dados de Teste

### Usuário Teste #1 (Cliente)

```
Email: cliente@teste.com
Senha: Teste123!

Document em users:
- uid: (gerado automaticamente)
- name: "João da Silva"
- email: "cliente@teste.com"
- userType: "cliente"
- city: "Porto Alegre"
- rating: 5
- totalReviews: 12
```

### Usuário Teste #2 (Proprietário)

```
Email: proprietario@teste.com
Senha: Teste123!

Document em users:
- uid: (gerado automaticamente)
- name: "Maria Proprietária"
- email: "proprietario@teste.com"
- userType: "proprietario"
- city: "Porto Alegre"
- rating: 4.8
- totalReviews: 25
```

### Vaga Teste

```
Em listings:
- title: "Garagem Coberta - Rua das Flores"
- description: "Garagem segura e bem cuidada no Centro"
- address: "Rua das Flores, 123"
- zipCode: "90110-000"
- neighborhood: "Centro"
- latitude: -30.0330
- longitude: -51.2304
- type: "coberta"
- proprietarioId: {referência para Maria Proprietária}
- pricePerDay: 40
- pricePerWeek: 240
- pricePerMonth: 900
- features: ["cameras", "portaria", "24h", "iluminada"]
- photos: ["https://via.placeholder.com/400x300?text=Garagem1"]
- rating: 4.9
- totalReviews: 45
- isActive: true
```

---

## 4️⃣ Configurar Regras de Segurança (Importante!)

Vá em **Firestore Database** → **Rules**

Cole as regras abaixo:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir usuários autenticados acessar seus próprios documentos
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Permitir ler listings (públicas)
    match /listings/{document=**} {
      allow read: if true;
      allow create: if request.auth.uid != null;
      allow update, delete: if request.auth.uid == resource.data.proprietarioId;
    }
    
    // Permitir ler reservas (suas próprias)
    match /reservas/{document=**} {
      allow read: if request.auth.uid == resource.data.clienteId || 
                     request.auth.uid == resource.data.proprietarioId;
      allow create: if request.auth.uid != null;
      allow update: if request.auth.uid == resource.data.proprietarioId;
    }
    
    // Mensagens (participantes apenas)
    match /mensagens/{document=**} {
      allow read, write: if request.auth.uid == resource.data.senderId || 
                           request.auth.uid == resource.data.recipientId;
    }
    
    // Avaliações (criador apenas)
    match /avaliacoes/{document=**} {
      allow read: if true;
      allow create, delete: if request.auth.uid == resource.data.reviewerId;
    }
  }
}
```

**Clique em "Publish"**

---

## 5️⃣ Habilitar Firebase Storage (Para fotos)

1. Vá em **Storage**
2. Clique em **"Get Started"**
3. Comece em modo teste (depois configure segurança)
4. Clique **"Enable"**

### Regras do Storage:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /listings/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth.uid != null;
    }
  }
}
```

---

## 6️⃣ Verificar Quotas

Firebase oferece free tier generoso:
- ✅ 1 GB de armazenamento no Firestore
- ✅ 50k leituras/dia
- ✅ 20k escritas/dia
- ✅ 20k exclusões/dia

Para MVP é mais do que suficiente!

---

## 7️⃣ Backup (Recomendado)

1. Vá em **Firestore Database** → **Settings**
2. Ative **"Automated Backups"**

---

## ✅ Checklist

- [ ] Collection `users` criada
- [ ] Collection `listings` criada
- [ ] Collection `reservas` criada
- [ ] Collection `mensagens` criada
- [ ] Collection `avaliacoes` criada
- [ ] Dados de teste inseridos
- [ ] Regras de segurança publicadas
- [ ] Storage habilitado
- [ ] Backups ativados

---

## 📝 Próximos Passos

1. Atualizar o arquivo `.env` com credenciais corretas
2. Testar registro/login de usuários
3. Criar listings de teste
4. Testar fluxo de reserva completo

---

## 📚 Referências

- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Security Rules](https://firebase.google.com/docs/firestore/security/start)
- [Data Structure Best Practices](https://firebase.google.com/docs/firestore/manage-data/structure-data)

---

**Firestore configurado? 🎉 Continue com DEPLOY.md**
