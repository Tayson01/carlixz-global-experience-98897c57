import { PROPERTY } from "./site";
import type { Lang, PageKey } from "./i18n";

const P = PROPERTY;

const de = {
  legalPage: {
    "operator": "Betreiber / Inhaber",
    "address": "Anschrift des Betreibers",
    "vat": "Umsatzsteuer-ID (falls vorhanden)",
    "hosting": "Hosting-Anbieter",
    "sections": [
        {
            "title": "Hosting und Server-Logfiles",
            "text": "Beim Aufruf der Website verarbeitet der Hosting-Anbieter technisch notwendige Daten, etwa IP-Adresse, Zeitpunkt, angeforderte Seite und Browsertyp, zur sicheren Bereitstellung der Website (Art. 6 Abs. 1 lit. f DSGVO)."
        },
        {
            "title": "Cookies und Werbung",
            "text": "Auf dieser Website werden keine zusätzlichen Analyse- oder Werbeskripte eingebunden. Es wird kein dekoratives Cookie-Banner verwendet."
        },
        {
            "title": "Google Maps",
            "text": "Die Karte wird erst nach Ihrem Klick auf „Karte laden“ geladen. Erst dann können Daten wie Ihre IP-Adresse an Google übertragen werden. Die Aktivierung erfolgt durch Ihre Entscheidung."
        },
        {
            "title": "Buchung über Booking.com",
            "text": "Alle Buchungsbuttons öffnen Booking.com in einem neuen Tab. Für die dortige Datenverarbeitung gelten die Datenschutzbestimmungen von Booking.com."
        },
        {
            "title": "Ihre Rechte",
            "text": "Sie haben insbesondere Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch sowie ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde."
        }
    ]
},
  boutique: {
    "zoom": "Foto vergrößern", "zoomOut": "Foto verkleinern",
    "aboutMore": "Weiterlesen", "aboutLess": "Weniger anzeigen", "aboutSwipe": "Wischen", "aboutShots": ["Zimmer", "Lounge", "Garten"], "aboutPlace": "Laucherttal · Schwäbische Alb",
    "h1": "Gästehaus in Gammertingen · Schwäbische Alb",
    "poem": "Carla Maria\nS Hause",
    "intro": "Willkommen im Carla Maria S Hause. Renovierte Zimmer, eine Gemeinschaftsküche und gemeinsame Aufenthaltsbereiche – dazu Garten und Terrasse in Gammertingen.",
    "discover": "Das Gästehaus entdecken",
    "house": "Das Gästehaus",
    "amenities": "Ausstattung",
    "reviews": "Gästebewertungen auf Booking.com",
    "reviewCount": "Bewertungen",
    "reviewLink": "Bewertungen auf Booking.com ansehen",
    "reviewNote": "Manuell übernommener Stand der öffentlichen Listung; nicht live aktualisiert.",
    "roomTitle": "Räume zum Entspannen und Wohlfühlen.",
    "roomText": "Unsere renovierten Zimmer bieten einen angenehmen Rahmen für Ihren Aufenthalt in Gammertingen. Alle Belegungsoptionen finden Sie direkt auf Booking.com.",
    "bathNote": "Gut zu wissen: Die Badezimmer werden gemeinschaftlich genutzt.",
    "roomCta": "Zimmer entdecken",
    "gallery": "Einblicke ins Gästehaus",
    "quiet": "Ruhezeiten: 21:00–08:00 Uhr",
    "region": "Entdecken Sie Gammertingen und die Schwäbische Alb.",
    "official": "Offizielle Informationen zur Region",
    "highlights": [
        "8 renovierte Zimmer",
        "Kostenloses WLAN",
        "Gemeinschaftsküche",
        "Garten & Terrasse",
        "Parkplätze · Reservierung nötig"
    ]
},
  langName: "Deutsch",
  wordmarkSub: "Gästehaus · Gammertingen",
  quick: { label: "Schnell zu", spaces: "Räume", amenities: "Ausstattung", guide: "Gut zu wissen", area: "Umgebung", booking: "Buchen", faq: "FAQ", contact: "Kontakt", top: "Nach oben" },
  avail: { liveLoading: "Freie Zimmer werden live von Booking.com geladen …", liveNone: "Für diesen Zeitraum zeigt Booking.com keine freien Zimmer. Bitte wählen Sie andere Daten.", liveErr: "Live-Daten von Booking.com sind gerade nicht erreichbar. Die aktuelle Auswahl sehen Sie auf Booking.com.", total: "Gesamtpreis inkl. Steuern", flow: ["Daten", "Zimmer", "Booking.com"], sheetKicker: "Schritt 2 · Zimmer wählen", sheetTitle: "Freie Zimmer für Ihre Daten", skip: "Ohne Zimmerwahl weiter zu Booking.com", close: "Schließen", chosen: "Ihr Zimmer", pickRoom: "Zimmer ansehen", heroKicker: "Gammertingen · Schwäbische Alb", reviews: "Bewertungen", perks: ["Kostenloses WLAN", "Private Parkplätze", "Ruhige Lage"], yourTrip: "Ihre Reise", handoffTitle: "Wir bringen Sie sicher zu Booking.com", handoffSub: "Ihre Daten werden übernommen – Sie buchen direkt beim Original.", secure: "Sichere Verbindung · Buchung direkt bei Booking.com", cancelHint: "Abbrechen", left1: "Nur noch 1 frei", leftN: "Nur noch {n} frei", refresh: "Neu laden", updated: "Aktualisiert um", optTitle: "Ihre Optionen", noPrice: "Den aktuellen Preis zeigt Booking.com im nächsten Schritt.", liveAt: "Live von Booking.com", sleeps: "Erwachsene", roomTypes: [{ name: "Standard Doppelzimmer mit Gemeinschaftsbad", facts: ["16 m²", "2 französische Doppelbetten", "Blick auf den Garten", "Schalldämmung", "Kostenloses WLAN"], occ: "Belegung: 2 Erwachsene" }, { name: "Deluxe Doppel-/Zweibettzimmer", facts: ["1 französisches Doppelbett", "Schalldämmung", "Kostenloses WLAN"], occ: "Belegung: 2 Erwachsene" }], roomsTitle: "Zimmer für Ihren Zeitraum", roomsIntro: "Echte Fotos unserer Zimmer. Zimmerauswahl und Preis zeigt Booking.com live für Ihre Daten.", stFree: "Frei im Zeitraum", stCheck: "Live auf Booking.com prüfen", stBooked: "Im Zeitraum belegt", priceLive: "Preis live auf Booking.com", choose: "Dieses Zimmer ansehen", photos: "Fotos", roomTags: ["Schallisoliert", "Nichtraucher", "Kostenloses WLAN"], title: "Ihr Aufenthalt", eyebrow: "Live-Kalender · Booking.com", intro: "Wählen Sie Anreise und Abreise im Kalender. Mit ✕ markierte Nächte sind bereits belegt.", legendFree: "Frei", legendBooked: "Belegt", legendSel: "Ihre Auswahl", nights: "Nächte", night: "Nacht", guests: "Gäste", rooms: "Zimmer", synced: "Synchronisiert mit Booking.com", syncedAt: "Stand", notSynced: "Live-Abgleich wird gerade eingerichtet – die endgültige Verfügbarkeit zeigt Booking.com.", conflict: "In Ihrem Zeitraum ist mindestens eine Nacht belegt. Bitte wählen Sie andere Daten.", pick: "Abreise wählen", cont: "Weiter zu Booking.com", back: "Zurück", prev: "Vorheriger Monat", next: "Nächster Monat", steps: ["Daten werden geprüft", "Verbindung zu Booking.com", "Ihr Zimmer wird vorbereitet", "Weiterleitung …"], seoTitle: "Verfügbarkeit | Carla Maria S Hause", seoDesc: "Verfügbarkeit des Gästehauses Carla Maria S Hause in Gammertingen prüfen und direkt auf Booking.com buchen." },
  search: { label: "Verfügbarkeit prüfen", checkIn: "Anreise", checkOut: "Abreise", guests: "Gäste", rooms: "Zimmer", submit: "Suchen", note: "Weiter zu Booking.com mit Ihren Daten" },
  nav: { rooms: "Zimmer", gallery: "Galerie", location: "Lage", faq: "FAQ", contact: "Kontakt", home: "Startseite", menu: "Menü", close: "Schließen", langLabel: "Sprache wählen" },
  cta: { book: "Jetzt buchen", availability: "Verfügbarkeit prüfen", bookingCom: "Auf Booking.com buchen", discover: "Unsere Unterkunft entdecken", newTab: "(öffnet Booking.com in neuem Tab)", route: "Route planen" },
  seo: {
    home: { title: "Gästehaus in Gammertingen | Carla Maria S Hause", description: "Entdecken Sie Carla Maria S Hause in Gammertingen. Renovierte Zimmer, Gemeinschaftsküche, Garten, Terrasse und kostenloses WLAN. Jetzt Verfügbarkeit prüfen." },
    rooms: { title: "Zimmer & Ausstattung | Carla Maria S Hause", description: "Renovierte Gästezimmer in Gammertingen mit Gemeinschaftsküche, einer Gemeinschafts-Lounge, kostenlosem WLAN, Garten und Terrasse. Buchung über Booking.com." },
    gallery: { title: "Fotogalerie | Carla Maria S Hause Gammertingen", description: "Echte Fotos aus dem Carla Maria S Hause: Zimmer, Bäder, Aufenthaltsraum, Gemeinschaftsküche, Garten und Terrasse unseres Gästehauses in Gammertingen." },
    location: { title: "Lage & Umgebung in Gammertingen | Carla Maria S Hause", description: "Unser Gästehaus liegt in der Alten Steige 9 in Gammertingen im Laucherttal – ein ruhiger Ausgangspunkt für Ausflüge auf der Schwäbischen Alb." },
    faq: { title: "Häufige Fragen | Carla Maria S Hause Gammertingen", description: "Antworten zu Check-in, Anreise, Hausregeln, WLAN, Küche und Buchung im Gästehaus Carla Maria S Hause in Gammertingen." },
    contact: { title: "Kontakt & Anfahrt | Carla Maria S Hause", description: "So erreichen Sie das Gästehaus Carla Maria S Hause: Alte Steige 9, 72501 Gammertingen. Anfahrt, Ankunft und Buchung über Booking.com." },
    imprint: { title: "Impressum | Carla Maria S Hause", description: "Impressum und Anbieterkennzeichnung des Gästehauses Carla Maria S Hause, Alte Steige 9, 72501 Gammertingen, Baden-Württemberg." },
    privacy: { title: "Datenschutzerklärung | Carla Maria S Hause", description: "Datenschutzerklärung der Website des Gästehauses Carla Maria S Hause in Gammertingen: welche Daten verarbeitet werden und welche Rechte Sie haben." },
  } satisfies Record<PageKey, { title: string; description: string }>,
  hero: {
    eyebrow: "Gästehaus · Gammertingen · Schwäbische Alb",
    title: "Ankommen.\nWohlfühlen.",
    mobileSubtitle: "Carla Maria S Hause. Renovierte Zimmer, Garten und gemeinsame Lieblingsplätze in Gammertingen.",
    subtitle: "Carla Maria S Hause. Ihr Rückzugsort in Gammertingen – renovierte Zimmer, gemeinsame Lieblingsplätze und die Schwäbische Alb vor der Tür.",
    imgAlt: "Fassade des Carla Maria S Hause an der Alten Steige 9 in Gammertingen",
  },
  experience: {
    label: "Ihr Aufenthalt, Ihr Rhythmus",
    title: "Mehr als ein Zimmer.\nEin Ort für Sie.",
    intro: "Ruhige Nächte, selbst gekochtes Essen und Zeit im Grünen. Entdecken Sie die Plätze, die unser Gästehaus besonders machen.",
    explore: "Diesen Bereich entdecken",
    items: [
      { id: "rooms", photo: "rooms-14", title: "Zur Ruhe kommen", subtitle: "Die Zimmer", text: "Renovierte, schallisolierte Nichtraucherzimmer für Ihren Aufenthalt. Die Bäder werden gemeinschaftlich genutzt. Die passende Zimmeroption und Belegung wählen Sie auf Booking.com.", tags: ["Schallisoliert", "Nichtraucher", "Gemeinschaftsbad"] },
      { id: "kitchen", photo: "kitchen-01", title: "Wie zu Hause kochen", subtitle: "Die Gemeinschaftsküche", text: "Unabhängig von Restaurantzeiten: Die Gemeinschaftsküche steht allen Gästen zur Verfügung. Für einen Kaffee, ein selbst zubereitetes Essen oder einen entspannten Start in den Tag.", tags: ["Selbstversorgung", "Gemeinsam genießen", "Für alle Gäste"] },
      { id: "lounge", photo: "lounge-13", title: "Zeit für eine Pause", subtitle: "Die Lounge", text: "Der gemeinsame Aufenthaltsraum mit TV bietet Platz zum Lesen und Zusammensitzen. Kostenloses WLAN steht im ganzen Haus zur Verfügung.", tags: ["Gemeinschafts-Lounge", "TV", "Kostenloses WLAN"] },
      { id: "garden", photo: "garden-07", title: "Einfach draußen sein", subtitle: "Garten & Terrasse", text: "Garten, Terrasse und Sitzplätze im Freien: Nach einem Ausflug auf der Alb genießen Sie die Zeit am Haus. Grillmöglichkeiten sind vorhanden; mögliche Zusatzkosten bitte auf Booking.com prüfen.", tags: ["Garten", "Terrasse", "Sitzplätze im Freien"] },
    ],
  },
  stayGuide: {
    label: "Vorfreude statt Fragezeichen",
    title: "Alles Wichtige.\nSchon vor der Anreise.",
    intro: "Damit Sie Ihren Aufenthalt entspannt planen können: die wichtigsten Informationen aus unserem Booking.com-Eintrag auf einen Blick.",
    cards: [
      { icon: "bath", title: "Gemeinsam genutzte Bäder", text: "Bitte beachten Sie bei der Zimmerwahl: Die Unterkunft verfügt laut Booking.com über Gemeinschaftsbäder, nicht über private Bäder pro Zimmer." },
      { icon: "parking", title: "Parken am Haus", text: "Kostenlose Privatparkplätze sind vorhanden. Eine Reservierung ist erforderlich. Zusätzlich gibt es Parkmöglichkeiten an der Straße." },
      { icon: "plane", title: "Transfer & Extras", text: "Flughafentransfer und Wäscheservice sind auf Anfrage gegen Aufpreis möglich. Auch für Skiaufbewahrung können Zusatzkosten anfallen." },
      { icon: "family", title: "Mit der Familie reisen", text: "Kinder jeden Alters sind willkommen. Babybetten und Zustellbetten stehen nicht zur Verfügung. Geben Sie bei Booking.com die Anzahl und das Alter der Kinder an." },
      { icon: "food", title: "Essen, wie Sie möchten", text: "Es gibt kein Restaurant im Haus. Nutzen Sie die Gemeinschaftsküche oder besuchen Sie Restaurants und Cafés in der Nähe." },
      { icon: "receipt", title: "Buchen & bezahlen", text: "Preise, Zahlung und Stornierung richten sich nach der gewählten Option auf Booking.com. Eine Rechnung ist auf Anfrage erhältlich. Genius-Angebote hängen vom Aufenthalt und Ihrer Berechtigung ab." },
    ],
    stepsLabel: "In drei Schritten",
    stepsTitle: "Ihr nächster Aufenthalt beginnt hier.",
    steps: [
      { title: "Reisedaten wählen", text: "Öffnen Sie Booking.com und geben Sie Ihre Reisedaten und Gästezahl ein." },
      { title: "Passendes Zimmer finden", text: "Vergleichen Sie verfügbare Optionen, Preise und Stornobedingungen direkt bei Booking.com." },
      { title: "Ankunft abstimmen", text: "Teilen Sie uns Ihre Ankunftszeit über die Nachrichtenfunktion von Booking.com mit." },
    ],
    nearbyNote: "Entfernungen aus dem Booking.com-Eintrag. Die Messmethode ist nicht bestätigt; dies sind keine zugesicherten Straßenstrecken oder Gehzeiten.",
    activities: "Wandern · Radfahren · Skifahren",
    photoNote: "Echte Einblicke. Echte Vorfreude.", prev: "Vorheriges Thema", next: "Nächstes Thema",
  },
  facts: [
    { value: String(P.rooms), label: "renovierte Zimmer" },
    { value: "9,1", label: "Bewertung von Paaren · Booking.com" },
    { value: "WLAN", label: "kostenlos · 23 Mbit/s" },
    { value: `${P.checkInFrom}`, label: "Check-in ab" },
  ],
  about: {
    label: "Über uns",
    title: "Ein Gästehaus zum Ankommen.",
    text: [
      "Das Carla Maria S Hause bietet eine unkomplizierte Unterkunft in Gammertingen, mitten im schönen Laucherttal auf der Schwäbischen Alb.",
      "Ob Wochenende auf der Alb, Familienbesuch oder beruflicher Aufenthalt in der Region: Bei uns finden Sie renovierte Zimmer, eine gut ausgestattete Gemeinschaftsküche, eine Gemeinschafts-Lounge sowie Garten und Terrasse für entspannte Abende.",
    ],
  },
  rooms: {
    label: "Unsere Zimmer",
    title: "Renovierte Zimmer, ruhige Nächte",
    text: `Unser Haus bietet ${P.rooms} renovierte Zimmer. Zimmerkategorien, Belegung und aktuelle Preise sehen Sie jederzeit tagesaktuell auf Booking.com.`,
    more: "Alle Zimmer & Ausstattung",
    images: [
      { key: "room", alt: "Helles Gästezimmer mit Doppelbett und Holzboden", caption: "Gästezimmer" },
      { key: "living", alt: "Gemütlicher Aufenthaltsraum mit Sofa und Leselampe", caption: "Aufenthaltsraum" },
      { key: "kitchen", alt: "Gemeinschaftsküche mit großem Esstisch", caption: "Gemeinschaftsküche" },
    ],
  },
  amenities: {
    label: "Ausstattung",
    title: "Alles, was Ihren Aufenthalt angenehm macht.",
    items: [
      { icon: "wifi", title: "Kostenloses WLAN", text: "Im ganzen Haus, 23 Mbit/s – laut Booking.com; die tatsächliche Geschwindigkeit kann variieren." },
      { icon: "kitchen", title: "Gemeinschaftsküche", text: "Zum Selbstversorgen – kochen Sie, wann Sie möchten." },
      { icon: "sofa", title: "Gemeinschafts-Lounge", text: "Aufenthaltsraum mit TV – Platz zum Lesen, Arbeiten und Zusammensitzen." },
      { icon: "garden", title: "Garten & Terrasse", text: "Frische Luft und Ruhe direkt am Haus." },
      { icon: "grill", title: "Grillmöglichkeit", text: "Für Abende im Garten; mögliche Zusatzkosten auf Booking.com prüfen." },
      { icon: "bed", title: "Schallisolierte Zimmer", text: "Renoviert, gepflegt und ruhig – für erholsame Nächte." },
      { icon: "laundry", title: "Wäscheservice & Skiraum", text: "Wäscheservice (gegen Aufpreis) und Aufbewahrung für Skier." },
      { icon: "plane", title: "Flughafentransfer", text: "Auf Anfrage und gegen Aufpreis." },
      { icon: "nosmoke", title: "Nichtraucherhaus", text: "Rauchen ist im gesamten Haus nicht gestattet." },
      { icon: "parking", title: "Kostenlose Parkplätze", text: "Privatparkplatz am Haus (Reservierung nötig) und Parken an der Straße." },
    ],
  },
  garden: {
    label: "Garten & Terrasse",
    title: "Zeit im Freien genießen.",
    text: "Nach einem Tag unterwegs lädt unser Garten zum Durchatmen ein. Auf der Terrasse genießen Sie den Abend, und wer möchte, nutzt die Grillmöglichkeit (eventuell gegen Aufpreis). Bitte beachten Sie unsere Ruhezeiten von 21:00 bis 08:00 Uhr – so schlafen alle Gäste gut.",
    imgAlt: "Terrasse mit Holztisch, Stühlen und Grill im Garten",
  },
  location: {
    label: "Lage & Umgebung",
    title: "Gammertingen im Laucherttal",
    text: "Gammertingen liegt im Landkreis Sigmaringen im Herzen der Schwäbischen Alb. Wacholderheiden, Wälder und das Tal der Lauchert machen die Gegend zu einem ruhigen Ausgangspunkt für Wanderungen, Radtouren und Ausflüge in der Region.",
    more: "Mehr zur Lage",
    imgAlt: "Hügellandschaft der Schwäbischen Alb mit Wald und Dorf",
    highlights: [
      { title: "Wandern & Radfahren", text: "Wege durch das Laucherttal und über die Albhochfläche." },
      { title: "Ausflugsziele", text: "Burgen, Höhlen und Städte der Schwäbischen Alb in der Umgebung, z. B. Sigmaringen oder die Burg Hohenzollern." },
      { title: "Ruhig gelegen", text: "Ein Ort zum Abschalten – und zum Übernachten auf der Durchreise oder für berufliche Aufenthalte." },
    ],
  },
  booking: {
    label: "Buchung",
    title: "Planen Sie Ihren Aufenthalt.",
    text: "Wir nehmen Buchungen bequem über Booking.com entgegen. Dort sehen Sie tagesaktuelle Verfügbarkeit, Preise sowie die Zahlungs- und Stornobedingungen Ihrer Buchung.",
    rules: [
      { label: "Check-in", value: `${P.checkInFrom} – ${P.checkInUntil} Uhr` },
      { label: "Check-out", value: `bis ${P.checkOutUntil} Uhr` },
      { label: "Ruhezeiten", value: `${P.quietFrom} – ${P.quietUntil} Uhr` },
      { label: "Haustiere", value: "nicht gestattet" },
      { label: "Rauchen", value: "nicht gestattet" },
      { label: "Kinder", value: "jeden Alters willkommen" },
      { label: "Zustell-/Kinderbetten", value: "nicht verfügbar" },
    ],
    note: "Wir haben keine klassische Rezeption. Bitte teilen Sie uns Ihre voraussichtliche Ankunftszeit vorab mit, z. B. über die Nachrichtenfunktion von Booking.com.",
    stepsLabel: "In drei Schritten",
    steps: [
      { title: "Daten wählen", text: "Verfügbarkeit und Preise live auf Booking.com prüfen." },
      { title: "Sicher buchen", text: "Zahlungs- und Stornobedingungen direkt bei der Buchung sehen." },
      { title: "Ankunft mitteilen", text: "Kurz die Ankunftszeit schreiben – wir freuen uns auf Sie." },
    ],
    rulesTitle: "Gut zu wissen",
  },
  faq: {
    label: "Häufige Fragen",
    title: "Gut zu wissen",
    more: "Alle Fragen ansehen", cats: { all: "Alle", booking: "Buchung", arrival: "Ankunft", house: "Im Haus", travel: "Parken & Anreise", rules: "Hausregeln" }, showMore: "Weitere Fragen anzeigen", showLess: "Weniger anzeigen", askA: "Eine Frage?", askB: "Hier ist die Antwort.", notFound: "Antwort nicht gefunden?", notFoundText: "Schreiben Sie den Gastgebern über Booking.com.",
    facts: "Auf einen Blick", factsUntil: "bis", factsWifiText: "Im ganzen Haus", search: "Fragen durchsuchen", searchPh: "z. B. Parkplatz, Check-in, WLAN", resultsOne: "{n} Frage gefunden", resultsMany: "{n} Fragen gefunden", noResults: "Keine passende Frage gefunden.", noResultsText: "Versuchen Sie ein anderes Wort – oder schreiben Sie den Gastgebern über Booking.com.", clear: "Suche löschen",
    items: [
      {
            "q": "Wie kann ich das Carla Maria S Hause buchen?",
            "a": "Buchen Sie über Booking.com. Dort finden Sie aktuelle Preise, Verfügbarkeit und die Bedingungen der gewählten Option."
      },
      {
            "q": "Wo befindet sich das Gästehaus?",
            "a": "Alte Steige 9, 72501 Gammertingen, Deutschland."
      },
      {
            "q": "Wann ist der Check-in?",
            "a": "Check-in ist von 14:00 bis 22:00 Uhr. Bitte teilen Sie Ihre Ankunftszeit vorab mit."
      },
      {
            "q": "Wann ist der Check-out?",
            "a": "Check-out ist bis 10:00 Uhr."
      },
      {
            "q": "Gibt es eine Rezeption?",
            "a": "Es gibt keine klassische Rezeption. Stimmen Sie Ihre Ankunft vorab über Booking.com ab."
      },
      {
            "q": "Gibt es eine Gemeinschaftsküche?",
            "a": "Ja. Die Gemeinschaftsküche steht den Gästen zur Selbstversorgung zur Verfügung."
      },
      {
            "q": "Sind die Badezimmer privat oder gemeinschaftlich?",
            "a": "Die Badezimmer werden gemeinschaftlich genutzt; es gibt keine privaten Bäder pro Zimmer."
      },
      {
            "q": "Gibt es kostenloses WLAN?",
            "a": "Ja, im ganzen Haus. Im Booking.com-Eintrag sind 23 Mbit/s angegeben; die tatsächliche Geschwindigkeit kann variieren."
      },
      {
            "q": "Gibt es kostenlose Parkplätze?",
            "a": "Kostenlose Privatparkplätze sind vorhanden, eine Reservierung ist erforderlich. Zusätzlich gibt es Parkmöglichkeiten an der Straße."
      },
      {
            "q": "Muss ich einen Parkplatz reservieren?",
            "a": "Ja. Bitte reservieren Sie einen privaten Parkplatz vorab; die Nutzung richtet sich nach der Verfügbarkeit."
      },
      {
            "q": "Sind Haustiere erlaubt?",
            "a": "Haustiere sind nicht gestattet."
      },
      {
            "q": "Sind Kinder willkommen?",
            "a": "Kinder jeden Alters sind willkommen. Babybetten und Zustellbetten sind nicht verfügbar."
      },
      {
            "q": "Gibt es ein Restaurant im Haus?",
            "a": "Nein. Sie können die Gemeinschaftsküche nutzen oder Restaurants und Cafés in der Umgebung besuchen."
      },
      {
            "q": "Gibt es einen Wäscheservice?",
            "a": "Laut Booking.com wird ein Wäscheservice gegen Aufpreis angeboten. Bitte klären Sie die aktuellen Möglichkeiten vorab."
      },
      {
            "q": "Gibt es einen Flughafentransfer?",
            "a": "Laut Booking.com ist ein Flughafentransfer auf Anfrage gegen Aufpreis möglich. Verfügbarkeit und Kosten bitte vorab abstimmen."
      },
      {
            "q": "Kann ich auf der Terrasse grillen?",
            "a": "Grillmöglichkeiten sind vorhanden. Bitte prüfen Sie mögliche Zusatzkosten und beachten Sie die Ruhezeiten von 21:00 bis 08:00 Uhr."
      },
      {
            "q": "Wie kann ich meine Ankunftszeit mitteilen?",
            "a": "Nutzen Sie die Nachrichtenfunktion von Booking.com, um Ihre voraussichtliche Ankunftszeit abzustimmen."
      },
      {
            "q": "Wo kann ich die aktuellen Preise sehen?",
            "a": "Preise, Verfügbarkeit und Stornobedingungen finden Sie für Ihre Reisedaten direkt auf Booking.com."
      }
],
  },
  contact: {
    label: "Kontakt",
    title: "So finden Sie uns",
    address: "Adresse",
    arrival: "Ankunft",
    arrivalText: "Bitte teilen Sie uns Ihre voraussichtliche Ankunftszeit vor der Anreise mit – am einfachsten über die Nachrichtenfunktion von Booking.com.",
    phone: "Telefon",
    email: "E-Mail",
    mapTitle: "Karte",
    mapConsent: "Beim Laden der Karte werden Daten an Google übertragen.",
    mapLoad: "Karte laden",
    lead: "Adresse, Ankunft und Buchung auf einen Blick – wir freuen uns auf Ihren Besuch.",
    titleA: "Wir freuen uns",
    titleB: "auf Sie.",
    status: "Check-in täglich 14:00 – 22:00",
    msgLabel: "Nachricht",
    msgTitle: "Über Booking.com schreiben",
    msgText: "Fragen zur Ankunft direkt an die Gastgeber.",
    routeLabel: "Anfahrt",
    routeText: "In Google Maps öffnen.",
    hours: "Zeiten",
    checkIn: "Check-in",
    checkOut: "Check-out",
    quiet: "Ruhezeiten",
    today: "Täglich",
    langs: "Gastgeber sprechen",
  },
  pages: {
    rooms: {
      title: "Zimmer & Ausstattung",
      intro: `${P.rooms} renovierte Zimmer, eine Gemeinschaftsküche, eine Gemeinschafts-Lounge, Garten und Terrasse – das Carla Maria S Hause ist eine gemütliche, unkomplizierte Unterkunft in Gammertingen.`,
      roomsTitle: "Die Zimmer",
      roomsText: "Unsere Zimmer wurden renoviert und sind hell und gepflegt eingerichtet. Welche Zimmerkategorien gerade frei sind, für wie viele Personen und zu welchem Preis, sehen Sie tagesaktuell auf Booking.com.",
      sharedTitle: "Gemeinsame Bereiche",
      sharedText: "In der Gemeinschaftsküche bereiten Sie Ihre Mahlzeiten selbst zu. Der gemeinsame Aufenthaltsraum bietet Platz zum Entspannen oder Arbeiten, und im Garten mit Terrasse genießen Sie die frische Luft der Alb.",
      ideal: "Ideal für",
      idealItems: ["Ausflüge und Wanderurlaub auf der Schwäbischen Alb", "Familienbesuche in Gammertingen und Umgebung", "Berufliche Aufenthalte und Übernachtungen auf der Durchreise"],
    },
    location: {
      title: "Lage & Umgebung",
      intro: "Unser Gästehaus liegt in der Alten Steige 9 in Gammertingen – einer Kleinstadt im Laucherttal, mitten auf der Schwäbischen Alb in Baden-Württemberg.",
      areaTitle: "Die Region",
      areaText: "Die Schwäbische Alb ist bekannt für weite Hochflächen, Wacholderheiden, Burgen und Höhlen. Das Tal der Lauchert führt durch Gammertingen und lädt zu Spaziergängen, Wanderungen und Radtouren ein.",
      getting: "Anreise",
      gettingText: "Am bequemsten reisen Sie mit dem Auto an. Nutzen Sie für die Route einfach unsere Adresse in Ihrer Navigation oder über Google Maps.",
    },
    faq: { title: "Häufige Fragen", intro: "Hier finden Sie Antworten auf die wichtigsten Fragen rund um Ihren Aufenthalt im Carla Maria S Hause." },
    contact: { title: "Kontakt & Anfahrt", intro: "Sie planen Ihren Aufenthalt in Gammertingen? Hier finden Sie unsere Adresse, Hinweise zur Ankunft und den direkten Weg zur Buchung." },
    gallery: {
      title: "Einblicke ins Haus",
      intro: "Echte Fotos aus dem Carla Maria S Hause – so sieht es bei uns aus. Wählen Sie einen Bereich oder klicken Sie auf ein Bild, um es groß anzusehen.",
      all: "Alle",
      cats: { house: "Haus & Eingang", rooms: "Zimmer", bath: "Bäder", lounge: "Aufenthaltsraum", kitchen: "Küche", garden: "Garten & Terrasse" },
      photo: "Foto",
      of: "von",
      prev: "Vorheriges Foto",
      next: "Nächstes Foto",
      close: "Schließen",
      teaserLabel: "Galerie",
      teaserTitle: "Schauen Sie sich um",
      teaserMore: "Alle Fotos ansehen",
    },
    distances: {
      title: "Entfernungen",
      items: [
        ["Zentrum Gammertingen", "400 m"], ["Bahnhof Gammertingen", "550 m"], ["Le Jardin Café", "250 m"], ["Freizeitanlage", "8 km"], ["Obere Donau", "9 km"], ["Sommerrodelbahn", "15 km"], ["Burg Ehrenfels", "25 km"], ["Stadthalle Reutlingen", "35 km"], ["Tübingen Hauptbahnhof", "40 km"],
      ] as [string, string][],
    },
  },
  legal: {
    pending: "Angabe folgt",
    pendingNote: "Diese Seite wird vor der Veröffentlichung mit den Angaben des Betreibers vervollständigt.",
  },
  footer: {
    tagline: "Gästehaus in Gammertingen auf der Schwäbischen Alb.",
    explore: "Entdecken",
    legal: "Rechtliches",
    imprint: "Impressum",
    privacy: "Datenschutz",
    rights: "Alle Rechte vorbehalten.",
    top: "Nach oben",
    around: "Gammertingen & Umgebung",
    contact: "Kontakt",
    route: "Route planen",
    openNow: "Check-in heute 14:00 – 22:00",
    stay: "Ihr Aufenthalt",
    signoff: "Willkommen zu Hause auf der Alb.",
  },
  notFound: { title: "Seite nicht gefunden", text: "Die gesuchte Seite existiert nicht oder wurde verschoben.", back: "Zur Startseite" },
  error: { title: "Die Seite konnte nicht geladen werden", text: "Bitte versuchen Sie es erneut.", retry: "Erneut versuchen" },
};

