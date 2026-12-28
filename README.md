# Ribes GM

Aula d’estudi independent en català per a la convocatòria de guàrdia municipal de Ribes de Freser. Web estàtica, sense servidor d’aplicació, comptes ni claus API.

## Comença

Obre index.html amb la resta de fitxers a la mateixa carpeta. Per servir la web localment, executa `python3 -m http.server 8000` i visita http://localhost:8000. Per a GitHub Pages, selecciona **Settings → Pages → Deploy from a branch → main → / (root)** si el teu compte ho permet i vols publicar-la. Revisa la visibilitat del lloc abans de publicar. A Safari es pot afegir a la pantalla d’inici des del menú de compartir.

En HTTPS el servei de memòria cau prepara els fitxers per a sessions posteriors sense connexió. En actualitzar el codi, canvia CACHE a sw.js. La lectura en veu alta depèn del navegador i les veus del dispositiu.

## Entrenament

- 3.600 enunciats amb quatre opcions. test.js genera 3.328 variants de 416 fitxes en vuit formats. extra.js aporta 272 exercicis, inclosos 112 calendaris hipotètics, 99 càlculs de temps d’estacionament i 20 de català. En total hi ha 479 famílies de preguntes. Una família agrupa exercicis basats en una mateixa fitxa o regla.
- El simulacre inclou els 22 temes i prioritza preguntes d’aplicació, amb ordre de respostes aleatori. La distribució per temes és una decisió didàctica. L’extra de català s’entrena a part.
- 40 preguntes en 60 minuts. Encert +1, error −0,25 i blanc 0. Nota mínima 20/40, amb límit inferior de 0. Tecles A–D i fletxes. L’historial permet repetir errors i blancs.
- 32 situacions fictícies. Cada sessió pràctica proposa un cas amb temps lliure o una hora. Les bases admeten un o més casos i una possible defensa oral. Mínim oficial 5/10.
- Les cinc comprovacions de cada rúbrica valen dos punts cadascuna per a l’autoavaluació. Són regles textuals i poden donar falsos positius i negatius. Contrasta el resultat amb el model i modifica cada criteri manualment. El revisor de català suggereix canvis d’ortografia, gramàtica i estil. No és exhaustiu. La revisió lingüística no penalitza.
- Els esborranys, els favorits i les últimes 100 sessions es guarden al navegador mitjançant localStorage. No hi ha sincronització. Evita dades personals o operatives reals. El CSV exporta puntuacions, no els escrits. Els temporitzadors continuen en sortir i es comproven en tornar. Les dades es poden esborrar a Progrés.

## Fonts i límits

[Bases i annex I del BOP de Girona del 15 d’octubre de 2026](https://ssl4.ddgi.cat/bopV1/pdf/2026/199/202619908789.pdf), pàgines 11 i 18–19. [Convocatòria BOE](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23466). Exercicis originals d’estudi. No són exàmens del tribunal i no hi ha revisió jurídica individual de totes les variants.

- [BOE](https://www.boe.es/buscar/legislacion.php) i [Portal Jurídic de Catalunya](https://portaljuridic.gencat.cat/). Les explicacions indiquen la norma o font de la fitxa. Verifica els textos consolidats i les modificacions posteriors.
- [Municipi i veïnats](https://ajribesdefreser.cat/municipi/veinats/) i [organització municipal](https://ajribesdefreser.cat/ajuntament/organitzacio-municipal/).
- [Ordenances per anys](https://ajribesdefreser.cat/seu-electronica/ordenances/). Els exercicis locals dels temes 20 i 21 parteixen del [recull municipal 2025](https://ajribesdefreser.cat/media/sites/96/NORMATIVA-MUNICIPAL-2025-versio-1-3_C.pdf), apartats d’estacionament i servei de guàrdia. No s’ha pogut validar la versió de 2026. Abans de memoritzar xifres i horaris, contrasta’ls amb l’edició vigent. En els supòsits prevalen les dades fictícies de l’enunciat per a l’exercici.

## Manteniment

Executa `node verify.cjs` amb Node 20 o posterior per comprovar estructura, unicitat, models i corrector. El banc es genera localment amb llavor estable. Si canvies l’ordre de les preguntes, opcions o casos, migra els índexs de l’historial o incrementa la versió de la clau d’emmagatzematge d’app.js. Cal un navegador actual amb suport d’expressions regulars Unicode i lookbehind.
