# Deployment Guide - Toallas Web App v1.0.0

**Fecha**: 2026-12-03  
**Estado**: 🟡 Fase: GitHub Setup (en progreso)  
**Release Type**: MVP - Initial Production Release  

---

## INICIO RÁPIDO

Este documento describe cómo llevar **Toallas Web App** a producción en **Vercel** conectada a **Salesforce resourceful-shark (Dev Edition)**.

### Fases de Deployment

| Fase | Descripción | Duración | Estado |
|------|-----------|----------|--------|
| 1. Salesforce Setup | Crear Connected App | ~15 min | ⏳ Manual (usuario) |
| 2. GitHub Init | Inicializar repo y push | ~10 min | ⏳ Manual (usuario) |
| 3. Vercel Deploy | Conectar y deployar | ~10 min | ⏳ Manual (usuario) |
| 4. Config Post-Deploy | Actualizar callbacks | ~5 min | ⏳ Manual (usuario) |
| 5. Testing E2E | Validación en producción | ~20 min | ⏳ Pendiente |

**Total estimado**: 60 min

---

## FASE 1: SALESFORCE SETUP (Manual)

La documentación completa está en **SETUP_SALESFORCE.md** (en este repo).

### Resumen Rápido

1. **Connected App**:
   - Setup → App Manager → New Connected App
   - Nombre: "Toallas Web App Production"
   - OAuth: Habilitado
   - Callback URL (inicial): `http://localhost:5173/callback`
   - Scopes: `full`, `refresh_token`, `offline_access`

2. **Credenciales** (guardar seguro, NO en git):
   - **Consumer Key** = `VITE_SALESFORCE_CLIENT_ID`
   - **Consumer Secret** = `SALESFORCE_CLIENT_SECRET`
   - **Instance URL** = `https://resourceful-shark-smwdoj-dev-ed.trailblaze.my.salesforce.com`

3. **OAuth Policies**:
   - App Manager → Edit Policies → "All users are pre-authorized"

**Archivo de referencia**: [`SETUP_SALESFORCE.md`](./SETUP_SALESFORCE.md)

---

## FASE 2: GITHUB SETUP (Manual)

### 2.1 Crear Repo en GitHub

1. Va a https://github.com/new
2. **Repository name**: `toallas-app`
3. **Description**: "Salesforce CRM Web App para ventas de toallas"
4. **Privacy**: Privado (recomendado)
5. Click **Create repository**
6. **Copia el URL**: ej. `https://github.com/YOUR_USERNAME/toallas-app.git`

### 2.2 Inicializar Git Localmente (desde PowerShell)

```powershell
# 1. Abrir PowerShell en el directorio del proyecto
cd c:\Users\adria\SalesforceTestingxClaude\app-toallas

# 2. Verificar que Git está instalado
git --version

# 3. Inicializar repo
git init
git config user.name "Tu Nombre"
git config user.email "tu.email@gmail.com"

# 4. Agregar todos los archivos (excepto .gitignore)
git add .

# 5. Crear commit inicial
git commit -m "Initial commit: Toallas Web App MVP

- Vue 3 + TypeScript frontend
- Node.js backend (Vercel Functions)
- Salesforce OAuth 2.0 integration
- 36 test cases + 50%+ coverage
- QA approved with observations
"

# 6. Agregar remote de GitHub
git remote add origin https://github.com/YOUR_USERNAME/toallas-app.git
git branch -M main

# 7. Push a GitHub
git push -u origin main
```

**Notas**:
- `.env.local` está en `.gitignore` (✅ no se pushea)
- `node_modules/` está ignorado (✅ no se pushea)
- Solo código + config se pushea

**Archivo de referencia**: [`GITHUB_SETUP.md`](./GITHUB_SETUP.md)

---

## FASE 3: VERCEL DEPLOYMENT (Manual)

### 3.1 Conectar Vercel a GitHub

1. Va a https://vercel.com (login con GitHub)
2. Click **New Project**
3. Selecciona repo `toallas-app`
4. Click **Import**

