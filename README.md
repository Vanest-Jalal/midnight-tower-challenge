# Nytårstårnet – 2026

En lille dansk Next.js-app til 12 deltagere, 3 hold og 4 tilfældige roller på hvert hold.

## Start lokalt

Brug Node.js 20.9 eller nyere. Åbn mappen i VS Code, og kør:

```bash
npm install
npm run dev
```

Åbn http://localhost:3000 i browseren.

## Sådan bruger du den

1. Indtast alle 12 navne.
2. Tryk på Træk hold og roller.
3. Vælg byggetid (standard: 10 minutter).
4. Tryk Start, når alle er klar.
5. Mål hvert fritstående tårn efter 10 sekunder uden støtte.

Lodtrækningen bruger Fisher-Yates-shuffle. Hvert navn placeres én gang, og de fire roller fordeles én gang pr. hold.
Der er ingen backend eller login; navnene gemmes kun midlertidigt i browserens hukommelse.

## Struktur
- app/page.jsx – React-komponenten
- app/globals.css – Tailwind og lidt global CSS
- app/layout.jsx – metadata og layout
- lib/draw.mjs – roller og lodtrækning
- lib/draw.test.mjs – automatiske tests

Kør `npm test` for at teste lodtrækningen.
