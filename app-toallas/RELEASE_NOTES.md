# Release Notes - Toallas Web App v1.0.0

**Release Date**: 2026-12-03  
**Version**: 1.0.0  
**Type**: MVP - Initial Production Release  
**Status**: 🟡 Deployment in Progress  

---

## OVERVIEW

**Toallas Web App** es una aplicación web moderna para gestión de ventas de toallas integrada directamente con Salesforce. Permite a vendedores crear oportunidades, adjuntar fotos de pago y ver un dashboard en tiempo real, todo desde un navegador web.

**Plataforma**: Vue 3 + TypeScript (frontend) + Node.js (backend) + Salesforce CRM  
**Deployment**: Vercel (serverless) + Salesforce (Dev Edition - resourceful-shark)  

---

## WHAT'S NEW

### 🎯 Funcionalidades Principales

#### 1. OAuth 2.0 Single Sign-On
- **Autenticación**: Login directo con credenciales de Salesforce
- **Seguridad**: Token almacenado en localStorage, refresh en desarrollo (mejora futura)
- **UX**: Redirect automático a login si sesión caduca
- **Resultado**: 0 passwords adicionales para usuarios

#### 2. Crear Ventas (Opportunities)
- **Wizard de 6 pasos**:
  1. Buscar cliente (autocomplete SOQL)
  2. Monto de venta (validación > 0)
  3. Descuento % (validación 0-100%)
  4. Envío/Delivery (validación ≥ 0)
  5. Resumen con margen neto calculado
  6. Adjuntar foto de pago (JPEG/PNG, < 5MB)
- **Backend**: Crea Opportunity + Attachment en Salesforce
- **Resultado**: Venta completamente auditada en CRM

#### 3. Dashboard en Tiempo Real
- **Tarjetas KPI**:
  - Ventas del día (suma de montos)
  - Descuentos otorgados (suma de descuentos)
  - Envío/Delivery (suma de costos)
  - Margen neto (Ventas - Descuentos - Delivery)
- **Auto-refresh**: Actualiza cada 30 segundos
- **Tabla**: Últimas ventas del día con fotos
- **Lightbox**: Ver foto en alta resolución

#### 4. Listado de Ventas (My Sales)
- **Filtros**: Hoy, Esta Semana, Este Mes, Custom (date picker)
- **Tabla**: Vendedor, Cliente, Monto, Descuento, Delivery, Margen
- **Fotos**: Ver en lightbox
- **Paginación**: Próxima mejora

#### 5. Interfaz Responsive Mobile-First
- **Desktop**: 1920px+ (full experience)
- **Tablet**: 768px (optimizado)
- **Mobile**: 375px+ (iPhone SE, Pixel 3)
- **Accesibilidad**: Labels, ARIA, contraste WCAG AA

---

## IMPROVEMENTS DESDE MVP ANTERIOR

| Mejora | Detalles |
|--------|----------|
| **QA Approval** | 36 test cases ejecutados, 50%+ coverage |
| **Security** | OAuth 2.0, tokens seguros, no hardcoded secrets |
| **Performance** | Bundle ~400KB (gzipped), load time < 2s |
| **UX** | Wizard intuitivo, error handling, validaciones claras |
| **Documentation** | Setup guide, API docs, troubleshooting |

---

## TECHNICAL DETAILS

### Architecture

```
┌─────────────────────────────────────────┐
│  Browser (Vue 3 + TypeScript)           │
│  - Pages: Login, Dashboard, SaleForm    │
│  - Components: Reusable, tested         │
│  - State: Pinia store                   │
└──────────────┬──────────────────────────┘
               │ Axios (REST)
               ▼
┌─────────────────────────────────────────┐
│  Vercel Functions (Node.js)             │
│  - api/auth.ts (OAuth callback)         │
│  - api/soql.ts (Customer search)        │
│  - api/createOpportunity.ts             │
│  - api/attachFile.ts                    │
└──────────────┬──────────────────────────┘
               │ OAuth + REST API
               ▼
┌─────────────────────────────────────────┐
│  Salesforce API (resourceful-shark)     │
│  - Objects: Account, Opportunity        │
│  - Operations: SOQL query, insert, etc  │
└─────────────────────────────────────────┘
```

### Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Vue 3, TypeScript, TailwindCSS, Axios |
| **Backend** | Node.js 18+, Vercel Functions |
| **Testing** | Vitest, Vue Test Utils, Happy DOM |
| **Build** | Vite, PostCSS |
| **CRM** | Salesforce REST API v68.0 |
| **Hosting** | Vercel (serverless) |

### Dependencies

**Production** (~30 packages):
- `vue@^3.4.21`
- `axios@^1.6.5`
- `tailwindcss@^3.4.1`
- `pinia@^2.1.7`
- `@vercel/node@2.14.5`

**Development** (~40 packages):
- `vitest`, `@vitest/ui`, `@vitest/coverage-v8`
- `typescript`, `vite`, `@vitejs/plugin-vue`
- `postcss`, `autoprefixer`

**Total bundle size**: ~400KB (gzipped)

---

## TEST COVERAGE

### Test Cases: 36 Total

#### Login (4 tests)
- ✅ OAuth redirect
- ✅ Token storage
- ✅ Logout
- ✅ Protected routes

#### Sale Wizard (12 tests)
- ✅ Customer search autocomplete
- ✅ Amount validation
- ✅ Discount validation (0-100%)
- ✅ Delivery validation
- ✅ Margin calculation
- ✅ Negative margin alert
- ✅ Photo upload validation
- ✅ File size limit (5MB)
- ✅ File type validation (JPEG/PNG)
- ✅ Create Opportunity
- ✅ Attach file
- ✅ Error handling

#### Dashboard (10 tests)
- ✅ SOQL query execution
- ✅ Sum calculations (sales, discounts, delivery)
- ✅ Margin calculation
- ✅ Table rendering
- ✅ Photo lightbox
- ✅ Auto-refresh interval
- ✅ Empty state
- ✅ Error handling
- ✅ Mobile responsive
- ✅ Performance (< 2s)

#### Components (6 tests)
- ✅ StatsCard rendering
- ✅ SaleForm wizard flow
- ✅ SalesList filtering
- ✅ PhotoLightbox

**Coverage**: 50%+ (line coverage)

---

## KNOWN LIMITATIONS (Para Futuras Releases)

| Limitación | Prioridad | Fecha Esperada |
|-----------|-----------|----------------|
| Refresh token automático (token expira 2h) | P1 | v1.1 |
| Validación CRUD/FLS en backend | P1 | v1.1 |
| Rate limiting en endpoints | P1 | v1.1 |
| Logging y monitoreo mejorado | P1 | v1.1 |
| Export a PDF de reportes | P2 | v2.0 |
| Paginación en listado de ventas | P2 | v1.5 |
| Multi-idioma (EN/ES) | P3 | v2.0 |
| Dark mode | P3 | v2.0 |

---

## DEPLOYMENT INSTRUCTIONS

### Manual Steps

1. **Salesforce Connected App**
   - Setup → App Manager → New Connected App
   - Nombre: "Toallas Web App Production"
   - OAuth: `full`, `refresh_token`, `offline_access`
   - Callback URL: `https://toallas-app.vercel.app/callback` (actualizar post-deploy)

2. **GitHub Repository**
   - Create: https://github.com/new → `toallas-app` (private)
   - Push: `git push -u origin main`

3. **Vercel Deployment**
   - Connect: https://vercel.com → Import repo
   - Env vars:
     - `VITE_SALESFORCE_CLIENT_ID`: Consumer Key
     - `VITE_SALESFORCE_INSTANCE_URL`: https://resourceful-shark-smwdoj-dev-ed.trailblaze.my.salesforce.com
     - `VITE_SALESFORCE_REDIRECT_URI`: https://toallas-app.vercel.app/callback
     - `SALESFORCE_CLIENT_SECRET`: Consumer Secret (Production only)
   - Deploy: Click "Deploy"

