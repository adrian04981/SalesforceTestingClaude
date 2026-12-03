# Rollback Plan - Toallas Web App

Este documento describe los pasos para hacer rollback si hay problemas en producción.

---

## NIVELES DE SEVERIDAD

| Severidad | Ejemplos | Acción |
|-----------|----------|--------|
| **Critical** | App no levanta, OAuth no funciona, datos perdidos | Rollback inmediato (< 5 min) |
| **High** | Feature no funciona, errores en logs | Rollback + análisis (< 15 min) |
| **Medium** | UI glitch, rendimiento lento | Hotfix + test (< 1 hora) |
| **Low** | Typo, estilos menores | Schedule para próxima release |

---

## OPCIÓN 1: ROLLBACK EN VERCEL (Rápido - 1 min)

**Recomendado para**: Problemas críticos de deploy

### Pasos

1. **Acceder a Vercel Dashboard**
   - Va a https://vercel.com
   - Selecciona proyecto `toallas-app`

2. **Ir a Deployments**
   - Click pestaña **Deployments** (en la parte superior)

3. **Encontrar Versión Anterior**
   - Busca el último deployment **exitoso** (green checkmark ✅)
   - Generalmente el anterior al actual

4. **Promote to Production**
   - Click el dropdown **...** del lado derecho del deployment
   - Click **Promote to Production**
   - Confirma en el modal

5. **Esperar a Redeploy**
   - Vercel redeploya la versión anterior
   - Toma ~1-2 minutos
   - Cuando termine, app estará en la versión anterior

**Estado esperado**: ✅ Deployment complete

---

## OPCIÓN 2: ROLLBACK EN GITHUB (Completo - 5 min)

**Recomendado para**: Problemas en el código que se detectan post-deploy

### 2.1 Revertir Commit Local

```powershell
# Ir al proyecto
cd c:\Users\adria\SalesforceTestingxClaude\app-toallas

# Ver commits recientes
git log --oneline -10

# Esperado: verás commits con mensajes
# Ej:
# abc1234 Fix: OAuth callback
# def5678 Initial commit: Toallas Web App MVP

# Revertir el commit problem (crea un nuevo commit que revierte)
git revert HEAD

# Te abre un editor para el mensaje del revert commit
# Acepta (Ctrl+S, luego Ctrl+X si es vim)
```

### 2.2 Push a GitHub

```powershell
git push origin main
```

Versel **automáticamente** detecta el nuevo push y redeploya.

**Estado esperado**: 
- GitHub: Nuevo commit con "[Revert] ..."
- Vercel: Nuevo deployment en progreso (en 5 segundos)

### 2.3 Monitorear Deploy

Va a Vercel dashboard → Deployments → verás el nuevo deploy en progreso

Espera a que complete (2-3 min)

---

## OPCIÓN 3: REVERTIR SOLO ENV VARS (Para cambios de config)

**Recomendado para**: Problemas causados por variables de entorno

### 3.1 Acceder a Vercel Settings

1. Vercel dashboard → `toallas-app` → **Settings**
2. Click **Environment Variables**

### 3.2 Revisar/Actualizar Variables

Si alguna variable está mal (ej. `SALESFORCE_CLIENT_SECRET` truncado):

1. Busca la variable problemática
2. Click el icono **...** → **Edit**
3. Corrige el valor
4. Click **Save**

Vercel automáticamente redeploya con la nueva variable.

---

## OPCIÓN 4: ROLLBACK MANUAL EN SALESFORCE (Si problema es en SF)

**Recomendado para**: Problemas de OAuth, permisos, o Connected App

### 4.1 Si Connected App está borrado/deshabilitado

```
Salesforce Setup → App Manager → Toallas Web App Production
```

Verifica que existe y está habilitado.

Si fue borrado:
1. Volver a crear Connected App (ver `SETUP_SALESFORCE.md`)
2. Actualizar Consumer Key/Secret en Vercel
3. Redeploy

### 4.2 Si Callback URL es incorrecto

1. Salesforce Setup → App Manager → Toallas Web App Production → Manage
2. Click **Edit**
3. Callback URL: `https://toallas-app.vercel.app/callback`
4. Click **Save**

---

## CHECKLIST DE DECISIÓN

**¿Cuál opción usar?**

- [ ] **App no levanta en Vercel** → Usar OPCIÓN 1 (Promote previous version)
- [ ] **OAuth login no funciona** → Verificar Callback URL (OPCIÓN 4)
- [ ] **Env var está mal** → Usar OPCIÓN 3 (Edit variable)
- [ ] **Código tiene bug** → Usar OPCIÓN 2 (Git revert)
- [ ] **Combinación de problemas** → Usar OPCIÓN 1 primero (rápido), luego investigar

---

## ESCALATION MATRIX

### Si es Critical (app down)

1. **Inmediato**: Rollback con OPCIÓN 1 (< 5 min)
2. **Paralelo**: Contactar DevOps engineer
3. **Análisis**: Revisar logs en Vercel
4. **Comunicar**: Notificar a stakeholders

### Si es High (feature roto)

1. **Dentro de 15 min**: Decidir entre hotfix o rollback
2. **Si rollback**: Usar OPCIÓN 1 o 2
3. **Si hotfix**: Preparar en rama `main`, test, push

### Si es Medium

1. Schedular para próxima release
2. No rollback necesario

---

## COMUNICACIÓN POST-ROLLBACK

### Template de Mensaje

```
INCIDENT REPORT - Toallas Web App

Timestamp: [fecha/hora]
Severity: [Critical/High/Medium]
Duration: [cuánto tiempo estuvo down]

What happened:
[descripción breve]

Impact:
- App was unavailable for X minutes
- X users affected

Resolution:
- Rolled back to version [version]
- Status: ✅ App is now back online

Root cause:
[análisis breve]

Prevention:
- [acción preventiva para futuro]

Next steps:
- Post-mortem meeting: [fecha]
- Fix will be in v[version]
```

---

## TESTING POST-ROLLBACK

Después de cualquier rollback, valida:

### Checklist

- [ ] App levanta (curl -I https://toallas-app.vercel.app)
- [ ] Login funciona (OAuth redirect)
- [ ] Dashboard carga datos
- [ ] Crear venta funciona
- [ ] Foto se adjunta
- [ ] No errores en Vercel logs

### Tiempo Estimado

~10-15 min para validación completa

---

## CONTACTS

| Rol | Número / Email | Disponibilidad |
|-----|---|---|
| DevOps On-Call | Claude sf-devops | Inmediato |
| QA Lead | sf-qa | 24/7 |
| Product Owner | - | Business hours |

---

## PREVENTION

Para evitar problemas:

1. **Siempre mergear a rama test primero** (pre-prod testing)
2. **Validar en Vercel preview** antes de Production
3. **Review env vars** antes de deploy
4. **Monitorear logs** post-deploy (primeros 30 min)
5. **Tener tested hotfixes** en la fila

---

## HISTORY

| Date | Issue | Resolution | Duration |
|------|-------|-----------|----------|
| - | - | - | - |

(Se actualiza con cada incident)

---

**Last Updated**: 2026-12-03  
**Reviewed By**: Claude sf-devops  
**Next Review**: Post-deployment (si hay incidents)
