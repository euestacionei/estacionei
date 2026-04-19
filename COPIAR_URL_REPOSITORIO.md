# 📋 Copiar URL do Repositório - Guia Visual

Você criou o repositório no GitHub? Perfeito! Agora vamos **copiar a URL e usar no terminal**.

---

## 🎯 PASSO-A-PASSO VISUAL

### Passo 1: Abrir o Repositório no GitHub

1. Vá em: https://github.com/leonardokreutzrodrigues/estacionei
2. Você vai ver a página do repositório

---

### Passo 2: Encontrar o Botão "Code"

Na página do repositório, procure pelo botão **verde "Code"**.

Está no lado direito, acima dos arquivos:

```
┌─────────────────────────────────────┐
│  < > Code  Σ+ (verde)               │
│     ↓                               │
│  [ Clone ]  [ Codespaces ]          │
│                                     │
│  HTTPS (tab selecionada)            │
│  git@github.com:...                 │
│                                     │
│  https://github.com/seu-usuario/... │◄ URL AQUI!
│  [Botão de copiar]                  │
└─────────────────────────────────────┘
```

---

### Passo 3: Selecionar HTTPS

Certifique-se que está na aba **HTTPS** (não SSH).

```
○ SSH
● HTTPS ← Deve estar aqui
```

---

### Passo 4: Copiar a URL

Você vai ver a URL:

```
https://github.com/leonardokreutzrodrigues/estacionei.git
```

**Clique no botão de copiar** (ícone de clipboard à direita da URL).

Ou **selecione toda a URL e copie** manualmente:
- **Mac:** Cmd+C
- **Windows:** Ctrl+C

---

## 🖥️ DEPOIS: No Terminal

Agora você tem a URL **copiada** (está na sua memória do Mac).

### Passo 1: Abra o Terminal

Se ainda não tem terminal aberto, abra:
- Pressione: **Cmd + Espaço**
- Digite: `terminal`
- Pressione: **Enter**

### Passo 2: Certifique-se que Está na Pasta Certa

```bash
pwd
```

Deve aparecer:
```
/Users/leonardokreutzrodrigues/Projetos/Estacionei
```

Se não aparecer, vá para lá:
```bash
cd ~/Projetos/Estacionei
```

### Passo 3: Digite o Comando Clone

```bash
git clone 
```

(Digite `git clone` seguido de **espaço**)

### Passo 4: Cole a URL

Agora **cole a URL que você copiou**:

**Mac:** Pressione **Cmd+V**

```bash
git clone https://github.com/leonardokreutzrodrigues/estacionei.git .
```

**Completo:** Deve ficar assim no terminal:

```
git clone https://github.com/leonardokreutzrodrigues/estacionei.git .
```

### Passo 5: Pressione Enter

```bash
git clone https://github.com/leonardokreutzrodrigues/estacionei.git .
↓ [Enter]
```

**Pronto!** Git vai clonar.

---

## 📝 RESUMO VISUAL

```
GitHub (Navegador)           Terminal (Seu Mac)
    │                             │
    ├─ Página do repo             │
    │                             │
    ├─ Botão "Code"               │
    │                             │
    ├─ Tab "HTTPS"                │
    │                             │
    ├─ Copiar URL ─────┐          │
    │                  │          │
    │                  └──────→ Cmd+V
    │                           (cola)
    │                             │
    │                        git clone [URL] .
    │                             │
    │                         [Enter]
    │                             │
    └───────── Clone Começa────────┘
```

---

## ✅ CHECKLIST

- [ ] Abri a página do repositório no GitHub
- [ ] Cliquei no botão verde "Code"
- [ ] Selecionei a aba "HTTPS"
- [ ] Copiei a URL (Cmd+C ou cliquei no ícone de copiar)
- [ ] Abri o terminal
- [ ] Estou na pasta `/Projetos/Estacionei`
- [ ] Digitei: `git clone `
- [ ] Colei a URL com Cmd+V
- [ ] Digitei o ponto (`.`) no final
- [ ] Pressionei Enter

---

## 🎯 FRASE FINAL NO TERMINAL

Quando terminar de colar, seu terminal deve mostrar:

```bash
git clone https://github.com/leonardokreutzrodrigues/estacionei.git .
```

**Com o ponto (`.`) no final!**

---

## ❌ ERROS COMUNS

### Erro 1: "fatal: repository not found"

**Significa:** URL errada ou repositório não existe

**Solução:**
1. Verifique se copiar corretamente
2. Verifique se repositório existe em: https://github.com/leonardokreutzrodrigues
3. Se não existe, crie em: https://github.com/new

### Erro 2: Faltou o ponto no final

**Você digitou:**
```bash
git clone https://github.com/leonardokreutzrodrigues/estacionei.git
```

**Deveria ser:**
```bash
git clone https://github.com/leonardokreutzrodrigues/estacionei.git .
```

Note o **ponto** (`.`) no final!

---

## 💡 DICAS

### Se a URL não colar:

Talvez sua clipboard está vazia. Tente:

1. Volte ao GitHub
2. Clique no botão de copiar novamente
3. Volta ao terminal
4. Tente colar de novo (Cmd+V)

### Se cola errado:

Limpe e tente de novo:

```bash
# Ctrl+U (delete tudo que digitou)
Ctrl+U

# Tente colar de novo
Cmd+V
```

---

## 🚀 PRÓXIMO PASSO

Depois de clonar com sucesso:

```bash
npm install
```

**E Passo 1 está completo!**

---

**Você consegue? Me avisa! 🎊**
