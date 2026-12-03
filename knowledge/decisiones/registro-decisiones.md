# Registro de decisiones (ADR)

> Una entrada por decisión. No se borran: si cambian, se marca la antigua como "Reemplazada por ADR-XXX".

## ADR-001 — Sales Cloud puro, sin Order Management
- Fecha: 2026-12-03 | Estado: ✅ Aceptada | Propuesta por: sf-arquitecto
- Contexto: MVP de venta rápida (2 min). Sin fulfillment complejo. 2K toallas/mes.
- Decisión: Opportunity como transacción única. Sin Quote, sin Order.
- Consecuencias: ✅ Rapidez, simplificidad. ❌ No hay Order history.

## ADR-002 — Venta directa a Opportunity
- Fecha: 2026-12-03 | Estado: ✅ Aceptada | Propuesta por: sf-arquitecto
- Contexto: Proceso terreno rápido. Quote = otro paso.
- Decisión: Cierre directo. Foto de pago = comprobante.
- Consecuencias: ✅ 2 minutos vs 5. ❌ Presupuesto → email externo.

## ADR-003 — Adjuntos estándar para foto de pago
- Fecha: 2026-12-03 | Estado: ✅ Aceptada | Propuesta por: sf-arquitecto
- Contexto: Foto de pago = documento de soporte.
- Decisión: Attachment nativo, ParentId = Opportunity.
- Consecuencias: ✅ Nativo, integrado. ❌ Max 25MB.

## ADR-004 — Moneda PEN única
- Fecha: 2026-12-03 | Estado: ✅ Aceptada | Propuesta por: sf-arquitecto
- Contexto: Venden Perú, facturan PEN.
- Decisión: Org PEN. Sin multi-currency.
- Consecuencias: ✅ Simplificación. ❌ Reconfig si futuro USD.

## ADR-005 — OWD Private + Role Hierarchy
- Fecha: 2026-12-03 | Estado: ✅ Aceptada | Propuesta por: sf-arquitecto
- Contexto: Datos sensibles. Vendedores en terreno.
- Decisión: Opportunity Private. Hierarchy: Vendedor < Gerente < CEO.
- Consecuencias: ✅ Transparencia sin "fisgoneo". ❌ Sharing rules complejas si multi-región.

## ADR-006 — 100% Declarativo (sin Apex)
- Fecha: 2026-12-03 | Estado: ✅ Aceptada | Propuesta por: sf-arquitecto
- Contexto: MVP, admin debe mantener. 2K toallas/mes.
- Decisión: Flows simples, fórmulas. Cero Apex.
- Consecuencias: ✅ Mantenible. ❌ Validaciones complejas → Apex (futuro).

## ADR-007 — Stock pre-grabado, NO versionado en SF
- Fecha: 2026-12-03 | Estado: ✅ Aceptada | Propuesta por: sf-arquitecto
- Contexto: 2K toallas fijas. Cuadre manual post-venta.
- Decisión: Inventario en Excel/WMS. SF = ventas.
- Consecuencias: ✅ Menos complejidad. ❌ Riesgo: venta > stock real.

## ADR-008 — Interfaz Web (Vue + Headless Salesforce)
- Fecha: 2026-12-03 | Estado: ✅ Aceptada | Propuesta por: usuario
- Contexto: Vendedores no son devs. UI Salesforce intimidante. Necesita web amigable.
- Decisión: Vue.js app separada + OAuth 2.0 + Salesforce REST API. Hosting: Vercel.
- Arquitectura:
  - Frontend: Vue 3 + TypeScript + TailwindCSS
  - Auth: Salesforce OAuth 2.0 (Connected App)
  - API: Salesforce REST (/sobjects/Opportunity, /query, attachments)
  - Hosting: Vercel (free tier)
- Consecuencias: ✅ UI 100% custom, amigable. ✅ Responsivo (mobile). ❌ Requiere dev. ❌ Mantenimiento contínuo. ❌ Riesgo: tokens (mitigar con backend).

## ADR-009 — Deployment a Vercel + resourceful-shark Dev Edition
- Fecha: 2026-12-03 | Estado: 🟡 En Progreso | Propuesta por: sf-devops
- Contexto: MVP listo (QA aprobado). Necesita ambiente productivo para ir-live.
- Decisión:
  - Hosting: **Vercel** (serverless, free tier, auto-deploy desde GitHub)
  - Org Salesforce: **resourceful-shark (Dev Edition)** - NO Producción (para MVP = aceptable)
  - Connected App: "Toallas Web App Production" (OAuth)
  - GitHub: Repo privado `toallas-app`
  - Callback URL: `https://toallas-app.vercel.app/callback` (post-deploy)
- Pasos manual:
  1. Crear Connected App en Salesforce (manual)
  2. Inicializar Git + push a GitHub (manual)
  3. Import repo en Vercel (manual)
  4. Configurar env vars (manual)
  5. Deploy (auto en Vercel)
  6. Actualizar Callback URL en Salesforce (manual)
- Consecuencias:
  - ✅ Zero-cost para MVP
  - ✅ Auto-deploy en push a main
  - ✅ Fácil rollback (1-click en Vercel)
  - ⚠️ resourceful-shark es Dev, no Producción (aceptable MVP)
  - ⚠️ Manual deployment steps (5 fases documentadas)
