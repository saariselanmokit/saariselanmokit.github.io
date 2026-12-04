# Saariselän Lomahuoneistot – nettisivut

## Tiedostot
- `index.html` – etusivu (revontulet, edut, mökit, sijainti, yhteystiedot)
- `usva.html`, `pyry.html`, `halla.html`, `taiga.html` – mökkien omat sivut
- `js/data.js` – **kaikki muokattavat tiedot**: nimi, sähköposti, puhelin, mökkien tekstit, varustelu, etäisyydet ja kuvat
- `js/main.js` – toiminnallisuus ja kieliversioiden (FI/EN) tekstit
- `css/style.css` – ulkoasu
- `kuvat/<mökki>/` – mökkien kuvat

## Kuvien lisääminen
1. Laita kuvat kansioon, esim. `kuvat/usva/1.jpg`, `kuvat/usva/2.jpg` …
2. Lisää nimet `js/data.js`-tiedostoon kyseisen mökin kohtaan:
   `images: ["kuvat/usva/1.jpg", "kuvat/usva/2.jpg"]`
3. Ensimmäinen kuva näkyy etusivun kortissa.

Kuvat kannattaa pienentää noin 1600 px leveiksi ennen lisäämistä, jotta sivu latautuu nopeasti.

## Julkaisu (GitHub Pages, ilmainen)
1. Luo tunnus osoitteessa github.com.
2. Luo uusi julkinen repository, esim. `saariselka-mokit`.
3. Lataa kaikki tämän kansion tiedostot sinne (Add file → Upload files).
4. Settings → Pages → Branch: `main` → Save.
5. Sivu näkyy hetken päästä osoitteessa `https://<tunnus>.github.io/saariselka-mokit/`.

Kielen voi pakottaa linkissä: `...?lang=en` (englanti) tai `...?lang=fi` (suomi).
