# Portfolio

Webbplats: https://alfredoporfaverta.github.io/portfolio/

Du ändrar innehållet i **en enda fil: `innehall.js`**. Rader som börjar med `//` är exempel som inte syns på sidan. Ta bort `//` för att använda dem.

| Mapp eller fil | Innehåll |
|---|---|
| `innehall.js` | Namn, texter, toppbild, verk, tester, skills och egna sidor |
| `bilder/` | Dina bilder |
| `filmer/` | Dina filmer |
| `modeller/` | Dina 3D-modeller (glb) |
| `tester/` | En mapp per testprogram |

`index.html`, `sida.js` och `stil.css` är själva sidan. Dem behöver du normalt inte röra. Färgerna står högst upp i `stil.css`.

## Byta toppbilden

Toppbilden är två bilder av samma modell från exakt samma vinkel, en med material och en som wireframe. Rendera dem i samma storlek (gärna 2200 × 1000 pixlar, med modellen till höger och mörk bakgrund `#17181a`), lägg dem i `bilder/` och ändra filnamnen i raden `toppbild` i `innehall.js`.

## Lägga till en bild

1. Lägg filen i `bilder/` (jpg, png eller webp, gärna under 1 MB och runt 2000 pixlar bred).
2. Lägg till en rad i listan `verk` i `innehall.js`:

```js
{ bild: "mitt-verk.jpg", titel: "Titel", info: "2026, Blender" },
```

## Lägga till en film

1. Lägg filen i `filmer/`. Använd mp4 med H.264, som fungerar i alla webbläsare.
2. Lägg till en rad i listan `verk`:

```js
{ film: "min-film.mp4", titel: "Titel", info: "2026, Blender" },
```

Vill du välja vilken bild ur filmen som syns i galleriet, lägg till till exempel `omslag: 12` (sekunder in i filmen).

Lägg till `loopa: true` om filmen ska spelas om och om igen direkt i galleriet, utan ljud. Det passar korta filmer som turntables. Besökare som har stängt av animationer på sin enhet ser en stillbild.

GitHub tar inte emot filer över 100 MB, eller 25 MB om du laddar upp via webbläsaren. Lägg större filmer på YouTube och skriv så här i stället:

```js
{ youtube: "https://youtu.be/ABCDEFGHIJK", titel: "Titel", info: "2026" },
```

## Lägga till en 3D-modell

1. Exportera modellen som glb och lägg den i `modeller/`, gärna under 10 MB.
2. Lägg en omslagsbild i `bilder/`.
3. Lägg till en rad i listan `verk`:

```js
{ modell: "min-modell.glb", omslag: "min-modell.jpg", titel: "Titel", info: "Dra för att rotera." },
```

Besökaren öppnar modellen genom att klicka på omslaget. Valfritt: `vinkel: "35deg 70deg auto"` är startvinkeln (runt om, uppifrån, avstånd) och `ljus: 1.5` gör modellen ljusare. 3D-modeller visas bara på den publicerade sidan, inte om du dubbelklickar på `index.html`.

## Lägga till ett test

1. Skapa en mapp i `tester/`, till exempel `tester/mitt-test/`. Testets startfil ska heta `index.html`. Kopiera gärna `tester/exempel-kub/` som start.
2. Lägg till en rad i listan `tester`:

```js
{ mapp: "mitt-test", titel: "Mitt test", info: "Kort beskrivning" },
```

Testet måste kunna köras i en webbläsare: HTML/JavaScript, Three.js eller webbexport från till exempel Unity eller Godot. Vanliga exe-filer och Python-skript går inte att köra på sidan.

## Lägga till en sida

Lägg till ett block i listan `sidor`. Menylänken skapas automatiskt.

```js
{
  id: "om-mig",
  meny: "Om mig",
  html: `
    <h1>Om mig</h1>
    <p>Min text.</p>
  `,
},
```

## Publicera ändringar

**I webbläsaren:** öppna repot på GitHub. Ladda upp bilder med *Add file → Upload files* (gå först in i rätt mapp). Ändra text genom att öppna `innehall.js` och klicka på pennan. Spara med *Commit changes*.

**Med git på datorn:**

```powershell
git add .
git commit -m "Nytt innehåll"
git push
```

Sidan uppdateras efter någon minut. Syns inte ändringen, ladda om med Ctrl+F5.

## Om något inte fungerar

- **Bilden eller filmen hittas inte:** filnamnet måste stämma exakt. På GitHub är `Bild.JPG` och `bild.jpg` olika filer, även om det fungerar på din dator. Undvik mellanslag och å, ä, ö.
- **Hela sidan visar ett felmeddelande:** det saknas troligen ett kommatecken eller citattecken i `innehall.js`.
- **Testa innan du publicerar:** dubbelklicka på `index.html`. YouTube-filmer och vissa tester fungerar först på den publicerade sidan.
- Repot är publikt, så alla kan se och ladda ner det du lägger upp.
