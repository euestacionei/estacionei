# 🎓 PASSO 1 SUPER DETALHADO - Para Iniciantes

Vou explicar **exatamente** o que fazer, **passo a passo**, como se você nunca tivesse feito isso antes.

---

## 📚 Conceitos Básicos (Leia Primeiro!)

### O que é Git?
Git é um programa que **controla versões de código**. 

Pense assim:
- Você escreve um documento Word
- Salva como "documento_v1.docx", "documento_v2.docx", "documento_final.docx"
- Git faz isso automaticamente para código

### O que é "Clonar"?
Significa **fazer uma cópia** do meu código para o seu computador.

É como fazer download de um arquivo ZIP, mas melhor.

### O que é Terminal/CMD?
É um programa onde você **digita comandos** em vez de clicar com o mouse.

Parece complicado, mas é só digitar e apertar Enter.

---

## 🔧 PRÉ-REQUISITO 1: Instalar Git

### Windows

**Passo 1: Baixar Git**
1. Abra navegador
2. Vá em: https://git-scm.com/download/win
3. Clique em **"Click here to download"** (vai baixar automaticamente)
4. Abra o arquivo `Git-2.xx.x-64-bit.exe`

**Passo 2: Instalar**
- Clique **"Next"** em todas as telas
- Deixe as opções padrão
- Clique **"Install"**
- Clique **"Finish"**

**Passo 3: Verificar**
- Abra **PowerShell** (pesquise na barra de busca Windows)
- Digite:
```powershell
git --version
```
- Deve aparecer algo como: `git version 2.40.0.windows.1`

✅ Git instalado!

---

### Mac

**Passo 1: Abrir Terminal**
- Pressione: `Cmd + Espaço`
- Digite: `terminal`
- Clique em **Terminal.app**

**Passo 2: Verificar se Git está instalado**
Digite:
```bash
git --version
```

Se aparecer versão → Git já está instalado ✅

Se der erro → Continue em Passo 3

**Passo 3: Instalar (se necessário)**
Digite no Terminal:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Depois:
```bash
brew install git
```

✅ Git instalado!

---

### Linux

Abra Terminal e digite:

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install git
```

**Fedora:**
```bash
sudo dnf install git
```

Depois verifique:
```bash
git --version
```

✅ Git instalado!

---

## 🔧 PRÉ-REQUISITO 2: Instalar Node.js (que inclui NPM)

### Windows

**Passo 1: Baixar**
1. Vá em: https://nodejs.org
2. Clique em **"LTS"** (versão estável)
3. Clique para baixar o arquivo `.msi`

**Passo 2: Instalar**
- Abra o arquivo baixado
- Clique **"Next"** várias vezes
- Deixe tudo padrão
- Clique **"Install"**
- Clique **"Finish"**
- **Reinicie o computador**

**Passo 3: Verificar**
- Abra **PowerShell**
- Digite:
```powershell
node --version
npm --version
```

Deve mostrar versões (ex: `v18.16.0` e `9.6.7`)

✅ Node.js instalado!

---

### Mac

**Passo 1: Instalar via Homebrew**

Abra Terminal e digite:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Depois:
```bash
brew install node
```

**Passo 2: Verificar**
```bash
node --version
npm --version
```

✅ Node.js instalado!

---

### Linux

Abra Terminal:

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install nodejs npm
```

**Fedora:**
```bash
sudo dnf install nodejs npm
```

Depois verifique:
```bash
node --version
npm --version
```

✅ Node.js instalado!

---

## ✅ AGORA SIM: Passo 1 Completo

### Resumo do que você vai fazer:

```
1. Abrir Terminal
2. Criar uma pasta para o projeto
3. Entrar na pasta
4. Clonar o repositório (baixar o código)
5. Instalar dependências (bibliotecas)
6. Pronto!
```

---

## WINDOWS: Passo 1 Completo

### Passo 1A: Abrir PowerShell

1. Clique na barra de busca do Windows
2. Digite: `powershell`
3. Clique em **"Windows PowerShell"**

Vai abrir uma janela preta com texto branco.

```
PS C:\Users\Seu-Usuario>
```

### Passo 1B: Criar Pasta do Projeto

Digite este comando (copie e cole):

```powershell
mkdir C:\Projetos\Estacionei
```

**O que significa:**
- `mkdir` = "make directory" (criar pasta)
- `C:\Projetos\Estacionei` = caminho da pasta

**O que vai aparecer:**
```
PS C:\Users\Seu-Usuario>
```

(Nada de erro significa sucesso!)

### Passo 1C: Entrar na Pasta

Digite:

```powershell
cd C:\Projetos\Estacionei
```

**O que significa:**
- `cd` = "change directory" (entrar na pasta)

**O que vai aparecer:**
```
PS C:\Projetos\Estacionei>
```

Note que mudou o final da linha! Você está agora **dentro** da pasta.

### Passo 1D: Clonar o Repositório

Copie e cole este comando **exatamente como está:**

