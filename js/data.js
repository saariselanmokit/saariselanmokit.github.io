/* =========================================================
   SIVUSTON TIEDOT – muokkaa tätä tiedostoa
   Kaikki yhteystiedot, mökkien tekstit ja kuvat ovat täällä.
   ========================================================= */

window.SITE = {
  // Sivuston nimi (väliaikainen – vaihdetaan kun nimi on päätetty)
  name: { fi: "Saariselän Lomahuoneistot", en: "Saariselkä Holiday Homes" },
  location: "Saariselkä, Inari",

  // YHTEYSTIEDOT – vaihda oikeat tähän
  contactName: "Kati Kärki-Lehtinen",
  email: "teerenpesue.taiga@gmail.com",
  phone: "0440 226 633",

  // ETUSIVUN TAUSTAVIDEO – kooste (revontulet, tunturi, metsä, joki), n. 32 s, jatkuu saumattomasti.
  // Listaan voi lisätä useamman videon, ne vuorottelevat.
  // src = tietokone, mobile = puhelin (pienempi tiedosto), poster = pysäytyskuva
  heroVideos: [
    { src: "media/hero.mp4", mobile: "media/hero-mobile.mp4", poster: "media/hero-poster.jpg" }
  ],

  // Saariselkä-osion karusellikuvat (omia kuvia). Lisää uusia listaan samaan tapaan.
  areaImages: ["media/saariselka-latu.jpg", "media/saariselka-kyla.jpg", "media/saariselka-kesa.jpg"],

  // LOMAKKEEN SUORA LÄHETYS (ilmainen Web3Forms, 250 pyyntöä/kk):
  // 1) Mene osoitteeseen https://web3forms.com ja syötä sähköposti, johon varaukset halutaan
  // 2) Kopioi sähköpostiin tullut "Access Key" tähän lainausmerkkien väliin
  // Tyhjänä lomake avaa asiakkaan oman sähköpostiohjelman.
  // Tämä on oletus. Jos jollain mökillä on oma sähköposti, lisää sille oma
  // email ja web3formsKey mökin tietoihin alempana (ks. ohje mökkilistan yläpuolella).
  web3formsKey: "bb4c82eb-a9ad-4490-98ce-04d9618ee2cc",

  // Huoneistot-osion karusellikuvat (takat, saunat, tunnelma). Vaihda tai lisää vapaasti.
  aptImages: [
    "kuvat/halla/03-takka-olohuone.jpg",
    "kuvat/usva/02-olohuone.jpg",
    "kuvat/usva/14-sauna.jpg",
    "media/talvimetsa.jpg",
    "kuvat/usva/03-takka.jpg",
    "kuvat/halla/10-sauna.jpg"
  ],

  // VIERASARVIOT (Nettimökki). Päivitä luvut muutaman kerran vuodessa.
  reviews: {
    updated: { fi: "joulukuu 2026", en: "December 2026" },
    // Osa-alueiden keskiarvot kaikista mökeistä (painotettu arvioiden määrällä)
    categories: [["clean", 4.95], ["condition", 4.97], ["equipment", 4.91], ["location", 4.91], ["reliability", 5.00]],
    // Lainaukset: vieraiden arviot Nettimökistä sellaisenaan, esim.
    // { text: "Siisti ja hyvin varusteltu huoneisto.", name: "Maria", date: "helmikuu 2026", cabin: "usva" },
    quotes: [
      { text: "Siisti hyvinvarusteltu huoneisto, hyvällä sijainnilla. Kaikki toimi / oli kuten luvattu. Suosittelen vahvasti.", name: "Raimo K.", date: { fi: "lokakuu 2026", en: "October 2026" }, cabin: "pyry" },
      { text: "Halla oli todella hyvällä sijainnilla heti lähtöportin vieressä ja asunto oli supersiisti! Remontti oli tehty hyvin ja astioita yms. oli kerrankin tarpeeksi :) Löytyi jopa kaappitilaa ja erillinen eteinenkin oli hyvän kokoinen. Asunto oli oikein sopiva kolmelle. Voisimme tulla uudestaan!", name: "Johanna K.", date: { fi: "syyskuu 2026", en: "September 2026" }, cabin: "halla" },
      { text: "Hyvä majoitus hyvällä sijainnilla. Mökki siisti ja hyvin varusteltu.", name: "Verona R.", date: { fi: "lokakuu 2026", en: "October 2026" }, cabin: "usva" },
      { text: "Lomahuoneisto vastasi täysin ennakko-odotuksia sekä tarpeitamme ja asiointi omistajan kanssa sujui täsmällisesti. Ulkovarastoon mahtui mukavasti kaksi pyörää, lisäplussat siitä. Sähkölukko ulko-ovessa on kätevä, ei tarvitse avaimista huolehtia. Kiitos!", name: "Juha A.", date: { fi: "heinäkuu 2026", en: "July 2026" }, cabin: "taiga" },
      { text: "Asunto siisti ja kaikki ihan vastasi odotuksia. Paikka ihan parhaita kylällä.", name: "Olli U.", date: { fi: "elokuu 2026", en: "August 2026" }, cabin: "taiga" }
    ]
  },

  mapUrl: "https://www.google.com/maps/search/?api=1&query=Saariselk%C3%A4%2C+Inari",

  // Etäisyydet etusivun Sijainti-osioon
  distances: [
    ["trail", "160–200 m"],
    ["restaurant", "200 m"],
    ["bus", "100–150 m"],
    ["shop", "400–600 m"],
    ["ski", "1,7 km"],
    ["airport", "28 km"]
  ]
};