### 3.2 Configurar Variables de Entorno

Cuando Vercel pida "Environment Variables", **agrega estas 4 variables**:

```
Nombre: VITE_SALESFORCE_CLIENT_ID
Valor: <COPIAR Consumer Key de Salesforce>
Environments: Production, Preview, Development

Nombre: VITE_SALESFORCE_INSTANCE_URL
Valor: https://resourceful-shark-smwdoj-dev-ed.trailblaze.my.salesforce.com
Environments: Production, Preview, Development

Nombre: VITE_SALESFORCE_REDIRECT_URI
Valor: https://toallas-app.vercel.app/callback
Environments: Production, Preview, Development

Nombre: SALESFORCE_CLIENT_SECRET
Valor: <COPIAR Consumer Secret de Salesforce>
Environments: Production only (IMPORTANTE: solo production)
```

### 3.3 Deploy

1. Click **Deploy**
2. Espera 3-5 minutos (build + deploy)
3. Cuando finalice, verás URL: **https://toallas-app.vercel.app** (o tu dominio)

**Estado esperado**: ✅ Green checkmark (Deployment successful)

**Archivo de referencia**: [`VERCEL_SETUP.md`](./VERCEL_SETUP.md)

---

## FASE 4: POST-DEPLOYMENT CONFIG

### 4.1 Actualizar Callback URL en Salesforce

Ahora que tienes URL de Vercel, actualiza la Connected App:

1. Salesforce Setup → App Manager → Toallas Web App Production
2. Click dropdown → **Manage**
3. Click **Edit** (arriba)
4. Campo **Callback URL**: cambia a `https://toallas-app.vercel.app/callback`
5. Click **Save**

### 4.2 Verificar Variables en Vercel

En https://vercel.com dashboard:

1. Project → **Settings** → **Environment Variables**
2. Verifica que están todas 4 variables
3. Verifica que `SALESFORCE_CLIENT_SECRET` **NO** está en "Preview"

---

## FASE 5: TESTING E2E EN PRODUCCIÓN

Antes de considerar el deployment como completado, valida:

### 5.1 Verificar que la App Levanta
```bash
curl -I https://toallas-app.vercel.app
# Esperado: HTTP 200
```

### 5.2 Test OAuth Login
1. Abre https://toallas-app.vercel.app
2. Debes ver botón "Iniciar sesión con Salesforce"
3. Click → redirige a Salesforce login
4. Login con tu usuario de resourceful-shark
5. Autoriza permisos (si es primera vez)
6. Redirige a app → dashboard cargado
7. **✅ Éxito**: Token en localStorage, dashboard visible

### 5.3 Test Crear Venta
1. Click "Nueva Venta"
2. Paso 1: Busca cliente (ej. "D002")
3. Pasos 2-6: Completa con datos de prueba
4. Click "Guardar venta"
5. Verifica en Salesforce: Opportunity creado con datos correctos

### 5.4 Test Dashboard
1. Home → Dashboard
2. Verifica: Tarjetas con números, tabla con venta que creaste
3. Espera 30 segundos → debe auto-actualizar

### 5.5 Test Mobile
1. Abre DevTools (F12) en navegador
2. Toggle Mobile view (Ctrl+Shift+M)
3. Navega por toda la app en viewport 375px
4. Verifica que todo es usable (botones clickeables, sin overflow)

---

## ROLLBACK (Si hay problemas)

### Opción A: Revertir en Vercel (Rápido - 1 min)

1. Va a https://vercel.com → toallas-app → **Deployments**
2. Encuentra el deployment anterior (last green one)
3. Click **...** → **Promote to Production**
4. Confirma

### Opción B: Revertir en GitHub (Completo - 5 min)

```powershell
cd c:\Users\adria\SalesforceTestingxClaude\app-toallas

# Ver commits
git log --oneline -10

# Si necesitas revertir a anterior
git revert HEAD
git push origin main

# Vercel auto-redeploya en push
```

