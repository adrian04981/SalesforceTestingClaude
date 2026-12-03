# Setup Salesforce - Guía Paso a Paso

Este documento describe cómo configurar Salesforce para que funcione con la Toallas App.

## Paso 1: Crear Connected App

### Acceso a Setup

1. Inicia sesión en tu org Salesforce
2. Click en el ícono de engranaje (⚙️) arriba a la derecha
3. Click **Setup**

### Crear la App

1. En el panel izquierdo, busca: **App Manager**
2. Click en **App Manager** (bajo "Apps")
3. Click en botón azul **New Connected App** (arriba a la derecha)

### Rellenar Información Básica

En la sección "Basic Information":

| Campo | Valor |
|-------|-------|
| Connected App Name | `Toallas Web App` |
| API Name | `Toallas_Web_App` (auto) |
| Description | `App web para gestión de ventas de toallas` |
| Contact Email | tu email |
| Logo Image URL | (dejar en blanco) |

### Habilitar OAuth

1. Scroll down a sección "API (Enable OAuth Settings)"
2. **Marca checkbox**: "Enable OAuth Settings"
3. En **Callback URL**, ingresa:
   ```
   http://localhost:5173/callback
   ```
   (Cambiar a `https://tuapp.vercel.app/callback` después de deploy)

### Seleccionar OAuth Scopes

En "Selected OAuth Scopes":

1. En el dropdown a la izquierda, selecciona:
   - `full` (Full access)
   - `refresh_token` (Refresh token, offline access)
   - `offline_access` (Offline access)

2. Click el botón **Add (→)** para cada uno

La lista de "Selected OAuth Scopes" debe mostrar:
- `full`
- `refresh_token` 
- `offline_access`

### Guardar

Click en botón azul **Save** (abajo)

**Esperar a que se cree** (~10 segundos)

---

## Paso 2: Obtener Credenciales

### Ir a App Manager

1. Setup → **App Manager** (si no estás ya ahí)
2. Busca **"Toallas Web App"** en la lista
3. Click en el dropdown **▼** del lado derecho
4. Click **Manage**

### Habilitar OAuth para todos

1. Click en botón **Edit Policies** (arriba)
2. En **OAuth policies**:
   - Cambiar de "Admin must approve" → **"All users are pre-authorized"**
3. Click **Save**

### Obtener Credenciales

1. Vuelve a la app (Setup → App Manager → Toallas Web App)
2. Click en el dropdown **▼** → **View**
3. Scroll a sección **API (Enable OAuth Settings)**
4. Encontrarás:
   - **Consumer Key** = `VITE_SALESFORCE_CLIENT_ID`
   - **Consumer Secret** = Click "Reveal" para verlo

**COPIAR ambos valores**

---

## Paso 3: Obtener Instance URL

Tu Instance URL es el dominio base de Salesforce.

### Opción A: Desde el browser

Mira la URL de tu navegador, ej:
```
https://resourceful-shark-smwdoj.my.salesforce.com/setup/...
```

La Instance URL es:
```
https://resourceful-shark-smwdoj.my.salesforce.com
```

**COPIAR este URL**

### Opción B: Desde Setup

1. Setup (engranaje) → **Company Information**
2. Busca el campo **Instance** o **My Domain** 
3. Combina con `https://<value>.my.salesforce.com`

---

## Paso 4: Verificar Permisos API

Asegúrate de que tu usuario tiene permisos para:
- Crear Opportunities
- Adjuntar Attachments
- Acceder a Accounts

### Check de Permisos

1. Setup → **Users** → Click en tu nombre
2. En **Permission Sets**, verifica que tengas:
   - Sistema Admin, o
   - Permission set con permisos API

Si no tienes, pide a un admin que agregue permisos.

---

## Paso 5: Configurar Variables de Entorno Local

### Archivo .env.local

En la carpeta `app-toallas/`, crea archivo `.env.local`:

```bash
# Copiar del archivo .env.example
cp .env.example .env.local
```