/* Mökit. Kuvat: laita kuvatiedostot kansioon kuvat/<mökki>/ ja lisää
   nimet images-listaan, esim. images: ["kuvat/usva/1.jpg", "kuvat/usva/2.jpg"].
   Ensimmäinen kuva näkyy etusivun kortissa. Tyhjä lista = väliaikaiset kuvat.

   OMA SÄHKÖPOSTI MÖKILLE (valinnainen): lisää mökin tietoihin esim.
     email: "usva@esimerkki.fi",
     web3formsKey: "usvan-oma-avain",
   Silloin tämän mökin varauspyynnöt menevät tuohon osoitteeseen.
   Ilman näitä käytetään yllä olevia yleisiä tietoja. */
window.CABINS = [
  {
    id: "usva",
    name: "Usva",
    rating: { score: 5.0, count: 15 },  // Nettimökki, päivitetty 12/2026
    focus: 20,
    guests: "4",
    size: "58",
    bedrooms: { fi: "1 makuuhuone + parvi", en: "1 bedroom + loft" },
    short: {
      fi: "Tunnelmallinen huoneisto neljälle. Remontoitu ja kalustettu kokonaan uudelleen 2023.",
      en: "A cosy apartment for four, fully renovated and refurnished in 2023."
    },
    desc: {
      fi: [
        "Usva on viihtyisä kaksikerroksinen lomahuoneisto rauhallisessa taloyhtiössä Saariselän keskustassa. Huoneisto on remontoitu kokonaan, ja kaikki kalusteet uusittiin loppukesällä 2023.",
        "Alakerrassa on avara keittiö-olohuone lasiovisella takalla, kylpyhuone ja oma sauna. Yläkerrassa on avoin parvi kahdella sängyllä ja työpöydällä sekä taitto-ovella erotettu makuuhuone parisängyllä.",
        "Ladut ja ulkoilureitit alkavat parin sadan metrin päästä, ja ravintolat sekä kauppa ovat kävelymatkan päässä. Autoa ei välttämättä tarvita."
      ],
      en: [
        "Usva is a cosy two-storey holiday apartment in a quiet residential building in the centre of Saariselkä. It has been fully renovated, and all the furniture was replaced in late summer 2023.",
        "Downstairs you'll find a spacious open-plan kitchen and living room with a glass-door fireplace, a bathroom and a private sauna. Upstairs there is an open loft with two beds and a desk, plus a bedroom with a double bed behind a folding door.",
        "Ski tracks and hiking trails start a couple of hundred metres away, and restaurants and the grocery shop are all within walking distance, so you won't necessarily need a car."
      ]
    },
    layout: {
      fi: ["Alakerta: keittiö-olohuone, kylpyhuone ja WC, sauna", "Yläkerta: avoin parvi (2 sänkyä, työpöytä)", "Yläkerta: makuuhuone, parisänky"],
      en: ["Ground floor: kitchen & living room, bathroom & WC, sauna", "Upstairs: open loft (2 beds, desk)", "Upstairs: bedroom with double bed"]
    },
    amenities: ["sauna", "fireplace", "heatpump", "dishwasher", "washer", "dryingcab", "wifi", "smarttv", "console", "games", "skiwax", "sleds", "gate", "parking"],
    distances: [["trail", "200 m"], ["restaurant", "200 m"], ["bus", "150 m"], ["shop", "600 m"], ["ski", "1,7 km"], ["airport", "28 km"]],
    images: [
      "kuvat/usva/01-keittio-poyta.jpg",
      "kuvat/usva/02-olohuone.jpg",
      "kuvat/usva/03-takka.jpg",
      "kuvat/usva/04-televisio.jpg",
      "kuvat/usva/05-keittio.jpg",
      "kuvat/usva/06-parvi-alhaalta.jpg",
      "kuvat/usva/07-parvi-sangyt.jpg",
      "kuvat/usva/08-parvi.jpg",
      "kuvat/usva/09-makuuhuone.jpg",
      "kuvat/usva/10-makuuhuone-2.jpg",
      "kuvat/usva/11-ikkunanakyma.jpg",
      "kuvat/usva/12-kylpyhuone.jpg",
      "kuvat/usva/13-kylpyhuone-2.jpg",
      "kuvat/usva/14-sauna.jpg",
      "kuvat/usva/15-eteinen-olohuone.jpg",
      "kuvat/usva/16-eteinen.jpg",
      "kuvat/usva/17-talvi-ulkokuva.jpg",
      "kuvat/usva/18-pelit.jpg",
      "kuvat/usva/19-ulkokuva.jpg"
    ]
  },
  {
    id: "pyry",
    name: "Pyry",
    rating: { score: 4.8, count: 8 },  // Nettimökki, päivitetty 12/2026
    focus: 45,
    guests: "1–4",
    size: "47",
    bedrooms: { fi: "1 makuuhuone + parvi", en: "1 bedroom + loft" },
    short: {
      fi: "Juuri remontoitu kahden kerroksen huoneisto, jossa uusi yläkerran makuuhuone.",
      en: "A freshly renovated two-storey apartment with a brand-new upstairs bedroom."
    },
    desc: {
      fi: [
        "Pyry on juuri kokonaan remontoitu lomahuoneisto Saariselän keskustassa. Kalusteet ovat uudet, ja yläkertaan on rakennettu kokonaan uusi makuuhuone.",
        "Alakerrassa on keittiö-olohuone takkoineen, kylpyhuone ja oma sauna. Yläkerran avoimella parvella on kaksi sänkyä ja työpöytä, ja makuuhuoneessa parisänky.",
        "Iltaisin voi rentoutua saunan ja takkatulen ääressä tai pelata: huoneistossa on kaksi älytelevisiota ja PlayStation 4. Ladut, ravintolat ja bussipysäkki ovat aivan lähellä."
      ],
      en: [
        "Pyry is a fully renovated holiday apartment in the centre of Saariselkä. The furniture is new, and a brand-new bedroom has been built upstairs.",
        "Downstairs there's a kitchen and living room with a fireplace, a bathroom and a private sauna. The open loft upstairs has two beds and a desk, and the bedroom has a double bed.",
        "In the evenings, unwind in the sauna and by the fire, or play a game: there are two smart TVs and a PlayStation 4. Ski tracks, restaurants and the bus stop are just around the corner."
      ]
    },
    layout: {
      fi: ["Alakerta: keittiö-olohuone, kylpyhuone ja WC, sauna", "Yläkerta: avoin parvi (2 sänkyä, työpöytä)", "Yläkerta: makuuhuone, parisänky"],
      en: ["Ground floor: kitchen & living room, bathroom & WC, sauna", "Upstairs: open loft (2 beds, desk)", "Upstairs: bedroom with double bed"]
    },
    amenities: ["sauna", "fireplace", "dishwasher", "washer", "dryingcab", "wifi", "smarttv", "console", "skiwax", "parking"],
    distances: [["trail", "200 m"], ["restaurant", "200 m"], ["bus", "150 m"], ["shop", "600 m"], ["ski", "1,7 km"], ["airport", "28 km"]],
    images: [
      "kuvat/pyry/02-takka-keittio.jpg",
      "kuvat/pyry/01-sohva.jpg",
      "kuvat/pyry/03-olohuone-takka.jpg",
      "kuvat/pyry/04-olohuone.jpg",
      "kuvat/pyry/05-keittio.jpg",
      "kuvat/pyry/06-keittio-2.jpg",
      "kuvat/pyry/07-keittio-poyta.jpg",
      "kuvat/pyry/08-talvi-ulkokuva.jpg",
      "kuvat/pyry/09-parvi-alhaalta.jpg",
      "kuvat/pyry/10-sangyt.jpg",
      "kuvat/pyry/11-tyopiste.jpg",
      "kuvat/pyry/12-makuuhuone.jpg",
      "kuvat/pyry/13-sangyt-2.jpg",
      "kuvat/pyry/14-makuuhuone-tv.jpg",
      "kuvat/pyry/15-makuuhuone-2.jpg",
      "kuvat/pyry/16-kylpyhuone.jpg",
      "kuvat/pyry/17-kylpyhuone-2.jpg",
      "kuvat/pyry/18-sauna.jpg",
      "kuvat/pyry/19-eteinen-portaat.jpg",
      "kuvat/pyry/20-eteinen.jpg"
    ]
  },
  {
    id: "halla",
    name: "Halla",
    rating: { score: 4.98, count: 8 },  // Nettimökki, päivitetty 12/2026
    focus: 70,
    guests: "3 (+1)",
    size: "47",
    bedrooms: { fi: "Parvi + vuodesohva", en: "Loft + sofa bed" },
    short: {
      fi: "Kotoisa huoneisto kolmelle, lisäksi vuodesohva yhdelle. Kaikki kalusteet uudet.",
      en: "A homely apartment for three, plus a sofa bed for one more. All-new furniture."
    },
    desc: {
      fi: [
        "Halla on kokonaan remontoitu, kotoisa lomahuoneisto rauhallisessa taloyhtiössä Saariselän keskustassa. Kaikki kalusteet ovat uudet.",
        "Alakerrassa on keittiö-olohuone lasiovisella takalla, kylpyhuone ja oma sauna. Avoimella parvella on leveä 160 cm sänky ja 80 cm patja. Alakerran vuodesohvalle mahtuu tarvittaessa neljäs henkilö.",
        "Huoneisto sopii hyvin pariskunnalle tai pienelle perheelle. Ladut, ravintolat ja kauppa ovat kävelymatkan päässä."
      ],
      en: [
        "Halla is a fully renovated, homely holiday apartment in a quiet residential building in central Saariselkä. All the furniture is new.",
        "Downstairs there's a kitchen and living room with a glass-door fireplace, a bathroom and a private sauna. The open loft has a wide 160 cm bed and an 80 cm mattress, and a fourth guest can sleep on the sofa bed downstairs.",
        "It's a great fit for a couple or a small family. Ski tracks, restaurants and the grocery shop are all within walking distance."
      ]
    },
    layout: {
      fi: ["Alakerta: keittiö-olohuone, kylpyhuone ja WC, sauna", "Parvi: 160 cm sänky ja 80 cm patja", "Alakerta: vuodesohva lisähenkilölle"],
      en: ["Ground floor: kitchen & living room, bathroom & WC, sauna", "Loft: 160 cm bed and 80 cm mattress", "Ground floor: sofa bed for an extra guest"]
    },
    amenities: ["sauna", "fireplace", "heatpump", "dishwasher", "washer", "dryingcab", "wifi", "smarttv", "games", "skiwax", "sleds", "parking"],
    distances: [["trail", "200 m"], ["restaurant", "200 m"], ["bus", "150 m"], ["shop", "600 m"], ["ski", "1,7 km"], ["airport", "28 km"]],
    images: [
      "kuvat/halla/01-keittio.jpg",
      "kuvat/halla/02-sohva.jpg",
      "kuvat/halla/03-takka-olohuone.jpg",
      "kuvat/halla/04-olohuone-poyta.jpg",
      "kuvat/halla/05-parvi-takka.jpg",
      "kuvat/halla/06-parvi-keittio.jpg",
      "kuvat/halla/07-parvi-sanky.jpg",
      "kuvat/halla/08-parvi-sangyt.jpg",
      "kuvat/halla/09-wc.jpg",
      "kuvat/halla/10-sauna.jpg",
      "kuvat/halla/11-sauna-2.jpg",
      "kuvat/halla/12-suihku.jpg",
      "kuvat/halla/13-eteinen.jpg",
      "kuvat/halla/14-talvi-ilta.jpg",
      "kuvat/halla/15-olohuone-takkatuli.jpg"
    ]
  },
  {
    id: "taiga",
    name: "Taiga",
    rating: { score: 4.9, count: 20 },  // Nettimökki, päivitetty 12/2026
    focus: 90,
    guests: "1–6",
    size: "51",
    bedrooms: { fi: "2 makuuhuonetta + parvi", en: "2 bedrooms + loft" },
    short: {
      fi: "Tilava päätyhuoneisto kuudelle: kaksi makuuhuonetta, parvi ja kaksi WC:tä.",
      en: "A spacious end-unit for six: two bedrooms, a loft and two toilets."
    },
    desc: {
      fi: [
        "Taiga on tilava, kokonaan remontoitu rivitalon päätyhuoneisto Saariselän keskustassa. Kaikki kalusteet on uusittu, ja tilaa riittää isommallekin porukalle.",
        "Alakerrassa on keittiö-olohuone takkoineen, makuuhuone, WC, kylpyhuone ja oma sauna. Yläkerrassa on avoin parvi kahdella sängyllä, oleskelutila television ja PlayStationin kera, toinen makuuhuone sekä toinen WC. Parisängyt voi tarvittaessa erottaa yksittäisiksi.",
        "Latu alkaa vain noin 160 metrin päästä, ja kauppaan on noin 400 metriä. Bussipysäkki on talon päädyssä, ja auton voi pysäköidä aivan oven eteen."
      ],
      en: [
        "Taiga is a spacious, fully renovated end-unit in a row house in central Saariselkä. All the furniture has been replaced, and there's room for a larger group.",
        "Downstairs there's a kitchen and living room with a fireplace, a bedroom, a WC, a bathroom and a private sauna. Upstairs you'll find an open loft with two beds, a lounge with TV and PlayStation, a second bedroom and a second WC. The double beds can be split into singles.",
        "The ski track starts only about 160 metres away, and the shop is about 400 metres away. The bus stop is at the end of the building, and you can park right outside the door."
      ]
    },
    layout: {
      fi: ["Alakerta: keittiö-olohuone, makuuhuone, WC, kylpyhuone, sauna", "Yläkerta: avoin parvi (2 sänkyä), oleskelutila", "Yläkerta: makuuhuone ja toinen WC"],
      en: ["Ground floor: kitchen & living room, bedroom, WC, bathroom, sauna", "Upstairs: open loft (2 beds), lounge", "Upstairs: bedroom and second WC"]
    },
    amenities: ["sauna", "fireplace", "heatpump", "induction", "dishwasher", "washer", "dryingcab", "wifi", "smarttv", "console", "games", "twowc", "skiwax", "gate", "parking"],
    distances: [["trail", "160 m"], ["bus", "100 m"], ["shop", "400 m"], ["snowmobile", "400 m"], ["ski", "1,7 km"], ["airport", "28 km"]],
    images: [
      "kuvat/taiga/01-keittio.jpg",
      "kuvat/taiga/02-olohuone-ylhaalta.jpg",
      "kuvat/taiga/03-talvi-piha.jpg",
      "kuvat/taiga/04-eteinen.jpg",
      "kuvat/taiga/05-olohuone.jpg",
      "kuvat/taiga/06-makuuhuone-1.jpg",
      "kuvat/taiga/07-wc-alakerta.jpg",
      "kuvat/taiga/08-kylpyhuone.jpg",
      "kuvat/taiga/09-sauna.jpg",
      "kuvat/taiga/10-parvi.jpg",
      "kuvat/taiga/11-ylakerta-oleskelu.jpg",
      "kuvat/taiga/12-ylakerta-sohva.jpg",
      "kuvat/taiga/13-makuuhuone-2.jpg",
      "kuvat/taiga/14-wc-ylakerta.jpg",
      "kuvat/taiga/15-pohjapiirros.jpg",
      "kuvat/taiga/16-pelit.jpg",
      "kuvat/taiga/17-lautapelit.jpg",
      "kuvat/taiga/18-ulkokuva.jpg",
      "kuvat/taiga/19-varasto.jpg"
    ]
  }
];
