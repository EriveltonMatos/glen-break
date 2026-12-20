# GlenTCG — Break de Natal (Espeon 30th)

Site 100% estático (React + TypeScript + Vite + Tailwind). Sem backend, sem banco.

## Rodar no seu computador

```bash
cd Glentcg-break-natal
npm install        # só na primeira vez (baixa as dependências)
npm run dev        # abre em http://localhost:5173
```

- Site: `http://localhost:5173/`
- Tela do sorteio (uso interno, não aparece na navbar): `http://localhost:5173/sorteio`

## Onde editar

Tudo em **`src/data/breakData.ts`**: valor da cota, WhatsApp, chave PIX, textos, prêmios e as 29 cotas.
Banner: coloque a imagem em `public/banner-break-natal.jpg` (16:9).

## Atualizar participantes

```ts
{ number: 3, status: 'reserved', participantName: 'Mar***' },
{ number: 7, status: 'paid',     participantName: '@joaozinho' },
```

Depois: `git add . && git commit -m "atualiza cotas" && git push` (a Vercel republica sozinha).

## Deploy gratuito na Vercel

1. Crie um repositório no GitHub e suba o projeto (`git init`, `git add .`, `git commit`, `git push`).
2. Em vercel.com, entre com o GitHub e clique em **Add New → Project**.
3. Escolha o repositório. A Vercel detecta Vite sozinha (Build: `npm run build`, Output: `dist`).
4. Clique em **Deploy**. Pronto: você recebe um link `.vercel.app`.

O arquivo `vercel.json` já garante que `/sorteio` funcione ao abrir o link direto.

## Sorteio (`/sorteio`)

- Por padrão só entram na urna as cotas `paid`. Para incluir `reserved`, mude `drawIncludesReserved` para `true`.
- Para testar antes de fechar as cotas, use **Simulação** (cotas livres entram com nomes fictícios).
- O progresso fica salvo no `localStorage` do navegador. **Resetar sorteio** apaga tudo.
- Como o `localStorage` é por navegador, faça o sorteio sempre no mesmo navegador/computador da live.

## Como o projeto foi criado (caso queira refazer do zero)

```bash
npm create vite@latest Glentcg-break-natal -- --template react-ts
cd Glentcg-break-natal
npm install react-router-dom lucide-react canvas-confetti
npm install -D @types/canvas-confetti tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

## Visual

Paleta verde (Chikorita): floresta `#0B1F14`, verde natalino `#17492F`, folha `#8FDC57`, creme `#F7F1D0`, com dourado e rubi de Natal.
As cores ficam em `tailwind.config.js`. Cada seção tem tema e recorte próprios em `src/components/Section.tsx` e `Edge.tsx`.
Quem prefere menos movimento no sistema (reduzir animações) vê o site sem folhas caindo, faixas rolando e inclinação do banner.