export type Copy = typeof de;

const en: Copy = {
  legalPage: {
    "operator": "Operator / owner",
    "address": "Operator’s address",
    "vat": "VAT ID (if applicable)",
    "hosting": "Hosting provider",
    "sections": [
        {
            "title": "Hosting and server logs",
            "text": "When you visit the website, the hosting provider processes technically necessary data such as your IP address, time, requested page and browser type to deliver the site securely (Art. 6(1)(f) GDPR)."
        },
        {
            "title": "Cookies and advertising",
            "text": "No additional analytics or advertising scripts are included on this website. No decorative cookie banner is used."
        },
        {
            "title": "Google Maps",
            "text": "The map loads only after you select “Load map”. Only then may data such as your IP address be sent to Google. Activation is your choice."
        },
        {
            "title": "Booking via Booking.com",
            "text": "All booking buttons open Booking.com in a new tab. Booking.com’s privacy policy applies to data processing on that service."
        },
        {
            "title": "Your rights",
            "text": "Your rights include access, correction, erasure, restriction, portability and objection, as well as the right to complain to a data protection authority."
        }
    ]
},
  boutique: {
    "zoom": "Zoom in", "zoomOut": "Zoom out",
    "aboutMore": "Read more", "aboutLess": "Show less", "aboutSwipe": "Swipe", "aboutShots": ["Rooms", "Lounge", "Garden"], "aboutPlace": "Lauchert Valley · Swabian Alb",
    "h1": "Guesthouse in Gammertingen · Swabian Alb",
    "poem": "Carla Maria\nS Hause",
    "intro": "Welcome to Carla Maria S Hause. Renovated rooms, a shared kitchen and welcoming communal spaces – with a garden and terrace in Gammertingen.",
    "discover": "Discover the guesthouse",
    "house": "The guesthouse",
    "amenities": "Amenities",
    "reviews": "Guest reviews on Booking.com",
    "reviewCount": "reviews",
    "reviewLink": "Read reviews on Booking.com",
    "reviewNote": "Manually recorded from the public listing; not updated live.",
    "roomTitle": "Spaces to unwind and feel at home.",
    "roomText": "Our renovated rooms provide a comfortable setting for your stay in Gammertingen. Explore the available occupancy options directly on Booking.com.",
    "bathNote": "Good to know: The bathrooms are shared.",
    "roomCta": "Discover the rooms",
    "gallery": "Inside the guesthouse",
    "quiet": "Quiet hours: 21:00–08:00",
    "region": "Discover Gammertingen and the Swabian Alb.",
    "official": "Official information about the region",
    "highlights": [
        "8 renovated rooms",
        "Free Wi-Fi",
        "Shared kitchen",
        "Garden & terrace",
        "Parking · reservation required"
    ]
},
  langName: "English",
  wordmarkSub: "Guesthouse · Gammertingen",
  quick: { label: "Jump to", spaces: "Spaces", amenities: "Amenities", guide: "Good to know", area: "Area", booking: "Book", faq: "FAQ", contact: "Contact", top: "Back to top" },
  avail: { liveLoading: "Loading free rooms live from Booking.com …", liveNone: "Booking.com shows no free rooms for these dates. Please choose other dates.", liveErr: "Live data from Booking.com is unavailable right now. See current options on Booking.com.", total: "Total incl. taxes", flow: ["Dates", "Room", "Booking.com"], sheetKicker: "Step 2 · Choose your room", sheetTitle: "Free rooms for your dates", skip: "Continue to Booking.com without choosing", close: "Close", chosen: "Your room", pickRoom: "See rooms", heroKicker: "Gammertingen · Swabian Alb", reviews: "reviews", perks: ["Free Wi-Fi", "Private parking", "Quiet location"], yourTrip: "Your trip", handoffTitle: "Taking you safely to Booking.com", handoffSub: "Your dates come with you – and you book directly on Booking.com.", secure: "Secure connection · Booked directly on Booking.com", cancelHint: "Cancel", left1: "Only 1 left", leftN: "Only {n} left", refresh: "Refresh", updated: "Updated at", optTitle: "Your options", noPrice: "Booking.com shows the current price in the next step.", liveAt: "Live from Booking.com", sleeps: "adults", roomTypes: [{ name: "Standard Double Room with Shared Bathroom", facts: ["16 m²", "2 full beds", "Garden view", "Soundproofing", "Free Wi-Fi"], occ: "Sleeps 2 adults" }, { name: "Deluxe Double or Twin Room", facts: ["1 full bed", "Soundproofing", "Free Wi-Fi"], occ: "Sleeps 2 adults" }], roomsTitle: "Rooms for your dates", roomsIntro: "Real photos of our rooms. Booking.com shows room choice and price live for your dates.", stFree: "Available for your dates", stCheck: "Check live on Booking.com", stBooked: "Booked for your dates", priceLive: "Live price on Booking.com", choose: "View this room", photos: "photos", roomTags: ["Soundproofed", "Non-smoking", "Free Wi-Fi"], title: "Your stay", eyebrow: "Live calendar · Booking.com", intro: "Pick check-in and check-out in the calendar. Nights marked ✕ are already booked.", legendFree: "Available", legendBooked: "Booked", legendSel: "Your dates", nights: "nights", night: "night", guests: "guests", rooms: "rooms", synced: "Synced with Booking.com", syncedAt: "Updated", notSynced: "Live sync is being set up – Booking.com shows the final availability.", conflict: "At least one night in your dates is booked. Please choose other dates.", pick: "Choose check-out", cont: "Continue to Booking.com", back: "Back", prev: "Previous month", next: "Next month", steps: ["Checking your dates", "Connecting to Booking.com", "Preparing your room", "Redirecting …"], seoTitle: "Availability | Carla Maria S Hause", seoDesc: "Check availability at the Carla Maria S Hause guesthouse in Gammertingen and book directly on Booking.com." },
  search: { label: "Check availability", checkIn: "Check-in date", checkOut: "Check-out date", guests: "Guests", rooms: "Rooms", submit: "Search", note: "Continues to Booking.com with your dates" },
  nav: { rooms: "Rooms", gallery: "Gallery", location: "Location", faq: "FAQ", contact: "Contact", home: "Home", menu: "Menu", close: "Close", langLabel: "Choose language" },
  cta: { book: "Book now", availability: "Check availability", bookingCom: "Book on Booking.com", discover: "Discover our guesthouse", newTab: "(opens Booking.com in a new tab)", route: "Get directions" },
  seo: {
    home: { title: "Guesthouse in Gammertingen | Carla Maria S Hause", description: "Carla Maria S Hause in Gammertingen: a cosy guesthouse with shared kitchen, free Wi-Fi, garden and terrace in the Swabian Alb. Plan your stay today!" },
    rooms: { title: "Rooms & Amenities | Carla Maria S Hause", description: "Renovated guest rooms in Gammertingen with a shared kitchen, a shared lounge, free Wi-Fi, garden and terrace. Book your stay on Booking.com." },
    gallery: { title: "Photo Gallery | Carla Maria S Hause Gammertingen", description: "Real photos of Carla Maria S Hause: rooms, bathrooms, lounge, shared kitchen, garden and terrace of our guesthouse in Gammertingen, Germany." },
    location: { title: "Location & Area in Gammertingen | Carla Maria S Hause", description: "Our guesthouse is at Alte Steige 9 in Gammertingen in the Lauchert valley – a quiet base for exploring the Swabian Alb in Baden-Württemberg." },
    faq: { title: "FAQ | Carla Maria S Hause Gammertingen", description: "Answers about check-in, arrival, house rules, Wi-Fi, the shared kitchen and booking at the Carla Maria S Hause guesthouse in Gammertingen." },
    contact: { title: "Contact & Directions | Carla Maria S Hause", description: "How to reach the Carla Maria S Hause guesthouse: Alte Steige 9, 72501 Gammertingen, Germany. Directions, arrival and booking on Booking.com." },
    imprint: { title: "Legal Notice | Carla Maria S Hause", description: "Legal notice (Impressum) of the Carla Maria S Hause guesthouse, Alte Steige 9, 72501 Gammertingen, Baden-Württemberg, Germany." },
    privacy: { title: "Privacy Policy | Carla Maria S Hause", description: "Privacy policy of the Carla Maria S Hause guesthouse website in Gammertingen: which data is processed and which rights you have." },
  },
  hero: {
    eyebrow: "Guesthouse · Gammertingen · Swabian Alb",
    title: "Arrive.\nFeel at home.",
    mobileSubtitle: "Carla Maria S Hause. Renovated rooms, a garden and welcoming shared spaces in Gammertingen.",
    subtitle: "Carla Maria S Hause. Your retreat in Gammertingen – renovated rooms, welcoming shared spaces and the Swabian Alb on your doorstep.",
    imgAlt: "Façade of Carla Maria S Hause at Alte Steige 9 in Gammertingen",
  },
  experience: {
    label: "Your stay, your rhythm",
    title: "More than a room.\nA place for you.",
    intro: "Restful nights, home-cooked meals and time outdoors. Explore the spaces that make our guesthouse feel welcoming.",
    explore: "Explore this space",
    items: [
      { id: "rooms", photo: "rooms-14", title: "Settle into the quiet", subtitle: "The rooms", text: "Renovated, soundproofed non-smoking rooms for your stay. Bathrooms are shared. Choose the right room option and occupancy on Booking.com.", tags: ["Soundproofed", "Non-smoking", "Shared bathrooms"] },
      { id: "kitchen", photo: "kitchen-01", title: "Cook like you’re home", subtitle: "The shared kitchen", text: "Eat on your own schedule: the shared kitchen is available to all guests. For a coffee, a home-cooked meal or an easy start to the day.", tags: ["Self-catering", "Enjoy together", "For all guests"] },
      { id: "lounge", photo: "lounge-13", title: "Take a breather", subtitle: "The lounge", text: "The shared lounge with TV is a space for reading and spending time together. Free Wi-Fi is available throughout the house.", tags: ["Shared lounge", "TV", "Free Wi-Fi"] },
      { id: "garden", photo: "garden-07", title: "Time outdoors", subtitle: "Garden & terrace", text: "A garden, terrace and outdoor seating: enjoy time at the house after exploring the Alb. Barbecue facilities are available; check possible extra charges on Booking.com.", tags: ["Garden", "Terrace", "Outdoor seating"] },
    ],
  },
  stayGuide: {
    label: "Less wondering, more looking forward",
    title: "The essentials.\nBefore you arrive.",
    intro: "Plan your stay with confidence: the important details from our Booking.com listing, all in one place.",
    cards: [
      { icon: "bath", title: "Shared bathrooms", text: "Please keep this in mind when choosing your room: the property has shared bathrooms according to Booking.com, not a private bathroom for each room." },
      { icon: "parking", title: "Parking at the house", text: "Free private parking is available. A reservation is required. Street parking is also available." },
      { icon: "plane", title: "Transfers & extras", text: "Airport transfers and laundry are available on request for an extra charge. Ski storage may also carry an extra charge." },
      { icon: "family", title: "Travelling as a family", text: "Children of all ages are welcome. Cots and extra beds are not available. Enter the number and ages of your children on Booking.com." },
      { icon: "food", title: "Dine your way", text: "There is no restaurant at the house. Use the shared kitchen or visit nearby restaurants and cafés." },
      { icon: "receipt", title: "Booking & payment", text: "Prices, payment and cancellation depend on the option you choose on Booking.com. An invoice is available on request. Genius offers depend on your stay and eligibility." },
    ],
    stepsLabel: "Three simple steps",
    stepsTitle: "Your next stay starts here.",
    steps: [
      { title: "Choose your dates", text: "Open Booking.com and enter your travel dates and number of guests." },
      { title: "Find your room", text: "Compare available options, prices and cancellation conditions directly on Booking.com." },
      { title: "Arrange your arrival", text: "Share your expected arrival time with us through Booking.com messages." },
    ],
    nearbyNote: "Distances from Booking.com. The measurement method is unconfirmed; these are not guaranteed road distances or walking times.",
    activities: "Hiking · Cycling · Skiing",
    photoNote: "Real spaces. Something to look forward to.", prev: "Previous topic", next: "Next topic",
  },
  facts: [
    { value: String(P.rooms), label: "renovated rooms" },
    { value: "9.1", label: "rating from couples · Booking.com" },
    { value: "Wi-Fi", label: "free · 23 Mbps" },
    { value: `${P.checkInFrom}`, label: "check-in from" },
  ],
  about: {
    label: "About us",
    title: "A guesthouse that feels welcoming",
    text: [
      "Carla Maria S Hause offers an uncomplicated place to stay in Gammertingen, in the Lauchert valley of the Swabian Alb.",
      "Whether it’s a weekend on the Alb, a family visit or a business trip to the region, you will find renovated rooms, a well-equipped shared kitchen, a shared lounge and a garden with terrace for relaxed evenings.",
    ],
  },
  rooms: {
    label: "Our rooms",
    title: "Renovated rooms, restful nights",
    text: `The house offers ${P.rooms} renovated rooms. Room types, occupancy and current prices are always up to date on Booking.com.`,
    more: "All rooms & amenities",
    images: [
      { key: "room", alt: "Bright guest room with double bed and wooden floor", caption: "Guest room" },
      { key: "living", alt: "Cosy lounge with sofa and reading lamp", caption: "Lounge" },
      { key: "kitchen", alt: "Shared kitchen with a large dining table", caption: "Shared kitchen" },
    ],
  },
  amenities: {
    label: "Amenities",
    title: "Everything you need for your stay",
    items: [
      { icon: "wifi", title: "Free Wi-Fi", text: "Throughout the house, 23 Mbps – as listed on Booking.com; actual speeds may vary." },
      { icon: "kitchen", title: "Shared kitchen", text: "Self-catering – cook whenever you like." },
      { icon: "sofa", title: "Shared lounge", text: "Lounge with TV – room to read, work and spend time together." },
      { icon: "garden", title: "Garden & terrace", text: "Fresh air and quiet right at the house." },
      { icon: "grill", title: "Barbecue", text: "For evenings in the garden; check possible extra charges on Booking.com." },
      { icon: "bed", title: "Soundproofed rooms", text: "Renovated, well kept and quiet – for restful nights." },
      { icon: "laundry", title: "Laundry & ski storage", text: "Laundry service (extra charge) and storage for skis." },
      { icon: "plane", title: "Airport transfer", text: "On request, for an extra charge." },
      { icon: "nosmoke", title: "Non-smoking house", text: "Smoking is not permitted anywhere in the house." },
      { icon: "parking", title: "Free parking", text: "Private parking at the house (reservation needed) and street parking." },
    ],
  },
  garden: {
    label: "Garden & terrace",
    title: "Outdoors in the Swabian Alb",
    text: "After a day out, our garden is the place to unwind. Enjoy the evening on the terrace and use the barbecue (an extra charge may apply). Please respect our quiet hours from 9 pm to 8 am so that every guest sleeps well.",
    imgAlt: "Terrace with wooden table, chairs and a barbecue in the garden",
  },
  location: {
    label: "Location & area",
    title: "Gammertingen in the Lauchert valley",
    text: "Gammertingen lies in the district of Sigmaringen, in the heart of the Swabian Alb. Juniper heaths, forests and the Lauchert valley make the area a quiet base for hiking, cycling and day trips.",
    more: "More about the location",
    imgAlt: "Rolling hills of the Swabian Alb with forest and a village",
    highlights: [
      { title: "Hiking & cycling", text: "Trails through the Lauchert valley and across the Alb plateau." },
      { title: "Day trips", text: "Castles, caves and towns of the Swabian Alb nearby, such as Sigmaringen or Hohenzollern Castle." },
      { title: "Quiet setting", text: "A place to switch off – and to stay overnight when travelling through or working in the area." },
    ],
  },
  booking: {
    label: "Booking",
    title: "Plan your stay",
    text: "We take bookings through Booking.com, where you can see live availability, prices and the payment and cancellation terms of your booking.",
    rules: [
      { label: "Check-in", value: `${P.checkInFrom} – ${P.checkInUntil}` },
      { label: "Check-out", value: `until ${P.checkOutUntil}` },
      { label: "Quiet hours", value: `${P.quietFrom} – ${P.quietUntil}` },
      { label: "Pets", value: "not allowed" },
      { label: "Smoking", value: "not allowed" },
      { label: "Children", value: "all ages welcome" },
      { label: "Cots / extra beds", value: "not available" },
    ],
    note: "There is no traditional reception. Please let us know your expected arrival time in advance, for example via Booking.com messages.",
    stepsLabel: "In three steps",
    steps: [
      { title: "Pick your dates", text: "Check live availability and prices on Booking.com." },
      { title: "Book securely", text: "See payment and cancellation terms right as you book." },
      { title: "Share your arrival", text: "Send us your arrival time – we’ll be ready for you." },
    ],
    rulesTitle: "Good to know",
  },
  faq: {
    label: "FAQ",
    title: "Good to know",
    more: "See all questions", cats: { all: "All", booking: "Booking", arrival: "Arrival", house: "In the house", travel: "Parking & travel", rules: "House rules" }, showMore: "Show more questions", showLess: "Show fewer", askA: "Got a question?", askB: "Here is the answer.", notFound: "Can’t find your answer?", notFoundText: "Message the hosts via Booking.com.",
    facts: "At a glance", factsUntil: "until", factsWifiText: "Throughout the house", search: "Search questions", searchPh: "e.g. parking, check-in, Wi-Fi", resultsOne: "{n} question found", resultsMany: "{n} questions found", noResults: "No matching question found.", noResultsText: "Try another word – or message the hosts via Booking.com.", clear: "Clear search",
    items: [
      {
            "q": "How can I book Carla Maria S Hause?",
            "a": "Book on Booking.com, where you can see current prices, availability and the conditions of your chosen option."
      },
      {
            "q": "Where is the guesthouse?",
            "a": "Alte Steige 9, 72501 Gammertingen, Germany."
      },
      {
            "q": "When is check-in?",
            "a": "Check-in is from 14:00 to 22:00. Please share your arrival time in advance."
      },
      {
            "q": "When is check-out?",
            "a": "Check-out is by 10:00."
      },
      {
            "q": "Is there a reception?",
            "a": "There is no traditional reception. Arrange your arrival in advance through Booking.com."
      },
      {
            "q": "Is there a shared kitchen?",
            "a": "Yes. Guests can prepare their own meals in the shared kitchen."
      },
      {
            "q": "Are the bathrooms private or shared?",
            "a": "The bathrooms are shared; there are no private bathrooms for individual rooms."
      },
      {
            "q": "Is Wi-Fi free?",
            "a": "Yes, throughout the house. The Booking.com listing indicates 23 Mbps; actual speeds may vary."
      },
      {
            "q": "Is parking free?",
            "a": "Free private parking is available with a reservation. There are also parking options on the street."
      },
      {
            "q": "Do I need to reserve a parking space?",
            "a": "Yes. Please reserve a private parking space in advance; use is subject to availability."
      },
      {
            "q": "Are pets allowed?",
            "a": "Pets are not allowed."
      },
      {
            "q": "Are children welcome?",
            "a": "Children of all ages are welcome. Cots and extra beds are not available."
      },
      {
            "q": "Is there a restaurant in the house?",
            "a": "No. You can use the shared kitchen or visit restaurants and cafés nearby."
      },
      {
            "q": "Is there a laundry service?",
            "a": "The Booking.com listing includes a laundry service at an extra charge. Please confirm current arrangements in advance."
      },
      {
            "q": "Is there an airport transfer?",
            "a": "The Booking.com listing includes an airport transfer on request at an extra charge. Please confirm availability and costs in advance."
      },
      {
            "q": "Can I barbecue on the terrace?",
            "a": "Barbecue facilities are available. Please check any extra charges and observe quiet hours from 21:00 to 08:00."
      },
      {
            "q": "How can I share my arrival time?",
            "a": "Use Booking.com’s messaging service to arrange your expected arrival time."
      },
      {
            "q": "Where can I find current prices?",
            "a": "Check Booking.com for prices, availability and cancellation conditions for your dates."
      }
],
  },
  contact: {
    label: "Contact",
    title: "How to find us",
    address: "Address",
    arrival: "Arrival",
    arrivalText: "Please let us know your expected arrival time before you travel – the easiest way is via Booking.com messages.",
    phone: "Phone",
    email: "Email",
    mapTitle: "Map",
    mapConsent: "Loading the map sends data to Google.",
    mapLoad: "Load map",
    lead: "Address, arrival and booking at a glance – we look forward to welcoming you.",
    titleA: "We look forward",
    titleB: "to your stay.",
    status: "Check-in daily 14:00 – 22:00",
    msgLabel: "Message",
    msgTitle: "Write via Booking.com",
    msgText: "Arrival questions go straight to the hosts.",
    routeLabel: "Directions",
    routeText: "Open in Google Maps.",
    hours: "Times",
    checkIn: "Check-in",
    checkOut: "Check-out",
    quiet: "Quiet hours",
    today: "Daily",
    langs: "Hosts speak",
  },
  pages: {
    rooms: {
      title: "Rooms & amenities",
      intro: `${P.rooms} renovated rooms, a shared kitchen, a shared lounge, a garden and a terrace – Carla Maria S Hause is a cosy, uncomplicated place to stay in Gammertingen.`,
      roomsTitle: "The rooms",
      roomsText: "Our rooms have been renovated and are bright and well kept. Which room types are available, for how many guests and at what price is shown live on Booking.com.",
      sharedTitle: "Shared spaces",
      sharedText: "Prepare your own meals in the shared kitchen. The shared lounge offers space to relax or work, and the garden with terrace lets you enjoy the fresh Alb air.",
      ideal: "Ideal for",
      idealItems: ["Day trips and hiking holidays in the Swabian Alb", "Family visits in Gammertingen and the surrounding area", "Business stays and overnight stops when travelling through"],
    },
    location: {
      title: "Location & area",
      intro: "Our guesthouse is at Alte Steige 9 in Gammertingen – a small town in the Lauchert valley, in the middle of the Swabian Alb in Baden-Württemberg, Germany.",
      areaTitle: "The region",
      areaText: "The Swabian Alb is known for its wide plateaus, juniper heaths, castles and caves. The Lauchert river runs through Gammertingen and invites you to walks, hikes and bike rides.",
      getting: "Getting here",
      gettingText: "The easiest way to arrive is by car. Simply enter our address in your navigation system or use Google Maps.",
    },
    faq: { title: "Frequently asked questions", intro: "Answers to the most important questions about your stay at Carla Maria S Hause." },
    contact: { title: "Contact & directions", intro: "Planning your stay in Gammertingen? Here you will find our address, arrival information and the direct way to book." },
    gallery: {
      title: "A look inside",
      intro: "Real photos of Carla Maria S Hause – this is what it looks like. Choose an area or tap a photo to view it full size.",
      all: "All",
      cats: { house: "House & entrance", rooms: "Rooms", bath: "Bathrooms", lounge: "Lounge", kitchen: "Kitchen", garden: "Garden & terrace" },
      photo: "Photo",
      of: "of",
      prev: "Previous photo",
      next: "Next photo",
      close: "Close",
      teaserLabel: "Gallery",
      teaserTitle: "Have a look around",
      teaserMore: "See all photos",
    },
    distances: {
      title: "Distances",
      items: [
        ["Gammertingen town centre", "400 m"], ["Gammertingen station", "550 m"], ["Le Jardin Café", "250 m"], ["Leisure park", "8 km"], ["Upper Danube", "9 km"], ["Summer toboggan run", "15 km"], ["Ehrenfels Castle", "25 km"], ["Stadthalle Reutlingen", "35 km"], ["Tübingen main station", "40 km"],
      ],
    },
  },
  legal: {
    pending: "to be provided",
    pendingNote: "This page will be completed with the operator's details before launch.",
  },
  footer: {
    tagline: "Guesthouse in Gammertingen on the Swabian Alb.",
    explore: "Explore",
    legal: "Legal",
    imprint: "Legal notice",
    privacy: "Privacy",
    rights: "All rights reserved.",
    top: "Back to top",
    around: "Gammertingen & surroundings",
    contact: "Contact",
    route: "Get directions",
    openNow: "Check-in today 14:00 – 22:00",
    stay: "Your stay",
    signoff: "Your home on the Swabian Alb.",
  },
  notFound: { title: "Page not found", text: "The page you are looking for does not exist or has moved.", back: "Back to home" },
  error: { title: "This page could not be loaded", text: "Please try again.", retry: "Try again" },
};

