# Contexto del cliente

> Lo mantiene el orquestador con lo que aportan los agentes y los documentos de inbox/. Marca con (SUPUESTO) lo no confirmado.

## Empresa
- Nombre / sector: **Toallas para autos** (retail/B2B Perú)
- Tamaño: **~15 vendedores en terreno + 2–3 back office**
- Volumen: **2,000 toallas/mes aproximadamente**
- Geografía: Perú (moneda: soles PEN)

## Objetivos de negocio y KPIs
- Registrar TODAS las ventas y pagos con evidencia (foto)
- Cuadrar caja: venta - descuentos - delivery = margen real
- Visualizar si hay "buecos" entre venta registrada y pago recibido
- Control simple y rápido (proceso es "sencillo", no requiere complejidad)

## Nubes y licencias
- Sales Cloud Professional (10–15 usuarios vendedores + admin)
- SIN Order Management, SIN Service Cloud
- SIN facturación electrónica (solo foto de comprobante de pago)

## Usuarios y roles clave
| Rol | Qué hace en Salesforce | Nº usuarios |
|---|---|---|
| Vendedor de campo | Lead → Opp → Registra pago con foto | 12–15 |
| Gerente de ventas | Dashboard: ventas, descuentos, delivery, margen | 1–2 |
| Back office | Revisa órdenes, ajusta stock/descuentos | 2–3 |
| Admin Salesforce | Configuración, usuarios, campos | 1 |

## Sistemas externos
| Sistema | Qué datos | Sentido | Notas |
|---|---|---|---|
| Stock (manual) | 2,000 toallas grabadas en interacciones/notas | Consulta manual | Se cuadra logística DESPUÉS de venta |
| Fotos de pago (Yapeo, transfer, etc.) | Foto comprobante de pago | Adjunto en SF | Evidencia, sin integración |

## Restricciones
- **Pago**: Manual. Solo fotos de comprobantes (Yapeo, transfer, efectivo con ticket).
- **Stock**: Hoy en interacciones/notas. No hay ERP. Se lleva manual.
- **Facturas**: NO se generan. Solo evidencia de pago en foto.
- **Proceso**: Rápido y sencillo. Mínima complejidad.
- **Presupuesto**: Desconocido (a confirmar).
- **Timeline**: Lo antes posible (a confirmar).

## Stakeholders
| Nombre/rol | Interés | Decide sobre |
|---|---|---|
| Dueño/CEO | ROI rápido, control de caja | Aprobación, presupuesto |
| Gerente de ventas | Control, comisiones, si cuadra la caja | Proceso, adopción |
| Vendedor | Fácil de usar, rápido (en terreno) | Adopción |
