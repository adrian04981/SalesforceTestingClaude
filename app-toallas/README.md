# Toallas App - Gestión de Ventas

Aplicación web para gestión de ventas de toallas para autos. Integrada con Salesforce mediante OAuth 2.0 y REST API.

## Stack Técnico

- **Frontend**: Vue 3 + TypeScript + Vite + TailwindCSS + Pinia
- **Backend**: Node.js + Vercel Functions (serverless)
- **Autenticación**: Salesforce OAuth 2.0
- **API**: Salesforce REST API v68.0
- **Deployment**: Vercel

## Requisitos Previos

1. **Node.js 18+**
2. **npm o yarn**
3. **Cuenta Salesforce Developer Edition**
4. **Vercel CLI** (opcional, para testing local)

## Setup Salesforce

### 1. Crear Connected App

1. Accede a tu org Salesforce
2. Ve a **Setup → Apps → App Manager**
3. Click **New Connected App**
4. Rellena los datos:
   - **App Name**: "Toallas Web App"
   - **API Name**: "Toallas_Web_App" (auto-generado)
   - **Contact Email**: tu email
5. Habilita OAuth:
   - Check "Enable OAuth Settings"
   - **Callback URL**: `https://tuapp.vercel.app/callback` (actualizar post-deploy)
   - **Selected OAuth Scopes**:
     - Full access (full)
     - Refresh token, offline access (refresh_token, offline_access)
   - Click Add (→)
6. Click **Save**
7. Espera a que se cree

### 2. Obtener Credenciales

1. Click en tu Connected App creada
2. Ve a **Manage Connected App**
3. Click **Edit Policies**
4. **OAuth policies**: Cambiar a "All users are pre-authorized"
5. Click **Save**
6. Ve a **API (Enable OAuth Settings)**
7. Copia:
   - **Client ID**
   - **Client Secret** (click "Reveal")

### 3. Obtener Instance URL

Tu Instance URL es el dominio de Salesforce, ej: `https://resourceful-shark-smwdoj.my.salesforce.com`

## Instalación Local

### 1. Clonar y dependencias

```bash
git clone <repo>
cd app-toallas
npm install
```

### 2. Configurar variables de entorno

Copia `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

Edita `.env.local` con tus valores:

```env
VITE_SALESFORCE_CLIENT_ID=your_client_id_from_step_2
VITE_SALESFORCE_INSTANCE_URL=https://resourceful-shark-smwdoj.my.salesforce.com
VITE_SALESFORCE_REDIRECT_URI=http://localhost:5173/callback
VITE_API_BASE_URL=http://localhost:3000

# Backend (guardado seguramente, NO en git)
SALESFORCE_CLIENT_SECRET=your_client_secret_from_step_2
```

### 3. Ejecutar en desarrollo

**Terminal 1 - Frontend (Vite)**:
```bash
npm run dev
```

Accede a: `http://localhost:5173`

**Terminal 2 - Backend (Vercel Functions)**:
```bash
npm install -g vercel
vercel dev
```

Backend correrá en: `http://localhost:3000`

## Uso Local

1. Abre `http://localhost:5173/login`
2. Click "Iniciar sesión con Salesforce"
3. Inicia sesión con tu usuario Salesforce
4. Se redirige a callback y guarda el token
5. Acceso a dashboard

## Build para Production

```bash
npm run build
```

Genera `dist/` listo para Vercel.

## Deployment a Vercel

### 1. Pushear a GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Conectar a Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Selecciona tu repo de GitHub
4. Click **Import**

### 3. Configurar Environment Variables

En Vercel Dashboard:

1. Project Settings → Environment Variables
2. Añade:
   - `VITE_SALESFORCE_CLIENT_ID` = tu client ID
   - `VITE_SALESFORCE_INSTANCE_URL` = tu instance URL
   - `VITE_SALESFORCE_REDIRECT_URI` = `https://tuapp.vercel.app/callback`
   - `SALESFORCE_CLIENT_SECRET` = tu client secret
3. Click Save

### 4. Actualizar Callback URL en Salesforce

1. Ve a tu Connected App en Salesforce
2. Manage → Edit
3. **OAuth Redirect URIs**: Actualiza a `https://tuapp.vercel.app/callback`
4. Save

### 5. Deploy

Vercel deployará automáticamente al hacer push a `main`.

## Estructura de Archivos

```
app-toallas/
├── api/                          # Vercel Functions (backend)
│   ├── oauth/token.ts           # POST: intercambia código por token
│   ├── soql/query.ts            # POST: ejecuta queries SOQL
│   ├── sobjects/opportunity.ts  # POST: crea Opportunities
│   ├── sobjects/attachment.ts   # POST: adjunta fotos
│   ├── sobjects/attachment/[id].ts  # GET: obtiene foto
│   └── utils/salesforce.ts      # Cliente Salesforce
├── src/                         # Frontend Vue
│   ├── components/
│   │   ├── Dashboard.vue        # Dashboard de caja del día
│   │   ├── SaleForm.vue         # Formulario wizard (6 pasos)
│   │   ├── SalesList.vue        # Listado de ventas con filtros
│   │   └── PhotoLightbox.vue    # Modal para ver fotos
│   ├── pages/
│   │   ├── Login.vue            # Pantalla de login
│   │   ├── Callback.vue         # Callback de OAuth
│   │   ├── Home.vue             # Dashboard principal
│   │   └── NotFound.vue         # 404
│   ├── services/
│   │   ├── api.ts               # Cliente HTTP + funciones API
│   │   └── config.ts            # Configuración
│   ├── stores/
│   │   └── auth.ts              # Pinia store de autenticación
│   ├── utils/
│   │   └── validators.ts        # Funciones de validación
│   ├── App.vue
│   ├── main.ts
│   ├── router.ts
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── vercel.json
├── .env.example
├── .gitignore
└── README.md
```

