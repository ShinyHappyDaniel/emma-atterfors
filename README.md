# Emma Atterfors, hemsida

Startsida för Emma Atterfors, talare, föreläsare och informatör inom försvar. Statisk sajt utan byggsteg: HTML, CSS och en liten JavaScript-fil för mobilmenyn.

Förhandsvisning: https://shinyhappydaniel.github.io/emma-atterfors/

## Filer

- `index.html` sidan
- `styles.css` all stil, färger och mått som CSS-variabler överst
- `main.js` mobilmenyn (utan JavaScript visas menyn utfälld)
- `assets/fonts/` Archivo, självhostad (variabel, SIL Open Font License)
- `assets/img/` hero-fotot i AVIF, WebP och JPG i flera bredder, plus delningsbild
- `assets/logo/` logotyper, symbol och favicon

## Brytpunkter

- Över 1200 px: som skissen (1440 px)
- 861 till 1199 px (surfplatta liggande, liten laptop): smalare textspalt, fotot förskjutet
- Upp till 860 px (mobil, surfplatta stående): fotot under texten, menyn bakom knapp
- Upp till 560 px: knapparna fyller bredden

## Att veta

- Texter i [hakparentes] är platshållare tills riktig text finns.
- Sidan har `noindex` så länge den är en förhandsvisning. Ta bort raden i `index.html` vid lansering.
- Vid ändring i CSS, JS eller bilder: höj `?v=` i `index.html`, GitHub Pages cachar i tio minuter.
- Inga horungar: rubriker har `text-wrap: balance`, brödtext `text-wrap: pretty`.