```powershell
git clone https://github.com/seu-usuario/estacionei.git .
```

**⚠️ IMPORTANTE: O ponto (`.`) no final é obrigatório!**

**O que significa:**
- `git clone` = copiar código de um repositório
- `https://github.com/seu-usuario/estacionei.git` = localização do código
- `.` = colocar aqui nesta pasta (o ponto significa "esta pasta")

**O que vai aparecer:**

```
Clonando para '.'...
remote: Enumerando objetos: 102, concluído.
remote: Contando objetos: 100% (102/102), concluído.
remote: Comprimindo objetos: 100% (72/72), concluído.
Recebendo objetos: 100% (102/102), 245.50 KiB | 2.56 MiB/s, concluído.
```

**Tempo: 30 segundos a 1 minuto**

### Passo 1E: Verificar se Funcionou

Digite:

```powershell
ls
```

**O que significa:**
- `ls` = "list" (listar arquivos)

**O que vai aparecer:**

```
Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d-----        17/04/2025     10:30                src
d-----        17/04/2025     10:30                public
-a----        17/04/2025     10:30         1.2KB .env.example
-a----        17/04/2025     10:30         0.5KB .gitignore
-a----        17/04/2025     10:30         2.1KB package.json
-a----        17/04/2025     10:30         1.8KB README.md
-a----        17/04/2025     10:30         0.8KB QUICKSTART.md
-a----        17/04/2025     10:30         3.2KB DEPLOY.md
-a----        17/04/2025     10:30         2.5KB tailwind.config.js
-a----        17/04/2025     10:30         0.6KB index.html
```

✅ Se ver esses arquivos = Clone funcionou!

### Passo 1F: Instalar Dependências

Digite:

```powershell
npm install
```

**O que significa:**
- `npm` = gerenciador de pacotes/bibliotecas
- `install` = instalar

**O que vai aparecer:**

```
npm warn deprecated ... (pode ter alguns avisos, ignora)
added 245 packages, and audited 245 packages in 1m 45s
```

**Tempo: 2-5 minutos** (pode demorar)

### Passo 1G: Verificar Novamente

Digite:

```powershell
ls
```

Agora você deve ver uma pasta chamada `node_modules`:

```
d-----        17/04/2025     10:30                node_modules
d-----        17/04/2025     10:30                src
d-----        17/04/2025     10:30                public
...
```

✅ **Pronto! Passo 1 completo no Windows!**

---

## MAC: Passo 1 Completo

### Passo 1A: Abrir Terminal

1. Pressione: `Cmd + Espaço`
2. Digite: `terminal`
3. Pressione: `Enter`

Vai abrir uma janela com:

```
seu-usuario@MacBook ~ %
```

### Passo 1B: Criar Pasta do Projeto

Digite:

```bash
mkdir ~/Projetos/Estacionei
```

**O que significa:**
- `mkdir` = criar pasta
- `~/Projetos/Estacionei` = pasta na sua home + Projetos + Estacionei

### Passo 1C: Entrar na Pasta

Digite:

```bash
cd ~/Projetos/Estacionei
```

Agora você está dentro. Terminal mostra:

```
seu-usuario@MacBook Estacionei %
```

### Passo 1D: Clonar o Repositório

Copie e cole:

```bash
git clone https://github.com/seu-usuario/estacionei.git .
```

**⚠️ NÃO ESQUEÇA O PONTO (`.`) NO FINAL!**

**O que vai aparecer:**

```
Clonando para '.'...
remote: Enumerando objetos: 102, concluído
...
```

**Tempo: 30 segundos a 1 minuto**

### Passo 1E: Verificar se Funcionou

Digite:

```bash
ls -la
```

**O que significa:**
- `ls` = listar
- `-la` = mostrar todos os arquivos (inclusive ocultos)

**O que vai aparecer:**

```
total 112
drwxr-xr-x  15 seu-usuario  staff   480 17 abr 10:30 .
drwxr-xr-x   3 seu-usuario  staff    96 17 abr 10:30 ..
-rw-r--r--   1 seu-usuario  staff  1.2K 17 abr 10:30 .env.example
-rw-r--r--   1 seu-usuario  staff  2.1K 17 abr 10:30 package.json
drwxr-xr-x  45 seu-usuario  staff  1.4K 17 abr 10:30 src
drwxr-xr-x  12 seu-usuario  staff   384 17 abr 10:30 public
-rw-r--r--   1 seu-usuario  staff  0.8K 17 abr 10:30 QUICKSTART.md
...
```

✅ Clone funcionou!

### Passo 1F: Instalar Dependências

Digite:

```bash
npm install
```

**O que vai aparecer:**

```
npm warn deprecated ... (alguns avisos, ignora)
added 245 packages, and audited 245 packages in 1m 45s
```

**Tempo: 2-5 minutos**

### Passo 1G: Verificar Novamente

Digite:

```bash
ls
```

Você deve ver `node_modules`:

```
node_modules
src
public
package.json
...
```

