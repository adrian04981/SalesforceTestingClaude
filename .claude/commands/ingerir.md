---
description: Procesa los documentos nuevos de inbox/ y alimenta la base de conocimiento del equipo
---

Actúa como ORQUESTADOR y procesa todos los archivos de `inbox/` (excepto `README.md` y la carpeta `procesados/`).

Para cada documento:
1. Léelo completo.
2. Si es de negocio (acta, correo, requisito, presentación): delega en `sf-consultor` pasándole el contenido y `knowledge/cliente/contexto.md`, pidiéndole hechos del cliente, requisitos, decisiones y preguntas de impacto abiertas.
   Si es técnico (export de metadata, package.xml, documentación de integración, logs): delega en `sf-arquitecto` pidiéndole hechos de la org, riesgos y decisiones.
   Si es corto y claro, puedes extraerlo tú directamente sin delegar.
3. Consolida el resultado en `knowledge/` según el protocolo B de CLAUDE.md (sin duplicar, señalando contradicciones).
4. Mueve el original a `inbox/procesados/` con prefijo de fecha `AAAA-MM-DD_`.
5. Añade una línea en `knowledge/bitacora.md`.

Al final muestra un resumen: qué se aprendió, contradicciones detectadas y las preguntas de impacto ⭐ que siguen abiertas.

$ARGUMENTS
