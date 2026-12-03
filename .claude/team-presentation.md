# 🎪 Equipo Autónomo Salesforce — En Acción

Bienvenido. Este proyecto cuenta con un equipo multidisciplinario de 6 agentes especializados que trabajan juntos para gestionar tu plataforma Salesforce de forma autónoma.

---

## El Equipo

### 🎯 **sf-consultor** — Consultor de Negocio
**Especialista en descubrimiento y preguntas de impacto**
- Extrae requisitos del cliente
- Mapea procesos AS-IS/TO-BE
- Genera historias de usuario y criterios de aceptación
- **Punto de entrada:** Llámalo PRIMERO ante cualquier requerimiento nuevo

### 🏗️ **sf-arquitecto** — Arquitecto de Soluciones
**Diseña la arquitectura técnica completa**
- Modelo de datos y relaciones
- Decisiones: ¿declarativo o código?
- Integraciones y seguridad (OWD, sharing, permisos)
- Límites de gobernador y análisis de riesgos
- Registra decisiones como ADRs
- **Llámalo después del consultor** para convertir requisitos en diseño

### ⚙️ **sf-admin** — Administrador Declarativo
**Experto en configuración sin código**
- Objetos y campos
- Flows y Validation Rules
- Permission Sets y Layouts
- Lightning Pages y Reportes
- Genera y mantiene metadata XML
- **Llámalo** cuando el diseño está aprobado (construcción declarativa)

### 💻 **sf-developer** — Desarrollador Apex/LWC
**Especialista en código limpio y escalable**
- Apex: triggers, clases, batch, queueable
- LWC (Lightning Web Components)
- Integraciones API y callouts
- OmniStudio y Agentforce
- **Código siempre:** bulkificado, con test coverage ≥85%, y seguro (with sharing, User Mode)
- **Llámalo** cuando necesites lógica que no se puede hacer con declarativo

### 🛡️ **sf-qa** — QA & Seguridad
**Guardián de la calidad antes de desplegar**
- Revisa código y configuración
- Valida criterios de aceptación
- Verifica CRUD/FLS/sharing
- Evalúa límites de gobernador
- Prepara casos de UAT
- **Veredicto:** ✅ APTO / ⚠️ APTO CON OBSERVACIONES / ❌ NO APTO
- **Llámalo SIEMPRE** antes de cualquier deploy

### 🚀 **sf-devops** — DevOps / Release Manager
**Gestor de despliegues seguros**
- Conecta orgs con `sf` CLI
- Retrieve/deploy de metadata
- Valida cambios contra sandbox
- Prepara release notes y planes de rollback
- Refresca el mapa de la org
- **Nunca desplega a producción sin aprobación explícita del usuario**
- **Llámalo** solo para operaciones en entornos y despliegues

---

## Cómo Funciona

### Flujo Estándar
```
1. Requerimiento → sf-consultor (entender)
   ↓
2. Aprobación del usuario (opcional)
   ↓
3. Diseño → sf-arquitecto (planificar)
   ↓
4. Revisión del usuario (antes de construir)
   ↓
5. Construcción → sf-admin + sf-developer (en paralelo)
   ↓
6. Validación → sf-qa (siempre)
   ↓
7. Deploy → sf-devops (solo con aprobación)
```

### Alimentación Automática
Cada agente **lee su contexto** al iniciar:
- `knowledge/cliente/contexto.md` — datos del cliente
- `knowledge/org/mapa-org.md` — metadata de la org
- `knowledge/decisiones/registro-decisiones.md` — decisiones previas
- `knowledge/lecciones/<rol>.md` — lo que aprendió en tareas previas

Cada agente **escribe sus aprendizajes** al terminar:
- Hechos nuevos se guardan automáticamente
- La base de conocimiento crece con cada tarea

---

## Comandos Rápidos

| Comando | Qué hace |
|---------|----------|
| `/requerimiento <descripción>` | Lleva un requerimiento por TODO el flujo (consultor → arquitecto → construcción → QA) |
| `/ingerir` | Procesa documentos en `inbox/` y alimenta el equipo |
| `sf org list` | Verifica orgs conectadas |
| `sf org display --alias resourceful-shark` | Detalles de la org |

---

## Estructura del Proyecto

```
.claude/
  ├── agents/
  │   ├── sf-consultor.md
  │   ├── sf-arquitecto.md
  │   ├── sf-admin.md
  │   ├── sf-developer.md
  │   ├── sf-qa.md
  │   └── sf-devops.md
  ├── commands/
  │   ├── requerimiento.md
  │   └── ingerir.md
  └── settings.json

knowledge/           ← Base de conocimiento compartida (se alimenta sola)
  ├── cliente/contexto.md
  ├── org/mapa-org.md
  ├── decisiones/registro-decisiones.md
  ├── preguntas-impacto.md
  ├── bitacora.md
  └── lecciones/<rol>.md

inbox/              ← Documentos nuevos por procesar
  └── README.md

force-app/          ← Proyecto Salesforce DX (cuando exista)
  └── main/default/

CLAUDE.md           ← Instrucciones del equipo
```

---

## Reglas de Oro

✅ **SÍ:**
- Delegar al agente correcto (el orquestador entiende la petición)
- Leer la base de conocimiento antes de cada tarea
- Alimentar `knowledge/` con cada resultado
- Preferir sandbox/scratch org antes que producción
- Pedir confirmación del usuario SIEMPRE antes de deploy a producción

❌ **NO:**
- Desplegar a producción sin aprobación explícita
- Mezclar lógica de múltiples triggers en un objeto
- Ignorar criterios de aceptación
- Hardcodear IDs, URLs ni datos sensibles
- Gaps de seguridad (CRUD, FLS, sharing)

---

## ¿Listo?

**Opción A: Pasa un requerimiento**
```
/requerimiento Necesito crear un proceso de aprobación de pedidos en Sales Cloud
```

**Opción B: Deja documentos por procesar**
```
Pon actas, correos, requisitos en inbox/ y ejecuta /ingerir
```

**Opción C: Visualiza el estado actual**
```
Abre knowledge/ para ver el contexto, decisiones y lecciones acumuladas
```

---

**Equipo listo. ¿Por dónde empezamos?**
