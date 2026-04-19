# 🚀 Usando o Token no Terminal - Passo-a-Passo

Você criou o token ✅. Agora vamos usar!

---

## 📋 O que você tem:

- ✅ Token criado (ex: `ghp_xxxxxxxxxxxxxxxxxxxx`)
- ✅ Está na pasta `/Users/leonardokreutzrodrigues/Projetos/Estacionei`
- ❌ Ainda não clonou o código

---

## 🎯 PASSO-A-PASSO (Super Simples)

### Passo 1: Digite o Comando de Clone

No terminal, digite **exatamente assim:**

```bash
git clone https://github.com/seu-usuario/estacionei.git .
```

**Substitua `seu-usuario` pelo seu username do GitHub**

Exemplo real (seu caso):
```bash
git clone https://github.com/leonardokreutzrodrigues/estacionei.git .
```

Pressione **Enter**.

---

### Passo 2: Git Pede Username

Vai aparecer:

```
Username for 'https://github.com': 
```

**Digite seu username do GitHub:**

```
leonardokreutzrodrigues
```

Pressione **Enter**.

---

### Passo 3: Git Pede Password

Vai aparecer:

```
Password for 'https://leonardokreutzrodrigues@github.com': 
```

**Agora você cola o token** (não digita, cola!)

#### Como colar:

**Mac:**
- Pressione: `Cmd + V`

**Windows:**
- Pressione: `Ctrl + V`

**Linux:**
- Pressione: `Ctrl + V`

#### O que vai parecer:

```
Password for 'https://leonardokreutzrodrigues@github.com': ghp_xxxxxxxxxxxxxxxxxxxx
```

Mas você **não vai ver o token sendo digitado** (é normal!)

Pressione **Enter**.

---

### Passo 4: Pergunta se Quer Salvar

Pode aparecer:

```
Save password credentials to '/Users/leonardokreutzrodrigues/.git-credentials'? [Y/n]
```

**Digite: `Y` (yes)**

Isso faz o Git lembrar suas credenciais. Próximas vezes não vai pedir!

---

### Passo 5: Clone Começar

Terminal vai mostrar:

```
Clonando para '.'...
remote: Enumerating objects: 102, done.
remote: Counting objects: 100% (102/102), done.
remote: Compressing objects: 100% (72/72), done.
Recebendo objetos: 100% (102/102), 245.50 KiB | 2.56 MiB/s, done.
```

**Aguarde até terminar** (pode levar 30 segundos a 1 minuto)

---

### Passo 6: Verificar se Funcionou

Quando terminar, digite:

```bash
ls
```

**Deve aparecer:**

```
README.md
package.json
src
public
index.html
...
```

✅ **Clone funcionou!**

---

### Passo 7: Instalar Dependências

Agora digite:

```bash
npm install
```

**O que vai aparecer:**

```
npm warn deprecated ... (ignora avisos)
added 245 packages, and audited 245 packages in 1m 45s
```

**Aguarde até terminar** (pode levar 2-5 minutos)

---

### Passo 8: Verificar Instalação

Quando terminar, digite:

```bash
ls
```

**Deve aparecer:**

```
README.md
package.json
src
public
node_modules
...
```

Se vir `node_modules`, significa:

✅ **Passo 1 COMPLETO!** 🎊

---

## 📝 RESUMO VISUAL

```
Você digita:
git clone https://github.com/leonardokreutzrodrigues/estacionei.git .

↓

Git pede Username:
Username for 'https://github.com': leonardokreutzrodrigues

↓

Git pede Password:
Password for 'https://leonardokreutzrodrigues@github.com': [você cola o token]

↓

Git pergunta se salva:
Save password credentials...? [Y/n] Y

↓

Clone acontece:
Clonando para '.'...
Recebendo objetos: 100%...

↓

npm install:
npm install

↓

Instalação:
added 245 packages...

↓

Pronto!
ls → mostra node_modules
```

---

## ⚠️ IMPORTANTE

### NÃO FAÇA ISSO:

❌ Não coloque token na linha de comando:
```bash
git clone https://seu-usuario:TOKEN@github.com/seu-usuario/estacionei.git .
```

Por quê? Token fica visível no histórico do terminal!

### FAÇA ASSIM:

✅ Deixe Git pedir:
```bash
git clone https://github.com/seu-usuario/estacionei.git .
# Git pede username
# Git pede token (cola aqui)
```

Token não fica no histórico!

---

## 🚀 COMANDO FINAL (Se Tudo Junto)

Se quiser fazer tudo de uma vez:

```bash
# Já está em: /Users/leonardokreutzrodrigues/Projetos/Estacionei

# Clone
git clone https://github.com/leonardokreutzrodrigues/estacionei.git .
# (Git pede username: leonardokreutzrodrigues)
# (Git pede password: cola o token)
# (Git pergunta salvar: Y)

# Instalar
npm install

# Verificar
ls

# Pronto! Passo 1 completo!
```

---

## ❓ Se Algo der Errado

### "fatal: Authentication failed"

**Significa:** Token errado ou expirado

**Solução:**
1. Verifique se copiar token corretamente
2. Ou crie novo token em: https://github.com/settings/tokens

### "fatal: destination path '.' already exists"

**Significa:** Pasta tem arquivos antigos

**Solução:**
```bash
cd ~/Projetos
rm -rf Estacionei
mkdir Estacionei
cd Estacionei
git clone https://github.com/seu-usuario/estacionei.git .
```

### "npm: command not found"

**Significa:** Node.js não está instalado

**Solução:**
```bash
node --version
# Se der erro, instale Node.js de novo
```

---

## ✅ CHECKLIST FINAL

- [ ] Digitou comando clone com seu username
- [ ] Entrou com username quando pediu
- [ ] Colou token quando pediu password
- [ ] Respondeu Y para salvar credenciais
- [ ] Clone terminou (mostra "Recebendo objetos: 100%")
- [ ] `npm install` completou (mostra "added 245 packages")
- [ ] `ls` mostra `node_modules`
- [ ] Nenhum erro vermelho no terminal

---

## 🎉 PARABÉNS!

Se chegou até aqui com sucesso:

✅ **PASSO 1 ESTÁ COMPLETO!**

Próximo passo: **PASSO 2 (Criar Projeto Firebase)** em QUICKSTART.md

---

**Tenta agora! Me avisa quando terminar! 🚀**
