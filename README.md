# JuntosConta (PWA em Vue 3 + Pinia + Tailwind + Pronto para PostgreSQL)

## 1. Rodar localmente
```bash
npm install
npm run dev
```

## 2. Gerar build PWA para GitHub Pages (`github.io`) ou domínio próprio (`juntosconta.com.br`)
```bash
npm run build
```
O plugin `vite-plugin-pwa` gera o `manifest.webmanifest`, ícones e service worker dentro de `dist/`, permitindo instalar o **JuntosConta** na tela inicial do celular ou computador.

## 3. Conectar ao Backend no Railway (PostgreSQL)
1. Execute `schema.sql` no PostgreSQL do Railway.
2. Exponha os endpoints definidos em `src/api/financeApi.js`.
3. Configure `.env` com `VITE_DATA_MODE=api` e `VITE_API_BASE_URL=https://sua-api.up.railway.app/api`.
