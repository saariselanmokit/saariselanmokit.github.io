{
const S = window.SITE, C = window.CABINS;

/* ---------- Käännökset / Translations ---------- */
const T = {
  fi: {
    nav_cabins: "Mökit", nav_location: "Saariselkä", nav_todo: "Tekemistä", nav_contact: "Yhteystiedot", nav_book: "Kysy vapaita aikoja", call: "Soita", menu: "Valikko",
    hero_title: "Tervetuloa lomalle Saariselälle",
    hero_sub: "Neljä viihtyisää lomahuoneistoa tunturikylän sydämessä – päivät tuntureilla, illat saunan ja takkatulen lämmössä.",
    hero_cta: "Valitse mökkisi",
    statement: "Saariselän keskustassa, mutta silti rauhassa – ladut, rinteet, ravintolat ja kylän palvelut aivan lähellä.",
    more: "Lue lisää", ask: "Kysy vapaita aikoja", guests: "hlö",
    loc_label: "Saariselkä", loc_title: "Kaikki kävelymatkan päässä",
    loc_lead: "Saariselkä on yksi Lapin suosituimmista matkailukeskuksista, Urho Kekkosen kansallispuiston kupeessa Inarissa. Huoneistoistamme ladut, ravintolat ja kauppa ovat kävelymatkan päässä, joten autoa ei välttämättä tarvita.",
    loc_map: "Avaa kartalla",
    apt_label: "Huoneistot", apt_title: "Oma sauna, takka ja rauha",
    apt_p1: "Kaikki neljä huoneistoa on remontoitu ja kalustettu uudelleen. Jokaisessa on oma sauna, tunnelmallinen takka polttopuineen, hyvin varusteltu keittiö, kuivauskaappi ulkoiluvaatteille ja ilmainen wifi.",
    apt_p2: "Huoneistot ovat samassa rauhallisessa taloyhtiössä, joten ne sopivat myös isommalle porukalle – yhteensä niihin mahtuu jopa 18 henkeä.",
    apt_btn: "Valitse mökki",
    hl_label: "Lähellä", hl_title: "Saariselän parhaat palat", hl_lead: "Lapin tunnetuimpia talvielämyksiä aivan huoneistojen lähellä.",
    h1_n: "1,3–2 km", h1_t: "Suomen pisin pulkkamäki", h1_d: "Mäki lähtee Kaunispään huipulta, jonne pääsee tuolihissillä tai autolla. Mäessä kisataan vuosittain jopa pulkkamäen MM-kisat.",
    h2_n: "6 hissiä", h2_t: "Laskettelu­rinteet", h2_d: "Rinteitä on kahdella tunturilla, Kaunispäällä ja Iisakkipäällä, ja ne sopivat kaikentasoisille. Pisin rinne on noin 1,8 km, ja osa rinteistä on valaistu.",
    h3_n: "~200 km", h3_t: "Huolletut ladut", h3_d: "Saariselän, Kiilopään ja Kakslauttasen ympärillä on yhteensä noin 200 km huollettuja latuja. Valaistu päälatu kulkee Kiilopäälle, ja ladut huolletaan usein lokakuun lopulta toukokuulle.",
    h4_n: "438 m", h4_t: "Kaunispään huippu", h4_d: "Saariselän tunnetuimman tunturin laelle pääsee kävellen, hiihtäen, autolla tai hissillä. Huipulta avautuvat laajat tunturimaisemat.",
    h5_n: "~10 km", h5_t: "Kiilopää ja kansallispuisto", h5_d: "Urho Kekkosen kansallispuisto alkaa aivan kylän vierestä. Kiilopäälle on keskustasta linnuntietä noin 10 km, ja sinne johtaa valaistu päälatu.",
    h6_n: "Syys–maalis", h6_t: "Revontulikausi", h6_d: "Revontulia voi nähdä syyskuusta maaliskuuhun. Parhaat näkymät ovat kylän valojen ulkopuolella, esimerkiksi tunturin laella.",
    do_label: "Tekemistä", do_title: "Saariselkä joka vuodenaikaan",
    do_lead: "Tunturit, kansallispuisto ja kylän palvelut tarjoavat tekemistä ympäri vuoden.",
    s1_t: "Talvi", s1_m: "Joulu–maaliskuu", s1_d: "Hiihtoa tunturiladuilla, laskettelua, huskyretkiä ja revontulia kaamoksen sinisessä valossa.",
    s2_t: "Kevät", s2_m: "Maalis–toukokuu", s2_d: "Aurinkoiset hanget ja pitkät valoisat päivät – monen mielestä Lapin parasta hiihtoaikaa.",
    s3_t: "Kesä", s3_m: "Kesä–elokuu", s3_d: "Yötön yö, vaellusta Urho Kekkosen kansallispuistossa, maastopyöräilyä ja tunturijärviä.",
    s4_t: "Ruska", s4_m: "Syyskuu", s4_d: "Tunturit hehkuvat punaisena ja kultaisena. Suosittua vaellusaikaa ja syksyn ensimmäiset revontulet.",
    arr_label: "Saapuminen", arr_title: "Helppo tulla",
    arr_p: "Lähin lentoasema on Ivalossa, vajaan puolen tunnin ajomatkan päässä. Lentokentältä pääset perille lentokenttäbussilla tai taksilla, ja bussipysäkki on aivan huoneistojen vieressä.",
    rev_label: "Arviot", rev_title: "Vieraiden arviot", rev_lead: "Vieraamme ovat arvioineet mökkimme Nettimökissä lähes täysin pistein.", rev_count: "{n} arviota", rev_src: "Lähde: Nettimökki-palvelun vierasarviot, tilanne {d}. Lainaukset ovat vieraiden itse kirjoittamia arvioita.", rev_cabin: "Vieraat sanovat", rev_more: "Lue lisää", rev_less: "Näytä vähemmän", qprev: "Edellinen arvio", qnext: "Seuraava arvio",
    clean: "Siisteys", condition: "Kunto", equipment: "Varustelu", location: "Sijainti", reliability: "Luotettavuus",
    trip_ivl: "Ivalon lentoasema", trip_ivalo: "Ivalon keskusta", trip_inari: "Inari", trip_rvn: "Rovaniemi",
    contact_label: "Yhteystiedot", contact_title: "Tiedustelut",
    contact_lead: "Kysy vapaita aikoja ja hintoja suoraan meiltä. Kerro toivomasi päivät ja mökit, niin tarkistamme tilanteen ja vastaamme yleensä vuorokauden sisällä. Varaus on voimassa vasta, kun olemme vahvistaneet sen.",
    email: "Sähköposti", phone: "Puhelin", host: "Yhteyshenkilö", host_d: "{name} vastaa varauksiin ja kysymyksiin henkilökohtaisesti – soita tai laita viestiä.",
    form_title: "Kysy vapaita aikoja", f_pet: "Lemmikki", f_pet_none: "Ei lemmikkiä", f_pet_dog: "Koira", f_pet_hint: "Koiran kanssa voit valita vain mökit, joissa lemmikki on sallittu.", f_nopet: "ei lemmikkejä", f_cabin: "Mökki", f_cabins_hint: "Valitse ensisijainen mökki. Voit lisätä muita mökkejä varavaihtoehdoiksi siltä varalta, että ensisijainen on varattu. Tarvitsetteko useamman mökin samaan aikaan? Kerro siitä viestissä.", m_first: "Ensisijainen", m_alt: "Varalla", f_any: "Mikä tahansa vapaa", f_from: "Saapuminen", f_to: "Lähtö", f_guests: "Henkilömäärä", f_name: "Nimi", f_msg: "Viesti (valinnainen)",
    f_send: "Lähetä tiedustelu", f_note: "Lomake avaa sähköpostiohjelmasi valmiiksi täytetyllä viestillä. Tämä on tiedustelu, ei vielä varaus.",
    f_note_direct: "Tämä on tiedustelu, ei vielä varaus. Tarkistamme vapaat ajat ja vahvistamme varauksen sähköpostitse. * = pakollinen",
    f_email: "Sähköposti", f_phone: "Puhelin (valinnainen)", f_sending: "Lähetetään…",
    ok_t: "Kiitos! Tiedustelusi on lähetetty", ok_d: "Tarkistamme vapaat ajat ja vastaamme osoitteeseen {email} yleensä vuorokauden sisällä.", ok_again: "Lähetä uusi tiedustelu",
    e_name: "Kirjoita nimesi.", e_email: "Tarkista sähköpostiosoite.", e_dates: "Lähtöpäivän pitää olla saapumispäivän jälkeen.", e_past: "Saapumispäivä on jo mennyt. Valitse tuleva päivä.",
    e_send: "Lähetys ei onnistunut. Voit lähettää pyynnön myös suoraan sähköpostilla alla olevalla viestillä.",
    f_fallback: "Jos sähköpostiohjelma ei auennut, kopioi viesti ja lähetä se osoitteeseen", f_copy: "Kopioi viesti", f_copied: "Kopioitu",
    m_subject: "Tiedustelu", m_hello: "Hei,\n\nhaluaisin tiedustella vapaita aikoja ja hintaa:", m_order: "toivejärjestyksessä", m_bye: "Ystävällisin terveisin",
    back: "Kaikki mökit", about: "Huoneistosta", layout: "Pohjaratkaisu", amen: "Varustelu", near: "Lähellä", others: "Muut mökkimme",
    photo_soon: "Kuva tulossa", full: "Näytä koko näytöllä", close: "Sulje", prev: "Edellinen kuva", next: "Seuraava kuva", smoke: "Savuton huoneisto", book_lead: "Kerro toivomasi päivät, niin tarkistamme vapaat ajat ja hinnan. Voit valita varalle myös toisen mökin.",
    rights: "Kaikki oikeudet pidätetään.", privacy: "Tietosuojaseloste", f_privacy: "Lomakkeella lähetettyjä tietoja käsitellään {link} mukaisesti.", f_privacy_link: "tietosuojaselosteen",
    trail: "Latu ja ulkoilureitit", restaurant: "Ravintola", shop: "Kauppa", spa: "Kylpylä", bus: "Bussipysäkki", ski: "Laskettelukeskus", airport: "Ivalon lentoasema", snowmobile: "Moottorikelkkareitit",
    a_sauna: "Oma sauna", a_pets: "Koira saa tulla mukaan", a_fireplace: "Takka ja polttopuut", a_heatpump: "Ilmalämpöpumppu", a_dishwasher: "Astianpesukone", a_washer: "Pyykinpesukone", a_dryingcab: "Kuivauskaappi",
    a_wifi: "Ilmainen wifi", a_smarttv: "Älytelevisio", a_console: "PlayStation", a_games: "Lautapelejä", a_skiwax: "Suksien voitelupaikka", a_sleds: "Pulkat",
    a_gate: "Porrasportti", a_parking: "Autopaikka ja lämmitystolppa", a_twowc: "Kaksi WC:tä", a_induction: "Induktioliesi",
    av_choose: "Valitse ensin mökki, niin näet sen vapaat ajat kalenterissa.", av_showing: "Kalenterissa: {c}", av_prev: "Edellinen kuukausi", av_next: "Seuraava kuukausi",
    av_free: "Vapaa", av_busy: "Varattu", av_sel: "Valittu", av_upd: "Kalenteri päivitetty {d}", av_stale: "Kalenteria ei ole päivitetty hetkeen, joten tiedot voivat olla vanhoja.",
    av_more: "Näytä lisää kuukausia", av_pick: "Valittu: {a} – {b} ({n} yötä)", av_go: "Siirry lomakkeelle", av_clear: "Tyhjennä", av_note: "Tiedot ovat suuntaa-antavia. Vapaana olo vahvistetaan aina tiedustelun yhteydessä.", av_pick_from: "Valitse ensin tulopäivä", av_pick_to: "Valitse nyt lähtöpäivä",
    av_taiga: "Taiga on esillä myös muissa varauskanavissa, joten sen kalenteri ei välttämättä näytä kaikkia varauksia."
  },
  en: {
    nav_cabins: "Cabins", nav_location: "Saariselkä", nav_todo: "Things to do", nav_contact: "Contact", nav_book: "Check availability", call: "Call", menu: "Menu",
    hero_title: "Welcome to your Lapland holiday",
    hero_sub: "Four cosy holiday apartments in the heart of a fell village – days out on the fells, evenings in the warmth of the sauna and the fireside.",
    hero_cta: "Choose your cabin",
    statement: "In the centre of Saariselkä, yet peaceful – ski tracks, slopes, restaurants and village services all close by.",
    more: "Read more", ask: "Check availability", guests: "guests",
    loc_label: "Saariselkä", loc_title: "Everything within walking distance",
    loc_lead: "Saariselkä is one of Lapland's most popular resorts, right next to Urho Kekkonen National Park in Inari. Ski tracks, restaurants and the grocery shop are all within walking distance of our apartments, so you won't necessarily need a car.",
    loc_map: "Open in maps",
    apt_label: "The apartments", apt_title: "Private sauna, fireplace and peace",
    apt_p1: "All four apartments have been renovated and refurnished. Each has its own sauna, a cosy fireplace with firewood, a well-equipped kitchen, a drying cabinet for outdoor gear and free Wi-Fi.",
    apt_p2: "The apartments are in the same quiet building, so they also suit larger groups – together they sleep up to 18 people.",
    apt_btn: "Choose a cabin",
    hl_label: "Nearby", hl_title: "The best of Saariselkä", hl_lead: "Some of Lapland's best-known winter experiences, right next to the apartments.",
    h1_n: "1.3–2 km", h1_t: "Finland's longest toboggan run", h1_d: "The run starts from the top of Kaunispää, which you can reach by chairlift or by car. It even hosts the annual Sledding World Championships.",
    h2_n: "6 lifts", h2_t: "Downhill skiing", h2_d: "The slopes on two fells, Kaunispää and Iisakkipää, suit all levels. The longest run is about 1.8 km, and some slopes are floodlit.",
    h3_n: "~200 km", h3_t: "Groomed ski tracks", h3_d: "Around Saariselkä, Kiilopää and Kakslauttanen there are roughly 200 km of groomed ski tracks. A floodlit main track runs to Kiilopää, and the tracks are often maintained from late October to May.",
    h4_n: "438 m", h4_t: "Kaunispää summit", h4_d: "Saariselkä's best-known fell can be climbed on foot or skis, or reached by car or lift. The top offers wide views over the fells.",
    h5_n: "~10 km", h5_t: "Kiilopää & the national park", h5_d: "Urho Kekkonen National Park begins right next to the village. Kiilopää is about 10 km away as the crow flies, with a floodlit main track leading there.",
    h6_n: "Sep–Mar", h6_t: "Northern Lights season", h6_d: "The Northern Lights can be seen from September to March. The best views are away from the village lights, for example on a fell top.",
    do_label: "Things to do", do_title: "Saariselkä in every season",
    do_lead: "The fells, the national park and the village's services offer something to do all year round.",
    s1_t: "Winter", s1_m: "December–March", s1_d: "Cross-country skiing on fell tracks, downhill skiing, husky rides and Northern Lights in the blue light of the polar night.",
    s2_t: "Spring", s2_m: "March–May", s2_d: "Sunny snow and long, bright days – many say it's the best skiing season in Lapland.",
    s3_t: "Summer", s3_m: "June–August", s3_d: "The midnight sun, hiking in Urho Kekkonen National Park, mountain biking and fell lakes.",
    s4_t: "Autumn colours", s4_m: "September", s4_d: "The fells glow red and gold. A favourite time for hiking, and the first Northern Lights of the season.",
    arr_label: "Getting here", arr_title: "Easy to reach",
    arr_p: "The nearest airport is Ivalo, under half an hour's drive away. From the airport you can take the airport bus or a taxi, and the bus stop is right next to the apartments.",
    rev_label: "Reviews", rev_title: "Guest reviews", rev_lead: "Our guests have rated our cabins almost perfectly on Nettimökki, a Finnish holiday rental site.", rev_count: "{n} reviews", rev_src: "Source: guest reviews on Nettimökki, as of {d}. Quotes are reviews written by the guests themselves.", rev_lang: "Quotes are shown in their original language (Finnish).", rev_cabin: "What guests say", rev_more: "Read more", rev_less: "Show less", qprev: "Previous review", qnext: "Next review",
    clean: "Cleanliness", condition: "Condition", equipment: "Equipment", location: "Location", reliability: "Reliability",
    trip_ivl: "Ivalo Airport", trip_ivalo: "Ivalo town", trip_inari: "Inari", trip_rvn: "Rovaniemi",
    contact_label: "Contact", contact_title: "Enquiries",
    contact_lead: "Ask us directly about availability and prices. Tell us your dates and preferred cabins, and we'll check and usually reply within a day. A booking is only valid once we have confirmed it.",
    email: "Email", phone: "Phone", host: "Your host", host_d: "{name} answers bookings and questions personally – call or send a message.",
    form_title: "Check availability", f_pet: "Pet", f_pet_none: "No pet", f_pet_dog: "Dog", f_pet_hint: "With a dog you can only choose cabins where pets are allowed.", f_nopet: "no pets", f_cabin: "Cabin", f_cabins_hint: "Choose your preferred cabin. You can add others as backups in case your first choice is booked. Need several cabins at the same time? Tell us in the message.", m_first: "Preferred", m_alt: "Backup", f_any: "Any available", f_from: "Arrival", f_to: "Departure", f_guests: "Guests", f_name: "Name", f_msg: "Message (optional)",
    f_send: "Send enquiry", f_note: "The form opens your email app with a ready-made message. This is an enquiry, not yet a booking.",
    f_note_direct: "This is an enquiry, not yet a booking. We'll check availability and confirm any booking by email. * = required",
    f_email: "Email", f_phone: "Phone (optional)", f_sending: "Sending…",
    ok_t: "Thank you! Your enquiry has been sent", ok_d: "We'll check availability and reply to {email}, usually within a day.", ok_again: "Send another enquiry",
    e_name: "Please enter your name.", e_email: "Please check your email address.", e_dates: "Departure must be after arrival.", e_past: "The arrival date has already passed. Please choose a future date.",
    e_send: "Sending failed. You can also email your request using the message below.",
    f_fallback: "If your email app didn't open, copy the message and send it to", f_copy: "Copy message", f_copied: "Copied",
    m_subject: "Enquiry", m_hello: "Hello,\n\nI'd like to ask about availability and price:", m_order: "in order of preference", m_bye: "Kind regards",
    back: "All cabins", about: "About the apartment", layout: "Layout", amen: "Amenities", near: "Nearby", others: "Our other cabins",
    photo_soon: "Photo coming soon", full: "View fullscreen", close: "Close", prev: "Previous photo", next: "Next photo", smoke: "Non-smoking apartment", book_lead: "Tell us your dates and we'll check availability and price. You can also pick a second cabin as a backup.",
    rights: "All rights reserved.", privacy: "Privacy policy", f_privacy: "Information sent with this form is handled in accordance with our {link}.", f_privacy_link: "privacy policy",
    trail: "Ski tracks & trails", restaurant: "Restaurant", shop: "Grocery shop", spa: "Spa", bus: "Bus stop", ski: "Ski resort", airport: "Ivalo Airport", snowmobile: "Snowmobile routes",
    a_sauna: "Private sauna", a_pets: "Dogs welcome", a_fireplace: "Fireplace & firewood", a_heatpump: "Air-source heat pump", a_dishwasher: "Dishwasher", a_washer: "Washing machine", a_dryingcab: "Drying cabinet",
    a_wifi: "Free Wi-Fi", a_smarttv: "Smart TV", a_console: "PlayStation", a_games: "Board games", a_skiwax: "Ski waxing station", a_sleds: "Sleds",
    a_gate: "Stair gate", a_parking: "Parking & car heater post", a_twowc: "Two toilets", a_induction: "Induction hob",
    av_choose: "Choose a cabin first to see its available dates.", av_showing: "Showing: {c}", av_prev: "Previous month", av_next: "Next month",
    av_free: "Available", av_busy: "Booked", av_sel: "Selected", av_upd: "Calendar updated {d}", av_stale: "The calendar has not been updated recently, so the information may be out of date.",
    av_more: "Show more months", av_pick: "Selected: {a} – {b} ({n} nights)", av_go: "Go to the form", av_clear: "Clear", av_note: "Information is indicative. Availability is always confirmed when you send an enquiry.", av_pick_from: "Pick an arrival date first", av_pick_to: "Now pick a departure date",
    av_taiga: "Taiga is also listed on other booking channels, so its calendar may not show every booking."
  }
};
const TRIPS = [["trip_ivl", "28 km", "~25 min"], ["trip_ivalo", "~30 km", "~25 min"], ["trip_inari", "~70 km", "~1 h"], ["trip_rvn", "~260 km", "~3 h"]];

let lang = "";
try { lang = new URLSearchParams(location.search).get("lang") || localStorage.getItem("lang") || ""; } catch (e) {}
if (!T[lang]) lang = (navigator.language || "fi").toLowerCase().startsWith("fi") ? "fi" : "en";
const t = k => T[lang][k] ?? T.fi[k] ?? k;
const L = o => (o && typeof o === "object" && !Array.isArray(o)) ? (o[lang] ?? o.fi) : o;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const page = document.body.dataset.page;
const home = page === "home";
const brand = () => L(S.name);
const num = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('.', lang === 'fi' ? ',' : '.');
const rateTag = c => c.rating ? `<span class="rate" title="Nettimökki"><b>★</b> ${num(c.rating.score)} <small>(${c.rating.count})</small></span>` : "";
const tel = p => { const d = String(p).replace(/[^\d+]/g, ""); return d.startsWith("0") ? "+358" + d.slice(1) : d; };
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Ikonit ---------- */
const I = {
  pets: '<circle cx="6" cy="10" r="1.8"/><circle cx="10" cy="6" r="1.8"/><circle cx="14.5" cy="6" r="1.8"/><circle cx="18.5" cy="10" r="1.8"/><path d="M12.3 11c-3 0-5.5 3.2-5.5 5.6 0 1.6 1.2 2.4 2.6 2.4 1 0 1.8-.5 2.9-.5s1.9.5 2.9.5c1.4 0 2.6-.8 2.6-2.4 0-2.4-2.5-5.6-5.5-5.6z"/>',
  sauna: '<path d="M8 3.5c-1 1.5 1 2.5 0 4M12 3.5c-1 1.5 1 2.5 0 4M16 3.5c-1 1.5 1 2.5 0 4"/><path d="M3 12h18v3H3zM5 15v5M19 15v5"/>',
  fireplace: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 1 1 1.5 2 1.5 3C12 8 12 5 12 3z"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r=".8"/>',
  dishwasher: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 7.5h16M8 13h8M8 16.5h8"/>',
  washer: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 7.5h16"/><circle cx="12" cy="14" r="4"/>',
  dryingcab: '<rect x="6" y="3" width="12" height="18" rx="1.5"/><path d="M9 7v10M12 7v10M15 7v10"/>',
  heatpump: '<rect x="3" y="5" width="18" height="9" rx="2"/><path d="M6 11h12M7 18.5c1-1 2 1 3 0M14 18.5c1-1 2 1 3 0"/>',
  smarttv: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  console: '<path d="M7 8h10a4 4 0 0 1 4 4l.5 4a2.5 2.5 0 0 1-4.5 1.5L15 15H9l-2 2.5A2.5 2.5 0 0 1 2.5 16L3 12a4 4 0 0 1 4-4z"/><path d="M7 10.5v3M5.5 12h3"/><circle cx="16" cy="12" r=".8"/>',
  games: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r=".9"/><circle cx="15" cy="15" r=".9"/><circle cx="15" cy="9" r=".9"/><circle cx="9" cy="15" r=".9"/>',
  skiwax: '<path d="M4 18 18 4M7.5 21 21 7.5"/><path d="M15 3l3 1M18.5 6.5l1.5 3"/>',
  sleds: '<path d="M3 15h15a3 3 0 0 0 3-3M6 10h11M8 10v5M15 10v5"/>',
  gate: '<path d="M4 4v16M20 4v16M4 8h16M4 16h16M8 8v8M12 8v8M16 8v8"/>',
  parking: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10 17V7h3a3 3 0 0 1 0 6h-3"/>',
  twowc: '<path d="M5 4h14v6a7 7 0 0 1-14 0zM9 17l-1 4h8l-1-4"/>',
  induction: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="12" r="3"/><circle cx="16" cy="12" r="2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
  bed: '<path d="M3 19V6M3 15h18v4M21 15v-2a3 3 0 0 0-3-3h-8v5"/><circle cx="6.5" cy="12" r="1.5"/>',
  area: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 10h6V4"/>',
  smoke: '<path d="M3 15h13v3H3zM19 15v3M3 3l18 18"/>',
  expand: '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>', close: '<path d="M6 6l12 12M18 6 6 18"/>',
  left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n] || ""}</svg>`;
const logo = '<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><path d="M2 26 12 13l5 6 4-4 9 11z" fill="currentColor"/><path d="M4 9c7-5 17-5 24 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity=".6"/></svg>';

const ph = (c, src = "media/hero.jpg") => `<div class="ph"><img src="${src}" alt="" loading="lazy" style="object-position:${+(c && c.focus) || 50}% 60%"><span>${t("photo_soon")}</span></div>`;
const photo = (src, alt) => `<div class="sbg" style="background-image:url('${esc(src)}')"></div><img class="fit" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
const img = (c, i = 0) => c.images && c.images[i] ? `<img src="${esc(c.images[i])}" alt="${esc(c.name)}" loading="lazy">` : ph(c);

