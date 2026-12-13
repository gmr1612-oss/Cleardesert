# Desert Cleaner 3D

Jogo 3D de navegador (Three.js) instalável no celular como app (PWA).

## Arquivos
- `index.html` — o jogo
- `manifest.json` — nome, ícones, tela cheia e orientação horizontal
- `sw.js` — service worker (funciona offline depois da 1ª visita)
- `icons/` — ícones do app

## Publicar no GitHub Pages
1. Suba todos os arquivos na raiz do repositório (mantendo a pasta `icons/`).
2. Settings → Pages → Source: *Deploy from a branch* → branch `main` / pasta `/ (root)`.
3. Abra `https://SEU-USUARIO.github.io/NOME-DO-REPO/` no celular.

## Instalar no celular
- **Android (Chrome):** menu ⋮ → *Instalar app* / *Adicionar à tela inicial*.
- **iPhone (Safari):** Compartilhar → *Adicionar à Tela de Início*.

Depois de instalado, abre em tela cheia, sem barra do navegador.

## Atualizar o jogo
Ao mudar o `index.html`, aumente o número em `VERSION` no `sw.js` (ex.: `desert-cleaner-v2`) para os celulares pegarem a versão nova.
