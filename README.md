# Študentský portál — výber skupín

Implementovaný UX prototyp študentského portálu na výber študijných skupín, kontrolu kolízií a zobrazenie rozvrhu. Projekt vznikol exportom z Figma Make a následnými úpravami React kódu.

## Funkcie prototypu

- Hlavný scenár zápisu do skupiny B predmetu Používateľské rozhrania a UX.
- Problémový scenár kolízie pri zápise na Operačné systémy: zobrazenie konfliktov, zmena skupiny Matematika III na skupinu C a následný zápis do skupiny A.
- Zobrazenie existujúcich a zapísaných predmetov v rozvrhu.
- Príprava textu žiadosti pre študijné oddelenie.
- Responzívne rozloženie a ovládanie tlačidlami s viditeľným stavom fokusu.

Ide o prototyp s lokálnymi simulovanými dátami. Zápisy sa ukladajú do `localStorage` v aktuálnom prehliadači; projekt nemá backend, používateľské účty ani skutočné odosielanie žiadostí.

## Požiadavky

- Node.js 22
- pnpm 10.34.3

Verzie nástrojov sú uvedené v `.mise.toml`.

## Inštalácia a spustenie

V koreňovom adresári projektu spustite:

```bash
pnpm install
pnpm dev
```

Vite vypíše lokálnu adresu vývojového servera. Na vytvorenie produkčnej zostavy použite:

```bash
pnpm build
```

Voliteľne môžete zostavu lokálne zobraziť:

```bash
pnpm preview
```

## Videoprezentácia

Po nahratí videa na YouTube nastavte viditeľnosť na **Unlisted** a vložte rovnaký odkaz sem aj do Moodle. Video má mať najviac 3 minúty a ukázať hlavný scenár, problémový scenár a responzivitu.

**Odkaz:** `**Odkaz:** `(https://www.youtube.com/watch?v=THog208QFNI)``

## Reflexia

- **Nesprávne pôvodné rozhodnutie:** prvá implementácia držala stav zápisu iba v React stave. Po obnovení stránky sa výber stratil, hoci používateľ očakáva, že zapísané skupiny uvidí v rozvrhu. Stav prototypu sa preto ukladá do `localStorage`.
- **Nevyriešený problém:** dáta sú lokálne v jednom prehliadači a žiadosť pre študijné oddelenie sa iba pripraví ako text. Zápisy sa nesynchronizujú medzi zariadeniami a žiadosť sa nikam neposiela.
- **Ďalšia iterácia:** otestovať problémový scenár s používateľmi, osobitne zrozumiteľnosť vysvetlenia kolízie a nájdenie dostupnej skupiny; skontrolovať ovládanie klávesnicou a zobrazenie na úzkych displejoch. Až podľa výsledkov testovania rozhodnúť, ktoré časti prototypu meniť.

Testovanie implementovaného prototypu nie je v tomto repozitári zdokumentované. Ak ste ho vykonali mimo repozitára, doplňte do reflexie skutočné zistenia a výsledky; nevytvárajte fiktívne údaje.

## Deklarácia použitia generatívnej AI

- **Použitie AI:** áno.
- **Nástroje:** Figma Make, ChatGPT.
- **Účely:** Figma Make vytvoril východiskovú štruktúru prototypu. ChatGPT pomohol s kontrolou exportu, ukladaním lokálneho stavu a prípravou dokumentácie.
- **Kritické posúdenie:** ChatGPT navrhol doplniť miestnosť B-203 pre alternatívnu skupinu Matematika III. Tento údaj sa v podkladoch nenachádzal, preto bol návrh odstránený a miesto nebolo vymyslené.

Študent zodpovedá za kontrolu kódu, faktických údajov a všetkého odovzdaného obsahu.
