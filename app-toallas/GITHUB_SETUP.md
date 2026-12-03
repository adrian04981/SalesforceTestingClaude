# GitHub Setup - Pasos Detallados

Este documento explica cómo crear el repo en GitHub y pushear el código.

---

## PASO 1: Crear Repo en GitHub

### 1.1 Ir a GitHub

1. Abre tu navegador: https://github.com
2. Si no estás logged in, haz login con tu cuenta
3. Click en el **+** (arriba a la derecha)
4. Click **New repository**

### 1.2 Configurar el Repo

Rellena los campos:

| Campo | Valor |
|-------|-------|
| **Repository name** | `toallas-app` |
| **Description** | `Salesforce CRM Web App para ventas de toallas` |
| **Visibility** | ⚫ Private (recomendado) |
| **Initialize with** | ❌ NO marques "Add .gitignore" (ya lo tenemos) |
| **Initialize with** | ❌ NO marques "Add a license" (opcional) |

### 1.3 Crear Repo

Click el botón verde **Create repository**

GitHub te mostrará una pantalla con instrucciones. Te darán un URL como:
```
https://github.com/YOUR_USERNAME/toallas-app.git
```

**COPIAR este URL** (lo necesitarás en el siguiente paso)

---

## PASO 2: Inicializar Git Localmente

Abre **PowerShell** en tu máquina.

### 2.1 Verificar Git

Primero, asegúrate de que Git está instalado:

```powershell
git --version
```

**Esperado**: `git version 2.x.x` (o similar)

**Si error "git: comando no encontrado"**:
1. Descargar desde https://git-scm.com/download/win
2. Ejecutar instalador (aceptar defaults)
3. Reiniciar PowerShell
4. Vuelve a intentar `git --version`

### 2.2 Navegar al Proyecto

```powershell
cd c:\Users\adria\SalesforceTestingxClaude\app-toallas
```

Verifica que estés en la carpeta correcta:

```powershell
dir
```

Deberías ver: `src/`, `api/`, `package.json`, `vercel.json`, etc.

### 2.3 Inicializar Repo

```powershell
git init
```

Esto crea un directorio oculto `.git/`

### 2.4 Configurar Usuario

```powershell
git config user.name "Tu Nombre Completo"
git config user.email "tu.email@gmail.com"
```

**Ejemplo**:
```powershell
git config user.name "Adrian Armando"
git config user.email "adrian.armando20@gmail.com"
```

### 2.5 Agregar Archivos

```powershell
git add .
```

Esto agrega **todos** los archivos (excepto los en `.gitignore`)

Verifica qué se va a commitear:

```powershell
git status
```

**Esperado**: Verás archivos listados en verde como "new file".

**NO deberías ver**: `.env.local`, `node_modules/`, `.vercel/`

Si algo está mal, actualiza `.gitignore` y vuelve a intentar.

### 2.6 Crear Commit Inicial

```powershell
git commit -m "Initial commit: Toallas Web App MVP

- Vue 3 + TypeScript frontend
- Node.js backend (Vercel Functions)
- Salesforce OAuth 2.0 integration
- 36 test cases + 50% coverage
- QA approved with observations
"
```

Esperado: Verás algo como "36 files changed, 5000+ insertions"

---

## PASO 3: Pushear a GitHub

### 3.1 Agregar Remote

Reemplaza `YOUR_USERNAME` con tu usuario de GitHub:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/toallas-app.git
```

**Ejemplo**:
```powershell
git remote add origin https://github.com/adrianarmando/toallas-app.git
```

Verifica:

```powershell
git remote -v
```

Deberías ver:
```
origin  https://github.com/adrianarmando/toallas-app.git (fetch)
origin  https://github.com/adrianarmando/toallas-app.git (push)
```

### 3.2 Cambiar Branch a Main

```powershell
git branch -M main
```

(En versiones antiguas de Git, el default es `master`, así que lo renombramos a `main`)

### 3.3 Push

```powershell
git push -u origin main
```

**Primera vez**: Git pedirá autenticación. Te abrirá el navegador para confirmar.

**Esperado**: Verás output como:
```
Enumerating objects: 36, done.
Counting objects: 100% (36/36), done.
Delta compression using up to 8 threads
Compressing objects: 100% (28/28), done.
Writing objects: 100% (36/36), 1.5 MiB | 500 KiB/s
...
To https://github.com/adrianarmando/toallas-app.git
 * [new branch]      main -> main
Branch 'main' is tracking 'origin/main'.
```

---

## PASO 4: Verificar en GitHub

1. Abre tu navegador: https://github.com/YOUR_USERNAME/toallas-app
2. Deberías ver el código: carpetas `src/`, `api/`, archivos `package.json`, etc.
3. Verifica que `.env.local` y `node_modules/` **NO** están (están ignorados)
4. Haz click en el commit (verás mensaje "Initial commit: Toallas Web App MVP")

---

## TROUBLESHOOTING

### Error: "fatal: not a git repository"
- Verifica que ejecutaste `git init` en la carpeta correcta
- Verifica que estás en `c:\Users\adria\SalesforceTestingxClaude\app-toallas`

### Error: "fatal: could not read Username"
- Primera vez: Git abre navegador para autenticación
- Confirma en el navegador
- Vuelve a intentar `git push`

### Error: "nothing added to commit"
- Probablemente todos los archivos están en `.gitignore`
- Verifica `.gitignore`
- Intenta: `git add -f package.json` para forzar

### Error: "rejected ... fetch first"
- El repo remoto tiene cambios que local no tiene
- Intenta: `git pull origin main` primero
- Luego: `git push origin main`

### No veo archivos en GitHub
- Espera 30 segundos (a veces tarda en actualizar)
- Recarga la página (F5)
- Verifica que hiciste `git push` exitosamente

---

## PRÓXIMO PASO

Una vez que GitHub tenga el código:

1. Ve a https://vercel.com
2. Click **New Project**
3. Selecciona `toallas-app` repo
4. Sigue los pasos en `VERCEL_SETUP.md`

---

**¿Preguntas?** Vuelve a leer la sección TROUBLESHOOTING arriba.