✅ **Pronto! Passo 1 completo no Mac!**

---

## LINUX: Passo 1 Completo

### Passo 1A: Abrir Terminal

Pressione: `Ctrl + Alt + T`

Terminal vai abrir com:

```
seu-usuario@seu-pc:~$
```

### Passo 1B: Criar Pasta

Digite:

```bash
mkdir ~/Projetos/Estacionei
```

### Passo 1C: Entrar na Pasta

Digite:

```bash
cd ~/Projetos/Estacionei
```

Terminal mostra:

```
seu-usuario@seu-pc:~/Projetos/Estacionei$
```

### Passo 1D: Clonar Repositório

Copie e cole:

```bash
git clone https://github.com/seu-usuario/estacionei.git .
```

**⚠️ NÃO ESQUEÇA O PONTO (`.`) NO FINAL!**

**Tempo: 30 segundos a 1 minuto**

### Passo 1E: Verificar

Digite:

```bash
ls -la
```

Você deve ver os arquivos clonados.

✅ Clone funcionou!

### Passo 1F: Instalar Dependências

Digite:

```bash
npm install
```

**Tempo: 2-5 minutos**

### Passo 1G: Verificar

Digite:

```bash
ls
```

Deve aparecer `node_modules`.

✅ **Pronto! Passo 1 completo no Linux!**

---

## 🎉 PARABÉNS!

Você completou o **Passo 1** em todos os Sistemas Operacionais!

---

## O QUE ACONTECEU?

### Quando você digitou `git clone https://github.com/seu-usuario/estacionei.git .`

Git:
1. ✅ Conectou ao GitHub
2. ✅ Baixou todos os arquivos do repositório
3. ✅ Colocou na sua pasta (`estacionei/`)

### Quando você digitou `npm install`

NPM:
1. ✅ Leu o arquivo `package.json` (lista de dependências)
2. ✅ Baixou todas as 245 bibliotecas necessárias
3. ✅ Colocou em `node_modules/`

---

## 📂 Sua Pasta Agora Tem:

```
Estacionei/
├── node_modules/          ← 245 bibliotecas
├── src/                   ← Código React
│   ├── components/
│   ├── pages/
│   ├── config/
│   ├── store/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/                ← Imagens, ícones
├── package.json           ← Lista de dependências
├── tailwind.config.js     ← Configuração de estilos
├── postcss.config.js      ← Processamento de CSS
├── .env.example           ← Template de variáveis
├── index.html             ← HTML raiz
├── README.md              ← Documentação
└── QUICKSTART.md          ← Guia rápido
```

---

## ❌ PROBLEMAS E SOLUÇÕES

### Problema 1: "git: command not found"

**Significa:** Git não está instalado

**Solução:**
1. Instale Git (siga PRÉ-REQUISITO 1)
2. Reinicie o terminal
3. Tente novamente

---

### Problema 2: "npm: command not found"

**Significa:** Node.js não está instalado

**Solução:**
1. Instale Node.js (siga PRÉ-REQUISITO 2)
2. Reinicie o terminal
3. Tente novamente

---

### Problema 3: "fatal: could not read Username for 'https://github.com'"

**Significa:** GitHub está pedindo autenticação

**Solução:**
1. Digite seu username do GitHub
2. Pressione Enter
3. Digite seu token (em vez de senha)
   - Vá em: https://github.com/settings/tokens
   - Clique "Generate new token"
   - Copie e cole no terminal

---

### Problema 4: "npm ERR! ERESOLVE unable to resolve dependency"

**Significa:** Conflito de dependências (raro)

**Solução:**
```bash
npm install --legacy-peer-deps
```

---

### Problema 5: "permission denied"

**Significa:** Sem permissão na pasta (Mac/Linux)

**Solução:**
```bash
sudo chown -R $USER ~/Projetos/Estacionei
npm install
```

---

## ✅ CHECKLIST FINAL

- [ ] Git instalado (`git --version`)
- [ ] Node.js instalado (`node --version`)
- [ ] NPM instalado (`npm --version`)
- [ ] Pasta criada
- [ ] Repositório clonado
- [ ] Arquivos visíveis (`ls`)
- [ ] Dependências instaladas (`npm install`)
- [ ] `node_modules` pasta existe
- [ ] Nenhum erro no terminal

---

## 🚀 PRÓXIMO PASSO

Quando terminar este passo com sucesso, vá para:

**→ PASSO 2: Criar Projeto Firebase** (QUICKSTART.md)

---

## 💡 DICAS EXTRAS

### Abrir pasta em Visual Studio Code

```bash
code .
```

(O ponto `.` significa "esta pasta")

### Ver conteúdo de um arquivo

```bash
cat package.json
```

### Deletar a pasta inteira (se der erro)

```bash
rm -rf ~/Projetos/Estacionei
```

Depois refaça desde o começo.

---

**Pronto! Você está preparado para fazer o Passo 1! 🎊**

Qualquer dúvida, releia este guia. Tudo está explicado!