Edita `.env.local` y rellena:

```env
# De Paso 2
VITE_SALESFORCE_CLIENT_ID=your_client_id_here
SALESFORCE_CLIENT_SECRET=your_client_secret_here

# De Paso 3
VITE_SALESFORCE_INSTANCE_URL=https://resourceful-shark-smwdoj.my.salesforce.com

# Local development
VITE_SALESFORCE_REDIRECT_URI=http://localhost:5173/callback
VITE_API_BASE_URL=http://localhost:3000
```

**⚠️ IMPORTANTE**: Nunca pushear `.env.local` a GitHub (está en `.gitignore`)

---

## Paso 6: Verificar Configuración

### Test Local

1. Terminal: `npm run dev` (frontend en 5173)
2. Otra terminal: `vercel dev` (backend en 3000)
3. Abre `http://localhost:5173/login`
4. Click "Iniciar sesión con Salesforce"
5. Debe redirigir a login de SF y volver

Si falla:
- Verifica Consumer Key/Secret
- Verifica Callback URL en Connected App
- Verifica permisos

---

## Paso 7: Deployment a Vercel

### Antes de Desplegar

1. Push a GitHub (sin `.env.local`)
2. Crear repo privado en GitHub
3. Conectar a Vercel

### Variables de Entorno en Vercel

En [vercel.com](https://vercel.com) dashboard:

1. Project → Settings → Environment Variables
2. Añadir:
   - Nombre: `VITE_SALESFORCE_CLIENT_ID`
   - Valor: (Consumer Key)
   - Environments: Production, Preview, Development

3. Repetir para:
   - `VITE_SALESFORCE_INSTANCE_URL`
   - `SALESFORCE_CLIENT_SECRET`
   - `VITE_SALESFORCE_REDIRECT_URI` = `https://tuapp.vercel.app/callback`

### Actualizar Callback URL en Salesforce

Después del primer deploy:

1. Setup → App Manager → Toallas Web App
2. Click dropdown → **Manage**
3. Click **Edit** (arriba)
4. **Callback URL** cambiar de `http://localhost:5173/callback` a:
   ```
   https://tuapp.vercel.app/callback
   ```
   (Reemplazar "tuapp" con tu dominio real de Vercel)

5. **Save**

---

## Verificación Final

### Checklist

- [ ] Connected App creado en Salesforce
- [ ] OAuth habilitado
- [ ] Consumer Key/Secret obtenido
- [ ] Instance URL copiado
- [ ] `.env.local` configurado (local)
- [ ] Variables en Vercel configuradas (producción)
- [ ] Callback URL actualizado en Salesforce
- [ ] Login funciona localmente
- [ ] Login funciona en producción

---

## Troubleshooting

### Error: "Invalid client ID"
- Verifica que copiaste el Consumer Key correctamente
- Sin espacios al inicio/final
- Es case-sensitive

### Error: "Redirect URI mismatch"
- Verifica que el Callback URL en Salesforce **coincida exactamente** con:
  - `http://localhost:5173/callback` (local)
  - `https://tuapp.vercel.app/callback` (producción)

### Error: "Unauthorized"
- El token expiró (2 horas)
- Haz logout y vuelve a login
- En futuro implementaremos refresh token

### Error: "Permission denied"
- Tu usuario no tiene permisos API
- Pide a admin que agregue permisos
- O asigna a "System Admin" profile

### No puedo ver "Toallas Web App" en App Manager
- Espera unos segundos después de crear
- Recarga página (F5)
- Verifica que creaste en "New Connected App" (no en "Create App")

---

## Referencias

- [Salesforce OAuth Docs](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_understanding_web_server_oauth_flow.html)
- [Connected App Setup](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm)
- [API Permissions](https://help.salesforce.com/s/articleView?id=sf.users_profiles_view_edit.htm)

---

Contacto: Si tienes dudas, pregunta al equipo de desarrollo.
