# Mapa de la org

> Hechos verificados de la org (metadata real). Se refresca pidiendo a `sf-devops` "refrescar mapa de la org".
> Última actualización: _nunca_

## Entornos
| Alias | Tipo (prod/sandbox/scratch) | Uso |
|---|---|---|
| `resourceful-shark` | Dev Edition | Development + UAT (MVP). Org destino para deploy v1.0.0 |

## Objetos clave
| Objeto | Estándar/Custom | Propósito | Automatizaciones (flows/triggers) |
|---|---|---|---|
| Account | Estándar | Clientes (data futura) | - |
| Opportunity | Estándar | Venta de toallas (Amount, Stage, CloseDate) | - |
| Attachment | Estándar | Foto de pago adjunta a Opportunity | - |

## Integraciones
| Named Credential / sistema | Patrón | Objetos afectados |
|---|---|---|
| Toallas Web App (Vercel) | OAuth 2.0 (Connected App) | Account, Opportunity, Attachment (READ/CREATE) |

## Seguridad
- OWD relevantes:
- Permission sets principales:

## Deuda técnica conocida
- Refresh token manual (token expira 2h, mejora para v1.1)
- Validación CRUD/FLS en backend (mejora para v1.1)
- Rate limiting no implementado (mejora para v1.1)
