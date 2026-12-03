# Vercel Setup - Pasos Detallados

Este documento explica cómo deployar la app a Vercel.

---

## PREREQUISITOS

✅ GitHub repo creado con código pusheado (ver `GITHUB_SETUP.md`)
✅ Salesforce Connected App creado (ver `SETUP_SALESFORCE.md`)
✅ Credenciales Salesforce copiadas (Consumer Key, Secret, Instance URL)

---

## PASO 1: Acceder a Vercel

### 1.1 Login en Vercel

1. Abre https://vercel.com
2. Click **Continue with GitHub**
3. Autoriza Vercel para acceder a tu GitHub (si es primera vez)

### 1.2 Dashboard

Deberías estar en la página principal de Vercel (mostrará proyectos previos, si los hay).

---

## PASO 2: Crear Nuevo Proyecto

### 2.1 Importar Repo

Click el botón grande **New Project** (arriba a la izquierda)

### 2.2 Seleccionar Repo

Vercel mostrará una lista de tus repos en GitHub.

Busca y selecciona **`toallas-app`**

Click **Import**

---

## PASO 3: Configurar Proyecto

### 3.1 Project Settings

Vercel te mostrará un formulario:

| Campo | Valor | Notas |
|-------|-------|-------|
| Project Name | `toallas-app` | Auto-detectado |
| Framework Preset | `Vite` | Auto-detectado |
| Root Directory | `./` | Auto-detectado |

Deja todo como está.

### 3.2 Build Settings

Vercel mostrará:

