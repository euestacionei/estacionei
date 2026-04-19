# ⏰ Token GitHub - Expiração e Renovação

## A Pergunta: "Mantenho uma data de expiração?"

Sim! GitHub oferece **2 opções**:

---

## 🎯 OPÇÕES DE EXPIRAÇÃO

### OPÇÃO 1: Token com Expiração (Padrão)

**Duração:** 30, 60, 90 dias ou 1 ano

**Vantagens:**
- ✅ Mais seguro (token antigo fica inútil)
- ✅ Se vazar, acesso limitado no tempo
- ✅ Força renovação periódica

**Desvantagens:**
- ❌ Precisa renovar periodicamente
- ❌ Pode parar de funcionar no meio de um trabalho

**Recomendação:** Use para **trabalhos de curta duração** (semanas/meses)

---

### OPÇÃO 2: Token Sem Expiração

**Duração:** Infinita (até você deletar)

**Vantagens:**
- ✅ Nunca expira
- ✅ Não precisa renovar
- ✅ Funciona para sempre

**Desvantagens:**
- ❌ Menos seguro
- ❌ Se vazar, alguém pode usar para sempre

**Recomendação:** Use para **trabalhos de longa duração** (anos)

---

## 📋 COMO ESCOLHER AO CRIAR TOKEN

Quando você clica em **"Generate new token"**, aparece:

```
Expiration: [ Dropdown ]
```

### Opções comuns:

| Opção | Duração |
|-------|---------|
| **7 days** | 1 semana |
| **30 days** | 1 mês |
| **60 days** | 2 meses |
| **90 days** | 3 meses |
| **1 year** | 1 ano |
| **No expiration** | Nunca |

---

## 🎓 PARA SEU CASO (Estacionei MVP)

### Minha Recomendação:

**Escolha:** `90 days` (3 meses)

**Por quê:**
- ✅ Token durável o suficiente para desenvolvimento
- ✅ Segurança razoável
- ✅ Tempo suficiente para não interromper trabalho
- ✅ Força você a revisar credenciais a cada 3 meses

---

## 🔄 O QUE ACONTECE QUANDO EXPIRA?

### Quando Token Expira:

```bash
git clone https://github.com/seu-usuario/estacionei.git .
```

**Erro:**
```
fatal: Authentication failed for 'https://github.com/seu-usuario/estacionei.git/'
```

**Solução:** Criar novo token

---

## 🔁 COMO RENOVAR QUANDO EXPIRA

### Passo 1: Criar Novo Token

1. Vá em: https://github.com/settings/tokens
2. Clique: **"Generate new token (classic)"**
3. Repita o mesmo processo anterior
4. Copie o novo token

### Passo 2: Atualizar Credenciais Salvas no Mac

```bash
# Deletar credencial antiga
git credential-osxkeychain erase
host=github.com
protocol=https
# (pressione Ctrl+D)

# Depois tente clonar de novo
git clone https://github.com/seu-usuario/estacionei.git .
# (Git vai pedir o novo token)
```

### Passo 3: Colar Novo Token

Quando pedir password, cole o novo token.

Git vai salvar:
```
Save password credentials to '/Users/.../.git-credentials'? [Y/n]
```

Clique **Y** (yes)

---

## ⚠️ IMPORTANTE: Deletar Token Antigo

Quando criar um novo token, **delete o antigo**:

1. Vá em: https://github.com/settings/tokens
2. Encontre o token antigo
3. Clique: **"Delete"**

**Por quê?** Se o token antigo vazar, ele fica inútil (já expirou).

---

## 🚀 RECOMENDAÇÃO FINAL

### Para Desenvolvimento Local:

```
Expiração: 90 days
Motivo: Segurança + durabilidade
```

### Para Produção (depois):

```
Expiração: No expiration
Motivo: Não quer surpresas em produção
```

Mas para agora (MVP), use **90 dias**.

---

## 📅 CALENDÁRIO DE RENOVAÇÃO

Se você criar token **hoje** com **90 dias**:

| Data | O que fazer |
|------|------------|
| **Hoje** | Criar token |
| **30 dias** | (Nada, ainda funciona) |
| **60 dias** | (Nada, ainda funciona) |
| **90 dias** | ⚠️ Token expira |
| **Dia 91** | 🔄 Criar novo token |

---

## ✅ RESUMO

| Pergunta | Resposta |
|----------|----------|
| **Preciso manter data?** | Sim, GitHub obriga (ou você escolhe no expiration) |
| **Qual duração escolho?** | 90 dias (bom balanço) |
| **E se expirar?** | Crie novo token e atualize |
| **É complicado?** | Não, leva 2 minutos |

---

## 🎯 PASSO-A-PASSO FINAL

### Criando Token com 90 Dias:

1. Vá em: https://github.com/settings/tokens
2. Clique: **"Generate new token (classic)"**
3. **Nome:** `estacionei-90days`
4. **Expiration:** Selecione **"90 days"**
5. **Permissões:** Marque **`repo`**
6. Clique: **"Generate token"**
7. **Copie** o token completo
8. Use ao clonar repositório

---

## 💡 DICA: Anotar a Data

Quando criar token, anote a data de expiração:

```
Token: ghp_xxxx...
Criado: 17/04/2025
Expira: 16/07/2025 ← Anote!
```

Assim você sabe quando renovar.

---

**Agora você sabe! Use 90 dias e fica tranquilo! 🚀**