/* ---------- Kuvakaruselli ---------- */
function slider(el, slides, label, onChange) {
  const many = slides.length > 8;
  el.innerHTML = `<div class="gal"><div class="gal-track" tabindex="0" aria-label="${esc(label)}">${slides.map(s => `<div class="slide">${s}</div>`).join("")}</div>
    ${slides.length > 1 ? `<button class="gal-btn prev" type="button" aria-label="${t("prev")}">${ic("left")}</button><button class="gal-btn next" type="button" aria-label="${t("next")}">${ic("right")}</button>
    ${many ? "" : `<div class="dots">${slides.map((_, i) => `<span${i ? "" : ' class="on"'}></span>`).join("")}</div>`}` : ""}</div>`;
  if (slides.length < 2) return () => {};
  const tr = el.querySelector(".gal-track"), dots = [...el.querySelectorAll(".dots span")];
  const idx = () => Math.round(tr.scrollLeft / tr.clientWidth);
  const goTo = i => tr.scrollTo({ left: ((i + slides.length) % slides.length) * tr.clientWidth, behavior: reduce ? "auto" : "smooth" });
  el.querySelector(".prev").onclick = () => goTo(idx() - 1);
  el.querySelector(".next").onclick = () => goTo(idx() + 1);
  tr.addEventListener("keydown", e => { if (e.key === "ArrowLeft") goTo(idx() - 1); if (e.key === "ArrowRight") goTo(idx() + 1); });
  let last = 0;
  tr.addEventListener("scroll", () => { const i = idx(); if (i === last) return; last = i; dots.forEach((d, j) => d.classList.toggle("on", i === j)); const cnt = el.querySelector(".gal-count"); if (cnt) cnt.textContent = `${i + 1} / ${slides.length}`; if (onChange) onChange(i); }, { passive: true });
  return goTo;
}