**Plan completo**: [`ROLLBACK_PLAN.md`](./ROLLBACK_PLAN.md)

---

## MONITOREO POST-DEPLOY

### Vercel Dashboard
- URL: https://vercel.com/dashboard
- Monitorea: Deployment status, error rate, performance

### Logs en Vercel
```bash
# Instalar Vercel CLI (si no lo tienes)
npm install -g vercel

# Ver logs
vercel logs

# Ver solo errores
vercel logs --error
```

### Problemas Comunes

| Problema | Solución |
|----------|----------|
| Login redirige a error | Verifica Callback URL en Salesforce y Vercel env vars |
| Venta no se guarda | Verifica que usuario tiene permisos de crear Opp en SF |
| Foto no se adjunta | Verifica archivo < 5MB y formato JPEG/PNG |
| Dashboard no carga | Verifica VITE_SALESFORCE_INSTANCE_URL en Vercel |

**Guía completa**: [`TROUBLESHOOTING.md`](./TROUBLESHOOTING.md)

---

## RELEASE NOTES

**Versión**: 1.0.0 (MVP)  
**Fecha**: 2026-12-03  

### Cambios en esta Release
- ✅ Login OAuth con Salesforce
- ✅ Crear ventas (Opportunities) desde web
- ✅ Dashboard con resumen de ventas
- ✅ Adjuntar fotos de pago
- ✅ Búsqueda de clientes (autocomplete)
- ✅ Responsive mobile-first design
- ✅ 36 test cases + 50% coverage

### Cambios Manuales Requeridos
- **Salesforce**: Connected App creado
- **GitHub**: Repo creado y code pusheado
- **Vercel**: Proyecto creado y env vars configuradas
- **Salesforce**: Callback URL actualizado a Vercel URL

### Cambios para Futuras Releases
- [ ] Refresh token automático
- [ ] Validación CRUD/FLS en backend
- [ ] Logging mejorado
- [ ] Rate limiting
- [ ] Export a PDF

**Documento completo**: [`RELEASE_NOTES.md`](./RELEASE_NOTES.md)

---

## CHECKLIST FINAL

Antes de considerar deployment como "completado":

### Fase 1: Salesforce
- [ ] Connected App creado
- [ ] OAuth scopes configurados
- [ ] Consumer Key/Secret copiado
- [ ] OAuth policies: "All users pre-authorized"

### Fase 2: GitHub
- [ ] Repo creado en GitHub
- [ ] Git inicializado localmente
- [ ] Commit inicial pusheado
- [ ] `.env.local` no está en repo (en .gitignore)

### Fase 3: Vercel
- [ ] Proyecto creado en Vercel
- [ ] GitHub conectado
- [ ] 4 variables de entorno configuradas
- [ ] Deploy completado exitosamente

### Fase 4: Post-Deploy
- [ ] Callback URL actualizado en Salesforce
- [ ] Variables en Vercel verificadas

### Fase 5: Testing
- [ ] OAuth login funciona
- [ ] Dashboard muestra datos
- [ ] Crear venta funciona
- [ ] Foto se adjunta
- [ ] Mobile UI responsive

---

## CONTACTOS Y REFERENCIAS

| Rol | Contacto | Responsabilidad |
|-----|----------|-----------------|
| DevOps | Claude sf-devops | Deploy, monitoreo, rollback |
| Support | - | Soporte a usuarios |
| Product Owner | - | UAT, go-live decision |

**URLs Importantes**:
- Vercel: https://vercel.com
- GitHub: https://github.com
- Salesforce: https://resourceful-shark-smwdoj-dev-ed.trailblaze.my.salesforce.com
- App: https://toallas-app.vercel.app (post-deploy)

---

**Última actualización**: 2026-12-03  
**Estado**: 🟡 En Progreso (esperando manual del usuario)  
**Próximo paso**: Crear Connected App en Salesforce (ver PHASE 1 arriba)