## Funcionalidades

### 1. Login OAuth
- Autenticación segura con Salesforce
- Token almacenado en localStorage
- Logout y limpieza de sesión

### 2. Nueva Venta (Wizard 6 pasos)
- Paso 1: Seleccionar cliente (autocomplete)
- Paso 2: Monto base
- Paso 3: Descuento (%)
- Paso 4: Costo delivery
- Paso 5: Revisión de margen neto
- Paso 6: Adjuntar foto de pago
- Validaciones en cada paso
- Alerta si margen es negativo (pero permite guardar)

### 3. Dashboard "Caja del Día"
- Total de ventas (hoy)
- Descuentos aplicados
- Costo total de delivery
- Margen neto (con alerta si es negativo)
- Tabla de últimas 10 ventas
- Vista de fotos en lightbox
- Auto-refresh cada 30 segundos

### 4. Mis Ventas
- Filtros: Hoy, Esta semana, Este mes, Custom
- Tabla con todas las ventas
- Ver fotos adjuntas

## API Endpoints

### OAuth
- **POST /api/oauth/token**
  - Request: `{ code: string }`
  - Response: `{ access_token: string, token_type: string, expires_in: number }`

### SOQL
- **POST /api/soql/query**
  - Headers: `Authorization: Bearer <token>`
  - Request: `{ query: string }`
  - Response: `{ totalSize: number, done: boolean, records: any[] }`

### Opportunities
- **POST /api/sobjects/opportunity**
  - Headers: `Authorization: Bearer <token>`
  - Request: `OpportunityData`
  - Response: `{ id: string, success: boolean }`

### Attachments
- **POST /api/sobjects/attachment**
  - Headers: `Authorization: Bearer <token>`
  - Request: `multipart/form-data { parentId, name, body }`
  - Response: `{ id: string, success: boolean }`

- **GET /api/sobjects/attachment/[id]**
  - Headers: `Authorization: Bearer <token>`
  - Response: `binary (image)`

## Limitaciones Conocidas

1. **Attachments**: Máximo 5MB por foto
2. **Rate Limits**: 15,000 API requests/día (Salesforce)
3. **Token**: Expira en 2 horas (implementar refresh token en futuro)
4. **Offline**: Requiere conexión a internet (cache offline en futuro)

## Testing

### Escenarios de Prueba

1. **Login Flow**
   - ✅ Click en "Iniciar sesión con Salesforce"
   - ✅ Redirige a login de SF
   - ✅ Autenticación funciona
   - ✅ Token se guarda en localStorage

2. **Nueva Venta**
   - ✅ Validaciones en cada paso
   - ✅ Margen negativo muestra alerta
   - ✅ Foto se adjunta
   - ✅ Opportunity se crea en Salesforce

3. **Dashboard**
   - ✅ Suma correcta de ventas/descuentos/delivery
   - ✅ Margen neto calculado correctamente
   - ✅ Auto-refresh cada 30 seg
   - ✅ Fotos se abren en lightbox

4. **Mobile**
   - ✅ Responsive en iPhone
   - ✅ Responsive en Android
   - ✅ Touch-friendly buttons

5. **Error Handling**
   - ✅ Si falla API, muestra error user-friendly
   - ✅ 401 Unauthorized → redirige a login
   - ✅ Validaciones previenen errores

## Troubleshooting

### "Invalid client ID"
- Verifica que `VITE_SALESFORCE_CLIENT_ID` sea correcto
- Regenera Connected App si es necesario

### "Redirect URI mismatch"
- Actualiza Redirect URI en Connected App
- Debe coincidir exactamente con `VITE_SALESFORCE_REDIRECT_URI`

### "401 Unauthorized" al crear venta
- Token expiró (2 horas)
- Logout y vuelve a login
- Implementar refresh token (futuro)

### Fotos no se cargan
- Verifica permisos en Salesforce (CRUD en Attachment)
- Máximo 5MB
- Solo JPEG/PNG

## Desarrollo Futuro

- [ ] Refresh token automático
- [ ] Cache offline con Service Workers
- [ ] Sincronización en background
- [ ] Reporte PDF de ventas
- [ ] Integración con PayPal/Stripe para pagos
- [ ] Multi-idioma (EN/ES)
- [ ] Dark mode
- [ ] 2FA en login

## Licencia

Privada - Uso interno solo

## Contacto

Para soporte o preguntas, contacta al equipo de desarrollo.
