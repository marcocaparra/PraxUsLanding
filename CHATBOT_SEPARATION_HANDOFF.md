# Handoff para separacao do chatbot

## O que ficou pronto

- A landing nova agora deve viver em `/`.
- O chat atual passa a ser acessado em `/chat`.
- A home ja foi pensada para vender valor comercial antes da demo.

## Pontos tecnicos principais

- `src/App.jsx` continua sendo o nucleo da experiencia do chat.
- `src/main.jsx` decide entre a landing comercial e o chat dedicado.
- `src/MarketingLanding.jsx` concentra a nova home inspirada na referencia da AbacatePay.
- `src/components/HeroSection.jsx` recebe o modo `standalone` para abrir o chat em area maior.
- `src/components/ChatPopup.jsx` recebe o modo `expanded` para ganhar altura sem redesenho interno.

## Cuidados para o outro Codex

- Se quiser transformar o chatbot em terceiro deploy na Vercel, o passo seguinte mais seguro e extrair `src/App.jsx` e os componentes de chat para um app proprio.
- O dashboard nao foi alterado porque `praxus-ai-dashboard` esta `behind 1` apos `git fetch`.
- O ponto de ajuste futuro do dashboard esta em `src/components/Sidebar.tsx`, na constante `landingPageUrl`.

## Estado de Git visto em 2026-05-13

- `praxus-ai-landing`: alinhado com `origin/master`.
- `praxus-ai-dashboard`: `behind 1` em relacao a `origin/main`.
- Commit remoto novo no dashboard: `d959c71` - `Harden dashboard fallbacks and refresh lockfile`.
