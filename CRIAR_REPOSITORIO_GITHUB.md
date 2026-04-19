# 📚 Criar Repositório no GitHub - Guia Passo-a-Passo

Você está certo! Você **precisa criar um repositório** antes de clonar.

É bem simples!

---

## 🎯 O QUE É UM REPOSITÓRIO?

Um repositório é uma **pasta no GitHub** que armazena seu código.

Tipo uma pasta na nuvem, mas para código.

---

## ✅ PASSO-A-PASSO PARA CRIAR

### Passo 1: Ir para Criar Novo Repositório

1. Abra seu navegador
2. Vá em: **https://github.com/new**

Ou:
1. Vá em: **https://github.com**
2. Clique no **"+"** (no canto superior direito)
3. Clique em **"New repository"**

---

### Passo 2: Preencher os Dados

Você vai ver um formulário. Preencha assim:

#### Repository name:
```
estacionei
```

(Tira qualquer coisa que tenha lá, deixa só `estacionei`)

#### Description (opcional):
```
Marketplace de vagas de estacionamento em Porto Alegre
```

#### Public ou Private?
Selecione: **⦿ Public** (círculo preenchido)

**Por quê Public?** Porque você quer clonar sem problemas depois.

#### Initialize this repository with:
Deixe **SEM MARCAR** nada (deixa os checkboxes vazios)

**Por quê?** Porque você já tem o código pronto.

---

### Passo 3: Criar Repositório

Clique no botão verde: **"Create repository"**

---

### Passo 4: GitHub Mostra Instruções

Depois que criar, GitHub vai mostrar uma página com instruções.

Você vai ver:

```
Quick setup — if you've done this kind of thing before

https://github.com/leonardokreutzrodrigues/estacionei.git
```

**Copie essa URL** (ícone de copiar à direita)

---

## 🚀 AGORA SIM: No Terminal

Agora que repositório existe, você pode clonar!

### No Terminal, Digite:

```bash
git clone https://github.com/leonardokreutzrodrigues/estacionei.git .
```

Pressione **Enter**.

### Quando Pedir Username:
```
Username for 'https://github.com': leonardokreutzrodrigues
```

### Quando Pedir Password:
```
Password for 'https://leonardokreutzrodrigues@github.com': [cola seu token]
```

---

## 📋 RESUMO VISUAL

```
┌─────────────────────────────────────┐
│  GitHub (Navegador)                 │
│                                     │
│  1. Vá em: github.com/new           │
│  2. Nome: estacionei                │
│  3. Visibility: Public ●            │
│  4. Clique: "Create repository"     │
│  5. Copie a URL                     │
└─────────────────────────────────────┘
           ↓
┌─────────────────────────────────────┐
│  Terminal (Seu Mac)                 │
│                                     │
│  $ git clone [URL] .                │
│  Username: leonardokreutzrodrigues  │
│  Password: [token]                  │
│  $ npm install                      │
└─────────────────────────────────────┘
```

---

## ⏱️ Tempo Total:

- ⏱️ Criar repositório: **1 minuto**
- ⏱️ Clonar: **30 segundos**
- ⏱️ npm install: **2-5 minutos**

**Total: ~10 minutos**

---

## ✅ CHECKLIST

- [ ] Fui em: https://github.com/new
- [ ] Preenchi "Repository name": `estacionei`
- [ ] Selecionei: **Public**
- [ ] Deixei checkboxes vazios
- [ ] Cliquei: "Create repository"
- [ ] Copiei a URL que apareceu
- [ ] No terminal, digitei: `git clone [URL] .`
- [ ] Entrei com username: `leonardokreutzrodrigues`
- [ ] Colei token como password
- [ ] Clone funcionou

---

## ❌ SE DER ERRO

### Erro 1: "fatal: repository not found"

**Significa:** Repositório ainda não foi criado

**Solução:** Volte e crie em: https://github.com/new

### Erro 2: "Permission denied"

**Significa:** Credenciais erradas

**Solução:**
1. Verifique se copiou token corretamente
2. Ou crie novo token em: https://github.com/settings/tokens

### Erro 3: "already exists and is not an empty directory"

**Significa:** Pasta tem arquivos antigos

**Solução:**
```bash
cd ~/Projetos
rm -rf Estacionei
mkdir Estacionei
cd Estacionei
git clone https://github.com/leonardokreutzrodrigues/estacionei.git .
```

---

## 🎯 ORDEM CORRETA

```
1. GitHub (Criar repositório)
   ↓
2. Terminal (Clonar código)
   ↓
3. Terminal (npm install)
   ↓
✅ Passo 1 Completo!
```

---

## 💡 DICAS

### Ver repositório criado:

Vá em: https://github.com/leonardokreutzrodrigues

Deve aparecer `estacionei` na lista.

### Se a pasta fica vazia:

Isso é NORMAL! Repositório vazio é assim.

Quando você clonar, Git vai populá-lo.

---

**Tenta agora! Cria o repositório e depois me avisa! 🚀**