```
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

**Deja todo igual** (Vercel lo detectó correctamente)

---

## PASO 4: Configurar Variables de Entorno

### 4.1 Environment Variables

En el formulario, busca la sección **Environment Variables**.

Vas a agregar 4 variables. Para cada una:

1. Click el input **Name** y escribe el nombre
2. Click el input **Value** y pega el valor
3. En **Select Environment** elige los entornos
4. Click **Add**

### 4.2 Variable 1: VITE_SALESFORCE_CLIENT_ID

```
Name: VITE_SALESFORCE_CLIENT_ID
Value: <COPIAR Consumer Key de Salesforce>
Environments: Production, Preview, Development (all)
```

**Dónde copiar**:
- Salesforce Setup → App Manager → Toallas Web App Production
- View → API (Enable OAuth Settings) → Consumer Key
- Copy sin espacios

### 4.3 Variable 2: VITE_SALESFORCE_INSTANCE_URL

```
Name: VITE_SALESFORCE_INSTANCE_URL
Value: https://resourceful-shark-smwdoj-dev-ed.trailblaze.my.salesforce.com
Environments: Production, Preview, Development (all)
```

**Esta URL está fija** (es el dominio de tu org)

### 4.4 Variable 3: VITE_SALESFORCE_REDIRECT_URI

```
Name: VITE_SALESFORCE_REDIRECT_URI
Value: https://toallas-app.vercel.app/callback
Environments: Production, Preview, Development (all)
```

**Nota**: Ésta será tu URL final de Vercel (toallas-app.vercel.app)

### 4.5 Variable 4: SALESFORCE_CLIENT_SECRET

```
Name: SALESFORCE_CLIENT_SECRET
Value: <COPIAR Consumer Secret de Salesforce>
Environments: Production ONLY (⚠️ IMPORTANTE)
```

**IMPORTANTE**: 
- Deja marcado SOLO "Production"
- NO marques "Preview" ni "Development" (por seguridad)
- Esta es una credencial sensible

**Dónde copiar**:
- Salesforce Setup → App Manager → Toallas Web App Production
- View → API (Enable OAuth Settings) → Consumer Secret
- Click "Reveal" para verlo
- Copy sin espacios

---

## PASO 5: Deploy

### 5.1 Revisar Configuración

Antes de hacer click en Deploy, verifica:

- [ ] Project Name: `toallas-app`
- [ ] Framework: `Vite`
- [ ] Build Command: `npm run build`
- [ ] 4 variables de entorno agregadas
- [ ] `SALESFORCE_CLIENT_SECRET` SOLO en Production

### 5.2 Deploy

Click el botón azul grande **Deploy**

Vercel empezará el proceso:

1. **Building** (1-2 min): Compila el código
2. **Deploying** (1-2 min): Sube a servidores Vercel
3. **Ready** (si todo OK): Deploy completado

**Esperado**: Verde checkmark ✅ "Deployment Complete!"

### 5.3 URL de la App

Cuando finaliza, verás:

```
Congratulations! Your project has been deployed.
https://toallas-app.vercel.app
```

**COPIA esta URL** (la necesitarás para actualizar Salesforce)

---

## PASO 6: Verificar Deploy

### 6.1 Acceder a la App

Abre en el navegador: https://toallas-app.vercel.app

Deberías ver:

1. Página carga sin errores
2. Botón "Iniciar sesión con Salesforce"
3. No hay errores de conexión

### 6.2 Revisar Logs

Si algo falla, revisa logs en Vercel:

1. Dashboard de Vercel → toallas-app proyecto
2. Click pestaña **Deployments**
3. Click el último deployment
4. Click **Logs** (en la derecha)
5. Busca errores (rojo)

**Errores comunes**:
- `VITE_SALESFORCE_CLIENT_ID: undefined` → Falta la variable
- `Cannot find module` → Problema de build
- `ECONNREFUSED` → Problema de conexión a SF

---

## PASO 7: Actualizar Callback URL en Salesforce

Ahora que tienes la URL de Vercel, actualiza la Connected App:

### 7.1 En Salesforce

1. Abre tu org: https://resourceful-shark-smwdoj-dev-ed.trailblaze.my.salesforce.com
2. Setup (engranaje arriba derecha) → **App Manager**
3. Busca **Toallas Web App Production**
4. Click el dropdown **▼** → **Manage**
5. Click el botón **Edit** (arriba)

### 7.2 Actualizar Callback URL

Busca el campo **Callback URL**

Cambiar de:
```
http://localhost:5173/callback
```

A:
```
https://toallas-app.vercel.app/callback
```

Click **Save**

---

## PASO 8: Verificar que OAuth Funciona

### 8.1 Test Login

1. Abre tu app: https://toallas-app.vercel.app
2. Deberías ver botón "Iniciar sesión con Salesforce"
3. Click en el botón
4. Te redirige a Salesforce login
5. Login con tu usuario (ahinojok@resourceful-shark-smwdoj.com)
6. Pide permiso (primera vez)
7. Te redirige a tu app → **Dashboard debe cargarse**

**✅ Éxito**: Estás logged in, ves el dashboard

**❌ Error**: Revisa la sección TROUBLESHOOTING abajo

---

## PASO 9: Verificar Logs en Vercel

Para monitorear logs en producción:

### 9.1 Vercel CLI (Opcional)

Si tienes Node.js:

```powershell
npm install -g vercel
vercel login
vercel logs --follow
```

Verás logs en tiempo real de tu app.

### 9.2 Vercel Dashboard

1. Va a https://vercel.com → toallas-app
2. Pestaña **Logs**
3. Puedes ver errores en tiempo real

---

## TROUBLESHOOTING

### Error: "undefined is not a function (reading 'split')"

**Causa**: Variable `VITE_SALESFORCE_CLIENT_ID` no está definida en Vercel

**Solución**:
1. Vercel dashboard → Settings → Environment Variables
2. Verifica que `VITE_SALESFORCE_CLIENT_ID` existe
3. Si no, agrégalo
4. Ve a Deployments → Redeploy

### Error: "redirect_uri_mismatch"

**Causa**: La URL en Vercel no coincide con la en Salesforce

**Solución**:
1. Verifica que Callback URL en Salesforce es: `https://toallas-app.vercel.app/callback`
2. Verifica que `VITE_SALESFORCE_REDIRECT_URI` en Vercel es: `https://toallas-app.vercel.app/callback`
3. Ambas deben ser exactamente iguales

### Error: "invalid_client"

**Causa**: `SALESFORCE_CLIENT_SECRET` no existe o está en mal formato

**Solución**:
1. Copia Consumer Secret de Salesforce nuevamente
2. En Vercel, actualiza `SALESFORCE_CLIENT_SECRET`
3. Redeploy: Deployments → Select latest → Promote to Production

### App levanta pero botón de login no funciona

**Causa**: Frontend no puede comunicarse con backend (API)

**Solución**:
1. Verifica `VITE_API_BASE_URL` en Vercel (debe ser blank para usar mismo origen)
2. Revisa logs: Dashboard → Logs
3. Busca errores de CORS o conectividad

### Deploy se queda en "Building"

**Causa**: Build toma demasiado o hay error en build

**Solución**:
1. Espera 10 minutos (a veces tarda)
2. Si sigue, cancela: Click deployment → "Cancel"
3. Ve a Deployments → Redeploy
4. Revisa logs para ver error específico

---

## PRÓXIMO PASO

Una vez que todo funciona en Vercel:

1. ✅ Login funciona
2. ✅ Dashboard carga
3. ✅ App responde

Avanza a testing E2E: `DEPLOYMENT.md` - FASE 5

---

**¿Preguntas?** Vuelve a leer la sección TROUBLESHOOTING arriba o contacta support.
