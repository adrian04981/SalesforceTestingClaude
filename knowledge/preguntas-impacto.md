# Banco de preguntas de impacto

> Abiertas = pendientes de respuesta del cliente. Respondidas = su respuesta ya está reflejada en contexto.md o en un ADR.
> "Probadas" = preguntas que en el pasado cambiaron un diseño; el consultor las reutiliza.

## Abiertas
| ⭐ | Pregunta | Por qué importa | Tema | Fecha |
|---|---|---|---|---|
| ⭐⭐ | ¿Presupuesto y timeline? | Define alcance y MVP | Proyecto | 2026-12-03 |
| ⭐ | ¿Integración con delivery/courier? | Hoy es manual. ¿Automático? | Logística | 2026-12-03 |
| ⭐ | ¿Comisiones: fija, % de venta, o mixto? | Impacta cálculo en dashboard | Remuneración | 2026-12-03 |

## Respondidas
| Pregunta | Respuesta | Dónde se aplicó |
|---|---|---|
| ¿Manejan inventario/stock hoy? | Manual en interacciones/notas. 2,000 toallas. Se cuadra logística DESPUÉS de venta. | contexto.md: Sistemas externos |
| ¿Cómo facturan hoy? | NO generan facturas. Solo FOTO de comprobante de pago (Yapeo, transfer, efectivo). | contexto.md: Restricciones |
| ¿Volumen actual? | 2,000 toallas/mes aproximadamente. 12–15 vendedores en terreno. | contexto.md: Empresa |
| ¿Sales Cloud puro o necesita Order Mgmt? | Sales Cloud puro. SIN Order Management, SIN facturación. Proceso sencillo. | Decisión arquitectónica |
| ¿Hay buecos frecuentes venta vs pago? | Sí. A veces descuentos + delivery no cuadran con caja. Necesitan ver margen real. | Requisito funcional clave |

## Probadas (reutilizables)
- ¿Qué decisión de negocio se toma con este dato/proceso y quién la toma?
- ¿Cuál es el volumen actual y esperado en 2 años (registros/mes, usuarios)?
- ¿Qué sistema es el maestro de este dato? ¿Quién lo corrige si está mal?
- ¿Qué pasa hoy cuando el proceso falla o hay una excepción?
- ¿Quién NO debe ver esta información?
