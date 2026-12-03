# Lecciones aprendidas - devops

> El propio agente añade aquí viñetas con fecha. Solo lecciones reutilizables.

## Deployment Manual a Vercel desde Windows
- **2026-12-03**: Git en Windows requiere instalación explícita (no viene con SO). Verificar con `git --version` antes de intentar workflow. Si no existe:
  1. Descargar desde https://git-scm.com/download/win
  2. Instalar con defaults
  3. Reiniciar PowerShell
  4. Recién puede usar `git init`, `git commit`, etc.
- **2026-12-03**: Vercel auto-detecta bien `vite` como framework, `dist/` como output. Build command auto configurado → no hay que tocar.
- **2026-12-03**: IMPORTANTE: `SALESFORCE_CLIENT_SECRET` debe estar SOLO en env "Production", NO en Preview/Development (por seguridad). Vercel lo respeta si lo marcas correctamente en UI.

## Deployment Salesforce OAuth + Vercel
- **2026-12-03**: Callback URL en Connected App debe coincidir EXACTAMENTE entre:
  - Desarrollo: `http://localhost:5173/callback`
  - Producción: `https://[APP].vercel.app/callback`
  - Cambiar DESPUÉS del primer deploy (tener Vercel URL primero)
- **2026-12-03**: 4 variables de entorno requeridas en Vercel: `VITE_SALESFORCE_CLIENT_ID`, `VITE_SALESFORCE_INSTANCE_URL`, `VITE_SALESFORCE_REDIRECT_URI`, `SALESFORCE_CLIENT_SECRET`
- **2026-12-03**: Env vars Vercel toman efecto post-deploy (redeploy o nuevo push). Cambiar variable + esperar 2 min.

## Documentación de Deployment
- **2026-12-03**: Para deployment manual (sin CI/CD), crear 5 guías separadas:
  1. DEPLOYMENT.md - Master guide (fases, checklist, troubleshooting general)
  2. GITHUB_SETUP.md - Git + GitHub (pasos cmd por cmd)
  3. VERCEL_SETUP.md - Vercel UI (screenshots mental, clicks)
  4. RELEASE_NOTES.md - Cambios + arquitectura + test coverage
  5. ROLLBACK_PLAN.md - Recovery procedimientos (Vercel 1-click, Git revert)
- **2026-12-03**: IMPORTANT: Separar **manual steps** (Salesforce, GitHub) de **técnico** (Git commands, Vercel UI). Usuarios no técnicos pueden hacer manual steps.

