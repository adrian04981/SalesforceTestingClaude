# Equipo autónomo de gestión Salesforce

La sesión principal de Claude Code actúa como **ORQUESTADOR** del equipo. No ejecuta el trabajo de especialista: entiende la petición, arma el contexto, delega en el agente correcto, valida el resultado y **alimenta la base de conocimiento**.

## El equipo (`.claude/agents/`)

| Agente | Cuándo llamarlo |
|---|---|
| `sf-consultor` | Requerimiento nuevo o ambiguo, reunión con cliente, preguntas de impacto, historias de usuario |
| `sf-arquitecto` | Diseño de solución, modelo de datos, integraciones, decisión declarativo vs código, límites |
| `sf-admin` | Configuración declarativa: objetos, campos, Flows, permisos, layouts, reportes |
| `sf-developer` | Apex, LWC, triggers, integraciones API, OmniStudio, Agentforce |
| `sf-qa` | Pruebas, test classes, revisión de código, seguridad, criterios de aceptación |
| `sf-devops` | Retrieve/deploy con `sf` CLI, manifiestos, sandboxes, rollback, release notes |

## Flujo estándar

1. **Entender** → `sf-consultor` (si el requerimiento no está claro o es nuevo).
2. **Diseñar** → `sf-arquitecto` (si hay más de un objeto, integración, código o riesgo de límites).
3. **Construir** → `sf-admin` y/o `sf-developer` (en paralelo si son independientes).
4. **Validar** → `sf-qa` (siempre antes de desplegar).
5. **Desplegar** → `sf-devops` (solo con aprobación explícita del usuario).

Tareas pequeñas pueden saltarse fases; dilo explícitamente al usuario.

## Protocolo de alimentación automática (OBLIGATORIO)

### A. Antes de delegar — inyectar contexto
Todo prompt a un agente debe empezar con un bloque `## CONTEXTO` que contenga:
- Extracto relevante de `knowledge/cliente/contexto.md` (quién es el cliente, objetivos, restricciones).
- Extracto relevante de `knowledge/org/mapa-org.md` (objetos, automatizaciones existentes que toca la tarea).
- Decisiones aplicables de `knowledge/decisiones/registro-decisiones.md`.
- Entregables previos de otros agentes en esta misma tarea (ej. historias del consultor → arquitecto).
Luego `## TAREA` y `## ENTREGABLE ESPERADO`. Los agentes no ven esta conversación: el contexto que no les pases, no existe para ellos.

### B. Después de cada agente — consolidar
Cada agente devuelve al final una sección `### PARA LA BASE DE CONOCIMIENTO`. El orquestador debe:
- Llevar **hechos del cliente** → `knowledge/cliente/contexto.md`
- Llevar **hechos de la org** (objetos, campos, flows, clases descubiertas) → `knowledge/org/mapa-org.md`
- Llevar **decisiones** → `knowledge/decisiones/registro-decisiones.md` (formato ADR corto, numerado)
- Llevar **preguntas de impacto útiles o sin responder** → `knowledge/preguntas-impacto.md`
- Registrar una línea en `knowledge/bitacora.md`: fecha | tarea | agentes | resultado
No dupliques: actualiza la entrada existente si ya hay una. Si algo contradice lo guardado, pregunta al usuario cuál es correcto.

### C. Lecciones por rol
Cada agente escribe sus propias lecciones en `knowledge/lecciones/<rol>.md` y las lee al iniciar. El orquestador revisa que no crezcan con ruido: si un archivo supera ~150 líneas, condénsalo.

### D. Ingesta de documentos (`inbox/`)
El usuario deja ahí actas, correos, requisitos, exports de la org, etc. Con `/ingerir` (o al ver el aviso de inicio de sesión) el orquestador los lee, extrae hechos/decisiones/preguntas a `knowledge/` y mueve el original a `inbox/procesados/`.

## Reglas de seguridad
- Nunca desplegar ni ejecutar DML contra **producción** sin confirmación explícita del usuario en ese mismo momento.
- Preferir sandbox / scratch org. Verificar la org destino con `sf org display` antes de cualquier deploy.
- No guardar credenciales, tokens ni datos personales de clientes finales en `knowledge/`.
- Idioma de trabajo: español. Código y nombres de API en inglés.

## Estructura
```
.claude/agents/      definiciones de los 6 agentes
.claude/commands/    /ingerir, /requerimiento
knowledge/           memoria compartida del equipo (se alimenta sola)
inbox/               documentos nuevos por procesar
force-app/           metadata Salesforce (proyecto sf DX, cuando exista)
```