/** Temporary owner-review translation; not a public search language. */
const ro: Copy = {
  legalPage: {
    "operator": "Operator / proprietar",
    "address": "Adresa operatorului",
    "vat": "Cod TVA (dacă este aplicabil)",
    "hosting": "Furnizor de găzduire",
    "sections": [
        {
            "title": "Găzduire și jurnale de server",
            "text": "La accesarea site-ului, furnizorul de găzduire prelucrează date tehnice necesare, precum adresa IP, momentul accesării, pagina solicitată și tipul browserului, pentru furnizarea sigură a site-ului (art. 6 alin. 1 lit. f GDPR)."
        },
        {
            "title": "Cookie-uri și publicitate",
            "text": "Site-ul nu include scripturi suplimentare de analiză sau publicitate. Nu este utilizat un banner de cookie-uri decorativ."
        },
        {
            "title": "Google Maps",
            "text": "Harta se încarcă doar după ce alegi „Încarcă harta”. Abia atunci pot fi transmise către Google date precum adresa IP. Activarea este alegerea ta."
        },
        {
            "title": "Rezervare prin Booking.com",
            "text": "Toate butoanele de rezervare deschid Booking.com într-o filă nouă. Pentru prelucrarea datelor pe acel serviciu se aplică politica de confidențialitate Booking.com."
        },
        {
            "title": "Drepturile tale",
            "text": "Ai drepturi de acces, rectificare, ștergere, restricționare, portabilitate și opoziție, precum și dreptul de a depune o plângere la o autoritate de protecție a datelor."
        }
    ]
},
  boutique: {
    "zoom": "Mărește fotografia", "zoomOut": "Micșorează fotografia",
    "aboutMore": "Citește mai mult", "aboutLess": "Arată mai puțin", "aboutSwipe": "Glisează", "aboutShots": ["Camere", "Salon", "Grădină"], "aboutPlace": "Valea Lauchert · Jura Șvabă",
    "h1": "Pensiune în Gammertingen · Jura Șvabă",
    "poem": "Carla Maria\nS Hause",
    "intro": "Bine ai venit la Carla Maria S Hause. Camere renovate, bucătărie comună și spații pentru timpul petrecut împreună – plus grădină și terasă în Gammertingen.",
    "discover": "Descoperă pensiunea",
    "house": "Pensiunea",
    "amenities": "Facilități",
    "reviews": "Evaluări ale oaspeților pe Booking.com",
    "reviewCount": "evaluări",
    "reviewLink": "Vezi evaluările pe Booking.com",
    "reviewNote": "Date preluate manual din prezentarea publică; nu se actualizează în timp real.",
    "roomTitle": "Camere în care te relaxezi și te simți bine.",
    "roomText": "Camerele renovate oferă un cadru plăcut pentru sejurul în Gammertingen. Variantele de ocupare disponibile se găsesc direct pe Booking.com.",
    "bathNote": "Important: Băile sunt comune.",
    "roomCta": "Descoperă camerele",
    "gallery": "O privire în interiorul pensiunii",
    "quiet": "Ore de liniște: 21:00–08:00",
    "region": "Descoperă Gammertingen și Jura Șvabă.",
    "official": "Informații oficiale despre regiune",
    "highlights": [
        "8 camere renovate",
        "Wi-Fi gratuit",
        "Bucătărie comună",
        "Grădină și terasă",
        "Parcare · necesită rezervare"
    ]
},
  langName: "Română",
  wordmarkSub: "Pensiune · Gammertingen",
  quick: { label: "Mergi la", spaces: "Spații", amenities: "Facilități", guide: "Bine de știut", area: "Împrejurimi", booking: "Rezervă", faq: "Întrebări", contact: "Contact", top: "Sus" },
  avail: { liveLoading: "Se încarcă live camerele libere de pe Booking.com …", liveNone: "Booking.com nu arată camere libere în această perioadă. Alege alte date.", liveErr: "Datele live de pe Booking.com nu sunt disponibile acum. Vezi variantele actuale pe Booking.com.", total: "Preț total cu taxe", flow: ["Date", "Cameră", "Booking.com"], sheetKicker: "Pasul 2 · Alege camera", sheetTitle: "Camere libere pentru datele tale", skip: "Continuă pe Booking.com fără să alegi", close: "Închide", chosen: "Camera ta", pickRoom: "Vezi camerele", heroKicker: "Gammertingen · Jura Șvabă", reviews: "evaluări", perks: ["Wi-Fi gratuit", "Parcare privată", "Zonă liniștită"], yourTrip: "Călătoria ta", handoffTitle: "Te ducem în siguranță pe Booking.com", handoffSub: "Datele tale sunt preluate automat – rezervi direct pe Booking.com.", secure: "Conexiune securizată · Rezervare direct pe Booking.com", cancelHint: "Anulează", left1: "A mai rămas 1", leftN: "Au mai rămas {n}", refresh: "Reîncarcă", updated: "Actualizat la", optTitle: "Opțiunile tale", noPrice: "Prețul actual îl vezi pe Booking.com la pasul următor.", liveAt: "Live de pe Booking.com", sleeps: "adulți", roomTypes: [{ name: "Cameră dublă standard cu baie comună", facts: ["16 m²", "2 paturi duble franțuzești", "Vedere spre grădină", "Izolare fonică", "Wi-Fi gratuit"], occ: "Ocupare: 2 adulți" }, { name: "Cameră deluxe dublă/twin", facts: ["1 pat dublu franțuzesc", "Izolare fonică", "Wi-Fi gratuit"], occ: "Ocupare: 2 adulți" }], roomsTitle: "Camere pentru perioada ta", roomsIntro: "Fotografii reale ale camerelor. Alegerea camerei și prețul le arată Booking.com live pentru datele tale.", stFree: "Liber în perioada aleasă", stCheck: "Verifică live pe Booking.com", stBooked: "Ocupat în perioada aleasă", priceLive: "Preț live pe Booking.com", choose: "Vezi această cameră", photos: "fotografii", roomTags: ["Izolat fonic", "Nefumători", "Wi-Fi gratuit"], title: "Sejurul tău", eyebrow: "Calendar live · Booking.com", intro: "Alege sosirea și plecarea în calendar. Nopțile marcate cu ✕ sunt deja ocupate.", legendFree: "Liber", legendBooked: "Ocupat", legendSel: "Alegerea ta", nights: "nopți", night: "noapte", guests: "oaspeți", rooms: "camere", synced: "Sincronizat cu Booking.com", syncedAt: "Actualizat", notSynced: "Sincronizarea live se configurează – disponibilitatea finală o arată Booking.com.", conflict: "Cel puțin o noapte din perioada ta este ocupată. Alege alte date.", pick: "Alege plecarea", cont: "Continuă pe Booking.com", back: "Înapoi", prev: "Luna anterioară", next: "Luna următoare", steps: ["Verificăm datele", "Ne conectăm la Booking.com", "Pregătim camera ta", "Te redirecționăm …"], seoTitle: "Disponibilitate | Carla Maria S Hause", seoDesc: "Verifică disponibilitatea pensiunii Carla Maria S Hause din Gammertingen și rezervă direct pe Booking.com." },
  search: { label: "Verifică disponibilitatea", checkIn: "Data sosirii", checkOut: "Data plecării", guests: "Oaspeți", rooms: "Camere", submit: "Caută", note: "Continui pe Booking.com cu datele tale" },
  nav: { rooms: "Camere", gallery: "Galerie", location: "Locație", faq: "Întrebări", contact: "Contact", home: "Acasă", menu: "Meniu", close: "Închide", langLabel: "Alege limba" },
  cta: { book: "Rezervă acum", availability: "Verifică disponibilitatea", bookingCom: "Rezervă pe Booking.com", discover: "Descoperă pensiunea", newTab: "(deschide Booking.com într-o filă nouă)", route: "Vezi traseul" },
  seo: {
    home: { title: "Pensiune în Gammertingen | Carla Maria S Hause", description: "Carla Maria S Hause: camere renovate, bucătărie comună, Wi-Fi gratuit, grădină și terasă în Gammertingen. Verifică disponibilitatea pe Booking.com." },
    rooms: { title: "Camere și facilități | Carla Maria S Hause", description: "Camere renovate, bucătărie și lounge comune, grădină și terasă. Descoperă spațiile pensiunii Carla Maria S Hause din Gammertingen." },
    gallery: { title: "Galerie foto | Carla Maria S Hause", description: "Fotografii reale cu camerele, băile, lounge-ul, bucătăria, grădina și terasa pensiunii Carla Maria S Hause din Gammertingen." },
    location: { title: "Locație și împrejurimi | Carla Maria S Hause", description: "Pensiunea Carla Maria S Hause se află pe Alte Steige 9 în Gammertingen, în valea Lauchert, în regiunea Jura Șvabă din Germania." },
    faq: { title: "Întrebări frecvente | Carla Maria S Hause", description: "Răspunsuri despre sosire, plecare, regulile casei, Wi-Fi, bucătărie și rezervări la pensiunea Carla Maria S Hause din Gammertingen." },
    contact: { title: "Contact și acces | Carla Maria S Hause", description: "Adresa pensiunii Carla Maria S Hause din Gammertingen, cum ajungi, informații despre sosire și rezervare directă pe Booking.com." },
    imprint: { title: "Informații legale | Carla Maria S Hause", description: "Informații legale și datele operatorului pensiunii Carla Maria S Hause, Alte Steige 9, 72501 Gammertingen, Germania." },
    privacy: { title: "Confidențialitate | Carla Maria S Hause", description: "Informații privind confidențialitatea site-ului Carla Maria S Hause. Datele operatorului urmează să fie completate înainte de publicare." },
  },
  hero: { eyebrow: "Pensiune · Gammertingen · Jura Șvabă", title: "Bine ai venit.\nSimte-te ca acasă.", mobileSubtitle: "Carla Maria S Hause. Camere renovate, grădină și spații comune primitoare în Gammertingen.", subtitle: "Carla Maria S Hause. Refugiul tău în Gammertingen: camere renovate, spații comune primitoare și Jura Șvabă la îndemână.", imgAlt: "Fațada Carla Maria S Hause, Alte Steige 9, Gammertingen" },
  experience: {
    label: "Sejurul tău, în ritmul tău", title: "Mai mult decât o cameră.\nUn loc pentru tine.", intro: "Nopți liniștite, mese pregătite ca acasă și timp în aer liber. Descoperă spațiile care fac pensiunea primitoare.", explore: "Descoperă acest spațiu",
    items: [
      { id: "rooms", photo: "rooms-14", title: "Bucură-te de liniște", subtitle: "Camerele", text: "Camere renovate, izolate fonic, pentru nefumători. Băile sunt comune. Alege tipul de cameră și numărul de oaspeți pe Booking.com.", tags: ["Izolare fonică", "Pentru nefumători", "Băi comune"] },
      { id: "kitchen", photo: "kitchen-01", title: "Gătește ca acasă", subtitle: "Bucătăria comună", text: "Fără să depinzi de programul restaurantelor: bucătăria comună este disponibilă tuturor oaspeților. Pentru o cafea, o masă pregătită de tine sau un început de zi relaxat.", tags: ["Gătești singur", "Mese împreună", "Pentru toți oaspeții"] },
      { id: "lounge", photo: "lounge-13", title: "Ia o pauză", subtitle: "Lounge-ul", text: "Lounge-ul comun cu televizor este un loc pentru lectură și timp petrecut împreună. Wi-Fi gratuit este disponibil în întreaga casă.", tags: ["Lounge comun", "TV", "Wi-Fi gratuit"] },
      { id: "garden", photo: "garden-07", title: "Pur și simplu, afară", subtitle: "Grădină și terasă", text: "Grădină, terasă și locuri de relaxare în aer liber, după o excursie în Jura Șvabă. Există posibilitatea de grătar; verifică eventualele costuri suplimentare pe Booking.com.", tags: ["Grădină", "Terasă", "Locuri în aer liber"] },
    ],
  },
  stayGuide: {
    label: "Pregătit din timp, relaxat la sosire", title: "Tot ce contează.\nÎnainte să ajungi.", intro: "Planifică-ți sejurul fără griji: detaliile importante din prezentarea noastră pe Booking.com, într-un singur loc.",
    cards: [
      { icon: "bath", title: "Băi comune", text: "Ține cont de acest lucru când alegi camera: conform Booking.com, proprietatea are băi comune, nu baie privată pentru fiecare cameră." },
      { icon: "parking", title: "Parcare la proprietate", text: "Există parcare privată gratuită. Este necesară rezervarea. Există și posibilități de parcare pe stradă." },
      { icon: "plane", title: "Transfer și servicii suplimentare", text: "Transferul de la aeroport și spălătoria sunt disponibile la cerere, contra cost. Depozitarea schiurilor poate avea costuri suplimentare." },
      { icon: "family", title: "Călătorești cu familia", text: "Copiii de toate vârstele sunt bineveniți. Nu sunt disponibile pătuțuri sau paturi suplimentare. Introdu numărul și vârsta copiilor pe Booking.com." },
      { icon: "food", title: "Mesele, cum îți place", text: "Proprietatea nu are restaurant. Folosește bucătăria comună sau descoperă restaurantele și cafenelele din apropiere." },
      { icon: "receipt", title: "Rezervare și plată", text: "Prețurile, plata și anularea depind de opțiunea aleasă pe Booking.com. Factura se oferă la cerere. Ofertele Genius depind de sejur și de eligibilitatea ta." },
    ],
    stepsLabel: "Trei pași simpli", stepsTitle: "Următorul tău sejur începe aici.",
    steps: [
      { title: "Alege datele", text: "Deschide Booking.com și introdu perioada călătoriei și numărul de oaspeți." },
      { title: "Găsește camera potrivită", text: "Compară opțiunile disponibile, prețurile și condițiile de anulare direct pe Booking.com." },
      { title: "Anunță sosirea", text: "Trimite ora estimată a sosirii prin mesajele Booking.com." },
    ],
    nearbyNote: "Distanțe preluate din Booking.com. Metoda de măsurare nu este confirmată; nu sunt trasee rutiere sau timpi de mers garantați.", activities: "Drumeții · Ciclism · Schi", photoNote: "Spații reale. Un sejur pe care abia îl aștepți.", prev: "Subiectul anterior", next: "Subiectul următor",
  },
  facts: [{ value: String(P.rooms), label: "camere renovate" }, { value: "9,1", label: "nota cuplurilor · Booking.com" }, { value: "Wi-Fi", label: "gratuit · 23 Mbps" }, { value: P.checkInFrom, label: "sosire de la" }],
  about: { label: "Despre noi", title: "O pensiune în care te simți binevenit", text: ["Carla Maria S Hause oferă cazare în Gammertingen, în frumoasa vale Lauchert din Jura Șvabă.", "Fie că vii pentru un weekend în natură, o vizită în familie sau o călătorie de serviciu, găsești camere renovate, o bucătărie comună bine echipată, un lounge comun și o grădină cu terasă pentru seri relaxate."] },
  rooms: { label: "Camerele noastre", title: "Camere renovate, nopți liniștite", text: `Casa oferă ${P.rooms} camere renovate. Tipurile de camere, capacitatea și prețurile actuale sunt afișate pe Booking.com.`, more: "Toate camerele și facilitățile", images: [{ key: "room", alt: "Cameră luminoasă cu pat dublu și podea din lemn", caption: "Cameră" }, { key: "living", alt: "Lounge primitor cu canapea și lampă de lectură", caption: "Lounge" }, { key: "kitchen", alt: "Bucătărie comună cu masă mare", caption: "Bucătărie comună" }] },
  amenities: { label: "Facilități", title: "Tot ce ai nevoie pentru sejurul tău", items: [
    { icon: "wifi", title: "Wi-Fi gratuit", text: "În toată casa, 23 Mbps conform Booking.com; viteza reală poate varia." },
    { icon: "kitchen", title: "Bucătărie comună", text: "Pregătește-ți mesele singur, când dorești." },
    { icon: "sofa", title: "Lounge comun", text: "Spațiu cu TV pentru lectură, lucru și timp petrecut împreună." },
    { icon: "garden", title: "Grădină și terasă", text: "Aer curat și liniște chiar lângă casă." },
    { icon: "grill", title: "Posibilitate de grătar", text: "Pentru seri în grădină; verifică eventualele costuri suplimentare pe Booking.com." },
    { icon: "bed", title: "Camere izolate fonic", text: "Renovate, îngrijite și liniștite, pentru nopți odihnitoare." },
    { icon: "laundry", title: "Spălătorie și depozitare schiuri", text: "Serviciu de spălătorie contra cost și spațiu pentru depozitarea schiurilor." },
    { icon: "plane", title: "Transfer de la aeroport", text: "La cerere, contra cost." },
    { icon: "nosmoke", title: "Casă pentru nefumători", text: "Fumatul nu este permis în întreaga casă." },
    { icon: "parking", title: "Parcare gratuită", text: "Parcare privată la proprietate, cu rezervare necesară, și parcare pe stradă." },
  ] },
  garden: { label: "Grădină și terasă", title: "În aer liber, în Jura Șvabă", text: "După o zi de explorare, grădina este locul potrivit pentru relaxare. Bucură-te de seară pe terasă și de posibilitatea de grătar, care poate avea cost suplimentar. Respectă orele de liniște, între 21:00 și 08:00, pentru odihna tuturor oaspeților.", imgAlt: "Terasă cu masă din lemn, scaune și grătar în grădină" },
  location: { label: "Locație și împrejurimi", title: "Gammertingen, în valea Lauchert", text: "Gammertingen se află în districtul Sigmaringen, în inima Jurei Șvabe. Pajiștile cu ienupăr, pădurile și valea Lauchert fac din zonă un punct de plecare liniștit pentru drumeții, ciclism și excursii.", more: "Mai multe despre locație", imgAlt: "Dealuri ale Jurei Șvabe cu pădure și un sat", highlights: [{ title: "Drumeții și ciclism", text: "Trasee prin valea Lauchert și pe platoul Jurei Șvabe." }, { title: "Excursii", text: "Castele, peșteri și orașe din apropiere, precum Sigmaringen sau castelul Hohenzollern." }, { title: "Cadru liniștit", text: "Un loc pentru relaxare, pentru o oprire pe drum sau pentru o călătorie de serviciu." }] },
  booking: { label: "Rezervare", title: "Planifică-ți sejurul", text: "Rezervările se fac prin Booking.com, unde vezi disponibilitatea actuală, prețurile și condițiile de plată și anulare.", rules: [{ label: "Sosire", value: `${P.checkInFrom} – ${P.checkInUntil}` }, { label: "Plecare", value: `până la ${P.checkOutUntil}` }, { label: "Ore de liniște", value: `${P.quietFrom} – ${P.quietUntil}` }, { label: "Animale de companie", value: "nu sunt acceptate" }, { label: "Fumat", value: "nu este permis" }, { label: "Copii", value: "toate vârstele sunt binevenite" }, { label: "Pătuțuri / paturi suplimentare", value: "nu sunt disponibile" }], note: "Nu există recepție tradițională. Anunță din timp ora estimată a sosirii, de exemplu prin mesajele Booking.com." , stepsLabel: "În trei pași", steps: [{ title: "Alege datele", text: "Verifică disponibilitatea și prețurile live pe Booking.com." }, { title: "Rezervă în siguranță", text: "Vezi condițiile de plată și anulare chiar la rezervare." }, { title: "Anunță sosirea", text: "Scrie-ne ora sosirii – totul va fi pregătit pentru tine." }], rulesTitle: "Bine de știut" },
  faq: { label: "Întrebări frecvente", title: "Bine de știut", more: "Vezi toate întrebările", cats: { all: "Toate", booking: "Rezervare", arrival: "Sosire", house: "În casă", travel: "Parcare și drum", rules: "Regulile casei" }, showMore: "Arată mai multe întrebări", showLess: "Arată mai puține", askA: "Ai o întrebare?", askB: "Avem răspunsul.", notFound: "Nu găsești răspunsul?", notFoundText: "Scrie-le gazdelor prin Booking.com.", facts: "Pe scurt", factsUntil: "până la", factsWifiText: "În toată casa", search: "Caută întrebări", searchPh: "ex: parcare, check-in, Wi-Fi", resultsOne: "{n} întrebare găsită", resultsMany: "{n} întrebări găsite", noResults: "Nicio întrebare potrivită.", noResultsText: "Încearcă alt cuvânt – sau scrie-le gazdelor prin Booking.com.", clear: "Șterge căutarea", items: [
      {
            "q": "Cum pot rezerva la Carla Maria S Hause?",
            "a": "Rezervă pe Booking.com, unde găsești prețurile actuale, disponibilitatea și condițiile opțiunii alese."
      },
      {
            "q": "Unde se află pensiunea?",
            "a": "Alte Steige 9, 72501 Gammertingen, Germania."
      },
      {
            "q": "Când se face check-in?",
            "a": "Check-in-ul se face între 14:00 și 22:00. Te rugăm să ne comunici din timp ora sosirii."
      },
      {
            "q": "Când se face check-out?",
            "a": "Check-out-ul se face până la ora 10:00."
      },
      {
            "q": "Există recepție?",
            "a": "Nu există o recepție clasică. Stabilește sosirea în prealabil prin Booking.com."
      },
      {
            "q": "Există bucătărie comună?",
            "a": "Da. Oaspeții își pot pregăti mesele în bucătăria comună."
      },
      {
            "q": "Băile sunt private sau comune?",
            "a": "Băile sunt comune; camerele nu au fiecare baie privată."
      },
      {
            "q": "Wi-Fi este gratuit?",
            "a": "Da, în întreaga proprietate. Booking.com indică 23 Mbps; viteza efectivă poate varia."
      },
      {
            "q": "Parcarea este gratuită?",
            "a": "Există parcare privată gratuită, cu rezervare. Sunt disponibile și posibilități de parcare pe stradă."
      },
      {
            "q": "Trebuie să rezerv un loc de parcare?",
            "a": "Da. Rezervă în prealabil locul în parcarea privată; utilizarea depinde de disponibilitate."
      },
      {
            "q": "Animalele de companie sunt acceptate?",
            "a": "Animalele de companie nu sunt acceptate."
      },
      {
            "q": "Copiii sunt bineveniți?",
            "a": "Copiii de orice vârstă sunt bineveniți. Nu sunt disponibile pătuțuri și paturi suplimentare."
      },
      {
            "q": "Există restaurant în pensiune?",
            "a": "Nu. Poți folosi bucătăria comună sau restaurantele și cafenelele din apropiere."
      },
      {
            "q": "Există servicii de spălătorie?",
            "a": "Booking.com menționează servicii de spălătorie contra cost. Confirmă în prealabil opțiunile actuale."
      },
      {
            "q": "Există transfer de la aeroport?",
            "a": "Booking.com menționează transfer aeroport la cerere și contra cost. Confirmă disponibilitatea și costurile înainte de sosire."
      },
      {
            "q": "Pot face grătar pe terasă?",
            "a": "Există posibilitatea de grătar. Verifică eventualele costuri suplimentare și respectă orele de liniște, între 21:00 și 08:00."
      },
      {
            "q": "Cum comunic ora sosirii?",
            "a": "Folosește mesageria Booking.com pentru a stabili ora estimată a sosirii."
      },
      {
            "q": "Unde găsesc prețurile actuale?",
            "a": "Prețurile, disponibilitatea și condițiile de anulare pentru datele tale se găsesc pe Booking.com."
      }
] },
  contact: { label: "Contact", title: "Cum ne găsești", address: "Adresă", arrival: "Sosire", arrivalText: "Anunță ora estimată a sosirii înainte de călătorie, cel mai simplu prin mesajele Booking.com.", phone: "Telefon", email: "E-mail", mapTitle: "Hartă", mapConsent: "Încărcarea hărții transmite date către Google.", mapLoad: "Încarcă harta", lead: "Adresă, sosire și rezervare dintr-o privire – te așteptăm cu drag.", titleA: "Te așteptăm", titleB: "cu drag.", status: "Check-in zilnic 14:00 – 22:00", msgLabel: "Mesaj", msgTitle: "Scrie prin Booking.com", msgText: "Întrebările despre sosire ajung direct la gazde.", routeLabel: "Traseu", routeText: "Deschide în Google Maps.", hours: "Program", checkIn: "Check-in", checkOut: "Check-out", quiet: "Ore de liniște", today: "Zilnic", langs: "Gazdele vorbesc" },
  pages: {
    rooms: { title: "Camere și facilități", intro: `${P.rooms} camere renovate, bucătărie comună, lounge comun, grădină și terasă: Carla Maria S Hause este un loc primitor pentru sejurul tău în Gammertingen.`, roomsTitle: "Camerele", roomsText: "Camerele sunt renovate, luminoase și îngrijite. Tipurile disponibile, capacitatea și prețurile actuale se găsesc pe Booking.com.", sharedTitle: "Spații comune", sharedText: "Pregătește-ți mesele în bucătăria comună. Lounge-ul oferă loc pentru relaxare sau lucru, iar grădina cu terasă îți permite să te bucuri de aerul curat.", ideal: "Potrivit pentru", idealItems: ["Excursii și drumeții în Jura Șvabă", "Vizite în familie în Gammertingen și împrejurimi", "Călătorii de serviciu și opriri pe drum"] },
    location: { title: "Locație și împrejurimi", intro: "Pensiunea se află pe Alte Steige 9 în Gammertingen, un oraș mic din valea Lauchert, în Jura Șvabă, Baden-Württemberg, Germania.", areaTitle: "Regiunea", areaText: "Jura Șvabă este cunoscută pentru platouri, pajiști cu ienupăr, castele și peșteri. Râul Lauchert traversează Gammertingen și invită la plimbări, drumeții și ciclism.", getting: "Cum ajungi", gettingText: "Cel mai simplu ajungi cu mașina. Introdu adresa în sistemul de navigație sau folosește Google Maps." },
    faq: { title: "Întrebări frecvente", intro: "Răspunsuri la cele mai importante întrebări despre sejurul la Carla Maria S Hause." },
    contact: { title: "Contact și acces", intro: "Planifici un sejur în Gammertingen? Aici găsești adresa, informațiile despre sosire și accesul direct la rezervare." },
    gallery: { title: "O privire în interior", intro: "Fotografii reale din Carla Maria S Hause – exact așa arată la noi. Alege o categorie sau atinge o fotografie pentru a o vedea mărită.", all: "Toate", cats: { house: "Casă și intrare", rooms: "Camere", bath: "Băi", lounge: "Lounge", kitchen: "Bucătărie", garden: "Grădină și terasă" }, photo: "Fotografie", of: "din", prev: "Fotografia anterioară", next: "Fotografia următoare", close: "Închide", teaserLabel: "Galerie", teaserTitle: "Aruncă o privire", teaserMore: "Vezi toate fotografiile" },
    distances: { title: "Distanțe", items: [["Centrul Gammertingen", "400 m"], ["Gara Gammertingen", "550 m"], ["Le Jardin Café", "250 m"], ["Parc de agrement", "8 km"], ["Dunărea Superioară", "9 km"], ["Pistă de sanie de vară", "15 km"], ["Castelul Ehrenfels", "25 km"], ["Stadthalle Reutlingen", "35 km"], ["Gara principală Tübingen", "40 km"]] },
  },
  legal: { pending: "de completat", pendingNote: "Datele operatorului vor fi completate înainte de publicare. Româna este o variantă temporară pentru verificarea creativă, nu un document juridic final." },
  footer: { tagline: "Pensiune în Gammertingen, în Jura Șvabă.", explore: "Descoperă", legal: "Informații legale", imprint: "Datele operatorului", privacy: "Confidențialitate", rights: "Toate drepturile rezervate.", top: "Sus", around: "Gammertingen și împrejurimi", contact: "Contact", route: "Planifică traseul", openNow: "Check-in azi 14:00 – 22:00", stay: "Sejurul tău", signoff: "Acasă, în inima Jurei Șvabe." },
  notFound: { title: "Pagina nu a fost găsită", text: "Pagina căutată nu există sau a fost mutată.", back: "Înapoi acasă" },
  error: { title: "Pagina nu a putut fi încărcată", text: "Te rugăm să încerci din nou.", retry: "Încearcă din nou" },
};

export const COPY: Record<Lang, Copy> = { de, en, ro };
