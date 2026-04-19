# 📖 PASSO 1 DETALHADO: Clonar o Código

## O que é "Clonar"?

**Clonar** significa **fazer uma cópia do código** do meu repositório para o seu computador.

É como se você estivesse **baixando um arquivo ZIP**, mas de forma organizada usando Git.

---

## 🎯 O que você vai fazer neste passo:

1. ✅ Preparar seu computador
2. ✅ Abrir o terminal
3. ✅ Clonar o repositório
4. ✅ Instalar dependências
5. ✅ Verificar se funcionou

**Tempo: ~5 minutos**

---

## PRÉ-REQUISITO: Ter Git Instalado

### Verificar se Git está instalado:

Abra o terminal (Windows: `cmd` ou `PowerShell` | Mac/Linux: `Terminal`)

```bash
git --version
```

**Se aparecer algo como `git version 2.40.0`, está instalado ✅**

**Se der erro, baixe em:** https://git-scm.com/download

---

## PASSO A: Criar Pasta para o Projeto

### Windows (PowerShell)

```powershell
# Criar pasta
mkdir C:\Projetos\estacionei

# Entrar na pasta
cd C:\Projetos\estacionei
```

### Mac/Linux

```bash
# Criar pasta
mkdir ~/Projetos/estacionei

# Entrar na pasta
cd ~/Projetos/estacionei
```

**Resultado:** Você está agora dentro da pasta vazia do projeto.

```
C:\Projetos\estacionei\   (Windows)
~/Projetos/estacionei\    (Mac/Linux)
```

---

## PASSO B: Clonar o Repositório

Aqui é onde você **baixa todo o código** do meu repositório.

### Copie e cole este comando:

```bash
git clone https://github.com/seu-usuario/estacionei.git .
```

**⚠️ IMPORTANTE: O ponto (`.`) no final é obrigatório!**

Ele significa "clonar PARA ESTA PASTA" (e não criar uma subpasta)

### O que acontece:

```
Clonando para '.'...
remote: Enumerating objects: 45, done.
remote: Counting objects: 100% (45/45), done.
remote: Compressing objects: 100% (30/30), done.
Recebendo objetos: 100% (45/45), 25.50 KiB | 2.56 MiB/s, concluído.
```

Git vai **baixar todos os arquivos** do repositório.

**Tempo: ~30 segundos**

---

## PASSO C: Verificar se Funcionou

Depois que terminar, veja se os arquivos chegaram:

### Windows (PowerShell)
```powershell
ls
```

### Mac/Linux
```bash
ls -la
```

**Você deve ver:**

```
Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d-----        17/04/2025     10:30                src
d-----        17/04/2025     10:30                node_modules (pode estar vazio)
-a----        17/04/2025     10:30         1.2KB .env.example
-a----        17/04/2025     10:30         0.5KB .gitignore
-a----        17/04/2025     10:30         2.1KB package.json
-a----        17/04/2025     10:30         1.8KB README.md
-a----        17/04/2025     10:30         0.8KB QUICKSTART.md
-a----        17/04/2025     10:30         3.2KB DEPLOY.md
-a----        17/04/2025     10:30         2.5KB FIRESTORE_SETUP.md
-a----        17/04/2025     10:30         0.6KB index.html
-a----        17/04/2025     10:30         0.9KB tailwind.config.js
-a----        17/04/2025     10:30         0.2KB postcss.config.js
```

✅ Se ver esses arquivos, o clone funcionou!

---

## PASSO D: Entrar na Pasta do Projeto

Você já está dentro! Mas se precisar, o comando é:

```bash
cd estacionei
```

**Resultado:** Seu terminal agora está dentro da pasta do projeto:
```
C:\Projetos\estacionei>
```

---

## PASSO E: Instalar Dependências (npm install)

Agora você precisa **instalar as bibliotecas** que o projeto usa.

### Execute este comando:

```bash
npm install
```

### O que acontece:

```
up to date, audited 245 packages in 4s
```

Ou pode demorar um pouco:

```
npm warn deprecated ... (ignorar avisos)
added 245 packages, and audited 245 packages in 1m 23s
```

**Tempo: 1-3 minutos** (primeira vez é mais lento)

---

## PASSO F: Verificar se as Dependências Foram Instaladas

Uma pasta chamada `node_modules` deve ter sido criada:

```bash
ls  # (Mac/Linux)
dir # (Windows)
```

Você deve ver uma pasta `node_modules` (pode ser bem grande, ~500MB)

✅ Perfeito! Tudo instalado.

---

## RESULTADO FINAL

Agora sua pasta do projeto contém:

```
estacionei/
├── node_modules/          ← Bibliotecas instaladas
├── src/                   ← Código React
├── public/                ← Arquivos estáticos
├── package.json           ← Dependências
├── tailwind.config.js     ← Configuração TailwindCSS
├── .env.example           ← Template de variáveis
├── index.html             ← HTML raiz
├── README.md              ← Documentação
└── ... (outros arquivos)
```

---

## 🎉 PARABÉNS!

Você completou o **Passo 1** com sucesso!

Seu código está:
- ✅ Clonado do repositório
- ✅ Instalado no seu computador
- ✅ Com todas as dependências baixadas
- ✅ Pronto para o Passo 2

---

## ❓ Problemas Comuns

### Problema 1: "fatal: not a git repository"

**Causa:** Git não foi instalado ou não está no PATH

**Solução:**
1. Baixe Git: https://git-scm.com/download
2. Instale com as opções padrão
3. Reinicie o terminal
4. Tente novamente

---

### Problema 2: "npm: command not found"

**Causa:** Node.js/NPM não está instalado

**Solução:**
1. Baixe Node.js: https://nodejs.org (versão LTS)
2. Instale com as opções padrão
3. Reinicie o terminal
4. Verifique com: `node --version` e `npm --version`
5. Tente `npm install` novamente

---

### Problema 3: "Permission denied"

**Causa:** Permissão de pasta no Mac/Linux

**Solução:**
```bash
sudo chown -R $USER ~/Projetos/estacionei
npm install
```

---

### Problema 4: "Cloning into 'estacionei'..."

**Se criar uma subpasta (errado):**

Você provavelmente esqueceu do ponto (`.`) no final.

**Solução:** Delete e refaça com:
```bash
git clone https://github.com/seu-usuario/estacionei.git .
```

---

## ✅ Checklist do Passo 1

- [ ] Git instalado e funcionando (`git --version`)
- [ ] Node.js/NPM instalado (`npm --version`)
- [ ] Pasta do projeto criada
- [ ] Repositório clonado com sucesso
- [ ] Dependências instaladas (`npm install` concluído)
- [ ] `node_modules` folder existe
- [ ] Arquivos visíveis no terminal (`ls` ou `dir`)

---

## 🚀 Próximo Passo

Quando terminar este passo, você vai para:

**→ PASSO 2: Criar Projeto Firebase** (QUICKSTART.md)

---

## 💡 Dicas Extras

### Se quiser abrir a pasta em um editor:

**Visual Studio Code:**
```bash
code .
```

**Abrir no Explorador (Windows):**
```bash
explorer .
```

**Abrir no Finder (Mac):**
```bash
open .
```

---

## 📞 Precisa de Ajuda?

Se tiver dúvidas sobre este passo, verifique:
1. Git está instalado? → https://git-scm.com/download
2. Node.js está instalado? → https://nodejs.org
3. Você está na pasta correta? → `pwd` (Mac/Linux) ou `cd` (Windows)
4. O comando está exatamente como escrito?

---

**Pronto para o Passo 1? Boa sorte! 🚀**