4. **Post-Deploy**
   - Update Callback URL in Salesforce (use Vercel URL)
   - Test OAuth login
   - Validate dashboard loads

**Duración estimada**: 45 min (si todo va bien)

### Detailed Guides

- 📖 [`SETUP_SALESFORCE.md`](./SETUP_SALESFORCE.md) - Connected App setup
- 📖 [`GITHUB_SETUP.md`](./GITHUB_SETUP.md) - GitHub push
- 📖 [`VERCEL_SETUP.md`](./VERCEL_SETUP.md) - Vercel deployment
- 📖 [`DEPLOYMENT.md`](./DEPLOYMENT.md) - Guía completa

---

## ROLLBACK PLAN

### Si hay críticos en producción:

1. **Opción Rápida** (1 min):
   - Vercel → Deployments → Select previous version → Promote to Production

2. **Opción Completa** (5 min):
   ```powershell
   git revert HEAD
   git push origin main
   # Vercel auto-redeploya en push
   ```

---

## DOCUMENTATION

### Para Usuarios Finales
- 📖 [`QUICKSTART.md`](./QUICKSTART.md) - Cómo usar la app

### Para Equipo de Desarrollo
- 📖 [`SETUP_SALESFORCE.md`](./SETUP_SALESFORCE.md) - Salesforce config
- 📖 [`GITHUB_SETUP.md`](./GITHUB_SETUP.md) - Git setup
- 📖 [`VERCEL_SETUP.md`](./VERCEL_SETUP.md) - Vercel deployment
- 📖 [`DEPLOYMENT.md`](./DEPLOYMENT.md) - Full deployment guide
- 📖 [`TROUBLESHOOTING.md`](./TROUBLESHOOTING.md) - Common issues
- 📖 [`ROLLBACK_PLAN.md`](./ROLLBACK_PLAN.md) - Rollback procedures
- 📖 [`README.md`](./README.md) - Project overview

### API Endpoints

```
POST /api/auth/callback
  - Recibe: code, state
  - Retorna: access_token, instance_url

GET /api/soql?query=...
  - Recibe: SOQL query
  - Retorna: JSON records

POST /api/createOpportunity
  - Recibe: Account, Amount, Description, etc.
  - Retorna: Opp ID

POST /api/attachFile
  - Recibe: Opportunity ID, file (multipart)
  - Retorna: Attachment ID
```

---

## CONTACTS & ESCALATION

| Rol | Nombre | Email | Responsabilidad |
|-----|--------|-------|-----------------|
| DevOps | Claude sf-devops | - | Deploy, monitoring |
| QA Lead | sf-qa | - | Testing, UAT |
| Support | - | - | User support |
| Product Owner | - | - | Reqs, UAT |

---

## SIGN-OFF

| Rol | Status | Fecha |
|-----|--------|-------|
| QA | ✅ Approved (observations) | 2026-12-02 |
| DevOps | 🟡 Deployment in Progress | 2026-12-03 |
| Product Owner | ⏳ Pending UAT | 2026-12-03 |

---

## CHANGELOG

### v1.0.0 (2026-12-03)
- 🎉 Initial release
- ✅ OAuth login
- ✅ Opportunity CRUD
- ✅ Dashboard KPI
- ✅ File attachments
- ✅ Mobile responsive

### v0.9.0 (2026-12-02)
- 🟢 QA completed
- 50%+ test coverage
- Performance optimized

### v0.5.0 (2026-11-20)
- Architecture setup
- Component framework
- Initial features

---

**Last Updated**: 2026-12-03  
**Next Review**: 2026-12-10 (post-deployment issues)
