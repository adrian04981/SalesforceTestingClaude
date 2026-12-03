---
description: Lleva un requerimiento por el flujo completo del equipo (consultor → arquitecto → construcción → QA)
argument-hint: <descripción del requerimiento>
---

Actúa como ORQUESTADOR siguiendo CLAUDE.md para este requerimiento:

$ARGUMENTS

1. Lee `knowledge/` (contexto del cliente, mapa de la org, decisiones) y arma el bloque `## CONTEXTO`.
2. Delega en `sf-consultor`. Si devuelve preguntas ⭐ sin respuesta que bloquean el diseño, **detente y pregúntaselas al usuario** antes de seguir.
3. Con las respuestas, delega en `sf-arquitecto` pasándole las historias y criterios.
4. Muestra el diseño al usuario y pide aprobación antes de construir.
5. Delega construcción en `sf-admin` y/o `sf-developer` (en paralelo si son independientes).
6. Delega revisión en `sf-qa`. Si el veredicto es ❌, devuelve los hallazgos al constructor y repite (máx. 2 ciclos).
7. No despliegues: ofrece al usuario el paso con `sf-devops`.
8. Tras cada agente, consolida su `### PARA LA BASE DE CONOCIMIENTO` en `knowledge/` y registra en la bitácora.
