/* ================================================================
   HÄR ÄNDRAR DU INNEHÅLLET PÅ SIDAN

   Tänk på:
   - Text ska stå inom "citattecken".
   - Varje { ... } i en lista ska följas av ett kommatecken.
   - Filnamn måste stämma exakt, även stora och små bokstäver.
     Undvik mellanslag och å, ä, ö i filnamn.
   ================================================================ */

const INNEHALL = {

  namn: "Alfons Alström",
  roll: "3D Game Artist",
  presentation: "",   // en eller två meningar om dig och vad du gör

  /* Den stora bilden högst upp på startsidan. Två bilder av samma modell från exakt
     samma vinkel, i mappen "bilder". Besökaren drar i reglaget för att jämföra dem.
     modell är valfritt: knappen öppnar den modellen från listan verk i 3D.
     Vill du inte ha någon toppbild, ta bort hela raden.                            */
  toppbild: { material: "topp-material.jpg", wireframe: "topp-wireframe.jpg", modell: "borrmaskin.glb" },

  // Visas längst ner på alla sidor. Exempel på adress:
  // "mailto:namn@exempel.se" eller "https://www.artstation.com/dittnamn"
  // Lämna adress tom ("") så visas texten utan länk.
  kontakt: [
    // { text: "E-post", adress: "mailto:namn@exempel.se" },
  ],


  /* ---------- PORTFOLIO ----------
     Bild:  lägg filen i mappen "bilder" och skriv   bild: "filnamn.jpg"
     Film:  lägg filen i mappen "filmer" och skriv   film: "filnamn.mp4"
     3D:    lägg filen i mappen "modeller" och skriv modell: "filnamn.glb"
     YouTube: skriv                                  youtube: "https://youtu.be/..."
     omslag är valfritt för film: vilken sekund som visas i galleriet.
     För 3D är omslag en bild i mappen "bilder".
     loopa: true gör att filmen spelas om och om igen direkt i galleriet, utan ljud.
     info är valfritt (till exempel år, kurs eller program).
     Verken visas i samma ordning som här.                          */
  verk: [
    { film: "xboard-qs-breakdown.mp4", omslag: 26, titel: "XBOARD QS Mechanical Keyboard",
      info: "3D-modell av Pulsars mekaniska tangentbord. Breakdown med referenser, turntable, wireframe, material, dekaler, tiling-texturer, skrivanimation och UV." },
    { film: "termosflaska-turntable.mp4", omslag: 9.6, loopa: true, titel: "Termosflaska – turntable",
      info: "Turntable av en termosflaska i borstat stål med blankt lock, gummiring och flätad rem. Renderad i Blender med Eevee, med ray tracing, mjukt studioljus och mörk bakgrund." },
    { modell: "borrmaskin.glb", omslag: "borrmaskin.jpg", vinkel: "-40deg 72deg auto", titel: "Borrmaskin – interaktiv 3D-modell",
      info: "CAD-modell av en borrmaskin. Dra för att rotera, scrolla eller nyp för att zooma." },
    // { bild: "mitt-verk.jpg", titel: "Titel", info: "År, kurs, program" },
  ],


  /* ---------- TESTER ----------
     Varje test är en egen mapp i "tester" med en index.html i.
     mapp: "exempel-kub" betyder filen tester/exempel-kub/index.html */
  tester: [
    { mapp: "stapla", titel: "Stapla", info: "Ett litet spel: släpp blocken rakt över varandra och bygg så högt du kan. Klicka, tryck på skärmen eller använd mellanslag." },
    { mapp: "exempel-kub", titel: "Roterande kub", info: "Dra i kuben eller använd reglagen." },
  ],


  /* ---------- SKILLS ---------- */
  skills: [
    // { grupp: "Program", lista: ["Program 1", "Program 2"] },
    // { grupp: "Arbetsområden", lista: ["Färdighet 1", "Färdighet 2"] },
  ],


  /* ---------- EGNA SIDOR ----------
     Varje sida här får automatiskt en egen länk i menyn.
     Ta bort // i början av raderna nedan för att prova exemplet.
     id:   bara små bokstäver a-z, siffror och bindestreck.
     html: vanlig HTML mellan två `bakåtstreck`.                    */
  sidor: [
    // {
    //   id: "om-mig",
    //   meny: "Om mig",
    //   html: `
    //     <h1>Om mig</h1>
    //     <p>Skriv din text här.</p>
    //     <img src="bilder/borrmaskin.jpg" alt="Beskriv bilden">
    //   `,
    // },
  ],

};