/* ---------- Ylä- ja alapalkki ---------- */
function header() {
  const p = home ? "" : "index.html";
  return `<header class="top${home ? "" : " solid"}" id="top">
  <div class="top-in">
    <a class="brand" href="index.html">${logo}<span>${esc(brand())}</span></a>
    <nav class="nav" id="nav" aria-label="${t("menu")}">
      <a href="${p}#valitse">${t("nav_cabins")}</a>
      <a href="${p}#sijainti">${t("nav_location")}</a>
      <a href="${p}#tekemista">${t("nav_todo")}</a>
      <a href="${p}#yhteys">${t("nav_contact")}</a>
      <a class="btn accent sm" href="${p}#yhteys">${t("nav_book")}</a>
    </nav>
    <div class="lang" role="group" aria-label="Kieli / Language">
      <button type="button" data-l="fi" aria-pressed="${lang === "fi"}" title="Suomeksi">FI</button><span>/</span><button type="button" data-l="en" aria-pressed="${lang === "en"}" title="In English">EN</button>
    </div>
    <button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="${t("menu")}"><span></span><span></span><span></span></button>
  </div></header>`;
}
function footer() {
  const p = home ? "" : "index.html";
  return `<footer class="foot"><div class="wrap foot-in">
    <div><a class="brand" href="index.html">${logo}<span>${esc(brand())}</span></a><p>${esc(S.location)}</p></div>
    <nav class="foot-nav">${C.map(c => `<a href="${esc(c.id)}.html">${esc(c.name)}</a>`).join("")}<a href="${p}#yhteys">${t("nav_contact")}</a><a href="tietosuoja.html">${t("privacy")}</a></nav>
    <div class="foot-c"><span>${esc(S.contactName)}</span><a href="mailto:${esc(S.email)}">${ic("mail")}${esc(S.email)}</a><a href="tel:${esc(tel(S.phone))}">${ic("phone")}${esc(S.phone)}</a></div>
    <p class="small">© ${new Date().getFullYear()} ${esc(brand())}. ${t("rights")}</p>
  </div></footer>`;
}

