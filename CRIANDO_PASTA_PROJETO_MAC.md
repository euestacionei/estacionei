# 📁 Erro ao Criar Pasta - Solução Rápida

## O que aconteceu?

Você digitou:
```bash
mkdir ~/Projetos/Estacionei
```

E recebeu:
```
mkdir: /Users/leonardokreutzrodrigues/Projetos: No such file or directory
```

**Significa:** A pasta `Projetos` não existe!

---

## ✅ SOLUÇÃO RÁPIDA (2 Opções)

### OPÇÃO 1: Criar as Duas Pastas (Recomendado)

Digite este comando:
```bash
mkdir -p ~/Projetos/Estacionei
```

**O que significa:**
- `mkdir` = criar pasta
- `-p` = criar **todas as pastas necessárias** (pai + filha)
- `~/Projetos/Estacionei` = caminho

Isso vai criar:
1. ✅ Pasta `Projetos` (se não existir)
2. ✅ Pasta `Estacionei` dentro dela (se não existir)

**Resultado:**
```
/Users/leonardokreutzrodrigues/Projetos/Estacionei/
```

Pronto! Agora continue normal:

```bash
cd ~/Projetos/Estacionei
git clone https://github.com/seu-usuario/estacionei.git .
npm install
```

---

### OPÇÃO 2: Criar Pastas Separadamente

Se preferir ver o processo:

```bash
# Passo 1: Criar Projetos
mkdir ~/Projetos

# Passo 2: Entrar em Projetos
cd ~/Projetos

# Passo 3: Criar Estacionei
mkdir Estacionei

# Passo 4: Entrar em Estacionei
cd Estacionei
```

Depois continue:
```bash
git clone https://github.com/seu-usuario/estacionei.git .
npm install
```

---

## 🎯 RESUMO

| Se quer... | Use comando... |
|---|---|
| Criar tudo de uma vez | `mkdir -p ~/Projetos/Estacionei` |
| Criar passo-a-passo | Ver OPÇÃO 2 acima |

---

## ✅ COMO VERIFICAR QUE FUNCIONOU

Depois de criar, digite:

```bash
pwd
```

Deve aparecer:
```
/Users/leonardokreutzrodrigues/Projetos/Estacionei
```

Se aparecer isso, significa que está **dentro da pasta correta** ✅

---

## 🚀 PRÓXIMO PASSO

Agora que a pasta existe, faça:

```bash
git clone https://github.com/seu-usuario/estacionei.git .
npm install
```

**E o Passo 1 está completo!** 🎊

---

## 💡 DICA: Visualizar no Finder

Se quiser ver a pasta graficamente no Mac:

```bash
open ~/Projetos/Estacionei
```

Vai abrir o Finder com a pasta.

---

**Pronto! Tente agora com `mkdir -p` 👇**
