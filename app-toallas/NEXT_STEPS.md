# Próximos Pasos

Este documento describe qué hacer después de que la app esté lista.

## Estado Actual

La app Vue completa ha sido construida con:
- ✅ Frontend Vue 3 + TypeScript + TailwindCSS
- ✅ Backend Node.js (Vercel Functions)
- ✅ Integración OAuth 2.0 con Salesforce
- ✅ Endpoints SOQL, Opportunities, Attachments
- ✅ Componentes: Login, Dashboard, SaleForm, SalesList, PhotoLightbox
- ✅ Validaciones completas
- ✅ Error handling
- ✅ Documentación setup

## Fase 1: QA y Testing

**Responsable**: sf-qa

### Checklist de Testing

1. **Login Flow**
   - [ ] OAuth funciona correctamente
   - [ ] Token se guarda en localStorage
   - [ ] Logout limpia sesión
   - [ ] Protección de rutas (no acceso sin token)

2. **Sale Form (Wizard)**
   - [ ] Paso 1: Búsqueda de clientes funciona
   - [ ] Paso 2: Validación de monto (>0)
   - [ ] Paso 3: Validación descuento (0-100%)
   - [ ] Paso 4: Validación delivery (≥0)
   - [ ] Paso 5: Cálculo correcto de margen
   - [ ] Paso 5: Alerta de margen negativo
   - [ ] Paso 6: Validación de foto (JPEG/PNG, <5MB)
   - [ ] Creación correcta de Opportunity en Salesforce
   - [ ] Adjunción correcta de Attachment

3. **Dashboard**
   - [ ] SOQL query funciona
   - [ ] Sumas correctas (ventas, descuentos, delivery)
   - [ ] Margen neto calculado correctamente
   - [ ] Tabla muestra últimas ventas
   - [ ] Fotos se abren en lightbox
   - [ ] Auto-refresh cada 30 segundos funciona

4. **My Sales**
   - [ ] Filtros funcionan (Hoy, Semana, Mes, Custom)
   - [ ] Tabla muestra datos correctos
   - [ ] Fotos se pueden ver

5. **Mobile**
   - [ ] Responsive en 375px (iPhone SE)
   - [ ] Responsive en 768px (Tablet)
   - [ ] Touch-friendly buttons
   - [ ] Forms usables en mobile
   - [ ] No overflow horizontal

6. **Error Cases**
   - [ ] Si API falla → mensaje de error user-friendly
   - [ ] Si token expira → redirect a login
   - [ ] Si foto > 5MB → error válido
   - [ ] Si tipo de archivo inválido → error válido

7. **Performance**
   - [ ] Dashboard carga en < 2 segundos
   - [ ] Form submit en < 3 segundos
   - [ ] No memory leaks en Vue components
   - [ ] Bundle size < 500KB (gzipped)

### Criterios de Aceptación

- Cobertura de código >= 80%
- Todos los escenarios positivos pasen
- Todos los escenarios negativos manejados
- Mobile UI perfecto
- Accesibilidad básica (labels, aria, contrast)

---

## Fase 2: DevOps y Deployment

**Responsable**: sf-devops

### Setup en Producción

1. **GitHub**
   - [ ] Repo creado (privado)
   - [ ] `.env.local` en `.gitignore`
   - [ ] README.md visible
   - [ ] Branch protection en `main`

2. **Vercel**
   - [ ] Proyecto creado
   - [ ] GitHub conectado
   - [ ] Environment variables configuradas
   - [ ] Deploy automático en push a main

3. **Salesforce**
   - [ ] Connected App verificada
   - [ ] Callback URL actualizado a producción
   - [ ] Permisos API confirmados
   - [ ] OAuth scopes correctos

4. **DNS (si aplica)**
   - [ ] Dominio custom apuntando a Vercel
   - [ ] SSL/TLS certificado válido

### Checklist de Deploy

- [ ] No hay secrets en código
- [ ] All env vars configuradas en Vercel
- [ ] Build pasa sin errores
- [ ] Deploy a production completado
- [ ] App accesible en URL pública
- [ ] OAuth flow funciona en producción
- [ ] Dashboard muestra datos reales
- [ ] Monitoreo configurado (Vercel + Sentry opcional)

### Post-Deploy

- [ ] Comunicar URL a usuarios finales
- [ ] Crear guía de uso para vendedores
- [ ] Support plan establecido
- [ ] Logs monitoreados

---

## Fase 3: Enhancements Futuros (Post-MVP)

### Priority 1 (Crítico)
- [ ] Refresh token automático (token expira en 2 horas)
- [ ] Validación de CRUD/FLS en backend
- [ ] Logging y monitoreo mejorado
- [ ] Rate limiting en API endpoints

### Priority 2 (Importante)
- [ ] Export a PDF de reportes
- [ ] Búsqueda/filtros mejorados en tabla
- [ ] Paginación en listado de ventas
- [ ] Caché offline con Service Workers
- [ ] Sincronización en background

### Priority 3 (Opcional)
- [ ] Integración PayPal/Stripe para pagos
- [ ] Dark mode
- [ ] Multi-idioma (EN/ES)
- [ ] 2FA en login
- [ ] Roles/permisos granulares

---

## Documentación Requerida

### Para el Usuario

- [ ] Guía de Setup Salesforce (✅ SETUP_SALESFORCE.md)
- [ ] Guía de Usuario (Cómo usar la app)
- [ ] Video tutorial de login
- [ ] Video tutorial de nueva venta

### Para el Equipo

- [ ] Arquitectura de la app (✅ Este doc)
- [ ] API Endpoints documentation
- [ ] Database schema (Opp fields, custom fields)
- [ ] Troubleshooting guide
- [ ] Runbook de deploy/rollback

---

## Contactos y Responsabilidades

| Rol | Nombre | Responsabilidad |
|-----|--------|-----------------|
| Product Owner | - | Reqs, UAT, go-live |
| QA Lead | sf-qa | Testing, UAT |
| DevOps | sf-devops | Deploy, monitoring |
| Support | - | Help desk, issues |

---

## Timeline Estimado

| Fase | Duración | Estado |
|------|----------|--------|
| QA Testing | 2-3 días | 🟡 Pendiente |
| Bug fixes | 1-2 días | 🟡 Pendiente |
| DevOps setup | 1 día | 🟡 Pendiente |
| Production deploy | 1 día | 🟡 Pendiente |
| **Total** | **5-7 días** | 🟡 Pendiente |

---

## Go-Live Checklist

Antes de ir a producción:

- [ ] Todas las pruebas pasadas
- [ ] Product Owner aprobó
- [ ] Capacitación de usuarios completada
- [ ] Support plan comunicado
- [ ] Rollback plan preparado
- [ ] Monitoreo activo
- [ ] Comunicación a stakeholders

---

## Rollback Plan

Si hay críticos en producción:

1. Vercel → Redeploy versión anterior
2. Salesforce → Revisar Connected App settings
3. Comunicar a usuarios
4. Post-mortem y fix

---

¿Alguna pregunta? Contacta al equipo.