/* ---------- Varauslomake ----------
   Jos data.js:ssä on web3formsKey, pyyntö lähetetään suoraan sähköpostiin sivun kautta.
   Ilman avainta lomake avaa asiakkaan sähköpostiohjelman valmiilla viestillä. */
const keyFor = id => { const c = C.find(x => x.id === id); return (c && c.web3formsKey) || S.web3formsKey || ""; };
const mailFor = id => { const c = C.find(x => x.id === id); return (c && c.email) || S.email; };
const direct = () => !!(S.web3formsKey || C.some(c => c.web3formsKey));
function form(sel) {
  return `<form class="bform" novalidate data-sel="${esc(sel || "")}">
    <label class="petsel">${t("f_pet")}<select name="pet"><option value="">${t("f_pet_none")}</option><option value="dog">${t("f_pet_dog")}</option></select></label>
    <fieldset class="chips-f"><legend>${t("f_cabin")}</legend>
      <div class="chips">${C.map(c => `<label class="chip" data-pets="${c.pets ? 1 : 0}"><input type="checkbox" name="cabins" value="${esc(c.id)}"><span class="no"></span>${esc(c.name)} <small>${esc(c.guests)} ${t("guests")}</small><em class="nopet">${t("f_nopet")}</em></label>`).join("")}</div>
      <p class="small pet-note" hidden>${t("f_pet_hint")}</p>
      <p class="pick-sum" aria-live="polite"></p>
      <p class="small">${t("f_cabins_hint")}</p>
    </fieldset>
    <div class="avcal" hidden></div>
    <div class="row2"><label>${t("f_from")}<input type="date" name="from"></label><label>${t("f_to")}<input type="date" name="to"></label></div>
    <div class="row2"><label>${t("f_guests")}<select name="guests">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18].map(n => `<option${n === 2 ? " selected" : ""}>${n}</option>`).join("")}</select></label><label>${t("f_name")} *<input name="name" autocomplete="name" required></label></div>
    <div class="row2"><label>${t("f_email")} *<input type="email" name="email" autocomplete="email" required></label><label>${t("f_phone")}<input type="tel" name="phone" autocomplete="tel"></label></div>
    <label>${t("f_msg")}<textarea name="msg" rows="3"></textarea></label>
    <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="ferr" role="alert" hidden></p>
    <button class="btn accent wide" type="submit">${t("f_send")}</button>
    <p class="small">${direct() ? t("f_note_direct") : t("f_note")}</p>
    <p class="small">${t("f_privacy").replace("{link}", `<a href="tietosuoja.html">${t("f_privacy_link")}</a>`)}</p>
    <div class="fallback" hidden><p>${t("f_fallback")} <b class="fbmail">${esc(mailFor(sel))}</b></p><pre></pre><button type="button" class="btn ghost copy">${t("f_copy")}</button></div>
  </form>`;
}
const fmtDate = v => { if (!v) return "–"; const [y, m, d] = v.split("-"); return lang === "fi" ? `${+d}.${+m}.${y}` : `${d}/${m}/${y}`; };
function bindForms() {
  document.querySelectorAll(".bform").forEach(f => {
    const err = f.querySelector(".ferr"), btn = f.querySelector("button[type=submit]");
    f._order = [];
    const dog = () => f.elements.pet && f.elements.pet.value === "dog";
    const allowed = id => !dog() || !!(C.find(c => c.id === id) || {}).pets;
    const paint = () => { f._order = f._order.filter(allowed);
      f.querySelectorAll(".chip").forEach(ch => { const off = dog() && ch.dataset.pets !== "1"; ch.classList.toggle("nopets", off); ch.querySelector("input").disabled = off; });
      const pn = f.querySelector(".pet-note"); if (pn) pn.hidden = !dog();
      f.querySelectorAll(".chip").forEach(ch => { const inp = ch.querySelector("input"), i = f._order.indexOf(inp.value); ch.classList.toggle("on", i > -1); ch.querySelector(".no").textContent = i > -1 ? i + 1 : ""; inp.checked = i > -1; });
      const names = f._order.map(id => (C.find(c => c.id === id) || {}).name).filter(Boolean), sum = f.querySelector(".pick-sum");
      sum.innerHTML = names.length ? `<b>${t("m_first")}:</b> ${esc(names[0])}${names.length > 1 ? ` <span>·</span> <b>${t("m_alt")}:</b> ${esc(names.slice(1).join(", "))}` : ""}` : "";
      sum.hidden = !names.length;
      if (f._cal) f._cal();
    };
    f._pick = id => { if (!allowed(id)) f.elements.pet.value = ""; if (!f._order.includes(id)) f._order.push(id); paint(); };
    f.elements.pet.addEventListener("change", paint);
    f.querySelectorAll(".chip input").forEach(inp => inp.addEventListener("change", () => { const v = inp.value; f._order = inp.checked ? [...f._order.filter(x => x !== v), v] : f._order.filter(x => x !== v); paint(); }));
    if (f.dataset.sel) f._pick(f.dataset.sel);
    formCal(f);
    const showErr = (msg, field) => { err.textContent = msg; err.hidden = false; if (field) f.elements[field].focus(); };
    f.addEventListener("input", () => { err.hidden = true; });
    const iso = x => new Date(x.getTime() - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), today = iso(new Date());
    f.elements.from.min = today; f.elements.to.min = today;
    f.elements.from.addEventListener("change", () => { if (f.elements.from.value) { const n = new Date(f.elements.from.value); n.setDate(n.getDate() + 1); f.elements.to.min = iso(n); } });
    f.addEventListener("submit", e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      if (d.botcheck) return;
      if (!d.name.trim()) return showErr(t("e_name"), "name");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) return showErr(t("e_email"), "email");
      if (d.from && d.from < today) return showErr(t("e_past"), "from");
      if (d.from && d.to && d.to <= d.from) return showErr(t("e_dates"), "to");
      const picked = f._order.map(id => C.find(c => c.id === id)).filter(Boolean);
      d.cabin = picked.length ? picked[0].id : "";
      const cabName = picked.length ? picked.map(c => c.name).join(", ") : t("f_any");
      const cabList = picked.length > 1 ? `${t("m_first")}: ${picked[0].name} | ${t("m_alt")}: ${picked.slice(1).map(c => c.name).join(", ")}` : cabName;
      const subject = `${t("m_subject")}: ${picked.length ? picked[0].name + (picked.length > 1 ? ` (${t("m_alt").toLowerCase()} ${picked.slice(1).map(c => c.name).join(", ")})` : "") : t("f_any")} ${fmtDate(d.from)} – ${fmtDate(d.to)}`;
      const body = `${t("m_hello")}\n\n${t("f_cabin")}: ${cabList}\n${t("f_from")}: ${fmtDate(d.from)}\n${t("f_to")}: ${fmtDate(d.to)}\n${t("f_guests")}: ${d.guests}\n${t("f_pet")}: ${d.pet ? t("f_pet_dog") : t("f_pet_none")}\n${t("f_email")}: ${d.email}\n${d.phone ? (lang === "fi" ? "Puhelin" : "Phone") + ": " + d.phone + "\n" : ""}${d.msg ? "\n" + d.msg + "\n" : ""}\n${t("m_bye")},\n${d.name}`;
      const fallback = () => {
        const fb = f.querySelector(".fallback");
        fb.querySelector(".fbmail").textContent = mailFor(d.cabin);
        fb.querySelector("pre").textContent = `${subject}\n\n${body}`;
        fb.hidden = false;
      };
      const key = keyFor(d.cabin);
      if (!key) {
        fallback();
        try { location.href = `mailto:${mailFor(d.cabin)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; } catch (x) {}
        return;
      }
      btn.disabled = true; btn.textContent = t("f_sending");
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key, subject, from_name: brand(),
          name: d.name, email: d.email, [lang === "fi" ? "Puhelin" : "Phone"]: d.phone || "–",
          [t("f_cabin")]: cabList, [t("f_from")]: fmtDate(d.from), [t("f_to")]: fmtDate(d.to),
          [t("f_guests")]: d.guests, [t("f_pet")]: d.pet ? t("f_pet_dog") : t("f_pet_none"), [lang === "fi" ? "Viesti" : "Message"]: d.msg || "–", [lang === "fi" ? "Kieli" : "Language"]: lang.toUpperCase()
        })
      }).then(r => r.json()).then(j => {
        if (!j.success) throw new Error(j.message || "error");
        const ok = document.createElement("div");
        ok.className = "fok"; ok.setAttribute("role", "status");
        ok.innerHTML = `<h3>${t("ok_t")}</h3><p></p><button type="button" class="btn ghost">${t("ok_again")}</button>`;
        ok.querySelector("p").textContent = t("ok_d").replace("{email}", d.email);
        ok.querySelector("button").onclick = () => { ok.remove(); f.reset(); f._order = []; paint(); f.hidden = false; btn.disabled = false; btn.textContent = t("f_send"); };
        f.hidden = true; f.after(ok);
      }).catch(() => {
        btn.disabled = false; btn.textContent = t("f_send");
        showErr(t("e_send")); fallback();
      });
    });
    f.querySelector(".copy").addEventListener("click", async ev => {
      try { await navigator.clipboard.writeText(f.querySelector("pre").textContent); ev.target.textContent = t("f_copied"); } catch (x) {}
    });
  });
}
/* "Kysy vapaita aikoja" -napit valitsevat mökin lomakkeelle */
document.addEventListener("click", e => {
  const a = e.target.closest("[data-ask]"); if (!a) return;
  const f = document.querySelector("#form .bform"); if (f && f._pick) f._pick(a.dataset.ask);
});

/* ---------- Etusivu ---------- */
function card(c, i) {
  return `<article class="card rv" style="--d:${i * 90}ms">
    <a class="card-img" href="${esc(c.id)}.html" tabindex="-1" aria-hidden="true">${img(c)}</a>
    <div class="card-body">
      <h3><a href="${esc(c.id)}.html">${esc(c.name)}</a></h3>
      <p class="meta">${esc(c.guests)} ${t("guests")} · ${esc(L(c.bedrooms))} · <span style="white-space:nowrap">${esc(c.size)} m²</span></p>
      ${rateTag(c)}
      <p>${esc(L(c.short))}</p>
      <div class="card-btns">
        <a class="btn sm" href="${home ? "" : "index.html"}#yhteys" data-ask="${esc(c.id)}">${t("ask")}</a>
        <a class="btn ghost sm" href="${esc(c.id)}.html">${t("more")}</a>
      </div>
    </div></article>`;
}
function renderHome() {
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.getElementById("cards").innerHTML = C.map(card).join("");
  document.getElementById("dist").innerHTML = S.distances.map(([k, v]) => `<li><span>${t(k)}</span><b>${esc(v)}</b></li>`).join("");
  document.getElementById("map").href = S.mapUrl;
  slider(document.getElementById("areaSlider"), S.areaImages.map(s => `<img src="${esc(s)}" alt="Saariselkä" loading="lazy">`), "Saariselkä");
  const aptImgs = (S.aptImages && S.aptImages.length ? S.aptImages.map(s => photo(s, t("apt_label"))) : C.flatMap(c => c.images.slice(0, 2).map(s => photo(s, c.name))));
  slider(document.getElementById("aptSlider"), aptImgs.length ? aptImgs : C.map(c => ph(c, "media/maisema3.jpg")), t("apt_label"));
  document.getElementById("seasons").innerHTML = [1, 2, 3, 4].map(n => `<div class="season rv" style="--d:${(n - 1) * 90}ms"><span class="season-m">${t("s" + n + "_m")}</span><h3>${t("s" + n + "_t")}</h3><p>${t("s" + n + "_d")}</p></div>`).join("");
  document.getElementById("highlights").innerHTML = [1, 2, 3, 4, 5, 6].map(n => `<div class="fact rv" style="--d:${((n - 1) % 3) * 90}ms"><h3>${t("h" + n + "_t")}</h3><span class="fact-n">${t("h" + n + "_n")}</span><p>${t("h" + n + "_d")}</p></div>`).join("");
  const rv = S.reviews, rated = C.filter(c => c.rating);
  const revEl = document.getElementById("reviews");
  if (rv && rated.length) {
    const n = rated.reduce((s, c) => s + c.rating.count, 0);
    const avg = rated.reduce((s, c) => s + c.rating.score * c.rating.count, 0) / n;
    revEl.innerHTML = `
      <div class="rev-head">
        <span class="label">${t("rev_label")}</span>
        <h2>${t("rev_title")}</h2>
        <p class="lead">${t("rev_lead")}</p>
      </div>
      <div class="rev-grid">
        <div class="rev-main">
        <div class="rev-score"><span class="rev-num"><span class="rev-big">${num(avg)}</span><span class="rev-of">/ 5</span></span>
          <span class="rev-stars" aria-hidden="true">★★★★★</span><span class="rev-n">${t("rev_count").replace("{n}", n)}</span></div>
          <ul class="rev-cabins">${rated.map(c => `<li><a href="${esc(c.id)}.html">${esc(c.name)}</a><span><b>★</b> ${num(c.rating.score)} <small>(${c.rating.count})</small></span></li>`).join("")}</ul>
        </div>
        <ul class="rev-cats">${rv.categories.map(([k, v]) => `<li><span>${t(k)}</span><span class="bar"><i style="width:${(v / 5) * 100}%"></i></span><b>${num(v)}</b></li>`).join("")}</ul>
      </div>
      ${rv.quotes && rv.quotes.length ? `<div class="qwrap rv"><div class="quotes qscroll" tabindex="0" aria-label="${t("rev_title")}">${rv.quotes.map(q => `<figure class="quote"><blockquote>”${esc(q.text)}”</blockquote><figcaption>${esc(q.name)}${q.date ? `, ${esc(L(q.date))}` : ""}${q.cabin ? ` · ${esc((C.find(c => c.id === q.cabin) || {}).name || "")}` : ""}</figcaption></figure>`).join("")}</div><div class="qnav"><button type="button" class="qb" data-d="-1" aria-label="${t("qprev")}">‹</button><button type="button" class="qb" data-d="1" aria-label="${t("qnext")}">›</button></div></div>` : ""}
      <p class="small rev-src">${t("rev_src").replace("{d}", esc(L(rv.updated)))}${lang === "en" ? " " + t("rev_lang") : ""}</p>`;
  } else revEl.closest("section").hidden = true;
  document.getElementById("trips").innerHTML = TRIPS.map(([k, km, tm]) => `<li><span>${t(k)}</span><b>${km}</b><em>${tm}</em></li>`).join("");
  document.getElementById("cinfo").innerHTML = `
    <div class="cbox host">${ic("users")}<span><small>${t("host")}</small>${esc(S.contactName)}<em>${esc(t("host_d").replace("{name}", String(S.contactName).split(" ")[0]))}</em></span></div>
    <a class="cbox" href="mailto:${esc(S.email)}">${ic("mail")}<span><small>${t("email")}</small>${esc(S.email)}</span></a>
    <a class="cbox" href="tel:${esc(tel(S.phone))}">${ic("phone")}<span><small>${t("phone")}</small>${esc(S.phone)}</span></a>`;
  document.getElementById("form").innerHTML = `<h3>${t("form_title")}</h3>${form("")}`;
  document.title = `${brand()} – ${lang === "fi" ? "Lomahuoneistot Saariselällä" : "Holiday apartments in Saariselkä"}`;
}

/* ---------- Koko näytön kuvakatselu ---------- */
function lightbox(list, start, onClose) {
  let i = start, x0 = null;
  const el = document.createElement("div");
  el.className = "lb"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
  el.innerHTML = `<div class="lb-top"><span class="lb-count"></span><button type="button" class="lb-x" aria-label="${t("close")}">${ic("close")}</button></div>
    <img class="lb-img" alt="">
    ${list.length > 1 ? `<button type="button" class="lb-btn prev" aria-label="${t("prev")}">${ic("left")}</button><button type="button" class="lb-btn next" aria-label="${t("next")}">${ic("right")}</button>` : ""}`;
  const img = el.querySelector(".lb-img"), cnt = el.querySelector(".lb-count");
  img.onload = () => img.classList.add("in");
  const show = n => { i = (n + list.length) % list.length; img.classList.remove("in"); img.src = list[i]; cnt.textContent = `${i + 1} / ${list.length}`; };
  const key = e => { if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); };
  let closed = false;
  const onPop = () => close(true);
  const close = fromBack => {
    if (closed) return; closed = true;
    removeEventListener("popstate", onPop);
    if (!fromBack && history.state && history.state.lb) history.back();
    el.classList.remove("open"); document.removeEventListener("keydown", key);
    document.documentElement.classList.remove("noscroll");
    setTimeout(() => el.remove(), 300); if (onClose) onClose(i);
  };
  el.querySelector(".lb-x").onclick = () => close();
  if (list.length > 1) { el.querySelector(".lb-btn.prev").onclick = () => show(i - 1); el.querySelector(".lb-btn.next").onclick = () => show(i + 1); }
  el.addEventListener("click", e => { if (e.target === el) close(); });
  el.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  el.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
  try { history.pushState({ lb: 1 }, ""); addEventListener("popstate", onPop); } catch (x) {}
  document.body.appendChild(el); show(i);
  document.documentElement.classList.add("noscroll");
  requestAnimationFrame(() => el.classList.add("open"));
  document.addEventListener("keydown", key);
  el.querySelector(".lb-x").focus();
}


/* ---------- Tietosuojaseloste ---------- */
const PRIVACY = {
  fi: {
    title: "Tietosuojaseloste", updated: "Päivitetty 23.12.2026",
    lead: "Tässä selosteessa kerrotaan, miten käsittelemme henkilötietoja, joita saamme tiedusteluista ja varauksista. Seloste on laadittu EU:n yleisen tietosuoja-asetuksen (GDPR) mukaisesti.",
    s: [
      ["Rekisterinpitäjä", "{name}<br>Sähköposti: {email}<br>Puhelin: {phone}<br>Tietosuojaa koskevat kysymykset voit lähettää samaan osoitteeseen."],
      ["Mitä tietoja käsittelemme", "Tiedot, jotka annat itse tiedustelulomakkeella, sähköpostissa tai puhelimessa: nimi, sähköpostiosoite, puhelinnumero (vapaaehtoinen), toivotut päivät, henkilömäärä, toivotut mökit ja viestisi sisältö. Varauksen yhteydessä lisäksi varauksen ja maksun hoitamiseen tarvittavat tiedot."],
      ["Mihin tietoja käytetään", "Tietoja käytetään vain tiedusteluihisi vastaamiseen sekä varausten sopimiseen ja hoitamiseen. Emme käytä tietoja markkinointiin emmekä myy tai luovuta niitä muille."],
      ["Käsittelyn peruste", "Käsittely perustuu toimenpiteisiin, jotka tehdään pyynnöstäsi ennen sopimuksen tekemistä sekä sopimuksen täyttämiseen (GDPR 6 artikla 1 b). Varauksiin liittyviä tietoja säilytetään myös lakisääteisten velvoitteiden, kuten verotuksen, vuoksi (6 artikla 1 c)."],
      ["Palvelut, joita käytämme", "<b>Web3Forms</b> (Web3Creative, Intia) välittää tiedustelulomakkeen tiedot sähköpostiimme. <b>Gmail</b> (Google) on sähköpostipalvelumme, jossa tiedustelut säilytetään. Sivusto toimii <b>GitHub Pages</b> -palvelussa (GitHub, Yhdysvallat), jonka palvelimet kirjaavat teknisiä tietoja, kuten IP-osoitteen. Osa näistä palveluista käsittelee tietoja EU:n ja ETA-alueen ulkopuolella. Palveluntarjoajat käyttävät siirroissa EU:n hyväksymiä suojakeinoja, kuten vakiosopimuslausekkeita."],
      ["Säilytysaika", "Tiedustelut, joista ei synny varausta, poistetaan viimeistään 12 kuukauden kuluttua. Varauksiin liittyvät tiedot säilytetään niin kauan kuin verotus ja kirjanpito edellyttävät."],
      ["Evästeet", "Sivusto ei käytä evästeitä eikä kävijäseurantaa. Selaimeesi tallennetaan vain valitsemasi kieli ja sivun vierityskohta, jotta sivu toimii sujuvasti."],
      ["Sinun oikeutesi", "Sinulla on oikeus tarkastaa sinusta tallennetut tiedot sekä pyytää niiden oikaisua tai poistamista, rajoittaa niiden käsittelyä ja vastustaa käsittelyä. Ota yhteyttä rekisterinpitäjään. Jos katsot, että tietojasi käsitellään lainvastaisesti, voit tehdä valituksen tietosuojavaltuutetun toimistolle (tietosuoja.fi)."]
    ]
  },
  en: {
    title: "Privacy policy", updated: "Updated 23 December 2026",
    lead: "This policy explains how we handle the personal data we receive through enquiries and bookings. It has been prepared in accordance with the EU General Data Protection Regulation (GDPR).",
    s: [
      ["Data controller", "{name}<br>Email: {email}<br>Phone: {phone}<br>You can send any questions about privacy to the same address."],
      ["What data we process", "The information you give us yourself through the enquiry form, by email or by phone: name, email address, phone number (optional), preferred dates, number of guests, preferred cabins and the content of your message. For bookings, also the details needed to handle the booking and payment."],
      ["What we use it for", "We use the data only to answer your enquiries and to arrange and manage bookings. We do not use it for marketing, and we do not sell or share it with others."],
      ["Legal basis", "Processing is based on steps taken at your request before entering into a contract and on performing the contract (GDPR Article 6(1)(b)). Booking records are also kept to meet legal obligations such as taxation (Article 6(1)(c))."],
      ["Services we use", "<b>Web3Forms</b> (Web3Creative, India) forwards the enquiry form to our email. <b>Gmail</b> (Google) is our email service, where enquiries are stored. The website is hosted on <b>GitHub Pages</b> (GitHub, United States), whose servers log technical data such as IP addresses. Some of these services process data outside the EU/EEA. The providers use EU-approved safeguards such as standard contractual clauses for these transfers."],
      ["Retention", "Enquiries that do not lead to a booking are deleted within 12 months at the latest. Booking records are kept for as long as taxation and accounting require."],
      ["Cookies", "The website uses no cookies and no visitor tracking. Only your chosen language and scroll position are stored in your browser so that the site works smoothly."],
      ["Your rights", "You have the right to access the data we hold about you, to have it corrected or deleted, to restrict its processing and to object to processing. Please contact the data controller. If you believe your data is being processed unlawfully, you can lodge a complaint with the Finnish Data Protection Ombudsman (tietosuoja.fi)."]
    ]
  }
};
function renderPrivacy() {
  const P = PRIVACY[lang] || PRIVACY.fi;
  const fill = s => s.replace("{name}", esc(S.contactName)).replace("{email}", `<a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`).replace("{phone}", `<a href="tel:${esc(tel(S.phone))}">${esc(S.phone)}</a>`);
  document.getElementById("main").innerHTML = `<section class="band cabin-head"><div class="wrap legal">
    <a class="back" href="index.html">${ic("left")}${esc(brand())}</a>
    <h1>${P.title}</h1><p class="small">${P.updated}</p><p class="lead">${P.lead}</p>
    ${P.s.map(([h, b]) => `<h2>${h}</h2><p>${fill(b)}</p>`).join("")}
  </div></section>`;
  document.title = `${P.title} – ${brand()}`;
}

/* ---------- Mökkisivu ---------- */
function renderCabin(c) {
  const n = Math.max(c.images.length, 5);
  const slides = Array.from({ length: n }, (_, i) => c.images.length ? photo(c.images[i], `${c.name} – ${i + 1}/${n}`) : ph(c, ["media/hero.jpg", "media/maisema1.jpg", "media/maisema2.jpg", "media/maisema3.jpg"][i % 4]));
  document.getElementById("main").innerHTML = `
  <section class="band cabin-head"><div class="wrap">
    <a class="back rv" href="index.html#valitse">${ic("left")}${t("back")}</a>
    <h1 class="rv" style="--d:120ms">${esc(c.name)}</h1>
    <p class="lead rv" style="--d:220ms">${esc(L(c.short))}</p>
    <ul class="facts rv" style="--d:320ms">
      <li>${ic("users")}${esc(c.guests)} ${t("guests")}</li>
      <li>${ic("bed")}${esc(L(c.bedrooms))}</li>
      <li>${ic("area")}${esc(c.size)} m²</li>
      <li>${ic("sauna")}${t("a_sauna")}</li>
      ${c.rating ? `<li class="frate"><b>★</b> ${num(c.rating.score)} <small>· ${t("rev_count").replace("{n}", c.rating.count)}</small></li>` : ""}
    </ul>
    <a class="btn accent mob-book" href="#varaa">${t("f_send")}</a>
    <div id="cabinGal" class="rv" style="--d:420ms"></div>
  </div></section>
  <section class="band linen"><div class="wrap cabin-grid">
    <div class="cabin-text rv">
      <h2>${t("about")}</h2>
      ${L(c.desc).map(p => `<p>${esc(p)}</p>`).join("")}
      <h2>${t("layout")}</h2>
      <ul class="layout">${L(c.layout).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <h2>${t("amen")}</h2>
      <ul class="amen">${c.amenities.map(a => `<li>${ic(a)}${t("a_" + a)}</li>`).join("")}<li>${ic("smoke")}${t("smoke")}</li></ul>
      <h2>${t("near")}</h2>
      <ul class="dist">${c.distances.map(([k, v]) => `<li><span>${t(k)}</span><b>${esc(v)}</b></li>`).join("")}</ul>
      ${(() => { const qs = ((S.reviews || {}).quotes || []).filter(q => q.cabin === c.id); return qs.length ? `<h2>${t("rev_cabin")}</h2><div class="quotes cabin-q">${qs.map(q => `<figure class="quote"><blockquote>”${esc(q.text)}”</blockquote><figcaption>${esc(q.name)}${q.date ? `, ${esc(L(q.date))}` : ""}</figcaption></figure>`).join("")}</div><p class="small">${t("rev_src").replace("{d}", esc(L(S.reviews.updated)))}${lang === "en" ? " " + t("rev_lang") : ""}</p>` : ""; })()}
    </div>
    <aside class="book rv" style="--d:150ms" id="varaa"><h3>${t("form_title")}</h3><p class="small">${t("book_lead")}</p>${form(c.id)}
      <div class="book-c"><span class="book-host">${ic("users")}${t("host")}: <b>${esc(S.contactName)}</b></span><a href="mailto:${esc(mailFor(c.id))}">${ic("mail")}${esc(mailFor(c.id))}</a><a href="tel:${esc(tel(S.phone))}">${ic("phone")}${esc(S.phone)}</a></div>
    </aside>
  </div></section>
  <section class="band sand"><div class="wrap">
    <h2 class="rv">${t("others")}</h2>
    <div class="cards three">${C.filter(x => x.id !== c.id).map(card).join("")}</div>
  </div></section>`;
  const galEl = document.getElementById("cabinGal");
  let thumbs = [], cur = 0;
  const goTo = slider(galEl, slides, c.name, i => {
    cur = i;
    thumbs.forEach((b, j) => b.classList.toggle("on", i === j));
    const b = thumbs[i]; if (b) b.scrollIntoView({ block: "nearest", inline: "center", behavior: reduce ? "auto" : "smooth" });
  });
  const g = galEl.querySelector(".gal"); g.insertAdjacentHTML("beforeend", `<div class="gal-count">1 / ${n}</div>`); g.classList.add("big");
  if (c.images.length) {
    g.insertAdjacentHTML("beforeend", `<button type="button" class="gal-full" aria-label="${t("full")}" title="${t("full")}">${ic("expand")}</button>`);
    const open = () => lightbox(c.images, cur, i => { if (i !== cur) goTo(i); });
    g.querySelector(".gal-full").onclick = open;
    g.querySelectorAll(".slide").forEach(s => { s.classList.add("zoom"); s.onclick = open; });
  }
  if (c.images.length > 1) {
    galEl.insertAdjacentHTML("beforeend", `<div class="thumbs">${c.images.map((s, i) => `<button type="button"${i ? "" : ' class="on"'} aria-label="${i + 1} / ${n}"><img src="${esc(s)}" alt="" loading="lazy" decoding="async"></button>`).join("")}</div>`);
    thumbs = [...galEl.querySelectorAll(".thumbs button")];
    thumbs.forEach((b, i) => b.onclick = () => goTo(i));
  }
  document.title = `${c.name} – ${brand()}`;
}

/* ---------- Taustavideo (useampi video vuorottelee) ---------- */
function heroVideo(v) {
  const list = S.heroVideos || [];
  const save = navigator.connection && navigator.connection.saveData;
  if (!list.length || reduce || save) return;
  const mobile = innerWidth < 800;
  let i = 0;
  v.muted = true; v.defaultMuted = true; v.playsInline = true;
  v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("webkit-playsinline", ""); v.setAttribute("autoplay", "");
  const tryPlay = () => { v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  // Jos puhelin estää automaattisen toiston, käynnistetään video ensimmäisestä kosketuksesta tai rullauksesta
  const kick = () => { if (v.paused) tryPlay(); };
  ["touchstart", "touchend", "pointerdown", "click", "scroll", "keydown"].forEach(ev => addEventListener(ev, kick, { once: true, passive: true }));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
  addEventListener("pageshow", kick);
  // iPhone: yritetään uudelleen heti kun video on valmis, sekä muutaman sekunnin ajan
  ["loadedmetadata", "loadeddata", "canplay", "suspend", "stalled"].forEach(ev => v.addEventListener(ev, kick));
  let tries = 0; const retry = setInterval(() => { if (!v.paused || ++tries > 12) return clearInterval(retry); kick(); }, 400);
  const want = n => { const it = list[n]; return mobile && it.mobile ? it.mobile : it.src; };
  const load = n => { const it = list[n]; v.poster = it.poster || ""; const s = want(n); if (!(v.getAttribute("src") || "").endsWith(s)) v.src = s; tryPlay(); };
  v.loop = list.length === 1;
  const hm = v.parentNode;
  // Jos puhelin ei käynnistä videota itse, taustakuva liikkuu hiljalleen kunnes video lähtee käyntiin
  setTimeout(() => { if (v.paused) hm.classList.add("still"); }, 1500);
  v.addEventListener("playing", () => { v.classList.add("on"); hm.classList.add("live"); });
  v.addEventListener("ended", () => { v.classList.remove("on"); setTimeout(() => { i = (i + 1) % list.length; load(i); }, 600); });
  load(0);
}

/* ---------- Animaatiot: osiot liukuvat esiin vierittäessä ---------- */
let io;
function reveal() {
  const els = document.querySelectorAll(".rv:not(.in)");
  if (reduce || !("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .12 });
  els.forEach(e => io.observe(e));
}

/* ---------- Sivunvaihtoanimaatio ---------- */
document.addEventListener("click", e => {
  const a = e.target.closest("a[href]");
  if (!a || reduce || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank") return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
  if (url.pathname === location.pathname) return; // sama sivu: tavallinen vieritys
  e.preventDefault();
  document.body.classList.add("leaving");
  setTimeout(() => { location.href = url.href; }, 380);
});
addEventListener("pageshow", e => { if (e.persisted) document.body.classList.remove("leaving"); });

/* ---------- Puhelimen alapalkki: aina käsillä oleva yhteydenotto ---------- */
let barIO;
function mobileBar() {
  if (!home) return; // vain etusivulla, mökkisivuilla lomake on jo lähellä
  let bar = document.getElementById("mbar");
  if (!bar) { bar = document.createElement("div"); bar.id = "mbar"; bar.className = "mbar"; document.body.appendChild(bar); }
  const target = home ? "#yhteys" : "#varaa";
  bar.innerHTML = `<a class="btn accent" href="${target}">${t("nav_book")}</a><a class="mbar-call" href="tel:${esc(tel(S.phone))}" aria-label="${t("call")} ${esc(S.phone)}">${ic("phone")}</a>`;
  const hidden = new Set();
  const update = () => {
    const past = scrollY > (home ? innerHeight * 0.7 : 260);
    bar.classList.toggle("show", past && hidden.size === 0);
  };
  if (barIO) barIO.disconnect();
  barIO = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? hidden.add(e.target) : hidden.delete(e.target)); update(); }, { threshold: 0.05 });
  [document.querySelector(target), document.querySelector(".foot")].forEach(el => el && barIO.observe(el));
  removeEventListener("scroll", window.__barScroll || (() => {}));
  window.__barScroll = update; addEventListener("scroll", update, { passive: true });
  update();
}

/* ---------- Käynnistys ---------- */
function quotes() {
  document.querySelectorAll(".quote blockquote").forEach(b => {
    if (b.scrollHeight <= b.clientHeight + 2) return;
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "qmore"; btn.textContent = t("rev_more");
    btn.onclick = () => { const o = b.classList.toggle("open"); btn.textContent = t(o ? "rev_less" : "rev_more"); };
    b.after(btn);
  });
  document.querySelectorAll(".qwrap").forEach(w => {
    const s = w.querySelector(".qscroll"), bs = w.querySelectorAll(".qb");
    const upd = () => { bs[0].disabled = s.scrollLeft < 5; bs[1].disabled = s.scrollLeft + s.clientWidth > s.scrollWidth - 5; w.classList.toggle("fits", s.scrollWidth <= s.clientWidth + 5); };
    bs.forEach(b => b.onclick = () => { const q = s.querySelector(".quote"); s.scrollBy({ left: +b.dataset.d * (q.offsetWidth + 20), behavior: "smooth" }); });
    s.addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
  });
}

/* ---------- Vapaat ajat lomakkeessa (availability.json, päivittyy GitHub Actionilla) ---------- */
let AV = null;
const avLoad = () => AV || (AV = fetch("availability.json", { cache: "no-cache" }).then(r => r.ok ? r.json() : null).catch(() => null));
async function formCal(f) {
  const host = f.querySelector(".avcal"); if (!host) return;
  const d = await avLoad();
  if (!d || !d.cabins) return;
  const DAY = 864e5, ymd = x => x.toISOString().slice(0, 10), utc = s => new Date(s + "T00:00:00Z");
  const now = new Date(), today = ymd(new Date(now.getTime() - now.getTimezoneOffset() * 6e4));
  const loc = lang === "fi" ? "fi-FI" : "en-GB";
  const mf = new Intl.DateTimeFormat(loc, { month: "long", year: "numeric", timeZone: "UTC" });
  const wf = new Intl.DateTimeFormat(loc, { weekday: "short", timeZone: "UTC" });
  const wd = Array.from({ length: 7 }, (_, i) => wf.format(new Date(Date.UTC(2024, 0, 1 + i))));
  const upd = d.updated ? new Date(d.updated) : null;
  const stale = !upd || (now - upd) > 3 * DAY;
  let off = 0, tab = "";
  const cache = {};
  const busyOf = id => cache[id] || (cache[id] = (() => { const s = new Set(); (d.cabins[id] || []).forEach(([a, b]) => { for (let x = utc(a); x < utc(b); x = new Date(x.getTime() + DAY)) s.add(ymd(x)); }); return s; })());
  const freeRange = (id, a, b) => { const bs = busyOf(id); for (let x = utc(a); x < utc(b); x = new Date(x.getTime() + DAY)) if (bs.has(ymd(x))) return false; return true; };
  const nights = (a, b) => Math.round((utc(b) - utc(a)) / DAY);
  const val = () => [f.elements.from.value, f.elements.to.value];
  const nameOf = id => (C.find(c => c.id === id) || {}).name;
  const render = () => {
    const ids = f._order.filter(id => Array.isArray(d.cabins[id]));
    if (!f._order.length) { host.hidden = false; host.innerHTML = `<p class="av-hint">${t("av_choose")}</p>`; return; }
    if (!ids.length) { host.hidden = true; return; }
    if (!ids.includes(tab)) { tab = ids[0]; off = 0; }
    const busy = busyOf(tab);
    host.hidden = false;
    const [from, to] = val();
    const canTo = day => from && !to && day > from && freeRange(tab, from, day);
    const first = new Date(Date.UTC(+today.slice(0, 4), +today.slice(5, 7) - 1 + off, 1));
    const lead = (first.getUTCDay() + 6) % 7, dim = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
    let cells = "<span></span>".repeat(lead);
    for (let k = 1; k <= dim; k++) {
      const day = ymd(new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), k)));
      const past = day < today, b = busy.has(day), isEnd = day === from || day === to, mid = from && to && day > from && day < to;
      const ok = !past && (!b || canTo(day));
      const cls = ["day", past ? "past" : b ? "busy" : "free", isEnd ? "sel" : "", mid ? "mid" : "", ok ? "" : "off"].join(" ");
      cells += `<button type="button" class="${cls}" data-d="${day}"${ok ? "" : " disabled"} aria-label="${fmtDate(day)}${b ? ", " + t("av_busy") : ""}">${k}</button>`;
    }
    const tabs = ids.length > 1 ? `<div class="av-tabs" role="tablist">${ids.map((id, i) => `<button type="button" role="tab" data-c="${esc(id)}" aria-selected="${id === tab}">${esc(nameOf(id))}${i === 0 ? ` <small>${t("m_first").toLowerCase()}</small>` : ""}</button>`).join("")}</div>` : "";
    const sum = to && ids.length > 1 ? `<p class="av-sum">${ids.map(id => `<span class="${freeRange(id, from, to) ? "ok" : "no"}"><b>${esc(nameOf(id))}:</b> ${freeRange(id, from, to) ? t("av_free").toLowerCase() : t("av_busy").toLowerCase()}</span>`).join("")}</p>` : "";
    const status = to ? `<b>${esc(t("av_pick").replace("{a}", fmtDate(from)).replace("{b}", fmtDate(to)).replace("{n}", nights(from, to)))}</b> <button type="button" class="av-clear">${t("av_clear")}</button>`
      : `<span>${esc(from ? t("av_pick_to") : t("av_pick_from"))}</span>${from ? ` <button type="button" class="av-clear">${t("av_clear")}</button>` : ""}`;
    host.innerHTML = `${tabs}<div class="av-head"><button type="button" class="av-nav" data-n="-1" aria-label="${t("av_prev")}"${off <= 0 ? " disabled" : ""}>‹</button><div><b>${esc(mf.format(first))}</b>${ids.length > 1 ? "" : `<small>${esc(t("av_showing").replace("{c}", nameOf(tab)))}</small>`}</div><button type="button" class="av-nav" data-n="1" aria-label="${t("av_next")}"${off >= 11 ? " disabled" : ""}>›</button></div>
      <div class="wds">${wd.map(w => `<i>${esc(w)}</i>`).join("")}</div><div class="days">${cells}</div>
      <div class="av-legend"><span><i class="lg free"></i>${t("av_free")}</span><span><i class="lg busy"></i>${t("av_busy")}</span><span><i class="lg sel"></i>${t("av_sel")}</span></div>
      <p class="av-pick" aria-live="polite">${status}</p>${sum}
      <p class="small">${t("av_note")}${upd ? " " + t("av_upd").replace("{d}", upd.toLocaleDateString(loc)) + "." : ""}${stale ? ` <b>${t("av_stale")}</b>` : ""}${ids.includes("taiga") ? " " + t("av_taiga") : ""}</p>`;
  };
  const setDates = (a, b) => {
    f.elements.from.value = a; f.elements.from.dispatchEvent(new Event("change", { bubbles: true }));
    f.elements.to.value = b; f.elements.to.dispatchEvent(new Event("input", { bubbles: true }));
  };
  host.onclick = e => {
    const nav = e.target.closest(".av-nav");
    if (nav) { off = Math.min(11, Math.max(0, off + +nav.dataset.n)); render(); return; }
    const tb = e.target.closest(".av-tabs button"); if (tb) { tab = tb.dataset.c; render(); return; }
    if (e.target.closest(".av-clear")) { setDates("", ""); render(); return; }
    const b = e.target.closest(".day"); if (!b || b.disabled) return;
    const day = b.dataset.d, [from, to] = val();
    if (from && !to && day > from && freeRange(tab, from, day)) setDates(from, day);
    else setDates(day, "");
    render();
  };
  f._cal = render;
  ["from", "to"].forEach(n => f.elements[n].addEventListener("change", render));
  render();
}

function render() {
  document.documentElement.lang = lang;
  document.getElementById("hdr").innerHTML = header();
  document.getElementById("ftr").innerHTML = footer();
  if (home) renderHome();
  else if (page === "tietosuoja") renderPrivacy();
  else { const c = C.find(x => x.id === page); if (c) renderCabin(c); }
  bindForms();
  quotes();
  const top = document.getElementById("top"), burger = top.querySelector(".burger");
  burger.onclick = () => { const o = top.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
  top.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => { top.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }));
  top.querySelectorAll(".lang button").forEach(b => b.onclick = () => {
    lang = b.dataset.l; try { localStorage.setItem("lang", lang); } catch (e) {}
    render();
  });
  onScroll();
  reveal();
  mobileBar();
}
const onScroll = () => { const top = document.getElementById("top"); if (top && home) top.classList.toggle("solid", scrollY > 60); };
addEventListener("scroll", onScroll, { passive: true });

render();
/* Takaisin-eleellä palataan samaan kohtaan sivulla */
const posKey = "pos:" + location.pathname;
addEventListener("pagehide", () => { try { sessionStorage.setItem(posKey, String(scrollY)); } catch (x) {} });
try {
  const nav = performance.getEntriesByType("navigation")[0];
  const y = +sessionStorage.getItem(posKey);
  if (nav && nav.type === "back_forward" && y > 0) {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const html = document.documentElement, sb = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto"; scrollTo(0, y);
    document.querySelectorAll(".rv").forEach(e => { const r = e.getBoundingClientRect(); if (r.top < innerHeight) e.classList.add("in"); });
    requestAnimationFrame(() => { scrollTo(0, y); html.style.scrollBehavior = sb; });
  }
} catch (x) {}
requestAnimationFrame(() => document.body.classList.add("loaded"));
const hv = document.getElementById("herovideo");
if (hv) heroVideo(hv);
}
